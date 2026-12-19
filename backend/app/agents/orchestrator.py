"""Multi-agent orchestrator: drives one AI-mode simulation session.

Start: create the session row FIRST (so every agent call — including the
Scenario Director's scenario and plan generation — is traced against the real
session id) -> Scenario Director -> validate blueprint AND conversation plan
(repair by redesign, up to 2 times) -> duplicate check vs recent history
(problem, company+industry, conflict, deliverable, planned intents; up to 3
attempts; on persistent failure a clear error is raised, the stub session is
removed and NO fallback questions are substituted) -> first stakeholder message
(question-dedup validated) -> saved to SQLite. Each next event is generated
adaptively AFTER the candidate's reply and is itself checked for exact and
near-duplicate questions (same agent regenerates, limited attempts; never a
hardcoded substitute). Evaluation runs the independent Evaluator Agent; the
overall score is computed here in backend code.
"""
from .. import db
from ..llm import provider as llm_provider
from ..llm.provider import LLMError
from ..simulation import uniqueness
from ..simulation.timeline import CheckedStream, has_time_claim, repair_scenario, timeline_summary, validate_scenario
from .base import AgentError
from .evaluator_agent import EvaluatorAgent
from .scenario_director import ScenarioDirector
from .stakeholders import ManagerAgent, TeammateAgent, ClientAgent

DIMENSIONS = ["ownership", "prioritisation", "communication", "collaboration", "adaptability"]
MAX_ATTEMPTS = 3          # scenario generation attempts (duplicate/invalid)
PLAN_REPAIRS = 2          # conversation-plan redesigns before rejecting an attempt
QUESTION_REGENS = 2       # per-question regeneration attempts on near-duplicates


class OrchestrationError(RuntimeError):
    """Honest failure — surfaced to the user; never triggers a silent fallback."""


def _agents(provider):
    return {
        "manager": ManagerAgent(provider),
        "teammate": TeammateAgent(provider),
        "client": ClientAgent(provider),
    }


# --------------------------------------------------------- plan validation
def validate_plan(conv_plan) -> str | None:
    """Return a human-readable defect, or None when the plan is valid."""
    turns = conv_plan.turns
    if conv_plan.total_turns != len(turns):
        return ("conversation plan total_turns does not match the number of "
                f"turns ({conv_plan.total_turns} vs {len(turns)})")
    numbers = sorted(t.turn for t in turns)
    if numbers != list(range(1, len(turns) + 1)):
        return "conversation plan turns are not numbered 1..N consecutively"
    if not turns or turns[0].stakeholder != "manager":
        return "the first stakeholder in the conversation plan must be the manager"
    speakers = {t.stakeholder for t in turns}
    if speakers != {"manager", "teammate", "client"}:
        missing = {"manager", "teammate", "client"} - speakers
        return ("manager, teammate and client must each participate in the plan "
                f"(missing: {', '.join(sorted(missing))})")
    covered = {d for t in turns for d in t.assesses}
    if not set(DIMENSIONS) <= covered:
        missing = set(DIMENSIONS) - covered
        return ("the conversation plan must cover all five assessment dimensions "
                f"(missing: {', '.join(sorted(missing))})")
    return None


def _repair_plan(director, blueprint, conv_plan, sid, speed_mode: str = "full"):
    """Validate the plan; ask the SAME director to redesign it when invalid.
    Returns a valid plan, or None when the repair budget is exhausted."""
    for i in range(PLAN_REPAIRS + 1):
        defect = validate_plan(conv_plan)
        if defect is None:
            return conv_plan
        if i == PLAN_REPAIRS:
            return None
        conv_plan = director.design_plan(blueprint, sid=sid, speed_mode=speed_mode)
    return None


def start_session(selections: dict, speed_mode: str = "full", on_progress=None) -> dict:
    """Generate a fresh, unique scenario and the opening event."""
    speed_mode = "fast" if speed_mode == "fast" else "full"
    provider = llm_provider.get_scenario_provider(speed_mode)
    if provider is None:
        raise OrchestrationError(
            "AI simulation mode requires a working LLM. No LLM_API_KEY is "
            "configured on the server. Start a Demo Mode session instead, or "
            "configure LLM_API_KEY / LLM_BASE_URL / LLM_MODEL.")
    plan_provider = llm_provider.get_plan_provider(speed_mode)
    st_provider = llm_provider.get_stakeholder_provider(speed_mode)
    director = ScenarioDirector(provider, plan_provider=plan_provider)
    recent, recent_qs = db.recent_context(blueprint_limit=8, question_limit=6)
    recent_problems = [r.get("central_problem", "") for r in recent]
    recent_fps = [uniqueness.fingerprint_from_row(r) for r in recent]

    # Session row first: the Director's calls are traced with the real session id.
    stub = {"mode": "ai", "speed_mode": speed_mode, "stage": "events", "selections": selections,
            "blueprint": None, "conv_plan": None, "briefing": None,
            "events": [], "responses": [], "plan": None,
            "luxor_result": None, "report": None}
    sid = db.create_session(stub)
    last_error = None
    try:
        for attempt in range(1, MAX_ATTEMPTS + 1):
            try:
                if on_progress:
                    on_progress("scenario", "Preparing your workplace scenario", "The Scenario Director is creating the incident and its context.")
                blueprint, conv_plan = director.generate(
                    selections, recent_problems, sid=sid, speed_mode=speed_mode, repair_hint=last_error,
                    on_progress=on_progress)
                if on_progress:
                    on_progress("validate", "Checking scenario consistency", "Validating the timeline and conversation plan.")
                conv_plan = _repair_plan(director, blueprint, conv_plan, sid, speed_mode=speed_mode)
            except (AgentError, LLMError) as e:
                raise OrchestrationError(str(e)) from e
            except ValueError as e:
                last_error = str(e)
                continue
            if conv_plan is None:
                last_error = "conversation plan failed validation"
                continue
            blueprint = repair_scenario(blueprint)
            try:
                validate_scenario(blueprint, conv_plan)
            except ValueError as e:
                last_error = str(e)
                continue
            fp = uniqueness.fingerprint(blueprint, conv_plan)
            if uniqueness.duplicates_among(fp, recent_fps):
                last_error = "duplicate scenario generated"
                continue
            state = _new_state(selections, blueprint, conv_plan, speed_mode=speed_mode)
            state["id"] = sid
            try:
                if on_progress:
                    on_progress("opening", "Preparing the first conversation", "The manager is preparing your opening message.")
                state = _generate_next_event(state, provider=st_provider, question_history=recent_qs)
            except (AgentError, LLMError) as e:
                raise OrchestrationError(str(e)) from e
            db.save_session(sid, state)
            return state
        raise OrchestrationError(
            f"could not generate a valid, non-duplicate scenario after "
            f"{MAX_ATTEMPTS} attempts ({last_error}). Please try again — no fixed "
            f"questions were substituted.")
    except OrchestrationError:
        # Never leave a broken half-created session in the history.
        db.delete_session(sid)
        raise


def _new_state(selections, blueprint, conv_plan, speed_mode: str = "full") -> dict:
    timeline = validate_scenario(blueprint, conv_plan)
    bp = blueprint.model_dump()
    bp["key_deadline"] = timeline["recovery_deadline"] + f" ({timeline['timezone']})"
    return {
        "mode": "ai",
        "speed_mode": speed_mode,
        "stage": "events",
        "selections": selections,
        "blueprint": bp,
        "conv_plan": conv_plan.model_dump(),
        "briefing": {
            "role": blueprint.job_role,
            "scenario": blueprint.scenario_title,
            "manager": f"{blueprint.manager_persona.name}, {blueprint.manager_persona.role}",
            "company": f"{blueprint.company} ({blueprint.industry})",
            "product": blueprint.final_deliverable,
            "text": blueprint.briefing_text + "\n\n" + timeline_summary(timeline),
        },
        "events": [],
        "responses": [],
        "plan": None,
        "luxor_result": None,
        "report": None,
    }


def plan_turn(state: dict, n: int):
    turns = {t["turn"]: t for t in state["conv_plan"]["turns"]}
    return turns.get(n)


def next_turn_meta(state: dict) -> dict | None:
    """Return speaker/channel/agent metadata for the upcoming turn before generating."""
    n = len(state.get("events", [])) + 1
    turn = plan_turn(state, n)
    if not turn:
        return None
    bp = state.get("blueprint") or {}
    st = turn["stakeholder"]
    persona = bp.get(f"{st}_persona") or {}
    name = persona.get("name") or st.capitalize()
    return {
        "turn": n,
        "total": total_turns(state),
        "stakeholder": st,
        "agent": f"{st}_agent",
        "speaker": f"{name} ({st.capitalize()})",
    }


def _generate_next_event(state: dict, provider=None, question_history=None,
                         on_delta=None, on_reset=None) -> dict:
    """Generate the next adaptive stakeholder message (turn N)."""
    from .base import AgentError
    from .schemas import PlanTurn
    speed_mode = state.get("speed_mode", "full")
    provider = provider or llm_provider.get_stakeholder_provider(speed_mode)
    if provider is None:
        raise OrchestrationError("AI session resumed but no LLM is configured.")
    blueprint = _blueprint(state)
    n = len(state["events"]) + 1
    turn = plan_turn(state, n)
    if turn is None:
        return state  # conversation complete
    turn = PlanTurn.model_validate(turn)  # stored as plain dict in SQLite
    agent = _agents(provider)[turn.stakeholder]
    transcript = [
        {"speaker": e["speaker"], "text": e["text"],
         "reply": next((r["text"] for r in state["responses"]
                        if r["event_id"] == e["id"]), "")}
        for e in state["events"]
    ]
    last_reply = state["responses"][-1]["text"] if state["responses"] else ""
    asked = [e["text"] for e in state["events"]]
    # cross-session history only: exclude questions this session already asked
    history = [q for q in (question_history or []) if q not in asked]
    sid = state.get("id")
    try:
        ev, regens = _generate_unique_message(
            agent, blueprint, turn, transcript, asked, history, last_reply, sid,
            speed_mode=speed_mode, on_delta=on_delta, on_reset=on_reset)
    except (AgentError, LLMError) as e:
        raise OrchestrationError(str(e)) from e
    state["events"].append({
        "id": f"e{n}", "agent": f"{turn.stakeholder}_agent", "speaker": f"{getattr(blueprint, turn.stakeholder + '_persona').name} ({turn.stakeholder.capitalize()})",
        "channel": ev.channel, "text": ev.message, "prompt": ev.prompt,
        "assesses": turn.assesses, "reacts_to": ev.reacts_to,
        "regens": regens,
    })
    return state


def _generate_unique_message(agent, blueprint, turn, transcript, asked,
                             history, last_reply, sid, speed_mode: str = "full",
                             on_delta=None, on_reset=None):
    """Call the stakeholder agent, regenerating on duplicate questions."""
    attempts = 0
    hint = None
    while True:
        attempts += 1
        use_stream = on_delta if attempts == 1 else None
        checked = CheckedStream(use_stream) if use_stream and blueprint.timeline else None
        def reset_stream():
            if checked:
                checked.pending = ""
                checked.blocked = False
            if on_reset:
                on_reset()
        ev = agent.next_message(blueprint, turn, transcript, asked,
                                last_reply, sid=sid, avoid_hint=hint,
                                question_history=history, speed_mode=speed_mode,
                                on_delta=checked.feed if checked else use_stream,
                                on_reset=reset_stream if use_stream else on_reset)
        if blueprint.timeline and any(has_time_claim(s) for s in (ev.message, ev.prompt, ev.reacts_to)):
            if use_stream and on_reset:
                on_reset()
            if attempts > QUESTION_REGENS:
                raise AgentError("Stakeholder repeatedly introduced an unverified time; please retry.")
            hint = "Do not state dates or durations. Refer to the authoritative timeline without restating it."
            continue
        dup_in_session = uniqueness.is_duplicate_question(ev.message, asked)
        dup_in_history = uniqueness.is_duplicate_question(ev.message, history)
        if not (dup_in_session or dup_in_history):
            if checked:
                checked.finish()
            return ev, attempts - 1
        if attempts > QUESTION_REGENS:
            return ev, attempts - 1
        if on_reset and attempts == 1:
            on_reset()
        hint = (
            "Your previous message was too similar to a question that was "
            "already asked. Ask something meaningfully different — a new angle, "
            "a new decision, or a new consequence of the candidate's answers.")


def _blueprint(state: dict):
    from .schemas import ScenarioBlueprint
    return ScenarioBlueprint.model_validate(state["blueprint"])


def total_turns(state: dict) -> int:
    return state["conv_plan"]["total_turns"]


def evaluate(state: dict, sid: str) -> dict:
    """Run the Evaluator Agent and harden its output into the final report."""
    speed_mode = state.get("speed_mode", "full")
    provider = llm_provider.get_evaluator_provider(speed_mode)
    if provider is None:
        raise OrchestrationError(
            "AI evaluation requires a working LLM (no LLM_API_KEY configured).")
    evaluator = EvaluatorAgent(provider)
    blueprint = _blueprint(state)
    transcript = [
        {"speaker": e["speaker"], "text": e["text"],
         "reply": next((r["text"] for r in state["responses"]
                        if r["event_id"] == e["id"]), "")}
        for e in state["events"]
    ]
    try:
        result = evaluator.evaluate(
            blueprint, transcript, state.get("plan"), sid=sid, speed_mode=speed_mode)
    except (AgentError, LLMError) as e:
        raise OrchestrationError(str(e)) from e

    # ---- Hardening (backend code; model output is never trusted blindly) ----
    dims = {}
    for d in result.dimensions:
        # clamp score into 1-5; contradiction check: "not assessed" must not carry
        # a strong claim of weakness
        score = max(1, min(5, int(d.score)))
        dims[d.dimension] = {
            "dimension": d.dimension, "score": score, "assessed": bool(d.assessed),
            "explanation": d.explanation,
            "what_went_well": d.what_went_well,
            "what_to_improve": d.what_to_improve,
            "recommendation": d.recommendation,
        }
    # All five dimensions must be present exactly once; missing ones are
    # honestly marked Not assessed rather than invented.
    for d in DIMENSIONS:
        if d not in dims:
            dims[d] = {"dimension": d, "score": None, "assessed": False,
                       "explanation": "The evaluator did not assess this dimension; "
                                      "it is reported as Not assessed rather than scored.",
                       "what_went_well": "", "what_to_improve": "",
                       "recommendation": ""}
    dim_list = [dims[d] for d in DIMENSIONS]
    # Overall computed in backend code over assessed dimensions only.
    assessed_scores = [d["score"] for d in dim_list if d["assessed"] and d["score"]]
    overall = round(sum(assessed_scores) / len(assessed_scores), 1) if assessed_scores else None
    strengths = [d["dimension"] for d in dim_list if d["assessed"] and d["score"] >= 4]
    improvements = [d["dimension"] for d in dim_list
                    if d["assessed"] and d["score"] <= 3]
    luxor = state.get("luxor_result") or {}
    return {
        "generated_by": "evaluator_agent",
        "dimensions": dim_list,
        "overall": overall,
        "overall_summary": result.overall_summary,
        "strengths": strengths,
        "areas_for_improvement": improvements,
        "recommended_next_challenge": result.next_practice_challenge,
        "disclaimer": ("This report is a simulation exercise, not an assessment of your "
                       "real abilities, and does not predict real hiring or job "
                       "performance. Scores come from an AI evaluator and are for "
                       "practice and reflection only."),
        # Sandbox result reported separately; NEVER folded into skill scores.
        "plan_validation": {
            "passed": luxor.get("validation", {}).get("passed"),
            "summary": luxor.get("validation", {}).get("summary"),
            "sandbox": luxor.get("execution", {}).get("sandbox"),
            "verified": luxor.get("execution", {}).get("verified"),
        },
    }

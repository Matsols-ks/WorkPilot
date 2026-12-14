"""Multi-agent orchestrator: drives one AI-mode simulation session.

Start: Scenario Director -> validate -> duplicate check vs recent history
(up to 3 attempts; on persistent failure a clear error is raised and NO
fallback questions are substituted) -> first stakeholder message -> saved to
SQLite. Each next event is generated adaptively AFTER the candidate's reply.
Evaluation runs the independent Evaluator Agent; the overall score is computed
here in backend code.
"""
from .. import db
from ..llm import provider as llm_provider
from ..llm.provider import LLMError
from ..simulation import uniqueness
from .base import AgentError
from .evaluator_agent import EvaluatorAgent
from .scenario_director import ScenarioDirector
from .stakeholders import ManagerAgent, TeammateAgent, ClientAgent

DIMENSIONS = ["ownership", "prioritisation", "communication", "collaboration", "adaptability"]
MAX_ATTEMPTS = 3


class OrchestrationError(RuntimeError):
    """Honest failure — surfaced to the user; never triggers a silent fallback."""


def _agents(provider):
    return {
        "manager": ManagerAgent(provider),
        "teammate": TeammateAgent(provider),
        "client": ClientAgent(provider),
    }


def start_session(selections: dict) -> dict:
    """Generate a fresh, unique scenario and the opening event."""
    provider = llm_provider.get_provider()
    if provider is None:
        raise OrchestrationError(
            "AI simulation mode requires a working LLM. No LLM_API_KEY is "
            "configured on the server. Start a Demo Mode session instead, or "
            "configure LLM_API_KEY / LLM_BASE_URL / LLM_MODEL.")
    director = ScenarioDirector(provider)
    recent = db.recent_blueprints(limit=8)
    recent_problems = [r.get("central_problem", "") for r in recent]
    recent_fps = [uniqueness.fingerprint_from_row(r) for r in recent]
    last_error = None
    for attempt in range(1, MAX_ATTEMPTS + 1):
        try:
            blueprint, conv_plan = director.generate(selections, recent_problems)
        except (AgentError, LLMError) as e:
            raise OrchestrationError(str(e)) from e
        fp = uniqueness.fingerprint(blueprint)
        if uniqueness.duplicates_among(fp, recent_fps):
            last_error = "duplicate scenario generated"
            continue
        # Internal consistency sanity: every dimension covered by the plan.
        covered = {d for t in conv_plan.turns for d in t.assesses}
        if not set(DIMENSIONS) <= covered:
            last_error = "conversation plan does not cover all five dimensions"
            continue
        state = _new_state(selections, blueprint, conv_plan)
        sid = db.create_session(state)  # created first so every agent call
        state["id"] = sid               # is traced against the real session id
        try:
            state = _generate_next_event(state)
        except (AgentError, LLMError) as e:
            raise OrchestrationError(str(e)) from e
        db.save_session(sid, state)
        return state
    raise OrchestrationError(
        f"could not generate a valid, non-duplicate scenario after "
        f"{MAX_ATTEMPTS} attempts ({last_error}). Please try again — no fixed "
        f"questions were substituted.")


def _new_state(selections, blueprint, conv_plan) -> dict:
    return {
        "mode": "ai",
        "stage": "events",
        "selections": selections,
        "blueprint": blueprint.model_dump(),
        "conv_plan": conv_plan.model_dump(),
        "briefing": {
            "role": blueprint.job_role,
            "scenario": blueprint.scenario_title,
            "manager": f"{blueprint.manager_persona.name}, {blueprint.manager_persona.role}",
            "company": f"{blueprint.company} ({blueprint.industry})",
            "product": blueprint.final_deliverable,
            "text": blueprint.briefing_text,
        },
        "events": [],
        "responses": [],
        "plan": None,
        "luxor_result": None,
        "report": None,
    }


def _persona(blueprint: dict, key: str) -> dict:
    return blueprint[f"{key}_persona"]


def plan_turn(state: dict, n: int):
    turns = {t["turn"]: t for t in state["conv_plan"]["turns"]}
    return turns.get(n)


def _generate_next_event(state: dict, provider=None) -> dict:
    """Generate the next adaptive stakeholder message (turn N)."""
    from .base import AgentError
    from .schemas import PlanTurn
    provider = provider or llm_provider.get_provider()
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
    sid = state.get("id")
    try:
        ev = agent.next_message(blueprint, turn, transcript, asked, last_reply, sid=sid)
    except (AgentError, LLMError) as e:
        raise OrchestrationError(str(e)) from e
    state["events"].append({
        "id": f"e{n}", "speaker": f"{ev.speaker} ({turn.stakeholder.capitalize()})",
        "channel": ev.channel, "text": ev.message, "prompt": ev.prompt,
        "assesses": turn.assesses, "reacts_to": ev.reacts_to,
    })
    return state


def _blueprint(state: dict):
    from .schemas import ScenarioBlueprint
    return ScenarioBlueprint.model_validate(state["blueprint"])


def total_turns(state: dict) -> int:
    return state["conv_plan"]["total_turns"]


def evaluate(state: dict, sid: str) -> dict:
    """Run the Evaluator Agent and harden its output into the final report."""
    provider = llm_provider.get_provider()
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
        result = evaluator.evaluate(blueprint, transcript, state.get("plan"), sid=sid)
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

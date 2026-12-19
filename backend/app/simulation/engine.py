"""Session engine: manages one simulation run's state and progression.

Stages: briefing -> events -> plan -> luxor -> report
"""
from .. import db
from . import scenario


class SimulationError(Exception):
    pass


def new_session() -> dict:
    """Demo Mode: the original fixed scenario (explicitly labelled in the UI)."""
    state = {
        "mode": "demo",
        "stage": "events",
        "briefing": scenario.BRIEFING,
        "events": scenario.EVENTS,
        "responses": [],
        "plan": None,
        "luxor_result": None,
        "report": None,
    }
    sid = db.create_session(state)
    state["id"] = sid
    return state


def new_ai_session(selections: dict, speed_mode: str = "full", on_progress=None) -> dict:
    """AI Mode: Scenario Director -> uniqueness check -> adaptive conversation."""
    from ..agents import orchestrator
    return orchestrator.start_session(selections, speed_mode=speed_mode, on_progress=on_progress)


def total_events(state: dict) -> int:
    if state.get("mode") == "ai" and state.get("conv_plan"):
        return state["conv_plan"]["total_turns"]
    return len(state.get("events", []))


def get(sid: str) -> dict:
    state = db.load_session(sid)
    if state is None:
        raise SimulationError("session not found")
    return state


def current_event(state: dict):
    answered = {r["event_id"] for r in state["responses"]}
    for ev in state["events"]:
        if ev["id"] not in answered:
            return ev
    return None


def _record_reply(sid: str, event_id: str, text: str) -> dict:
    """Validate and append the candidate reply without invoking the LLM yet."""
    state = get(sid)
    text = (text or "").strip()
    if not text:
        raise SimulationError("response text is required")
    if len(text) > 4000:
        raise SimulationError("response too long (max 4000 characters)")
    ev = current_event(state)
    if ev is None or ev["id"] != event_id:
        raise SimulationError(f"event '{event_id}' is not the current pending event")
    state["responses"].append({"event_id": event_id, "text": text})
    return state


def respond(sid: str, event_id: str, text: str, on_delta=None, on_reset=None) -> dict:
    state = _record_reply(sid, event_id, text)
    if state.get("mode") == "ai":
        # Adaptive: generate the NEXT stakeholder message only after this reply.
        # Failures surface honestly — no hardcoded fallback questions.
        from ..agents import orchestrator
        from ..agents.orchestrator import OrchestrationError
        try:
            state = orchestrator._generate_next_event(
                state, question_history=db.recent_questions(limit=6),
                on_delta=on_delta, on_reset=on_reset)
        except OrchestrationError as e:
            # Response saved; conversation cannot continue without the LLM.
            db.save_session(sid, state)
            raise SimulationError(
                f"your reply was saved, but the AI stakeholder could not generate "
                f"the next message: {e}") from e
    nxt = current_event(state)
    state["stage"] = "events" if nxt else "plan"
    db.save_session(sid, state)
    return {"ok": True, "stage": state["stage"], "next_event": nxt,
            "progress": {"answered": len(state["responses"]),
                         "total": total_events(state)},
            "state": state}


def retry(sid: str) -> dict:
    """Retry a failed next-event generation WITHOUT losing any saved answers.
    Available in AI mode when a reply was saved but the next stakeholder
    message could not be generated (LLM failure)."""
    state = get(sid)
    if state.get("mode") != "ai":
        raise SimulationError("retry is only available in AI-mode simulations")
    ev = current_event(state)
    if ev is not None:
        raise SimulationError("there is no failed generation to retry — answer "
                              "the pending message first")
    if len(state.get("responses", [])) >= total_events(state):
        raise SimulationError("the conversation is already complete")
    from ..agents import orchestrator
    from ..agents.orchestrator import OrchestrationError
    try:
        state = orchestrator._generate_next_event(
            state, question_history=db.recent_questions(limit=6))
    except OrchestrationError as e:
        db.save_session(sid, state)  # answers preserved
        raise SimulationError(
            f"the AI stakeholder could not generate the next message: {e}") from e
    state["stage"] = "events"
    db.save_session(sid, state)
    return {"ok": True, "stage": state["stage"], "next_event": current_event(state),
            "progress": {"answered": len(state["responses"]),
                         "total": total_events(state)},
            "state": state}


VALID_PRIORITIES = {"high", "medium", "low"}


def submit_plan(sid: str, plan: dict) -> dict:
    state = get(sid)
    if current_event(state) is not None:
        raise SimulationError("answer all conversation events before submitting a plan")
    if state.get("mode") == "ai" and not (plan.get("launch_date") or "").strip():
        raise SimulationError("A target completion date is required.")
    plan = _validate_plan_shape(plan)
    state["plan"] = plan
    state["stage"] = "luxor"
    db.save_session(sid, state)
    return state


def _iso(s):
    import re
    return bool(re.match(r"^\d{4}-\d{2}-\d{2}$", s or ""))


def _validate_plan_shape(plan: dict) -> dict:
    if not isinstance(plan, dict):
        raise SimulationError("plan must be a JSON object")
    tasks = plan.get("tasks")
    if not isinstance(tasks, list) or not tasks:
        raise SimulationError("plan must include at least one task")
    clean_tasks = []
    for i, t in enumerate(tasks):
        if not isinstance(t, dict) or not (t.get("title") or "").strip():
            raise SimulationError(f"task {i+1} must have a title")
        owner = (t.get("owner") or "").strip() or None  # empty owner allowed; Luxor flags it
        deadline = (t.get("deadline") or "").strip() or None
        if deadline and not _iso(deadline):
            raise SimulationError(f"task '{t['title']}': deadline must be YYYY-MM-DD")
        priority = (t.get("priority") or "").strip().lower()
        if priority and priority not in VALID_PRIORITIES:
            raise SimulationError(f"task '{t['title']}': priority must be high/medium/low")
        deps = t.get("depends_on") or []
        if not isinstance(deps, list) or not all(isinstance(d, str) and d.strip() for d in deps):
            raise SimulationError(f"task '{t['title']}': depends_on must be a list of task titles")
        clean_tasks.append({
            "title": t["title"].strip(), "owner": owner, "deadline": deadline,
            "priority": priority or "medium", "depends_on": [d.strip() for d in deps],
            "note": (t.get("note") or "").strip(),
        })
    plan = dict(plan)
    plan["tasks"] = clean_tasks
    plan["launch_date"] = (plan.get("launch_date") or scenario.LAUNCH_DATE).strip()
    if not _iso(plan["launch_date"]):
        raise SimulationError("launch_date must be YYYY-MM-DD")
    plan["stakeholder_communication"] = bool(plan.get("stakeholder_communication"))
    plan["risk_note"] = (plan.get("risk_note") or "").strip()
    return plan


def finish(sid: str, report: dict):
    state = get(sid)
    state["report"] = report
    state["stage"] = "report"
    db.save_session(sid, state)
    return state

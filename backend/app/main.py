"""WorkPilot API — FastAPI application.

Clean API structure:
    POST /api/sessions                create session (returns briefing + first event)
    GET  /api/sessions/{sid}          full session state (resume)
    POST /api/sessions/{sid}/respond  answer the current event
    POST /api/sessions/{sid}/plan     submit structured recovery plan -> runs Luxor validation
    POST /api/sessions/{sid}/evaluate produce the final performance report
Also serves the built frontend (frontend/dist) at /.
"""
import os

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from . import db, luxor
from .agents import diagnostics, orchestrator
from .evaluation import evaluator
from .llm import provider as llm_provider
from .simulation import engine

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DIST = os.path.join(ROOT, "frontend", "dist")

app = FastAPI(title="WorkPilot API", version="0.2.0")


class RespondBody(BaseModel):
    event_id: str
    text: str


class PlanBody(dict):
    pass


class StartBody(BaseModel):
    """Optional start options. mode defaults to "demo" (the original fixed
    scenario, explicitly labelled in the UI). mode="ai" runs the multi-agent
    platform and REQUIRES a working server-side LLM."""
    mode: str = "demo"
    role: str | None = None
    industry: str | None = None
    difficulty: str | None = None
    scenario_type: str | None = None


def _http_err(exc: engine.SimulationError, code: int):
    raise HTTPException(code, str(exc))


@app.post("/api/sessions")
def create_session(body: StartBody | None = None):
    body = body or StartBody()
    if body.mode == "ai":
        try:
            state = engine.new_ai_session({
                "role": body.role, "industry": body.industry,
                "difficulty": body.difficulty, "scenario_type": body.scenario_type})
        except orchestrator.OrchestrationError as e:
            raise HTTPException(503, str(e)) from e
        return _public(state)
    state = engine.new_session()
    return _public(state)


@app.get("/api/sessions/{sid}")
def get_session(sid: str):
    try:
        return _public(engine.get(sid))
    except engine.SimulationError as e:
        _http_err(e, 404)


@app.post("/api/sessions/{sid}/respond")
def respond(sid: str, body: RespondBody):
    try:
        result = engine.respond(sid, body.event_id, body.text)
    except engine.SimulationError as e:
        _http_err(e, 400)
    state = engine.get(sid)
    result["session"] = _public(state)
    return result


@app.post("/api/sessions/{sid}/plan")
def submit_plan(sid: str, plan: dict):
    """Submit the structured recovery plan; runs the Luxor Sandbox validation and
    returns the genuine execution status + validation results."""
    try:
        state = engine.submit_plan(sid, plan)
    except engine.SimulationError as e:
        _http_err(e, 400)
    result = luxor.run_plan_validation(state["plan"])
    state["luxor_result"] = result
    db.save_session(sid, state)
    return {"luxor_result": result, "session": _public(state)}


@app.post("/api/sessions/{sid}/evaluate")
def evaluate(sid: str):
    try:
        state = engine.get(sid)
    except engine.SimulationError as e:
        raise HTTPException(404, str(e)) from e
    if state.get("luxor_result") is None:
        raise HTTPException(400, "submit the recovery plan (and sandbox validation) before requesting evaluation")
    if state.get("mode") == "ai":
        # AI evaluation via the independent Evaluator Agent (no silent fallback
        # to the rule-based evaluator — that would fake an AI report).
        try:
            report = orchestrator.evaluate(state, sid)
        except orchestrator.OrchestrationError as e:
            raise HTTPException(503, str(e)) from e
    else:
        report = evaluator.evaluate(state)
    state = engine.finish(sid, report)
    return {"report": report, "session": _public(state)}


@app.get("/api/llm-status")
def llm_status():
    """Honest report of whether an LLM dialogue layer is configured (never faked)."""
    return llm_provider.llm_status()


@app.get("/api/agents/status")
def agents_status():
    """Agent Activity Monitor: per-agent status, model, latency, retries.
    Never exposes credentials, prompts or chain-of-thought."""
    out = diagnostics.agent_status()
    out["retry_stats"] = diagnostics.retry_stats()
    return out


@app.get("/api/sessions/{sid}/agent-traces")
def session_agent_traces(sid: str):
    """Structured agent execution trace for one session (developer panel)."""
    return {"sid": sid, "traces": diagnostics.traces_for_session(sid)}


@app.post("/api/agents/smoke-test")
def agents_smoke_test():
    """Genuine live per-agent smoke test against the configured provider.
    Requires real LLM credentials; reports honest per-agent results."""
    return diagnostics.smoke_test()


@app.get("/api/history")
def history():
    """Simulation history for the compare page: one row per session."""
    out = []
    for row in db.list_sessions():
        report = json.loads(row["report"]) if row.get("report") else None
        entry = {
            "id": row["id"], "created_at": row["created_at"], "stage": row["stage"],
            "mode": row.get("mode") or "demo",
            "overall": report.get("overall") if report else None,
            "dimensions": ({d["dimension"]: d.get("score") for d in report["dimensions"]}
                            if report else None),
        }
        out.append(entry)
    return {"sessions": out}


def _public(state: dict) -> dict:
    """Session view for the frontend (answers + prompts; internal signal tables,
    hidden objectives and evaluation criteria stripped)."""
    events = [{k: v for k, v in e.items() if k not in ("signals",)}
              for e in state.get("events", [])]
    blueprint = None
    if state.get("blueprint"):
        b = state["blueprint"]
        blueprint = {  # scenario context panel; hidden assessment data stripped
            "scenario_title": b["scenario_title"], "company": b["company"],
            "industry": b["industry"], "job_role": b["job_role"],
            "difficulty": b["difficulty"], "scenario_type": b["scenario_type"],
            "central_problem": b["central_problem"], "constraints": b["constraints"],
            "key_deadline": b["key_deadline"],
            "manager": b["manager_persona"]["name"],
            "teammate": b["teammate_persona"]["name"],
            "client": b["client_persona"]["name"],
            "final_deliverable": b["final_deliverable"],
        }
    return {
        "id": state["id"], "stage": state["stage"], "mode": state.get("mode", "demo"),
        "briefing": state.get("briefing"),
        "blueprint": blueprint,
        "events": events, "answered": len(state.get("responses", [])),
        "total": engine.total_events(state),
        "plan": state.get("plan"), "luxor_result": state.get("luxor_result"),
        "report": state.get("report"),
    }


import json  # noqa: E402  (used by /api/history report parsing)


if os.path.isdir(DIST):
    app.mount("/assets", StaticFiles(directory=os.path.join(DIST, "assets")), name="assets")

    @app.get("/")
    def index():
        return FileResponse(os.path.join(DIST, "index.html"))

db.init_db()

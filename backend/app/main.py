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
from .evaluation import evaluator
from .llm import provider as llm_provider
from .simulation import engine

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DIST = os.path.join(ROOT, "frontend", "dist")

app = FastAPI(title="WorkPilot API", version="0.1.0")


class RespondBody(BaseModel):
    event_id: str
    text: str


class PlanBody(dict):
    pass


def _http_err(exc: engine.SimulationError, code: int):
    raise HTTPException(code, str(exc))


@app.post("/api/sessions")
def create_session():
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
    report = evaluator.evaluate(state)
    state = engine.finish(sid, report)
    return {"report": report, "session": _public(state)}


@app.get("/api/llm-status")
def llm_status():
    """Honest report of whether an LLM dialogue layer is configured (never faked)."""
    return llm_provider.llm_status()


def _public(state: dict) -> dict:
    """Session view for the frontend (answers + prompts; internal signal tables stripped)."""
    events = [{k: v for k, v in e.items() if k != "signals"} for e in state.get("events", [])]
    return {
        "id": state["id"], "stage": state["stage"], "briefing": state.get("briefing"),
        "events": events, "answered": len(state.get("responses", [])),
        "plan": state.get("plan"), "luxor_result": state.get("luxor_result"),
        "report": state.get("report"),
    }


if os.path.isdir(DIST):
    app.mount("/assets", StaticFiles(directory=os.path.join(DIST, "assets")), name="assets")

    @app.api_route("/", methods=["GET", "HEAD"])
    def index():
        return FileResponse(os.path.join(DIST, "index.html"))

db.init_db()

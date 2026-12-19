"""WorkPilot API — FastAPI application.

Clean API structure:
    POST /api/sessions                create session (returns briefing + first event)
    GET  /api/sessions/{sid}          full session state (resume)
    POST /api/sessions/{sid}/respond  answer the current event
    POST /api/sessions/{sid}/plan     submit structured recovery plan -> runs Luxor validation
    POST /api/sessions/{sid}/evaluate produce the final performance report
Also serves the built frontend (frontend/dist) at /.
"""
import json
import os
import queue
import threading

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from . import db, luxor, session_token
from .agents import diagnostics, orchestrator
from .evaluation import evaluator
from .llm import provider as llm_provider
from .simulation import engine
from .simulation.timeline import canonical_timeline

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DIST = os.path.join(ROOT, "frontend", "dist")

llm_provider.load_dotenv(os.path.join(ROOT, ".env"))

app = FastAPI(title="WorkPilot API", version="0.2.0")
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$|^https://[a-zA-Z0-9-]+\.vercel\.app$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def _restore_serverless_session(request, call_next):
    path = request.url.path
    if path.startswith("/api/sessions/"):
        token = request.headers.get("x-workpilot-state")
        if token:
            parts = path.split("/")
            sid = parts[3] if len(parts) > 3 else None
            if sid:
                restored = session_token.unseal_state(token, expected_sid=sid)
                if restored:
                    db.upsert_session(restored)
    return await call_next(request)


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
    speed_mode: str = "full"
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
                "difficulty": body.difficulty, "scenario_type": body.scenario_type},
                speed_mode=body.speed_mode)
        except orchestrator.OrchestrationError as e:
            raise HTTPException(503, str(e)) from e
        return _public(state)
    state = engine.new_session()
    return _public(state)


@app.post("/api/sessions/stream")
def create_session_stream(body: StartBody):
    """Stream actual start milestones; Fast Mode uses one scenario/plan call."""
    if body.mode != "ai":
        raise HTTPException(400, "The streaming start endpoint is for AI simulations.")
    q = queue.Queue()

    def work():
        try:
            state = engine.new_ai_session({"role": body.role, "industry": body.industry,
                "difficulty": body.difficulty, "scenario_type": body.scenario_type},
                speed_mode=body.speed_mode,
                on_progress=lambda stage, title, detail: q.put(("progress", {
                    "stage": stage, "title": title, "detail": detail})))
            q.put(("done", _public(state)))
        except orchestrator.OrchestrationError as exc:
            q.put(("error", {"detail": str(exc)}))
        except Exception:  # Do not expose internal errors or provider credentials.
            q.put(("error", {"detail": "Scenario preparation failed. Please retry."}))
        finally:
            q.put(None)

    def events():
        yield _sse("progress", {"stage": "accepted", "title": "Request received",
                               "detail": "Connecting to scenario preparation."})
        threading.Thread(target=work, daemon=True).start()
        while True:
            item = q.get()
            if item is None:
                break
            yield _sse(*item)
    return StreamingResponse(events(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})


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
    state = result.pop("state")
    result["session"] = _public(state)
    return result


def _sse(event: str, data: dict) -> str:
    return f"event: {event}\ndata: {json.dumps(data)}\n\n"


@app.post("/api/sessions/{sid}/respond/stream")
def respond_stream(sid: str, body: RespondBody):
    """Stream the next stakeholder message token-by-token over SSE (real LLM tokens only)."""
    try:
        state = engine._record_reply(sid, body.event_id, body.text)
    except engine.SimulationError as e:
        _http_err(e, 400)

    is_ai = state.get("mode") == "ai"
    meta = orchestrator.next_turn_meta(state) if is_ai else None

    if not is_ai or meta is None:
        nxt = engine.current_event(state)
        state["stage"] = "events" if nxt else "plan"
        db.save_session(sid, state)
        payload = {
            "ok": True,
            "stage": state["stage"],
            "next_event": nxt,
            "progress": {"answered": len(state["responses"]), "total": engine.total_events(state)},
            "session": _public(state),
        }
        return StreamingResponse(iter([_sse("done", payload)]), media_type="text/event-stream")

    q: queue.Queue = queue.Queue()
    recent_qs = db.recent_questions(limit=6)

    def _worker():
        try:
            st = orchestrator._generate_next_event(
                state,
                question_history=recent_qs,
                on_delta=lambda txt: q.put(("delta", {"text": txt})),
                on_reset=lambda: q.put(("reset", {})),
            )
            nxt = engine.current_event(st)
            st["stage"] = "events" if nxt else "plan"
            db.save_session(sid, st)
            q.put(("done", {
                "ok": True,
                "stage": st["stage"],
                "next_event": nxt,
                "progress": {"answered": len(st["responses"]), "total": engine.total_events(st)},
                "session": _public(st),
            }))
        except orchestrator.OrchestrationError as e:
            db.save_session(sid, state)  # candidate answer is never lost
            q.put(("error", {
                "detail": f"your reply was saved, but the AI stakeholder could not generate the next message: {e}",
                "session": _public(state),
            }))
        except Exception as e:  # noqa: BLE001
            db.save_session(sid, state)
            q.put(("error", {"detail": str(e), "session": _public(state)}))
        finally:
            q.put(None)

    def _gen():
        yield _sse("start", meta)
        threading.Thread(target=_worker, daemon=True).start()
        while True:
            item = q.get()
            if item is None:
                break
            ev_name, data = item
            yield _sse(ev_name, data)

    return StreamingResponse(
        _gen(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@app.post("/api/sessions/{sid}/retry")
def retry_generation(sid: str):
    """Retry a failed AI next-event generation; saved answers are never lost."""
    try:
        result = engine.retry(sid)
    except engine.SimulationError as e:
        code = 404 if "not found" in str(e) else 400
        raise HTTPException(code, str(e)) from e
    state = result.pop("state")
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


@app.get("/api/sessions")
def list_sessions():
    """All sessions (for the sidebar's current-simulation list and resume)."""
    out = []
    for row in db.list_sessions():
        report = json.loads(row["report"]) if row.get("report") else None
        out.append({
            "id": row["id"], "created_at": row["created_at"],
            "stage": row["stage"], "mode": row.get("mode") or "demo",
            "overall": report.get("overall") if report else None,
        })
    return {"sessions": out}


@app.get("/api/agents/status")
def agents_status():
    """Agent Activity Monitor: per-agent status, model, latency, retries,
    last successful call. Never exposes credentials, prompts or
    chain-of-thought. Global view — for the CURRENT session's health use
    GET /api/sessions/{sid}/agents-status (a previous session's HEALTHY
    status is never proof for this one)."""
    out = diagnostics.agent_status()
    out["retry_stats"] = diagnostics.retry_stats()
    return out


@app.get("/api/sessions/{sid}/agents-status")
def session_agents_status(sid: str):
    """Per-agent status derived ONLY from this session's own traces."""
    try:
        engine.get(sid)
    except engine.SimulationError as e:
        raise HTTPException(404, str(e)) from e
    return diagnostics.agent_status_for_session(sid)


@app.get("/api/sessions/{sid}/agent-traces")
def session_agent_traces(sid: str):
    """Structured agent execution trace for one session (developer panel)."""
    return {"sid": sid, "traces": diagnostics.traces_for_session(sid)}


SMOKE_WARNING = ("This smoke test makes multiple REAL, PAID LLM requests (about "
                 "five calls, one per agent). It requires the administrative "
                 "token configured in SMOKE_ADMIN_TOKEN on the server.")


@app.post("/api/agents/smoke-test")
def agents_smoke_test(body: dict | None = None, x_admin_token: str = Header(default=None)):
    """Genuine live per-agent smoke test against the configured provider.

    Security: requires explicit initiation with {"confirm": true} AND the
    X-Admin-Token header matching the server's SMOKE_ADMIN_TOKEN. If no
    SMOKE_ADMIN_TOKEN is configured the endpoint is disabled entirely — it is
    never publicly callable. Reports honest per-agent results; never fakes
    success and never exposes prompts or credentials."""
    expected = os.environ.get("SMOKE_ADMIN_TOKEN")
    if not expected:
        raise HTTPException(503, "agent smoke test is disabled: no SMOKE_ADMIN_TOKEN "
                                 "is configured on the server. " + SMOKE_WARNING)
    if not x_admin_token or x_admin_token != expected:
        raise HTTPException(401, "invalid or missing X-Admin token")
    body = body or {}
    if body.get("confirm") is not True:
        raise HTTPException(400, "explicit confirmation required: POST "
                                 '{"confirm": true}. ' + SMOKE_WARNING)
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
            "timeline": None,
        }
        if b.get("timeline"):
            from .agents.schemas import TimelineSpec
            blueprint["timeline"] = canonical_timeline(TimelineSpec.model_validate(b["timeline"]))
    p = state.get("conv_plan")
    return {
        "id": state["id"], "stage": state["stage"], "mode": state.get("mode", "demo"),
        "speed_mode": state.get("speed_mode", "full"),
        "briefing": state.get("briefing"),
        "blueprint": blueprint,
        "conv_plan": ({"total_turns": p["total_turns"],
                       "turns": [{"turn": t["turn"], "stakeholder": t["stakeholder"],
                                  "intent": t["intent"]}
                                  for t in p["turns"]]}
                      if p else None),
        "events": events, "responses": state.get("responses", []),
        "answered": len(state.get("responses", [])),
        "total": engine.total_events(state),
        "plan": state.get("plan"), "luxor_result": state.get("luxor_result"),
        "report": state.get("report"),
        "state_token": session_token.seal_state(state),
    }


if os.path.isdir(DIST):
    _assets_dir = os.path.join(DIST, "assets")
    if os.path.isdir(_assets_dir):
        app.mount("/assets", StaticFiles(directory=_assets_dir), name="assets")

    @app.middleware("http")
    async def _no_cache_frontend(request, call_next):
        response = await call_next(request)
        if request.url.path == "/" or request.url.path.startswith("/assets/"):
            response.headers["Cache-Control"] = "no-store, must-revalidate"
        return response

    _index_html = os.path.join(DIST, "index.html")
    if os.path.isfile(_index_html):
        @app.get("/")
        def index():
            return FileResponse(
                _index_html,
                headers={"Cache-Control": "no-store, must-revalidate"},
            )

db.init_db()

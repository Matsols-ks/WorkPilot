"""SQLite persistence for simulation sessions and results."""
import json
import os
import sqlite3
import threading
import time
import uuid

DB_PATH = os.environ.get("WORKPILOT_DB", os.path.join(os.path.dirname(__file__), "..", "data", "workpilot.db"))
_lock = threading.Lock()


def _connect():
    os.makedirs(os.path.dirname(os.path.abspath(DB_PATH)), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with _lock, _connect() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS sessions (
                id TEXT PRIMARY KEY,
                created_at REAL NOT NULL,
                stage TEXT NOT NULL,
                briefing TEXT,
                events TEXT,
                responses TEXT,
                plan TEXT,
                luxor_result TEXT,
                report TEXT
            )
            """
        )
        # Phase 4: AI-mode columns (nullable; demo sessions simply leave them NULL).
        cols = {r[1] for r in conn.execute("PRAGMA table_info(sessions)")}
        for col in ("mode", "selections", "blueprint", "conv_plan"):
            if col not in cols:
                conn.execute(f"ALTER TABLE sessions ADD COLUMN {col} TEXT")
    from .agents import diagnostics
    diagnostics.init()


def create_session(state: dict) -> str:
    sid = uuid.uuid4().hex[:12]
    with _lock, _connect() as conn:
        conn.execute(
            "INSERT INTO sessions (id, created_at, stage, briefing, events, responses, "
            "plan, luxor_result, report, mode, selections, blueprint, conv_plan) "
            "VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (sid, time.time(), state["stage"], json.dumps(state.get("briefing")),
             json.dumps(state.get("events", [])), json.dumps(state.get("responses", [])),
             None, None, None, state.get("mode", "demo"),
             json.dumps(state.get("selections")), json.dumps(state.get("blueprint")),
             json.dumps(state.get("conv_plan"))),
        )
    return sid


def save_session(sid: str, state: dict):
    with _lock, _connect() as conn:
        conn.execute(
            "UPDATE sessions SET stage=?, briefing=?, events=?, responses=?, plan=?, "
            "luxor_result=?, report=?, mode=?, selections=?, blueprint=?, conv_plan=? "
            "WHERE id=?",
            (state["stage"], json.dumps(state.get("briefing")),
             json.dumps(state.get("events", [])), json.dumps(state.get("responses", [])),
             json.dumps(state.get("plan")), json.dumps(state.get("luxor_result")),
             json.dumps(state.get("report")), state.get("mode", "demo"),
             json.dumps(state.get("selections")), json.dumps(state.get("blueprint")),
             json.dumps(state.get("conv_plan")), sid),
        )


def load_session(sid: str):
    with _lock, _connect() as conn:
        row = conn.execute("SELECT * FROM sessions WHERE id=?", (sid,)).fetchone()
    if not row:
        return None
    def _j(v):
        return json.loads(v) if v else None
    return {
        "id": row["id"], "created_at": row["created_at"], "stage": row["stage"],
        "mode": row["mode"] or "demo",
        "selections": _j(row["selections"]),
        "blueprint": _j(row["blueprint"]),
        "conv_plan": _j(row["conv_plan"]),
        "briefing": _j(row["briefing"]),
        "events": _j(row["events"]) or [],
        "responses": _j(row["responses"]) or [],
        "plan": _j(row["plan"]),
        "luxor_result": _j(row["luxor_result"]),
        "report": _j(row["report"]),
    }


def recent_blueprints(limit: int = 8) -> list:
    """Recent AI-mode blueprints + plans (as plain dicts) for uniqueness checks."""
    with _lock, _connect() as conn:
        rows = conn.execute(
            "SELECT blueprint, conv_plan FROM sessions WHERE blueprint IS NOT NULL "
            "ORDER BY created_at DESC LIMIT ?", (limit,)).fetchall()
    out = []
    for r in rows:
        try:
            b = json.loads(r["blueprint"])
            b["conv_plan"] = json.loads(r["conv_plan"]) if r["conv_plan"] else None
            out.append(b)
        except (ValueError, TypeError):
            continue
    return out


def recent_questions(limit: int = 30) -> list:
    """Recently asked AI-mode stakeholder questions (cross-session history),
    used to reject questions that merely re-ask a recent scenario's questions."""
    out = []
    with _lock, _connect() as conn:
        rows = conn.execute(
            "SELECT events FROM sessions WHERE mode='ai' AND events IS NOT NULL "
            "ORDER BY created_at DESC LIMIT ?", (limit,)).fetchall()
    for r in rows:
        try:
            events = json.loads(r["events"])
        except (ValueError, TypeError):
            continue
        for e in events or []:
            if isinstance(e, dict) and e.get("text"):
                out.append(e["text"])
    return out


def delete_session(sid: str):
    """Remove a session stub (used when scenario generation fails permanently
    so history never shows broken half-created sessions)."""
    with _lock, _connect() as conn:
        conn.execute("DELETE FROM sessions WHERE id=?", (sid,))


def list_sessions():
    with _lock, _connect() as conn:
        rows = conn.execute(
            "SELECT id, created_at, stage, mode, report FROM sessions "
            "ORDER BY created_at DESC").fetchall()
    return [dict(r) for r in rows]

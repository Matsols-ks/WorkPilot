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


def create_session(state: dict) -> str:
    sid = uuid.uuid4().hex[:12]
    with _lock, _connect() as conn:
        conn.execute(
            "INSERT INTO sessions (id, created_at, stage, briefing, events, responses, plan, luxor_result, report) "
            "VALUES (?,?,?,?,?,?,?,?,?)",
            (sid, time.time(), state["stage"], json.dumps(state.get("briefing")),
             json.dumps(state.get("events", [])), json.dumps(state.get("responses", [])),
             None, None, None),
        )
    return sid


def save_session(sid: str, state: dict):
    with _lock, _connect() as conn:
        conn.execute(
            "UPDATE sessions SET stage=?, briefing=?, events=?, responses=?, plan=?, luxor_result=?, report=? WHERE id=?",
            (state["stage"], json.dumps(state.get("briefing")), json.dumps(state.get("events", [])),
             json.dumps(state.get("responses", [])), json.dumps(state.get("plan")),
             json.dumps(state.get("luxor_result")), json.dumps(state.get("report")), sid),
        )


def load_session(sid: str):
    with _lock, _connect() as conn:
        row = conn.execute("SELECT * FROM sessions WHERE id=?", (sid,)).fetchone()
    if not row:
        return None
    return {
        "id": row["id"], "created_at": row["created_at"], "stage": row["stage"],
        "briefing": json.loads(row["briefing"]) if row["briefing"] else None,
        "events": json.loads(row["events"]) if row["events"] else [],
        "responses": json.loads(row["responses"]) if row["responses"] else [],
        "plan": json.loads(row["plan"]) if row["plan"] else None,
        "luxor_result": json.loads(row["luxor_result"]) if row["luxor_result"] else None,
        "report": json.loads(row["report"]) if row["report"] else None,
    }


def list_sessions():
    with _lock, _connect() as conn:
        rows = conn.execute("SELECT id, created_at, stage, report FROM sessions ORDER BY created_at DESC").fetchall()
    return [dict(r) for r in rows]

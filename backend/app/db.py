"""SQLite persistence for simulation sessions and results."""
import json
import os
import sqlite3
import tempfile
import threading
import time
import uuid

_LOCAL_DEFAULT_DB = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "data", "workpilot.db"))


def _default_db_path() -> str:
    env_path = os.environ.get("WORKPILOT_DB", "").strip()
    if env_path:
        return env_path
    if os.environ.get("VERCEL") or os.environ.get("VERCEL_ENV") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME"):
        return os.path.join(tempfile.gettempdir(), "workpilot.db")
    return _LOCAL_DEFAULT_DB


DB_PATH = _default_db_path()
_lock = threading.Lock()
_initialized_paths: set[str] = set()

_SCHEMA_SQL = """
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


def _open_and_ensure_schema(path: str) -> sqlite3.Connection:
    parent = os.path.dirname(os.path.abspath(path))
    os.makedirs(parent, exist_ok=True)
    if path == _LOCAL_DEFAULT_DB:
        if (os.path.exists(path) and not os.access(path, os.W_OK)) or not os.access(parent, os.W_OK):
            raise PermissionError(f"Database path is not writable: {path}")
    conn = sqlite3.connect(path)
    conn.row_factory = sqlite3.Row
    if path not in _initialized_paths:
        conn.execute(_SCHEMA_SQL)
        conn.commit()
        _initialized_paths.add(path)
    return conn


def _connect():
    global DB_PATH
    try:
        return _open_and_ensure_schema(DB_PATH)
    except (OSError, sqlite3.OperationalError):
        if os.environ.get("WORKPILOT_DB", "").strip():
            raise
        fallback_path = os.path.join(tempfile.gettempdir(), "workpilot.db")
        if DB_PATH == fallback_path:
            raise
        DB_PATH = fallback_path
        return _open_and_ensure_schema(DB_PATH)


def init_db():
    with _lock, _connect() as conn:
        conn.execute(_SCHEMA_SQL)
        _initialized_paths.add(DB_PATH)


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

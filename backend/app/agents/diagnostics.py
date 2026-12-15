"""Agent execution diagnostics: structured traces in SQLite + per-agent status.

Status semantics (honest — a configured key alone never means healthy):
  NOT CONFIGURED — no LLM_API_KEY on the server.
  CONFIGURED     — key present, but this agent has made no successful call yet.
  HEALTHY        — the agent's most recent real call succeeded and validated.
  FAILED         — the agent's most recent call failed (timeout, HTTP, invalid JSON).

Traces store model, status, latency, retries and a short outcome summary.
They never store prompts, completions, chain-of-thought or credentials.
"""
import json
import os
import sqlite3
import threading
import time

from ..llm import provider as llm

_lock = threading.Lock()

SCHEMA = """
CREATE TABLE IF NOT EXISTS agent_traces (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sid TEXT,
    agent TEXT NOT NULL,
    ts REAL NOT NULL,
    model TEXT,
    status TEXT NOT NULL,
    latency_ms INTEGER,
    retries INTEGER,
    error TEXT
)
"""

AGENTS = ["scenario_director", "manager_agent", "teammate_agent",
          "client_agent", "evaluator_agent"]


def _conn():
    # Reuse the app DB path (WORKPILOT_DB) so traces live with their sessions.
    from .. import db
    conn = sqlite3.connect(db.DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    return conn


def init():
    with _lock, _conn() as conn:
        conn.execute(SCHEMA)
        conn.execute("CREATE INDEX IF NOT EXISTS idx_traces_sid ON agent_traces(sid, id)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_traces_agent ON agent_traces(agent, id DESC)")


def record(sid: str, agent: str, model: str, status: str,
           latency_ms: int, retries: int, summary: str):
    with _lock, _conn() as conn:
        conn.execute(
            "INSERT INTO agent_traces (sid, agent, ts, model, status, latency_ms, retries, error) "
            "VALUES (?,?,?,?,?,?,?,?)",
            (sid, agent, time.time(), model, status, int(latency_ms or 0),
             int(retries or 0), (summary or "")[:500]))


def last_call(agent: str):
    with _lock, _conn() as conn:
        row = conn.execute(
            "SELECT * FROM agent_traces WHERE agent=? ORDER BY id DESC LIMIT 1",
            (agent,)).fetchone()
    return dict(row) if row else None


def last_success(agent: str):
    with _lock, _conn() as conn:
        row = conn.execute(
            "SELECT * FROM agent_traces WHERE agent=? AND status='ok' "
            "ORDER BY id DESC LIMIT 1", (agent,)).fetchone()
    return dict(row) if row else None


def traces_for_session(sid: str, limit: int = 200):
    with _lock, _conn() as conn:
        rows = conn.execute(
            "SELECT sid, agent, ts, model, status, latency_ms, retries, error FROM agent_traces "
            "WHERE sid=? ORDER BY id ASC LIMIT ?", (sid, limit)).fetchall()
    return [dict(r) for r in rows]


def agent_status() -> dict:
    """Per-agent status for the Agent Activity Monitor."""
    configured = llm.get_provider() is not None
    out = {"llm_configured": configured, "model": None, "evaluator_model": None,
           "agents": {}}
    if configured:
        out["model"] = llm.get_provider().model
        out["evaluator_model"] = llm.evaluator_model()
    for a in AGENTS:
        last = last_call(a)
        succ = last_success(a)
        if not configured:
            status = "NOT CONFIGURED"
        elif last is None:
            status = "CONFIGURED"
        elif last["status"] == "ok":
            status = "HEALTHY"
        else:
            status = "FAILED"
        out["agents"][a] = {
            "status": status,
            "last_call_status": last["status"] if last else None,
            "last_model": last["model"] if last else None,
            "last_latency_ms": last["latency_ms"] if last else None,
            "last_retries": last["retries"] if last else None,
            "last_error": last["error"] if last and last["status"] != "ok" else None,
            "ts": last["ts"] if last else None,
            "last_success_ts": succ["ts"] if succ else None,
        }
    return out


def agent_status_for_session(sid: str) -> dict:
    """Per-agent status derived ONLY from this session's own traces.

    A previous session's HEALTHY status is never used as proof that the
    current session's agents are healthy: an agent with no call in THIS
    session reports NO CALLS IN SESSION (or FAILED if its last call here
    failed), regardless of its global history.
    """
    configured = llm.get_provider() is not None
    traces = traces_for_session(sid, limit=500)
    out = {"sid": sid, "llm_configured": configured,
           "model": None, "evaluator_model": None, "agents": {}}
    if configured:
        out["model"] = llm.get_provider().model
        out["evaluator_model"] = llm.evaluator_model()
    for a in AGENTS:
        mine = [t for t in traces if t["agent"] == a]
        if not configured:
            status = "NOT CONFIGURED"
        elif not mine:
            status = "NO CALLS IN SESSION"
        elif mine[-1]["status"] == "ok":
            status = "HEALTHY"
        else:
            status = "FAILED"
        last = mine[-1] if mine else None
        succ = next((t for t in reversed(mine) if t["status"] == "ok"), None)
        out["agents"][a] = {
            "status": status,
            "calls": len(mine),
            "last_call_status": last["status"] if last else None,
            "last_model": last["model"] if last else None,
            "last_latency_ms": last["latency_ms"] if last else None,
            "last_retries": last["retries"] if last else None,
            "last_error": last["error"] if last and last["status"] != "ok" else None,
            "last_call_ts": last["ts"] if last else None,
            "last_success_ts": succ["ts"] if succ else None,
        }
    return out


def retry_stats() -> dict:
    """Global invalid-JSON retry + fallback usage counters."""
    with _lock, _conn() as conn:
        rows = conn.execute(
            "SELECT agent, status, COUNT(*) n FROM agent_traces GROUP BY agent, status"
        ).fetchall()
    stats = {}
    for r in rows:
        s = stats.setdefault(r["agent"], {"ok": 0, "error": 0})
        s["ok" if r["status"] == "ok" else "error"] = r["n"]
    return stats


def smoke_test(provider=None) -> dict:
    """Genuine per-agent smoke test: invoke every agent with a small test
    scenario against the REAL provider. Returns per-agent honest results.
    Never fakes success; raises nothing."""
    from . import smoke
    return smoke.run(provider)

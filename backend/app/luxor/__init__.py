"""Luxor Sandbox integration module (server-side only).

contract:
  create_session() -> sandbox session id
  run_plan(session_id, plan_json) -> {
    "status": "completed" | "failed" | "error",
    "execution": {"sandbox": "luxor"|"local-fallback", "session_id": str, "verified": bool},
    "validation": {"passed": bool, "findings": [ {code, severity, message, task?} ], "summary": str}
  }
"""
from .client import run_plan_validation  # noqa: F401

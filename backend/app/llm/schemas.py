"""Shared LLM-layer schemas."""
from pydantic import BaseModel


class AgentCallTrace(BaseModel):
    """One structured agent execution record (persisted to SQLite by diagnostics)."""
    agent: str
    model: str
    status: str            # ok | invalid_json | error
    latency_ms: int
    retries: int
    error: str | None = None
    summary: str | None = None  # short non-secret outcome description

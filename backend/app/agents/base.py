"""Base class for all WorkPilot agents.

Every agent wraps one structured LLM call: a role-specific system prompt, a
user prompt carrying the relevant context, and a Pydantic schema the output
must validate against. Failures are recorded as traces and raised honestly —
no agent ever falls back to hardcoded content on failure.
"""
import time

from ..llm import provider as llm_provider
from ..llm.provider import LLMError, LLMNotConfigured
from . import diagnostics


class AgentError(RuntimeError):
    """Honest agent failure (no provider configured, or a failed call)."""


class Agent:
    name = "agent"

    def __init__(self, provider=None):
        self._provider = provider

    def require_provider(self):
        if self._provider is None:
            raise AgentError(
                f"{self.name}: no LLM is configured on the server "
                f"(set LLM_API_KEY). AI mode cannot run.")
        return self._provider

    def call(self, system_prompt: str, user_prompt: str, schema,
             temperature: float = 0.7, sid: str | None = None):
        """Run one validated structured call; record a trace; return instance."""
        p = self.require_provider()
        started = time.monotonic()
        try:
            instance, trace = p.generate_json_traced(
                self.name, system_prompt, user_prompt, schema, temperature)
        except LLMNotConfigured as e:
            raise AgentError(str(e)) from e
        except LLMError as e:
            latency = int((time.monotonic() - started) * 1000)
            diagnostics.record(sid, self.name, getattr(p, "model", None),
                               "error", latency, 0, str(e))
            raise AgentError(f"{self.name}: {e}") from e
        diagnostics.record(sid, self.name, trace.model, trace.status,
                           trace.latency_ms, trace.retries,
                           trace.summary or trace.error)
        return instance

    def status(self) -> dict:
        return diagnostics.agent_status().get("agents", {}).get(self.name, {})

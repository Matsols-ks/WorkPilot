"""Base class for all WorkPilot agents.

Every agent wraps one structured LLM call: a role-specific system prompt, a
user prompt carrying the relevant context, and a Pydantic schema the output
must validate against. Failures are recorded as traces and raised honestly —
no agent ever falls back to hardcoded content on failure.
"""
import inspect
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
             temperature: float = 0.7, sid: str | None = None,
             max_tokens: int | None = None):
        """Run one validated structured call; record a trace; return instance."""
        p = self.require_provider()
        started = time.monotonic()
        try:
            kw = {}
            if max_tokens is not None:
                sig = inspect.signature(p.generate_json_traced)
                if "max_tokens" in sig.parameters or any(
                    par.kind == inspect.Parameter.VAR_KEYWORD for par in sig.parameters.values()
                ):
                    kw["max_tokens"] = max_tokens
            instance, trace = p.generate_json_traced(
                self.name, system_prompt, user_prompt, schema, temperature, **kw)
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

    def call_stream(self, system_prompt: str, user_prompt: str, schema,
                    temperature: float = 0.7, sid: str | None = None,
                    max_tokens: int | None = None, on_delta=None, on_reset=None,
                    stream_field: str = "message"):
        """Stream attempt 0 progressively when supported, recording accurate traces."""
        p = self.require_provider()
        if not hasattr(p, "stream_json_traced"):
            return self.call(system_prompt, user_prompt, schema, temperature, sid=sid, max_tokens=max_tokens)
        started = time.monotonic()
        try:
            instance, trace = p.stream_json_traced(
                self.name, system_prompt, user_prompt, schema, temperature,
                max_tokens=max_tokens, on_delta=on_delta, on_reset=on_reset,
                stream_field=stream_field)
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

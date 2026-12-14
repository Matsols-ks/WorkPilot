"""Server-side LLM provider (OpenAI-compatible chat completions).

Phase 4: this provider is now genuinely wired into the simulation workflow
(Scenario Director, stakeholder agents, Evaluator Agent). Hard rules:

- The API key lives in the SERVER environment (LLM_API_KEY) only — never sent
  to the frontend, never logged, never reused for Luxor.
- Structured output: generate_json() requests JSON, parses it, validates it with
  a Pydantic model and RETRIES on malformed/invalid responses.
- Timeouts and HTTP errors are handled honestly — they raise LLMError; callers
  surface failures to the user, never silently swap in hardcoded content.
- Model is configurable (LLM_MODEL; EVALUATOR_MODEL for the Evaluator Agent).
- If no key is configured, get_provider() returns None and llm_status() says so
  explicitly. We never pretend an LLM is connected.
"""
import json
import os
import re
import time

from .schemas import AgentCallTrace


class LLMNotConfigured(RuntimeError):
    pass


class LLMError(RuntimeError):
    """Honest failure: timeout, HTTP error, or persistently malformed output."""


class LLMProvider:
    """OpenAI-compatible provider. Raises LLMNotConfigured when the key is missing."""

    def __init__(self, api_key: str, base_url: str, model: str, timeout: int = 60):
        if not api_key:
            raise LLMNotConfigured("LLM_API_KEY is not set on the server.")
        self.api_key = api_key
        self.base_url = base_url.rstrip("/")
        self.model = model
        self.timeout = timeout

    # ---------------------------------------------------------------- raw text
    def generate(self, system_prompt: str, messages: list, scenario_state: dict) -> str:
        """Generate a stakeholder reply (kept for the legacy Phase 2 interface)."""
        import httpx
        payload = {
            "model": self.model,
            "messages": [{"role": "system", "content": system_prompt},
                         {"role": "system", "content": "Scenario state (do not contradict or "
                          "invent facts beyond this): " + json.dumps(scenario_state)[:6000]}]
                         + messages,
            "temperature": 0.7,
        }
        try:
            with httpx.Client(timeout=self.timeout) as http:
                r = http.post(f"{self.base_url}/chat/completions",
                              headers={"Authorization": f"Bearer {self.api_key}"},
                              json=payload)
                r.raise_for_status()
                return r.json()["choices"][0]["message"]["content"]
        except LLMError:
            raise
        except Exception as e:  # noqa: BLE001 — one honest error type for callers
            raise LLMError(f"LLM call failed: {type(e).__name__}: {e}") from e

    # ------------------------------------------------------------ structured
    def _chat(self, messages: list, temperature: float) -> str:
        import httpx
        payload = {"model": self.model, "messages": messages,
                   "temperature": temperature, "response_format": {"type": "json_object"}}
        try:
            with httpx.Client(timeout=self.timeout) as http:
                r = http.post(f"{self.base_url}/chat/completions",
                              headers={"Authorization": f"Bearer {self.api_key}"},
                              json=payload)
                r.raise_for_status()
                return r.json()["choices"][0]["message"]["content"]
        except Exception as e:  # noqa: BLE001
            raise LLMError(f"LLM call failed: {type(e).__name__}: {e}") from e

    def generate_json(self, system_prompt: str, user_prompt: str,
                      schema, temperature: float = 0.7, max_retries: int = 2):
        """Call the model, parse and validate JSON against a Pydantic schema.

        Retries (up to max_retries) when the output is malformed or fails
        validation, each time feeding the validation error back to the model.
        Returns (instance, trace: AgentCallTrace). Raises LLMError when retries
        are exhausted — callers must surface the failure honestly.
        """
        messages = [{"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}]
        retries = 0
        last_error = None
        raw = None
        started = time.monotonic()
        for attempt in range(max_retries + 1):
            retries = attempt
            try:
                raw = self._chat(messages, temperature)
                data = _extract_json(raw)
                instance = schema.model_validate(data)
                return instance, AgentCallTrace(
                    agent="", model=self.model, status="ok",
                    latency_ms=int((time.monotonic() - started) * 1000),
                    retries=retries, summary=f"validated {schema.__name__}")
            except LLMError:
                raise  # transport/HTTP failure: no point retrying immediately
            except Exception as e:  # noqa: BLE001 — JSON parse or pydantic error
                if raw is None:
                    # transport-level error raised before any output existed:
                    # report it honestly instead of retrying blindly
                    raise LLMError(f"LLM call failed: {type(e).__name__}: {e}") from e
                last_error = f"{type(e).__name__}: {e}"
                messages.append({"role": "assistant", "content": raw[:2000]})
                messages.append({"role": "user", "content":
                                 f"That output was invalid ({last_error[:300]}). "
                                 f"Return ONLY a corrected JSON object that validates against "
                                 f"the schema. No prose, no markdown fences."})
        raise LLMError(f"model returned invalid JSON after {retries + 1} attempts: {last_error}")

    def generate_json_traced(self, agent: str, system_prompt: str, user_prompt: str,
                             schema, temperature: float = 0.7, max_retries: int = 2):
        """generate_json with the agent name filled into the trace."""
        instance, trace = self.generate_json(system_prompt, user_prompt, schema,
                                              temperature, max_retries)
        trace.agent = agent
        return instance, trace


def _extract_json(raw: str):
    """Best-effort extraction of a JSON object from a model response."""
    raw = (raw or "").strip()
    if raw.startswith("```"):
        raw = re.sub(r"^```[a-zA-Z]*\s*|\s*```$", "", raw)
    try:
        return json.loads(raw)
    except Exception:
        pass
    match = re.search(r"\{.*\}", raw, re.DOTALL)
    if match:
        return json.loads(match.group(0))
    raise ValueError("no JSON object found in model output")


def get_provider():
    """Return a configured provider, or None when no credentials exist (honest state)."""
    key = os.environ.get("LLM_API_KEY", "").strip()
    if not key:
        return None
    return LLMProvider(
        api_key=key,
        base_url=os.environ.get("LLM_BASE_URL", "https://api.openai.com/v1"),
        model=os.environ.get("LLM_MODEL", "gpt-4o-mini"),
        timeout=int(os.environ.get("LLM_TIMEOUT_S", "60")),
    )


def evaluator_model() -> str:
    """Model used by the Evaluator Agent (defaults to LLM_MODEL)."""
    return os.environ.get("EVALUATOR_MODEL") or os.environ.get("LLM_MODEL", "gpt-4o-mini")


def llm_status() -> dict:
    p = get_provider()
    return {
        "connected": p is not None,
        "provider": "openai-compatible" if p else None,
        "model": p.model if p else None,
        "evaluator_model": evaluator_model() if p else None,
        "note": ("LLM configured server-side. AI simulation mode available; scores come "
                 "from the Evaluator Agent and are validated + aggregated in backend code."
                 if p else
                 "No LLM is connected: no server-side LLM_API_KEY configured. AI simulation "
                 "mode is unavailable; only the explicitly labelled Demo Mode runs."),
    }

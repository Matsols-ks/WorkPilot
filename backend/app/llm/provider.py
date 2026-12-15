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
import sys
import time

from .schemas import AgentCallTrace


def load_dotenv(path: str | None = None):
    """Load local .env file if present without overwriting existing env vars.
    Skipped under pytest so offline tests never pick up live credentials."""
    if "pytest" in sys.modules or os.environ.get("PYTEST_CURRENT_TEST"):
        return
    if path is None:
        path = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".env"))
    if not os.path.isfile(path):
        return
    try:
        with open(path, encoding="utf-8") as fh:
            for raw in fh:
                line = raw.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                k = k.strip()
                v = v.strip()
                if len(v) >= 2 and v[0] == v[-1] and v[0] in ("'", '"'):
                    v = v[1:-1]
                if k and v:
                    os.environ.setdefault(k, v)
    except OSError:
        pass


class LLMNotConfigured(RuntimeError):
    pass


class LLMError(RuntimeError):
    """Honest failure: timeout, HTTP error, or persistently malformed output."""


class LLMProvider:
    """OpenAI-compatible provider. Raises LLMNotConfigured when the key is missing."""

    def __init__(self, api_key: str, base_url: str, model: str, timeout: int = 60,
                 reasoning_effort: str | None = None):
        if not api_key:
            raise LLMNotConfigured("LLM_API_KEY is not set on the server.")
        self.api_key = api_key
        self.base_url = base_url.rstrip("/")
        self.model = model
        self.timeout = timeout
        if reasoning_effort is not None:
            self.reasoning_effort = reasoning_effort.strip()
        else:
            env_re = os.environ.get("LLM_REASONING_EFFORT", "").strip()
            self.reasoning_effort = env_re or ("low" if "gpt-oss" in model.lower() else "")

    def _scrub(self, text: str) -> str:
        return text.replace(self.api_key, "[REDACTED]") if self.api_key else text

    def _post_chat(self, payload: dict) -> str:
        import httpx
        req_payload = dict(payload)
        rl_retries = 0
        try:
            with httpx.Client(timeout=self.timeout) as http:
                while True:
                    r = http.post(f"{self.base_url}/chat/completions",
                                  headers={"Authorization": f"Bearer {self.api_key}"},
                                  json=req_payload)
                    code = getattr(r, "status_code", 200)
                    if code == 400:
                        body_low = (getattr(r, "text", "") or "").lower()
                        stripped = False
                        if "response_format" in req_payload and (
                            "response_format" in body_low or "json_validate_failed" in body_low
                        ):
                            req_payload.pop("response_format", None)
                            stripped = True
                        if "reasoning_effort" in req_payload and "reasoning_effort" in body_low:
                            req_payload.pop("reasoning_effort", None)
                            stripped = True
                        if stripped:
                            continue
                    if code == 429 and rl_retries < 3:
                        wait = _parse_rate_limit_wait(getattr(r, "headers", {}) or {})
                        if wait is not None and 0 <= wait <= 62.0:
                            rl_retries += 1
                            time.sleep(wait + 0.5)
                            continue
                    r.raise_for_status()
                    return r.json()["choices"][0]["message"]["content"]
        except LLMError:
            raise
        except Exception as e:  # noqa: BLE001 — one honest error type for callers
            raise LLMError(self._scrub(f"LLM call failed: {type(e).__name__}: {e}")) from e

    # ---------------------------------------------------------------- raw text
    def generate(self, system_prompt: str, messages: list, scenario_state: dict) -> str:
        """Generate a stakeholder reply (kept for the legacy Phase 2 interface)."""
        payload = {
            "model": self.model,
            "messages": [{"role": "system", "content": system_prompt},
                         {"role": "system", "content": "Scenario state (do not contradict or "
                          "invent facts beyond this): " + json.dumps(scenario_state)[:6000]}]
                         + messages,
            "temperature": 0.7,
        }
        return self._post_chat(payload)

    # ------------------------------------------------------------ structured
    def _chat(self, messages: list, temperature: float) -> str:
        payload = {"model": self.model, "messages": messages,
                   "temperature": temperature, "response_format": {"type": "json_object"}}
        if self.reasoning_effort:
            payload["reasoning_effort"] = self.reasoning_effort
        return self._post_chat(payload)

    def generate_json(self, system_prompt: str, user_prompt: str,
                      schema, temperature: float = 0.7, max_retries: int = 2):
        """Call the model, parse and validate JSON against a Pydantic schema.

        Retries (up to max_retries) when the output is malformed or fails
        validation, each time feeding the validation error back to the model.
        Returns (instance, trace: AgentCallTrace). Raises LLMError when retries
        are exhausted — callers must surface the failure honestly.
        """
        schema_str = _compact_schema(schema)
        messages = [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": (
                f"{user_prompt}\n\n"
                f"Required JSON schema (return ONE JSON object conforming strictly "
                f"to all required fields, types, enums, and length/count limits):\n"
                f"{schema_str}"
            )},
        ]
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
                    raise LLMError(self._scrub(f"LLM call failed: {type(e).__name__}: {e}")) from e
                last_error = f"{type(e).__name__}: {e}"
                messages.append({"role": "assistant", "content": raw[:2000]})
                messages.append({"role": "user", "content":
                                 f"That output was invalid ({last_error[:1200]}). "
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


def _parse_rate_limit_wait(headers: dict) -> float | None:
    """Return bounded seconds to wait on HTTP 429, or None if quota reset is long/unknown."""
    low = {str(k).lower(): str(v).strip() for k, v in headers.items()}
    if low.get("x-ratelimit-remaining-requests") == "0":
        return None
    ra = low.get("retry-after", "")
    if ra:
        try:
            return float(ra)
        except ValueError:
            pass
    reset_tok = low.get("x-ratelimit-reset-tokens", "")
    m = re.fullmatch(r"(?:(\d+)m)?(\d+(?:\.\d+)?)(ms|s)", reset_tok, re.I)
    if m:
        mins = float(m.group(1) or 0)
        val = float(m.group(2))
        secs = val / 1000.0 if m.group(3).lower() == "ms" else val
        return mins * 60.0 + secs
    return 8.0 if not reset_tok else None


def _compact_schema(schema) -> str:
    """Return a compact JSON schema string without redundant JSON-Schema title metadata."""
    def _clean(node, in_props: bool = False):
        if isinstance(node, dict):
            return {
                k: _clean(v, in_props=(k == "properties"))
                for k, v in node.items()
                if in_props or k != "title"
            }
        if isinstance(node, list):
            return [_clean(x) for x in node]
        return node
    return json.dumps(_clean(schema.model_json_schema()), separators=(",", ":"))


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
    return os.environ.get("EVALUATOR_MODEL", "").strip() or os.environ.get("LLM_MODEL", "gpt-4o-mini")


def get_evaluator_provider():
    """Return provider configured with EVALUATOR_MODEL when set, else get_provider()."""
    p = get_provider()
    if p is None:
        return None
    ev = os.environ.get("EVALUATOR_MODEL", "").strip()
    if not ev or ev == getattr(p, "model", None):
        return p
    return LLMProvider(
        api_key=p.api_key,
        base_url=p.base_url,
        model=ev,
        timeout=p.timeout,
    )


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

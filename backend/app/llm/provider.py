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
import functools
import json
import os
import re
import sys
import threading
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


class _RateLimiter:
    """Thread-safe per-(base_url, model) TPM tracker to smooth Groq bursts."""

    def __init__(self):
        self._lock = threading.Lock()
        self._state: dict[tuple[str, str], dict] = {}

    def record_headers(self, base_url: str, model: str, headers: dict):
        if not headers:
            return
        low = {str(k).lower(): str(v).strip() for k, v in headers.items()}
        if "x-ratelimit-limit-tokens" not in low and "x-ratelimit-remaining-tokens" not in low:
            return
        now = time.monotonic()
        with self._lock:
            st = self._state.setdefault((base_url, model), {})
            if "x-ratelimit-limit-tokens" in low:
                try:
                    st["limit_tok"] = int(float(low["x-ratelimit-limit-tokens"]))
                except ValueError:
                    pass
            if "x-ratelimit-remaining-tokens" in low:
                try:
                    st["rem_tok"] = int(float(low["x-ratelimit-remaining-tokens"]))
                    st["ts"] = now
                except ValueError:
                    pass
            if "x-ratelimit-reset-tokens" in low:
                secs = _parse_duration_s(low["x-ratelimit-reset-tokens"])
                if secs is not None:
                    st["reset_at"] = now + secs

    def pace_if_needed(self, base_url: str, model: str, est_tokens: int):
        wait = 0.0
        with self._lock:
            st = self._state.get((base_url, model))
            if not st or "rem_tok" not in st:
                return
            now = time.monotonic()
            reset_at = st.get("reset_at", now)
            if now >= reset_at:
                return
            rem = st["rem_tok"]
            limit = st.get("limit_tok") or 8000
            # Estimate linear refill since last observed header
            elapsed = max(0.0, now - st.get("ts", now))
            refilled = rem + elapsed * (limit / 60.0)
            if refilled < est_tokens:
                need = est_tokens - refilled
                secs_to_refill = need / max(limit / 60.0, 1.0)
                wait = min(secs_to_refill + 0.25, max(0.0, reset_at - now) + 0.25, 25.0)
        if wait > 0.2:
            time.sleep(wait)


_rate_limiter = _RateLimiter()
_http_lock = threading.Lock()
_http_clients: dict[tuple[str, int], object] = {}


def _pooled_client(base_url: str, timeout: int):
    """Reuse keep-alive httpx.Client in production; respect monkeypatched httpx.Client in tests."""
    import httpx
    if not getattr(httpx.Client, "__module__", "").startswith("httpx"):
        return None
    key = (base_url, int(timeout))
    with _http_lock:
        c = _http_clients.get(key)
        if c is None or getattr(c, "is_closed", False):
            c = httpx.Client(timeout=timeout, limits=httpx.Limits(max_keepalive_connections=8, max_connections=16))
            _http_clients[key] = c
        return c


class _JsonFieldStreamer:
    """Incrementally extracts decoded text from a single JSON string field as tokens arrive."""

    _HEX = set("0123456789abcdefABCDEF")
    _SIMPLE_ESC = {'"': '"', "\\": "\\", "/": "/", "b": "\b", "f": "\f", "n": "\n", "r": "\r", "t": "\t"}

    def __init__(self, field_name: str = "message"):
        self._pat = re.compile(r'"' + re.escape(field_name) + r'"\s*:\s*"')
        self._buf = ""
        self._pos = 0
        self._state = "seeking"  # seeking -> reading -> done
        self._esc = False
        self._uni: str | None = None

    def feed(self, chunk: str) -> str:
        if not chunk or self._state == "done":
            return ""
        self._buf += chunk
        if self._state == "seeking":
            m = self._pat.search(self._buf, self._pos)
            if not m:
                # Keep short tail in case key boundary spans chunks
                if len(self._buf) > 128:
                    self._buf = self._buf[-128:]
                return ""
            self._pos = m.end()
            self._state = "reading"
        out = []
        n = len(self._buf)
        while self._pos < n and self._state == "reading":
            ch = self._buf[self._pos]
            self._pos += 1
            if self._uni is not None:
                if ch in self._HEX:
                    self._uni += ch
                    if len(self._uni) == 4:
                        out.append(chr(int(self._uni, 16)))
                        self._uni = None
                else:
                    out.append("\\u" + self._uni + ch)
                    self._uni = None
                continue
            if self._esc:
                self._esc = False
                if ch == "u":
                    self._uni = ""
                elif ch in self._SIMPLE_ESC:
                    out.append(self._SIMPLE_ESC[ch])
                else:
                    out.append(ch)
                continue
            if ch == "\\":
                self._esc = True
            elif ch == '"':
                self._state = "done"
                break
            else:
                out.append(ch)
        if self._pos > 256:
            self._buf = self._buf[self._pos:]
            self._pos = 0
        return "".join(out)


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

    def _estimate_tokens(self, payload: dict) -> int:
        msgs = payload.get("messages") or []
        chars = sum(len(str(m.get("content", ""))) for m in msgs)
        max_out = int(payload.get("max_tokens") or 600)
        return max(350, chars // 4 + min(max_out, 600))

    def _handle_400_or_429(self, r, req_payload: dict, rl_retries: int):
        code = getattr(r, "status_code", 200)
        headers = getattr(r, "headers", {}) or {}
        _rate_limiter.record_headers(self.base_url, self.model, headers)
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
                return "retry_now", rl_retries
        if code == 429:
            low = {str(k).lower(): str(v).strip() for k, v in headers.items()}
            err_msg = _extract_error_message(r)
            err_low = err_msg.lower()
            if (
                ("reduce max_tokens" in err_low or "output tokens per minute" in err_low)
                and int(req_payload.get("max_tokens") or 0) > 900
            ):
                req_payload["max_tokens"] = 900
                return "retry_now", rl_retries
            if low.get("x-ratelimit-remaining-requests") == "0":
                reset_req = low.get("x-ratelimit-reset-requests", "")
                raise LLMError(
                    f"Provider daily request quota exhausted for {self.model}"
                    + (f" (resets in {reset_req})" if reset_req else "")
                    + ". Wait for quota reset or switch to a different mode/model."
                )
            if low.get("x-should-retry") == "false":
                raise LLMError(
                    f"Provider rejected request for {self.model} (HTTP 429): "
                    + (err_msg[:300] or "non-retryable rate limit.")
                )
            if rl_retries < 3:
                wait = _parse_rate_limit_wait(headers)
                if wait is not None and 0 <= wait <= 62.0:
                    # Avoid micro-retry storms when headers report tiny resets like "1ms"
                    has_explicit_ra = bool(low.get("retry-after")) and wait >= 1.0
                    floor = 0.0 if (has_explicit_ra and rl_retries == 0) else 3.0 * (2 ** rl_retries)
                    time.sleep(min(max(wait + 0.5, floor), 62.5))
                    return "retry_now", rl_retries + 1
            ra = low.get("retry-after") or low.get("x-ratelimit-reset-tokens") or "a few seconds"
            raise LLMError(
                f"Provider temporarily throttling requests for {self.model} "
                f"(HTTP 429 rate limit; retry after {ra}). "
                + (err_msg[:200] + " " if err_msg else "")
                + "Please retry — your progress is saved."
            )
        return "proceed", rl_retries

    def _post_chat(self, payload: dict) -> str:
        import httpx
        req_payload = dict(payload)
        rl_retries = 0
        est_tok = self._estimate_tokens(req_payload)
        pooled = _pooled_client(self.base_url, self.timeout)
        try:
            if pooled is not None:
                _rate_limiter.pace_if_needed(self.base_url, self.model, est_tok)
                while True:
                    r = pooled.post(f"{self.base_url}/chat/completions",
                                    headers={"Authorization": f"Bearer {self.api_key}"},
                                    json=req_payload)
                    action, rl_retries = self._handle_400_or_429(r, req_payload, rl_retries)
                    if action == "retry_now":
                        continue
                    r.raise_for_status()
                    return r.json()["choices"][0]["message"]["content"]
            with httpx.Client(timeout=self.timeout) as http:
                while True:
                    r = http.post(f"{self.base_url}/chat/completions",
                                  headers={"Authorization": f"Bearer {self.api_key}"},
                                  json=req_payload)
                    action, rl_retries = self._handle_400_or_429(r, req_payload, rl_retries)
                    if action == "retry_now":
                        continue
                    r.raise_for_status()
                    return r.json()["choices"][0]["message"]["content"]
        except LLMError:
            raise
        except Exception as e:  # noqa: BLE001 — one honest error type for callers
            raise LLMError(self._scrub(f"LLM call failed: {type(e).__name__}: {e}")) from e

    def _stream_chat(self, payload: dict, on_delta=None, field_name: str = "message") -> str:
        import httpx
        req_payload = dict(payload)
        req_payload.pop("response_format", None)  # avoid server-side JSON buffering so tokens stream live
        req_payload["stream"] = True
        req_payload["stream_options"] = {"include_usage": True}
        rl_retries = 0
        est_tok = self._estimate_tokens(req_payload)
        pooled = _pooled_client(self.base_url, self.timeout)

        def _read_stream(client):
            nonlocal rl_retries
            while True:
                chunks = []
                streamer = _JsonFieldStreamer(field_name) if on_delta else None
                with client.stream("POST", f"{self.base_url}/chat/completions",
                                   headers={"Authorization": f"Bearer {self.api_key}"},
                                   json=req_payload) as r:
                    code = getattr(r, "status_code", 200)
                    if code in (400, 429):
                        r.read()
                        action, rl_retries = self._handle_400_or_429(r, req_payload, rl_retries)
                        if action == "retry_now":
                            continue
                    else:
                        _rate_limiter.record_headers(self.base_url, self.model, getattr(r, "headers", {}) or {})
                    r.raise_for_status()
                    for line in r.iter_lines():
                        if not line or not line.startswith("data: "):
                            continue
                        ds = line[6:].strip()
                        if ds == "[DONE]":
                            break
                        try:
                            obj = json.loads(ds)
                        except ValueError:
                            continue
                        choices = obj.get("choices") or []
                        if choices:
                            txt = (choices[0].get("delta") or {}).get("content") or ""
                            if txt:
                                chunks.append(txt)
                                if streamer:
                                    delta_msg = streamer.feed(txt)
                                    if delta_msg:
                                        on_delta(delta_msg)
                return "".join(chunks)

        try:
            if pooled is not None:
                _rate_limiter.pace_if_needed(self.base_url, self.model, est_tok)
                return _read_stream(pooled)
            with httpx.Client(timeout=self.timeout) as http:
                return _read_stream(http)
        except LLMError:
            raise
        except Exception as e:  # noqa: BLE001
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
    def _chat(self, messages: list, temperature: float, max_tokens: int | None = None) -> str:
        payload = {"model": self.model, "messages": messages,
                   "temperature": temperature, "response_format": {"type": "json_object"}}
        if max_tokens is not None:
            payload["max_tokens"] = int(max_tokens)
        if self.reasoning_effort:
            payload["reasoning_effort"] = self.reasoning_effort
        return self._post_chat(payload)

    def _build_json_messages(self, system_prompt: str, user_prompt: str, schema) -> list:
        schema_str = _compact_schema(schema)
        return [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": (
                f"{user_prompt}\n\n"
                f"Required JSON schema (return ONE JSON object conforming strictly "
                f"to all required fields, types, enums, and length/count limits):\n"
                f"{schema_str}"
            )},
        ]

    def generate_json(self, system_prompt: str, user_prompt: str,
                      schema, temperature: float = 0.7, max_retries: int = 2,
                      max_tokens: int | None = None):
        """Call the model, parse and validate JSON against a Pydantic schema."""
        messages = self._build_json_messages(system_prompt, user_prompt, schema)
        retries = 0
        last_error = None
        raw = None
        started = time.monotonic()
        for attempt in range(max_retries + 1):
            retries = attempt
            try:
                raw = self._chat(messages, temperature) if max_tokens is None else self._chat(messages, temperature, max_tokens)
                data = _extract_json(raw)
                instance = schema.model_validate(data)
                return instance, AgentCallTrace(
                    agent="", model=self.model, status="ok",
                    latency_ms=int((time.monotonic() - started) * 1000),
                    retries=retries, summary=f"validated {schema.__name__}")
            except LLMError:
                raise
            except Exception as e:  # noqa: BLE001 — JSON parse or pydantic error
                if raw is None:
                    raise LLMError(self._scrub(f"LLM call failed: {type(e).__name__}: {e}")) from e
                last_error = f"{type(e).__name__}: {e}"
                messages.append({"role": "assistant", "content": raw[:2000]})
                messages.append({"role": "user", "content":
                                 f"That output was invalid ({last_error[:1200]}). "
                                 f"Return ONLY a corrected JSON object that validates against "
                                 f"the schema. No prose, no markdown fences."})
        raise LLMError(f"model returned invalid JSON after {retries + 1} attempts: {last_error}")

    def stream_json(self, system_prompt: str, user_prompt: str, schema,
                    temperature: float = 0.7, max_retries: int = 2,
                    max_tokens: int | None = None, on_delta=None, on_reset=None,
                    stream_field: str = "message"):
        """Stream attempt 0 progressively, validating JSON; falls back cleanly to retries on invalid output."""
        messages = self._build_json_messages(system_prompt, user_prompt, schema)
        started = time.monotonic()
        raw = None
        last_error = None
        for attempt in range(max_retries + 1):
            try:
                if attempt == 0:
                    payload = {"model": self.model, "messages": messages, "temperature": temperature}
                    if max_tokens is not None:
                        payload["max_tokens"] = int(max_tokens)
                    if self.reasoning_effort:
                        payload["reasoning_effort"] = self.reasoning_effort
                    raw = self._stream_chat(payload, on_delta=on_delta, field_name=stream_field)
                else:
                    raw = self._chat(messages, temperature) if max_tokens is None else self._chat(messages, temperature, max_tokens)
                data = _extract_json(raw)
                instance = schema.model_validate(data)
                return instance, AgentCallTrace(
                    agent="", model=self.model, status="ok",
                    latency_ms=int((time.monotonic() - started) * 1000),
                    retries=attempt, summary=f"validated {schema.__name__}")
            except LLMError:
                raise
            except Exception as e:  # noqa: BLE001
                if raw is None:
                    raise LLMError(self._scrub(f"LLM call failed: {type(e).__name__}: {e}")) from e
                if attempt == 0 and on_reset:
                    on_reset()
                last_error = f"{type(e).__name__}: {e}"
                messages.append({"role": "assistant", "content": raw[:2000]})
                messages.append({"role": "user", "content":
                                 f"That output was invalid ({last_error[:1200]}). "
                                 f"Return ONLY a corrected JSON object that validates against "
                                 f"the schema. No prose, no markdown fences."})
        raise LLMError(f"model returned invalid JSON after {max_retries + 1} attempts: {last_error}")

    def generate_json_traced(self, agent: str, system_prompt: str, user_prompt: str,
                             schema, temperature: float = 0.7, max_retries: int = 2,
                             max_tokens: int | None = None):
        """generate_json with the agent name filled into the trace."""
        kw = {"max_tokens": max_tokens} if max_tokens is not None else {}
        instance, trace = self.generate_json(system_prompt, user_prompt, schema,
                                              temperature, max_retries, **kw)
        trace.agent = agent
        return instance, trace

    def stream_json_traced(self, agent: str, system_prompt: str, user_prompt: str,
                           schema, temperature: float = 0.7, max_retries: int = 2,
                           max_tokens: int | None = None, on_delta=None, on_reset=None,
                           stream_field: str = "message"):
        instance, trace = self.stream_json(
            system_prompt, user_prompt, schema, temperature, max_retries,
            max_tokens=max_tokens, on_delta=on_delta, on_reset=on_reset,
            stream_field=stream_field)
        trace.agent = agent
        return instance, trace


def _extract_error_message(r) -> str:
    txt = getattr(r, "text", "") or ""
    if not txt:
        return ""
    try:
        data = json.loads(txt)
        if isinstance(data, dict) and isinstance(data.get("error"), dict):
            return str(data["error"].get("message") or txt)
    except Exception:
        pass
    return txt


def _parse_duration_s(raw: str) -> float | None:
    m = re.fullmatch(r"(?:(\d+)m)?(\d+(?:\.\d+)?)(ms|s)", (raw or "").strip(), re.I)
    if not m:
        return None
    mins = float(m.group(1) or 0)
    val = float(m.group(2))
    secs = val / 1000.0 if m.group(3).lower() == "ms" else val
    return mins * 60.0 + secs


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
    parsed = _parse_duration_s(reset_tok)
    if parsed is not None:
        return parsed
    return 8.0 if not reset_tok else None


@functools.lru_cache(maxsize=32)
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


def _env_model(*names: str, default: str) -> str:
    for n in names:
        v = os.environ.get(n, "").strip()
        if v:
            return v
    return default


def resolve_models(speed_mode: str = "full") -> dict:
    """Resolve per-role models from .env / environment variables for fast or full mode."""
    base_url = os.environ.get("LLM_BASE_URL", "https://api.openai.com/v1")
    is_groq = "groq.com" in base_url.lower()
    base_default = os.environ.get("LLM_MODEL", "gpt-4o-mini").strip() or "gpt-4o-mini"
    if speed_mode == "fast":
        sc = _env_model("FAST_SCENARIO_MODEL", default="openai/gpt-oss-20b" if is_groq else base_default)
        st = _env_model("FAST_STAKEHOLDER_MODEL", default="qwen/qwen3.8-27b" if is_groq else base_default)
        ev = _env_model("FAST_EVALUATOR_MODEL", default="openai/gpt-oss-20b" if is_groq else base_default)
        return {"scenario": sc, "plan": sc, "stakeholder": st, "evaluator": ev}
    sc = _env_model("FULL_SCENARIO_MODEL", "SCENARIO_MODEL", "LLM_MODEL", default=base_default)
    st = _env_model("FULL_STAKEHOLDER_MODEL", "STAKEHOLDER_MODEL", "LLM_MODEL", default=base_default)
    pl = _env_model("FULL_PLAN_MODEL", "PLAN_MODEL", "STAKEHOLDER_MODEL", "LLM_MODEL", default=st)
    ev = _env_model("FULL_EVALUATOR_MODEL", "EVALUATOR_MODEL", "LLM_MODEL", default=base_default)
    return {"scenario": sc, "plan": pl, "stakeholder": st, "evaluator": ev}


def _provider_for(model: str, reasoning_effort: str | None = None):
    key = os.environ.get("LLM_API_KEY", "").strip()
    if not key:
        return None
    return LLMProvider(
        api_key=key,
        base_url=os.environ.get("LLM_BASE_URL", "https://api.openai.com/v1"),
        model=model,
        timeout=int(os.environ.get("LLM_TIMEOUT_S", "60")),
        reasoning_effort=reasoning_effort,
    )


def get_provider():
    """Return a configured provider, or None when no credentials exist (honest state)."""
    key = os.environ.get("LLM_API_KEY", "").strip()
    if not key:
        return None
    return _provider_for(os.environ.get("LLM_MODEL", "gpt-4o-mini").strip() or "gpt-4o-mini")


def get_scenario_provider(speed_mode: str = "full"):
    p = get_provider()
    if p is None or not isinstance(p, LLMProvider):
        return p
    target = resolve_models(speed_mode)["scenario"]
    return p if target == p.model else _provider_for(target)


def get_plan_provider(speed_mode: str = "full"):
    p = get_provider()
    if p is None or not isinstance(p, LLMProvider):
        return p
    target = resolve_models(speed_mode)["plan"]
    return p if target == p.model else _provider_for(target)


def get_stakeholder_provider(speed_mode: str = "full"):
    p = get_provider()
    if p is None or not isinstance(p, LLMProvider):
        return p
    target = resolve_models(speed_mode)["stakeholder"]
    return p if target == p.model else _provider_for(target)


def evaluator_model(speed_mode: str = "full") -> str:
    """Model used by the Evaluator Agent."""
    return resolve_models(speed_mode)["evaluator"]


def get_evaluator_provider(speed_mode: str = "full"):
    """Return Evaluator Agent provider (uses higher reasoning in Full Mode where supported)."""
    p = get_provider()
    if p is None or not isinstance(p, LLMProvider):
        return p
    ev = evaluator_model(speed_mode)
    ev_re = os.environ.get("EVALUATOR_REASONING_EFFORT", "").strip()
    if not ev_re and speed_mode == "full" and "gpt-oss" in ev.lower():
        ev_re = "medium"
    if not ev_re and ev == p.model:
        return p
    return _provider_for(ev, reasoning_effort=ev_re or None)


def llm_status() -> dict:
    p = get_provider()
    return {
        "connected": p is not None,
        "provider": "openai-compatible" if p else None,
        "model": p.model if p else None,
        "evaluator_model": evaluator_model("full") if p else None,
        "models": {"fast": resolve_models("fast"), "full": resolve_models("full")} if p else None,
        "note": ("LLM configured server-side. AI simulation mode available (Fast & Full modes); "
                 "scores come from the Evaluator Agent and are validated + aggregated in backend code."
                 if p else
                 "No LLM is connected: no server-side LLM_API_KEY configured. AI simulation "
                 "mode is unavailable; only the explicitly labelled Demo Mode runs."),
    }

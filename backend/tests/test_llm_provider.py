"""LLM provider interface tests: honest not-connected state + configured-state shape."""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from app.llm import provider  # noqa: E402


def test_no_llm_pretended_when_unconfigured(monkeypatch):
    monkeypatch.delenv("LLM_API_KEY", raising=False)
    st = provider.llm_status()
    assert st["connected"] is False
    assert provider.get_provider() is None
    assert "No LLM is connected" in st["note"]


def test_llm_configured_when_key_present(monkeypatch):
    monkeypatch.setenv("LLM_API_KEY", "test-llm-key")
    st = provider.llm_status()
    assert st["connected"] is True
    p = provider.get_provider()
    assert p.model == "gpt-4o-mini"
    # the key never leaks into the status dict
    assert "test-llm-key" not in str(st)


def test_provider_generate_calls_api(monkeypatch):
    monkeypatch.setenv("LLM_API_KEY", "test-llm-key")
    monkeypatch.setenv("LLM_BASE_URL", "http://fake.local/v1")
    p = provider.get_provider()

    class FakeResp:
        def raise_for_status(self): pass
        def json(self): return {"choices": [{"message": {"content": "reply"}}]}

    captured = {}
    class FakeClient:
        def __init__(self, timeout=None): pass
        def __enter__(self): return self
        def __exit__(self, *a): return False
        def post(self, url, headers=None, json=None):
            captured["url"] = url; captured["json"] = json; captured["auth"] = headers["Authorization"]
            return FakeResp()

    import httpx
    monkeypatch.setattr(httpx, "Client", FakeClient)
    out = p.generate("stay in scenario", [{"role": "user", "content": "hi"}], {"events": []})
    assert out == "reply"
    assert captured["url"] == "http://fake.local/v1/chat/completions"
    assert captured["auth"] == "Bearer test-llm-key"
    # scenario state is passed to the model so it can stay in-fiction
    assert "Scenario state" in captured["json"]["messages"][1]["content"]


def test_generate_json_includes_compact_schema_and_scrubs_errors(monkeypatch):
    from pydantic import BaseModel, Field
    from app.llm.provider import LLMError

    class DemoSchema(BaseModel):
        title: str = Field(min_length=2)
        count: int

    p = provider.LLMProvider(api_key="secret-llm-key", base_url="http://fake.local/v1",
                             model="fake-model")
    captured = {}

    def fake_chat(msgs, temp):
        captured["msgs"] = msgs
        return '{"title": "ok", "count": 2}'

    monkeypatch.setattr(p, "_chat", fake_chat)
    inst, trace = p.generate_json("sys", "user prompt", DemoSchema)
    assert inst.title == "ok" and inst.count == 2
    user_msg = captured["msgs"][1]["content"]
    assert "Required JSON schema" in user_msg
    assert '"title"' in user_msg and '"count"' in user_msg
    assert '"DemoSchema"' not in user_msg  # redundant Schema title stripped

    # Scrubbing on transport error
    def fail_post(url, headers=None, json=None):
        raise RuntimeError("boom with secret-llm-key inside")

    class BoomClient:
        def __init__(self, timeout=None): pass
        def __enter__(self): return self
        def __exit__(self, *a): return False
        post = staticmethod(fail_post)

    import httpx
    monkeypatch.setattr(httpx, "Client", BoomClient)
    try:
        p._chat([{"role": "user", "content": "hi"}], 0.2)
    except LLMError as e:
        assert "secret-llm-key" not in str(e)
        assert "[REDACTED]" in str(e)


def test_post_chat_retries_bounded_429_and_fails_on_exhausted_quota(monkeypatch):
    import httpx
    from app.llm.provider import LLMError

    p = provider.LLMProvider(api_key="k", base_url="http://fake.local/v1", model="m")
    sleeps = []
    monkeypatch.setattr(provider.time, "sleep", lambda s: sleeps.append(s))

    class Resp429:
        def __init__(self, code, headers=None, content="ok"):
            self.status_code = code
            self.headers = headers or {}
            self.text = ""
            self._content = content
        def raise_for_status(self):
            if self.status_code >= 400:
                raise httpx.HTTPStatusError(f"HTTP {self.status_code}", request=None, response=None)
        def json(self):
            return {"choices": [{"message": {"content": self._content}}]}

    seq = iter([
        Resp429(429, {"Retry-After": "2"}),
        Resp429(200, {}, "recovered"),
    ])

    class FakeClient:
        def __init__(self, timeout=None): pass
        def __enter__(self): return self
        def __exit__(self, *a): return False
        def post(self, url, headers=None, json=None):
            return next(seq)

    monkeypatch.setattr(httpx, "Client", FakeClient)
    assert p._post_chat({"model": "m", "messages": []}) == "recovered"
    assert sleeps == [2.5]

    # Daily request limit exhausted -> fail immediately without sleeping
    sleeps.clear()
    seq2 = iter([Resp429(429, {"x-ratelimit-remaining-requests": "0", "Retry-After": "1"})])
    monkeypatch.setattr(httpx, "Client", type("FC2", (FakeClient,), {
        "post": lambda self, url, headers=None, json=None: next(seq2)
    }))
    try:
        p._post_chat({"model": "m", "messages": []})
        assert False, "expected LLMError"
    except LLMError:
        assert sleeps == []


def test_reasoning_effort_defaults_and_400_fallback(monkeypatch):
    import httpx

    p_std = provider.LLMProvider(api_key="k", base_url="http://fake.local/v1", model="gpt-4o-mini")
    assert p_std.reasoning_effort == ""

    p_oss = provider.LLMProvider(api_key="k", base_url="http://fake.local/v1", model="openai/gpt-oss-120b")
    assert p_oss.reasoning_effort == "low"

    seen_payloads = []

    class Resp:
        def __init__(self, code, text="", content='{"ok": true}'):
            self.status_code = code
            self.text = text
            self.headers = {}
            self._content = content
        def raise_for_status(self):
            if self.status_code >= 400:
                raise httpx.HTTPStatusError(f"HTTP {self.status_code}", request=None, response=None)
        def json(self):
            return {"choices": [{"message": {"content": self._content}}]}

    seq = iter([
        Resp(400, "unknown parameter: reasoning_effort"),
        Resp(400, "json_validate_failed"),
        Resp(200, content='{"ok": true}'),
    ])

    class FakeClient:
        def __init__(self, timeout=None): pass
        def __enter__(self): return self
        def __exit__(self, *a): return False
        def post(self, url, headers=None, json=None):
            seen_payloads.append(dict(json))
            return next(seq)

    monkeypatch.setattr(httpx, "Client", FakeClient)
    out = p_oss._chat([{"role": "user", "content": "hi"}], 0.2)
    assert out == '{"ok": true}'
    assert "reasoning_effort" in seen_payloads[0] and "response_format" in seen_payloads[0]
    assert "reasoning_effort" not in seen_payloads[1] and "response_format" in seen_payloads[1]
    assert "reasoning_effort" not in seen_payloads[2] and "response_format" not in seen_payloads[2]

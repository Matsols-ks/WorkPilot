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

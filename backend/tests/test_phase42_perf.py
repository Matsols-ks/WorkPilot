"""Phase 4.2 tests — speed modes, per-role model config, streaming SSE, and rate pacing.

All tests are offline (mocked provider / fake HTTP stream) and never make live API calls.
"""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from fastapi.testclient import TestClient  # noqa: E402

from app import db  # noqa: E402
from app.agents.schemas import AgentEvent, ConversationPlan, ScenarioBlueprint, ScenarioBundle  # noqa: E402
from app.llm import provider as llm_provider  # noqa: E402
from app.main import app  # noqa: E402
from tests.test_phase4_agents import (  # noqa: E402
    FakeProvider, GOOD_PLAN, PLAN, _blueprint, _plan_with, _reply_text, fresh_db,
)


def test_per_role_and_speed_mode_model_resolution(monkeypatch):
    monkeypatch.setenv("LLM_API_KEY", "k")
    monkeypatch.setenv("LLM_BASE_URL", "https://api.groq.com/openai/v1")
    monkeypatch.setenv("LLM_MODEL", "openai/gpt-oss-120b")
    for k in ("SCENARIO_MODEL", "STAKEHOLDER_MODEL", "EVALUATOR_MODEL",
              "FAST_SCENARIO_MODEL", "FAST_STAKEHOLDER_MODEL", "FAST_EVALUATOR_MODEL"):
        monkeypatch.delenv(k, raising=False)

    fast = llm_provider.resolve_models("fast")
    assert fast["scenario"] == "openai/gpt-oss-20b"
    assert fast["stakeholder"] == "qwen/qwen3.8-27b"
    assert fast["evaluator"] == "openai/gpt-oss-20b"

    monkeypatch.setenv("SCENARIO_MODEL", "openai/gpt-oss-120b")
    monkeypatch.setenv("STAKEHOLDER_MODEL", "openai/gpt-oss-20b")
    monkeypatch.setenv("EVALUATOR_MODEL", "openai/gpt-oss-120b")
    full = llm_provider.resolve_models("full")
    assert full["scenario"] == "openai/gpt-oss-120b"
    assert full["stakeholder"] == "openai/gpt-oss-20b"
    assert full["evaluator"] == "openai/gpt-oss-120b"

    ev_full = llm_provider.get_evaluator_provider("full")
    ev_fast = llm_provider.get_evaluator_provider("fast")
    assert ev_full.reasoning_effort == "medium"
    assert ev_fast.reasoning_effort == "low"


def test_json_field_streamer_handles_escapes_and_chunk_splits():
    s = llm_provider._JsonFieldStreamer("message")
    chunks = [
        '{"spea', 'ker":"Priya","mess', 'age": "Hi\\nTeam — ',
        'please fix \\"auth\\"\\\\token \\u2014 ', 'today!", "prompt": "Reply"}',
    ]
    emitted = "".join(s.feed(c) for c in chunks)
    assert emitted == 'Hi\nTeam — please fix "auth"\\token \u2014 today!'


def test_stream_json_emits_deltas_and_falls_back_on_invalid_json(monkeypatch):
    import httpx

    p = llm_provider.LLMProvider(api_key="k", base_url="http://fake.local/v1", model="qwen/qwen3.8-27b")
    good_obj = {
        "message": "Please share the ETA and mitigation plan before 3 PM.",
        "speaker": "Priya Nair",
        "channel": "Slack",
        "prompt": "Reply to Priya with ETA",
        "reacts_to": "your update",
    }

    class FakeStreamResp:
        def __init__(self, lines):
            self.status_code = 200
            self.headers = {}
            self._lines = lines
        def __enter__(self): return self
        def __exit__(self, *a): return False
        def raise_for_status(self): pass
        def iter_lines(self):
            for l in self._lines:
                yield l

    raw_json = json.dumps(good_obj)
    sse_lines = [
        f"data: {json.dumps({'choices': [{'delta': {'content': raw_json[:28]}}]})}",
        f"data: {json.dumps({'choices': [{'delta': {'content': raw_json[28:55]}}]})}",
        f"data: {json.dumps({'choices': [{'delta': {'content': raw_json[55:]}}]})}",
        "data: [DONE]",
    ]

    class FakeClient:
        def __init__(self, timeout=None): pass
        def __enter__(self): return self
        def __exit__(self, *a): return False
        def stream(self, method, url, headers=None, json=None):
            assert json["stream"] is True
            assert "response_format" not in json
            return FakeStreamResp(sse_lines)

    monkeypatch.setattr(httpx, "Client", FakeClient)
    deltas = []
    inst, trace = p.stream_json("sys", "user", AgentEvent, on_delta=deltas.append)
    assert "".join(deltas) == good_obj["message"]
    assert inst.speaker == "Priya Nair"
    assert trace.status == "ok" and trace.retries == 0

    # Invalid stream attempt 0 triggers on_reset and succeeds on attempt 1 retry
    bad_payload = json.dumps({"choices": [{"delta": {"content": '{"message":"partial'}}]})
    bad_lines = [
        f"data: {bad_payload}",
        "data: [DONE]",
    ]
    monkeypatch.setattr(FakeClient, "stream", lambda self, *a, **kw: FakeStreamResp(bad_lines))
    monkeypatch.setattr(p, "_chat", lambda msgs, temp, *a, **kw: json.dumps(good_obj))
    resets = []
    deltas2 = []
    inst2, trace2 = p.stream_json(
        "sys", "user", AgentEvent, on_delta=deltas2.append, on_reset=lambda: resets.append(True))
    assert resets == [True]
    assert inst2.message == good_obj["message"]
    assert trace2.retries == 1


def test_rate_limiter_paces_when_remaining_tokens_low(monkeypatch):
    rl = llm_provider._RateLimiter()
    sleeps = []
    monkeypatch.setattr(llm_provider.time, "sleep", lambda s: sleeps.append(s))
    rl.record_headers("https://api.groq.com/openai/v1", "m", {
        "x-ratelimit-limit-tokens": "8000",
        "x-ratelimit-remaining-tokens": "100",
        "x-ratelimit-reset-tokens": "15s",
    })
    rl.pace_if_needed("https://api.groq.com/openai/v1", "m", est_tokens=1500)
    assert sleeps and 0.2 < sleeps[0] <= 15.25


def test_429_avoids_micro_retry_storm_on_tiny_reset_header(monkeypatch):
    import httpx
    p = llm_provider.LLMProvider(api_key="k", base_url="http://fake.local/v1", model="qwen/qwen3.8-27b")
    sleeps = []
    monkeypatch.setattr(llm_provider.time, "sleep", lambda s: sleeps.append(s))

    class Resp:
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
        Resp(429, {"x-ratelimit-reset-tokens": "1ms"}),
        Resp(429, {"x-ratelimit-reset-tokens": "1ms"}),
        Resp(200, {}, "recovered"),
    ])

    class FakeClient:
        def __init__(self, timeout=None): pass
        def __enter__(self): return self
        def __exit__(self, *a): return False
        def post(self, url, headers=None, json=None):
            return next(seq)

    monkeypatch.setattr(httpx, "Client", FakeClient)
    assert p._post_chat({"model": "qwen/qwen3.8-27b", "messages": []}) == "recovered"
    assert sleeps == [3.0, 6.0]


def test_429_respects_x_should_retry_false_and_clamps_otpm(monkeypatch):
    import httpx
    from app.llm.provider import LLMError

    p = llm_provider.LLMProvider(api_key="k", base_url="http://fake.local/v1", model="qwen/qwen3.8-27b")
    sleeps = []
    monkeypatch.setattr(llm_provider.time, "sleep", lambda s: sleeps.append(s))

    seen = []

    class Resp:
        def __init__(self, code, headers=None, text="", content="ok"):
            self.status_code = code
            self.headers = headers or {}
            self.text = text
            self._content = content
        def raise_for_status(self):
            if self.status_code >= 400:
                raise httpx.HTTPStatusError(f"HTTP {self.status_code}", request=None, response=None)
        def json(self):
            return {"choices": [{"message": {"content": self._content}}]}

    seq = iter([
        Resp(429, {"x-should-retry": "false"}, '{"error":{"message":"reduce max_tokens (OTPM Limit 1000, Requested 1650)"}}'),
        Resp(200, {}, content="clamped_ok"),
    ])

    class FakeClient:
        def __init__(self, timeout=None): pass
        def __enter__(self): return self
        def __exit__(self, *a): return False
        def post(self, url, headers=None, json=None):
            seen.append(dict(json))
            return next(seq)

    monkeypatch.setattr(httpx, "Client", FakeClient)
    assert p._post_chat({"model": "qwen/qwen3.8-27b", "messages": [], "max_tokens": 1650}) == "clamped_ok"
    assert seen[1]["max_tokens"] == 900
    assert sleeps == []

    # Non-retryable 429 without reduce max_tokens raises immediately without sleeping
    seq2 = iter([Resp(429, {"x-should-retry": "false"}, '{"error":{"message":"hard limit"}}')])
    monkeypatch.setattr(FakeClient, "post", lambda self, *a, **kw: next(seq2))
    try:
        p._post_chat({"model": "qwen/qwen3.8-27b", "messages": []})
        assert False, "expected LLMError"
    except LLMError as e:
        assert "hard limit" in str(e)
        assert sleeps == []


def test_fast_mode_single_bundle_and_streaming_endpoint(monkeypatch, fresh_db):
    class BundleFakeProvider(FakeProvider):
        def _data(self, schema, user_prompt):
            if schema is ScenarioBundle:
                bp = _blueprint(self.k)
                self.k += 1
                self.last_company = bp["company"]
                return {"blueprint": bp, "conv_plan": _plan_with(bp["company"], self.k - 1)}
            return super()._data(schema, user_prompt)

        def stream_json_traced(self, agent, system_prompt, user_prompt, schema,
                               temperature=0.7, max_retries=2, max_tokens=None,
                               on_delta=None, on_reset=None, stream_field="message"):
            inst, trace = self.generate_json_traced(agent, system_prompt, user_prompt, schema, temperature)
            if on_delta and hasattr(inst, "message"):
                mid = len(inst.message) // 2
                on_delta(inst.message[:mid])
                on_delta(inst.message[mid:])
            return inst, trace

    fake = BundleFakeProvider()
    monkeypatch.setenv("LLM_API_KEY", "test-key")
    monkeypatch.setattr(llm_provider, "get_provider", lambda: fake)
    c = TestClient(app)

    r = c.post("/api/sessions", json={
        "mode": "ai", "speed_mode": "fast",
        "role": "Project Coordinator", "industry": "Logistics",
        "difficulty": "intermediate", "scenario_type": "vendor failure",
    })
    assert r.status_code == 200, r.text
    sess = r.json()
    sid = sess["id"]
    assert sess["speed_mode"] == "fast"
    assert sess["total"] == 5

    # Stream turn 1 -> 2 over SSE
    with c.stream("POST", f"/api/sessions/{sid}/respond/stream",
                  json={"event_id": "e1", "text": _reply_text(1)}) as sr:
        assert sr.status_code == 200
        raw = "".join(sr.iter_text())
    assert "event: start" in raw
    assert "event: delta" in raw
    assert "event: done" in raw

    # Finish remaining turns, submit plan, evaluate
    cur = c.get(f"/api/sessions/{sid}").json()
    while cur["answered"] < cur["total"]:
        ev = cur["events"][cur["answered"]]
        cur = c.post(f"/api/sessions/{sid}/respond",
                     json={"event_id": ev["id"], "text": _reply_text(cur["answered"] + 1)}).json()["session"]
    assert cur["stage"] == "plan"
    assert c.post(f"/api/sessions/{sid}/plan", json=GOOD_PLAN).status_code == 200
    rep = c.post(f"/api/sessions/{sid}/evaluate").json()["report"]
    assert rep["generated_by"] == "evaluator_agent"
    assert rep["overall"] is not None

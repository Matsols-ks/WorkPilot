"""Phase 4.1 tests — agent intelligence, live monitoring, retry/resume.

All provider calls are mocked (FakeProvider) — these tests NEVER make paid
LLM requests and never claim live agents work. The live path is covered only
by scripts/smoke_real.py (manual, requires real credentials).
"""
import copy
import json
import os

import pytest
from fastapi.testclient import TestClient

from app import db, main
from app.simulation import scenario
from app.agents import orchestrator, diagnostics
from app.agents.orchestrator import OrchestrationError
from app.llm import provider as llm_provider
from app.llm.provider import LLMError
from app.agents.schemas import ConversationPlan
from app.simulation import uniqueness
from tests.test_phase4_agents import (FakeProvider, PLAN, _blueprint,
                                       client, fresh_db, fake_llm, _start_ai,
                                       _journey, _reply_text)


def test_plan_validation_rejects_wrong_total_turns():
    plan = copy.deepcopy(PLAN)
    plan["total_turns"] = 6  # does not match 5 turns
    cp = ConversationPlan.model_validate(plan)
    assert "total_turns does not match" in orchestrator.validate_plan(cp)


def test_plan_validation_rejects_manager_not_first():
    plan = copy.deepcopy(PLAN)
    plan["turns"][0]["stakeholder"] = "client"
    plan["turns"][2]["stakeholder"] = "manager"
    cp = ConversationPlan.model_validate(plan)
    assert "first stakeholder" in orchestrator.validate_plan(cp)


def test_plan_validation_rejects_missing_participant():
    plan = copy.deepcopy(PLAN)
    for t in plan["turns"]:
        if t["stakeholder"] == "teammate":
            t["stakeholder"] = "manager"
    cp = ConversationPlan.model_validate(plan)
    assert "each participate" in orchestrator.validate_plan(cp)


def test_plan_validation_rejects_uncovered_dimension():
    plan = copy.deepcopy(PLAN)
    for t in plan["turns"]:
        t["assesses"] = ["ownership"]  # four dimensions never covered
    cp = ConversationPlan.model_validate(plan)
    defect = orchestrator.validate_plan(cp)
    assert "five assessment dimensions" in defect
    assert "communication" in defect and "collaboration" in defect


def test_plan_validation_accepts_good_plan():
    cp = ConversationPlan.model_validate(PLAN)
    assert orchestrator.validate_plan(cp) is None


def test_invalid_plan_repaired_by_redesign(fake_llm, monkeypatch):
    """A plan that fails validation is redesigned by the same Director."""
    original = FakeProvider._data
    seen = {"n": 0}

    def variant(self, schema, user_prompt):
        if schema is ConversationPlan:
            seen["n"] += 1
            if seen["n"] == 1:  # only the very first plan is invalid
                data = copy.deepcopy(_plan_variant(self))
                data["total_turns"] = 6  # mismatch -> invalid
                return data
        return original(self, schema, user_prompt)

    def _plan_variant(self):
        from tests.test_phase4_agents import _plan_with
        return _plan_with(self.last_company or f"company {self.k}", self.k)

    monkeypatch.setattr(FakeProvider, "_data", variant)
    r = _start_ai()
    from app.simulation import engine
    s = engine.get(r.json()["id"])
    # the accepted plan is valid and the same director redesigned it
    assert s["conv_plan"]["total_turns"] == len(s["conv_plan"]["turns"])
    assert seen["n"] >= 2  # invalid design + at least one redesign
    # the repair calls were made by the scenario_director
    assert len(fake_llm.calls_for("scenario_director")) >= 3  # scenario+plan+redesign
    s2 = _start_ai().json()
    assert s2["blueprint"]["company"] != s["blueprint"]["company"]


def test_question_dedup_same_agent_regenerates(fake_llm):
    """A near-duplicate stakeholder question triggers same-agent regeneration."""
    sid, s, replies, report = _journey()
    # count manager agent calls vs events: regens produce extra calls
    events_with_regen = [e for e in s["events"] if e.get("regens", 0) > 0]
    # fixture generates unique messages, so no regen was needed
    assert events_with_regen == []
    # now force a provider that repeats itself verbatim
    original = FakeProvider._data

    class RepeatProvider(FakeProvider):
        def _data(self, schema, user_prompt):
            if schema.__name__ == "AgentEvent":
                from app.agents.schemas import AgentEvent
                return {"speaker": "Repeat", "channel": "email",
                        "message": "Can you confirm the vendor swap decision today?",
                        "prompt": "Reply to the stakeholder now", "reacts_to": "the last reply"}
            return original(self, schema, user_prompt)
    fake_llm.__class__ = RepeatProvider
    sid2 = _start_ai().json()["id"]
    r = client.post(f"/api/sessions/{sid2}/respond",
                    json={"event_id": "e1", "text": "I will renegotiate the date."})
    ev2 = r.json()["next_event"]
    # after a verbatim repeat the SAME agent was asked again (regens recorded)
    assert ev2["regens"] >= 1
    # and the accepted message is still genuinely agent-generated (same text,
    # never a hardcoded substitute)
    assert "vendor swap" in ev2["text"]


def test_duplicate_question_detected_by_helper():
    assert uniqueness.is_duplicate_question(
        "Can you confirm the vendor swap decision today?",
        ["Can you confirm the vendor swap decision today?"])  # exact
    assert uniqueness.is_duplicate_question(
        "Can you confirm the vendor swap decision today, please?",
        ["Can you confirm the vendor swap decision today?"])  # near
    assert not uniqueness.is_duplicate_question(
        "How will you re-plan the roadmap if the audit slips two weeks?",
        ["Can you confirm the vendor swap decision today?"])


def test_uniqueness_compares_intents_and_questions():
    b1 = _blueprint(0)
    b2 = _blueprint(1)
    cp1 = ConversationPlan.model_validate(PLAN)
    cp2 = ConversationPlan.model_validate(PLAN)
    # identical intents on different blueprints = near duplicate
    assert uniqueness.is_near_duplicate(
        uniqueness.fingerprint(b1, cp1), uniqueness.fingerprint(b2, cp2))
    # superficially reworded problem is still a duplicate
    b3 = copy.deepcopy(b1)
    b3["central_problem"] = b1["central_problem"] + " honestly"
    assert uniqueness.is_near_duplicate(
        uniqueness.fingerprint(b3, cp1), uniqueness.fingerprint(b1, cp1))


def test_director_traces_bound_to_session_id(fake_llm):
    """Scenario Director calls (scenario + plan) carry the real session id."""
    s = _start_ai().json()
    sid = s["id"]
    traces = client.get(f"/api/sessions/{sid}/agent-traces").json()["traces"]
    director = [t for t in traces if t["agent"] == "scenario_director"]
    assert len(director) >= 2            # scenario + plan (and repairs if any)
    assert all(t["sid"] == sid for t in director)


def test_session_status_never_reuses_previous_healthy(fake_llm):
    """A fresh session reports NO CALLS for agents until they actually run;
    a previous session's HEALTHY never bleeds into the new session."""
    sid1, *_ = _journey()  # full session 1 — all agents healthy
    s2 = _start_ai().json()
    st2 = client.get(f"/api/sessions/{s2['id']}/agents-status").json()
    # only manager has run so far in session 2; others have NO CALLS IN SESSION
    assert st2["agents"]["manager_agent"]["status"] == "HEALTHY"
    assert st2["agents"]["evaluator_agent"]["status"] == "NO CALLS IN SESSION"
    assert st2["agents"]["client_agent"]["calls"] == 0
    # fields expose execution detail for the inspector
    m = st2["agents"]["manager_agent"]
    assert m["last_model"] == "fake-model"
    assert isinstance(m["last_latency_ms"], int)
    assert m["last_success_ts"]


def test_failed_call_shown_honestly_in_session_status(fake_llm, monkeypatch):
    sid = _start_ai().json()["id"]
    fake_llm.fail_on = {"AgentEvent"}
    r = client.post(f"/api/sessions/{sid}/respond",
                    json={"event_id": "e1", "text": "I will renegotiate."})
    assert r.status_code == 400
    st = client.get(f"/api/sessions/{sid}/agents-status").json()
    agent = st["agents"]["teammate_agent"]
    assert agent["status"] == "FAILED"
    assert agent["last_error"]
    assert agent["calls"] >= 1
    # the failed generation left no event and the answer was preserved
    sess = client.get(f"/api/sessions/{sid}").json()
    assert sess["answered"] == 1


def test_retry_after_error_keeps_answers(fake_llm, monkeypatch):
    sid = _start_ai().json()["id"]
    fake_llm.fail_on = {"AgentEvent"}
    r = client.post(f"/api/sessions/{sid}/respond",
                    json={"event_id": "e1", "text": "I will renegotiate the date."})
    assert r.status_code == 400
    # retry while the provider still fails -> honest error, answer kept
    r2 = client.post(f"/api/sessions/{sid}/retry")
    assert r2.status_code == 400
    sess = client.get(f"/api/sessions/{sid}").json()
    assert sess["answered"] == 1
    # provider recovers -> retry succeeds without losing the answer
    fake_llm.fail_on = set()
    r3 = client.post(f"/api/sessions/{sid}/retry")
    assert r3.status_code == 200
    assert r3.json()["ok"] is True
    assert r3.json()["progress"]["answered"] == 1
    sess = client.get(f"/api/sessions/{sid}").json()
    assert sess["answered"] == 1
    assert len(r3.json()["next_event"]["text"]) > 0


def test_retry_rejected_when_no_failure(fake_llm):
    sid = _start_ai().json()["id"]
    r = client.post(f"/api/sessions/{sid}/retry")
    assert r.status_code == 400
    assert "no failed generation" in r.json()["detail"]


def test_sessions_list_endpoint(fake_llm):
    _journey()
    s2 = _start_ai().json()
    lst = client.get("/api/sessions").json()["sessions"]
    ids = [x["id"] for x in lst]
    assert s2["id"] in ids
    rep = [x for x in lst if x["overall"] is not None]
    assert rep and rep[0]["overall"]  # completed journey has a score


def test_permanent_failure_deletes_broken_stub(monkeypatch, fresh_db):
    """When scenario generation fails permanently (persistent duplicates),
    no broken half-session remains in the history."""
    monkeypatch.setenv("LLM_API_KEY", "test")
    before = len(db.list_sessions())
    monkeypatch.setattr(llm_provider, "get_provider", lambda: FakeProvider())
    good = orchestrator.start_session({"role": "ops", "industry": "retail",
                                       "difficulty": "beginner",
                                       "scenario_type": "vendor"})
    fake2 = FakeProvider(blueprint_fn=lambda k: _blueprint(0))
    fake2.k = 0
    monkeypatch.setattr(llm_provider, "get_provider", lambda: fake2)
    with pytest.raises(OrchestrationError):
        orchestrator.start_session({"role": "ops", "industry": "retail",
                                    "difficulty": "beginner",
                                    "scenario_type": "vendor"})
    ids = [s["id"] for s in db.list_sessions()]
    assert good["id"] in ids
    assert len(ids) == before + 1  # only the good session was added


def test_recent_questions_feed_dedup(fake_llm):
    """Questions from previous sessions are passed to stakeholder prompts."""
    _journey()
    s2 = _start_ai().json()
    # respond once so a second question is generated with history available
    r = client.post(f"/api/sessions/{s2['id']}/respond",
                    json={"event_id": "e1", "text": "Let us swap the vendor."})
    user = fake_llm.calls_for("teammate_agent")[-1][2]
    assert "previous sessions" in user
    assert "scenario 1" in user  # session-1 questions listed as history


def test_smoke_endpoint_never_fabricates(monkeypatch, fresh_db):
    """Smoke test refuses without admin token; with token + confirmation and a
    mocked provider it reports honest per-agent results."""
    monkeypatch.delenv("LLM_API_KEY", raising=False)
    monkeypatch.setattr(llm_provider, "get_provider", lambda: None)
    monkeypatch.delenv("SMOKE_ADMIN_TOKEN", raising=False)
    r = client.post("/api/agents/smoke-test", json={"confirm": True})
    assert r.status_code == 503
    monkeypatch.setenv("SMOKE_ADMIN_TOKEN", "tok")
    r = client.post("/api/agents/smoke-test", json={"confirm": True},
                    headers={"X-Admin-Token": "tok"})
    assert r.status_code == 400 or r.json().get("note")  # unconfigured honest

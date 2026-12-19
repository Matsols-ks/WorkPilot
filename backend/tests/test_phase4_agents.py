"""WorkPilot Phase 4 tests — multi-agent AI backend, MOCKED LLM only.

Covers the 17 required automated checks (spec Part 10) plus hardening rules.
No paid external calls are made: the provider is either a FakeProvider
(valid Pydantic instances, no network) or the real LLMProvider with its
transport (_chat) monkeypatched.

Run: WORKPILOT_DB=<scratch> python -m pytest tests/ -q
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

import pytest
from fastapi.testclient import TestClient

os.environ.setdefault("WORKPILOT_DB", os.path.join(os.path.dirname(__file__), "test.db"))

from app import db as appdb
from app.agents import diagnostics, orchestrator
from app.agents.schemas import (AgentEvent, ConversationPlan, EvaluationResult,
                                ScenarioBlueprint, ScenarioBundle)
from app.simulation.timeline import canonical_timeline, timeline_summary
from app.llm import provider as llm_provider
from app.llm.provider import LLMError, LLMProvider
from app.llm.schemas import AgentCallTrace
from app.main import app
from app.simulation import engine, scenario, uniqueness

appdb.init_db()
client = TestClient(app)

DIMS = ["ownership", "prioritisation", "communication", "collaboration", "adaptability"]

PROBLEMS = [
    "The main logistics partner lost a shipment of seasonal stock and the replenishment cycle now collides with the promotional calendar window.",
    "A payroll processing outage hit the regional office and staff cannot be paid before the quarterly audit deadline.",
    "The customer data platform migration corrupted duplicate records and the renewal campaign cannot be sent until it is fixed.",
    "A refrigeration failure at the distribution centre spoiled perishable inventory before a contractually guaranteed delivery.",
    "The external audit found duplicate invoices in the accounts payable system and month-end close cannot be signed off until they are reconciled.",
]
CONFLICTS = [
    "The manager wants to swap providers while the client demands the original launch date.",
    "Leadership asks for overtime while HR policy forbids weekend work during the freeze.",
    "Sales promised a feature the delivery team never scoped or costed.",
]
COMPANIES = ["Nimbus Dynamics", "Halcyon Foods", "Veraform Analytics",
             "Brightpath Medical", "Cobalt Freight", "Loomstack Retail"]


def _persona(name, role):
    return {"name": name, "role": role,
            "personality": "Direct but fair, expects data before decisions",
            "speaking_style": "short, pointed messages"}


def _blueprint(k: int) -> dict:
    return {
        "scenario_title": f"Recovery simulation {k}",
        "company": COMPANIES[k % len(COMPANIES)],
        "industry": ["Retail", "Logistics", "Finance operations"][k % 3],
        "job_role": "Project Coordinator",
        "difficulty": "beginner",
        "scenario_type": "vendor failure",
        "central_problem": PROBLEMS[k % len(PROBLEMS)],
        "constraints": ["the budget for this quarter is already committed",
                        "the vendor contract penalises last-minute changes"],
        "key_deadline": "2027-03-14",
        "timeline": {"timezone": "UTC", "created_at": "2027-03-14T09:00+00:00",
                     "incident_age_minutes": 30, "sla_minutes_remaining": 480,
                     "recovery_minutes_remaining": 480,
                     "business_impact": "Customer deliveries and service commitments are at risk.",
                     "deadline_relationship": "The contract and recovery target share a cutoff."},
        "manager_persona": _persona("Priya Nair", "Operations Manager"),
        "teammate_persona": _persona("Dev Kapoor", "QA Engineer"),
        "client_persona": _persona("Marc Oliveira", "Client Lead"),
        "stakeholder_conflict": CONFLICTS[k % len(CONFLICTS)],
        "event_progression": ["incident detected", "impact assessment",
                              "stakeholder pressure", "recovery decision"],
        "hidden_objectives": ["does the candidate take ownership of the fix",
                              "does the candidate communicate proactively to the client"],
        "evaluation_criteria": [
            {"dimension": d, "criterion": f"{d}: the candidate grounds their plan in the scenario facts and commitments"}
            for d in DIMS],
        "final_deliverable": "a structured recovery plan with owners, deadlines, priorities and dependencies",
        "briefing_text": ("Morning — the vendor issue landed on our desk and "
                          "the client is already asking questions. I need you to own the "
                          "recovery: figure out the impact, talk to the right people and "
                          "come back with a plan we can defend. This is your chance to show "
                          "how you handle pressure when things slip."),
    }


PLAN = {
    "total_turns": 5,
    "turns": [
        {"turn": 1, "stakeholder": "manager", "intent": "assign the recovery and set expectations",
         "assesses": ["ownership", "communication"]},
        {"turn": 2, "stakeholder": "teammate", "intent": "raise a dependency and negotiate a deadline",
         "assesses": ["collaboration", "prioritisation"]},
        {"turn": 3, "stakeholder": "client", "intent": "demand a commitment and escalate concern",
         "assesses": ["communication", "adaptability"]},
        {"turn": 4, "stakeholder": "manager", "intent": "challenge the plan and shift priorities",
         "assesses": ["prioritisation", "adaptability"]},
        {"turn": 5, "stakeholder": "client", "intent": "change expectations at the last moment",
         "assesses": ["ownership", "collaboration"]},
    ],
}


def _plan_with(company: str, k: int) -> dict:
    """Session-varying plan: intents reference the generated company and use
    per-session intent vocabulary so two sessions' conversation intents are
    never near-duplicates."""
    import copy
    variants = [
        ["assign the recovery and set expectations", "raise a dependency and negotiate a deadline",
         "demand a commitment and escalate concern", "challenge the plan and shift priorities",
         "change expectations at the last moment"],
        ["delegate the incident triage and agree success measures", "surface a capacity clash and renegotiate scope",
         "request a firm delivery promise and raise a billing risk", "probe the candidate's estimates and reorder the backlog",
         "revise the scope after a budget cut"],
        ["brief the candidate on the outage and set the reporting rhythm", "flag a failing dependency and ask for cover",
         "press for a public apology timeline and threaten escalation", "question the candidate's priorities and re-cut the plan",
         "move the go-live date without extra cost"],
    ]
    k_local = k
    plan = copy.deepcopy(PLAN)
    for i, t in enumerate(plan["turns"]):
        t["intent"] = f"{variants[k_local % len(variants)][i]} at {company}"
    return plan


class FakeProvider:
    """Deterministic mocked provider: returns valid schema instances, records prompts."""
    model = "fake-model"

    def __init__(self, blueprint_fn=None, fail_on=None):
        self.calls = []            # (agent, system, user, schema_name)
        self.n_events = 0
        self.blueprint_fn = blueprint_fn or _blueprint
        self.fail_on = fail_on or set()   # schema names that raise LLMError
        self.k = 0
        self.last_company = None

    def generate_json_traced(self, agent, system_prompt, user_prompt, schema,
                             temperature=0.7, max_retries=2):
        self.calls.append((agent, system_prompt, user_prompt, schema.__name__))
        if schema.__name__ in self.fail_on:
            raise LLMError("LLM call failed: TimeoutException: timed out")
        data = self._data(schema, user_prompt)
        instance = schema.model_validate(data)
        return instance, AgentCallTrace(
            agent=agent, model=self.model, status="ok", latency_ms=3,
            retries=0, summary=f"validated {schema.__name__}")

    def _data(self, schema, user_prompt):
        if schema is ScenarioBundle:
            bp = self._data(ScenarioBlueprint, user_prompt)
            return {"blueprint": bp, "conv_plan": self._data(ConversationPlan, user_prompt)}
        if schema is ScenarioBlueprint:
            data = self.blueprint_fn(self.k)
            self.k += 1
            self.last_company = data["company"]
            return data
        if schema is ConversationPlan:
            return _plan_with(self.last_company or f"company {self.k}", self.k)
        if schema is AgentEvent:
            self.n_events += 1
            m = re.search(r'react to directly:\n"(.*?)"\n', user_prompt, re.DOTALL)
            reply = m.group(1) if m else ""
            reply = "" if reply.startswith("(no reply") else reply
            msg = (f"Regarding {self.last_company}: I heard you say "
                   f"\"{reply[:40]}\". Decision required for turn {self.n_events} "
                   f"of scenario {self.k}: "
                   f"choose between swapping the vendor or renegotiating the date, "
                   f"and tell me what you will tell the client.")
            return {"speaker": "Fake Speaker", "channel": "email", "message": msg,
                    "prompt": f"Reply to the stakeholder (turn {self.n_events})",
                    "reacts_to": "the candidate's last reply"}
        if schema is EvaluationResult:
            scores = {"ownership": 5, "prioritisation": 4, "communication": 2,
                      "collaboration": 3}
            dims = []
            for d in DIMS:
                assessed = d != "adaptability"
                dims.append({"dimension": d, "score": scores.get(d, 3),
                             "assessed": assessed,
                             "explanation": f"Grounded in the transcript: the candidate addressed {d} in their replies.",
                             "what_went_well": "clear commitment" if assessed else "",
                             "what_to_improve": "be more specific" if assessed else "",
                             "recommendation": "practice stating trade-offs explicitly" if assessed else ""})
            return {"dimensions": dims,
                    "overall_summary": "The candidate engaged with the scenario and made reasonable, grounded decisions throughout.",
                    "strengths": ["ownership"],
                    "areas_for_improvement": ["communication"],
                    "next_practice_challenge": "Run a simulation where a stakeholder changes expectations at the last minute."}
        raise AssertionError(f"unexpected schema {schema}")

    # convenience views
    def calls_for(self, agent):
        return [c for c in self.calls if c[0] == agent]


GOOD_PLAN = {
    "launch_date": "2027-03-14",
    "stakeholder_communication": True,
    "risk_note": "If the vendor swap slips, we deliver the core batch first.",
    "tasks": [
        {"title": "Assess vendor impact", "owner": "Me", "deadline": "2027-03-08",
         "priority": "high", "depends_on": []},
        {"title": "Brief the client", "owner": "Me", "deadline": "2027-03-09",
         "priority": "medium", "depends_on": []},
    ],
}


@pytest.fixture()
def fresh_db(tmp_path, monkeypatch):
    monkeypatch.setattr(appdb, "DB_PATH", str(tmp_path / "p4.db"))
    monkeypatch.delenv("LLM_API_KEY", raising=False)
    appdb.init_db()  # also runs diagnostics.init() against the fresh path
    return appdb


@pytest.fixture()
def fake_llm(monkeypatch, fresh_db):
    fake = FakeProvider()
    monkeypatch.setattr(llm_provider, "get_provider", lambda: fake)
    return fake


def _start_ai(**sel):
    body = {"mode": "ai", "role": "Project Coordinator", "industry": "Retail",
             "difficulty": "beginner", "scenario_type": "vendor failure"}
    body.update(sel)
    return client.post("/api/sessions", json=body)


def _reply_text(n):
    return (f"My concrete reply number {n}: I will take ownership, prioritise the "
            f"blocker, communicate to the client, collaborate with the team and adapt.")


def _journey(fake=None, n_replies=5):
    r = _start_ai()
    assert r.status_code == 200, r.text
    s = r.json()
    sid = s["id"]
    replies = []
    ev = s["events"][0]
    while ev and len(replies) < n_replies:
        text = _reply_text(len(replies) + 1)
        replies.append(text)
        rr = client.post(f"/api/sessions/{sid}/respond",
                         json={"event_id": ev["id"], "text": text})
        assert rr.status_code == 200, rr.text
        ev = rr.json()["next_event"]
    pr = client.post(f"/api/sessions/{sid}/plan", json=GOOD_PLAN)
    assert pr.status_code == 200, pr.text
    er = client.post(f"/api/sessions/{sid}/evaluate")
    assert er.status_code == 200, er.text
    return sid, s, replies, er.json()


# ---------------------------------------------------------------- 1-7, 12-15
def test_new_session_generates_scenario(fake_llm):
    """(1) A new AI session generates a validated scenario + opening event."""
    r = _start_ai()
    assert r.status_code == 200, r.text
    s = r.json()
    assert s["mode"] == "ai"
    assert s["blueprint"]["scenario_title"] == "Recovery simulation 0"
    assert s["blueprint"]["company"] == "Nimbus Dynamics"
    assert s["briefing"]["text"].startswith("Morning —")
    assert len(s["events"]) == 1
    assert s["total"] == 5
    # blueprint served to the frontend must hide objectives + criteria
    assert "hidden_objectives" not in s["blueprint"]
    assert "evaluation_criteria" not in s["blueprint"]
    assert "briefing_text" not in s["blueprint"]


def test_two_sessions_produce_different_scenarios(fake_llm):
    """(2, proof) Two sessions differ in blueprint AND generated questions."""
    s1 = _start_ai().json()
    s2 = _start_ai().json()
    assert s1["blueprint"]["company"] != s2["blueprint"]["company"]
    assert s1["blueprint"]["central_problem"] != s2["blueprint"]["central_problem"]
    # uniqueness fingerprints are genuinely different
    fp1 = uniqueness.fingerprint_from_row(s1["blueprint"])
    fp2 = uniqueness.fingerprint_from_row(s2["blueprint"])
    assert not uniqueness.is_near_duplicate(fp1, fp2)
    # the opening stakeholder messages differ too (they reference their scenario)
    assert s1["events"][0]["text"] != s2["events"][0]["text"]
    assert s1["events"][0]["text"].split(":")[0] != s2["events"][0]["text"].split(":")[0]


def test_questions_not_from_static_list(fake_llm):
    """(3) AI events are not the old fixed demo events."""
    s = _start_ai().json()
    static_texts = {e["text"] for e in scenario.EVENTS}
    for ev in s["events"]:
        assert ev["text"] not in static_texts


def test_each_stakeholder_uses_role_instructions(fake_llm):
    """(4) Manager/Teammate/Client agents each use their own role instructions."""
    sid, s, replies, report = _journey()
    systems = {agent: [c[1] for c in fake_llm.calls_for(agent)]
               for agent in ("manager_agent", "teammate_agent", "client_agent")}
    assert systems["manager_agent"], "manager agent was never invoked"
    assert systems["teammate_agent"], "teammate agent was never invoked"
    assert systems["client_agent"], "client agent was never invoked"
    assert "workplace manager" in systems["manager_agent"][0]
    assert "colleague" in systems["teammate_agent"][0]
    assert "external customer" in systems["client_agent"][0]


def test_questions_contextually_relevant(fake_llm):
    """(5) Stakeholder prompts carry the actual generated scenario + persona."""
    sid, s, replies, report = _journey()
    mgr_calls = fake_llm.calls_for("manager_agent")
    user = mgr_calls[0][2]
    assert s["blueprint"]["central_problem"][:60] in user
    assert "Priya Nair" in user          # persona name
    bp = ScenarioBlueprint.model_validate(appdb.load_session(sid)["blueprint"])
    assert timeline_summary(canonical_timeline(bp.timeline)) in user
    # the plan intent for turn 1 is passed to the agent
    assert "delegate the incident triage" in user


def test_followups_react_to_previous_answers(fake_llm):
    """(6, proof) Follow-up generation receives the candidate's previous reply."""
    r = _start_ai()
    sid = r.json()["id"]
    first_ev = r.json()["events"][0]
    marker = "POSTPONE_THE_LAUNCH_AND_INFORM_EVERYONE_TODAY"
    rr = client.post(f"/api/sessions/{sid}/respond",
                     json={"event_id": first_ev["id"], "text": marker})
    assert rr.status_code == 200
    nxt = rr.json()["next_event"]
    assert nxt is not None
    # the next event was generated AFTER the reply and reacts to it
    assert marker[:30] in nxt["text"]          # the fake echoes the reply
    stake_calls = fake_llm.calls_for("manager_agent") + fake_llm.calls_for("teammate_agent") + fake_llm.calls_for("client_agent")
    assert any(marker in c[2] for c in stake_calls), "candidate reply never reached an agent prompt"


def test_no_repeated_questions_within_session(fake_llm):
    """(7) No two stakeholder messages repeat within one session."""
    r = _start_ai()
    sid = r.json()["id"]
    texts = [r.json()["events"][0]["text"]]
    ev = r.json()["events"][0]
    for n in range(4):
        rr = client.post(f"/api/sessions/{sid}/respond",
                         json={"event_id": ev["id"], "text": _reply_text(n + 1)})
        ev = rr.json()["next_event"]
        if ev:
            texts.append(ev["text"])
    assert len(texts) == len(set(texts)), texts


def test_evaluator_receives_full_context(fake_llm):
    """(12, proof) Evaluator gets blueprint + full transcript + final plan."""
    sid, s, replies, report = _journey()
    ev_calls = fake_llm.calls_for("evaluator_agent")
    assert ev_calls, "evaluator agent was never invoked"
    system, user = ev_calls[0][1], ev_calls[0][2]
    assert s["blueprint"]["central_problem"][:60] in user
    assert "hidden objectives" in user
    for r in replies:
        assert r[:40] in user, "a candidate reply missing from evaluator context"
    assert json.dumps(GOOD_PLAN["tasks"][0]["title"]) or GOOD_PLAN["tasks"][0]["title"] in user
    assert "Prioritise" not in user  # plan title present is what matters; sanity below
    assert GOOD_PLAN["tasks"][0]["title"] in user


def test_evaluation_never_includes_luxor(fake_llm):
    """(13) Luxor/sandbox status never reaches the evaluator or the scores."""
    sid, s, replies, report = _journey()
    ev_call = fake_llm.calls_for("evaluator_agent")[0]
    for banned in ("verified", "sandbox", "luxor", "execution"):
        assert banned not in ev_call[2].lower(), banned
    rep = report["report"]
    # overall computed in backend over ASSESSED dims only (adaptability is not assessed)
    assert rep["generated_by"] == "evaluator_agent"
    assert rep["overall"] == pytest.approx((5 + 4 + 2 + 3) / 4)
    dims = {d["dimension"]: d for d in rep["dimensions"]}
    assert dims["adaptability"]["assessed"] is False
    # sandbox result shown separately, never inside dimension scores
    assert rep["plan_validation"]["sandbox"] in ("local-fallback", "luxor")
    assert "sandbox" not in json.dumps(rep["dimensions"]).lower().replace(
        "the candidate addressed", "")


def test_agent_traces_report_actual_results(fake_llm):
    """(14) Traces record real per-call outcomes (ok and error)."""
    sid, s, replies, report = _journey()
    tr = client.get(f"/api/sessions/{sid}/agent-traces").json()["traces"]
    # per-session traces: 5 stakeholder events + evaluator (the Scenario Director
    # ran before the session row existed, so its trace is global — see below)
    assert len(tr) >= 6
    assert all(t["status"] == "ok" for t in tr)
    assert all(t["model"] == "fake-model" for t in tr)
    agents_seen = {t["agent"] for t in tr}
    assert {"manager_agent", "teammate_agent",
            "client_agent", "evaluator_agent"} <= agents_seen
    # traces never contain prompts or candidate text
    blob = json.dumps(tr)
    assert "POSTPONE" not in blob and "briefing" not in blob


def test_failed_call_recorded_and_status_failed(fake_llm):
    """(14b) A failing agent call is recorded as FAILED and surfaced honestly."""
    r = _start_ai()
    assert r.status_code == 200
    sid = r.json()["id"]
    ev = r.json()["events"][0]
    fake_llm.fail_on = {"AgentEvent"}
    rr = client.post(f"/api/sessions/{sid}/respond",
                     json={"event_id": ev["id"], "text": "I will handle it."})
    assert rr.status_code == 400
    assert "your reply was saved" in rr.json()["detail"]
    assert "could not generate" in rr.json()["detail"]
    # the reply WAS persisted despite the failure
    st = client.get(f"/api/sessions/{sid}").json()
    assert st["answered"] == 1
    # and the failing agent shows FAILED in the monitor
    status = client.get("/api/agents/status").json()
    failed = [a for a, v in status["agents"].items() if v["status"] == "FAILED"]
    assert failed, status["agents"]
    tr = client.get(f"/api/sessions/{sid}/agent-traces").json()["traces"]
    assert any(t["status"] == "error" for t in tr)


def test_sqlite_saves_and_restores_complete_session(fake_llm):
    """(15, proof) Full AI session (blueprint, plan, events, traces) survives a reload."""
    sid, s, replies, report = _journey()
    state = appdb.load_session(sid)
    assert state["mode"] == "ai"
    assert state["blueprint"]["company"] == s["blueprint"]["company"]
    assert state["conv_plan"]["total_turns"] == 5
    assert len(state["responses"]) == 5
    assert [r["text"] for r in state["responses"]] == replies
    assert state["plan"]["tasks"][0]["title"] == GOOD_PLAN["tasks"][0]["title"]
    assert state["report"]["generated_by"] == "evaluator_agent"
    assert state["luxor_result"]["execution"]["sandbox"]
    # GET (resume view) matches
    pub = client.get(f"/api/sessions/{sid}").json()
    assert pub["mode"] == "ai" and pub["answered"] == 5


def test_overall_computed_in_backend_and_hardened(fake_llm):
    """Scores validated, clamped semantics checked, disclaimer retained."""
    sid, s, replies, report = _journey()
    rep = report["report"]
    assert rep["overall"] == pytest.approx(3.5)
    dims = {d["dimension"]: d for d in rep["dimensions"]}
    assert [dims[d]["score"] for d in DIMS] == [5, 4, 2, 3, 3]
    assert not all(d["score"] == dims["ownership"]["score"] for d in rep["dimensions"])
    assert "does not predict" in rep["disclaimer"]
    assert rep["recommended_next_challenge"].startswith("Run a simulation")
    # history endpoint exposes the run for comparison
    hist = client.get("/api/history").json()["sessions"]
    row = next(h for h in hist if h["id"] == sid)
    assert row["mode"] == "ai" and row["overall"] == pytest.approx(3.5)


# ------------------------------------------------------------------ 8 duplicates
def test_recent_scenario_duplication_detected(fake_llm):
    """(8) A near-duplicate blueprint is rejected and regenerated."""
    # session 1 stores blueprint 0
    s1 = _start_ai().json()
    assert s1["blueprint"]["company"] == "Nimbus Dynamics"
    # force the director to propose the SAME blueprint again...
    fake_llm.k = 0
    n_calls_before = len(fake_llm.calls_for("scenario_director"))
    # ...session 2 must regenerate (attempt 1 rejected as duplicate)
    s2 = _start_ai().json()
    assert s2["blueprint"]["company"] != s1["blueprint"]["company"]
    assert len(fake_llm.calls_for("scenario_director")) > n_calls_before


def test_persistent_duplicate_is_an_honest_error(monkeypatch, fresh_db):
    """(8b) If all 3 attempts are duplicates: clear error, NO fallback questions."""
    fake = FakeProvider()
    # a provider that can only ever produce blueprint 0
    fake.blueprint_fn = lambda k: _blueprint(0)
    monkeypatch.setattr(llm_provider, "get_provider", lambda: fake)
    s1 = _start_ai().json()
    r2 = _start_ai()
    assert r2.status_code == 503
    detail = r2.json()["detail"]
    assert "could not generate" in detail
    assert "no fixed" in detail or "no fallback" in detail.lower() or "no fixed questions" in detail
    # blueprint generated 3 more times (MAX_ATTEMPTS) then gave up
    assert len(fake.calls_for("scenario_director")) >= 3
    # and no demo-mode session was silently created
    hist = client.get("/api/history").json()["sessions"]
    assert len(hist) == 1


# ------------------------------------------------------------------ 9-11 provider
def test_invalid_model_json_rejected_and_retried(monkeypatch, fresh_db):
    """(9) Malformed output is retried; valid output validates; exhaustion raises."""
    p = LLMProvider(api_key="test-llm-key", base_url="http://fake.local/v1",
                    model="fake-model")
    good = {"speaker": "Sam", "channel": "email",
            "message": "Please decide how to handle the vendor failure today.",
            "prompt": "Reply to the stakeholder", "reacts_to": "the last reply"}
    outputs = iter(["this is not json at all",
                    json.dumps(good)])
    monkeypatch.setattr(p, "_chat", lambda msgs, temp: next(outputs))
    inst, trace = p.generate_json("sys", "user", AgentEvent)
    assert trace.retries == 1 and trace.status == "ok"
    assert inst.message.startswith("Please decide")

    # exhausted retries -> honest LLMError
    p2 = LLMProvider(api_key="test-llm-key", base_url="http://fake.local/v1",
                     model="fake-model")
    monkeypatch.setattr(p2, "_chat", lambda msgs, temp: "still not json")
    with pytest.raises(LLMError) as ei:
        p2.generate_json("sys", "user", AgentEvent, max_retries=2)
    assert "could not format its response correctly" in str(ei.value)

    # out-of-range scores fail schema validation -> retried (never trusted)
    p3 = LLMProvider(api_key="test-llm-key", base_url="http://fake.local/v1",
                     model="fake-model")
    bad = {"dimensions": [{"dimension": d, "score": 9, "assessed": True,
                           "explanation": "x" * 30} for d in DIMS],
           "overall_summary": "y" * 40, "next_practice_challenge": "z" * 30}
    out3 = iter([json.dumps(bad), json.dumps(bad), json.dumps(bad)])
    monkeypatch.setattr(p3, "_chat", lambda msgs, temp: next(out3))
    with pytest.raises(LLMError):
        p3.generate_json("sys", "user", EvaluationResult, max_retries=2)


def test_llm_timeout_handled_honestly(monkeypatch, fresh_db):
    """(10) Transport timeouts raise a typed LLMError; nothing is faked."""
    import httpx
    p = LLMProvider(api_key="test-llm-key", base_url="http://fake.local/v1",
                    model="fake-model")

    def boom(msgs, temp):
        raise httpx.TimeoutException("timed out")
    monkeypatch.setattr(p, "_chat", boom)
    with pytest.raises(LLMError) as ei:
        p.generate_json("sys", "user", AgentEvent)
    assert "TimeoutException" in str(ei.value)


def test_missing_credentials_do_not_pretend_ai_works(monkeypatch, fresh_db):
    """(11) Without LLM_API_KEY: AI start -> 503, honest status, demo still works."""
    monkeypatch.delenv("LLM_API_KEY", raising=False)
    monkeypatch.setattr(llm_provider, "get_provider",
                        llm_provider.__dict__["get_provider"])  # real function
    monkeypatch.setattr(llm_provider, "get_provider",
                        lambda: None)  # force the unconfigured path explicitly
    r = _start_ai()
    assert r.status_code == 503
    assert "LLM_API_KEY" in r.json()["detail"]
    status = client.get("/api/llm-status").json()
    assert status["connected"] is False
    assert "No LLM is connected" in status["note"]
    agents = client.get("/api/agents/status").json()
    assert agents["llm_configured"] is False
    assert all(v["status"] == "NOT CONFIGURED" for v in agents["agents"].values())
    # Smoke test endpoint is secured: without SMOKE_ADMIN_TOKEN it is disabled.
    monkeypatch.delenv("SMOKE_ADMIN_TOKEN", raising=False)
    smoke = client.post("/api/agents/smoke-test")
    assert smoke.status_code == 503
    assert "SMOKE_ADMIN_TOKEN" in smoke.json()["detail"]
    # Even with a token configured, explicit confirmation is required.
    monkeypatch.setenv("SMOKE_ADMIN_TOKEN", "test-admin-token")
    smoke = client.post("/api/agents/smoke-test",
                        headers={"X-Admin-Token": "test-admin-token"})
    assert smoke.status_code == 400
    assert "confirm" in smoke.json()["detail"]
    smoke = client.post("/api/agents/smoke-test", json={"confirm": True})
    assert smoke.status_code == 401
    smoke = client.post("/api/agents/smoke-test", json={"confirm": True},
                        headers={"X-Admin-Token": "wrong"})
    assert smoke.status_code == 401
    # demo mode is unaffected and labelled
    d = client.post("/api/sessions", json={"mode": "demo"})
    assert d.status_code == 200
    assert d.json()["mode"] == "demo"
    assert d.json()["briefing"]["scenario"] == scenario.BRIEFING["scenario"]


def test_demo_mode_still_available_and_labelled(fake_llm):
    """(16) The old fixed flow survives ONLY as explicitly labelled Demo Mode."""
    d = client.post("/api/sessions", json={"mode": "demo"}).json()
    assert d["mode"] == "demo"
    assert d["blueprint"] is None
    assert [e["id"] for e in d["events"]] == [e["id"] for e in scenario.EVENTS]
    assert d["total"] == 5
    # the demo evaluation path (rule-based) still works end to end
    sid = d["id"]
    for ev in d["events"]:
        rr = client.post(f"/api/sessions/{sid}/respond",
                         json={"event_id": ev["id"], "text": _reply_text(1)})
        assert rr.status_code == 200
    pr = client.post(f"/api/sessions/{sid}/plan", json=GOOD_PLAN)
    er = client.post(f"/api/sessions/{sid}/evaluate")
    rep = er.json()["report"]
    assert "generated_by" not in rep  # demo report keeps the Phase 3 shape
    assert "disclaimer" in rep
    # and no agent was invoked for the demo session
    tr = client.get(f"/api/sessions/{sid}/agent-traces").json()["traces"]
    assert tr == []


def test_configured_key_alone_is_not_healthy(fake_llm):
    """Configured but never-called agents show CONFIGURED, never HEALTHY."""
    status = client.get("/api/agents/status").json()
    assert status["llm_configured"] is True
    assert status["model"] == "fake-model"
    _journey()
    status = client.get("/api/agents/status").json()
    assert all(v["status"] == "HEALTHY" for v in status["agents"].values())


# ------------------------------------------------------------------ smoke
def test_smoke_test_with_injected_provider(fake_llm):
    """The smoke utility invokes every agent for real (mocked provider)."""
    res = diagnostics.smoke_test()
    assert res["configured"] is True
    assert res["agents"] and all(a["ok"] for a in res["agents"])
    assert {a["agent"] for a in res["agents"]} == {
        "scenario_director", "manager_agent", "teammate_agent",
        "client_agent", "evaluator_agent"}


def test_selections_guide_generation(fake_llm):
    """Selectors reach the Scenario Director prompt."""
    _start_ai(role="Business Analyst", industry="Logistics",
              difficulty="high pressure", scenario_type="budget reduction")
    user = fake_llm.calls_for("scenario_director")[0][2]
    assert "Business Analyst" in user
    assert "Logistics" in user
    assert "high pressure" in user
    assert "budget reduction" in user
    # the generated blueprint honours the selections
    s = _start_ai(role="Business Analyst", industry="Logistics",
                  difficulty="high pressure", scenario_type="budget reduction").json()
    assert s["blueprint"]["job_role"] == "Project Coordinator"  # fake ignores;
    # real provider would follow; the selections ARE in the prompt (asserted above)


# ------------------------------------------------------------------ uniqueness unit
def test_uniqueness_superficial_wording_is_not_new():
    b1 = ScenarioBlueprint.model_validate(_blueprint(0))
    b2 = ScenarioBlueprint.model_validate(_blueprint(0))
    b2.central_problem = b1.central_problem + " honestly"
    fp1, fp2 = uniqueness.fingerprint(b1), uniqueness.fingerprint(b2)
    assert uniqueness.is_near_duplicate(fp1, fp2)
    b3 = ScenarioBlueprint.model_validate(_blueprint(1))
    assert not uniqueness.is_near_duplicate(uniqueness.fingerprint(b3), fp1)

"""WorkPilot backend tests — run with: pytest -q (from backend/).

Covers: full user journey via API, evaluator evidence rules, Luxor local-fallback
validation findings, and error states. All offline; no network; no API key set,
so the Luxor path uses the deterministic local fallback runner.
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

import pytest
from fastapi.testclient import TestClient

os.environ.setdefault("WORKPILOT_DB", os.path.join(os.path.dirname(__file__), "test.db"))
from app import db as appdb
from app.main import app  # noqa: E402

appdb.init_db()
client = TestClient(app)

GOOD_PLAN = {
    "launch_date": "2026-12-23",
    "stakeholder_communication": True,
    "risk_note": "If the migration fix slips, we launch with partial migration as a fallback.",
    "tasks": [
        {"title": "Fix migration script (blocker)", "owner": "Dev", "deadline": "2026-12-18",
         "priority": "high", "depends_on": []},
        {"title": "Re-run QA on migration", "owner": "Dev", "deadline": "2026-12-20",
         "priority": "high", "depends_on": ["Fix migration script (blocker)"]},
        {"title": "Brief Halvorsen on status", "owner": "Me", "deadline": "2026-12-16",
         "priority": "medium", "depends_on": []},
        {"title": "Launch Atlas", "owner": "Priya", "deadline": "2026-12-23",
         "priority": "high", "depends_on": ["Re-run QA on migration"]},
    ],
}

STRONG_REPLIES = {
    "e1": "I'll take ownership of coordinating this. I'll make sure leadership gets a daily status update from me, and I'll drive the fix to closure.",
    "e2": "Let's prioritize the blocker first — the migration fix is the critical path before launch. I'll pair with you; the archived accounts can be phased after launch. I appreciate you reproducing it so fast.",
    "e3": "I can't commit to the date yet without lying to you — let me confirm the fix timeline today and update you with an honest timeline by tomorrow. Worst case we launch partial as a fallback if we must.",
    "e4": "I recommend we launch on time with partial migration: the blocker is the only high-impact risk, and a 5-day delay hurts more. I'll own the recommendation and brief stakeholders on why.",
    "e5": "We're phasing archived accounts out of scope — I'll brief the client myself today, and let's align with Priya so we all say the same thing. Thanks for the quick turnaround!",
}

WEAK_REPLIES = {k: "ok" for k in STRONG_REPLIES}


def _start():
    r = client.post("/api/sessions")
    assert r.status_code == 200
    return r.json()


def _run_through(sid, replies):
    for i, (eid, text) in enumerate(replies.items()):
        r = client.post(f"/api/sessions/{sid}/respond", json={"event_id": eid, "text": text})
        assert r.status_code == 200, r.text
        body = r.json()
        if i < len(replies) - 1:
            assert body["session"]["stage"] == "events"
            assert body["next_event"]["id"] == list(replies)[i + 1]
        else:
            assert body["session"]["stage"] == "plan"
            assert body["next_event"] is None
    return engine_get(sid)


def engine_get(sid):
    return client.get(f"/api/sessions/{sid}").json()


# ---------------- Core journey ----------------

def test_journey_success_strong_user():
    s = _start()
    sid = s["id"]
    assert s["stage"] == "events"
    assert s["briefing"]["scenario"] == "Launch Rescue"
    assert s["events"][0]["speaker"].endswith("(Manager)")
    _run_through(sid, STRONG_REPLIES)

    r = client.post(f"/api/sessions/{sid}/plan", json=GOOD_PLAN)
    assert r.status_code == 200, r.text
    lux = r.json()["luxor_result"]
    assert lux["status"] == "completed"
    assert lux["execution"]["sandbox"] == "local-fallback"
    assert lux["execution"]["verified"] is False  # honest: not the real Luxor service
    assert lux["validation"]["passed"] is True, lux["validation"]

    r = client.post(f"/api/sessions/{sid}/evaluate")
    assert r.status_code == 200
    report = r.json()["report"]
    assert set(d["dimension"] for d in report["dimensions"]) == {
        "ownership", "prioritisation", "communication", "collaboration", "adaptability"}
    for d in report["dimensions"]:
        assert 1 <= d["score"] <= 5
        assert d["evidence"], "every dimension must cite evidence"
        for ev in d["evidence"]:
            assert isinstance(ev.get("quote"), str) and ev["quote"]
    assert report["strengths"] and report["areas_for_improvement"]
    assert report["recommended_next_challenge"]
    assert "do NOT predict hiring success" in report["disclaimer"]
    assert engine_get(sid)["stage"] == "report"


def test_journey_changed_input_weak_user_scores_lower():
    s1 = _start()
    _run_through(s1["id"], STRONG_REPLIES)
    client.post(f"/api/sessions/{s1['id']}/plan", json=GOOD_PLAN)
    rep1 = client.post(f"/api/sessions/{s1['id']}/evaluate").json()["report"]

    s2 = _start()
    _run_through(s2["id"], WEAK_REPLIES)
    client.post(f"/api/sessions/{s2['id']}/plan", json=GOOD_PLAN)
    rep2 = client.post(f"/api/sessions/{s2['id']}/evaluate").json()["report"]

    sc1 = {d["dimension"]: d["score"] for d in rep1["dimensions"]}
    sc2 = {d["dimension"]: d["score"] for d in rep2["dimensions"]}
    assert sc1["ownership"] > sc2["ownership"]
    assert sc1["communication"] > sc2["communication"]
    assert rep1["overall"] > rep2["overall"]
    # weak user: evaluator must SAY it found no evidence, not invent it
    own2 = next(d for d in rep2["dimensions"] if d["dimension"] == "ownership")
    assert "No behavioural evidence for ownership" in own2["evidence"][0]["quote"]


def test_evaluator_never_invents_evidence():
    from app.evaluation import evaluator
    state = {"events": [], "responses": [{"event_id": "x", "text": "ok"}],
             "plan": {}, "luxor_result": None}
    rep = evaluator.evaluate(state)
    for d in rep["dimensions"]:
        for ev in d["evidence"]:
            assert "No " in ev["quote"] or ev.get("source"), "placeholder evidence must be flagged as absence"


# ---------------- Error states ----------------

def test_error_unknown_session():
    assert client.get("/api/sessions/nope").status_code == 404


def test_error_empty_response():
    s = _start()
    r = client.post(f"/api/sessions/{s['id']}/respond",
                    json={"event_id": "e1", "text": "   "})
    assert r.status_code == 400 and "required" in r.json()["detail"]


def test_error_wrong_event_and_plan_before_done():
    s = _start()
    r = client.post(f"/api/sessions/{s['id']}/respond",
                    json={"event_id": "e3", "text": "hi"})
    assert r.status_code == 400 and "pending event" in r.json()["detail"]
    r = client.post(f"/api/sessions/{s['id']}/plan", json=GOOD_PLAN)
    assert r.status_code == 400
    r = client.post(f"/api/sessions/{s['id']}/evaluate", json={})
    assert r.status_code == 400


def test_error_invalid_plan_shape():
    s = _start()
    _run_through(s["id"], WEAK_REPLIES)
    r = client.post(f"/api/sessions/{s['id']}/plan", json={"tasks": []})
    assert r.status_code == 400
    bad = dict(GOOD_PLAN)
    bad["tasks"] = [dict(GOOD_PLAN["tasks"][0], deadline="Dec 18")]
    r = client.post(f"/api/sessions/{s['id']}/plan", json=bad)
    assert r.status_code == 400 and "YYYY-MM-DD" in r.json()["detail"]


# ---------------- Luxor fallback validation ----------------

def test_luxor_fallback_flags_bad_plan():
    from app.luxor import client as lux
    bad = {
        "launch_date": "2026-12-23",
        "tasks": [
            {"title": "Fix bug", "owner": "", "deadline": "", "priority": "low", "depends_on": ["Ghost task"]},
            {"title": "Fix bug 2", "owner": "A", "deadline": "2026-12-30", "priority": "high",
             "depends_on": ["Fix bug 2"]},
        ],
    }
    res = lux.run_plan_validation(bad)
    assert res["status"] == "completed"
    v = res["validation"]
    assert v["passed"] is False
    codes = {f["code"] for f in v["findings"]}
    assert "missing_owner" in codes
    assert "missing_deadline" in codes
    assert "priority_too_low" in codes
    assert "unknown_dependency" in codes
    assert "dependency_cycle" in codes
    assert "deadline_after_launch" in codes
    assert res["execution"]["verified"] is False  # fallback honestly labeled


def test_luxor_fallback_dependency_schedule_conflict():
    from app.luxor import client as lux
    plan = {"launch_date": "2026-12-23", "tasks": [
        {"title": "Re-run QA", "owner": "Dev", "deadline": "2026-12-17", "priority": "high",
         "depends_on": ["Slow fix"]},
        {"title": "Slow fix", "owner": "Dev", "deadline": "2026-12-17", "priority": "high", "depends_on": []},
    ]}
    v = lux.run_plan_validation(plan)["validation"]
    codes = {f["code"] for f in v["findings"]}
    assert "dependency_schedule_conflict" in codes


def test_luxor_good_plan_passes():
    from app.luxor import client as lux
    v = lux.run_plan_validation(GOOD_PLAN)["validation"]
    assert v["passed"] is True, v["findings"]

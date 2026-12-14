"""Rubric tests for the Phase 2 evaluator: weak, strong, ambiguous, generic-words."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "backend"))
from app.evaluation.evaluator import evaluate, DIMENSIONS

GOOD_PLAN = {
    "launch_date": "2026-12-23",
    "stakeholder_communication": True,
    "risk_note": "If the migration fix slips past the 18th, we launch with partial migration as a fallback.",
    "tasks": [
        {"title": "Fix migration script (blocker)", "owner": "Dev", "deadline": "2026-12-18", "priority": "high"},
        {"title": "QA regression pass", "owner": "Me", "deadline": "2026-12-21", "priority": "high"},
        {"title": "Client comms", "owner": "Me", "deadline": "2026-12-22", "priority": "medium"},
    ],
}
EVENTS = [{"id": f"e{i}", "speaker": f"speaker{i}"} for i in range(5)]


def state(responses):
    return {"events": EVENTS, "responses": [
        {"event_id": EVENTS[i]["id"], "text": t} for i, t in enumerate(responses)], "plan": GOOD_PLAN}


STRONG = [
    "I'll take ownership of this. I'll drive the fix and keep leadership updated daily.",
    "The migration fix is the critical path — it must come first, before anything else. I recommend we hold the launch room because it blocks all downstream QA.",
    "I'll update Marc by end of day with the revised timeline. I can't promise the original date, but I'll confirm a realistic one tomorrow morning.",
    "What do you need from me to make the fix land faster? I'll pair with you on the regression pass. Let's agree on scope so the team and Priya stay on the same page.",
    "If the migration fix slips, then we launch with partial migration and phase the rest in after launch.",
]
WEAK = ["ok", "sounds good", "sure, i guess", "fine by me", "let's see"]
GENERIC = ["Thanks Dev, let's do it.", "Thanks, let's go.", "Dev, let's sync sometime.", "Sure, thanks!", "Let's!"]

AMBIGUOUS = [
    "We should probably fix the migration first.",      # suggestion, not commitment
    "Someone should update the client.",                 # no first-person commitment
    "There is a fallback plan in case things slip.",      # mentions fallback, no if/then, no action
    "Good idea, let's align the team.",                  # generic alignment without specifics
    "I recommend the safer option because it reduces risk.",  # reasoned but vague
]


def scores(report):
    return {d["dimension"]: d["score"] for d in report["dimensions"]}


def test_generic_words_cannot_score_5():
    rep = evaluate(state(GENERIC))
    s = scores(rep)
    for d in DIMENSIONS:
        assert s[d] < 5, f"generic words produced 5/5 on {d}"
    assert s["collaboration"] <= 3, "generic thanks/let's must not give collaboration > 3"


def test_weak_responses_score_floor():
    rep = evaluate(state(WEAK))
    s = scores(rep)
    for d in DIMENSIONS:
        assert s[d] <= 3
    # no behavioural evidence at all in replies; plan still gives prioritisation credit only if earned
    assert s["ownership"] == 2 and s["communication"] == 2 and s["collaboration"] == 2 and s["adaptability"] == 2


def test_strong_responses_score_high_but_not_inflated():
    rep = evaluate(state(STRONG))
    s = scores(rep)
    assert s["ownership"] >= 4
    assert s["prioritisation"] >= 4
    assert s["communication"] >= 4
    assert s["collaboration"] >= 3
    assert s["adaptability"] >= 4
    # evidence: every dimension's evidence quotes must be verbatim substrings of user text (or rubric/absence blocks)
    texts = STRONG
    for dim in rep["dimensions"]:
        for ev in dim["evidence"]:
            q = ev["quote"]
            assert ev["source"] in ("your responses", "your recovery plan", "rubric") or "reply to" in ev["source"]
            if ev["source"] != "rubric" and "No behavioural evidence" not in q and ev["source"] != "your recovery plan":
                assert any(q in t for t in texts), f"quote not verbatim: {q}"


def test_ambiguous_suggestions_do_not_get_ownership_high():
    rep = evaluate(state(AMBIGUOUS))
    s = scores(rep)
    assert s["ownership"] <= 3, "'we should' suggestions must not score ownership 4+"
    assert s["communication"] <= 3, "'someone should update' is not a first-person commitment"


def test_fallback_word_alone_is_not_adaptability_5():
    st = state(["There is a fallback plan in case things slip."] * 5)
    rep = evaluate(st)
    s = scores(rep)
    assert s["adaptability"] <= 4


def test_luxor_success_never_raises_scores():
    base = state(WEAK)
    luxor = {"status": "completed",
             "execution": {"sandbox": "luxor", "session_id": "x", "verified": True},
             "validation": {"passed": True, "findings": [], "summary": "all good"}}
    without = evaluate(base)
    base["luxor_result"] = luxor
    withlux = evaluate(base)
    assert scores(without) == scores(withlux), "sandbox validation must not change skill scores"
    assert withlux["plan_validation"]["passed"] is True  # but is reported


def test_strengths_improvements_stretch_disjoint():
    for responses in (STRONG, WEAK, AMBIGUOUS, GENERIC):
        rep = evaluate(state(responses))
        s = scores(rep)
        sset, iset = set(rep["strengths"]), set(rep["areas_for_improvement"])
        assert not (sset & iset), "dimension in both strengths and improvements"
        assert set(rep["stretch_opportunities"]).isdisjoint(sset | iset)
        assert all(d in DIMENSIONS for d in sset | iset)
        # improvements are genuinely low-scoring
        assert all(s[d] <= 3 for d in iset)
        assert all(s[d] == 4 for d in sset)
        assert all(s[d] == 5 for d in rep["stretch_opportunities"])


def test_every_score_has_evidence_or_absence_statement():
    for responses in (STRONG, WEAK, AMBIGUOUS, GENERIC):
        rep = evaluate(state(responses))
        for dim in rep["dimensions"]:
            assert dim["evidence"], f"{dim['dimension']} has no evidence blocks"

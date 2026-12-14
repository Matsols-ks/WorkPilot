"""Phase 3 regression tests: evidence integrity in the report assembly.

Covers the approved fix: unmet rubric criteria must NEVER appear in the
evidence array; evidence is only verbatim user/plan quotes; missing criteria
are guidance in `notes` ("Not yet demonstrated"); absence of evidence is
explained as insufficient evidence, never as proven weakness; strengths and
improvements stay disjoint; overall matches dimension scores.
"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "backend"))
from app.evaluation.evaluator import evaluate, DIMENSIONS, DISCLAIMER

from test_rubric import state, STRONG, WEAK, GOOD_PLAN, EVENTS


def _dims(rep):
    return {d["dimension"]: d for d in rep["dimensions"]}


def _all_evidence_text(rep):
    return "\n".join(e["quote"] for d in rep["dimensions"] for e in d["evidence"])


def test_empty_responses_all_floor_and_honest():
    # a plan that does NOT sequence the fix first: no plan-based points either
    weak_plan = dict(GOOD_PLAN, tasks=[
        {"title": "Fix migration script (blocker)", "owner": "Dev",
         "deadline": "2026-12-22", "priority": "low"}], risk_note="")
    rep = evaluate({"events": EVENTS, "responses": [], "plan": weak_plan})
    dims = _dims(rep)
    for d in DIMENSIONS:
        assert dims[d]["score"] == 2, f"{d} should stay on the band-2 floor"
        assert d not in rep["strengths"], f"{d} must not be a strength with no evidence"
    text = _all_evidence_text(rep)
    assert "No behavioural evidence for" in text          # explicit absence statement
    assert "absence of evidence, not proven weakness" in text  # not claimed as weakness
    assert rep["strengths"] == []


def test_detailed_strong_responses_score_high():
    rep = evaluate(state(STRONG))
    dims = _dims(rep)
    assert dims["ownership"]["score"] >= 4
    assert dims["prioritisation"]["score"] >= 4
    assert dims["communication"]["score"] >= 4
    assert dims["collaboration"]["score"] >= 4
    assert dims["adaptability"]["score"] >= 4
    # genuine verbatim quotes present
    assert "I'll take ownership of this." in _all_evidence_text(rep)


def test_rubric_text_never_appears_as_evidence():
    for responses in ([], WEAK, STRONG):
        rep = evaluate(state(responses))
        text = _all_evidence_text(rep)
        assert "Rubric criteria not yet shown" not in text
        assert "Not yet demonstrated" not in text          # guidance lives in notes
        for d in rep["dimensions"]:
            for e in d["evidence"]:
                assert e["source"] != "rubric"
            if d["notes"]:
                assert d["notes"].startswith("Not yet demonstrated:")
                assert d["notes"] not in text


def test_prioritisation_evidence_from_plan_is_genuine():
    rep = evaluate(state(WEAK))  # weak replies: prioritisation evidence can only come from the plan
    d = _dims(rep)["prioritisation"]
    plan_quotes = [e for e in d["evidence"] if e["source"] == "your recovery plan"]
    assert plan_quotes, "expected genuine plan-sourced evidence"
    assert any("'Fix migration script (blocker)'" in e["quote"] for e in plan_quotes)
    assert all(e["quote"] != "Rubric criteria not yet shown" for e in d["evidence"])


def test_missing_evidence_not_described_as_weakness():
    rep = evaluate({"events": EVENTS, "responses": [], "plan": None})
    text = _all_evidence_text(rep)
    for d in DIMENSIONS:
        assert "No behavioural evidence for %s" % d in text
    # wording must explain insufficiency, not assert weakness
    assert "absence of evidence, not proven weakness" in text
    assert "you are weak" not in text.lower()
    assert "proven weakness" in text and "not proven weakness" in text


def test_strengths_improvements_disjoint_and_overall_consistent():
    for responses in ([], WEAK, STRONG):
        rep = evaluate(state(responses))
        assert not (set(rep["strengths"]) & set(rep["areas_for_improvement"]))
        assert not (set(rep["stretch_opportunities"]) & set(rep["areas_for_improvement"]))
        scores = {d["dimension"]: d["score"] for d in rep["dimensions"]}
        assert rep["overall"] == round(sum(scores.values()) / len(DIMENSIONS), 1)
        assert all(1 <= s <= 5 for s in scores.values())   # stars can match numerics

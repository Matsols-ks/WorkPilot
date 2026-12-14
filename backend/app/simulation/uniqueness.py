"""Scenario uniqueness: fingerprints + similarity checks against recent history.

A superficial wording change must NOT count as a genuinely new scenario, so we
compare on normalised structural content: central problem tokens, company+
industry combination, stakeholder conflict tokens, planned conversation
intents, final-assignment tokens — and (at question time) the actual generated
question texts — not exact wording.
"""
import re

_WORD = re.compile(r"[a-z0-9]+")
_STOP = {
    "the", "a", "an", "and", "or", "to", "of", "in", "on", "for", "with", "at",
    "by", "is", "are", "was", "be", "been", "will", "would", "should", "must",
    "can", "could", "we", "you", "they", "it", "this", "that", "as", "from",
    "their", "our", "your", "has", "have", "had", "not", "but", "if", "so",
}


def _tokens(text: str) -> set:
    return set(_WORD.findall((text or "").lower()))


def _content_tokens(text: str) -> set:
    return {t for t in _tokens(text) if t not in _STOP}


def _g(obj, key, default=""):
    """Read a field from a Pydantic model or a plain dict (SQLite round-trip)."""
    if obj is None:
        return default
    if isinstance(obj, dict):
        return obj.get(key, default)
    return getattr(obj, key, default)


def fingerprint(blueprint, conv_plan=None) -> dict:
    """Structural fingerprint of a blueprint (+ its conversation plan)."""
    turns = _g(conv_plan, "turns", []) or []
    fp = {
        "problem": _tokens(_g(blueprint, "central_problem")),
        "conflict": _tokens(_g(blueprint, "stakeholder_conflict")),
        "company_industry": (str(_g(blueprint, "company")).strip().lower(),
                            str(_g(blueprint, "industry")).strip().lower()),
        "deliverable": _tokens(_g(blueprint, "final_deliverable")),
        "intents": _content_tokens(" ".join(
            _g(t, "intent") for t in turns)),
        "problem_key": " ".join(sorted(_tokens(_g(blueprint, "central_problem"))))[:400],
    }
    return fp


def _jaccard(a: set, b: set) -> float:
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)


def is_near_duplicate(new_fp: dict, prev_fp: dict,
                      problem_threshold: float = 0.55,
                      conflict_threshold: float = 0.6,
                      intent_threshold: float = 0.62) -> bool:
    """True when a new scenario is too close to a recent one."""
    if _jaccard(new_fp["problem"], prev_fp["problem"]) >= problem_threshold:
        return True
    if new_fp["company_industry"] == prev_fp["company_industry"] and \
            _jaccard(new_fp["conflict"], prev_fp["conflict"]) >= conflict_threshold:
        return True
    # Same company+industry AND similar final assignment is also a duplicate.
    if new_fp["company_industry"] == prev_fp["company_industry"] and \
            _jaccard(new_fp["deliverable"], prev_fp["deliverable"]) >= 0.7:
        return True
    # Same planned conversation intents = same sequence of challenges, even if
    # the blueprint's wording is completely different.
    if _jaccard(new_fp.get("intents") or set(),
                prev_fp.get("intents") or set()) >= intent_threshold:
        return True
    return False


def fingerprint_from_row(row: dict) -> dict:
    """Fingerprint a blueprint (+ plan) stored as plain dicts (SQLite history)."""
    plan = row.get("conv_plan") or {}
    turns = plan.get("turns") if isinstance(plan, dict) else None
    return {
        "problem": _tokens(row.get("central_problem", "")),
        "conflict": _tokens(row.get("stakeholder_conflict", "")),
        "company_industry": ((row.get("company") or "").strip().lower(),
                              (row.get("industry") or "").strip().lower()),
        "deliverable": _tokens(row.get("final_deliverable", "")),
        "intents": _content_tokens(" ".join(
            t.get("intent", "") for t in (turns or []) if isinstance(t, dict))),
    }


def duplicates_among(new_fp: dict, previous_fps: list) -> bool:
    return any(is_near_duplicate(new_fp, prev) for prev in previous_fps)


# ------------------------------------------------------------- question checks
def normalise_question(q: str) -> str:
    return " ".join(_WORD.findall((q or "").lower()))


def is_duplicate_question(new_q: str, previous_qs: list,
                          near_threshold: float = 0.75) -> bool:
    """Exact or near-duplicate question detection (word-order insensitive)."""
    n = normalise_question(new_q)
    if not n:
        return False
    n_set = set(n.split())
    for q in previous_qs:
        p = normalise_question(q)
        if not p:
            continue
        if p == n:
            return True
        p_set = set(p.split())
        if _jaccard(n_set, p_set) >= near_threshold:
            return True
    return False

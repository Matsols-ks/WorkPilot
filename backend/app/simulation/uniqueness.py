"""Scenario uniqueness: fingerprints + similarity checks against recent history.

A superficial wording change must NOT count as a genuinely new scenario, so we
compare on normalised structural content: central problem tokens, company+
industry combination, stakeholder conflict tokens, question texts, and the
final assignment — not exact wording.
"""
import re

_WORD = re.compile(r"[a-z0-9]+")


def _tokens(text: str) -> set:
    return set(_WORD.findall((text or "").lower()))


def fingerprint(blueprint) -> dict:
    """Structural fingerprint of a blueprint (used for duplication checks)."""
    return {
        "problem": _tokens(blueprint.central_problem),
        "conflict": _tokens(blueprint.stakeholder_conflict),
        "company_industry": (blueprint.company.strip().lower(),
                             blueprint.industry.strip().lower()),
        "deliverable": _tokens(blueprint.final_deliverable),
        "problem_key": " ".join(sorted(_tokens(blueprint.central_problem)))[:400],
    }


def _jaccard(a: set, b: set) -> float:
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)


def is_near_duplicate(new_fp: dict, prev_fp: dict,
                      problem_threshold: float = 0.55,
                      conflict_threshold: float = 0.6) -> bool:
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
    return False


def fingerprint_from_row(row: dict) -> dict:
    """Fingerprint a blueprint stored as a plain dict (from SQLite history)."""
    return {
        "problem": _tokens(row.get("central_problem", "")),
        "conflict": _tokens(row.get("stakeholder_conflict", "")),
        "company_industry": ((row.get("company") or "").strip().lower(),
                              (row.get("industry") or "").strip().lower()),
        "deliverable": _tokens(row.get("final_deliverable", "")),
    }


def duplicates_among(new_fp: dict, previous_fps: list) -> bool:
    return any(is_near_duplicate(new_fp, prev) for prev in previous_fps)

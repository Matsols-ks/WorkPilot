"""One fictional clock for all agents. No calculation uses the server clock."""
from datetime import datetime, timedelta, timezone
import re
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError


# Generated prose must not introduce a second clock. Deadlines are rendered from
# the structured timeline instead. Include common written durations as well as
# ISO dates and clock times; this also catches constraints such as 'in 8 hours'.
_TIME_CLAIM = re.compile(
    r"\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}:\d{2}(?:\s*[ap]\.?m\.?)?\b|"
    r"\b\d{1,2}\s*[ap]\.?m\.?\b|\b(?:today|tomorrow|yesterday|tonight)\b|"
    r"\b(?:this|next|last)\s+(?:morning|afternoon|evening|week|month|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|"
    r"\b(?:end of (?:the )?(?:day|week|month)|eod|cob|close of business)\b|"
    r"\b(?:in|within|after|before)\s+(?:a|an|few|several|a few)\s+(?:minutes?|hours?|days?|weeks?|months?)\b|"
    r"\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b|"
    r"\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|sixty)"
    r"\s*(?:minutes?|hours?|days?|weeks?|mins?|hrs?|[hd])\b|\bwithin\s+the\s+hour\b|"
    r"\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|"
    r"\b(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+\d{1,2}\b",
    re.IGNORECASE,
)


def has_time_claim(text: str) -> bool:
    return bool(_TIME_CLAIM.search(text or ""))


class CheckedStream:
    """Release complete safe sentences only; validate the final event separately."""
    def __init__(self, emit):
        self.emit = emit
        self.pending = ""
        self.blocked = False

    def feed(self, chunk):
        self.pending += chunk
        while not self.blocked:
            boundary = re.search(r"[.!?]\s+", self.pending)
            if not boundary:
                break
            sentence, self.pending = self.pending[:boundary.end()], self.pending[boundary.end():]
            if has_time_claim(sentence):
                self.blocked = True
            else:
                self.emit(sentence)

    def finish(self):
        if self.pending and not self.blocked and not has_time_claim(self.pending):
            self.emit(self.pending)
        self.pending = ""


def canonical_timeline(spec) -> dict:
    if spec is None:
        raise ValueError("a structured scenario timeline is required")
    try:
        zone = ZoneInfo(spec.timezone)
        created = datetime.fromisoformat(spec.created_at.replace("Z", "+00:00"))
    except (ValueError, ZoneInfoNotFoundError) as exc:
        raise ValueError("timeline requires a valid IANA timezone and ISO creation time") from exc
    if created.tzinfo is None or created.utcoffset() is None:
        raise ValueError("timeline creation time must include a UTC offset")
    if created.astimezone(zone).utcoffset() != created.utcoffset():
        raise ValueError("timeline creation offset disagrees with its timezone")
    if created.second or created.microsecond:
        raise ValueError("timeline creation time must have minute precision")
    if has_time_claim(spec.business_impact) or has_time_claim(spec.deadline_relationship):
        raise ValueError("timeline explanations must not contain independent time claims")
    if re.search(r"\b(?:before|after|precedes|follows|earlier|later)\b", spec.deadline_relationship, re.I):
        raise ValueError("deadline relationship must explain the rationale without asserting an ordering")
    same_claim = re.search(r"\b(?:coincide|coincides|identical|same (?:deadline|cutoff|time)|share (?:a|the) (?:deadline|cutoff))\b",
                           spec.deadline_relationship, re.I)
    if same_claim and spec.sla_minutes_remaining != spec.recovery_minutes_remaining:
        raise ValueError("deadline relationship claims a shared cutoff but the deadlines differ")
    # Add elapsed minutes in UTC so daylight saving changes do not alter durations.
    instant = created.astimezone(timezone.utc)
    def at(minutes):
        return (instant + timedelta(minutes=minutes)).astimezone(zone).isoformat(timespec="minutes")
    sla, recovery = spec.sla_minutes_remaining, spec.recovery_minutes_remaining
    relation = "same" if sla == recovery else "recovery_before_sla" if recovery < sla else "recovery_after_sla"
    return {
        "created_at": at(0), "current_time": at(0),
        "incident_started_at": at(-spec.incident_age_minutes),
        "sla_deadline": at(sla), "recovery_deadline": at(recovery),
        "sla_minutes_remaining": sla, "recovery_minutes_remaining": recovery,
        "timezone": spec.timezone, "business_impact": spec.business_impact,
        "deadline_relation": relation, "deadline_relationship": spec.deadline_relationship,
    }


def timeline_summary(t: dict) -> str:
    relation = {"same": "The recovery target and SLA breach coincide.",
                "recovery_before_sla": "The recovery target precedes the SLA breach.",
                "recovery_after_sla": "The recovery target follows the SLA breach."}[t["deadline_relation"]]
    return (f"Scenario clock ({t['timezone']}): current {t['current_time']}; "
            f"incident began {t['incident_started_at']}; SLA breach {t['sla_deadline']} "
            f"({t['sla_minutes_remaining']} minutes remaining); recovery target "
            f"{t['recovery_deadline']} ({t['recovery_minutes_remaining']} minutes remaining). "
            f"{relation} {t['deadline_relationship']} Business impact: {t['business_impact']}")


def repair_scenario(blueprint):
    """Repair mechanical clock offsets and remove redundant timing from briefing prose.

    The structured clock remains authoritative. Keep substantive constraints intact;
    unresolved claims are rejected by validate_scenario for Director regeneration.
    """
    spec = blueprint.timeline
    if spec:
        try:
            zone = ZoneInfo(spec.timezone)
            created = datetime.fromisoformat(spec.created_at.replace("Z", "+00:00"))
            if created.tzinfo is not None and created.utcoffset() is not None:
                corrected = created.astimezone(zone).replace(second=0, microsecond=0)
                spec = spec.model_copy(update={"created_at": corrected.isoformat(timespec="minutes")})
                blueprint = blueprint.model_copy(update={"timeline": spec})
        except (ValueError, ZoneInfoNotFoundError):
            pass
    # The briefing always receives the canonical timeline separately.
    sentences = re.split(r"(?<=[.!?])\s+(?=[A-Z])", blueprint.briefing_text)
    clean = " ".join(s for s in sentences if not has_time_claim(s)).strip()
    if len(clean) >= 100:
        blueprint = blueprint.model_copy(update={"briefing_text": clean})
    constraints = [s for s in blueprint.constraints if not has_time_claim(s)]
    if len(constraints) >= 2:
        blueprint = blueprint.model_copy(update={"constraints": constraints})
    return blueprint


def validate_scenario(blueprint, plan) -> dict:
    t = canonical_timeline(blueprint.timeline)
    # key_deadline is a legacy display field; it is replaced by the canonical value.
    prose = {name: getattr(blueprint, name) for name in (
        "scenario_title", "central_problem", "stakeholder_conflict", "final_deliverable", "briefing_text")}
    for name in ("constraints", "event_progression", "hidden_objectives"):
        prose.update({f"{name}[{i}]": value for i, value in enumerate(getattr(blueprint, name))})
    for name in ("manager_persona", "teammate_persona", "client_persona"):
        person = getattr(blueprint, name)
        for field in ("role", "personality", "speaking_style"):
            prose[f"{name}.{field}"] = getattr(person, field)
    prose.update({f"evaluation_criteria[{i}]": c.criterion for i, c in enumerate(blueprint.evaluation_criteria)})
    prose.update({f"plan.turns[{i}].intent": turn.intent for i, turn in enumerate(plan.turns)})
    defects = [(name, _TIME_CLAIM.search(value).group()) for name, value in prose.items()
               if _TIME_CLAIM.search(value)]
    if defects:
        details = "; ".join(f"{name}: '{claim}'" for name, claim in defects[:8])
        raise ValueError(f"independent time claims in {details}; remove these from prose and use the timeline only")
    return t

"""Pydantic schemas for all agent outputs. Every LLM response is validated
against these before it is used — invalid output is retried, never trusted."""
from typing import Literal
from pydantic import BaseModel, Field, field_validator


# ----------------------------------------------------------------- personas
class StakeholderPersona(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    role: str = Field(min_length=2, max_length=120)
    personality: str = Field(min_length=10, max_length=600)
    speaking_style: str = Field(min_length=5, max_length=400)


# ------------------------------------------------------------- blueprint
class EvaluationCriterion(BaseModel):
    dimension: Literal["ownership", "prioritisation", "communication",
                       "collaboration", "adaptability"]
    criterion: str = Field(min_length=10, max_length=400)


class TimelineSpec(BaseModel):
    """The only source of deadlines for a newly generated simulation.

    Durations are measured from the fictional creation/current time, never the
    server clock. The offset on created_at must agree with the IANA zone.
    """
    timezone: str = Field(min_length=1, max_length=80)
    created_at: str = Field(min_length=16, max_length=40)
    incident_age_minutes: int = Field(ge=0, le=525600)
    sla_minutes_remaining: int = Field(ge=1, le=525600)
    recovery_minutes_remaining: int = Field(ge=1, le=525600)
    business_impact: str = Field(min_length=15, max_length=500)
    deadline_relationship: str = Field(min_length=10, max_length=500)


class ScenarioBlueprint(BaseModel):
    """Output of the Scenario Director: one self-consistent workplace scenario."""
    scenario_title: str = Field(min_length=5, max_length=120)
    company: str = Field(min_length=2, max_length=80)
    industry: str = Field(min_length=2, max_length=80)
    job_role: str = Field(min_length=2, max_length=120)
    difficulty: Literal["beginner", "intermediate", "high pressure"]
    scenario_type: str = Field(min_length=3, max_length=80)
    central_problem: str = Field(min_length=40, max_length=1200)
    constraints: list[str] = Field(min_length=2, max_length=6)
    key_deadline: str = Field(min_length=4, max_length=120)  # human-readable, e.g. "launch on 2027-03-14"
    manager_persona: StakeholderPersona
    teammate_persona: StakeholderPersona
    client_persona: StakeholderPersona
    stakeholder_conflict: str = Field(min_length=20, max_length=800)
    event_progression: list[str] = Field(min_length=3, max_length=8)
    hidden_objectives: list[str] = Field(min_length=2, max_length=8)
    evaluation_criteria: list[EvaluationCriterion] = Field(min_length=5, max_length=15)
    final_deliverable: str = Field(min_length=20, max_length=600)
    briefing_text: str = Field(min_length=100, max_length=2500)
    # Older persisted sessions may not have a timeline. New AI sessions require it.
    timeline: TimelineSpec | None = None


# --------------------------------------------------------- conversation plan
class PlanTurn(BaseModel):
    turn: int = Field(ge=1, le=8)
    stakeholder: Literal["manager", "teammate", "client"]
    intent: str = Field(min_length=10, max_length=300)
    assesses: list[Literal["ownership", "prioritisation", "communication",
                           "collaboration", "adaptability"]] = Field(min_length=1, max_length=3)

    @field_validator("assesses", mode="before")
    @classmethod
    def normalize_assessment_labels(cls, value, info):
        if not isinstance(value, list):
            return value
        allowed = ("ownership", "prioritisation", "communication", "collaboration", "adaptability")
        aliases = {"prioritization": "prioritisation", "collaborating": "collaboration",
                   "adaptation": "adaptability"}
        normalized = []
        for item in value:
            if not isinstance(item, str):
                return value
            label = item.strip().lower()
            label = aliases.get(label, label)
            if label == "technical detail":
                intent = (info.data.get("intent") or "").lower()
                if any(word in intent for word in ("change", "challenge", "unexpected", "blocker")):
                    label = "adaptability"
                elif any(word in intent for word in ("priority", "prioritise", "prioritize", "trade")):
                    label = "prioritisation"
                else:
                    label = {"manager": "ownership", "teammate": "collaboration",
                             "client": "communication"}.get(info.data.get("stakeholder"), "collaboration")
            if label in allowed and label not in normalized:
                normalized.append(label)
        # An unrecognised label can be omitted when other valid labels exist.
        # The plan validator still checks coverage across all five skills.
        return normalized or value


class ConversationPlan(BaseModel):
    total_turns: int = Field(ge=5, le=8)
    turns: list[PlanTurn]

    @field_validator("turns")
    @classmethod
    def _contiguous(cls, v):
        turns = sorted(t.turn for t in v)
        if turns != list(range(1, len(v) + 1)):
            raise ValueError("turns must be numbered 1..N contiguously")
        return v


class ScenarioBundle(BaseModel):
    """Combined scenario + conversation plan used in Fast Mode (single LLM call)."""
    blueprint: ScenarioBlueprint
    conv_plan: ConversationPlan


# -------------------------------------------------------------- next event
class AgentEvent(BaseModel):
    """One adaptive stakeholder message generated after the candidate's reply."""
    speaker: str = Field(min_length=2, max_length=120)
    channel: str = Field(min_length=2, max_length=80)
    message: str = Field(min_length=30, max_length=1500)
    prompt: str = Field(min_length=10, max_length=200)
    reacts_to: str = Field(min_length=0, max_length=200)  # brief note on what it reacts to

    def public(self) -> dict:
        return self.model_dump()


# -------------------------------------------------------------- evaluation
class DimensionScore(BaseModel):
    dimension: Literal["ownership", "prioritisation", "communication",
                       "collaboration", "adaptability"]
    score: int = Field(ge=1, le=5)
    assessed: bool = True
    explanation: str = Field(min_length=20, max_length=1200)
    what_went_well: str = Field(min_length=0, max_length=600)
    what_to_improve: str = Field(min_length=0, max_length=600)
    recommendation: str = Field(min_length=0, max_length=400)

    @field_validator("what_went_well", "what_to_improve", "recommendation")
    @classmethod
    def _honest_empty(cls, v):
        return (v or "").strip()


class EvaluationResult(BaseModel):
    """Raw Evaluator Agent output — hardened by evaluator_agent before use."""
    dimensions: list[DimensionScore] = Field(min_length=5, max_length=5)
    overall_summary: str = Field(min_length=30, max_length=1500)
    strengths: list[str] = Field(default_factory=list, max_length=5)
    areas_for_improvement: list[str] = Field(default_factory=list, max_length=5)
    next_practice_challenge: str = Field(min_length=20, max_length=600)

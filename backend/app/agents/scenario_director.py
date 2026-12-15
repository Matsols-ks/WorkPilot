"""AGENT 1 — Scenario Director.

Generates a completely fresh, internally consistent workplace scenario
(ScenarioBlueprint) plus an intentional ConversationPlan for each new
simulation. Blueprints are validated with Pydantic, checked for near-duplicates
against recent history (uniqueness.py) by the orchestrator, and regenerated up
to three times when invalid or too similar to what came before.
"""
from .base import Agent
from .schemas import ScenarioBlueprint, ConversationPlan, ScenarioBundle

ROLES = ["Operations Associate", "Project Coordinator", "Customer Success Associate",
         "Product Operations Associate", "Business Analyst"]
INDUSTRIES = ["Software/SaaS", "Retail", "Healthcare administration", "Logistics",
              "Finance operations", "E-commerce"]
DIFFICULTIES = ["beginner", "intermediate", "high pressure"]
SCENARIO_TYPES = ["customer escalation", "missed deadline", "budget reduction",
                  "team conflict", "unexpected technical blocker", "vendor failure",
                  "scope change", "operational incident"]

SYSTEM = """You are the Scenario Director of an AI workplace simulator for early-career \
professionals. Invent original, realistic, internally consistent workplace scenarios:
- Fresh company, central problem with real stakes, >=2 concrete constraints, 1 hard deadline (<=100 chars).
- Distinct manager, teammate, and client personas plus a stakeholder conflict.
- 3-6 escalating event beats, 2-5 hidden objectives, 5-10 evaluation criteria across: \
ownership, prioritisation, communication, collaboration, adaptability.
Output ONLY a JSON object matching the schema."""

PLAN_SYSTEM = """You are the Scenario Director. Given a scenario blueprint, design an \
intentional conversation plan of 5 to 7 turns (5 turns for fast mode) assessing all five \
dimensions at least once. Vary stakeholder order naturally; turn 1 must be manager. \
Output ONLY a JSON object matching the schema."""


class ScenarioDirector(Agent):
    name = "scenario_director"

    def __init__(self, provider=None, plan_provider=None):
        super().__init__(provider)
        self._plan_provider = plan_provider or provider

    def generate(self, selections: dict, recent_problems: list[str],
                 sid: str | None = None, speed_mode: str = "full") -> tuple[ScenarioBlueprint, ConversationPlan]:
        role = selections.get("role") or "Operations Associate"
        industry = selections.get("industry") or "Software/SaaS"
        difficulty = selections.get("difficulty") or "intermediate"
        stype = selections.get("scenario_type") or "operational incident"
        is_fast = speed_mode == "fast"
        recent_block = ""
        if recent_problems:
            snips = [p.strip()[:120] for p in recent_problems[:6] if p and p.strip()]
            if snips:
                recent_block = "\nAvoid resembling recent problems:\n- " + "\n- ".join(snips)
        user = (
            f"Create ONE original workplace simulation:\n"
            f"- role: {role} | industry: {industry} | difficulty: {difficulty} | type: {stype}\n"
            f"- Invent a distinct company, stakes, >=2 constraints, 1 short hard deadline (<=100 chars), "
            f"manager/teammate/client personas, conflict, 3-5 beats, 2-4 hidden objectives, "
            f"5-8 evaluation criteria across all 5 dimensions, final_deliverable (>=25 chars), "
            f"manager briefing_text (>=120 chars)."
            f"{recent_block}"
        )
        if is_fast:
            bundle_user = (
                user + "\nAlso include conv_plan: total_turns=5, turns 1..5 numbered consecutively, "
                "turn 1 stakeholder='manager', all of manager/teammate/client included, and all 5 "
                "dimensions (ownership, prioritisation, communication, collaboration, adaptability) covered."
            )
            bundle = self.call(
                SYSTEM + " Include both blueprint and conv_plan.",
                bundle_user,
                ScenarioBundle,
                sid=sid,
                max_tokens=2000,
            )
            return bundle.blueprint, bundle.conv_plan
        blueprint = self.call(SYSTEM, user, ScenarioBlueprint, sid=sid, max_tokens=2400)
        plan = self.design_plan(blueprint, sid=sid, speed_mode=speed_mode)
        return blueprint, plan

    def design_plan(self, blueprint: ScenarioBlueprint, sid: str | None = None,
                    temperature: float = 0.7, speed_mode: str = "full") -> ConversationPlan:
        turns_hint = "exactly 5 turns" if speed_mode == "fast" else "5-7 turns"
        user = (
            f"Blueprint: {blueprint.scenario_title} — {blueprint.job_role} at {blueprint.company} ({blueprint.industry})\n"
            f"Problem: {blueprint.central_problem[:400]}\n"
            f"Conflict: {blueprint.stakeholder_conflict[:250]}\n"
            f"Beats: {'; '.join(blueprint.event_progression[:6])}\n"
            f"Design {turns_hint} (turn 1=manager; include manager, teammate, client; cover all 5 dimensions)."
        )
        planner = Agent(self._plan_provider)
        planner.name = self.name
        return planner.call(
            PLAN_SYSTEM, user, ConversationPlan,
            temperature=temperature, sid=sid,
            max_tokens=550 if speed_mode == "fast" else 750,
        )

"""AGENT 1 — Scenario Director.

Generates a completely fresh, internally consistent workplace scenario
(ScenarioBlueprint) plus an intentional ConversationPlan for each new
simulation. Blueprints are validated with Pydantic, checked for near-duplicates
against recent history (uniqueness.py) by the orchestrator, and regenerated up
to three times when invalid or too similar to what came before.
"""
from .base import Agent
from .schemas import ScenarioBlueprint, ConversationPlan

ROLES = ["Operations Associate", "Project Coordinator", "Customer Success Associate",
         "Product Operations Associate", "Business Analyst"]
INDUSTRIES = ["Software/SaaS", "Retail", "Healthcare administration", "Logistics",
              "Finance operations", "E-commerce"]
DIFFICULTIES = ["beginner", "intermediate", "high pressure"]
SCENARIO_TYPES = ["customer escalation", "missed deadline", "budget reduction",
                  "team conflict", "unexpected technical blocker", "vendor failure",
                  "scope change", "operational incident"]

SYSTEM = """You are the Scenario Director of an AI workplace simulator for early-career \
professionals. You invent original, realistic workplace simulations. You must:
- Produce a fresh scenario every time — never reuse known examples.
- Keep the scenario internally consistent: the central problem, constraints, \
stakeholders, deadlines and final deliverable must all fit together.
- Write stakeholder personalities that are specific and human, not generic.
- Define hidden assessment objectives and scenario-specific evaluation criteria \
mapped to the five dimensions: ownership, prioritisation, communication, \
collaboration, adaptability.
Output ONLY a JSON object matching the requested schema. No prose."""

PLAN_SYSTEM = """You are the Scenario Director. Given a validated scenario blueprint, \
design an intentional conversation plan of 5 to 8 turns that gradually pressures the \
candidate and assesses all five dimensions at least once across the session. Vary which \
stakeholder speaks and in what order based on the scenario's natural escalation; do not \
use a fixed sequence. Output ONLY a JSON object matching the requested schema."""


class ScenarioDirector(Agent):
    name = "scenario_director"

    def generate(self, selections: dict, recent_problems: list[str],
                 sid: str | None = None) -> tuple[ScenarioBlueprint, ConversationPlan]:
        role = selections.get("role") or "Operations Associate"
        industry = selections.get("industry") or "Software/SaaS"
        difficulty = selections.get("difficulty") or "intermediate"
        stype = selections.get("scenario_type") or "operational incident"
        user = f"""Create ONE new workplace simulation with these selections:
- job role: {role}
- industry: {industry}
- difficulty: {difficulty}
- scenario type: {stype}
Requirements:
- A specific company name (invent one), a specific central workplace problem with real
  business stakes, at least two concrete constraints and one hard deadline.
- Distinct manager, teammate and client personas (names, roles, personality, style).
- A stakeholder conflict that the candidate must navigate.
- 3-6 event progression beats that escalate naturally.
- 2-5 hidden assessment objectives.
- 5-12 scenario-specific evaluation criteria across the five dimensions.
- A final work deliverable the candidate will submit (e.g. a structured recovery plan).
- A briefing_text written in the manager's voice that sets the scene for the candidate.
"""
        if recent_problems:
            user += ("Avoid resembling these recent scenarios (do not reuse their central "
                     "problem, company, conflict or assignment):\n- "
                     + "\n- ".join(recent_problems[:8]) + "\n")
        blueprint = self.call(SYSTEM, user, ScenarioBlueprint, sid=sid)
        plan = self.design_plan(blueprint, sid=sid)
        return blueprint, plan

    def design_plan(self, blueprint: ScenarioBlueprint, sid: str | None = None,
                    temperature: float = 0.8) -> ConversationPlan:
        user = f"""Blueprint:
title: {blueprint.scenario_title}
role: {blueprint.job_role} at {blueprint.company} ({blueprint.industry})
problem: {blueprint.central_problem}
conflict: {blueprint.stakeholder_conflict}
progression beats: {'; '.join(blueprint.event_progression)}
Design the conversation plan: total_turns 5-8; every turn names one stakeholder
(manager|teammate|client), an intent tied to the scenario, and 1-3 dimensions it assesses.
All five dimensions must be covered at least once. Start with the manager."""
        return self.call(PLAN_SYSTEM, user, ConversationPlan,
                         temperature=temperature, sid=sid)

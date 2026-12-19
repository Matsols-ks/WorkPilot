"""AGENT 5 — Evaluator Agent.

Independent of the stakeholder agents. Receives the generated blueprint, the
complete candidate transcript, and the final submitted work; scores the five
workplace dimensions 1-5 with explanations grounded in what actually happened.

Hard rules enforced here (in backend code, not by the model):
- Sandbox/Luxor validation status is NEVER shown to the evaluator and can
  never influence behavioural scores.
- Model scores are clamped to 1-5; dimensions the model marks unassessed
  become "Not assessed" and are excluded from the overall average.
- Missing evidence is never treated as proven weakness (the prompt forbids it
  and the output is validated).
- The overall score is computed here in backend code, never by the model.
- No verbatim quote extraction is required or performed.
"""
import json

from .base import Agent
from .schemas import EvaluationResult, ScenarioBlueprint
from ..simulation.timeline import canonical_timeline, timeline_summary

SYSTEM = """You are the Evaluator Agent of an AI workplace simulator, completely \
independent from the stakeholder agents who ran the conversation. You receive the \
scenario blueprint, the full transcript of the candidate's replies, and the final \
submitted work.

Score each of the five dimensions (ownership, prioritisation, communication, \
collaboration, adaptability) from 1 to 5 against the scenario-specific criteria. Rules:
- Ground every explanation in what the candidate actually said or submitted. \
Never fabricate candidate actions or statements.
- If a dimension was not sufficiently tested by the conversation, set \
"assessed": false and explain what was missing. Missing evidence is NOT proven \
weakness — never claim the candidate is weak because you lack data.
- Do not force all dimensions to the same score.
- Keep explanations clear, useful and specific to THIS scenario.
- Sandbox validation status of the plan is irrelevant to behavioural scores: \
you never see it.
Output ONLY a JSON object matching the schema."""


class EvaluatorAgent(Agent):
    name = "evaluator_agent"

    def evaluate(self, blueprint: ScenarioBlueprint, transcript: list,
                 plan: dict, sid: str | None = None,
                 speed_mode: str = "full") -> EvaluationResult:
        convo = ""
        for t in transcript:
            convo += f"[{t['speaker']}]: {t['text']}\n[Candidate]: {t['reply']}\n"
        criteria = "\n".join(f"- {c.dimension}: {c.criterion}"
                             for c in blueprint.evaluation_criteria)
        plan_str = json.dumps(plan, separators=(",", ":")) if plan else "(no plan submitted)"
        clock = timeline_summary(canonical_timeline(blueprint.timeline)) if blueprint.timeline else blueprint.key_deadline
        detail_hint = ("Keep explanations concise and specific." if speed_mode == "fast"
                       else "Provide thorough, specific explanations grounded in the transcript and plan.")
        user = f"""Scenario blueprint:
title: {blueprint.scenario_title} — {blueprint.company} ({blueprint.industry})
candidate role: {blueprint.job_role}
central problem: {blueprint.central_problem}
Authoritative scenario timeline (use this for deadline judgments): {clock}
hidden objectives: {'; '.join(blueprint.hidden_objectives)}
final deliverable expected: {blueprint.final_deliverable}

Scenario-specific evaluation criteria:
{criteria}

Complete transcript (stakeholder messages + candidate replies):
{convo or '(empty transcript)'}

Final submitted work (recovery plan JSON):
{plan_str}

Evaluate the candidate on all five dimensions now. {detail_hint}"""
        # Lower temperature: evaluation should be stable, not creative.
        return self.call(
            SYSTEM, user, EvaluationResult,
            temperature=0.2, sid=sid,
            max_tokens=1150 if speed_mode == "fast" else 2600,
        )

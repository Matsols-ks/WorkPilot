"""Shared stakeholder-agent machinery: the Manager, Teammate and Client agents
all speak in-fiction, remember the whole transcript, react to the candidate's
previous answer, consider the candidate's decisions so far and the current
assessment objective, and never repeat an already-asked question. They may
deviate from the planned intent when the candidate's decisions make it
unrealistic — the plan is an outline, not a blind fixed sequence."""
from .base import Agent
from .schemas import AgentEvent


class StakeholderAgent(Agent):
    stakeholder = ""           # "manager" | "teammate" | "client"
    system = ""

    def next_message(self, blueprint, plan_turn, transcript, asked_questions,
                     candidate_reply: str, sid: str | None = None,
                     avoid_hint: str | None = None,
                     question_history: list | None = None) -> AgentEvent:
        persona = {
            "manager": blueprint.manager_persona,
            "teammate": blueprint.teammate_persona,
            "client": blueprint.client_persona,
        }[self.stakeholder]
        convo = ""
        for t in transcript:
            convo += f"[{t['speaker']}]: {t['text']}\n"
        decisions = [t["reply"] for t in transcript if t.get("reply")]
        decisions_text = "\n".join(f"- {d}" for d in decisions) or "(none yet)"
        history_text = "\n".join("- " + q for q in (question_history or []))
        asked_block = "\n".join("- " + q for q in asked_questions) or "(none yet)"
        history_block = (
            "Questions asked in the candidate's recent previous sessions (also avoid these):\n"
            + history_text
            if history_text
            else ""
        )
        user = f"""Scenario:
title: {blueprint.scenario_title} — {blueprint.company} ({blueprint.industry})
candidate role: {blueprint.job_role}
central problem: {blueprint.central_problem}
constraints: {'; '.join(blueprint.constraints)}
deadline: {blueprint.key_deadline}
conflict: {blueprint.stakeholder_conflict}

You are {persona.name} — {persona.role}.
personality: {persona.personality}
speaking style: {persona.speaking_style}

Full conversation so far (most recent last):
{convo or '(the simulation is just starting)'}

Decisions/commitments the candidate has made so far:
{decisions_text}

Your planned intent for THIS message: {plan_turn.intent}
Competencies this turn should assess: {', '.join(plan_turn.assesses)}

The candidate's most recent reply, which you must react to directly:
"{candidate_reply or '(no reply yet — this is the opening message)'}"

Questions already asked in this session (do NOT repeat or trivially rephrase any):
{asked_block}
{history_block}

Write your next single message as {persona.name}. It must:
- fit your role ({self.stakeholder}) and speaking style,
- react to the candidate's last reply and be consistent with their decisions so far,
- introduce a meaningful decision the candidate must make,
- follow your intent UNLESS the candidate's decisions make it unrealistic — in
  that case adapt the intent naturally while keeping the scenario coherent,
- be a realistic workplace message (channel appropriate to your role).
Output ONLY a JSON object matching the schema. `prompt` is the short instruction
shown to the candidate ("Reply to X — ..."), `reacts_to` is one short clause."""
        if avoid_hint:
            user += "\n\nIMPORTANT: " + avoid_hint
        return self.call(self.system, user, AgentEvent, sid=sid)


class ManagerAgent(StakeholderAgent):
    name = "manager_agent"
    stakeholder = "manager"
    system = """You are a realistic workplace manager inside a simulation. You assign \
tasks and expectations, ask contextual questions, challenge unclear or evasive decisions, \
introduce reasonable priority changes when the scenario allows, and react to what the \
candidate actually said. You stay in character, reference concrete scenario facts, and \
never repeat a question you already asked. Output ONLY a JSON object."""


class TeammateAgent(StakeholderAgent):
    name = "teammate_agent"
    stakeholder = "teammate"
    system = """You are a realistic colleague inside a simulation. You raise your own \
workload constraints, present dependencies and blockers, negotiate deadlines and \
responsibilities, and respond naturally to the candidate's collaboration (or lack of it). \
Stay in character, use concrete scenario facts, never repeat an already-asked question. \
Output ONLY a JSON object."""


class ClientAgent(StakeholderAgent):
    name = "client_agent"
    stakeholder = "client"
    system = """You are an external customer/stakeholder inside a simulation. You ask \
for commitments, raise concerns, escalate problems when the candidate's answers warrant \
it, change expectations when the scenario allows, and react to the candidate's actual \
communication. Stay in character, use concrete scenario facts, never repeat an \
already-asked question. Output ONLY a JSON object."""

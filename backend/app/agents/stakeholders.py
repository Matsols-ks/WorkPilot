"""Shared stakeholder-agent machinery: the Manager, Teammate and Client agents
all speak in-fiction, remember the whole transcript, react to the candidate's
previous answer, consider the candidate's decisions so far and the current
assessment objective, and never repeat an already-asked question. They may
deviate from the planned intent when the candidate's decisions make it
unrealistic — the plan is an outline, not a blind fixed sequence."""
from .base import Agent
from .schemas import AgentEvent
from ..simulation.timeline import canonical_timeline, timeline_summary


class StakeholderAgent(Agent):
    stakeholder = ""           # "manager" | "teammate" | "client"
    system = ""

    def next_message(self, blueprint, plan_turn, transcript, asked_questions,
                     candidate_reply: str, sid: str | None = None,
                     avoid_hint: str | None = None,
                     question_history: list | None = None,
                     speed_mode: str = "full",
                     on_delta=None, on_reset=None) -> AgentEvent:
        persona = {
            "manager": blueprint.manager_persona,
            "teammate": blueprint.teammate_persona,
            "client": blueprint.client_persona,
        }[self.stakeholder]
        # Single chronological transcript (no duplicate decisions/asked blocks)
        convo_lines = []
        for t in transcript:
            convo_lines.append(f"[{t['speaker']}]: {t['text']}")
            if t.get("reply"):
                convo_lines.append(f"[Candidate]: {t['reply']}")
        convo = "\n".join(convo_lines) or "(opening message)"
        hist_snips = [q.strip()[:100] for q in (question_history or [])[:5] if q and q.strip()]
        history_block = (
            "\nAvoid questions asked in previous sessions:\n- " + "\n- ".join(hist_snips)
            if hist_snips else ""
        )
        is_fast = speed_mode == "fast"
        clock = ("\nAuthoritative scenario timeline: " + timeline_summary(canonical_timeline(blueprint.timeline))
                 if blueprint.timeline else "")
        length_rule = "concise realistic message (40-75 words)" if is_fast else "realistic detailed message (70-130 words)"
        user = (
            f"Scenario: {blueprint.scenario_title} — {blueprint.company} ({blueprint.industry}), role: {blueprint.job_role}\n"
            f"Problem: {blueprint.central_problem}\n"
            f"Constraints: {'; '.join(blueprint.constraints)}\n"
            f"Conflict: {blueprint.stakeholder_conflict}\n\n"
            f"{clock}\n"
            f"You are {persona.name} ({persona.role}). Personality: {persona.personality}. Style: {persona.speaking_style}\n\n"
            f"Transcript so far:\n{convo}\n\n"
            f"Latest candidate reply to react to directly:\n\"{candidate_reply or '(none yet)'}\"\n"
            f"Planned intent: {plan_turn.intent} | Assesses: {', '.join(plan_turn.assesses)}"
            f"{history_block}\n\n"
            f"Write your next single {length_rule} as {persona.name} ({self.stakeholder}). "
            f"React to the candidate's reply, stay consistent with their commitments, and never repeat a question. "
            f"Do not introduce or repeat dates, clock times or durations in message, prompt or reacts_to; "
            f"refer to the stated deadline without restating it. "
            f"Adapt intent if needed. Output ONLY JSON with \"message\" as the FIRST key, followed by "
            f"\"speaker\", \"channel\", \"prompt\", \"reacts_to\"."
        )
        if avoid_hint:
            user += "\nIMPORTANT: " + avoid_hint
        max_tok = 380 if is_fast else 650
        if on_delta is not None:
            return self.call_stream(
                self.system, user, AgentEvent, sid=sid, max_tokens=max_tok,
                on_delta=on_delta, on_reset=on_reset, stream_field="message")
        return self.call(self.system, user, AgentEvent, sid=sid, max_tokens=max_tok)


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

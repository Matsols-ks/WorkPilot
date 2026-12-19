import type { AgentKey } from "./office3d";

export const AGENT_GUIDE: Record<AgentKey, { name: string; role: string; when: string; contribution: string }> = {
  scenario_director: { name: "Scenario Director", role: "Scenario designer", when: "When a simulation starts", contribution: "Creates the incident, constraints, timeline and conversation plan." },
  manager_agent: { name: "Manager Agent", role: "Your manager", when: "At the opening and during priority changes", contribution: "Sets business expectations and challenges your decisions." },
  teammate_agent: { name: "Teammate Agent", role: "Your colleague", when: "During operational discussions", contribution: "Raises dependencies, shares blockers and negotiates responsibilities." },
  client_agent: { name: "Client Agent", role: "Customer representative", when: "When customer impact or commitments arise", contribution: "Explains external concerns and asks for credible updates." },
  evaluator_agent: { name: "Evaluator Agent", role: "Independent reviewer", when: "After the conversation and plan", contribution: "Reviews your actual responses against the five workplace skills." },
};

export const AGENT_ORDER: AgentKey[] = ["scenario_director", "manager_agent", "teammate_agent", "client_agent", "evaluator_agent"];

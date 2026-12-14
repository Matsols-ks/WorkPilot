// WorkPilot shared types — mirror the backend API contract.
export interface Event {
  id: string;
  speaker: string;
  channel: string;
  text: string;
  prompt: string;
}

export interface Briefing {
  role: string;
  scenario: string;
  manager: string;
  company: string;
  product: string;
  text: string;
}

export interface PlanTask {
  title: string;
  owner: string;
  deadline: string;
  priority: "high" | "medium" | "low";
  depends_on: string[];
  note?: string;
}

export interface Plan {
  launch_date: string;
  tasks: PlanTask[];
  stakeholder_communication: boolean;
  risk_note: string;
}

export interface Finding {
  code: string;
  severity: "error" | "warning";
  message: string;
  task?: string;
}

export interface LuxorResult {
  status: "completed" | "failed" | "error";
  execution: { sandbox: string; session_id: string | null; verified: boolean };
  validation: { passed: boolean; errors?: number; warnings?: number; findings: Finding[]; summary: string };
}

export interface EvidenceItem { source: string; quote: string; phrase?: string }

export interface DimensionResult {
  dimension: string;
  score: number;
  evidence: EvidenceItem[];
  notes: string;
}

export interface Report {
  dimensions: DimensionResult[];
  overall: number;
  strengths: string[];
  stretch_opportunities?: string[];
  improvement_note?: string;
  areas_for_improvement: string[];
  recommended_next_challenge: string;
  disclaimer: string;
  plan_validation: { passed?: boolean; summary?: string; sandbox?: string; verified?: boolean };
}

export interface Session {
  id: string;
  stage: "events" | "plan" | "luxor" | "report";
  briefing: Briefing;
  events: Event[];
  answered: number;
  plan: Plan | null;
  luxor_result: LuxorResult | null;
  report: Report | null;
}

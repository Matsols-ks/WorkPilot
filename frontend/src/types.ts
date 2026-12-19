// WorkPilot shared types — mirror the backend API contract.
export interface Event {
  id: string;
  speaker: string;
  channel: string;
  text: string;
  prompt: string;
  reacts_to?: string;
  assesses?: string[];
  agent?: string;
}

export interface ScenarioTimeline {
  created_at: string; current_time: string; incident_started_at: string;
  sla_deadline: string; recovery_deadline: string; timezone: string;
  sla_minutes_remaining: number; recovery_minutes_remaining: number;
  business_impact: string; deadline_relation: "same" | "recovery_before_sla" | "recovery_after_sla";
  deadline_relationship: string;
}

export interface Briefing {
  role: string;
  scenario: string;
  manager: string;
  company: string;
  product: string;
  text: string;
}

/** Public scenario context (hidden objectives and criteria stay server-side). */
export interface ScenarioContext {
  scenario_title: string;
  company: string;
  industry: string;
  job_role: string;
  difficulty: string;
  scenario_type: string;
  central_problem: string;
  constraints: string[];
  key_deadline: string;
  manager: string;
  teammate: string;
  client: string;
  final_deliverable: string;
  timeline?: ScenarioTimeline | null;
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

export interface DemoDimension {
  dimension: string;
  score: number;
  evidence: EvidenceItem[];
  notes: string;
}

/** Demo Mode report (rule-based evaluator, Phase 3 shape). */
export interface DemoReport {
  dimensions: DemoDimension[];
  overall: number;
  strengths: string[];
  stretch_opportunities?: string[];
  improvement_note?: string;
  areas_for_improvement: string[];
  recommended_next_challenge: string;
  disclaimer: string;
  plan_validation: { passed?: boolean; summary?: string; sandbox?: string; verified?: boolean };
}

/** AI Mode report (Evaluator Agent). score null + assessed false = "Not assessed". */
export interface AiDimension {
  dimension: string;
  score: number | null;
  assessed: boolean;
  explanation: string;
  what_went_well: string;
  what_to_improve: string;
  recommendation: string;
}

export interface AiReport {
  generated_by: "evaluator_agent";
  dimensions: AiDimension[];
  overall: number | null;
  overall_summary: string;
  strengths: string[];
  areas_for_improvement: string[];
  recommended_next_challenge: string;
  disclaimer: string;
  plan_validation: { passed?: boolean; summary?: string; sandbox?: string; verified?: boolean };
}

export type Report = DemoReport | AiReport;

export const isAiReport = (r: Report): r is AiReport => "generated_by" in r;

export type SpeedMode = "fast" | "full";

export interface Session {
  id: string;
  stage: "events" | "plan" | "luxor" | "report";
  mode: "demo" | "ai";
  speed_mode?: SpeedMode;
  briefing: Briefing;
  blueprint: ScenarioContext | null;
  conv_plan?: { total_turns: number; turns: { turn: number; stakeholder: string; intent: string }[] } | null;
  events: Event[];
  responses?: { event_id: string; text: string }[];
  answered: number;
  total?: number;
  plan: Plan | null;
  luxor_result: LuxorResult | null;
  report: Report | null;
  state_token?: string;
}

// ---------- Start selections ----------
export interface StartOptions {
  mode: "demo" | "ai";
  speed_mode?: SpeedMode;
  role?: string | null;
  industry?: string | null;
  difficulty?: string | null;
  scenario_type?: string | null;
}

export const ROLES = ["Operations Associate", "Project Coordinator", "Customer Success Associate", "Product Operations Associate", "Business Analyst"];
export const INDUSTRIES = ["Software/SaaS", "Retail", "Healthcare administration", "Logistics", "Finance operations", "E-commerce"];
export const DIFFICULTIES = ["beginner", "intermediate", "high pressure"];
export const SCENARIO_TYPES = ["customer escalation", "missed deadline", "budget reduction", "team conflict", "unexpected technical blocker", "vendor failure", "scope change", "operational incident"];

// ---------- Agent Activity Monitor ----------
export type AgentStatus = "NOT CONFIGURED" | "CONFIGURED" | "HEALTHY" | "FAILED" | "NO CALLS IN SESSION";

export interface AgentInfo {
  status: AgentStatus;
  last_call_status: string | null;
  last_model: string | null;
  last_latency_ms: number | null;
  last_retries: number | null;
  last_error: string | null;
  ts: number | null;
  last_success_ts?: number | null;
}

/** Per-agent status derived ONLY from the current session's own traces. */
export interface SessionAgentInfo extends AgentInfo {
  calls: number;
  last_call_ts: number | null;
}

export interface SessionAgentsStatus {
  sid: string;
  llm_configured: boolean;
  model: string | null;
  evaluator_model: string | null;
  agents: Record<string, SessionAgentInfo>;
}

export interface AgentsStatus {
  llm_configured: boolean;
  model: string | null;
  evaluator_model: string | null;
  agents: Record<string, AgentInfo>;
  retry_stats?: Record<string, { ok: number; error: number }>;
}

export interface AgentTrace {
  agent: string;
  ts: number;
  model: string | null;
  status: string;
  latency_ms: number | null;
  retries: number | null;
  error: string | null;
}

// ---------- History ----------
export interface HistoryEntry {
  id: string;
  created_at: number;
  stage: string;
  mode: "demo" | "ai";
  overall: number | null;
  dimensions: Record<string, number | null> | null;
}

// ---------- Sessions list (sidebar / resume) ----------
export interface SessionListItem {
  id: string;
  created_at: number;
  stage: string;
  mode: "demo" | "ai";
  overall: number | null;
}

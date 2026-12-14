// API client — the only place the frontend talks to the backend.
import type {
  AgentsStatus, AgentTrace, Event, HistoryEntry, LuxorResult, Report,
  Session, SessionAgentsStatus, SessionListItem, StartOptions,
} from "./types";

async function req<T>(url: string, body?: unknown, method = "POST"): Promise<T> {
  const res = await fetch(url, body !== undefined
    ? { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
    : { method });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try { msg = (await res.json()).detail || msg; } catch { /* keep default */ }
    throw new Error(msg);
  }
  return res.json();
}

export const api = {
  start: (options: StartOptions) => req<Session>("/api/sessions", options),
  get: async (sid: string): Promise<Session> => {
    const res = await fetch(`/api/sessions/${sid}`);
    if (!res.ok) throw new Error((await res.json()).detail || "session not found");
    return res.json();
  },
  respond: (sid: string, eventId: string, text: string) =>
    req<{ session: Session; next_event: Event | null; progress: { answered: number; total: number } }>(
      `/api/sessions/${sid}/respond`, { event_id: eventId, text }),
  submitPlan: (sid: string, plan: unknown) =>
    req<{ session: Session; luxor_result: LuxorResult }>(`/api/sessions/${sid}/plan`, plan),
  evaluate: (sid: string) =>
    req<{ session: Session; report: Report }>(`/api/sessions/${sid}/evaluate`),
  llmStatus: () => req<{ connected: boolean; model: string | null; note: string }>(
    "/api/llm-status", undefined, "GET"),
  agentsStatus: () => req<AgentsStatus>("/api/agents/status", undefined, "GET"),
  agentTraces: (sid: string) =>
    req<{ sid: string; traces: AgentTrace[] }>(`/api/sessions/${sid}/agent-traces`, undefined, "GET"),
  smokeTest: () => req<{ configured: boolean; model: string | null; note?: string; agents: { agent: string; ok: boolean; latency_ms: number | null; detail: string }[] }>(
    "/api/agents/smoke-test", undefined, "POST"),
  history: () => req<{ sessions: HistoryEntry[] }>("/api/history", undefined, "GET"),
  sessionsList: () => req<{ sessions: SessionListItem[] }>("/api/sessions", undefined, "GET"),
  sessionAgentsStatus: (sid: string) =>
    req<SessionAgentsStatus>(`/api/sessions/${sid}/agents-status`, undefined, "GET"),
  retry: (sid: string) =>
    req<{ ok: boolean; stage: string; next_event: Event | null; progress: { answered: number; total: number }; session: Session }>(
      `/api/sessions/${sid}/retry`, undefined, "POST"),
};

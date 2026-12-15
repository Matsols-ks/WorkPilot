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

export interface StreamStartMeta {
  turn: number;
  total: number;
  stakeholder: string;
  agent: string;
  speaker: string;
}

export interface RespondResult {
  session: Session;
  next_event: Event | null;
  progress: { answered: number; total: number };
}

export interface LlmStatusInfo {
  connected: boolean;
  model: string | null;
  evaluator_model?: string | null;
  models?: { fast: Record<string, string>; full: Record<string, string> } | null;
  note: string;
}

export const api = {
  start: (options: StartOptions) => req<Session>("/api/sessions", options),
  get: async (sid: string): Promise<Session> => {
    const res = await fetch(`/api/sessions/${sid}`);
    if (!res.ok) throw new Error((await res.json()).detail || "session not found");
    return res.json();
  },
  respond: (sid: string, eventId: string, text: string) =>
    req<RespondResult>(`/api/sessions/${sid}/respond`, { event_id: eventId, text }),
  respondStream: async (
    sid: string,
    eventId: string,
    text: string,
    handlers: {
      onStart?: (meta: StreamStartMeta) => void;
      onDelta?: (chunk: string) => void;
      onReset?: () => void;
      onDone: (res: RespondResult) => void;
      onError: (msg: string, session?: Session) => void;
    },
  ): Promise<void> => {
    const res = await fetch(`/api/sessions/${sid}/respond/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event_id: eventId, text }),
    });
    if (!res.ok) {
      let msg = `Request failed (${res.status})`;
      try { msg = (await res.json()).detail || msg; } catch { /* keep default */ }
      handlers.onError(msg);
      return;
    }
    if (!res.body) {
      const fallback = await req<RespondResult>(`/api/sessions/${sid}/respond`, { event_id: eventId, text });
      handlers.onDone(fallback);
      return;
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    let finished = false;
    while (true) {
      const { value, done } = await reader.read();
      if (value) buf += decoder.decode(value, { stream: !done });
      let sep = buf.indexOf("\n\n");
      while (sep !== -1) {
        const frame = buf.slice(0, sep);
        buf = buf.slice(sep + 2);
        let evName = "message";
        let dataStr = "";
        for (const line of frame.split(/\r?\n/)) {
          if (line.startsWith("event:")) evName = line.slice(6).trim();
          else if (line.startsWith("data:")) dataStr += line.slice(5).trim();
        }
        if (dataStr) {
          const payload = JSON.parse(dataStr);
          if (evName === "start") handlers.onStart?.(payload as StreamStartMeta);
          else if (evName === "delta") handlers.onDelta?.(String(payload.text || ""));
          else if (evName === "reset") handlers.onReset?.();
          else if (evName === "done") { finished = true; handlers.onDone(payload as RespondResult); }
          else if (evName === "error") { finished = true; handlers.onError(String(payload.detail || "Generation failed"), payload.session); }
        }
        sep = buf.indexOf("\n\n");
      }
      if (done) break;
    }
    if (!finished) handlers.onError("Stream ended unexpectedly before completion.");
  },
  submitPlan: (sid: string, plan: unknown) =>
    req<{ session: Session; luxor_result: LuxorResult }>(`/api/sessions/${sid}/plan`, plan),
  evaluate: (sid: string) =>
    req<{ session: Session; report: Report }>(`/api/sessions/${sid}/evaluate`),
  llmStatus: () => req<LlmStatusInfo>("/api/llm-status", undefined, "GET"),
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

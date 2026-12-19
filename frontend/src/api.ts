// API client — the only place the frontend talks to the backend.
import type {
  AgentsStatus, AgentTrace, Event, HistoryEntry, LuxorResult, Report,
  Session, SessionAgentsStatus, SessionListItem, StartOptions,
} from "./types";

const TOKEN_STORAGE_KEY = "workpilot_session_tokens_v1";
const tokenCache = new Map<string, string>();

function loadStoredTokens(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function getSessionToken(sid?: string): string | undefined {
  if (!sid) return undefined;
  const cached = tokenCache.get(sid);
  if (cached) return cached;
  const stored = loadStoredTokens()[sid];
  if (typeof stored === "string" && stored) {
    tokenCache.set(sid, stored);
    return stored;
  }
  return undefined;
}

function rememberSession(session?: Session | null): void {
  if (!session?.id || !session.state_token) return;
  tokenCache.set(session.id, session.state_token);
  try {
    const map = loadStoredTokens();
    delete map[session.id];
    map[session.id] = session.state_token;
    const keys = Object.keys(map);
    if (keys.length > 20) {
      for (const oldKey of keys.slice(0, keys.length - 20)) {
        delete map[oldKey];
      }
    }
    window.localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(map));
  } catch { /* ignore storage quota/privacy errors */ }
}

function buildHeaders(sid?: string, hasBody = false): Record<string, string> {
  const headers: Record<string, string> = {};
  if (hasBody) headers["Content-Type"] = "application/json";
  const tok = getSessionToken(sid);
  if (tok && tok.length <= 28000) headers["X-WorkPilot-State"] = tok;
  return headers;
}

async function req<T>(url: string, body?: unknown, method = "POST", sid?: string): Promise<T> {
  const hasBody = body !== undefined;
  const headers = buildHeaders(sid, hasBody);
  const res = await fetch(url, {
    method,
    ...(Object.keys(headers).length ? { headers } : {}),
    ...(hasBody ? { body: JSON.stringify(body) } : {}),
  });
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

export interface StartProgress { stage: string; title: string; detail: string }

async function startStream(options: StartOptions, onProgress: (p: StartProgress) => void): Promise<Session> {
  const response = await fetch("/api/sessions/stream", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(options),
  });
  if (!response.ok || !response.body) throw new Error(`Could not start simulation (${response.status}). Please retry.`);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { value, done } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    let boundary: number;
    while ((boundary = buffer.indexOf("\n\n")) >= 0) {
      const frame = buffer.slice(0, boundary); buffer = buffer.slice(boundary + 2);
      const event = frame.split("\n").find(l => l.startsWith("event:"))?.slice(6).trim();
      const data = frame.split("\n").find(l => l.startsWith("data:"))?.slice(5).trim();
      if (!data) continue;
      const payload = JSON.parse(data);
      if (event === "progress") onProgress(payload as StartProgress);
      if (event === "error") throw new Error(payload.detail || "Scenario preparation failed. Please retry.");
      if (event === "done") {
        const session = payload as Session; rememberSession(session);
        await reader.cancel();
        return session;
      }
    }
    if (done) break;
  }
  throw new Error("Scenario preparation connection closed. Please retry.");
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
  startStream,
  start: async (options: StartOptions): Promise<Session> => {
    const s = await req<Session>("/api/sessions", options);
    rememberSession(s);
    return s;
  },
  get: async (sid: string): Promise<Session> => {
    const s = await req<Session>(`/api/sessions/${sid}`, undefined, "GET", sid);
    rememberSession(s);
    return s;
  },
  respond: async (sid: string, eventId: string, text: string): Promise<RespondResult> => {
    const res = await req<RespondResult>(`/api/sessions/${sid}/respond`, { event_id: eventId, text }, "POST", sid);
    rememberSession(res.session);
    return res;
  },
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
      headers: buildHeaders(sid, true),
      body: JSON.stringify({ event_id: eventId, text }),
    });
    if (!res.ok) {
      let msg = `Request failed (${res.status})`;
      try { msg = (await res.json()).detail || msg; } catch { /* keep default */ }
      handlers.onError(msg);
      return;
    }
    if (!res.body) {
      const fallback = await req<RespondResult>(`/api/sessions/${sid}/respond`, { event_id: eventId, text }, "POST", sid);
      rememberSession(fallback.session);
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
          else if (evName === "done") {
            finished = true;
            const doneRes = payload as RespondResult;
            rememberSession(doneRes.session);
            handlers.onDone(doneRes);
          }
          else if (evName === "error") {
            finished = true;
            rememberSession(payload.session as Session | undefined);
            handlers.onError(String(payload.detail || "Generation failed"), payload.session);
          }
        }
        sep = buf.indexOf("\n\n");
      }
      if (done) break;
    }
    if (!finished) handlers.onError("Stream ended unexpectedly before completion.");
  },
  submitPlan: async (sid: string, plan: unknown): Promise<{ session: Session; luxor_result: LuxorResult }> => {
    const res = await req<{ session: Session; luxor_result: LuxorResult }>(`/api/sessions/${sid}/plan`, plan, "POST", sid);
    rememberSession(res.session);
    return res;
  },
  evaluate: async (sid: string): Promise<{ session: Session; report: Report }> => {
    const res = await req<{ session: Session; report: Report }>(`/api/sessions/${sid}/evaluate`, undefined, "POST", sid);
    rememberSession(res.session);
    return res;
  },
  llmStatus: () => req<LlmStatusInfo>("/api/llm-status", undefined, "GET"),
  agentsStatus: () => req<AgentsStatus>("/api/agents/status", undefined, "GET"),
  agentTraces: (sid: string) =>
    req<{ sid: string; traces: AgentTrace[] }>(`/api/sessions/${sid}/agent-traces`, undefined, "GET", sid),
  smokeTest: () => req<{ configured: boolean; model: string | null; note?: string; agents: { agent: string; ok: boolean; latency_ms: number | null; detail: string }[] }>(
    "/api/agents/smoke-test", undefined, "POST"),
  history: () => req<{ sessions: HistoryEntry[] }>("/api/history", undefined, "GET"),
  sessionsList: () => req<{ sessions: SessionListItem[] }>("/api/sessions", undefined, "GET"),
  sessionAgentsStatus: (sid: string) =>
    req<SessionAgentsStatus>(`/api/sessions/${sid}/agents-status`, undefined, "GET", sid),
  retry: async (sid: string) => {
    const res = await req<{ ok: boolean; stage: string; next_event: Event | null; progress: { answered: number; total: number }; session: Session }>(
      `/api/sessions/${sid}/retry`, undefined, "POST", sid);
    rememberSession(res.session);
    return res;
  },
};

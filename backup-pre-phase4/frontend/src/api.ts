// API client — the only place the frontend talks to the backend.
import type { Event, LuxorResult, Report, Session } from "./types";

async function req<T>(url: string, body?: unknown): Promise<T> {
  const res = await fetch(url, body !== undefined
    ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
    : { method: "POST" });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try { msg = (await res.json()).detail || msg; } catch { /* keep default */ }
    throw new Error(msg);
  }
  return res.json();
}

export const api = {
  start: () => req<{ session: Session; next_event: Event | null }>("/api/sessions"),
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
};

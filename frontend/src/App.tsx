import React, { useEffect, useState } from "react";
import { api } from "./api";
import type {
  AgentsStatus, Event, Session, SessionAgentsStatus, SessionListItem, StartOptions, AgentTrace,
} from "./types";
import { Briefing, Conversation, HistoryView, Landing, PlanForm, ReportView } from "./views/views";
import {
  AGENT_KEYS, AgentKey, Inspector, OfficeScene, Sidebar, useAgentStates,
} from "./office";

type Phase = "landing" | "briefing" | "events" | "plan" | "report" | "history";

export default function App() {
  const [phase, setPhase] = useState<Phase>("landing");
  const [prevPhase, setPrevPhase] = useState<Phase>("landing");
  const [session, setSession] = useState<Session | null>(null);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agents, setAgents] = useState<AgentsStatus | null>(null);
  const [sessionStatus, setSessionStatus] = useState<SessionAgentsStatus | null>(null);
  const [traces, setTraces] = useState<AgentTrace[]>([]);
  const [sessionsList, setSessionsList] = useState<SessionListItem[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<AgentKey | null>(null);
  const [generating, setGenerating] = useState(false);
  const [navOpen, setNavOpen] = useState(false);      // mobile sidebar drawer
  const [inspOpen, setInspOpen] = useState(false);    // mobile inspector panel

  useEffect(() => { document.title = "WorkPilot — AI Workplace Simulator"; }, []);

  // Restore active session on browser refresh (from URL hash #session=<id>).
  useEffect(() => {
    const m = window.location.hash.match(/^#session=([a-zA-Z0-9_-]+)$/);
    if (!m) return;
    api.get(m[1]).then(s => {
      setSession(s);
      setCurrentEvent(s.events[s.answered] ?? null);
      setPhase(s.report ? "report" : s.stage === "plan" ? "plan" : s.answered > 0 ? "events" : "briefing");
    }).catch(() => {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    });
  }, []);

  useEffect(() => {
    if (session?.id) {
      const target = `#session=${session.id}`;
      if (window.location.hash !== target) {
        window.history.replaceState(null, "", target);
      }
    } else if (window.location.hash.startsWith("#session=")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, [session?.id]);

  const refreshLists = () => {
    api.sessionsList().then(r => setSessionsList(r.sessions)).catch(() => {});
  };
  useEffect(() => { refreshLists(); }, [phase, session?.stage]);

  // Current-session agent status ONLY (a previous session's HEALTHY is never
  // shown as proof for this one).
  useEffect(() => {
    if (!session || session.mode !== "ai" || !session.id) { setSessionStatus(null); setTraces([]); return; }
    let stop = false;
    const tick = () => Promise.all([
      api.sessionAgentsStatus(session.id).catch(() => null),
      api.agentTraces(session.id).then(r => r.traces).catch(() => []),
    ]).then(([st, tr]) => {
      if (stop) return;
      if (st) setSessionStatus(st);
      setTraces(tr);
    });
    tick();
    const id = window.setInterval(tick, 5000);
    return () => { stop = true; window.clearInterval(id); };
  }, [session?.id, session?.mode, session?.stage, phase]);

  // Global monitor only for the landing screen (before any session exists).
  useEffect(() => {
    if (session || phase !== "landing") return;
    api.agentsStatus().then(setAgents).catch(() => {});
  }, [phase, session]);

  const start = async (options: StartOptions) => {
    setLoading(true); setError(null);
    try {
      const s = await api.start(options);
      setSession(s);
      setCurrentEvent(s.events[0] ?? null);
      setPhase("briefing");
      setNavOpen(false);
    } catch (e) {
      setError((e as Error).message);
    } finally { setLoading(false); }
  };

  const begin = () => {
    if (!session) return;
    setCurrentEvent(session.events[0] ?? null);
    setPhase("events");
  };

  const retry = async () => {
    if (!session) return;
    setGenerating(true); setError(null);
    try {
      const res = await api.retry(session.id);
      setSession(res.session);
      setCurrentEvent(res.next_event);
    } catch (e) {
      setError((e as Error).message);
    } finally { setGenerating(false); }
  };

  const evaluate = async () => {
    if (!session) return;
    setGenerating(true);
    try {
      const res = await api.evaluate(session.id);
      setSession(res.session);
      setPhase("report");
    } catch (e) {
      setError((e as Error).message);
    } finally { setGenerating(false); }
  };

  const restart = () => {
    setSession(null); setCurrentEvent(null); setSessionStatus(null);
    setTraces([]); setSelectedAgent(null); setPhase("landing");
  };

  const openHistory = () => { setPrevPhase(phase); setPhase("history"); setNavOpen(false); };

  const openSession = async (sid: string) => {
    try {
      const s = await api.get(sid);
      setSession(s);
      setCurrentEvent(s.events[s.answered] ?? null);
      setPhase(s.report ? "report" : s.stage === "plan" ? "plan" : s.answered > 0 ? "events" : "briefing");
      setNavOpen(false);
    } catch (e) { setError((e as Error).message); }
  };

  const currentStakeholder = currentEvent?.speaker?.toLowerCase().includes("manager") ? "manager"
    : currentEvent?.speaker?.toLowerCase().includes("teammate") ? "teammate"
    : currentEvent?.speaker?.toLowerCase().includes("client") ? "client" : null;
  const activeSpeakerKey: AgentKey | null = phase === "events" && currentStakeholder
    ? (`${currentStakeholder}_agent` as AgentKey)
    : phase === "briefing" ? "scenario_director"
    : phase === "report" ? "evaluator_agent" : null;
  const states = useAgentStates(session, sessionStatus, generating, currentStakeholder);

  const focusReply = () => {
    if (phase === "briefing") {
      begin();
      window.setTimeout(() => document.getElementById("reply")?.focus(), 80);
      return;
    }
    const el = document.getElementById("reply");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus();
    }
  };

  return (
    <div className="wo-app">
      <header className="wo-topbar">
        <button className="wo-burger" aria-label="Open navigation" onClick={() => setNavOpen(v => !v)}>☰</button>
        <span className="wo-brand">🧭 WorkPilot</span>
        <span className="wo-top-meta">
          {session
            ? `${session.mode === "ai" ? "AI Simulation" : "DEMO MODE (fixed scenario)"} · ${session.blueprint ? session.blueprint.scenario_title : "Launch Rescue"} · ${session.id}`
            : "AI-native 3D virtual office simulator"}
        </span>
        <button className="wo-burger" aria-label="Open inspector" onClick={() => setInspOpen(v => !v)}>⚙ Agents</button>
      </header>
      <div className={`wo-layout ${navOpen ? "nav-open" : ""} ${inspOpen ? "insp-open" : ""}`}>
        <div className="wo-scrim" onClick={() => { setNavOpen(false); setInspOpen(false); }} />
        <Sidebar sessions={sessionsList} currentSid={session?.id ?? null}
                 onOpenSession={openSession} onNew={restart} onHistory={openHistory}
                 status={sessionStatus} selectedAgent={selectedAgent}
                 onSelectAgent={(k) => { setSelectedAgent(k); setNavOpen(false); }} />
        <main className="wo-center">
          <div className="wo-progress">
            {session && phase !== "landing" && (
              <div className="wo-progress-bar">
                <div className="wo-progress-fill" style={{
                  width: `${Math.round(((session.answered) / Math.max(session.total ?? 5, 1)) * 100)}%`,
                }} />
                <span>{session.answered}/{session.total ?? 5} turns answered</span>
              </div>
            )}
          </div>
          {phase !== "history" && phase !== "report" && (
            <OfficeScene selected={selectedAgent} onSelect={setSelectedAgent}
                         states={states} disabled={false}
                         activeSpeakerKey={activeSpeakerKey}
                         currentEvent={phase === "events" ? currentEvent : null}
                         session={session}
                         onFocusReply={focusReply}
                         onInspectAgent={(k) => { setSelectedAgent(k); setInspOpen(true); }} />
          )}
          {phase === "landing" && (
            <Landing onStart={start} loading={loading} error={error} onHistory={openHistory} />
          )}
          {phase === "briefing" && session && (
            <Briefing briefing={session.briefing} onBegin={begin}
                      mode={session.mode} context={session.blueprint} />
          )}
          {phase === "events" && session && (
            <Conversation key={session.id} session={session} currentEvent={currentEvent}
                          onReplied={(s, next) => { setSession(s); setCurrentEvent(next); }}
                          onRetry={retry} onBusy={setGenerating}
                          onFinish={() => setPhase("plan")} agents={agents} />
          )}
          {phase === "plan" && session && (
            <PlanForm key={session.id} session={session}
                      onSubmitted={(s) => setSession(s)}
                      onEvaluate={evaluate}
                      report={session.report} />
          )}
          {phase === "report" && session?.report && (
            <ReportView report={session.report} onRestart={restart} onHistory={openHistory} />
          )}
          {phase === "history" && (
            <HistoryView onBack={() => setPhase(prevPhase)} onOpen={openSession} />
          )}
        </main>
        <Inspector session={session} status={sessionStatus} traces={traces}
                   states={states} selected={selectedAgent} onSelect={setSelectedAgent}
                   generating={generating} events={session?.events ?? []}
                   currentEvent={phase === "events" ? currentEvent : null}
                   onRetry={retry} onFocusReply={focusReply} />
      </div>
      <footer className="wo-foot">
        WorkPilot is a fictional training simulation. Feedback is generated from this
        exercise only and does not predict real hiring success.
      </footer>
    </div>
  );
}

// Re-export for views that still reference the old AgentsPill shape.
export function AgentsPill({ agents }: { agents: AgentsStatus | null }) {
  if (!agents) return null;
  const healthy = Object.values(agents.agents).filter(a => a.status === "HEALTHY").length;
  const failed = Object.values(agents.agents).filter(a => a.status === "FAILED").length;
  return <em>{healthy} healthy{failed ? `, ${failed} failed` : ""}</em>;
}

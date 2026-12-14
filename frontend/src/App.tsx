import React, { useEffect, useState } from "react";
import { api } from "./api";
import type { AgentsStatus, Event, Report, Session, StartOptions } from "./types";
import { Briefing, Conversation, HistoryView, Landing, PlanForm, ReportView } from "./views/views";

type Phase = "landing" | "briefing" | "events" | "plan" | "report" | "history";

export default function App() {
  const [phase, setPhase] = useState<Phase>("landing");
  const [prevPhase, setPrevPhase] = useState<Phase>("landing");
  const [session, setSession] = useState<Session | null>(null);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agents, setAgents] = useState<AgentsStatus | null>(null);

  useEffect(() => { document.title = "WorkPilot — AI Workplace Simulator"; }, []);

  // Poll the Agent Activity Monitor while an AI session is live.
  useEffect(() => {
    if (phase !== "events" || !session || session.mode !== "ai") return;
    let stop = false;
    const tick = () => api.agentsStatus().then(s => { if (!stop) setAgents(s); }).catch(() => {});
    tick();
    const id = window.setInterval(tick, 5000);
    return () => { stop = true; window.clearInterval(id); };
  }, [phase, session]);

  const start = async (options: StartOptions) => {
    setLoading(true); setError(null);
    try {
      const s = await api.start(options);
      setSession(s);
      setCurrentEvent(s.events[0] ?? null);
      setPhase("briefing");
    } catch (e) {
      setError((e as Error).message);
    } finally { setLoading(false); }
  };

  const begin = () => {
    if (!session) return;
    setCurrentEvent(session.events[0] ?? null);
    setPhase("events");
  };

  const onReplied = (s: Session, next: Event | null) => {
    setSession(s);
    setCurrentEvent(next);
  };

  const evaluate = async () => {
    if (!session) return;
    const res = await api.evaluate(session.id);
    setSession(res.session);
    setPhase("report");
  };

  const restart = () => {
    setSession(null); setCurrentEvent(null); setPhase("landing");
  };

  const openHistory = () => { setPrevPhase(phase); setPhase("history"); };

  const openSession = async (sid: string) => {
    try {
      const s = await api.get(sid);
      setSession(s);
      setPhase(s.report ? "report" : s.stage === "report" ? "landing" : "briefing");
    } catch (e) { setError((e as Error).message); }
  };

  const modeLabel = session
    ? (session.mode === "ai" ? "AI Simulation" : "DEMO MODE (fixed scenario)")
    : "";

  return (
    <div className="app">
      <header className="topbar">
        <span>🧭 WorkPilot</span>
        <span className="meta">
          {session
            ? `${modeLabel} · ${session.blueprint ? session.blueprint.scenario_title : "Launch Rescue"} · ${session.id}`
            : "AI-native adaptive workplace simulator"}
        </span>
        {session && session.mode === "ai" && <span className="meta">agents: <AgentsPill agents={agents} /></span>}
      </header>

      <main className="content">
        {phase === "landing" && (
          <Landing onStart={start} loading={loading} error={error} onHistory={openHistory} />
        )}
        {phase === "briefing" && session && (
          <Briefing briefing={session.briefing} onBegin={begin}
            mode={session.mode} context={session.blueprint} />
        )}
        {phase === "events" && session && (
          <Conversation
            session={session}
            currentEvent={currentEvent}
            onReplied={onReplied}
            onFinish={() => setPhase("plan")}
            agents={agents}
          />
        )}
        {phase === "plan" && session && (
          <PlanForm
            session={session}
            onSubmitted={(s) => setSession(s)}
            onEvaluate={evaluate}
            report={session.report}
          />
        )}
        {phase === "report" && session?.report && (
          <ReportView report={session.report} onRestart={restart} onHistory={openHistory} />
        )}
        {phase === "history" && (
          <HistoryView onBack={() => setPhase(prevPhase)} onOpen={openSession} />
        )}
      </main>
      <footer className="foot">
        WorkPilot is a fictional training simulation. Feedback is generated from this
        exercise only and does not predict real hiring success.
      </footer>
    </div>
  );
}

function AgentsPill({ agents }: { agents: AgentsStatus | null }) {
  if (!agents) return <em>loading…</em>;
  const healthy = Object.values(agents.agents).filter(a => a.status === "HEALTHY").length;
  const failed = Object.values(agents.agents).filter(a => a.status === "FAILED").length;
  return <em>{healthy} healthy{failed ? `, ${failed} failed` : ""}</em>;
}

import React, { useEffect, useState } from "react";
import { api } from "./api";
import type { Event, Report, Session } from "./types";
import { Briefing, Conversation, Landing, PlanForm, ReportView } from "./views/views";

type Phase = "landing" | "briefing" | "events" | "plan" | "report" | "empty";

export default function App() {
  const [phase, setPhase] = useState<Phase>("landing");
  const [session, setSession] = useState<Session | null>(null);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { document.title = "WorkPilot — Launch Rescue"; }, []);

  const start = async () => {
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/sessions", { method: "POST" });
      if (!res.ok) throw new Error("Could not start a session");
      const s: Session = await res.json();
      setSession(s);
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

  return (
    <div className="app">
      <header className="topbar">
        <span>🧭 WorkPilot</span>
        <span className="meta">
          {session ? `Session ${session.id} · ${phase}` : "Junior Operations Associate — Launch Rescue"}
        </span>
      </header>

      <main className="content">
        {phase === "landing" && (
          <Landing onStart={start} loading={loading} error={error} />
        )}
        {phase === "briefing" && session && (
          <Briefing briefing={session.briefing} onBegin={begin} />
        )}
        {phase === "events" && session && (
          <Conversation
            session={session}
            currentEvent={currentEvent}
            onReplied={onReplied}
            onFinish={() => setPhase("plan")}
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
          <ReportView report={session.report} onRestart={restart} />
        )}
        {phase === "empty" && (
          <div className="card center">
            <h2>Nothing here yet</h2>
            <p>Start a simulation to see your scenario.</p>
            <button className="btn primary" onClick={restart}>Start Simulation</button>
          </div>
        )}
      </main>
      <footer className="foot">
        WorkPilot is a fictional training simulation. Feedback is generated from this
        exercise only and does not predict real hiring success.
      </footer>
    </div>
  );
}

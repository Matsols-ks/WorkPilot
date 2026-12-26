import React, { useEffect, useState } from "react";
import { api, type StartProgress } from "./api";
import type {
  AgentsStatus, Event, Session, SessionAgentsStatus, SessionListItem, StartOptions, AgentTrace,
} from "./types";
import { Briefing, Conversation, HistoryView, Landing, PlanForm, ReportView } from "./views/views";
import { GuidedDemo } from "./views/GuidedDemo";
import {
  AGENT_KEYS, AgentKey, Inspector, OfficeScene, Sidebar, useAgentStates,
} from "./office";

type Phase = "landing" | "tour" | "setup" | "briefing" | "events" | "plan" | "report" | "history";

function entryPhase(): Phase {
  return window.location.hash === "#demo" ? "tour" :
    window.location.hash === "#simulation" ? "setup" : "landing";
}

export default function App() {
  const [phase, setPhase] = useState<Phase>(entryPhase);
  const [prevPhase, setPrevPhase] = useState<Phase>("landing");
  const [session, setSession] = useState<Session | null>(null);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [startProgress, setStartProgress] = useState<StartProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [agents, setAgents] = useState<AgentsStatus | null>(null);
  const [sessionStatus, setSessionStatus] = useState<SessionAgentsStatus | null>(null);
  const [traces, setTraces] = useState<AgentTrace[]>([]);
  const [sessionsList, setSessionsList] = useState<SessionListItem[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<AgentKey | null>(null);
  const [generating, setGenerating] = useState(false);
  const [streamingAgent, setStreamingAgent] = useState<AgentKey | null>(null);
  const [responding, setResponding] = useState(false);
  const [composing, setComposing] = useState(false);
  const [navOpen, setNavOpen] = useState(false);      // mobile sidebar drawer
  const [inspOpen, setInspOpen] = useState(false);    // mobile inspector panel

  useEffect(() => { document.title = "WorkPilot — AI Workplace Simulator"; }, []);

  const navigateEntry = (page: "landing" | "tour" | "setup") => {
    const hash = page === "tour" ? "#demo" : page === "setup" ? "#simulation" : "";
    window.history.pushState(null, "", window.location.pathname + window.location.search + hash);
    setError(null);
    setPhase(page);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handleHistory = () => {
      const match = window.location.hash.match(/^#session=([a-zA-Z0-9_-]+)$/);
      if (match) {
        api.get(match[1]).then(s => {
          setSession(s); setCurrentEvent(s.events[s.answered] ?? null);
          setPhase(s.report ? "report" : s.stage === "plan" ? "plan" : s.answered > 0 ? "events" : "briefing");
        }).catch(() => { setSession(null); setPhase("landing"); });
      } else {
        setSession(null); setCurrentEvent(null); setSessionStatus(null);
        setSelectedAgent(null); setPhase(entryPhase()); setError(null);
      }
    };
    window.addEventListener("popstate", handleHistory);
    return () => window.removeEventListener("popstate", handleHistory);
  }, []);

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

  // Current-session agent status ONLY — fetched when session state/turns progress
  // (avoids redundant 5s background polling while idle or mid-stream).
  useEffect(() => {
    if (!session || session.mode !== "ai" || !session.id) { setSessionStatus(null); setTraces([]); return; }
    if (generating) return;
    let stop = false;
    Promise.all([
      api.sessionAgentsStatus(session.id).catch(() => null),
      api.agentTraces(session.id).then(r => r.traces).catch(() => []),
    ]).then(([st, tr]) => {
      if (stop) return;
      if (st) setSessionStatus(st);
      setTraces(tr);
    });
    return () => { stop = true; };
  }, [session?.id, session?.mode, session?.stage, session?.answered, phase, generating]);

  // Global monitor only for the landing screen (before any session exists).
  useEffect(() => {
    if (session || phase !== "landing") return;
    api.agentsStatus().then(setAgents).catch(() => {});
  }, [phase, session]);

  const start = async (options: StartOptions) => {
    setLoading(true); setError(null); setStartProgress(null);
    try {
      const s = options.mode === "ai" ? await api.startStream(options, setStartProgress) : await api.start(options);
      setSession(s);
      setCurrentEvent(s.events[0] ?? null);
      setPhase("briefing");
      setNavOpen(false);
    } catch (e) {
      setError((e as Error).message);
    } finally { setLoading(false); setStartProgress(null); }
  };

  const begin = () => {
    if (!session) return;
    setCurrentEvent(session.events[0] ?? null);
    setPhase("events");
  };

  const retry = async () => {
    if (!session) return;
    setGenerating(true); setError(null);
    const turn = session.conv_plan?.turns.find(t => t.turn === session.events.length + 1);
    setStreamingAgent(turn ? (turn.stakeholder + "_agent" as AgentKey) : null);
    try {
      const res = await api.retry(session.id);
      setSession(res.session);
      setCurrentEvent(res.next_event);
    } catch (e) {
      setError((e as Error).message);
    } finally { setGenerating(false); setStreamingAgent(null); setResponding(false); }
  };

  const evaluate = async () => {
    if (!session) return;
    setGenerating(true); setError(null); setStreamingAgent("evaluator_agent");
    try {
      const res = await api.evaluate(session.id);
      setSession(res.session);
      setPhase("report");
    } catch (e) {
      setError((e as Error).message);
    } finally { setGenerating(false); setStreamingAgent(null); }
  };

  const restart = () => {
    setError(null);
    setSession(null); setCurrentEvent(null); setSessionStatus(null);
    setTraces([]); setSelectedAgent(null); setStreamingAgent(null); navigateEntry("landing");
  };

  const newSimulation = () => {
    setSession(null); setCurrentEvent(null); setSessionStatus(null);
    setTraces([]); setSelectedAgent(null); setStreamingAgent(null);
    setNavOpen(false); setInspOpen(false); navigateEntry("setup");
  };

  const openHistory = () => { setPrevPhase(phase); setPhase("history"); setNavOpen(false); };

  const openSession = async (sid: string) => {
    setError(null);
    try {
      const s = await api.get(sid);
      setSession(s);
      setCurrentEvent(s.events[s.answered] ?? null);
      setPhase(s.report ? "report" : s.stage === "plan" ? "plan" : s.answered > 0 ? "events" : "briefing");
      setNavOpen(false);
    } catch (e) { setError((e as Error).message); }
  };

  const currentStakeholder = currentEvent?.agent?.replace("_agent", "") ?? (currentEvent?.speaker?.toLowerCase().includes("manager") ? "manager"
    : currentEvent?.speaker?.toLowerCase().includes("teammate") ? "teammate"
    : currentEvent?.speaker?.toLowerCase().includes("client") ? "client" : null);
  const activeSpeakerKey: AgentKey | null = generating && streamingAgent && (responding || phase === "plan")
    ? streamingAgent
    : phase === "events" && currentStakeholder
      ? (`${currentStakeholder}_agent` as AgentKey)
      : phase === "briefing" ? "scenario_director"
      : phase === "report" ? "evaluator_agent" : null;
  const states = useAgentStates(session, sessionStatus, generating, currentStakeholder, streamingAgent, responding);
  const incoming = generating && responding;
  const turn = (session?.answered ?? 0) + (incoming ? 2 : 1);
  const intent = session?.conv_plan?.turns.find(t => t.turn === turn)?.intent ?? "";
  const context = incoming ? intent : [intent, currentEvent?.text, currentEvent?.prompt].join(" ");
  const urgent = /\b(urgent|critical|immediately|blocker|outage|escalat\w*|p[01])\b/i.test(context);
  const visit = activeSpeakerKey === "manager_agent" && turn > 1 &&
    (/\b(approval|approve|brief|recommend\w*|decision|trade.off|priorit\w*|escalat\w*|report|choose)\b/i.test(context)
      || !!currentEvent?.assesses?.includes("prioritisation"));
  const replying = phase === "events" && (composing || generating) && !responding;
  useEffect(() => { window.scrollTo(0, 0); }, [phase]);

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

  const welcome = phase === "landing" || phase === "tour";
  const simulationPage = ["setup", "briefing", "events", "plan"].includes(phase);
  return (
    <div className="wo-app">
      <header className="wo-topbar">
        {!welcome && <button className="wo-burger" aria-label="Open navigation" onClick={() => setNavOpen(v => !v)}><span aria-hidden="true">☰</span></button>}
        <span className="wo-brand"><svg width="39" height="36" viewBox="0 0 42 36" aria-hidden="true"><path fill="#087f79" d="M1 31 17 3l6 10-5 9-2-4-7 13Z"/><path fill="#102f48" d="m13 31 15-26 14 26H31l-4-9-5 9Z"/></svg>WorkPilot</span>
        {welcome ? <nav className="entry-nav">
          <button aria-current={phase==="landing"?"page":undefined} onClick={()=>navigateEntry("landing")}>Home</button>
          <button aria-current={phase==="tour"?"page":undefined} onClick={()=>navigateEntry("tour")}>Demo</button>
          <button onClick={()=>navigateEntry("setup")}>Simulation</button>
          <button aria-label="View simulation history" onClick={openHistory}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v6l3 2"/></svg>History</button>
        </nav> : <span className="wo-top-meta">
          {session
            ? `${session.mode === "ai" ? `AI Simulation (${session.speed_mode === "fast" ? "Fast" : "Full"})` : "DEMO MODE (fixed scenario)"} · ${session.blueprint ? session.blueprint.scenario_title : "Launch Rescue"} · ${session.id}`
            : "AI workplace simulator"}
        </span>}
        {!welcome && <button className="wo-burger inspector-toggle" aria-label="Open inspector" onClick={() => setInspOpen(v => !v)}><span aria-hidden="true">◎</span> Agents</button>}
      </header>
      <div data-phase={phase} className={`wo-layout ${welcome ? "welcome-layout" : ""} ${simulationPage ? "simulation-layout" : ""} ${navOpen ? "nav-open" : ""} ${inspOpen ? "insp-open" : ""}`}>
        <div className="wo-scrim" onClick={() => { setNavOpen(false); setInspOpen(false); }} />
        {simulationPage && <OfficeScene selected={selectedAgent} onSelect={setSelectedAgent} states={states}
          activeSpeakerKey={activeSpeakerKey} session={session} cue={{visit, urgent, turn, replying}} />}
        {!welcome && <Sidebar sessions={sessionsList} currentSid={session?.id ?? null}
                 onOpenSession={openSession} onNew={newSimulation} onHistory={openHistory}
                 status={sessionStatus} selectedAgent={selectedAgent}
                 onSelectAgent={(k) => { setSelectedAgent(k); setNavOpen(false); }} />}
        <main className="wo-center">
          {session && phase !== "landing" && (
            <div className="wo-progress">
              <div className="wo-progress-bar">
                <div className="wo-progress-fill" style={{
                  width: `${Math.round(((session.answered) / Math.max(session.total ?? 5, 1)) * 100)}%`,
                }} />
                <span>{session.answered}/{session.total ?? 5} turns answered</span>
              </div>
            </div>
          )}
          {phase === "landing" && (
            <Landing onStart={start} loading={loading} error={error} onHistory={openHistory}
                     onDemo={() => navigateEntry("tour")}
                     onSimulation={() => navigateEntry("setup")} progress={startProgress} />
          )}
          {phase === "setup" && <Landing setupOnly onStart={start} loading={loading} error={error}
            onHistory={openHistory} onDemo={() => navigateEntry("tour")} onSimulation={() => {}}
            onBack={restart} progress={startProgress} />}
          {phase === "tour" && <GuidedDemo onExit={() => navigateEntry("landing")}
            onStart={() => navigateEntry("setup")}
            loading={loading} error={error}
            onFixedDemo={() => { void start({ mode: "demo" }); }} />}
          {phase === "briefing" && session && (
            <Briefing briefing={session.briefing} onBegin={begin}
                      mode={session.mode} speedMode={session.speed_mode} context={session.blueprint} />
          )}
          {phase === "events" && session && (
            <Conversation key={session.id} session={session} currentEvent={currentEvent}
                          onReplied={(s, next) => { setSession(s); setCurrentEvent(next); }}
                          onSessionPatch={(s) => setSession(s)}
                          onStreamingAgent={(ak) => setStreamingAgent((ak as AgentKey | null))}
                          onStreamingResponse={setResponding}
                          onComposing={setComposing}
                          onRetry={retry} onBusy={(busy) => { setGenerating(busy); if (!busy) setResponding(false); }}
                          retrying={generating} retryError={error}
                          onFinish={() => setPhase("plan")} />
          )}
          {phase === "plan" && session && (
            <PlanForm key={session.id} session={session}
                      onSubmitted={(s) => setSession(s)}
                      onEvaluate={evaluate}
                      externalError={error}
                      report={session.report} />
          )}
          {phase === "report" && session?.report && (
            <ReportView report={session.report} onRestart={restart} onHistory={openHistory} />
          )}
          {phase === "history" && (
            <HistoryView onBack={() => setPhase(prevPhase)} onOpen={openSession} />
          )}
        </main>
        {!welcome && <Inspector session={session} status={sessionStatus} traces={traces}
                   states={states} selected={selectedAgent} onSelect={setSelectedAgent}
                   generating={generating} events={session?.events ?? []}
                   currentEvent={phase === "events" ? currentEvent : null}
                   onRetry={retry} onFocusReply={focusReply} />}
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

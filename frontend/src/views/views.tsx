import React, { useEffect, useState } from "react";
import Trail from "../Trail";
import type {
  AgentsStatus, Briefing, Event, HistoryEntry, LuxorResult, Plan, PlanTask,
  Report, ScenarioContext, Session, SpeedMode, StartOptions,
} from "../types";
import { DIFFICULTIES, INDUSTRIES, ROLES, SCENARIO_TYPES, isAiReport } from "../types";
import { api, type LlmStatusInfo, type StreamStartMeta, type StartProgress } from "../api";
import { AGENT_GUIDE, AGENT_ORDER } from "../agentGuide";

// ---------- Landing (selectors + AI vs Demo) ----------
export function Landing({ onStart, loading, error, onHistory, onDemo, onSimulation, onBack, setupOnly = false, progress }: {
  onStart: (options: StartOptions) => void;
  loading: boolean;
  error: string | null;
  onHistory: () => void;
  onDemo: () => void;
  onSimulation: () => void;
  onBack?: () => void;
  setupOnly?: boolean;
  progress: StartProgress | null;
}) {
  const [startKind, setStartKind] = useState<"demo" | "ai" | null>(null);
  const [speedMode, setSpeedMode] = useState<SpeedMode>("fast");
  const [role, setRole] = useState(ROLES[0]);
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES[1]);
  const [stype, setStype] = useState(SCENARIO_TYPES[7]);
  const [llm, setLlm] = useState<LlmStatusInfo | null>(null);

  useEffect(() => {
    api.llmStatus().then(setLlm).catch(() => setLlm(null));
  }, []);

  const activeModels = llm?.models ? llm.models[speedMode] : null;
  const launch = () => {
    setStartKind("ai");
    onStart({ mode: "ai", speed_mode: speedMode, role, industry, difficulty, scenario_type: stype });
  };
  const difficultyNotes: Record<string, string> = {
    beginner: "Guided challenge with clear objectives and space to ask questions.",
    intermediate: "A realistic workday with competing priorities and stakeholder needs.",
    "high pressure": "Time-sensitive decisions, ambiguity, and escalation risk.",
  };
  const scenarioNotes: Record<string, string> = {
    "customer escalation": "Address a customer concern while aligning an internal response.",
    "missed deadline": "Reset expectations and recover a delivery plan after a slip.",
    "budget reduction": "Reprioritise work as available budget or capacity changes.",
    "team conflict": "Bring different viewpoints together around a workable decision.",
    "unexpected technical blocker": "Protect delivery when a critical technical issue emerges.",
    "vendor failure": "Manage delivery risk when an external partner misses a commitment.",
    "scope change": "Assess a new request against impact, time, and current commitments.",
    "operational incident": "Coordinate a calm, structured response to a live issue.",
  };

  return (
    <div className={setupOnly ? "card simulation-setup" : "card center landing-card"}>
      {!setupOnly && <>
      <div className="summit">
        <Trail/>
        <div className="summit-copy">
        <span className="kicker">AI workplace simulator</span>
        <h1>Practice today.<br /><em>Lead tomorrow.</em></h1>
        <p>Step into a virtual office, work with AI teammates, and see how you handle tough decisions.</p>
        <div className="hero-actions">
          <button className="btn primary" disabled={loading} onClick={onSimulation}>Open simulation <span aria-hidden="true">→</span></button>
          <button className="btn ghost" disabled={loading} onClick={onDemo}><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="1.5"/><path fill="currentColor" d="M8 6l6 4-6 4Z"/></svg>Try interactive demo</button>
        </div>
        {loading && startKind === "ai" && <GenerationProgress progress={progress} />}
        {error && <div className="alert error" role="alert">{error}</div>}
        {llm && !llm.connected && <p className="hero-note">Live AI is unavailable. Explore the interactive demo or open settings for connection details.</p>}
        </div>
      </div>
      <section className="pathway">
        <h2>How it works</h2>
        <div>{[
          ["Choose a challenge","Pick a role, difficulty, and scenario. Read your brief and set priorities.","M4 8h24v18H4z M11 8V4h10v4 M4 14q12 6 24 0 M16 15v5"],
          ["Work with your team","Respond to your manager, teammate, and client as the situation changes.","M4 5h19v13H11l-6 5V5 M24 12h4v15l-5-4h-8v-4 M10 11h7"],
          ["Review your skills","See how your decisions affected the outcome and what to practice next.","M5 27h23 M8 22v-6 M16 22V11 M24 22V5"]
        ].map(([title,body,d],i)=><article key={title}><div><svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d={d}/></svg></div><small>STEP 0{i+1}</small><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>

      <details className="landing-guide"><summary>Meet the five agents <span>Roles and contributions</span></summary>
        <div className="guide-list">{AGENT_ORDER.map(k => <div key={k}><strong>{AGENT_GUIDE[k].name}</strong><small>{AGENT_GUIDE[k].role} · {AGENT_GUIDE[k].when}</small><p>{AGENT_GUIDE[k].contribution}</p></div>)}</div>
      </details>
      </>}
      {setupOnly && <>
      <div className="setup-intro"><span className="eyebrow">WORKPLACE SIMULATION</span><h1>Prepare your simulation</h1>
        <p>Choose your workplace challenge and start when you are ready.</p>
      </div>
      <div className="simulation-settings">
      <div className="panel setup-panel">
        <div className="setup-heading"><div><span className="eyebrow">YOUR NEXT CHALLENGE</span><h2>Simulation settings</h2></div><span className="live-tag">LIVE AI</span></div>
        {llm && (
          <p className="meta">
            {llm.connected
              ? `LLM configured (${activeModels ? `${activeModels.scenario} / ${activeModels.stakeholder}` : `model: ${llm.model}`}). Every scenario and stakeholder message is generated live.`
              : `AI mode unavailable: ${llm.note}`}
          </p>
        )}
        <div className="wo-speed-row" role="group" aria-label="Simulation speed mode">
          <button
            type="button"
            className={"wo-speed-btn" + (speedMode === "fast" ? " active" : "")}
            onClick={() => setSpeedMode("fast")}
            disabled={loading}
          >
            <strong><span className="mode-index">01</span> Fast Mode</strong>
            <span>Low-latency streaming · 5 concise turns · full evaluation</span>
          </button>
          <button
            type="button"
            className={"wo-speed-btn" + (speedMode === "full" ? " active" : "")}
            onClick={() => setSpeedMode("full")}
            disabled={loading}
          >
            <strong><span className="mode-index">02</span> Full Mode</strong>
            <span>Richer scenario · detailed dialogue · deeper evaluation</span>
          </button>
        </div>
        <div className="grid2">
          <div>
            <label>Job role</label>
            <select value={role} onChange={e => setRole(e.target.value)}>
              {ROLES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label>Industry</label>
            <select value={industry} onChange={e => setIndustry(e.target.value)}>
              {INDUSTRIES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label>Difficulty</label>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)}>
              {DIFFICULTIES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label>Scenario type</label>
            <select value={stype} onChange={e => setStype(e.target.value)}>
              {SCENARIO_TYPES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>
        <div className="choice-context" aria-live="polite">
          <div><span className="choice-symbol">{difficulty === "beginner" ? "01" : difficulty === "intermediate" ? "02" : "03"}</span><span><strong>{difficulty.replace(/\b\w/g, c => c.toUpperCase())} level</strong><small>{difficultyNotes[difficulty]}</small></span></div>
          <div><span className="choice-symbol">↗</span><span><strong>{stype.replace(/\b\w/g, c => c.toUpperCase())}</strong><small>{scenarioNotes[stype]}</small></span></div>
        </div>
        <div className="selection-note">
          {speedMode === "fast"
            ? "Fast Mode optimizes prompts, token budgets, and streaming for immediate stakeholder replies."
            : "Full Mode generates extended scenarios (5–7 turns), richer stakeholder replies, and higher-reasoning evaluation."}
        </div>
        <button className="btn primary start-button" disabled={loading || (llm ? !llm.connected : false)} onClick={launch}>
          {loading && startKind === "ai" ? "Preparing simulation…" : "Start with these settings"}
        </button>
        {llm && !llm.connected && (
          <p className="note">Start the Demo Mode below, or configure LLM_API_KEY on the server.</p>
        )}
      </div>

      </div>
      {loading && <div className="setup-progress"><GenerationProgress progress={progress} /></div>}
      {error && <div className="alert error" role="alert">{error}</div>}
      <button className="btn ghost" onClick={onBack} disabled={loading}>Back to home</button>
      </>}
    </div>
  );
}

function GenerationProgress({ progress }: { progress: StartProgress | null }) {
  const [started] = useState(() => Date.now());
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [started]);
  return <div className="generation-progress" role="status" aria-live="polite">
    <span className="progress-spinner" aria-hidden="true" />
    <div><strong>{progress?.title ?? "Connecting to scenario preparation"}</strong><small>{progress?.detail ?? "Waiting for the server to accept your request."}</small></div>
    <span className="elapsed">{seconds}s elapsed</span>
  </div>;
}

// ---------- Briefing ----------
export function Briefing({ briefing, onBegin, mode, speedMode, context }: {
  briefing: Briefing; onBegin: () => void; mode: "demo" | "ai"; speedMode?: SpeedMode; context: ScenarioContext | null;
}) {
  return (
    <div className="card briefing-card">
      <span className="eyebrow">SIMULATION BRIEFING · STEP 01</span><h1>Here’s the situation.</h1>
      <p className="meta">
        <span className={"badge " + (mode === "ai" ? "ok" : "warn")}>
          {mode === "ai" ? "AI SIMULATION — generated live by the Scenario Director" : "DEMO MODE — fixed deterministic scenario"}
        </span>
        {mode === "ai" && (
          <>{" "}<span className="badge">{speedMode === "fast" ? "FAST MODE" : "FULL MODE"}</span></>
        )}
      </p>
      <div className="panel">
        <div className="meta">{briefing.company} · {briefing.product}</div>
        <strong>{briefing.role} — {briefing.scenario}</strong>
        <pre className="briefing-text">{briefing.text}</pre>
        <div className="meta">— {briefing.manager}</div>
      </div>
      {context && <ScenarioPanel context={context} />}
      <button className="btn primary" onClick={onBegin}>Begin conversation</button>
    </div>
  );
}

// ---------- Scenario context panel ----------
export function ScenarioPanel({ context }: { context: ScenarioContext }) {
  const t = context.timeline;
  const relation = t?.deadline_relation === "same" ? "Recovery and SLA deadlines coincide."
    : t?.deadline_relation === "recovery_before_sla" ? "Recovery target is before the SLA breach."
    : "Recovery target is after the SLA breach.";
  const clock = (value: string) => value.replace("T", " ");
  return (
    <div className="panel small scenario-context">
      <strong>Scenario context</strong>
      <p className="meta">{context.company} ({context.industry}) · {context.job_role} ·
        difficulty: {context.difficulty} · type: {context.scenario_type}</p>
      <p>{context.central_problem}</p>
      <ul>
        {context.constraints.map((c, i) => <li key={i}>{c}</li>)}
      </ul>
      <p className="meta">Deadline: {context.key_deadline}</p>
      {t && <div className="timeline-facts">
        <strong>Scenario timeline · {t.timezone}</strong>
        <dl><dt>Incident began</dt><dd>{clock(t.incident_started_at)}</dd>
          <dt>Current scenario time</dt><dd>{clock(t.current_time)}</dd>
          <dt>SLA breach</dt><dd>{clock(t.sla_deadline)} · {t.sla_minutes_remaining} min left</dd>
          <dt>Recovery target</dt><dd>{clock(t.recovery_deadline)} · {t.recovery_minutes_remaining} min left</dd></dl>
        <p>{relation} {t.deadline_relationship}</p><p><strong>Business impact</strong> · {t.business_impact}</p>
      </div>}
      <p className="meta">Stakeholders: {context.manager} (manager) · {context.teammate} (teammate) · {context.client} (client)</p>
      <p className="meta">Final deliverable: {context.final_deliverable}</p>
    </div>
  );
}

// ---------- Agent Activity panel ----------
export function AgentActivity({ status, compact }: { status: AgentsStatus | null; compact?: boolean }) {
  if (!status) return <div className="panel small"><p className="meta">Agent status unavailable.</p></div>;
  const color = (s: string) =>
    s === "HEALTHY" ? "ok" : s === "FAILED" ? "error" : s === "CONFIGURED" ? "warn" : "";
  return (
    <div className="panel small agent-activity" aria-live="polite">
      <strong>Agent activity</strong>
      <p className="meta">Model: {status.model ?? "none configured"} ·
        evaluator: {status.evaluator_model ?? "—"} ·
        LLM {status.llm_configured ? "configured" : "NOT CONFIGURED"}</p>
      {!compact && <p className="meta">Status legend: HEALTHY (last call ok) · CONFIGURED (no successful call yet) · FAILED · NOT CONFIGURED</p>}
      <ul className="agent-list">
        {Object.entries(status.agents).map(([name, a]) => (
          <li key={name}>
            <span className={"badge " + color(a.status)}>{a.status}</span> {name}
            {a.last_latency_ms != null && <span className="meta"> · {a.last_latency_ms} ms · retries {a.last_retries}</span>}
            {a.last_error && <div className="meta bad-text">{a.last_error}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Conversation (workplace chat, adaptive + progressive streaming) ----------
export function Conversation({ session, currentEvent, onReplied, onFinish, onRetry, onBusy, onStreamingAgent, onStreamingResponse, onComposing, onSessionPatch, retrying, retryError }: {
  session: Session;
  currentEvent: Event | null;
  onReplied: (session: Session, next: Event | null) => void;
  onFinish: () => void;
  retrying?: boolean;
  retryError?: string | null;
  onRetry?: () => void;
  onBusy?: (busy: boolean) => void;
  onStreamingAgent?: (agentKey: string | null) => void;
  onStreamingResponse?: (responding: boolean) => void;
  onComposing?: (active: boolean) => void;
  onSessionPatch?: (s: Session) => void;
}) {
  const total = session.total ?? session.events.length;
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingReply, setPendingReply] = useState<string | null>(null);
  const [streamMeta, setStreamMeta] = useState<StreamStartMeta | null>(null);
  const [streamText, setStreamText] = useState("");
  const composing = !!text.trim() && !busy && !!currentEvent;
  useEffect(() => {
    onComposing?.(composing);
    return () => onComposing?.(false);
  }, [composing, onComposing]);

  const awaitingGeneration = session.mode === "ai" && session.answered < total &&
    (!currentEvent || (session.responses ?? []).some(r => r.event_id === currentEvent.id));
  if (awaitingGeneration) {
    return <div className="card"><h2>Your reply was saved</h2>
      <p>The next stakeholder response still needs to be generated. Retry to continue from your saved reply.</p>
      {retryError && <div className="alert error" role="alert">{retryError}</div>}
      <button className="btn primary" onClick={onRetry} disabled={retrying}>{retrying ? "Generating response…" : "Retry stakeholder response"}</button>
    </div>;
  }
  if (!currentEvent) {
    return (
      <div className="card center">
        <h2>Conversations complete</h2>
        <p>You answered all {total} messages. Next: your recovery plan.</p>
        <button className="btn primary" onClick={onFinish}>Continue to recovery plan</button>
      </div>
    );
  }

  const reply = async () => {
    const trimmed = text.trim();
    if (!trimmed) { setError("Write a reply before sending."); return; }
    setBusy(true); setError(null); setPendingReply(trimmed);
    setStreamMeta(null); setStreamText("");
    onBusy?.(true);
    try {
      await api.respondStream(session.id, currentEvent.id, trimmed, {
        onStart: (meta) => {
          setStreamMeta(meta);
          onStreamingAgent?.(meta.agent);
        },
        onDelta: (chunk) => {
          onStreamingResponse?.(true);
          setStreamText(prev => prev + chunk);
        },
        onReset: () => {
          onStreamingResponse?.(false);
          setStreamText("");
        },
        onDone: (res) => {
          setText("");
          setPendingReply(null);
          setStreamMeta(null);
          setStreamText("");
          onStreamingAgent?.(null);
          onReplied(res.session, res.next_event);
        },
        onError: (msg, partialSession) => {
          setPendingReply(null);
          setStreamMeta(null);
          setStreamText("");
          onStreamingAgent?.(null);
          if (partialSession) onSessionPatch?.(partialSession);
          setError(msg);
        },
      });
    } catch (e) {
      setPendingReply(null);
      setStreamMeta(null);
      setStreamText("");
      onStreamingAgent?.(null);
      setError((e as Error).message);
    } finally { setBusy(false); onBusy?.(false); }
  };

  const respMap: Record<string, string> = {};
  for (const r of session.responses ?? []) respMap[r.event_id] = r.text;

  return (
    <div className="chat-layout single">
      <div className="card chat-main">
        <div className="progress" role="progressbar">
          Message {session.answered + 1} of {total}
          {session.mode === "ai" && (
            <span className="meta"> · {session.speed_mode === "fast" ? "Fast Mode" : "Full Mode"}</span>
          )}
          <span className="meter"><span style={{ width: `${(session.answered / Math.max(total, 1)) * 100}%` }} /></span>
        </div>
        <div className="current-objective"><span className="eyebrow">CURRENT OBJECTIVE</span><strong>{currentEvent.prompt}</strong></div>
        {session.answered > 0 && <details key={currentEvent.id} className="conversation-history">
          <summary>Earlier exchanges ({session.answered})</summary>
        {session.events.slice(0, session.answered).map(ev => (
          <React.Fragment key={ev.id}>
            <div className="message other">
              <div className="who">{ev.speaker} <span className="meta">· {ev.channel}</span></div>
              <p>{ev.text}</p>
            </div>
            {respMap[ev.id] && (
              <div className="message self">
                <div className="who">You <span className="meta">· reply</span></div>
                <p>{respMap[ev.id]}</p>
              </div>
            )}
          </React.Fragment>
        ))}
        </details>}
        <div className={"message other" + (busy ? "" : " active-msg")}>
          <div className="who">{currentEvent.speaker} <span className="meta">· {currentEvent.channel}</span></div>
          <p>{currentEvent.text}</p>
        </div>
        {pendingReply && (
          <div className="message self">
            <div className="who">You <span className="meta">· reply</span></div>
            <p>{pendingReply}</p>
          </div>
        )}
        {busy && (
          <div className="message other streaming active-msg" aria-live="polite">
            <div className="who">
              {streamMeta ? streamMeta.speaker : (session.mode === "ai" ? "Next stakeholder" : currentEvent.speaker)}
              <span className="meta"> · typing</span>
              <span className="wo-typing-dots" aria-hidden="true"><span /><span /><span /></span>
            </div>
            {streamText ? (
              <p className="wo-stream-text">{streamText}<span className="wo-stream-cursor" aria-hidden="true" /></p>
            ) : (
              <p className="meta">{session.mode === "ai" ? "Preparing response…" : "…"}</p>
            )}
          </div>
        )}
        {error && <div className="alert error" role="alert">{error}</div>}
        {error && session.mode === "ai" && onRetry && (
          <button className="btn" onClick={onRetry} disabled={busy}>Retry agent generation (your answer is kept)</button>
        )}
        <div className="wo-composer">
          <div className="wo-composer-head">
            <span className="wo-mention-pill">@{currentEvent.speaker.split(" (")[0]}</span>
            <label className="prompt" htmlFor="reply">Your reply</label>
          </div>
          <textarea id="reply" value={text} onChange={e => setText(e.target.value)}
            rows={3} placeholder={`Reply to ${currentEvent.speaker.split(" (")[0]}…`} disabled={busy} />
          <div className="wo-composer-foot">
            <span className="meta">Be concrete about owners, timelines, and trade-offs.</span>
            <button className="btn primary" onClick={reply} disabled={busy}>
              {busy ? (session.mode === "ai" ? "Stakeholder responding…" : "Sending…") : "Send reply"}
            </button>
          </div>
        </div>
        {session.blueprint && <details className="context-disclosure"><summary>Scenario constraints and timeline</summary><ScenarioPanel context={session.blueprint} /></details>}
      </div>
    </div>
  );
}

// ---------- Plan form (structured) + Luxor result ----------
const emptyTask = (): PlanTask => ({ title: "", owner: "", deadline: "", priority: "high", depends_on: [] });

const draftPlan = (): Plan => ({
  launch_date: "2026-12-23",
  tasks: [
    { title: "Fix migration script (blocker)", owner: "Dev", deadline: "2026-12-18", priority: "high", depends_on: [] },
    { title: "Re-run QA on migration", owner: "Dev", deadline: "2026-12-20", priority: "high", depends_on: ["Fix migration script (blocker)"] },
    { title: "Brief Halvorsen on status", owner: "Me", deadline: "2026-12-16", priority: "medium", depends_on: [] },
  ],
  stakeholder_communication: true,
  risk_note: "",
});

const cleanDeliverableTitle = (raw: string, maxLen = 72): string => {
  const s = (raw || "").trim().replace(/\s+/g, " ");
  if (!s) return "Resolve critical action item";
  if (s.length <= maxLen) return s.replace(/[.,;:\s]+$/, "");
  const cut = s.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  const wordCut = lastSpace > 24 ? cut.slice(0, lastSpace) : cut;
  const cleaned = wordCut.replace(/(?:,|\band\b|\bor\b|\bwith\b|\bto\b|\bfor\b|[.,;:\s])+$/i, "").trim();
  return cleaned || wordCut.trim();
};

const draftPlanFor = (session: Session): Plan => {
  if (session.mode === "ai" && session.blueprint) {
    const alignTitle = `Align stakeholders (${session.blueprint.manager} & ${session.blueprint.client})`;
    const deliverableTitle = cleanDeliverableTitle(session.blueprint.final_deliverable);
    return {
      launch_date: session.blueprint.timeline?.recovery_deadline.slice(0, 10) ?? "",
      tasks: [
        {
          title: alignTitle,
          owner: "Me",
          deadline: "",
          priority: "high",
          depends_on: [],
        },
        {
          title: deliverableTitle === alignTitle ? `${deliverableTitle} (final deliverable)` : deliverableTitle,
          owner: session.blueprint.teammate || "Me",
          deadline: "",
          priority: "high",
          depends_on: [alignTitle],
        },
      ],
      stakeholder_communication: true,
      risk_note: "",
    };
  }
  return draftPlan();
};

const wouldCreateCycle = (tasks: PlanTask[], taskIdx: number, candidateDepTitle: string): boolean => {
  const targetTitle = tasks[taskIdx]?.title;
  if (!targetTitle || !candidateDepTitle) return false;
  if (candidateDepTitle === targetTitle) return true;
  const byTitle = new Map<string, string[]>();
  for (const t of tasks) {
    if (t.title) byTitle.set(t.title, t.depends_on || []);
  }
  const visited = new Set<string>();
  const stack = [candidateDepTitle];
  while (stack.length > 0) {
    const cur = stack.pop()!;
    if (cur === targetTitle) return true;
    if (visited.has(cur)) continue;
    visited.add(cur);
    for (const next of byTitle.get(cur) || []) {
      if (!visited.has(next)) stack.push(next);
    }
  }
  return false;
};

export function PlanForm({ session, onSubmitted, onEvaluate, report, externalError }: {
  session: Session;
  onSubmitted: (session: Session, lux: LuxorResult) => void;
  onEvaluate: () => void;
  report: Report | null;
  externalError?: string | null;
}) {
  const [plan, setPlan] = useState<Plan>(session.plan ?? draftPlanFor(session));
  const [busy, setBusy] = useState<"submit" | "eval" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const lux = session.luxor_result;

  const setTask = (i: number, patch: Partial<PlanTask>) => {
    const oldTitle = plan.tasks[i]?.title;
    const newTitle = patch.title;
    const tasks = plan.tasks.map((t, idx) => {
      if (idx === i) return { ...t, ...patch };
      if (newTitle !== undefined && oldTitle && newTitle !== oldTitle && t.depends_on.includes(oldTitle)) {
        return { ...t, depends_on: t.depends_on.map(d => d === oldTitle ? newTitle : d) };
      }
      return t;
    });
    setPlan({ ...plan, tasks });
  };

  const submit = async () => {
    setBusy("submit"); setError(null);
    try {
      const res = await api.submitPlan(session.id, plan);
      onSubmitted(res.session, res.luxor_result);
    } catch (e) { setError((e as Error).message); } finally { setBusy(null); }
  };

  const evaluate = async () => {
    setBusy("eval"); setError(null);
    try { await onEvaluate(); } catch (e) { setError((e as Error).message); } finally { setBusy(null); }
  };

  return (
    <div className="card">
      <h2>{session.mode === "ai" ? "Action & Recovery Plan" : "Launch Recovery Plan"}</h2>
      <p className="meta">
        {session.mode === "ai" && session.blueprint
          ? `Deliverable: ${session.blueprint.final_deliverable} — validated in the sandbox.`
          : "Structured plan — the sandbox will check owners, deadlines, priorities, dependencies and schedule consistency."}
      </p>

      <label>{session.mode === "ai" ? "Target completion / launch date" : "Launch date"}</label>
      {session.blueprint?.timeline && <p className="meta">Scenario recovery target: {session.blueprint.timeline.recovery_deadline} ({session.blueprint.timeline.timezone}). Set task dates to fit your plan.</p>}
      <input type="date" value={plan.launch_date}
        onChange={e => setPlan({ ...plan, launch_date: e.target.value })} />

      {plan.tasks.map((t, i) => (
        <fieldset className="task" key={i}>
          <legend>Task {i + 1}</legend>
          <label>What needs doing?</label>
          <input value={t.title} onChange={e => setTask(i, { title: e.target.value })}
            placeholder="e.g. Fix migration script (blocker)" />
          <div className="grid2">
            <div>
              <label>Owner</label>
              <input value={t.owner} onChange={e => setTask(i, { owner: e.target.value })}
                placeholder="Who owns it?" />
            </div>
            <div>
              <label>Deadline</label>
              <input type="date" value={t.deadline}
                onChange={e => setTask(i, { deadline: e.target.value })} />
            </div>
          </div>
          <label>Priority</label>
          <select value={t.priority} onChange={e => setTask(i, { priority: e.target.value as PlanTask["priority"] })}>
            <option value="high">high</option><option value="medium">medium</option><option value="low">low</option>
          </select>
          <label>Depends on (must finish before this task)</label>
          {plan.tasks.filter(o => o.title !== t.title).length === 0 && (
            <p className="meta">No other tasks to depend on yet.</p>
          )}
          {plan.tasks.map((o, j) => {
            if (!o.title || j === i) return null;
            const checked = t.depends_on.includes(o.title);
            const cycleBlocked = !checked && wouldCreateCycle(plan.tasks, i, o.title);
            const dateConflict = checked && o.deadline && t.deadline && o.deadline >= t.deadline;
            return (
              <label className="check" key={j}>
                <input type="checkbox" checked={checked} disabled={cycleBlocked}
                  onChange={e => {
                    const deps = e.target.checked
                      ? [...t.depends_on, o.title]
                      : t.depends_on.filter(d => d !== o.title);
                    setTask(i, { depends_on: deps });
                  }} />{" "}
                {o.title}
                {cycleBlocked && <span className="meta"> (blocked: circular dependency)</span>}
                {dateConflict && <span className="bad-text"> (due {o.deadline} — must be before {t.deadline})</span>}
              </label>
            );
          })}
        </fieldset>
      ))}
      <button className="btn ghost" onClick={() => setPlan({ ...plan, tasks: [...plan.tasks, emptyTask()] })}>
        + Add task
      </button>
      {plan.tasks.length > 1 && (
        <button className="btn ghost" onClick={() => setPlan({ ...plan, tasks: plan.tasks.slice(0, -1) })}>
          − Remove last task
        </button>
      )}

      <label className="check">
        <input type="checkbox" checked={plan.stakeholder_communication}
          onChange={e => setPlan({ ...plan, stakeholder_communication: e.target.checked })} />
        Plan includes briefing stakeholders (client, leadership)
      </label>
      <label>Risk / contingency note</label>
      <textarea rows={2} value={plan.risk_note}
        onChange={e => setPlan({ ...plan, risk_note: e.target.value })}
        placeholder="What's the fallback if the fix slips?" />

      {error && <div className="alert error" role="alert">{error}</div>}
      {externalError && <div className="alert error" role="alert">{externalError} You can retry the assessment.</div>}
      {!lux ? (
        <button className="btn primary" onClick={submit} disabled={busy === "submit"}>
          {busy === "submit" ? "Validating in sandbox…" : "Submit plan → run sandbox validation"}
        </button>
      ) : (
        <>
          <LuxorPanel lux={lux} />
          {!report && (
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
              <button className={lux.validation.passed ? "btn ghost" : "btn primary"}
                onClick={submit} disabled={busy !== null}>
                {busy === "submit" ? "Validating in sandbox…" : "Re-run sandbox validation"}
              </button>
              <button className={lux.validation.passed ? "btn primary" : "btn ghost"}
                onClick={evaluate} disabled={busy !== null}>
                {busy === "eval" ? (session.mode === "ai" ? "Evaluator Agent assessing…" : "Evaluating…") : "Get my performance report"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function LuxorPanel({ lux }: { lux: LuxorResult }) {
  const v = lux.validation;
  return (
    <div className="panel luxor" aria-live="polite">
      <strong>🧪 Sandbox execution — {lux.status}</strong>{" "}
      <span className={"badge " + (lux.execution.verified ? "ok" : "warn")}>
        {lux.execution.verified ? "Luxor Sandbox (live)" : "LOCAL FALLBACK RUNNER — not the real Luxor service (no API key configured)"}
      </span>
      <p className="mono">session: {lux.execution.session_id}</p>
      <p className={v.passed ? "ok-text" : "bad-text"}>{v.summary}</p>
      {v.findings.length > 0 ? (
        <ul className="findings">
          {v.findings.map((f, i) => (
            <li key={i} className={f.severity}>
              <span className="badge">{f.severity}</span> {f.message}
            </li>
          ))}
        </ul>
      ) : <p className="meta">No findings — the plan passed all checks.</p>}
    </div>
  );
}

// ---------- Report (demo + AI shapes) ----------
export function ReportView({ report, onRestart, onHistory }: {
  report: Report; onRestart: () => void; onHistory: () => void;
}) {
  return (
    <div className="card report-card">
      <div className="report-hero"><div><span className="eyebrow">WORKPILOT · PERFORMANCE REVIEW</span><h1>Performance report</h1>
      <p className="meta">
        {isAiReport(report)
          ? (report.overall != null ? `Overall ${report.overall.toFixed(1)} / 5` : "Overall: not enough assessed dimensions")
          : `Overall ${report.overall.toFixed(1)} / 5`} — simulation exercise only
      </p>
      {isAiReport(report) && report.overall_summary && <p>{report.overall_summary}</p>}</div>
      <div className="overall-score"><strong>{report.overall == null ? "—" : report.overall.toFixed(1)}</strong><span>{report.overall == null ? "NOT ASSESSED" : "OUT OF 5"}</span><div className="score-track"><i style={{ width: `${Math.max(0, Math.min(100, (report.overall ?? 0) * 20))}%` }} /></div></div></div>
      <section className="report-section"><span className="eyebrow">CORE COMPETENCIES</span><h2>How you showed up</h2><div className="competency-grid">
      {isAiReport(report)
        ? report.dimensions.map(d => <AiDim key={d.dimension} d={d} />)
        : report.dimensions.map(d => <DemoDim key={d.dimension} d={d} />)}
      </div></section>
      <div className="report-insights">
      <section className="insight-panel"><h3>Strengths</h3>
      <ul>{report.strengths.map(s => <li key={s}>{s}</li>)}</ul>
      {!isAiReport(report) && report.stretch_opportunities?.length ? (
        <>
          <h3>Stretch opportunities</h3>
          <ul>{report.stretch_opportunities.map(s => <li key={s}>{s}</li>)}</ul>
        </>
      ) : null}
      <h3>Areas for improvement</h3>
      <ul>{report.areas_for_improvement.map(s => <li key={s}>{s}</li>)}</ul>
      {!isAiReport(report) && report.improvement_note ? <p className="note">{report.improvement_note}</p> : null}
      </section>
      <section className="insight-panel next-challenge">
      <h3>Recommended next challenge</h3>
      <p>{report.recommended_next_challenge}</p>
      </section>
      </div>
      <div className="panel small">
        <strong>Plan validation (separate from skill scores):</strong>{" "}
        {report.plan_validation.passed ? "passed" : "failed"} — {report.plan_validation.summary}
        {!report.plan_validation.verified &&
          <span className="meta"> (local fallback sandbox, not the real Luxor service)</span>}
      </div>
      <div className="alert disclaimer">{report.disclaimer}</div>
      <button className="btn primary" onClick={onRestart}>Start a new simulation</button>
      {" "}
      <button className="btn ghost" onClick={onHistory}>Compare with history</button>
    </div>
  );
}

function Stars({ score }: { score: number | null }) {
  const s = score ?? 0;
  return (
    <span className="score" aria-label={score == null ? "not assessed" : `score ${score} out of 5`}>
      {[1, 2, 3, 4, 5].map(n => <span key={n} className={n <= s ? "star on" : "star"}>★</span>)}
    </span>
  );
}

function DemoDim({ d }: { d: import("../types").DemoDimension }) {
  return (
    <div className="dim competency-card">
      <div className="dim-head">
        <strong>{d.dimension[0].toUpperCase() + d.dimension.slice(1)}</strong>
        <Stars score={d.score} />
      </div>
      {d.evidence.map((ev, i) => (
        <blockquote key={i}>
          “{ev.quote}”
          <footer>— from {ev.source}</footer>
        </blockquote>
      ))}
      {d.notes && <p className="note">{d.notes}</p>}
    </div>
  );
}

function AiDim({ d }: { d: import("../types").AiDimension }) {
  return (
    <div className="dim competency-card">
      <div className="dim-head">
        <strong>{d.dimension[0].toUpperCase() + d.dimension.slice(1)}</strong>
        {d.assessed ? <Stars score={d.score} /> : <span className="badge warn">Not assessed</span>}
      </div>
      <p>{d.explanation}</p>
      {d.what_went_well && <p className="note"><strong>What went well</strong> · {d.what_went_well}</p>}
      {d.what_to_improve && <p className="note"><strong>To improve</strong> · {d.what_to_improve}</p>}
      {d.recommendation && <p className="note"><strong>Recommendation</strong> · {d.recommendation}</p>}
    </div>
  );
}

// ---------- History ----------
export function HistoryView({ onBack, onOpen }: {
  onBack: () => void;
  onOpen: (sid: string) => void;
}) {
  const [entries, setEntries] = useState<HistoryEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    api.history().then(r => setEntries(r.sessions)).catch(e => setError((e as Error).message));
  }, []);
  return (
    <div className="card">
      <h2>Simulation History</h2>
      <p className="meta">Compare your previous attempts. Scores are simulation
         feedback only and do not predict real hiring success.</p>
      {error && <div className="alert error" role="alert">{error}</div>}
      {!entries ? <p className="meta">Loading…</p> : entries.length === 0 ? (
        <p className="meta">No simulations yet.</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr><th>When</th><th>Mode</th><th>Session</th><th>Overall</th><th>Ownership</th><th>Priorit.</th><th>Comm.</th><th>Collab.</th><th>Adapt.</th><th></th></tr>
          </thead>
          <tbody>
            {entries.map(e => (
              <tr key={e.id}>
                <td>{new Date(e.created_at * 1000).toLocaleString()}</td>
                <td><span className={"badge " + (e.mode === "ai" ? "ok" : "warn")}>{e.mode === "ai" ? "AI" : "DEMO"}</span></td>
                <td className="mono">{e.id}</td>
                <td>{e.overall != null ? e.overall.toFixed(1) : "—"}</td>
                {["ownership", "prioritisation", "communication", "collaboration", "adaptability"].map(d => (
                  <td key={d}>{e.dimensions ? (e.dimensions[d] ?? "—") : "—"}</td>
                ))}
                <td>{e.stage === "report" && <button className="btn ghost" onClick={() => onOpen(e.id)}>Open report</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button className="btn ghost" onClick={onBack}>Back</button>
    </div>
  );
}

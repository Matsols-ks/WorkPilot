import React, { useEffect, useState } from "react";
import type {
  AgentsStatus, Briefing, Event, HistoryEntry, LuxorResult, Plan, PlanTask,
  Report, ScenarioContext, Session, StartOptions,
} from "../types";
import { DIFFICULTIES, INDUSTRIES, ROLES, SCENARIO_TYPES, isAiReport } from "../types";
import { api } from "../api";

// ---------- Landing (selectors + AI vs Demo) ----------
export function Landing({ onStart, loading, error, onHistory }: {
  onStart: (options: StartOptions) => void;
  loading: boolean;
  error: string | null;
  onHistory: () => void;
}) {
  const [mode, setMode] = useState<"demo" | "ai">("ai");
  const [role, setRole] = useState(ROLES[0]);
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES[1]);
  const [stype, setStype] = useState(SCENARIO_TYPES[7]);
  const [llm, setLlm] = useState<{ connected: boolean; model: string | null; note: string } | null>(null);

  useEffect(() => {
    api.llmStatus().then(setLlm).catch(() => setLlm(null));
  }, []);

  return (
    <div className="card center">
      <div className="logo">🧭 WorkPilot</div>
      <p className="tagline">Practice real workplace challenges with AI stakeholders.</p>

      <div className="panel">
        <strong>AI Simulation</strong>
        {llm && (
          <p className="meta">
            {llm.connected
              ? `LLM configured (model: ${llm.model}). Every scenario and stakeholder message is generated live.`
              : `AI mode unavailable: ${llm.note}`}
          </p>
        )}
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
        <button className="btn primary" disabled={loading || (llm ? !llm.connected : false)}
          onClick={() => onStart({ mode: "ai", role, industry, difficulty, scenario_type: stype })}>
          {loading && mode === "ai" ? "Directing scenario…" : "Start AI Simulation"}
        </button>
        {llm && !llm.connected && (
          <p className="note">Start the Demo Mode below, or configure LLM_API_KEY on the server.</p>
        )}
      </div>

      <div className="panel">
        <strong>Demo Mode</strong>
        <p className="meta">The original fixed scenario “Junior Operations Associate —
           Launch Rescue”. Deterministic, no AI involved — clearly labelled throughout.</p>
        <button className="btn ghost" disabled={loading}
          onClick={() => onStart({ mode: "demo" })}>
          Start Demo Mode
        </button>
      </div>

      {error && <div className="alert error" role="alert">{error}</div>}
      <button className="btn ghost" onClick={onHistory}>View simulation history</button>
    </div>
  );
}

// ---------- Briefing ----------
export function Briefing({ briefing, onBegin, mode, context }: {
  briefing: Briefing; onBegin: () => void; mode: "demo" | "ai"; context: ScenarioContext | null;
}) {
  return (
    <div className="card">
      <h2>Scenario Briefing</h2>
      <p className="meta">
        <span className={"badge " + (mode === "ai" ? "ok" : "warn")}>
          {mode === "ai" ? "AI SIMULATION — generated live by the Scenario Director" : "DEMO MODE — fixed deterministic scenario"}
        </span>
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

// ---------- Conversation (workplace chat, adaptive) ----------
export function Conversation({ session, currentEvent, onReplied, onFinish, agents, onRetry, onBusy }: {
  session: Session;
  currentEvent: Event | null;
  onReplied: (session: Session, next: Event | null) => void;
  onFinish: () => void;
  agents: AgentsStatus | null;
  onRetry?: () => void;
  onBusy?: (busy: boolean) => void;
}) {
  const total = session.total ?? session.events.length;
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    if (!text.trim()) { setError("Write a reply before sending."); return; }
    setBusy(true); setError(null); onBusy?.(true);
    try {
      const res = await api.respond(session.id, currentEvent.id, text);
      setText("");
      onReplied(res.session, res.next_event);
    } catch (e) {
      setError((e as Error).message);
    } finally { setBusy(false); onBusy?.(false); }
  };

  const hasSide = Boolean(session.blueprint || session.mode === "ai");
  const respMap: Record<string, string> = {};
  for (const r of session.responses ?? []) respMap[r.event_id] = r.text;

  return (
    <div className={hasSide ? "chat-layout" : "chat-layout single"}>
      <div className="card chat-main">
        <div className="progress" role="progressbar">
          Message {session.answered + 1} of {total}
          <span className="meter"><span style={{ width: `${(session.answered / Math.max(total, 1)) * 100}%` }} /></span>
        </div>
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
        <div className="message other active-msg">
          <div className="who">{currentEvent.speaker} <span className="meta">· {currentEvent.channel}</span></div>
          <p>{currentEvent.text}</p>
        </div>
        {busy && (
          <div className="message other thinking" aria-live="polite">
            <div className="who">{currentEvent.speaker}</div>
            <p className="meta">{session.mode === "ai" ? "AI stakeholder is writing…" : "…"}</p>
          </div>
        )}
        {error && <div className="alert error" role="alert">{error}</div>}
        {error && session.mode === "ai" && onRetry && (
          <button className="btn" onClick={onRetry} disabled={busy}>Retry agent generation (your answer is kept)</button>
        )}
        <div className="wo-composer">
          <div className="wo-composer-head">
            <span className="wo-mention-pill">@{currentEvent.speaker.split(" (")[0]}</span>
            <label className="prompt" htmlFor="reply">{currentEvent.prompt}</label>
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
      </div>
      {hasSide && (
        <aside className="chat-side">
          {session.blueprint && <ScenarioPanel context={session.blueprint} />}
          {session.mode === "ai" && <AgentActivity status={agents} compact />}
        </aside>
      )}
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

const draftPlanFor = (session: Session): Plan => {
  if (session.mode === "ai" && session.blueprint) {
    return {
      launch_date: "2026-12-23",
      tasks: [
        {
          title: session.blueprint.final_deliverable.slice(0, 80) || "Resolve critical action item",
          owner: session.blueprint.teammate || "Me",
          deadline: "2026-12-20",
          priority: "high",
          depends_on: [],
        },
        {
          title: `Align stakeholders (${session.blueprint.manager} & ${session.blueprint.client})`,
          owner: "Me",
          deadline: "2026-12-21",
          priority: "medium",
          depends_on: [],
        },
      ],
      stakeholder_communication: true,
      risk_note: "",
    };
  }
  return draftPlan();
};

export function PlanForm({ session, onSubmitted, onEvaluate, report }: {
  session: Session;
  onSubmitted: (session: Session, lux: LuxorResult) => void;
  onEvaluate: () => void;
  report: Report | null;
}) {
  const [plan, setPlan] = useState<Plan>(session.plan ?? draftPlanFor(session));
  const [busy, setBusy] = useState<"submit" | "eval" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const lux = session.luxor_result;

  const setTask = (i: number, patch: Partial<PlanTask>) => {
    const tasks = plan.tasks.map((t, idx) => idx === i ? { ...t, ...patch } : t);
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
          {plan.tasks.map((o, j) => o.title && j !== i && (
            <label className="check" key={j}>
              <input type="checkbox" checked={t.depends_on.includes(o.title)}
                onChange={e => {
                  const deps = e.target.checked
                    ? [...t.depends_on, o.title]
                    : t.depends_on.filter(d => d !== o.title);
                  setTask(i, { depends_on: deps });
                }} /> {o.title}
            </label>
          ))}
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
      {!lux ? (
        <button className="btn primary" onClick={submit} disabled={busy === "submit"}>
          {busy === "submit" ? "Validating in sandbox…" : "Submit plan → run sandbox validation"}
        </button>
      ) : (
        <>
          <LuxorPanel lux={lux} />
          {!report && (
            <button className="btn primary" onClick={evaluate} disabled={busy === "eval"}>
              {busy === "eval" ? (session.mode === "ai" ? "Evaluator Agent assessing…" : "Evaluating…") : "Get my performance report"}
            </button>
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
    <div className="card">
      <h2>Performance Report</h2>
      <p className="meta">
        {isAiReport(report)
          ? (report.overall != null ? `Overall ${report.overall.toFixed(1)} / 5` : "Overall: not enough assessed dimensions")
          : `Overall ${report.overall.toFixed(1)} / 5`} — simulation exercise only
      </p>
      {isAiReport(report) && report.overall_summary && <p>{report.overall_summary}</p>}
      {isAiReport(report)
        ? report.dimensions.map(d => <AiDim key={d.dimension} d={d} />)
        : report.dimensions.map(d => <DemoDim key={d.dimension} d={d} />)}
      <h3>Strengths</h3>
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
      <h3>Recommended next challenge</h3>
      <p>{report.recommended_next_challenge}</p>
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
    <div className="dim">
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
    <div className="dim">
      <div className="dim-head">
        <strong>{d.dimension[0].toUpperCase() + d.dimension.slice(1)}</strong>
        {d.assessed ? <Stars score={d.score} /> : <span className="badge warn">Not assessed</span>}
      </div>
      <p>{d.explanation}</p>
      {d.what_went_well && <p className="note">✅ What went well: {d.what_went_well}</p>}
      {d.what_to_improve && <p className="note">📈 To improve: {d.what_to_improve}</p>}
      {d.recommendation && <p className="note">🎯 Recommendation: {d.recommendation}</p>}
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

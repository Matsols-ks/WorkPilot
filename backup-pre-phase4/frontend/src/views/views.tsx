import React, { useState } from "react";
import type { Briefing, Event, LuxorResult, Plan, PlanTask, Report, Session } from "../types";
import { api } from "../api";

// ---------- Landing ----------
export function Landing({ onStart, loading, error }: {
  onStart: () => void; loading: boolean; error: string | null;
}) {
  return (
    <div className="card center">
      <div className="logo">🧭 WorkPilot</div>
      <p className="tagline">Practice real workplace challenges. Get evidence-based feedback.</p>
      <div className="panel">
        <strong>Scenario: Junior Operations Associate — Launch Rescue</strong>
        <p>A product launch is slipping. Handle your manager, a teammate, and a client,
           then submit a recovery plan that survives sandbox validation.</p>
        <ul>
          <li>~15 minutes</li><li>No login, no real data</li>
          <li>5-dimension performance report with evidence</li>
        </ul>
      </div>
      {error && <div className="alert error" role="alert">{error}</div>}
      <button className="btn primary" onClick={onStart} disabled={loading}>
        {loading ? "Starting…" : "Start Simulation"}
      </button>
    </div>
  );
}

// ---------- Briefing ----------
export function Briefing({ briefing, onBegin }: { briefing: Briefing; onBegin: () => void }) {
  return (
    <div className="card">
      <h2>Scenario Briefing</h2>
      <div className="panel">
        <div className="meta">{briefing.company} · {briefing.product}</div>
        <strong>{briefing.role} — {briefing.scenario}</strong>
        <pre className="briefing-text">{briefing.text}</pre>
        <div className="meta">— {briefing.manager}</div>
      </div>
      <button className="btn primary" onClick={onBegin}>Begin conversation</button>
    </div>
  );
}

// ---------- Conversation ----------
export function Conversation({ session, currentEvent, onReplied, onFinish }: {
  session: Session;
  currentEvent: Event | null;
  onReplied: (session: Session, next: Event | null) => void;
  onFinish: () => void;
}) {
  const answered = session.answered;
  const total = session.events.length;
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!currentEvent) {
    return (
      <div className="card center">
        <h2>Conversations complete</h2>
        <p>You answered all {total} messages. Next: your launch recovery plan.</p>
        <button className="btn primary" onClick={onFinish}>Continue to recovery plan</button>
      </div>
    );
  }

  const reply = async () => {
    if (!text.trim()) { setError("Write a reply before sending."); return; }
    setBusy(true); setError(null);
    try {
      const res = await api.respond(session.id, currentEvent.id, text);
      setText("");
      onReplied(res.session, res.next_event);
    } catch (e) {
      setError((e as Error).message);
    } finally { setBusy(false); }
  };

  return (
    <div className="card">
      <div className="progress">Message {answered + 1} of {total}</div>
      <div className="message other">
        <div className="who">{currentEvent.speaker} <span className="meta">· {currentEvent.channel}</span></div>
        <p>{currentEvent.text}</p>
      </div>
      {error && <div className="alert error" role="alert">{error}</div>}
      <label className="prompt" htmlFor="reply">{currentEvent.prompt}</label>
      <textarea id="reply" value={text} onChange={e => setText(e.target.value)}
        rows={4} placeholder="Type your workplace reply…" disabled={busy} />
      <button className="btn primary" onClick={reply} disabled={busy}>
        {busy ? "Sending…" : "Send reply"}
      </button>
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

export function PlanForm({ session, onSubmitted, onEvaluate, report }: {
  session: Session;
  onSubmitted: (session: Session, lux: LuxorResult) => void;
  onEvaluate: () => void;
  report: Report | null;
}) {
  const [plan, setPlan] = useState<Plan>(session.plan ?? draftPlan());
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
      <h2>Launch Recovery Plan</h2>
      <p className="meta">Structured plan — the sandbox will check owners, deadlines,
         priorities, dependencies and schedule consistency.</p>

      <label>Launch date</label>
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
              {busy === "eval" ? "Evaluating…" : "Get my performance report"}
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

// ---------- Report ----------
export function ReportView({ report, onRestart }: { report: Report; onRestart: () => void }) {
  return (
    <div className="card">
      <h2>Performance Report</h2>
      <p className="meta">Overall {report.overall.toFixed(1)} / 5 — simulation exercise only</p>
      {report.dimensions.map(d => (
        <div className="dim" key={d.dimension}>
          <div className="dim-head">
            <strong>{d.dimension[0].toUpperCase() + d.dimension.slice(1)}</strong>
            <span className="score" aria-label={`score ${d.score} out of 5`}>
              {[1, 2, 3, 4, 5].map(n => <span key={n} className={n <= d.score ? "star on" : "star"}>★</span>)}
            </span>
          </div>
          {d.evidence.map((ev, i) => (
            <blockquote key={i}>
              “{ev.quote}”
              <footer>— from {ev.source}</footer>
            </blockquote>
          ))}
          {d.notes && <p className="note">{d.notes}</p>}
        </div>
      ))}
      <h3>Strengths</h3>
      <ul>{report.strengths.map(s => <li key={s}>{s}</li>)}</ul>
      {report.stretch_opportunities?.length ? (
        <>
          <h3>Stretch opportunities</h3>
          <ul>{report.stretch_opportunities.map(s => <li key={s}>{s}</li>)}</ul>
        </>
      ) : null}
      <h3>Areas for improvement</h3>
      <ul>{report.areas_for_improvement.map(s => <li key={s}>{s}</li>)}</ul>
      {report.improvement_note ? <p className="note">{report.improvement_note}</p> : null}
      <h3>Recommended next challenge</h3>
      <p>{report.recommended_next_challenge}</p>
      <div className="panel small">
        <strong>Plan validation:</strong>{" "}
        {report.plan_validation.passed ? "passed" : "failed"} — {report.plan_validation.summary}
        {!report.plan_validation.verified &&
          <span className="meta"> (local fallback sandbox, not the real Luxor service)</span>}
      </div>
      <div className="alert disclaimer">{report.disclaimer}</div>
      <button className="btn primary" onClick={onRestart}>Start a new simulation</button>
    </div>
  );
}

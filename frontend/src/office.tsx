// Phase 4.1+ — Virtual Office UI: light-mode Chat Rooms sidebar, 3D Isometric
// Clay Office (office3d.tsx), and the right-hand Inspector (Inspector / Output / Thread).
// All agent status and timeline steps are derived strictly from real backend
// session state and traces — never fabricated.
import React, { useMemo, useState } from "react";
import { AGENT_GUIDE } from "./agentGuide";
import type {
  AgentTrace, Event, ScenarioContext, Session, SessionAgentsStatus,
} from "./types";
import {
  AGENT_KEYS, AGENT_META, AgentKey, AgentState, Office3DScene, STATE_COLOR,
} from "./office3d";

export { AGENT_KEYS, AGENT_META, type AgentKey, type AgentState };

/** Derive an agent's honest current state from real session state + traces. */
export function agentState(
  key: AgentKey,
  session: Session | null,
  status: SessionAgentsStatus | null,
  generating: boolean,
  currentSpeakerStakeholder: string | null,
  generatingAgent?: AgentKey | null,
  responding = false,
): { state: AgentState; note: string } {
  if (!session) {
    return { state: "not in use", note: "Ready in lounge — start a simulation to begin." };
  }
  if (session.mode === "demo") {
    if (currentSpeakerStakeholder && key === `${currentSpeakerStakeholder}_agent`) {
      return { state: "waiting for the candidate", note: "Demo script message awaiting your reply." };
    }
    if (session.report && key === "evaluator_agent") {
      return { state: "completed", note: "Rule-based evaluation report generated (Demo Mode)." };
    }
    return { state: "not in use", note: "Demo Mode uses fixed script & rule-based scoring (no LLM calls)." };
  }
  if (generating && generatingAgent === key) {
    return { state: responding ? "generating" : "thinking",
      note: key === "evaluator_agent" ? "Reviewing your decisions…" :
        responding ? "Sending a response…" : "Preparing a response…" };
  }
  if (!status) {
    return { state: "not in use", note: "No AI session status loaded yet." };
  }
  const info = status.agents[key];
  if (!info) return { state: "not in use", note: "No calls recorded in this session." };
  if (info.status === "FAILED") {
    return { state: "failed", note: info.last_error || "Last call failed." };
  }
  if (currentSpeakerStakeholder && key === `${currentSpeakerStakeholder}_agent`) {
    return { state: "waiting for the candidate", note: "Message sent — waiting for your reply." };
  }
  if (info.calls > 0) {
    return {
      state: info.last_call_status === "ok" ? "completed" : "failed",
      note: info.last_call_status === "ok"
        ? `Last call ok (${info.last_latency_ms} ms, ${info.last_model}).`
        : (info.last_error || "Last call failed."),
    };
  }
  return { state: "not in use", note: "No calls in this session yet." };
}

// ------------------------------------------------------------------ sidebar
export function Sidebar({
  sessions, currentSid, onOpenSession, onNew, onHistory, status, selectedAgent, onSelectAgent,
}: {
  sessions: { id: string; stage: string; mode: string; overall: number | null }[];
  currentSid: string | null;
  onOpenSession: (id: string) => void;
  onNew: () => void;
  onHistory: () => void;
  status: SessionAgentsStatus | null;
  selectedAgent?: AgentKey | null;
  onSelectAgent?: (k: AgentKey) => void;
}) {
  const activeCount = status
    ? Object.values(status.agents).filter(a => a.calls > 0 && a.status !== "FAILED").length
    : 0;
  return (
    <aside className="wo-sidebar" aria-label="WorkPilot navigation">
      <div className="wo-logo"><span className="wo-logo-mark">W</span> WORKSPACE</div>

      <div className="wo-lounge-card" onClick={() => onSelectAgent?.("scenario_director")} role="button" tabIndex={0}
           onKeyUp={e => { if (e.key === "Enter" || e.key === " ") onSelectAgent?.("scenario_director"); }}>
        <span className="wo-lounge-ico" aria-hidden="true">L</span>
        <div>
          <strong>Lounge</strong>
          <div className="wo-lounge-sub">5 agents · {activeCount} used in session</div>
        </div>
      </div>

      <nav className="wo-nav">
        <button className="wo-nav-primary" onClick={onNew}>＋ New simulation</button>
        <button onClick={onHistory}><span className="nav-glyph" aria-hidden="true">↗</span> Performance history</button>
      </nav>

      <div className="wo-section-label">ROOM LIST <span className="wo-count">{AGENT_KEYS.length}</span></div>
      <ul className="wo-rooms">
        {AGENT_KEYS.map(k => {
          const info = status?.agents[k];
          const meta = AGENT_META[k];
          const dot = info
            ? info.status === "FAILED" ? "#EF4444"
              : info.calls > 0 ? "#10B981" : "#94A3B8"
            : "#94A3B8";
          const isActive = selectedAgent === k;
          return (
            <li key={k} className={isActive ? "active" : ""}>
              <button type="button" className="wo-room-btn" onClick={() => onSelectAgent?.(k)}>
                <span className="wo-room-left">
                  <span className="wo-room-ico" style={{ background: `${meta.color}18`, color: meta.color }}>{meta.icon}</span>
                  <span className="wo-room-name">{meta.room}</span>
                </span>
                <span className="wo-room-meta"><i className="wo-dot" style={{ background: dot }} />
                  {info ? (info.calls > 0 ? `${info.calls} call${info.calls > 1 ? "s" : ""}` : "idle") : "ready"}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="wo-agents-count">{activeCount} agent{activeCount === 1 ? "" : "s"} used in this session</div>

      <div className="wo-section-label">CURRENT SIMULATIONS</div>
      <ul className="wo-simlist">
        {sessions.length === 0 && <li className="wo-empty">No sessions yet</li>}
        {sessions.slice(0, 8).map(s => (
          <li key={s.id} className={s.id === currentSid ? "current" : ""}>
            <button onClick={() => onOpenSession(s.id)}>
              <span className="wo-sim-mode">{s.mode === "ai" ? "AI" : "DEMO"}</span>
              <span className="wo-sim-stage">{s.stage}</span>
              {s.overall != null && <span className="wo-sim-score">{s.overall}/5</span>}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

// ------------------------------------------------------------- office scene
export function OfficeScene({
  selected, onSelect, states, activeSpeakerKey, session, cue, displayOnly = false,
}: {
  selected: AgentKey | null;
  onSelect: (k: AgentKey) => void;
  states: Record<AgentKey, { state: AgentState; note: string }>;
  activeSpeakerKey?: AgentKey | null;
  session?: Session | null;
  displayOnly?: boolean;
  cue: import("./office3d").OfficeCue;
}) {
  const activeKey = activeSpeakerKey ?? selected ?? "scenario_director";
  return (
    <div className="wo-office">
      <div className="wo-office-header">
        <div>
          <strong>{session?.briefing.scenario ?? "Simulation Lounge"}</strong>
          <div className="wo-office-sub">
            {cue.replying ? "Your reply" : activeSpeakerKey ? AGENT_META[activeKey].label : "Virtual workplace"}
          </div>
        </div>
        <div className="wo-live-pill">
          <i className="wo-dot" style={{ background: session?.mode === "ai" ? "#10B981" : session ? "#F59E0B" : "#94A3B8" }} />
          {session ? (session.mode === "ai" ? "AI live" : "Demo Mode") : "Lounge"}
        </div>
      </div>

      <Office3DScene
        cue={cue}
        selected={selected}
        onSelect={onSelect}
        states={states}
        activeSpeakerKey={activeSpeakerKey ?? null}
        displayOnly={displayOnly}
      />

      {!displayOnly && <div className="wo-office-caption">
        <span className="you-key">You</span>
        {selected ? <span><strong>{AGENT_META[selected].label}</strong> · {states[selected].note}</span> :
          <span>{cue.visit ? "Manager review" : cue.urgent && activeSpeakerKey ? "Urgent discussion" : "Drag to rotate · Select a colleague to inspect"}</span>}
      </div>}
    </div>
  );
}

// ---------------------------------------------------------------- inspector
export function Inspector({
  session, status, traces, states, selected, onSelect, generating, events, currentEvent, onRetry, onFocusReply,
}: {
  session: Session | null;
  status: SessionAgentsStatus | null;
  traces: AgentTrace[];
  states: Record<AgentKey, { state: AgentState; note: string }>;
  selected: AgentKey | null;
  onSelect: (k: AgentKey) => void;
  generating: boolean;
  events: Event[];
  currentEvent?: Event | null;
  onRetry: () => void;
  onFocusReply?: () => void;
}) {
  const [tab, setTab] = useState<"inspector" | "output" | "thread">("inspector");
  const sel = selected ?? "scenario_director";
  const meta = AGENT_META[sel];
  const info = status?.agents[sel];
  const st = states[sel]?.state ?? "not in use";
  const guide = AGENT_GUIDE[sel];
  const latestEvent = [...events].reverse().find(e => e.agent === sel);
  const latestCall = [...traces].reverse().find(t => t.agent === sel);
  const stateLabel = st === "not in use" ? "Idle" : st === "generating" ? "Responding" : st === "thinking" ? "Preparing" : st === "waiting for the candidate" ? "Active" : st === "failed" ? "Error" : "Completed";
  const responsesByEvent = useMemo(() => {
    const map: Record<string, string> = {};
    for (const r of session?.responses ?? []) map[r.event_id] = r.text;
    return map;
  }, [session?.responses]);

  // Honest step-by-step activity timeline derived from real session state + traces
  const steps = useMemo(() => {
    const out: { title: string; detail: string; done: boolean; active: boolean }[] = [];
    if (!session) {
      out.push({ title: "Simulation not started", detail: "Choose AI Simulation or Demo Mode in the center panel.", done: false, active: true });
      return out;
    }
    out.push({
      title: session.mode === "ai" ? "Scenario Director generated scenario" : "Demo scenario loaded",
      detail: session.briefing?.scenario || "Workplace challenge",
      done: true,
      active: false,
    });
    const answered = session.answered || 0;
    const total = session.total ?? events.length;
    out.push({
      title: "Stakeholder conversations",
      detail: `${answered} of ${total} messages answered`,
      done: answered >= total && total > 0,
      active: answered < total,
    });
    out.push({
      title: "Recovery plan & sandbox check",
      detail: session.luxor_result
        ? `${session.luxor_result.validation.passed ? "Passed" : "Findings found"} (${session.luxor_result.execution.verified ? "Luxor Sandbox live" : "local fallback"})`
        : "Waiting for plan submission",
      done: Boolean(session.luxor_result),
      active: answered >= total && !session.luxor_result,
    });
    out.push({
      title: session.mode === "ai" ? "Evaluator Agent assessment" : "Rule-based performance report",
      detail: session.report ? "Final performance report generated" : "Runs after sandbox validation",
      done: Boolean(session.report),
      active: Boolean(session.luxor_result) && !session.report,
    });
    return out;
  }, [session, events.length]);

  return (
    <aside className="wo-inspector" aria-label="Agent inspector">
      <div className="wo-tabs" role="tablist">
        {(["inspector", "output", "thread"] as const).map(t => (
          <button key={t} role="tab" aria-selected={tab === t}
                  className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
            {t === "inspector" ? "Inspector" : t === "output" ? "Output" : "Thread"}
          </button>
        ))}
      </div>

      {tab === "inspector" && (
        <div className="wo-tab-body">
          <div className="wo-agent-picker">
            {AGENT_KEYS.map(k => (
              <button key={k} className={sel === k ? "active" : ""}
                      onClick={() => onSelect(k)}>{AGENT_META[k].short}</button>
            ))}
          </div>

          <div className="wo-agent-card">
            <div className="wo-agent-card-head">
              <span className="wo-avatar-chip" style={{ background: `${meta.color}20`, color: meta.color }}>{meta.icon}</span>
              <div className="wo-agent-card-titles">
                <h3>{meta.label}</h3>
                <p className="wo-agent-role">{meta.role}</p>
              </div>
              <span className="wo-status-pill" style={{ borderColor: STATE_COLOR[st], color: STATE_COLOR[st] }}>
                {stateLabel}
              </span>
            </div>
            <p className="wo-note">{states[sel]?.note}</p>
            <div className="agent-contribution"><strong>Contribution</strong><p>{guide.contribution}</p><small>Participates: {guide.when}</small>
              <p><strong>Latest activity</strong><br />{latestEvent ? `${latestEvent.speaker} · ${latestEvent.prompt}` : latestCall ? `${latestCall.status === "ok" ? "Call completed" : "Call failed"} · ${latestCall.latency_ms} ms` : "No activity recorded in this session."}</p>
            </div>
            {info ? (
              <table className="wo-kv"><tbody>
                <tr><td>Status</td><td>{info.status}</td></tr>
                <tr><td>Calls (session)</td><td>{info.calls}</td></tr>
                <tr><td>Model</td><td>{info.last_model ?? (status?.model ?? "—")}</td></tr>
                <tr><td>Last latency</td><td>{info.last_latency_ms != null ? `${info.last_latency_ms} ms` : "—"}</td></tr>
                <tr><td>Retries</td><td>{info.last_retries ?? "—"}</td></tr>
                <tr><td>Last success</td><td>{info.last_success_ts ? new Date(info.last_success_ts * 1000).toLocaleTimeString() : "none in this session"}</td></tr>
                {info.last_error && <tr><td>Error</td><td className="wo-err">{info.last_error}</td></tr>}
              </tbody></table>
            ) : <p className="wo-note subtle">No live AI calls in this session — Demo Mode or not started.</p>}
            {st === "failed" && session?.mode === "ai" && session.answered === session.events.length && session.answered < (session.total ?? 0) && (
              <button className="wo-retry" onClick={onRetry} disabled={generating}>
                Retry agent generation (answers are kept)
              </button>
            )}
          </div>

          {currentEvent && (
            <div className="wo-needs-you">
              <div className="wo-needs-head">
                <span className="wo-needs-tag">NEEDS YOU</span>
                <span>{currentEvent.speaker}</span>
              </div>
              <p>{currentEvent.text.slice(0, 140)}{currentEvent.text.length > 140 ? "…" : ""}</p>
              <div className="wo-needs-actions">
                <button type="button" className="btn ghost small-btn" onClick={() => setTab("thread")}>View thread</button>
                {onFocusReply && (
                  <button type="button" className="btn primary small-btn" onClick={onFocusReply}>Reply now</button>
                )}
              </div>
            </div>
          )}

          <div className="wo-timeline-card">
            <div className="wo-section-label">WHAT IT IS ACTUALLY DOING</div>
            <ul className="wo-timeline">
              {steps.map((s, i) => (
                <li key={i} className={s.done ? "done" : s.active ? "active" : ""}>
                  <span className="wo-tl-dot">{s.done ? "✓" : s.active ? "•" : ""}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <div className="wo-tl-detail">{s.detail}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === "output" && (
        <div className="wo-tab-body">
          <h4>Scenario generation summary</h4>
          {session?.blueprint ? <BlueprintSummary bp={session.blueprint} /> : <p className="wo-note">No AI-generated blueprint (Demo Mode or not started).</p>}
          <h4>Structured conversation plan</h4>
          {session?.conv_plan ? (
            <ol className="wo-plan">
              {session.conv_plan.turns.map(t => (
                <li key={t.turn}><strong>{t.stakeholder}</strong>: {t.intent}</li>
              ))}
            </ol>
          ) : <p className="wo-note">Plan is generated per AI session (hidden in Demo Mode).</p>}
          <h4>Task results (Luxor validation)</h4>
          {session?.luxor_result ? (
            <div className="wo-note">
              <span className={"badge " + (session.luxor_result.execution.verified ? "ok" : "warn")}>
                {session.luxor_result.execution.verified ? "Luxor Sandbox (live)" : "Local fallback"}
              </span>{" "}
              {session.luxor_result.validation.passed ? "Validation passed" : "Validation found issues"} — {session.luxor_result.validation.summary}
            </div>
          ) : <p className="wo-note">No plan submitted yet.</p>}
          <h4>Recent agent calls</h4>
          <ul className="wo-traces">
            {traces.slice(-8).reverse().map((t, i) => (
              <li key={i}><span className={t.status === "ok" ? "ok" : "bad"}>{t.status === "ok" ? "OK" : "FAIL"}</span> {t.agent} · {t.latency_ms} ms</li>
            ))}
            {traces.length === 0 && <li className="wo-note">No agent calls in this session yet.</li>}
          </ul>
        </div>
      )}

      {tab === "thread" && (
        <div className="wo-tab-body">
          <h4>Candidate ↔ stakeholder thread</h4>
          <ul className="wo-thread">
            {events.slice(0, session ? session.answered + 1 : events.length).map(e => (
              <React.Fragment key={e.id}>
                <li className="wo-thread-msg other">
                  <strong>{e.speaker} · {e.channel}</strong>
                  <p>{e.text}</p>
                </li>
                {responsesByEvent[e.id] && (
                  <li className="wo-thread-msg you">
                    <strong>You (Candidate)</strong>
                    <p>{responsesByEvent[e.id]}</p>
                  </li>
                )}
              </React.Fragment>
            ))}
            {events.length === 0 && <li className="wo-note">The conversation has not started.</li>}
          </ul>
        </div>
      )}
    </aside>
  );
}

function BlueprintSummary({ bp }: { bp: ScenarioContext }) {
  return (
    <table className="wo-kv"><tbody>
      <tr><td>Scenario</td><td>{bp.scenario_title}</td></tr>
      <tr><td>Company</td><td>{bp.company} ({bp.industry})</td></tr>
      <tr><td>Role</td><td>{bp.job_role}</td></tr>
      <tr><td>Central problem</td><td>{bp.central_problem}</td></tr>
      <tr><td>Deadline</td><td>{bp.key_deadline}</td></tr>
      <tr><td>Deliverable</td><td>{bp.final_deliverable}</td></tr>
    </tbody></table>
  );
}

export function useAgentStates(
  session: Session | null,
  status: SessionAgentsStatus | null,
  generating: boolean,
  currentSpeakerStakeholder: string | null,
  generatingAgent?: AgentKey | null,
  responding = false,
): Record<AgentKey, { state: AgentState; note: string }> {
  return useMemo(() => {
    const out = {} as Record<AgentKey, { state: AgentState; note: string }>;
    for (const k of AGENT_KEYS) out[k] = agentState(k, session, status, generating, currentSpeakerStakeholder, generatingAgent, responding);
    return out;
  }, [session, status, generating, currentSpeakerStakeholder, generatingAgent, responding]);
}

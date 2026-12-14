// Phase 4.1 — Virtual Office UI: sidebar (chat rooms), interactive isometric
// SVG office scene, and the right-hand Inspector (Inspector / Output / Thread).
// All agent status shown here is REAL, derived from the backend's session
// traces — never a fake "live" indicator.
import React, { useMemo, useState } from "react";
import type {
  AgentTrace, Event, ScenarioContext, Session, SessionAgentsStatus,
} from "./types";

export const AGENT_KEYS = ["scenario_director", "manager_agent", "teammate_agent", "client_agent", "evaluator_agent"] as const;
export type AgentKey = (typeof AGENT_KEYS)[number];

export const AGENT_META: Record<AgentKey, { label: string; room: string; role: string; color: string }> = {
  scenario_director: { label: "Scenario Director", room: "Simulation Lounge", role: "Designs the scenario & conversation plan", color: "#6366F1" },
  manager_agent: { label: "Manager Agent", room: "Manager Office", role: "Assigns tasks, challenges decisions", color: "#EC4899" },
  teammate_agent: { label: "Teammate Agent", room: "Team Workspace", role: "Raises dependencies, negotiates deadlines", color: "#3B82F6" },
  client_agent: { label: "Client Agent", room: "Client Room", role: "Demands commitments, escalates concerns", color: "#F59E0B" },
  evaluator_agent: { label: "Evaluator Agent", room: "Evaluator Room", role: "Independent scoring of your work", color: "#10B981" },
};

export type AgentState = "not in use" | "thinking" | "generating" | "waiting for the candidate" | "completed" | "failed";

/** Derive an agent's honest current state from real session traces + UI state. */
export function agentState(
  key: AgentKey,
  session: Session | null,
  status: SessionAgentsStatus | null,
  generating: boolean,
  currentSpeakerStakeholder: string | null,
): { state: AgentState; note: string } {
  if (!session || session.mode !== "ai" || !status) {
    return { state: "not in use", note: "No AI simulation is running." };
  }
  const info = status.agents[key];
  if (!info) return { state: "not in use", note: "No calls recorded in this session." };
  if (info.status === "FAILED") {
    return { state: "failed", note: info.last_error || "Last call failed." };
  }
  if (generating && (key === "evaluator_agent" ? false : key !== "scenario_director")) {
    return { state: "generating", note: "Generating a response…" };
  }
  if (currentSpeakerStakeholder && key === `${currentSpeakerStakeholder}_agent`) {
    return { state: "waiting for the candidate", note: "Message sent — waiting for your reply." };
  }
  if (info.calls > 0) {
    return { state: info.last_call_status === "ok" ? "completed" : "failed",
             note: info.last_call_status === "ok"
               ? `Last call ok (${info.last_latency_ms} ms, ${info.last_model}).`
               : (info.last_error || "Last call failed.") };
  }
  return { state: "thinking", note: "No calls in this session yet." };
}

const STATE_COLOR: Record<AgentState, string> = {
  "not in use": "#94A3B8",
  "thinking": "#64748B",
  "generating": "#6366F1",
  "waiting for the candidate": "#F59E0B",
  "completed": "#10B981",
  "failed": "#EF4444",
};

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
      <div className="wo-logo"><span className="wo-logo-mark">🧭</span> WorkPilot</div>
      <nav className="wo-nav">
        <button onClick={onNew}>＋ New simulation</button>
        <button onClick={onHistory}>📈 Performance history</button>
      </nav>
      <div className="wo-section-label">CHAT ROOMS</div>
      <ul className="wo-rooms">
        {AGENT_KEYS.map(k => {
          const info = status?.agents[k];
          const meta = AGENT_META[k];
          const dot = info
            ? info.status === "FAILED" ? "#EF4444"
              : info.calls > 0 ? "#10B981" : "#94A3B8"
            : "#94A3B8";
          const isActive = (info && info.calls > 0 && info.status !== "FAILED") || selectedAgent === k;
          return (
            <li key={k} className={isActive ? "active" : ""}>
              <button type="button" className="wo-room-btn" onClick={() => onSelectAgent?.(k)}>
                <span className="wo-room-name">{meta.room}</span>
                <span className="wo-room-meta"><i className="wo-dot" style={{ background: dot }} />
                  {info ? (info.calls > 0 ? `${info.calls} call${info.calls > 1 ? "s" : ""}` : "idle") : "—"}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="wo-agents-count">{activeCount} agent{activeCount === 1 ? "" : "s"} active in this session</div>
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
/** Interactive isometric flat-colour office — real SVG shapes, not a bitmap. */
export function OfficeScene({
  selected, onSelect, states, disabled,
}: {
  selected: AgentKey | null;
  onSelect: (k: AgentKey) => void;
  states: Record<AgentKey, { state: AgentState; note: string }>;
  disabled: boolean;
}) {
  return (
    <div className="wo-office" role="img" aria-label="Virtual office with the five agents">
      <svg viewBox="0 0 720 380" className="wo-office-svg">
        {/* floor platform */}
        <polygon points="120,60 660,60 600,330 60,330" fill="#E2E8F0" />
        <polygon points="120,60 660,60 640,100 100,100" fill="#F1F5F9" />
        <g stroke="#CBD5E1" strokeWidth="1">
          {Array.from({ length: 6 }, (_, i) => <line key={i} x1={140 + i * 40} y1={62 + i * 45} x2={140 + i * 40} y2={330} />)}
          {Array.from({ length: 6 }, (_, i) => <line key={"h" + i} x1={120 - i * 8} y1={90 + i * 45} x2={660 - i * 8} y2={90 + i * 45} />)}
        </g>
        {/* back wall + wall monitor (Scenario Director) */}
        <rect x="150" y="20" width="420" height="46" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
        <rect x="330" y="24" width="150" height="34" rx="4" fill="#1E293B" />
        <rect x="342" y="32" width="42" height="18" rx="2" fill="#6366F1" />
        <circle cx="414" cy="38" r="8" fill="#10B981" /><circle cx="414" cy="38" r="4" fill="#F8FAFC" />
        <rect x="430" y="34" width="36" height="4" rx="2" fill="#64748B" /><rect x="430" y="42" width="26" height="4" rx="2" fill="#64748B" />
        <AgentAvatar k="scenario_director" x={408} y={70} selected={selected} onSelect={onSelect}
          states={states} disabled={disabled} wallTag />
        {/* desks */}
        <g>
          <polygon points="180,200 280,200 260,250 160,250" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <polygon points="160,250 260,250 260,258 160,258" fill="#CBD5E1" />
          <rect x="196" y="180" width="26" height="18" rx="3" fill="#1E293B" /><rect x="199" y="183" width="20" height="12" fill="#6366F1" opacity="0.5" />
          <AgentAvatar k="manager_agent" x={205} y={150} selected={selected} onSelect={onSelect} states={states} disabled={disabled} />
        </g>
        <g>
          <polygon points="360,190 460,190 440,240 340,240" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <polygon points="340,240 440,240 440,248 340,248" fill="#CBD5E1" />
          <polygon points="376,170 416,170 406,192 366,192" fill="#3B82F6" opacity="0.85" />
          <AgentAvatar k="teammate_agent" x={385} y={140} selected={selected} onSelect={onSelect} states={states} disabled={disabled} />
        </g>
        {/* client sofa */}
        <g>
          <rect x="500" y="196" width="120" height="14" rx="7" fill="#FBCFE8" />
          <rect x="500" y="182" width="14" height="28" rx="7" fill="#F9A8D4" />
          <AgentAvatar k="client_agent" x={552} y={146} selected={selected} onSelect={onSelect} states={states} disabled={disabled} />
        </g>
        {/* evaluator round table */}
        <g>
          <ellipse cx="140" cy="290" rx="52" ry="22" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <ellipse cx="140" cy="290" rx="8" ry="4" fill="#94A3B8" />
          <rect x="160" y="282" width="10" height="10" rx="2" fill="#F59E0B" />
          <AgentAvatar k="evaluator_agent" x={140} y={246} selected={selected} onSelect={onSelect} states={states} disabled={disabled} />
        </g>
        {/* plants */}
        <g><rect x="600" y="270" width="14" height="12" fill="#94A3B8" /><circle cx="607" cy="258" r="12" fill="#10B981" /><circle cx="600" cy="264" r="8" fill="#34D399" /></g>
        <g><rect x="86" y="160" width="12" height="10" fill="#94A3B8" /><circle cx="92" cy="150" r="10" fill="#10B981" /></g>
      </svg>
      <div className="wo-office-caption">
        {selected
          ? <><strong>{AGENT_META[selected].label}</strong> — {states[selected]?.state} · {states[selected]?.note}</>
          : "Select an agent in the office to inspect it."}
      </div>
    </div>
  );
}

function AgentAvatar({
  k, x, y, selected, onSelect, states, disabled, wallTag,
}: {
  k: AgentKey; x: number; y: number;
  selected: AgentKey | null; onSelect: (k: AgentKey) => void;
  states: Record<AgentKey, { state: AgentState; note: string }>;
  disabled: boolean; wallTag?: boolean;
}) {
  const meta = AGENT_META[k];
  const st = states[k]?.state ?? "not in use";
  const col = STATE_COLOR[st];
  const isSel = selected === k;
  return (
    <g className={`wo-avatar${isSel ? " sel" : ""}${disabled ? "" : " clickable"}`}
       onClick={disabled ? undefined : () => onSelect(k)}
       role="button" aria-label={`${meta.label}: ${st}`} tabIndex={disabled ? -1 : 0}
       onKeyUp={e => { if (!disabled && (e.key === "Enter" || e.key === " ")) onSelect(k); }}>
      {isSel && <circle cx={x + 14} cy={y + 12} r={26} fill="none" stroke={meta.color} strokeWidth="2" strokeDasharray="3 3" />}
      {/* head */}
      <circle cx={x + 14} cy={y + 4} r="9" fill={meta.color} />
      {/* body */}
      <path d={`M ${x} ${y + 26} q 14 -16 28 0 z`} fill={meta.color} opacity="0.85" />
      {/* status ring */}
      <circle cx={x + 26} cy={y - 2} r="5" fill={col} stroke="#FFFFFF" strokeWidth="1.5">
        {(st === "generating" || st === "thinking") && <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" repeatCount="indefinite" />}
      </circle>
      {/* name tag */}
      <rect x={x - 12} y={y + 28} width={wallTag ? 92 : 60} height="14" rx="7" fill="#1E293B" opacity="0.85" />
      <text x={x + (wallTag ? 34 : 22)} y={y + 38} fontSize="8" fill="#F8FAFC" textAnchor="middle">
        {wallTag ? "SCENARIO DIRECTOR" : meta.label.split(" ")[0].toUpperCase()}
      </text>
    </g>
  );
}

// ---------------------------------------------------------------- inspector
export function Inspector({
  session, status, traces, states, selected, onSelect, generating, events, onRetry,
}: {
  session: Session | null;
  status: SessionAgentsStatus | null;
  traces: AgentTrace[];
  states: Record<AgentKey, { state: AgentState; note: string }>;
  selected: AgentKey | null;
  onSelect: (k: AgentKey) => void;
  generating: boolean;
  events: Event[];
  onRetry: () => void;
}) {
  const [tab, setTab] = useState<"inspector" | "output" | "thread">("inspector");
  const sel = selected ?? "scenario_director";
  const meta = AGENT_META[sel];
  const info = status?.agents[sel];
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
                      onClick={() => onSelect(k)}>{AGENT_META[k].label}</button>
            ))}
          </div>
          <div className="wo-agent-card">
            <h3 style={{ color: meta.color }}>{meta.label}</h3>
            <p className="wo-agent-role">{meta.role}</p>
            <div className="wo-state" style={{ color: STATE_COLOR[states[sel]?.state ?? "not in use"] }}>
              <i className="wo-dot big" style={{ background: STATE_COLOR[states[sel]?.state ?? "not in use"] }} />
              {states[sel]?.state ?? "not in use"}
            </div>
            <p className="wo-note">{states[sel]?.note}</p>
            {info ? (
              <table className="wo-kv"><tbody>
                <tr><td>Status</td><td>{info.status}</td></tr>
                <tr><td>Calls (this session)</td><td>{info.calls}</td></tr>
                <tr><td>Model</td><td>{info.last_model ?? (status?.model ?? "—")}</td></tr>
                <tr><td>Last latency</td><td>{info.last_latency_ms != null ? `${info.last_latency_ms} ms` : "—"}</td></tr>
                <tr><td>Retries</td><td>{info.last_retries ?? "—"}</td></tr>
                <tr><td>Last successful call</td><td>{info.last_success_ts ? new Date(info.last_success_ts * 1000).toLocaleTimeString() : "none in this session"}</td></tr>
                {info.last_error && <tr><td>Error</td><td className="wo-err">{info.last_error}</td></tr>}
              </tbody></table>
            ) : <p className="wo-note">No AI simulation running — statuses below are not live.</p>}
            {states[sel]?.state === "failed" && session && (
              <button className="wo-retry" onClick={onRetry} disabled={generating}>
                Retry agent generation (answers are kept)
              </button>
            )}
            <p className="wo-note subtle">Derived from this session's actual traces — a previous session's status is never shown as current.</p>
          </div>
        </div>
      )}
      {tab === "output" && (
        <div className="wo-tab-body">
          <h4>Scenario generation summary</h4>
          {session?.blueprint ? <BlueprintSummary bp={session.blueprint} /> : <p className="wo-note">No generated scenario (Demo Mode or not started).</p>}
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
            <p className="wo-note">
              {session.luxor_result.validation.passed ? "Validation passed" : "Validation found issues"} — {session.luxor_result.validation.summary}
            </p>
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
            {events.map(e => <li key={e.id}><strong>{e.speaker}</strong><p>{e.text}</p></li>)}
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
  session: Session | null, status: SessionAgentsStatus | null,
  generating: boolean, currentSpeakerStakeholder: string | null,
): Record<AgentKey, { state: AgentState; note: string }> {
  return useMemo(() => {
    const out = {} as Record<AgentKey, { state: AgentState; note: string }>;
    for (const k of AGENT_KEYS) out[k] = agentState(k, session, status, generating, currentSpeakerStakeholder);
    return out;
  }, [session, status, generating, currentSpeakerStakeholder]);
}

import React, { useState } from "react";
import { AGENT_GUIDE, AGENT_ORDER } from "../agentGuide";

const steps = ["Understand the situation", "Meet the stakeholders", "Make a decision", "Handle a challenge", "Read the assessment"];
const reply = "I’ll assign infrastructure to investigate the root cause, ask networking to validate connectivity, and have customer operations prepare an update.";
const skills = [
  ["Ownership", "The example assigns clear owners.", "“I’ll assign infrastructure…”", 4],
  ["Prioritisation", "The response could identify the first dependency more clearly.", "“investigate the root cause”", 3],
  ["Communication", "The response plans a customer update.", "“customer operations prepare an update”", 4],
  ["Collaboration", "The response brings several teams into recovery.", "“ask networking to validate connectivity”", 4],
  ["Adaptability", "The example needs a revised plan after the DNS challenge.", "No revised decision shown in this example.", null],
] as const;

export function GuidedDemo({ onExit, onStart, onFixedDemo, loading, error }: {
  onExit: () => void; onStart: () => void; onFixedDemo: () => void; loading: boolean; error: string | null;
}) {
  const [step, setStep] = useState(0);
  return <section className="card tour-card" aria-label="Interactive guided demo">
    <div className="tour-top"><span className="live-tag">DEMO MODE · EXAMPLE</span><button className="btn ghost" onClick={onExit}>Skip demo</button></div>
    <div className="tour-progress" aria-label={`Step ${step + 1} of ${steps.length}`}>
      {steps.map((s, i) => <span key={s} className={i <= step ? "filled" : ""} />)}
    </div>
    <span className="eyebrow">GUIDED WALKTHROUGH · {step + 1} OF {steps.length}</span>
    <h1>{steps[step]}</h1>
    {step === 0 && <>
      <p>You are the operations coordinator for a data centre. A service outage is affecting customers. Your job is to coordinate recovery and communicate the plan.</p>
      <div className="tour-example"><strong>Example incident</strong><p>Current time: 09:00 UTC. The internal recovery target is 15:00 UTC; the customer SLA expires at 17:00 UTC. The earlier target leaves time for verification.</p></div>
    </>}
    {step === 1 && <><p>Three stakeholders speak with you. The Director prepares the scenario; the Evaluator reviews your decisions at the end.</p>
      <div className="guide-list">{AGENT_ORDER.map(k => <div key={k}><strong>{AGENT_GUIDE[k].name}</strong><small>{AGENT_GUIDE[k].role} · {AGENT_GUIDE[k].when}</small><p>{AGENT_GUIDE[k].contribution}</p></div>)}</div>
    </>}
    {step === 2 && <><p>Consider who owns each action and how customers will be kept informed. This is an example response; you can continue when ready.</p><div className="tour-example"><span className="eyebrow">EXAMPLE · YOUR RESPONSE</span><p>{reply}</p></div></>}
    {step === 3 && <><p>A stakeholder can introduce new information that changes your plan.</p><div className="tour-example"><span className="eyebrow">EXAMPLE · TEAMMATE</span><p>“The DNS race condition is worse than expected. Your current recovery plan may not restore all affected services.”</p></div><p>In a real simulation, the stakeholder responds to your actual reply and the shared scenario context.</p></>}
    {step === 4 && <><p>This illustrative report shows how a decision can support an assessment. Your real report uses your own responses and submitted plan.</p>
      <div className="guide-list">{skills.map(([name, explanation, evidence, score]) => <div key={name}><strong>{name} · {score === null ? "Not assessed" : `${score}/5 example`}</strong><p>{explanation}</p><small>{evidence}</small></div>)}</div>
    </>}
    <div className="tour-actions">
      {step > 0 && <button className="btn ghost" onClick={() => setStep(step - 1)}>Back</button>}
      {step < steps.length - 1 ? <button className="btn primary" onClick={() => setStep(step + 1)}>Next step</button> : <>
        <button className="btn ghost" onClick={() => setStep(0)}>Replay demo</button>
        <button className="btn primary" onClick={onStart}>Start a real simulation</button>
      </>}
    </div>
    <p className="meta">Scripted example · no AI calls or saved performance scores.</p>
    {step === 0 && <details className="legacy-demo"><summary>Original Launch Rescue exercise</summary>
      <p>This separate fixed exercise includes a saved plan and report.</p>
      <button className="btn ghost" onClick={onFixedDemo} disabled={loading}>{loading ? "Opening exercise…" : "Open fixed exercise"}</button>
    </details>}
    {error && <div className="alert error" role="alert">{error}</div>}
  </section>;
}

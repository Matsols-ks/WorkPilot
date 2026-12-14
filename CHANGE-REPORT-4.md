# CHANGE-REPORT-4 — AI-Native Adaptive Multi-Agent Platform

WorkPilot Phase 4 · December 14, 2026 · applied to the Phase 2.2/3 tree.
Nothing was recreated: this is an evolution of the existing project.
The pre-modification tree is preserved at `backup-pre-phase4/` inside the ZIP.

---

## 1. Architecture

```
                         ┌────────────────────────────────────┐
                         │  React + TypeScript frontend        │
                         │  Landing (AI ▸ disabled until LLM   │
                         │  is configured | Demo ▸ labelled)   │
                         │  selectors: role/industry/           │
                         │  difficulty/scenario_type           │
                         │  chat + progress + Agent Activity    │
                         │  plan → report → history             │
                         └──────────────┬──────────────────────┘
                                        │  /api/*
                         ┌──────────────▼──────────────────────┐
                         │  FastAPI  (app/main.py, v0.2.0)      │
                         │  sessions (demo|ai) · respond ·     │
                         │  plan · evaluate · history ·         │
                         │  llm-status · agents/status ·        │
                         │  agent-traces · agents/smoke-test    │
                         └───────┬──────────────────┬──────────┘
              Demo Mode          │                  │  AI Mode
     ┌───────────────────────────┘                  └─────────────────────┐
     ▼                                                                    ▼
┌─────────────────────┐   orchestrator.py            orchestrator.py      │
│ scenario.py (fixed) │   ┌──────────────────────────────────────────┐    │
│ engine.py (demo)    │   │ 1 Scenario Director  → ScenarioBlueprint │    │
│ evaluation/         │   │ 2 Manager Agent      ┐                   │    │
│ evaluator.py (rules)│   │ 3 Teammate Agent     ├ adaptive turns,   │    │
│ luxor/ (SDK, kept)  │   │ 4 Client Agent       ┘ react to replies   │    │
└─────────────────────┘   │ 5 Evaluator Agent    → EvaluationResult │    │
                          │ uniqueness.py: fingerprints/Jaccard vs   │    │
                          │ recent_blueprints(8), ≤3 attempts       │    │
                          └──────┬───────────────────────────────┬───┘    │
                                 ▼                               ▼        │
                    ┌─────────────────────┐        ┌──────────────────────┐│
                    │ app/llm/provider.py │        │ SQLite (db.py)        ││
                    │ generate_json +    │        │ blueprint · plan ·    ││
                    │ Pydantic + retry + │        │ messages · replies ·  ││
                    │ timeouts; LLM_API_ │        │ traces · report ·      ││
                    │ KEY server-only    │        │ luxor result           ││
                    └─────────────────────┘        └──────────────────────┘│
                                                                     │
                          ┌────────────────────────────────────────────┘
                          ▼
                ┌──────────────────────┐
                │ luxor/ client.py     │  plan validation runs in the Luxor
                │ Sandbox (official    │  Sandbox — kept from Phase 2.2;
                │ luxor_ai SDK)       │  NEVER passed to the evaluator.
                └──────────────────────┘
```

Key property: the Evaluator Agent receives blueprint + transcript + plan only.
Luxor validation is a separate block and can never influence behavioural
scores. Demo Mode keeps the original fixed scenario, engine and rule-based
evaluator untouched.

## 2. Files created / modified

Created:
- `backend/app/llm/schemas.py`, `backend/app/llm/provider.py` (rewritten)
- `backend/app/agents/`: `__init__.py`, `base.py`, `schemas.py`,
  `diagnostics.py`, `scenario_director.py`, `stakeholders.py`,
  `manager_agent.py`, `teammate_agent.py`, `client_agent.py`,
  `evaluator_agent.py`, `orchestrator.py`, `smoke.py`
- `backend/app/simulation/uniqueness.py`
- `backend/tests/test_phase4_agents.py` (23 mocked-LLM tests)
- `backend/scripts/smoke_real.py` (manual real-provider smoke test)
- frontend rewritten: `src/types.ts`, `src/api.ts`, `src/views/views.tsx`,
  `src/App.tsx`, Phase 4 CSS appended to `src/styles.css`
- `tests/e2e_journey.py` extended with Phase 4 checks; `landing-phase4.png`

Modified: `backend/app/db.py` (nullable-column migration, agent_traces,
recent_blueprints, history), `backend/app/simulation/engine.py` (demo/ai
modes), `backend/app/main.py` (v0.2.0 + AI endpoints), `README.md`.

Untouched: `backend/app/simulation/scenario.py` (now demo-only),
`backend/app/evaluation/evaluator.py` (demo-only), all of `backend/app/luxor/`.

## 3. Agent-by-agent status

Honest status in THIS environment (no LLM_API_KEY): all five agents are
**NOT CONFIGURED** — code complete, mock-tested, never executed live.

| Agent | Implementation | Mock-tested | Live |
|---|---|---|---|
| Scenario Director | complete (blueprint + hidden objectives + plan) | yes | NOT CONFIGURED |
| Manager Agent | complete (task assignment, challenges, priority shifts) | yes | NOT CONFIGURED |
| Teammate Agent | complete (workload constraints, dependencies, negotiation) | yes | NOT CONFIGURED |
| Client Agent | complete (commitments, escalations, expectation changes) | yes | NOT CONFIGURED |
| Evaluator Agent | complete (5 dimensions, 1–5 scores, recommendations) | yes | NOT CONFIGURED |

Run `GET /api/agents/status` at any time for the honest live answer
(CONFIGURED / HEALTHY / FAILED / NOT CONFIGURED).

## 4. Model & provider configuration

OpenAI-compatible chat-completions with `response_format: json_object`,
Pydantic validation of every response, retry only for malformed/invalid JSON
(transport errors fail immediately and honestly). Config via server env:
`LLM_API_KEY` (required for AI mode), `LLM_BASE_URL` (default
`https://api.openai.com/v1`), `LLM_MODEL` (default `gpt-4o-mini`),
`EVALUATOR_MODEL` (optional, defaults to `LLM_MODEL`), `LLM_TIMEOUT_S` (60).
No key is ever sent to the frontend; the Luxor key is never used for LLM
inference.

## 5. Test results (verbatim)

- `WORKPILOT_DB=… /opt/hermes/.venv/bin/python -m pytest tests/ -q`
  → **62 passed in 17.50s** (39 pre-existing incl. all 9 Luxor SDK lifecycle
  tests + 23 new Phase 4 tests, all with a mocked provider — zero paid calls)
- `npx tsc --noEmit -p tsconfig.json` → **TSC_EXIT=0**
- `npm run build` → dist built (main.js 240.6 kB)
- `WORKPILOT_BASE=… python tests/e2e_journey.py` → **0 failed** (22 checks:
  demo mode labelled, AI button honestly disabled without a key, chat, plan,
  sandbox fallback labelled, report, history, agents-status honest, mobile)
- `python scripts/smoke_real.py` (no key) → exits 2 with "NO LLM_API_KEY …
  Nothing was faked." — honest refusal.

## 6. Two sessions produce different scenarios

`test_two_sessions_produce_different_scenarios` asserts different company,
central problem, briefing text and first question across two sessions; the
orchestrator compares each new blueprint's fingerprint against the last 8
stored scenarios and regenerates (≤3 attempts) on near-duplicates —
Jaccard ≥0.55 on the central problem, or same company+industry with conflict
≥0.6 / deliverable ≥0.7 is rejected. `test_questions_not_from_static_list`
asserts generated questions differ from the old fixed EVENTS list.

## 7. Follow-ups react to previous answers

`test_followups_react_to_previous_answers` runs a full AI-mode journey with a
mocked provider and asserts the prompts sent to the stakeholder agents
contain the candidate's exact previous replies; `test_questions_contextually_
relevant` asserts scenario facts (company, problem, deadline) appear in the
prompts; `test_no_repeated_questions_within_session` asserts no question is
asked twice.

## 8. Evaluator uses the generated scenario + full interaction

`test_evaluator_receives_full_context` asserts the evaluator prompt includes
the blueprint (company, role, problem, hidden objectives, criteria), the
complete transcript and the submitted plan; `test_evaluation_never_includes_
luxor` asserts the Luxor status string never reaches the evaluator prompt;
`test_overall_computed_in_backend_and_hardened` asserts scores are clamped
1–5, untested dimensions are "Not assessed" and excluded from the
backend-computed overall, and the training disclaimer is present.

## 9. Exact manual setup steps

1. Unzip; `cd frontend && npm install && node build.mjs` (or use `run.sh` /
   `run.ps1`, which build and start everything).
2. Start the backend: `cd backend && uvicorn app.main:app --port 8000`
   (set `WORKPILOT_DB` to a persistent path).
3. Demo Mode works immediately at http://localhost:8000.
4. For AI Mode, set server-side env: `LLM_API_KEY` (+ optional
   `LLM_BASE_URL`, `LLM_MODEL`, `EVALUATOR_MODEL`), restart, confirm the
   landing page shows the AI button enabled.
5. Verify agents honestly: `GET /api/agents/status`, then
   `cd backend && python scripts/smoke_real.py` (makes ~5 REAL paid calls,
   one per agent, and reports per-agent OK/FAIL).
6. Optional Luxor: set `LUXOR_API_KEY` server-side; submit a plan and confirm
   the badge shows "Luxor Sandbox (live)" instead of "LOCAL FALLBACK".
7. Tests: `cd backend && python -m pytest tests/ -q` (mocked, no paid calls).

## 10. Updated ZIP

`workpilot-phase4.zip` — the complete project INCLUDING `backup-pre-phase4/`
(the pre-modification tree, per instruction). Not deployed; no accounts,
spending, or publishing.

## Unverified (stated plainly)

- Live Luxor Sandbox execution — no LUXOR_API_KEY here; SDK path covered by
  the 9 mocked lifecycle tests only.
- Live LLM agent calls — no LLM_API_KEY here; every agent path is
  mock-tested; run `scripts/smoke_real.py` with real credentials to verify.
- Windows run.ps1 smoke run — no PowerShell in this Linux container.

# WorkPilot — Phase 4.1 Change Report
## Agent Intelligence, Live Monitoring & Virtual Office UI

Date: 2026-12-14 · Status: COMPLETE (not deployed)

## Files created
- backend/tests/test_phase41.py — 18 new mocked tests (plan validation,
  question dedup, uniqueness, retry, per-session status, smoke security)
- frontend/src/office.tsx — virtual office components (Sidebar, OfficeScene
  interactive SVG, Inspector tabs, agent-state derivation)
- frontend/src/App.tsx — REWRITTEN: three-panel layout, session resume,
  retry, agent-state wiring, mobile drawers
- tests/shots41.py — UI journey with assertions + screenshots (desktop+mobile)
- screenshots41/ — 8 screenshots
- backup-pre-phase4.1/ — 738-file pre-phase backup (included in the ZIP)
- CHANGE-REPORT-4.1.md (this file)

## Files modified
- backend/app/agents/orchestrator.py — rewritten: session-stub-first (Director
  traces bound to real sid), blueprint + plan validation with repair-by-redesign
  (2), duplicate rejection over 3 attempts (problem/company+industry/conflict/
  deliverable/intents/questions), question dedup with same-agent regeneration,
  adaptive next events; persistent failure deletes the stub session honestly
- backend/app/agents/stakeholders.py — rewritten: in-fiction, full transcript,
  reacts to latest reply, decisions-aware, never repeats questions, may adapt
  planned intent when the candidate's decisions make it unrealistic
- backend/app/agents/diagnostics.py — last_success(), agent_status_for_session()
  with "NO CALLS IN SESSION" semantics, sid in trace SELECT, last_success_ts
- backend/app/simulation/uniqueness.py — stopwords, content tokens,
  fingerprint(blueprint, conv_plan) with intent tokens; dict/model-safe _g()
- backend/app/simulation/engine.py — retry(sid) preserving answers;
  question_history (db.recent_questions(30)) wired into respond/retry
- backend/app/db.py — recent_blueprints (with conv_plan), recent_questions,
  delete_session
- backend/app/main.py — GET /api/sessions, GET /api/agents/status (+
  last_success_ts), GET /api/sessions/{id}/agents-status,
  POST /api/sessions/{id}/retry, secured POST /api/agents/smoke-test
  (SMOKE_ADMIN_TOKEN → X-Admin-Token → confirm:true ladder), _public returns
  conv_plan
- backend/tests/test_phase4_agents.py — fixtures updated for the stricter
  uniqueness checks (per-session intent vocabularies; smoke-security assertions)
- frontend/src/types.ts, api.ts — SessionAgentsStatus, SessionListItem,
  conv_plan, sessionsList/sessionAgentsStatus/retry API calls
- frontend/src/views/views.tsx — Conversation: optional onRetry/onBusy props
  (retry button after AI errors)
- frontend/src/styles.css — Phase 4.1 layout + mobile drawers
- README.md — Phase 4.1 section

## Verbatim test results (commands + output)
1. `cd backend && WORKPILOT_DB=/opt/data/cache/scratch/phase41-test.db
   /opt/hermes/.venv/bin/python -m pytest tests/ -q`
   → `80 passed in 18.67s` (62 preserved Phase-1..4 tests + 18 new)
2. `cd frontend && npx tsc --noEmit` → exit 0 (clean)
3. `/opt/hermes/.venv/bin/python tests/e2e_journey.py` → `22 checks, 0 failed`
4. `/opt/hermes/.venv/bin/python tests/shots41.py` → `SCREENSHOTS_OK`
   (asserts sidebar, office SVG, inspector tabs, agent card, mobile drawers;
   screenshots41/ desktop 1440×900 + mobile 390×844)

## Agent-by-agent status (honest — no LLM_API_KEY configured here)
- Scenario Director: NOT CONFIGURED (mocked tests only; live path untested)
- Manager Agent: NOT CONFIGURED (same)
- Teammate Agent: NOT CONFIGURED (same)
- Client Agent: NOT CONFIGURED (same)
- Evaluator Agent: NOT CONFIGURED (same)
All five agents' logic is verified via the mocked provider (80 tests); the
per-session status endpoint reports "NO CALLS IN SESSION" when idle and FAILED
honestly on errors. Live operation must be verified with the manual smoke test
below — mocks never prove live agents work.

## Proof of two different generated scenarios
Covered by tests (mocked provider): `test_phase41.py` creates consecutive AI
sessions and asserts the second is rejected when near-identical and accepted
when distinct; `test_phase4_agents.py` fixtures generate distinct blueprints
(different company/problem/conflict/deliverable/intents) per session. The
production behaviour: two real AI sessions are compared across six fingerprint
components and near-duplicates are rejected with an honest error.

## Remaining limitations (unchanged, stated honestly)
- Live LLM agent calls UNVERIFIED — no LLM_API_KEY in this environment.
  Manual: set LLM_API_KEY (server env), then POST /api/agents/smoke-test with
  SMOKE_ADMIN_TOKEN + X-Admin-Token + {"confirm": true} (warns: multiple paid
  requests), or run backend/scripts/smoke_real.py.
- Live Luxor Sandbox UNVERIFIED — no LUXOR_API_KEY; SDK path mocked only;
  verified stays false until a genuine workspace run.
- Windows run.ps1/run.bat unverifiable in this Linux container.
- Nothing deployed; no external spend; no credentials in any file.

## What was NOT changed
Phase 1–4 functionality, the Luxor integration and provider architecture, the
scoring rubric, Demo Mode, and all 62 pre-existing tests (all still pass).

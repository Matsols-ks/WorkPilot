# WorkPilot — Architecture & Task Plan (Phase 1)

Purpose: mini AI-powered workplace simulation for students/fresh grads. MVP = ONE scenario:
"Junior Operations Associate — Launch Rescue."

## Assumptions (stated up front)
- No real AI inference provider is available/allowed (no keys, no spend), so the "AI-powered"
  conversation and evaluator are deterministic, rule-based engines — designed behind clean
  interfaces so a real LLM can be dropped in later. The evaluator is an independent module
  that consumes only the transcript + plan (never the simulation's internal expectations).
- "Luxor Sandbox" credentials are NOT available in this environment. The integration is
  implemented server-side against a documented REST shape (session create → transfer plan →
  execute → poll result). With no `LUXOR_API_KEY` set, it falls back to a clearly-labeled
  deterministic local sandbox runner that runs the SAME validation script (a standalone
  Python file) in an isolated temp directory and returns the SAME JSON contract.
  This fallback is marked UNVERIFIED against the real service.
- Deployment instructions only — nothing is deployed.

## Stack
- Frontend: React 18 + TypeScript, bundled with esbuild (single `main.js` + `index.html`),
  no runtime framework CSS dependency; plain responsive CSS. Typecheck with tsc.
- Backend: Python FastAPI (chosen: already available in the runtime venv, clean async API
  structure, built-in OpenAPI docs) + uvicorn. SQLite via Python stdlib `sqlite3`.
- Tests: pytest + FastAPI TestClient (API/journey/evaluator/luxor tests, run offline),
  Playwright headless Chromium for the E2E browser journey.
- One run command: `./run.sh` (builds frontend if needed, starts server at :8000).

## Architecture

    browser (React+TS SPA)
        |  fetch /api/*
        v
    FastAPI (backend/app/main.py)  ---- serves frontend/dist as static SPA
        |
        +-- simulation module (backend/app/simulation/)
        |      scenario.py   — the Launch Rescue script (events, speakers, prompts)
        |      engine.py     — session state machine (briefing → events → plan → report)
        +-- evaluation module (backend/app/evaluation/evaluator.py)
        |      independent: scores 5 dimensions 1–5 from transcript + plan,
        |      quotes only actual user text as evidence, emits report JSON
        +-- luxor module (backend/app/luxor/)
        |      client.py         — LuxorClient (REST shape, key from env, never frontend)
        |      fallback.py       — local deterministic sandbox runner (isolated temp dir,
        |                         | subprocess, same JSON contract) — labeled fallback
        |      validate_plan.py  — deterministic Python validation script:
        |                          missing owners, missing deadlines, priorities,
        |                         invalid dependencies (unknown refs, cycles),
        |                         schedule inconsistencies
        +-- db.py — SQLite (data/workpilot.db): sessions + reports persisted

## API (clean structure)
    POST /api/sessions                 -> {session_id, briefing}
    GET  /api/sessions/{id}           -> full session state (resume support)
    POST /api/sessions/{id}/respond   -> {event_id, text} -> next event | plan stage
    POST /api/sessions/{id}/plan      -> structured plan JSON -> luxor execution result
    POST /api/sessions/{id}/evaluate  -> final report (scores, evidence, strengths,
                                         improvements, next challenge, disclaimer)

## Data model (SQLite)
    sessions(id TEXT PK, created_at, stage, briefing TEXT, events JSON,
             responses JSON, plan JSON, luxor_result JSON, report JSON)

## Scenario design (one complete flow)
1. Landing → Start Simulation.
2. Briefing: virtual manager Priya (Head of Ops) — SaaS product "Atlas" launch in 10 days,
   QA found a data-migration blocker, marquee client waiting.
3. Conversation: 5 events from manager / teammate (Dev, QA engineer) / client (Marc,
   client-side stakeholder). Each event ends with a prompt the user must answer in text.
4. Plan form (structured, not free-text): launch_date, tasks[] with title/owner/deadline/
   priority/depends_on, plus stakeholder_communication (checkbox) and risk_note.
5. Luxor execution of validation script; genuine status + findings shown.
6. Report: 5 dimensions × score 1–5 + quoted evidence + strengths/improvements +
   one next challenge + disclaimer (scores do not predict hiring success).

## Evaluator design (evidence-based, no invention)
- Ownership: does user take responsibility / propose concrete actions vs deflect ("not my
  job", blame). Prioritisation: names the blocker first, sequencing language, plan task
  priorities align with blocker. Communication: acknowledges stakeholders, proposes updates,
  asks clarifying questions. Collaboration: involves teammate/client, delegates, offers help.
- Adaptability: adjusts plan under new constraints (client wants date, QA needs time).
- Every score point cites a verbatim substring from an actual user response or plan field.
  If a dimension has no supporting text, score is 2 with evidence "no relevant evidence found
  in your responses" — never invented.

## Task plan (implemented in this order)
1. Scaffold backend (FastAPI app, db, config) 
2. Simulation scenario + engine 
3. Luxor module (client + local fallback + validate_plan.py) 
4. Evaluator module 
5. Frontend (TSX components: Landing, Briefing, Conversation, PlanForm, LuxorResult, Report) 
6. CSS responsive + loading/error/empty states 
7. Backend tests (pytest) + E2E Playwright journey 
8. README, run.sh, review pass, final report

## Out of scope (deliberately)
Multiple job roles, generic chatbot, accounts, deployment, real LLM calls, real Luxor calls.

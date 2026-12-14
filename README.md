# WorkPilot 🧭

A mini AI-powered workplace simulation for college students and fresh graduates.
Practice ONE realistic workplace challenge end-to-end and get an evidence-based
skill report.

**MVP scenario:** *Junior Operations Associate — Launch Rescue* — a SaaS product
launch is slipping; handle your manager, a teammate, and a client, then submit a
launch recovery plan that is validated in a sandbox.

## Quick start (one command)

### Linux / macOS

    ./run.sh

`run.sh` uses the ACTIVE Python environment (`$PYTHON`, else the first `python3`/`python`
on PATH) — no hardcoded interpreter path. Missing backend dependencies are installed
automatically from `requirements.txt`.

### Windows (PowerShell)

    .\run.ps1

### Windows (CMD)

    run.bat

Both scripts prefer `.\venv\Scripts\python.exe` if it exists, otherwise the `python` on
PATH; both auto-install from `requirements.txt` when FastAPI/uvicorn are missing, and
build the frontend with npm if `frontend\dist` is absent.

Then open **http://localhost:8000**. (First run installs/builds the frontend if
`frontend/dist` is missing; the bundled build ships with the repo so it usually
starts immediately.)

Requirements: Python 3.11+ (`pip install -r requirements.txt`), Node 18+ and npm
(only needed to rebuild the frontend or run `tsc`). For REAL Luxor sandbox runs, the
`luxor-ai` SDK must be installed and `LUXOR_API_KEY` set server-side; without it the
clearly-labeled LOCAL FALLBACK runner is used.

## Manual steps (equivalent)

    # frontend (already built into frontend/dist)
    cd frontend && npm install && node build.mjs        # bundle
    ./node_modules/.bin/tsc --noEmit -p tsconfig.json   # typecheck

    # backend (use the ACTIVE python of your venv — shown here as `python`)
    cd backend && python -m uvicorn app.main:app --port 8000

## Tests

    # all backend tests: API journey, rigorous rubric, mocked Luxor SDK, LLM provider
    cd backend && python -m pytest tests/ -q            # 29 tests
    ./run.sh &   # then:
    python tests/e2e_journey.py                         # 14-check browser E2E

## Architecture

See `ARCHITECTURE.md` for the full Phase-1 plan. In short:

- `frontend/` — React 18 + TypeScript (strict), bundled by esbuild. Views: Landing,
  Briefing, Conversation (5 events), PlanForm (structured), Report.
- `backend/app/main.py` — FastAPI: `POST /api/sessions`, `GET /api/sessions/{id}`,
  `POST .../respond`, `POST .../plan`, `POST .../evaluate`.
- `backend/app/simulation/` — scenario script + session engine (SQLite-backed).
- `backend/app/evaluation/` — independent evaluator; scores 5 dimensions 1–5
  (Ownership, Prioritisation, Communication, Collaboration, Adaptability) with
  verbatim evidence from the user's own responses. Never invents evidence; the UI
  carries a disclaimer that scores do NOT predict real hiring success.
- `backend/app/luxor/` — Luxor Sandbox integration, **server-side only**.
  `client.py` uses the OFFICIAL Python SDK (`pip install luxor-ai`,
  `from luxor_ai import Sandbox`): `Sandbox.create(auth_token=..., wait=True)`
  (the SDK's documented `auth_token` parameter; the value is read from the
  server env var `LUXOR_API_KEY` and never reaches the frontend or the repo)
  → `session.fs.write_text("/home/tenki/plan.json", ...)` and
  `"/home/tenki/validate_plan.py"` (the sandbox working directory) →
  `session.exec("python3", "validate_plan.py", "plan.json", cwd="/home/tenki")`
  → documented `CommandResult` fields (`ok`, `exit_code`, `signal`, `reason`,
  `stdout_text`, `stderr_text`; timeouts raise `CommandTimeoutError`) →
  `session.close()` in a `finally` block.
  Without `LUXOR_API_KEY` it falls back to `fallback.py`: an isolated temp-dir
  sandbox that runs the SAME `validate_plan.py` (missing owners, missing
  deadlines, priorities, invalid/unknown dependencies, dependency cycles,
  schedule inconsistencies) and returns the same JSON contract, labeled
  `verified: false` and shown in the UI as "LOCAL FALLBACK RUNNER".
  Real-service behavior is UNVERIFIED until run with real credentials.
- `backend/app/llm/` — OPTIONAL LLM provider interface (server-side). It is NOT
  wired into the simulation: the conversation is a deterministic script and
  stays the default. `GET /api/llm-status` reports honestly — `connected: false`
  when no `LLM_API_KEY` is configured. Configure with `LLM_API_KEY` (+ optional
  `LLM_BASE_URL`, `LLM_MODEL`); LLM output can never determine scores.
- SQLite (`backend/data/workpilot.db`) persists sessions, plans, sandbox results
  and reports.

## Deployment (instructions only — NOT deployed)

1. Build the frontend: `cd frontend && npm install && node build.mjs`.
2. Run with any ASGI server: `uvicorn app.main:app --app-dir backend --host 0.0.0.0 --port $PORT`
   (or containerize: `python:3.12-slim`, install `fastapi uvicorn`, copy repo, CMD as above).
3. Set env vars in the deployment: `LUXOR_API_KEY` (server-side only; used via the
   SDK's `auth_token` parameter), `WORKPILOT_DB=/path/to/workpilot.db`
   (persistent volume), `WORKPILOT_SANDBOX_DIR` (writable temp dir), and
   optionally `LLM_API_KEY` / `LLM_BASE_URL` / `LLM_MODEL`.
4. Put behind HTTPS (e.g. a reverse proxy) before sharing publicly.
5. Verify the Luxor badge switches from "LOCAL FALLBACK" to "Luxor Sandbox (live)".

## Honest limitations

- Conversation and evaluation are deterministic rule engines, not LLM calls: the
  optional LLM provider (`backend/app/llm/`) is an interface only and is NOT wired
  into the simulation; `/api/llm-status` reports `connected: false` until a real
  key is configured. The evaluator only quotes text you actually typed.
- The real Luxor Sandbox API call is UNVERIFIED (no credentials in this environment).
- Deployment instructions only: nothing has been deployed or published.

# WorkPilot — Phase 2.1 Change Report (Fix Integration and Startup Issues)

Base: Phase 2 source tree (unchanged MVP: one scenario, React 18 + strict TS
frontend, FastAPI backend, SQLite, rigorous rubric, LOCAL FALLBACK runner).
No rebuild; targeted fixes only. Nothing deployed, published, spent, or
account-created.

## 1. Files changed (targeted list)

- backend/app/luxor/client.py — auth, working dir, result handling fixes
- backend/tests/test_luxor_sdk.py — rewritten for the fixes (+3 tests)
- frontend/package.json — added "build" and "typecheck" npm scripts
- frontend/build.mjs — now emits dist/index.html (real bug found & fixed)
- frontend/index.html — NEW: page shell source used by the build
- README.md — Luxor SDK section rewritten to the real implementation
- (run.ps1, run.bat unchanged in logic; they call `npm run build`, which
  previously did not exist — now provided by frontend/package.json)

## 2. Exact fixes per issue

### Issue 1 — Luxor authentication
Verified against the installed SDK source (tenki_sandbox/sandbox.py:367):
`Sandbox.create(*, auth_token, api_key, ...)`. The old code passed
`api_key=_api_key()`. Fixed: now passes the SAME server-env value through the
documented `auth_token` parameter:
`Sandbox.create(auth_token=_api_key(), name=..., wait=True)`. The value still
comes only from the server env var LUXOR_API_KEY and is never exposed to the
frontend or committed.

### Issue 2 — Luxor working directory
Old code wrote files with relative paths and executed with `cwd="/"`. Fixed:
absolute paths inside the sandbox working directory /home/tenki (confirmed in
SDK source) — `fs.write_text("/home/tenki/plan.json")`,
`fs.write_text("/home/tenki/validate_plan.py")`,
`exec("python3", "validate_plan.py", "plan.json", cwd="/home/tenki")`.
Constants WORKDIR/REMOTE_PLAN_PATH/REMOTE_SCRIPT_PATH defined once.

### Issue 3 — Luxor result handling
Verified CommandResult against SDK source (tenki_sandbox/models.py:36-66).
Removed the undocumented `.timed_out` / `.errno` usage. Now uses only
documented fields: `.ok`, `.exit_code`, `.signal`, `.reason`, `.stdout_text`,
`.stderr_text`. Timeouts are handled via the SDK's documented
`CommandTimeoutError` raised by `exec(timeout=...)`. Failure summaries now
report `exit_code=N [signal=...] [reason=...]` plus stderr.

### Issue 4 — Windows build
Added `"build": "node build.mjs"` (and `"typecheck"`) to
frontend/package.json, so the `npm run build` calls in run.ps1/run.bat are now
valid. REAL BUG FOUND while testing the dist-missing startup flow:
build.mjs never emitted index.html (the original dist/index.html had been
hand-placed), so a fresh build produced a dist the server 500s on. Fixed:
frontend/index.html is now a source file and build.mjs copies it into
dist/. Tested end-to-end (see §3): with frontend/dist DELETED, run.sh
rebuilt a complete dist and the server returned HTTP 200; `npm run build`
(the exact command the Windows scripts invoke) also produced a complete dist.

### Issue 5 — Documentation
README.md Luxor section rewritten to match the REAL SDK implementation:
`auth_token` parameter, /home/tenki working directory, documented
CommandResult fields, CommandTimeoutError. Env vars documented: LUXOR_API_KEY
(server-side only), optional LLM_API_KEY / LLM_BASE_URL / LLM_MODEL,
WORKPILOT_DB, WORKPILOT_SANDBOX_DIR. Removed the stale LUXOR_API_URL
reference (the SDK base_url is not overridden by our code). Windows commands
(run.ps1 / run.bat) were already documented in Phase 2 and remain accurate.

### Issue 6 — LLM honesty
No code change was needed: the LLM provider remains interface-only, NOT
wired into the simulation engine; the deterministic simulation is the default
and only conversation path. Verified live that GET /api/llm-status returns
`{"connected":false, ..., "note":"No LLM is connected: no server-side
LLM_API_KEY configured. The deterministic simulation is in use; nothing is
simulated as AI."}`. README now states explicitly that contextual AI is NOT
active and that LLM output can never determine scores.

### Issue 7 — Testing
See verbatim results below. Windows scripts could NOT be executed in this
Linux container (no pwsh/PowerShell or wine available) — verified statically
plus by running their exact inner commands (npm install/npm run build/python
resolution logic mirrors run.sh, which was executed live).

## 3. Test results (verbatim)

Backend (all tests incl. 3 new SDK-argument/path/failure tests):
    $ cd backend && python -m pytest tests/ -q
    29 passed in 4.30s

New SDK tests cover: auth via `auth_token` (asserts `api_key` is NOT passed),
file writes to /home/tenki/plan.json + /home/tenki/validate_plan.py, exec
cwd=/home/tenki, failure summaries using exit_code/signal/reason, timeout via
CommandTimeoutError, create failure, and honest local fallback.

TypeScript strict typecheck:
    $ npx tsc --noEmit -p tsconfig.json
    TSC_CLEAN (exit 0, no output)

Browser E2E (Playwright, server running on freshly rebuilt dist):
    $ python tests/e2e_journey.py
    0 failed of 14

Missing-dist startup flow (real execution):
    $ rm -rf frontend/dist && ./run.sh   # build-if-missing path
    [workpilot] building frontend…
    dist/assets/main.js   230.8kb
    dist/assets/main.css    3.8kb
    frontend built -> dist/assets/main.js + dist/index.html
    $ curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/
    200
    $ curl -s http://localhost:8000/api/llm-status
    {"connected":false,"provider":null,"model":null,"note":"No LLM is connected: no server-side LLM_API_KEY configured. The deterministic simulation is in use; nothing is simulated as AI."}

npm build script (the command run.ps1/run.bat invoke):
    $ cd frontend && npm run build
    ⚡ Done in 103ms
    frontend built -> dist/assets/main.js + dist/index.html
    dist/: assets, index.html

run.sh syntax: `bash -n run.sh` → OK.

## 4. What remains UNVERIFIED (honest)

- LIVE Luxor sandbox execution: no LUXOR_API_KEY or real workspace exists in
  this environment. The SDK path is verified against the installed package
  source and mocked tests ONLY. Mocked tests do NOT prove the live path.
  Runs stay labeled sandbox="local-fallback", verified:false until a genuine
  execution through an actual Luxor workspace succeeds.
- Windows smoke run: run.ps1/run.bat were NOT executed (no PowerShell/wine in
  this Linux container). Their inner commands were verified individually.
- Live LLM: no LLM_API_KEY; the provider is interface + mocked tests only.

## 5. Exact manual actions for the owner

1. Set LUXOR_API_KEY in the SERVER environment (never the frontend, never
   committed), ensure `pip install -r requirements.txt` (installs luxor-ai),
   then submit one plan and confirm the report shows sandbox "luxor" with
   verified: true. Only then treat Luxor as live.
2. On Windows: run `.\run.ps1` (PowerShell) or `run.bat` (CMD) once as a smoke
   test; it resolves the active python (.\venv preferred), installs deps if
   missing, and builds the frontend via `npm run build` if dist is absent.
3. Optional: set LLM_API_KEY (+ LLM_BASE_URL/LLM_MODEL) to activate the LLM
   interface; check GET /api/llm-status flips to connected:true.
4. Deploy only when you choose to (README has instructions; nothing deployed).

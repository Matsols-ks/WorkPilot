# WorkPilot — Phase 2.2 Change Report (Final Luxor Lifecycle Fix)

Base: Phase 2.1 tree. No rebuild; targeted fixes only. Nothing deployed,
published, spent, or account-created.

## 1. Files changed

- backend/app/luxor/client.py — readiness-failure lifecycle + key scrubbing
- backend/tests/test_luxor_sdk.py — +4 mocked lifecycle/leak tests
- run.ps1, run.bat — interpreter detection order fixed
- (README.md — no changes needed; the 2.1 text already matches. Test count note
  updated in this report only.)

## 2. Exact fixes

### FIX 1 — Create-failure lifecycle (client.py)
Verified against the INSTALLED SDK source first:
- `WaitReadyFailedError` and `TemplateRuntimeFailedError` both exist and are
  exported by `luxor_ai` (tenki_sandbox/errors.py:255-267). Each is constructed
  as `__init__(self, message, sandbox=None)` and carries the live sandbox
  handle on `.sandbox` (which may be None). `Sandbox.close_if_open()`
  (sandbox.py:837) and `Sandbox.close()` (sandbox.py:807) both exist; the SDK's
  own `Sandbox.create` deliberately propagates `WaitReadyFailedError` WITHOUT
  closing the client, precisely so the caller can terminate the handle
  (sandbox.py:482) — confirming the caller-side cleanup duty implemented here.

Implementation in `_run_remote()`:
- `Sandbox.create(auth_token=..., wait=True)` is now wrapped in
  `try/except (WaitReadyFailedError, TemplateRuntimeFailedError)`.
- On catch: `handle = getattr(exc, "sandbox", None)`; if present it is closed
  via `_close_handle()` — `close_if_open()` when supported, else `close()` —
  which never raises. The handle's id is captured for the result.
- The genuine failure is preserved: summary = `"<ExceptionType>: <message>
  (sandbox handle closed)"`, returned with `status: "failed"`,
  `verified: False`. No faking, no retry.
- Key safety: new `_scrub()` removes the LUXOR_API_KEY value from EVERY error
  text (readiness failures, exec failures, and the outer generic
  `Luxor Sandbox call failed: ...` handler) before it is returned or logged.

### FIX 2 — Windows interpreter detection
Both scripts now prefer, in order:
1. `.\.venv\Scripts\python.exe`
2. `.\venv\Scripts\python.exe`
3. active `python` from PATH
run.ps1: explicit foreach over the two candidates with Test-Path; run.bat:
chained `if/else if` + `if not defined PY`. Verified statically (no PowerShell
or cmd.exe in this Linux container — see §4).

## 3. Test results (verbatim)

Backend (29 existing + 4 new = 33):
    $ cd backend && python -m pytest tests/ -q
    33 passed in 4.63s

New tests (mocked — they prove lifecycle logic, NOT live Luxor):
- test_wait_ready_failed_closes_handle — asserts status "failed", verified
  False, handle closed exactly once via close_if_open(), genuine exception
  type+message in the summary.
- test_template_runtime_failed_closes_handle — handle WITHOUT close_if_open
  falls back to close() and is closed.
- test_readiness_failure_without_handle_does_not_crash — err.sandbox = None
  returns a clean failure, session_id None, no exception.
- test_api_key_never_leaks_in_error_output — a key embedded in both a
  readiness-failure message and a generic create-failure message is absent from
  the entire JSON result; "[REDACTED]" appears instead.

TypeScript strict typecheck:
    $ npx tsc --noEmit -p tsconfig.json   ->  TSC_EXIT=0

Browser E2E (server live):
    $ python tests/e2e_journey.py
    (14 PASS lines...)
    0 failed of 14
    E2E_EXIT=0

## 4. What remains UNVERIFIED (honest)

- LIVE Luxor execution: no LUXOR_API_KEY or real workspace in this
  environment. The lifecycle fix is verified against SDK source + mocked tests
  only; runs remain sandbox="local-fallback", verified:false until a genuine
  execution through an actual Luxor workspace succeeds.
- Windows smoke run: run.ps1/run.bat were NOT executed (no PowerShell/wine in
  this Linux container). Interpreter logic verified by reading; one real
  Windows run is still needed.
- Live LLM: interface + mocked tests only; /api/llm-status honestly reports
  connected:false.

## 5. Exact manual actions for the owner

1. Set LUXOR_API_KEY in the SERVER environment; `pip install -r
   requirements.txt`; submit one plan and confirm the report shows
   sandbox "luxor" with verified: true. Only then treat Luxor as live.
2. On Windows run `.\run.ps1` once as a smoke test (expects python via
   .\.venv, .\venv, or PATH, in that order).
3. Optional: set LLM_API_KEY (+LLM_BASE_URL/LLM_MODEL) for the LLM interface.
4. Deploy only when you choose (README has instructions; nothing deployed).

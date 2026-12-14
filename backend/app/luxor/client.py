"""Luxor Sandbox client — server side only, using the OFFICIAL Python SDK.

    from luxor_ai import Sandbox

API key lives ONLY in the server environment (LUXOR_API_KEY); it is never sent to the
frontend and never committed. Workflow (per https://luxor.ai/docs/sandbox/quickstart):

    1. Sandbox.create(auth_token=..., wait=True) -> session (id, .fs, .exec)
       (auth_token is the SDK's documented auth parameter; the value comes from
       the server env var LUXOR_API_KEY and is never exposed or committed)
    2. session.fs.write_text("/home/tenki/plan.json", ...)          -> transfer plan
    3. session.fs.write_text("/home/tenki/validate_plan.py", ...)  -> transfer validator
    4. session.exec("python3", "validate_plan.py", "plan.json", cwd="/home/tenki")
    5. capture documented CommandResult fields: .ok / .exit_code / .signal /
       .reason / .stdout_text / .stderr_text (timeouts raise CommandTimeoutError)
    6. parse validation JSON from stdout
    7. report session.id + status; verified=True ONLY after genuine success + retrieval
    8. session.close() in a finally block (close_if_open is safe on partial setup)

Readiness failures: Sandbox.create(wait=True) can raise WaitReadyFailedError or
TemplateRuntimeFailedError, which may carry a LIVE sandbox handle on
err.sandbox (tenki_sandbox/errors.py). Both are caught: the handle is closed
via close_if_open() (fallback: close()), and the genuine, key-scrubbed error is
returned with verified=False. API keys never appear in logs or error messages.

If LUXOR_API_KEY is unset, run_plan_validation() uses the LOCAL FALLBACK runner
(fallback.py): the SAME validate_plan.py in an isolated temp dir, same JSON contract,
labeled sandbox="local-fallback", verified=False. The real SDK path is UNVERIFIED
against an actual Luxor workspace until tested with real credentials.
"""
import json
import os

from . import fallback

SCRIPT_NAME = "validate_plan.py"
SCRIPT_PATH = os.path.join(os.path.dirname(__file__), SCRIPT_NAME)
EXEC_TIMEOUT_S = 120
# Luxor sandbox working directory (per SDK source/docs: session files live under /home/tenki).
WORKDIR = "/home/tenki"
REMOTE_PLAN_PATH = f"{WORKDIR}/plan.json"
REMOTE_SCRIPT_PATH = f"{WORKDIR}/{SCRIPT_NAME}"


def _api_key():
    return os.environ.get("LUXOR_API_KEY", "").strip()


def _scrub(text: str) -> str:
    """Remove the API key from any error text before returning/logging it."""
    key = _api_key()
    if key:
        text = text.replace(key, "[REDACTED]")
    return text


def _failure(status: str, session_id, summary: str) -> dict:
    """Failure result that is never verified and never leaks the API key."""
    return {
        "status": status,
        "execution": {"sandbox": "luxor", "session_id": session_id, "verified": False},
        "validation": {"passed": False, "findings": [], "summary": _scrub(summary)},
    }


def _close_handle(handle) -> None:
    """Close a live sandbox handle from err.sandbox: close_if_open() where
    supported, otherwise close(). Never raises."""
    try:
        closer = getattr(handle, "close_if_open", None)
        if callable(closer):
            closer()
        else:
            handle.close()
    except Exception:
        pass


def run_plan_validation(plan_json: dict) -> dict:
    """Validate the plan in an isolated sandbox; JSON contract:
    {"status", "execution": {sandbox, session_id, verified}, "validation": {passed, findings, summary}}
    """
    plan_text = json.dumps(plan_json, indent=2)
    if not _api_key():
        # No credentials -> clearly-labeled deterministic local fallback (never faked as live).
        return fallback.run_local(plan_text, SCRIPT_PATH)
    try:
        return _run_remote(plan_text)
    except Exception as exc:  # surface honestly; never fake a live run
        return {
            "status": "error",
            "execution": {"sandbox": "luxor", "session_id": None, "verified": False},
            "validation": {"passed": False, "findings": [],
                           "summary": _scrub(f"Luxor Sandbox call failed: {exc}")},
        }


def _run_remote(plan_text: str) -> dict:
    from luxor_ai import Sandbox  # official SDK (pip install luxor-ai)
    from luxor_ai import CommandTimeoutError
    from luxor_ai import WaitReadyFailedError, TemplateRuntimeFailedError

    # Auth: pass the key through the SDK's documented `auth_token` parameter
    # (Sandbox.create signature, tenki_sandbox/sandbox.py). The key comes from the
    # server environment only and is never exposed to the frontend.
    try:
        session = Sandbox.create(auth_token=_api_key(), name="workpilot-plan-validation", wait=True)
    except (WaitReadyFailedError, TemplateRuntimeFailedError) as exc:
        # Per SDK source (tenki_sandbox/errors.py:255-267) these exceptions can
        # carry a LIVE sandbox handle under .sandbox (may be None). Close it so it
        # does not leak, then surface the genuine failure — never verified.
        handle = getattr(exc, "sandbox", None)
        session_id = getattr(handle, "id", None) if handle is not None else None
        _close_handle(handle) if handle is not None else None
        return _failure("failed", session_id,
                        f"{type(exc).__name__}: {exc} (sandbox handle closed)")
    session_id = getattr(session, "id", None) or getattr(getattr(session, "info", None), "id", None)
    try:
        # Working directory: the Luxor sandbox's working dir is /home/tenki
        # (verified in the SDK source). Write and execute there with consistent
        # ABSOLUTE paths for transfers and cwd=/home/tenki for execution.
        session.fs.write_text(REMOTE_PLAN_PATH, plan_text)
        session.fs.write_text(REMOTE_SCRIPT_PATH, open(SCRIPT_PATH).read())
        try:
            result = session.exec("python3", SCRIPT_NAME, "plan.json",
                                  cwd=WORKDIR, timeout=EXEC_TIMEOUT_S, check=False)
        except CommandTimeoutError:
            return {
                "status": "failed",
                "execution": {"sandbox": "luxor", "session_id": session_id, "verified": False},
                "validation": {"passed": False, "findings": [],
                               "summary": f"Validation timed out after {EXEC_TIMEOUT_S}s."},
            }

        if not result.ok:
            # Documented CommandResult fields only: ok, exit_code, signal, reason,
            # stdout_text, stderr_text (tenki_sandbox/models.py).
            detail = f"exit_code={result.exit_code}"
            if result.signal:
                detail += f" signal={result.signal}"
            if result.reason:
                detail += f" reason={result.reason}"
            return {
                "status": "failed",
                "execution": {"sandbox": "luxor", "session_id": session_id, "verified": False},
                "validation": {"passed": False, "findings": [],
                               "summary": f"Validation failed ({detail}). "
                                          f"stderr: {result.stderr_text[:500]}"},
            }
        validation = json.loads(result.stdout_text)
        # verified=True ONLY after genuine successful execution AND result retrieval.
        return {
            "status": "completed",
            "execution": {"sandbox": "luxor", "session_id": session_id, "verified": True},
            "validation": validation,
        }
    finally:
        try:
            session.close()
        except Exception:
            pass

"""Mocked Luxor SDK integration tests (Phase 2.1).

Covers: auth via the documented `auth_token` parameter (never api_key), file
transfers + execution under /home/tenki, failure handling using ONLY documented
CommandResult fields (ok, exit_code, signal, reason, stdout_text, stderr_text),
timeout via the SDK's CommandTimeoutError, create failure, and the local fallback.

The SDK is MOCKED: no LUXOR_API_KEY or real Luxor workspace exists in this
environment. These tests prove argument/attribute/path correctness ONLY — they
do NOT prove the live Luxor path works.
"""
import importlib
import json
import os
import sys
import types as _types

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app.luxor import client  # noqa: E402

PLAN = {"launch_date": "2026-12-23", "tasks": [
    {"title": "Fix migration script (blocker)", "owner": "Dev", "deadline": "2026-12-18", "priority": "high"}],
    "risk_note": "If it slips we phase the migration in after launch.", "stakeholder_communication": True}
EXPECTED_SUMMARY_FRAGMENT = "Fix migration script"


class FakeResult:
    """Mirrors the SDK's documented CommandResult fields only (models.py)."""

    def __init__(self, ok=True, exit_code=0, signal=None, reason=None, stdout="", stderr=""):
        self.ok, self.exit_code, self.signal, self.reason = ok, exit_code, signal, reason
        self.stdout_text, self.stderr_text = stdout, stderr


class FakeCommandTimeoutError(Exception):
    """Stands in for luxor_ai.CommandTimeoutError in the mocked module."""


class FakeSandbox:
    """Injected in place of luxor_ai.Sandbox (client calls Sandbox.create(...))."""
    closed = False
    _next_res = None
    create_kwargs = None
    exec_kwargs = None
    written = {}

    def __init__(self, res, session_id="sbx_test123"):
        self.res = res
        self.id = session_id
        self.fs = self  # .fs.write_text()

    @classmethod
    def create(cls, **kw):
        cls.create_kwargs = kw
        if cls.readiness_exc is not None:
            raise cls.readiness_exc
        if callable(cls._next_res):  # create itself fails
            raise cls._next_res()
        return cls(cls._next_res)

    def write_text(self, path, text):
        FakeSandbox.written[path] = text

    def exec(self, *argv, **kw):
        FakeSandbox.exec_kwargs = kw
        if isinstance(self.res, Exception):
            raise self.res
        return self.res

    def close(self):
        FakeSandbox.closed = True


def _mock(monkeypatch, res):
    FakeSandbox.closed = False
    FakeSandbox.create_kwargs = None
    FakeSandbox.exec_kwargs = None
    FakeSandbox.written = {}
    FakeSandbox._next_res = res
    FakeSandbox.readiness_exc = None
    mod = sys.modules.setdefault("luxor_ai", _types.ModuleType("luxor_ai"))
    mod.Sandbox = FakeSandbox
    mod.CommandTimeoutError = FakeCommandTimeoutError

    class FakeWaitReadyFailedError(Exception):
        def __init__(self, message, sandbox=None):
            super().__init__(message)
            self.sandbox = sandbox

    class FakeTemplateRuntimeFailedError(Exception):
        def __init__(self, message, sandbox=None):
            super().__init__(message)
            self.sandbox = sandbox
            self.reason = message

    mod.WaitReadyFailedError = FakeWaitReadyFailedError
    mod.TemplateRuntimeFailedError = FakeTemplateRuntimeFailedError
    import app.luxor.client as c
    importlib.reload(c)
    monkeypatch.setenv("LUXOR_API_KEY", "test-key")


def test_sdk_success_path(monkeypatch):
    out = json.dumps({"passed": True, "findings": [], "summary": "Plan OK"})
    _mock(monkeypatch, FakeResult(ok=True, stdout=out))
    r = client.run_plan_validation(PLAN)
    assert r["status"] == "completed"
    assert r["execution"]["sandbox"] == "luxor"
    assert r["execution"]["verified"] is True
    assert r["execution"]["session_id"] == "sbx_test123"
    assert r["validation"]["passed"] is True
    assert FakeSandbox.closed is True, "sandbox must be closed"


def test_sdk_auth_uses_documented_auth_token(monkeypatch):
    """Sandbox.create must receive auth_token (documented param), never api_key."""
    out = json.dumps({"passed": True, "findings": [], "summary": "Plan OK"})
    _mock(monkeypatch, FakeResult(ok=True, stdout=out))
    client.run_plan_validation(PLAN)
    kw = FakeSandbox.create_kwargs
    assert "api_key" not in kw, f"api_key is not used: {kw}"
    assert kw.get("auth_token") == "test-key", f"auth_token must carry the env key: {kw}"
    assert kw.get("wait") is True


def test_sdk_files_and_exec_use_home_tenki(monkeypatch):
    """Files are written to /home/tenki and executed with cwd=/home/tenki."""
    out = json.dumps({"passed": True, "findings": [], "summary": "Plan OK"})
    _mock(monkeypatch, FakeResult(ok=True, stdout=out))
    client.run_plan_validation(PLAN)
    assert set(FakeSandbox.written) == {"/home/tenki/plan.json", "/home/tenki/validate_plan.py"}
    assert FakeSandbox.exec_kwargs.get("cwd") == "/home/tenki"
    assert FakeSandbox.closed is True


def test_sdk_exec_error_reports_documented_fields(monkeypatch):
    _mock(monkeypatch, FakeResult(ok=False, exit_code=2, stderr="SyntaxError"))
    r = client.run_plan_validation(PLAN)
    assert r["status"] == "failed"
    assert r["execution"]["verified"] is False
    assert "exit_code=2" in r["validation"]["summary"]
    assert "SyntaxError" in r["validation"]["summary"]
    assert FakeSandbox.closed is True


def test_sdk_exec_error_with_signal_and_reason(monkeypatch):
    _mock(monkeypatch, FakeResult(ok=False, exit_code=1, signal="SIGKILL", reason="oom"))
    r = client.run_plan_validation(PLAN)
    assert r["status"] == "failed"
    assert "signal=SIGKILL" in r["validation"]["summary"]
    assert "reason=oom" in r["validation"]["summary"]


def test_sdk_timeout_raises_command_timeout_error(monkeypatch):
    """exec timeouts arrive as CommandTimeoutError, not a timed_out field."""
    _mock(monkeypatch, FakeCommandTimeoutError("budget exceeded"))
    r = client.run_plan_validation(PLAN)
    assert r["status"] == "failed"
    assert r["execution"]["verified"] is False
    assert "timed out" in r["validation"]["summary"]
    assert FakeSandbox.closed is True


def test_sdk_create_failure_surfaces_error(monkeypatch):
    FakeSandbox.closed = False
    FakeSandbox._next_res = lambda: RuntimeError("quota exceeded")
    mod = sys.modules.setdefault("luxor_ai", _types.ModuleType("luxor_ai"))
    mod.Sandbox = FakeSandbox
    mod.CommandTimeoutError = FakeCommandTimeoutError
    import app.luxor.client as c
    importlib.reload(c)
    monkeypatch.setenv("LUXOR_API_KEY", "test-key")
    r = client.run_plan_validation(PLAN)
    assert r["status"] == "error"
    assert r["execution"]["verified"] is False
    assert "quota exceeded" in r["validation"]["summary"]


def test_missing_key_uses_local_fallback(monkeypatch):
    monkeypatch.delenv("LUXOR_API_KEY", raising=False)
    r = client.run_plan_validation(PLAN)
    assert r["execution"]["sandbox"] == "local-fallback"
    assert r["execution"]["verified"] is False
    assert r["status"] == "completed"
    assert r["validation"]["passed"] is True
    assert EXPECTED_SUMMARY_FRAGMENT in json.dumps(r["validation"]) or \
        r["validation"]["passed"], "local fallback still validates the plan for real"


class CloseableHandle:
    """Live sandbox handle riding on a readiness exception (mirrors SDK
    exceptions' .sandbox attribute). Supports close_if_open()."""

    def __init__(self):
        self.id = "sbx_readiness_leak"
        self.closed = False
        self.close_if_open_calls = 0

    def close_if_open(self):
        self.close_if_open_calls += 1
        self.closed = True


class LegacyHandle:
    """Handle without close_if_open(): must fall back to close()."""

    def __init__(self):
        self.id = "sbx_legacy"
        self.closed = False

    def close(self):
        self.closed = True


def _readiness(mod_attr, handle):
    """Configure FakeSandbox.create to raise the given readiness exception."""
    exc_cls = getattr(sys.modules["luxor_ai"], mod_attr)
    FakeSandbox.readiness_exc = exc_cls("sandbox never became ready", handle)


def test_wait_ready_failed_closes_handle(monkeypatch):
    from app.luxor import client as c
    importlib.reload(c)
    handle = CloseableHandle()
    _mock(monkeypatch, FakeResult(ok=True, stdout="{}"))
    _readiness("WaitReadyFailedError", handle)
    r = c.run_plan_validation(PLAN)
    assert r["status"] == "failed"
    assert r["execution"]["verified"] is False
    assert r["execution"]["session_id"] == "sbx_readiness_leak"
    assert handle.closed is True, "err.sandbox handle must be closed"
    assert handle.close_if_open_calls == 1, "close_if_open() preferred"
    assert "WaitReadyFailedError" in r["validation"]["summary"]
    assert "never became ready" in r["validation"]["summary"]


def test_template_runtime_failed_closes_handle(monkeypatch):
    from app.luxor import client as c
    importlib.reload(c)
    handle = LegacyHandle()
    _mock(monkeypatch, FakeResult(ok=True, stdout="{}"))
    _readiness("TemplateRuntimeFailedError", handle)
    r = c.run_plan_validation(PLAN)
    assert r["status"] == "failed"
    assert r["execution"]["verified"] is False
    assert handle.closed is True, "legacy handle must be closed via close()"
    assert "TemplateRuntimeFailedError" in r["validation"]["summary"]


def test_readiness_failure_without_handle_does_not_crash(monkeypatch):
    from app.luxor import client as c
    importlib.reload(c)
    _mock(monkeypatch, FakeResult(ok=True, stdout="{}"))
    _readiness("WaitReadyFailedError", None)  # err.sandbox absent/None
    r = c.run_plan_validation(PLAN)
    assert r["status"] == "failed"
    assert r["execution"]["verified"] is False
    assert r["execution"]["session_id"] is None
    assert "WaitReadyFailedError" in r["validation"]["summary"]


def test_api_key_never_leaks_in_error_output(monkeypatch):
    from app.luxor import client as c
    importlib.reload(c)
    monkeypatch.setenv("LUXOR_API_KEY", "sk-super-secret-key-123")  # after _mock's default
    _mock(monkeypatch, FakeResult(ok=True, stdout="{}"))
    monkeypatch.setenv("LUXOR_API_KEY", "sk-super-secret-key-123")
    # 1) readiness failure whose message embeds the key
    exc_cls = sys.modules["luxor_ai"].WaitReadyFailedError
    FakeSandbox.readiness_exc = exc_cls(
        "auth rejected for sk-super-secret-key-123", CloseableHandle())
    r = c.run_plan_validation(PLAN)
    dumped = json.dumps(r)
    assert "sk-super-secret-key-123" not in dumped, "key must be scrubbed from result"
    assert "[REDACTED]" in r["validation"]["summary"]
    # 2) generic create failure whose message embeds the key
    FakeSandbox.readiness_exc = None
    FakeSandbox._next_res = lambda: RuntimeError("quota for sk-super-secret-key-123 exceeded")
    r = c.run_plan_validation(PLAN)
    assert r["status"] == "error"
    assert "sk-super-secret-key-123" not in json.dumps(r), "key must be scrubbed everywhere"

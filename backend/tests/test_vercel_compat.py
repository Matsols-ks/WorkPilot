"""Regression tests for Vercel / serverless compatibility."""
import json
import os
import sqlite3
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

os.environ.setdefault("WORKPILOT_DB", os.path.join(os.path.dirname(__file__), "test.db"))
from app import db as appdb  # noqa: E402


def test_resolve_db_path_prefers_env_and_serverless_tmp(monkeypatch):
    monkeypatch.delenv("WORKPILOT_DB", raising=False)
    for var in ("VERCEL", "VERCEL_ENV", "AWS_LAMBDA_FUNCTION_NAME", "NOW_REGION"):
        monkeypatch.delenv(var, raising=False)
    assert os.path.abspath(appdb.resolve_db_path()) == os.path.abspath(appdb._REPO_DB_PATH)

    monkeypatch.setenv("VERCEL", "1")
    assert os.path.abspath(appdb.resolve_db_path()) == os.path.abspath(appdb._TMP_DB_PATH)

    monkeypatch.setenv("WORKPILOT_DB", "/custom/workpilot.db")
    assert appdb.resolve_db_path() == "/custom/workpilot.db"


def test_init_db_falls_back_to_tmp_on_readonly_fs(monkeypatch, tmp_path):
    monkeypatch.delenv("WORKPILOT_DB", raising=False)
    for var in ("VERCEL", "VERCEL_ENV", "AWS_LAMBDA_FUNCTION_NAME", "NOW_REGION"):
        monkeypatch.delenv(var, raising=False)

    tmp_db = str(tmp_path / "fallback.db")
    monkeypatch.setattr(appdb, "_TMP_DB_PATH", tmp_db)
    monkeypatch.setattr(appdb, "DB_PATH", appdb._REPO_DB_PATH)

    orig_makedirs = os.makedirs
    repo_parent = os.path.abspath(os.path.dirname(appdb._REPO_DB_PATH))

    def guard_makedirs(path, exist_ok=False):
        if os.path.abspath(path) == repo_parent:
            raise PermissionError(30, "Read-only file system", path)
        return orig_makedirs(path, exist_ok=exist_ok)

    monkeypatch.setattr(os, "makedirs", guard_makedirs)
    appdb.init_db()

    assert appdb.DB_PATH == tmp_db
    with sqlite3.connect(tmp_db) as conn:
        tables = {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    assert {"sessions", "agent_traces"}.issubset(tables)


def test_vercel_entrypoint_imports_and_serves_without_writable_repo(tmp_path):
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    import shutil
    bundle = tmp_path / "task"
    shutil.copytree(
        os.path.join(root, "backend", "app"),
        bundle / "backend" / "app",
        ignore=shutil.ignore_patterns("__pycache__", "*.pyc"),
    )
    shutil.copy2(os.path.join(root, "backend", "__init__.py"), bundle / "backend" / "__init__.py")
    shutil.copytree(os.path.join(root, "frontend", "dist"), bundle / "frontend" / "dist")

    script = tmp_path / "probe_vercel.py"
    script.write_text(
        """
import os, tempfile
tmp_root = os.path.abspath(tempfile.gettempdir())
orig_makedirs = os.makedirs
def ro_makedirs(path, exist_ok=False):
    ap = os.path.abspath(path)
    if not ap.startswith(tmp_root):
        raise PermissionError(30, "Read-only file system", ap)
    return orig_makedirs(path, exist_ok=exist_ok)
os.makedirs = ro_makedirs

from fastapi.testclient import TestClient
from backend.app.main import app

c = TestClient(app)
r_llm = c.get("/api/llm-status")
assert r_llm.status_code == 200 and r_llm.json()["connected"] is False
assert c.get("/api/agents/status").status_code == 200
assert c.get("/api/sessions").status_code == 200
r_home = c.get("/")
assert r_home.status_code == 200
assert "WorkPilot" in r_home.text
assert c.get("/assets/main.js").status_code == 200

start_resp = c.post("/api/sessions", json={"mode": "demo"})
assert start_resp.status_code == 200
start = start_resp.json()
sid = start["id"]
ev = start["events"][0]
while ev is not None:
    resp = c.post(f"/api/sessions/{sid}/respond", json={"event_id": ev["id"], "text": "I own the timeline and prioritize the blocker."})
    assert resp.status_code == 200
    res = resp.json()
    ev = res.get("next_event")
plan = {
    "launch_date": "2026-12-23",
    "stakeholder_communication": True,
    "risk_note": "Fallback to partial migration if fix slips.",
    "tasks": [
        {"title": "Fix blocker", "owner": "Dev", "deadline": "2026-12-18", "priority": "high", "depends_on": []},
        {"title": "Run QA", "owner": "Dev", "deadline": "2026-12-20", "priority": "high", "depends_on": ["Fix blocker"]},
        {"title": "Brief lead", "owner": "Me", "deadline": "2026-12-16", "priority": "medium", "depends_on": []},
        {"title": "Launch", "owner": "Priya", "deadline": "2026-12-23", "priority": "high", "depends_on": ["Run QA"]},
    ],
}
p_res = c.post(f"/api/sessions/{sid}/plan", json=plan)
assert p_res.status_code == 200
assert p_res.json()["luxor_result"]["status"] == "completed"
e_res = c.post(f"/api/sessions/{sid}/evaluate")
assert e_res.status_code == 200
assert e_res.json()["session"]["stage"] == "report"
assert isinstance(e_res.json()["report"]["overall"], (int, float))
print("VERCEL_COMPAT_OK")
""".strip(),
        encoding="utf-8",
    )

    env = {
        k: v
        for k, v in os.environ.items()
        if k not in ("WORKPILOT_DB", "LLM_API_KEY", "LUXOR_API_KEY", "PYTEST_CURRENT_TEST", "WORKPILOT_SANDBOX_DIR")
    }
    env["VERCEL"] = "1"
    env["PYTHONPATH"] = str(bundle)
    tmp_sub = str(tmp_path / "sys_tmp")
    os.makedirs(tmp_sub, exist_ok=True)
    env["TMP"] = tmp_sub
    env["TEMP"] = tmp_sub
    env["TMPDIR"] = tmp_sub

    proc = subprocess.run([sys.executable, str(script)], cwd=str(bundle), env=env, capture_output=True, text=True)
    assert proc.returncode == 0, f"stdout={proc.stdout}\nstderr={proc.stderr}"
    assert "VERCEL_COMPAT_OK" in proc.stdout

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


def test_cross_instance_session_recovery_via_signed_header(monkeypatch, tmp_path):
    from fastapi.testclient import TestClient
    from app import main as app_main

    # Start in container A DB
    db_a = str(tmp_path / "container_a.db")
    monkeypatch.setattr(appdb, "DB_PATH", db_a)
    appdb.init_db()
    c = TestClient(app_main.app)

    start = c.post("/api/sessions", json={"mode": "demo"}).json()
    sid = start["id"]
    token = start["state_token"]
    assert token and len(token) < 8192

    # Switch to brand-new container B DB (session does not exist there)
    db_b = str(tmp_path / "container_b.db")
    monkeypatch.setattr(appdb, "DB_PATH", db_b)
    appdb.init_db()
    assert c.get(f"/api/sessions/{sid}").status_code == 404

    # Sending X-WorkPilot-State seamlessly restores sid on container B and continues
    ev = start["events"][0]
    r_resp = c.post(
        f"/api/sessions/{sid}/respond",
        json={"event_id": ev["id"], "text": "I own this recovery timeline and blocker fix."},
        headers={"X-WorkPilot-State": token},
    )
    assert r_resp.status_code == 200
    body = r_resp.json()
    assert body["progress"]["answered"] == 1
    newer_token = body["session"]["state_token"]

    # Switch again to container C for remaining steps including GET, plan, evaluate
    db_c = str(tmp_path / "container_c.db")
    monkeypatch.setattr(appdb, "DB_PATH", db_c)
    appdb.init_db()

    r_get = c.get(f"/api/sessions/{sid}", headers={"X-WorkPilot-State": newer_token})
    assert r_get.status_code == 200
    assert r_get.json()["answered"] == 1

    # Stale earlier token must NOT overwrite newer answered=1 state on container C
    r_stale = c.get(f"/api/sessions/{sid}", headers={"X-WorkPilot-State": token})
    assert r_stale.status_code == 200
    assert r_stale.json()["answered"] == 1

    cur_tok = newer_token
    nxt = body["next_event"]
    while nxt is not None:
        r_next = c.post(
            f"/api/sessions/{sid}/respond",
            json={"event_id": nxt["id"], "text": "I own the timeline and prioritize the blocker."},
            headers={"X-WorkPilot-State": cur_tok},
        )
        assert r_next.status_code == 200
        nxt = r_next.json()["next_event"]
        cur_tok = r_next.json()["session"]["state_token"]

    # Switch to container D for plan + evaluate
    db_d = str(tmp_path / "container_d.db")
    monkeypatch.setattr(appdb, "DB_PATH", db_d)
    appdb.init_db()
    plan = {
        "launch_date": "2026-12-23",
        "stakeholder_communication": True,
        "risk_note": "Fallback to partial migration if needed.",
        "tasks": [
            {"title": "Fix blocker", "owner": "Dev", "deadline": "2026-12-18", "priority": "high", "depends_on": []},
            {"title": "Run QA", "owner": "Dev", "deadline": "2026-12-20", "priority": "high", "depends_on": ["Fix blocker"]},
            {"title": "Brief lead", "owner": "Me", "deadline": "2026-12-16", "priority": "medium", "depends_on": []},
            {"title": "Launch", "owner": "Priya", "deadline": "2026-12-23", "priority": "high", "depends_on": ["Run QA"]},
        ],
    }
    p_res = c.post(f"/api/sessions/{sid}/plan", json=plan, headers={"X-WorkPilot-State": cur_tok})
    assert p_res.status_code == 200
    cur_tok = p_res.json()["session"]["state_token"]

    db_e = str(tmp_path / "container_e.db")
    monkeypatch.setattr(appdb, "DB_PATH", db_e)
    appdb.init_db()
    e_res = c.post(f"/api/sessions/{sid}/evaluate", headers={"X-WorkPilot-State": cur_tok})
    assert e_res.status_code == 200
    assert e_res.json()["session"]["stage"] == "report"


def test_tampered_session_token_is_rejected(monkeypatch, tmp_path):
    from fastapi.testclient import TestClient
    from app import main as app_main

    monkeypatch.setattr(appdb, "DB_PATH", str(tmp_path / "a.db"))
    appdb.init_db()
    c = TestClient(app_main.app)
    start = c.post("/api/sessions", json={"mode": "demo"}).json()
    sid = start["id"]
    token = start["state_token"]

    monkeypatch.setattr(appdb, "DB_PATH", str(tmp_path / "b.db"))
    appdb.init_db()

    tampered = "A" + token[1:]
    assert c.get(f"/api/sessions/{sid}", headers={"X-WorkPilot-State": tampered}).status_code == 404
    assert c.get("/api/sessions/othersid999", headers={"X-WorkPilot-State": token}).status_code == 404

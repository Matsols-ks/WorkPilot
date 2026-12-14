"""Local deterministic Luxor fallback runner.

Creates an ISOLATED temp directory (fresh sandbox session), writes plan.json and the
validation script into it, executes the script as a subprocess, and returns the same
JSON contract the remote client returns — with verified:false so the UI can honestly
label the run as a local sandbox, not the real Luxor service.
"""
import json
import os
import subprocess
import sys
import tempfile
import uuid


def run_local(plan_text: str, script_path: str) -> dict:
    session_id = "local-" + uuid.uuid4().hex[:12]
    workdir = os.path.join(os.environ.get("WORKPILOT_SANDBOX_DIR")
                           or os.path.join(tempfile.gettempdir(), "workpilot-sandboxes"),
                           session_id)
    os.makedirs(workdir, exist_ok=True)
    plan_path = os.path.join(workdir, "plan.json")
    sandbox_script = os.path.join(workdir, os.path.basename(script_path))
    with open(plan_path, "w") as f:
        f.write(plan_text)
    with open(script_path) as f, open(sandbox_script, "w") as g:
        g.write(f.read())

    proc = subprocess.run(  # noqa: S603 — fixed interpreter + script we ship, isolated dir
        [sys.executable, sandbox_script, plan_path],
        capture_output=True, text=True, timeout=30, cwd=workdir,
    )
    if proc.returncode != 0:
        return {
            "status": "error",
            "execution": {"sandbox": "local-fallback", "session_id": session_id, "verified": False},
            "validation": {"passed": False, "findings": [],
                           "summary": f"validation script failed: {proc.stderr.strip()[:500]}"},
        }
    validation = json.loads(proc.stdout)
    return {
        "status": "completed",
        "execution": {"sandbox": "local-fallback", "session_id": session_id, "verified": False},
        "validation": validation,
    }

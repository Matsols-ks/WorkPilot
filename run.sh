#!/usr/bin/env bash
# WorkPilot — one-command local run.
# Builds the frontend (if needed) and starts the API + UI at http://localhost:8000
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -f frontend/dist/assets/main.js ]; then
  echo "[workpilot] building frontend…"
  (cd frontend && [ -d node_modules ] || npm install --no-audit --no-fund; node build.mjs)
fi

# Use the ACTIVE Python environment (venv on PATH, or any python3); no hardcoded paths.
PY="${PYTHON:-$(command -v python3 || command -v python)}"
if ! "$PY" -c "import fastapi, uvicorn, tzdata" 2>/dev/null; then
  echo "[workpilot] dependencies missing — installing from requirements.txt"
  "$PY" -m pip install -r requirements.txt
fi

echo "[workpilot] starting server at http://localhost:8000 (python: $PY)"
exec "$PY" -m uvicorn app.main:app --app-dir backend --port 8000

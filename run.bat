@echo off
rem WorkPilot - Windows CMD start script (Priority 4).
rem Uses the ACTIVE Python environment (checks .\venv first, then PATH).
setlocal
cd /d "%~dp0"

rem Interpreter detection, in order of preference:
rem   1. .\.venv\Scripts\python.exe
rem   2. .\venv\Scripts\python.exe
rem   3. active Python from PATH
set "PY="
if exist ".\.venv\Scripts\python.exe" (
    set "PY=.\.venv\Scripts\python.exe"
) else if exist ".\venv\Scripts\python.exe" (
    set "PY=.\venv\Scripts\python.exe"
)
if not defined PY set "PY=python"

echo Using Python: %PY%
%PY% -c "import fastapi, uvicorn, tzdata" >nul 2>&1
if errorlevel 1 (
    echo Dependencies missing. Installing from requirements.txt...
    %PY% -m pip install -r requirements.txt
)

if not exist ".\frontend\dist\assets\main.js" (
    echo Building frontend with npm...
    pushd .\frontend
    call npm install
    call npm run build
    popd
)

echo Starting WorkPilot at http://localhost:8000
%PY% -m uvicorn app.main:app --app-dir backend --port 8000

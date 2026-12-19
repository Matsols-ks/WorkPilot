# WorkPilot — Windows PowerShell start script (Priority 4).
# Uses the ACTIVE Python environment (no hardcoded interpreter path).
# Usage:  .\run.ps1   (from the project root)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

# Interpreter detection, in order of preference:
#   1. .\.venv\Scripts\python.exe
#   2. .\venv\Scripts\python.exe
#   3. active Python from PATH
$py = $null
foreach ($candidate in @(".\.venv\Scripts\python.exe", ".\venv\Scripts\python.exe")) {
    if (Test-Path $candidate) { $py = $candidate; break }
}
if (-not $py) { $py = "python" }

Write-Host "Using Python: $py"
& $py -c "import fastapi, uvicorn, tzdata" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Dependencies missing. Installing from requirements.txt..."
    & $py -m pip install -r requirements.txt
}

# Build the frontend if the bundle is missing (requires npm).
if (-not (Test-Path ".\frontend\dist\assets\main.js")) {
    Write-Host "Building frontend (npm)..."
    Push-Location .\frontend
    npm install
    npm run build
    Pop-Location
}

Write-Host "Starting WorkPilot at http://localhost:8000"
& $py -m uvicorn app.main:app --app-dir backend --port 8000

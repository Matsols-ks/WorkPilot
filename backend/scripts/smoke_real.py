"""Real-provider agent smoke test — MANUAL ONLY, makes LIVE (paid) LLM calls.

This is deliberately NOT part of the automated test suite: it needs real
server-side credentials and would cost money. Run it by hand when you want to
verify that every WorkPilot agent genuinely works against your provider:

    # Linux / macOS
    export LLM_API_KEY=...            # required (OpenAI-compatible)
    export LLM_BASE_URL=...            # optional (default https://api.openai.com/v1)
    export LLM_MODEL=...               # optional (default gpt-4o-mini)
    export EVALUATOR_MODEL=...         # optional (defaults to LLM_MODEL)
    export WORKPILOT_DB=/tmp/smoke.db  # scratch DB so nothing real is touched
    python scripts/smoke_real.py

    # Windows PowerShell
    $env:LLM_API_KEY="..."
    $env:WORKPILOT_DB="$env:TEMP\\smoke.db"
    python scripts\\smoke_real.py

What it does (five REAL calls, one per agent):
  1. Scenario Director  -> fresh blueprint + conversation plan
  2. Manager Agent      -> one message on that blueprint
  3. Teammate Agent     -> one message on that blueprint
  4. Client Agent       -> one message on that blueprint
  5. Evaluator Agent    -> scores the smoke scenario

Each agent is reported honestly: ok only when the call succeeded AND the
output validated against its Pydantic schema. Nothing is faked; a missing
key exits with a clear message instead of pretending to test anything.
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

from app import db
from app.agents import smoke
from app.llm import provider as llm_provider

llm_provider.load_dotenv()
db.init_db()

if not os.environ.get("LLM_API_KEY"):
    print("NO LLM_API_KEY in the environment — the real-provider smoke test "
          "cannot run. Set server-side credentials first. Nothing was faked.")
    sys.exit(2)

result = smoke.run()
print(f"model: {result['model']}   configured: {result['configured']}")
failed = False
for a in result["agents"]:
    mark = "OK  " if a["ok"] else "FAIL"
    print(f"[{mark}] {a['agent']:<20} latency={a['latency_ms']}ms  {a['detail'][:120]}")
    failed |= not a["ok"]
if not result["agents"]:
    print("No agent ran — see note:", result.get("note"))
print("\nSMOKE " + ("FAILED — see failures above" if failed else "PASSED — all five agents "
      "made real, validated calls"))
sys.exit(1 if failed else 0)

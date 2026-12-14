"""Optional LLM interaction layer (Priority 3).

Status: INTERFACE ONLY — deliberately NOT wired into the running simulation.
The deterministic simulation engine (app/simulation/) remains the working default.
No LLM is connected and none is pretended: llm_status() reports connected=False
until a server-side LLM_API_KEY is configured AND a provider implementation is enabled.

Contract for any future provider (e.g. provider.OpenAICompatibleProvider):
    generate(system_prompt: str, messages: list[dict], scenario_state: dict) -> str
Constraints every provider MUST respect:
- Stay within the fictional scenario; never invent facts outside it.
- Remember scenario state (passed in scenario_state: events so far, user replies).
- Introduce only follow-up complications consistent with the scenario.
- NEVER produce scores: evaluation is done exclusively by the deterministic,
  evidence-based rubric in app/evaluation/evaluator.py. LLM opinions cannot
  influence final scores.
"""
from .provider import get_provider, llm_status  # noqa: F401

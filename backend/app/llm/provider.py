"""Optional LLM provider interface.

The deterministic simulation engine stays the default. If LLM_API_KEY is set on the
SERVER (never the frontend), get_provider() returns a provider that calls an
OpenAI-compatible chat-completions endpoint (LLM_BASE_URL, LLM_MODEL). If no key is
configured, get_provider() returns None and llm_status() says so explicitly — we
never pretend an LLM is connected.

LLM output is used ONLY for stakeholder dialogue shaping, never for scoring; the
evaluator (app/evaluation/evaluator.py) never calls this module.
"""
import json
import os


class LLMNotConfigured(RuntimeError):
    pass


class LLMProvider:
    """OpenAI-compatible provider. Raises LLMNotConfigured when the key is missing."""

    def __init__(self, api_key: str, base_url: str, model: str, timeout: int = 30):
        if not api_key:
            raise LLMNotConfigured("LLM_API_KEY is not set on the server.")
        self.api_key = api_key
        self.base_url = base_url.rstrip("/")
        self.model = model
        self.timeout = timeout

    def generate(self, system_prompt: str, messages: list, scenario_state: dict) -> str:
        """Generate a stakeholder reply. scenario_state keeps the provider in-fiction:
        it receives the scenario briefing, the events so far and the user's replies so
        it can remember state and stay consistent. Providers must never invent facts
        outside the scenario (enforced by the system prompt contract in callers)."""
        import httpx
        payload = {
            "model": self.model,
            "messages": [{"role": "system", "content": system_prompt},
                         {"role": "system", "content": "Scenario state (do not contradict or "
                          "invent facts beyond this): " + json.dumps(scenario_state)[:6000]}]
                        + messages,
            "temperature": 0.7,
        }
        with httpx.Client(timeout=self.timeout) as http:
            r = http.post(f"{self.base_url}/chat/completions",
                          headers={"Authorization": f"Bearer {self.api_key}"},
                          json=payload)
            r.raise_for_status()
            return r.json()["choices"][0]["message"]["content"]


def get_provider():
    """Return a configured provider, or None when no credentials exist (honest state)."""
    key = os.environ.get("LLM_API_KEY", "").strip()
    if not key:
        return None
    return LLMProvider(
        api_key=key,
        base_url=os.environ.get("LLM_BASE_URL", "https://api.openai.com/v1"),
        model=os.environ.get("LLM_MODEL", "gpt-4o-mini"),
    )


def llm_status() -> dict:
    p = get_provider()
    return {
        "connected": p is not None,
        "provider": "openai-compatible" if p else None,
        "model": p.model if p else None,
        "note": ("LLM dialogue layer available (server-side only). Scores are NEVER "
                 "LLM-generated — evaluation stays on the deterministic rubric."
                 if p else
                 "No LLM is connected: no server-side LLM_API_KEY configured. "
                 "The deterministic simulation is in use; nothing is simulated as AI."),
    }

"""Genuine per-agent smoke test: invokes every agent with a small test scenario
against the REAL provider (or an injected one in automated tests). Never fakes
a successful call; per-agent results are reported honestly."""
import time

from ..llm import provider as llm_provider
from .evaluator_agent import EvaluatorAgent
from .scenario_director import ScenarioDirector
from .stakeholders import ManagerAgent, TeammateAgent, ClientAgent
from . import diagnostics


def _ok(name, t0):
    return {"agent": name, "ok": True, "latency_ms": int((time.monotonic() - t0) * 1000),
            "detail": "call succeeded and output validated"}

def _fail(name, e):
    return {"agent": name, "ok": False, "latency_ms": None, "detail": str(e)[:400]}


def run(provider=None) -> dict:
    ev_provider = provider or llm_provider.get_evaluator_provider()
    provider = provider or llm_provider.get_provider()
    results = {"configured": provider is not None,
               "model": provider.model if provider else None, "agents": []}
    if provider is None:
        results["note"] = ("No LLM configured (LLM_API_KEY missing) — smoke test "
                           "cannot run. Set server-side credentials and try again.")
        return results
    # 1. Scenario Director (small scenario)
    t0 = time.monotonic()
    try:
        blueprint, plan = ScenarioDirector(provider).generate(
            {"role": "Business Analyst", "industry": "Logistics",
             "difficulty": "beginner", "scenario_type": "vendor failure"}, [])
        results["agents"].append(_ok("scenario_director", t0))
    except Exception as e:  # noqa: BLE001
        results["agents"].append(_fail("scenario_director", e))
        return results  # without a blueprint the role agents cannot be tested
    # 2-4. Stakeholder agents, each one real call on the fresh blueprint.
    for name, agent_cls in [("manager_agent", ManagerAgent),
                            ("teammate_agent", TeammateAgent),
                            ("client_agent", ClientAgent)]:
        t0 = time.monotonic()
        try:
            agent = agent_cls(provider)
            turn = next((t for t in plan.turns if t.stakeholder == agent.stakeholder),
                        plan.turns[0])
            agent.next_message(blueprint, turn, [], [], "")
            results["agents"].append(_ok(name, t0))
        except Exception as e:  # noqa: BLE001
            results["agents"].append(_fail(name, e))
    # 5. Evaluator agent on the empty smoke scenario.
    t0 = time.monotonic()
    try:
        EvaluatorAgent(ev_provider).evaluate(blueprint, [], None)
        results["agents"].append(_ok("evaluator_agent", t0))
    except Exception as e:  # noqa: BLE001
        results["agents"].append(_fail("evaluator_agent", e))
    return results

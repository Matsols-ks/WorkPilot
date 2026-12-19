"""Clock, agent context, streaming and failure checks for WorkPilot V3."""
from datetime import datetime, timezone

import pytest

from app.agents.evaluator_agent import EvaluatorAgent
from app.agents.orchestrator import _generate_unique_message
from app.agents.schemas import AgentEvent, ConversationPlan, ScenarioBlueprint, TimelineSpec
from app.agents.stakeholders import ManagerAgent, TeammateAgent, ClientAgent
from app.simulation.timeline import CheckedStream, canonical_timeline, repair_scenario, timeline_summary, validate_scenario
from test_phase4_agents import FakeProvider, PLAN, _blueprint, fake_llm, fresh_db, client


def spec(**changes):
    data = _blueprint(0)["timeline"]
    return TimelineSpec.model_validate({**data, "deadline_relationship": "The target protects the customer commitment.", **changes})


@pytest.mark.parametrize("sla,recovery,relation", [
    (480, 480, "same"), (480, 360, "recovery_before_sla"), (360, 480, "recovery_after_sla"),
])
def test_relative_and_absolute_deadlines(sla, recovery, relation):
    t = canonical_timeline(spec(sla_minutes_remaining=sla, recovery_minutes_remaining=recovery))
    assert t["deadline_relation"] == relation
    now = datetime.fromisoformat(t["current_time"])
    for field, minutes in [("sla_deadline", sla), ("recovery_deadline", recovery)]:
        assert (datetime.fromisoformat(t[field]) - now).total_seconds() == minutes * 60
    assert (now - datetime.fromisoformat(t["incident_started_at"])).total_seconds() == 30 * 60


@pytest.mark.parametrize("zone,start,expected", [
    ("Asia/Kolkata", "2027-03-14T09:00+05:30", "2027-03-14T17:00+05:30"),
    ("America/New_York", "2027-03-14T00:30-05:00", "2027-03-14T09:30-04:00"),
])
def test_timezone_and_daylight_saving(zone, start, expected):
    t = canonical_timeline(spec(timezone=zone, created_at=start))
    assert t["sla_deadline"] == expected
    assert (datetime.fromisoformat(t["sla_deadline"]).astimezone(timezone.utc) -
            datetime.fromisoformat(t["current_time"]).astimezone(timezone.utc)).total_seconds() == 480 * 60


@pytest.mark.parametrize("changes", [
    {"timezone": "America/New_York", "created_at": "2027-03-14T09:00+00:00"},
    {"created_at": "2027-03-14T09:00"},
    {"timezone": "Invalid/Zone"},
    {"business_impact": "Customers will lose access in 8 hours."},
    {"deadline_relationship": "Recovery is before the SLA deadline."},
    {"deadline_relationship": "Both targets share a cutoff.", "recovery_minutes_remaining": 360},
])
def test_reject_invalid_clock(changes):
    with pytest.raises(ValueError):
        canonical_timeline(spec(**changes))


@pytest.mark.parametrize("claim", [
    "Restore by 3:00 PM tomorrow.", "The SLA expires in 8 hours.",
    "The client expects it by 2027-03-15.", "Please finish by end of day.",
])
def test_reject_contradictory_prose(claim):
    data = _blueprint(0)
    data["constraints"].append(claim)
    with pytest.raises(ValueError, match="independent"):
        validate_scenario(ScenarioBlueprint.model_validate(data), ConversationPlan.model_validate(PLAN))


def test_all_agents_receive_identical_clock():
    bp = ScenarioBlueprint.model_validate(_blueprint(0))
    turn = ConversationPlan.model_validate(PLAN).turns[0]
    clock = timeline_summary(canonical_timeline(bp.timeline))
    provider = FakeProvider()
    for cls in (ManagerAgent, TeammateAgent, ClientAgent):
        cls(provider).next_message(bp, turn, [], [], "")
    EvaluatorAgent(provider).evaluate(bp, [], {})
    assert {c[0] for c in provider.calls} == {
        "manager_agent", "teammate_agent", "client_agent", "evaluator_agent"}
    assert all(clock in call[2] for call in provider.calls)


def test_repair_offset_and_redundant_timing():
    data = _blueprint(0)
    data["timeline"]["timezone"] = "Asia/Kolkata"
    data["constraints"].append("Send a status update in 15 minutes.")
    data["briefing_text"] += " The recovery target is in 480 minutes."
    bp = repair_scenario(ScenarioBlueprint.model_validate(data))
    clock = validate_scenario(bp, ConversationPlan.model_validate(PLAN))
    assert clock["current_time"].endswith("+05:30")
    assert len(bp.constraints) == 2
    assert "480 minutes" not in bp.briefing_text


def test_stream_does_not_leak_unverified_time():
    chunks = []
    stream = CheckedStream(chunks.append)
    stream.feed("I need an owner. Restore in ")
    stream.feed("8 hours. Please confirm the plan.")
    stream.finish()
    assert "".join(chunks).strip() == "I need an owner."


def test_invalid_stakeholder_time_is_retried():
    bp = ScenarioBlueprint.model_validate(_blueprint(0))
    turn = ConversationPlan.model_validate(PLAN).turns[0]

    class Agent:
        calls = 0
        def next_message(self, *args, **kwargs):
            self.calls += 1
            msg = ("Please restore service in 8 hours." if self.calls == 1 else
                   "Which team owns the recovery and how will you verify it?")
            if kwargs["on_delta"]:
                kwargs["on_delta"](msg)
            return AgentEvent(speaker="Manager", channel="chat", message=msg,
                              prompt="Describe your recovery approach", reacts_to="opening")

    agent, chunks, resets = Agent(), [], []
    event, retries = _generate_unique_message(agent, bp, turn, [], [], [], "", None,
        on_delta=chunks.append, on_reset=lambda: resets.append(True))
    assert agent.calls == 2 and retries == 1 and resets
    assert "8 hours" not in "".join(chunks)
    assert "Which team" in event.message


def test_start_stream_reports_real_stages_and_failure(fake_llm):
    response = client.post("/api/sessions/stream", json={"mode": "ai", "speed_mode": "fast"})
    assert response.status_code == 200
    for stage in ('"accepted"', '"scenario"', '"validate"', '"opening"'):
        assert stage in response.text
    assert "event: done" in response.text
    fake_llm.fail_on = {"ScenarioBundle"}
    failed = client.post("/api/sessions/stream", json={"mode": "ai", "speed_mode": "fast"})
    assert "event: error" in failed.text and "event: done" not in failed.text

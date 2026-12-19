from app.agents.schemas import PlanTurn


def test_technical_detail_is_resolved_from_turn_context():
    turn = PlanTurn(turn=2, stakeholder="teammate", intent="Discuss the technical dependency with the team",
                    assesses=["technical detail"])
    assert turn.assesses == ["collaboration"]


def test_changing_challenge_keeps_adaptability():
    turn = PlanTurn(turn=3, stakeholder="teammate", intent="Challenge the plan with an unexpected blocker",
                    assesses=["technical detail", "adaptability"])
    assert turn.assesses == ["adaptability"]


def test_spelling_and_duplicate_labels():
    turn = PlanTurn(turn=4, stakeholder="manager", intent="Review the priority of the work",
                    assesses=["Prioritization", "prioritisation"])
    assert turn.assesses == ["prioritisation"]

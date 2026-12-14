"""Evaluation module — independent evaluator (Phase 2: rigorous transparent rubric).

Consumes ONLY the transcript (events + user responses) and the submitted plan.
Design principles:
- Behaviour over keywords: criteria require commitment/action structure, not lone words.
- Every score point cites verbatim user text (never paraphrased, never invented).
- Sandbox (Luxor) validation NEVER influences behavioural skill scores.
- Strengths, stretch opportunities and areas for improvement are mutually exclusive.
Deterministic and auditable: each dimension lists which rubric criteria passed/failed
with the evidence quote that satisfied them.
"""

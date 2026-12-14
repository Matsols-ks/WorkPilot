# WorkPilot — Diagnostic Report: Performance Report Bug (NO code modified)

Date: 2026-12-13 · Mode: read-only investigation. No source files, sessions, or database
rows were modified. The production database `backend/data/workpilot.db` was opened with
SQLite read-only URIs; a throwaway copy was used only for TestClient experiments
(`/opt/data/cache/scratch/workpilot-diag-copy.db`, a new session created there and then
discarded — the real DB was never written). Luxor code was not touched. No credentials
are exposed (none exist in this environment: LUXOR_API_KEY/LLM_API_KEY are unset).

## 1. Latest completed simulation session

`backend/data/workpilot.db`, latest session with stage `report`:

- **Session ID: `7561505b92d5`**
- created_at: 2026-12-13T05:57:00Z (epoch 1797141420.935)
- stage: `report` (evaluation completed)

## 2–3. Were all five candidate responses saved? (per-response detail)

Yes — all five are persisted in the `responses` column of that session row:

| event | saved | chars | first ~80 characters |
|-------|-------|-------|----------------------|
| e1 | yes | 82  | "I'll take ownership of this. I'll drive the fix and keep leadership updated dail…" |
| e2 | yes | 174 | "Let's prioritize the blocker first — the migration fix is the critical path. I'l…" |
| e3 | yes | 146 | "I can't commit to the date yet — let me confirm today and update you with an hon…" |
| e4 | yes | 138 | "I recommend launching on time with partial migration — the blocker is the only h…" |
| e5 | yes | 126 | "We're phasing archived accounts out — I'll brief the client myself today. Let's …" |

## 4. Does GET /api/sessions/{id} return them? (TestClient, live code)

Tested against a running instance of the current code (FastAPI TestClient against a DB
copy). **GET returns only `answered` (count = 5) — NOT the response texts.** The public
serializer `_public()` in `backend/app/main.py` deliberately strips response texts:

```python
"answered": len(state.get("responses", [])),
```

This is harmless for evaluation (server-side, see §5) but means no client-side code can
replay or re-send the transcript — the report can only come from server state.

## 5. Does POST /evaluate receive them? (code + live)

Yes. `POST /api/sessions/{sid}/evaluate` (main.py) does `state = engine.get(sid)` →
`db.load_session(sid)`, which JSON-decodes the stored `responses` column (db.py
`load_session`). The evaluator is then called server-side: `evaluator.evaluate(state)`.
No request body carries the responses; they cannot be lost in transit.

## 6. Actual evaluator input (read-only re-run)

I re-ran `evaluator.evaluate()` in-process against the stored state of `7561505b92d5`
(read-only DB connection, nothing saved). Input:

```
state = {
  "events":   [5 scenario events e1..e5],
  "responses": [ {e1: 82 chars}, {e2: 174}, {e3: 146}, {e4: 138}, {e5: 126} ],
  "plan":      (the submitted recovery plan),
  "luxor_result": {...local fallback...},
}
```

Output scores: ownership 5, prioritisation 3, communication 4, collaboration 5,
adaptability 3 — identical to the report stored in the DB. **The stored report for the
latest session in this database is healthy and does NOT match the reported symptom.**
Its evidence cites replies to Priya Nair (Manager) and Dev Kapoor (QA), i.e. genuine
user text reached the evaluator and was quoted verbatim.

## 7–8. Root cause of the reported symptom (reproduced exactly)

**No session in `backend/data/workpilot.db` matches the reported symptom (all 2/5,
empty strengths, all improvements).** The sessions that DO match live in
`backend/tests/test.db` (pytest fixtures, e.g. `7990c76a958b`: five "ok" responses) —
and the symptom reproduces 1:1 whenever `evaluate()` receives responses that contain
no behavioural patterns (or an empty responses list, which is unreachable through the
API because `submit_plan` rejects a session with unanswered events — verified live:
`POST .../plan` with 0 responses → 400 "answer all conversation events before
submitting a plan").

Reproduction (read-only, in-process): `evaluate({"responses": [], "events": [...],
"plan": <same plan>})` produces **exactly** the user-reported report:

- all five dimensions scored 2
- ownership/communication/collaboration/adaptability evidence = "No behavioural
  evidence for X was found in your responses…"
- prioritisation evidence = source "rubric", quote "Rubric criteria not yet shown:
  plan sequences the fix earliest with high priority…"
- strengths: [] · areas_for_improvement: all five

### The EXACT function responsible

**`evaluate()` in `backend/app/evaluation/evaluator.py`**, two cooperating spots:

(a) The band-2 floor (by design, "honest floor") in each dimension block, e.g.:

```python
score = 2                       # line 111 (ownership); also lines 160, 198, 227, 265
if len({e for e, _s in commitments}) >= 1:
    score = 3
...
```

With no behavioural pattern matched, every dimension stays at 2 → `strengths` (score 4)
is empty and `areas_for_improvement` (score ≤ 3) is all five (lines 292–294).

(b) **The actual bug — rubric text emitted as evidence** in the report assembly loop
(lines 284–289):

```python
unmet = [c["name"] for c in crit if not c.get("met")]
if unmet:
    evidence.append({"source": "rubric", "criterion": "not yet demonstrated",
                     "quote": "Rubric criteria not yet shown: " + "; ".join(unmet) + "."})
```

When a dimension has an unmet criterion (prioritisation always has the plan-sequencing
criterion whenever the plan contains a "fix/migration" task), the criterion NAME —
rubric text, not anything the candidate wrote — is appended to the same `evidence`
list that elsewhere carries only verbatim user quotes. The frontend (`ReportView`,
views.tsx) renders every evidence item identically as a blockquote "— from {source}",
so rubric wording is presented as if it were candidate evidence. This is the
"Prioritisation evidence sourced from the rubric" the user saw.

## Why the user saw it

In this environment's DB the latest completed run is healthy, so the broken report came
from a run whose five responses matched none of the rubric's behavioural patterns (and
whose plan had no contingency risk note / did not sequence the fix earliest). Any
such run — short, generic, or off-topic replies ("ok", "noted", one-liners) — falls to
the band-2 floor on all five dimensions and shows the rubric line under prioritisation.
The pipeline (respond → save → load → evaluate) provably carries the text; nothing is
being dropped between the UI and the evaluator.

## Smallest safe correction (described only — NOT applied)

In the assembly loop of `evaluate()` (evaluator.py lines 284–289): stop appending the
"Rubric criteria not yet shown…" string to `evidence`. Put unmet-criterion names into
the already-existing per-dimension `notes` field (or a new `missing` list the frontend
styles as guidance, not evidence). That keeps `evidence` strictly verbatim user/plan
quotes, removes the misleading "— from rubric" blockquote, changes no scores, no rubric
logic, no API shape, and no Luxor code. Optional hardening (owner's call): have
`POST /evaluate` return a clear warning when `len(state["responses"] == 0)` — currently
unreachable via the API anyway.

## Integrity confirmation

- No source file modified (git-diffable tree untouched; only a scratch DB copy written
  under /opt/data/cache/scratch).
- No sessions deleted or overwritten; production DB opened read-only.
- Luxor functionality untouched; no deployment, publishing, spending, accounts, or
  credential exposure.

## Answers to the checklist

1. Latest completed session: `7561505b92d5`, created 2026-12-13T05:57:00Z, stage `report`.
2. All five responses saved (e1–e5), order correct.
3. Char counts: 82, 174, 146, 138, 126 (first-80 excerpts in the table above).
4. GET /api/sessions/{id}: returns count only, not texts (TestClient-verified).
5. POST /evaluate: receives responses server-side from SQLite (code + live-verified);
   nothing is dropped in transit.
6. Evaluator input for this session is the full stored state; re-running it read-only
   reproduces the stored healthy report (5/3/4/5/3), not the symptom.
7. Rubric text as evidence: `evaluate()` assembly loop, evaluator.py:284–289.
8. All 2/5: band-2 floor per dimension (evaluator.py:111, 160, 198, 227, 265) when no
   behavioural pattern matches; rubric line explains the prioritisation anomaly.

The reported symptom is real but is produced by rubric-floor behaviour on
behaviourally-empty responses plus the rubric-as-evidence assembly bug — not by lost or
unsaved responses. Fix awaits owner review.

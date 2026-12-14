# WorkPilot Phase 3 — Approved Evaluator Report Fix (CHANGE REPORT)

Scope: smallest safe patch only, per owner approval of DIAGNOSTIC-REPORT.md.
No rebuild. Scoring rubric unchanged. Luxor integration untouched. API contract
unchanged. No deploy/publish/spend. No sessions deleted or overwritten (the
screenshot/E2E runs created new sessions in the local dev DB, as every test run
always has). No credentials exist in this environment; none exposed.

## Files changed

1. `backend/app/evaluation/evaluator.py` — report assembly loop only (the ONLY
   production code change; ~6 lines). Scoring logic, criteria, regexes, band
   floors, strengths/improvements construction: all untouched.
2. `backend/tests/test_phase3_report.py` — NEW: 6 regression tests.
3. `tests/screenshot_report.py` — NEW: Playwright script that drives the weak
   -responses scenario through the live UI, screenshots the corrected report,
   and asserts the corrected rendering in-page.

Frontend: no change needed — the per-dimension `notes` field was already in the
API shape and already rendered by `ReportView` as a note paragraph
(`{d.notes && <p className="note">…}`), so "Not yet demonstrated" guidance
renders separately from evidence blockquotes with zero frontend or TypeScript
type changes.

## The fix (before → after)

Before (evaluator.py, assembly loop — the defect from the diagnostic):

```python
unmet = [c["name"] for c in crit if not c.get("met")]
if unmet:
    evidence.append({"source": "rubric", "criterion": "not yet demonstrated",
                     "quote": "Rubric criteria not yet shown: " + "; ".join(unmet) + "."})
if not evidence:
    evidence = _absent(d)
dims_out.append({"dimension": d, "score": score, "evidence": evidence, "notes": ""})
```

After:

```python
unmet = [c["name"] for c in crit if not c.get("met")]
notes = ("Not yet demonstrated: " + "; ".join(unmet) + ".") if unmet else ""
if not evidence:
    evidence = _absent(d)
dims_out.append({"dimension": d, "score": score, "evidence": evidence, "notes": notes})
```

Effect per approved fix:
- FIX 1: unmet rubric criteria are no longer appended to `evidence`. Evidence now
  contains only verbatim user-response quotes and genuine submitted-plan field
  quotes (plan criteria keep `source: "your recovery plan"` with the plan's own
  text, e.g. `'Fix migration script (blocker)' — priority high, deadline 2026-12-18`).
- FIX 2: unmet criteria moved to the pre-existing `notes` field, rendered as
  "Not yet demonstrated: …" guidance — plain text, never a quotation.
- FIX 3: absence of evidence already used `_absent()` wording ("this score
  reflects absence of evidence, not proven weakness") — kept; band-2 floor and
  all score logic unchanged; a 2-score dimension can never enter `strengths`
  (strengths are exactly the score-4 dimensions).
- FIX 4: verified by tests + live render — strengths (4), stretch (5) and
  improvements (≤3) remain disjoint by construction; `overall` recomputed from
  the same score dict; star ratings are `[1..5].map(n ≤ score)` so they always
  match the numeric score.

## Verbatim test results

Backend suite (all 33 pre-existing + 6 new):

```
$ cd backend && WORKPILOT_DB=/opt/data/cache/scratch/phase3-test.db \
    /opt/hermes/.venv/bin/python -m pytest tests/ -q
.......................................                                    [100%]
39 passed in 4.43s
PYTEST_EXIT=0
```

TypeScript strict typecheck (frontend unchanged, re-verified):

```
$ cd frontend && npx tsc --noEmit -p tsconfig.json
TSC_EXIT=0
```

Browser E2E journey (live server, Playwright, available and run):

```
$ /opt/hermes/.venv/bin/python tests/e2e_journey.py
PASS landing shows Start Simulation
PASS landing names the scenario
PASS briefing from manager appears
PASS empty reply blocked with error
PASS all 5 events answered
PASS sandbox result shown
PASS genuine finding surfaced (missing owner)
PASS fallback honestly labeled
PASS no API keys in frontend bundle
PASS report shows 5 scored dimensions
PASS evidence quoted from user responses
PASS disclaimer present
PASS next challenge recommended
PASS mobile landing renders

0 failed of 14
E2E_EXIT=0
```

Corrected-report screenshot run (weak replies, the original bug scenario), live
server + Chromium:

```
$ /opt/hermes/.venv/bin/python tests/screenshot_report.py
SCREENSHOT OK; corrected report assertions passed
SHOT_EXIT=0
```

(The script also asserts in-page: no "Rubric criteria not yet shown" anywhere;
"Not yet demonstrated:" present; "absence of evidence, not proven weakness"
present.)

## New regression tests (test_phase3_report.py)

1. `test_empty_responses_all_floor_and_honest` — empty responses → all five
   dims 2/5 (with a non-sequenced plan), none in strengths, explicit
   "No behavioural evidence …" + "absence of evidence, not proven weakness".
2. `test_detailed_strong_responses_score_high` — strong responses keep high
   scores (≥4 per dimension) with genuine verbatim quotes ("I'll take ownership
   of this.").
3. `test_rubric_text_never_appears_as_evidence` — for empty/weak/strong inputs:
   no "Rubric criteria not yet shown" in any quote, no `source: "rubric"`
   evidence entries, notes never leak into the evidence text.
4. `test_prioritisation_evidence_from_plan_is_genuine` — with weak replies,
   prioritisation evidence comes only from real plan fields (the task title,
   priority, deadline string), never rubric text.
5. `test_missing_evidence_not_described_as_weakness` — wording asserts
   insufficiency ("absence of evidence, not proven weakness"), no "you are weak"
   claim.
6. `test_strengths_improvements_disjoint_and_overall_consistent` — strengths /
   stretch / improvements pairwise disjoint for all three input classes, and
   `overall == round(mean(scores), 1)`, all scores within 1–5.

## Screenshot

`report-fixed-full.png` (in this zip and uploaded separately): live UI, weak
-responses run — all five dims 2/5, every dimension's evidence reads "No
behavioural evidence for X was found in your responses — this score reflects
absence of evidence, not proven weakness", Prioritisation shows the separate
plain-text note "Not yet demonstrated: plan sequences the fix earliest with
high priority.", no rubric blockquote anywhere, strengths empty, all five
dimensions listed as areas for improvement.

## Confirmations

- Scoring rubric: unchanged (same criteria, regexes, bands, floors).
- Luxor integration: untouched (client.py, fallback.py, validate_plan.py and
  all 9 SDK lifecycle tests pass unmodified).
- API contract: unchanged (no new/removed fields; `notes` was already in the
  dimension shape and already typed in the frontend).
- Honest labeling preserved: sandbox still shows "LOCAL FALLBACK RUNNER — not
  the real Luxor service", verified:false.
- Nothing deployed, published, or spent; no accounts; no credentials in any
  file (frontend bundle re-scanned by E2E: "no API keys in frontend bundle").
- Unverified as before: live Luxor (no LUXOR_API_KEY here), Windows smoke run
  (no PowerShell in this Linux container), live LLM (no LLM_API_KEY).

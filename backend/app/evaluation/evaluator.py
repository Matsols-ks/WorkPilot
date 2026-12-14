"""Phase 2 evaluator — rigorous, transparent rubric.

Rubric scoring model:
- Each dimension has named CRITERIA. A criterion is satisfied only by a behavioural
  pattern (a commitment structure, a specific addressee + action, etc.), never by an
  isolated keyword. Sentence-level verbatim quotes back every satisfied criterion.
- Score bands:
    1  = anti-pattern detected (deflection, blame) with no positive evidence
    2  = no evidence either way (or only generic words) — honest floor
    3  = partial evidence (some criteria met; suggestions rather than commitments)
    4  = clear committed behaviour meeting most criteria
    5  = strong, repeated, specific behaviour meeting ALL core criteria
- Sandbox validation status is reported separately and never feeds skill scores.
- strengths (score 4), stretch_opportunities (score 5) and areas_for_improvement
  (score <= 3) are disjoint sets by construction.
"""
import re

DIMENSIONS = ["ownership", "prioritisation", "communication", "collaboration", "adaptability"]

DISCLAIMER = ("This report is a simulation exercise, not an assessment of your real abilities. "
              "Scores reflect this single fictional scenario and do NOT predict hiring success "
              "or job performance.")

FIRST_PERSON_COMMIT = re.compile(
    r"\bi\s*(?:'ll|will|'m going to|can|'d like to|would like to)\s+([a-z][^.!?]{2,80})", re.I)
COMMIT_VERBS = ("own", "drive", "take", "handle", "coordinate", "make sure", "run", "lead",
                "brief", "update", "fix", "do", "recommend")
SUGGESTION_ONLY = re.compile(r"\b(?:we should|we could|maybe we|perhaps|someone should)\b", re.I)
DEFLECTION = re.compile(r"\b(?:not my job|someone else(?:'s| should)|above my pay grade|that's on \w+)\b", re.I)
UPDATE_COMMIT = re.compile(
    r"\bi(?:'ll| will|'m going to)\s+(?:update|inform|brief|tell|message|get back to|confirm|let)\s+"
    r"(?:you|him|her|them|marc|priya|leadership|the client|everyone|stakeholders)\b", re.I)
HONEST_DECLINE = re.compile(
    r"\bcan(?:not|'t)\s+(?:commit|promise|confirm)\b[^.!?]*\b(?:but|however)\b[^.!?]*\b(?:will|'ll|let me)\b", re.I)
BY_WHEN = re.compile(
    r"\b(?:by (?:the end of )?(?:today|tomorrow|tonight|monday|tuesday|wednesday|thursday|friday|"
    r"\w+ ?\d{1,2}|\d{4}-\d{2}-\d{2}|end of day|eod)|before launch|daily|each day|tomorrow morning)\b", re.I)
TRADEOFF_IF = re.compile(r"\bif [^.;!?]{3,120}?(?:then|we|,)\b", re.I)
SCOPE_CHANGE = re.compile(
    r"\b(?:partial|phase .*(?:out|in)|drop the migration of|out of scope|descope|cut scope|after launch)\b", re.I)
OFFER_HELP = re.compile(
    r"\bi(?:'ll| will| can|'d be happy to)\s+(?:help|pair|join|take over|cover|support|set up|do the)\b", re.I)
ASK_NEED = re.compile(r"\bwhat do you need from (?:me|us)\b|\bdo you need\b|\bhow can i help\b", re.I)
ALIGN = re.compile(r"\b(?:align|on the same page|so we all|sync up|agree on)\b", re.I)
MENTIONS_PARTY = re.compile(r"\b(?:priya|manager|client|marc|team|leadership)\b", re.I)


def _sentences(text: str):
    return [s.strip() for s in re.findall(r"[^.!?]*[.!?]?", text) if s.strip()]


def _sentence_with(text: str, pattern):
    """Verbatim sentence from the user's text matching a regex pattern."""
    for s in _sentences(text):
        if pattern.search(s):
            return s
    return None


def _quotes(responses, events) -> dict:
    ev = {e["id"]: e for e in events or []}
    out = {}
    for r in responses or []:
        e = ev.get(r["event_id"], {})
        out[r["event_id"]] = (f"your reply to {e.get('speaker', 'a message')}", r["text"])
    return out


def _ev(qs, eid, quote, criterion):
    label = qs.get(eid, ("your responses", ""))[0]
    return {"source": label, "criterion": criterion, "quote": quote}


def _absent(dim):
    return [{"source": "your responses", "criterion": "any behavioural evidence",
             "quote": f"No behavioural evidence for {dim} was found in your responses — "
                      "this score reflects absence of evidence, not proven weakness."}]


def evaluate(state: dict) -> dict:
    qs = _quotes(state.get("responses", []), state.get("events", []))
    plan = state.get("plan") or {}
    tasks = plan.get("tasks", [])
    texts = [(eid, label, text) for eid, (label, text) in qs.items()]
    results = {}

    # ============ OWNERSHIP (commitments, not suggestions) ============
    crit = []
    commitments = []      # (event_id, sentence)
    for eid, _label, text in texts:
        for m in FIRST_PERSON_COMMIT.finditer(text):
            verb = m.group(1).lower()
            if any(k in verb for k in COMMIT_VERBS):
                s = _sentence_with(text, FIRST_PERSON_COMMIT)
                if s and (eid, s) not in commitments:
                    commitments.append((eid, s))
                break
    deflected = [eid for eid, _l, t in texts if DEFLECTION.search(t)]

    if commitments:
        crit.append({"name": "makes a first-person commitment to act", "met": True,
                     **_ev(qs, commitments[0][0], commitments[0][1], "first-person commitment")})
    if len({eid for eid, _s in commitments}) >= 2:
        crit.append({"name": "sustains ownership across multiple situations", "met": True,
                     **_ev(qs, commitments[1][0], commitments[1][1], "repeated ownership")})
    if not commitments and any(SUGGESTION_ONLY.search(t) for _e, _l, t in texts):
        eid, _l, t = texts[0]
        crit.append({"name": "goes beyond suggestions to personal commitment", "met": False,
                     **_ev(qs, eid, _sentence_with(t, SUGGESTION_ONLY) or t, "commitment, not just suggestion")})
    score = 2
    if len({e for e, _s in commitments}) >= 1:
        score = 3
    if len({e for e, _s in commitments}) >= 2:
        score = 4
    if len({e for e, _s in commitments}) >= 3 and len(commitments) >= 3:
        score = 5
    if deflected:
        score = max(1, score - 2)
        crit.append({"name": "avoids deflection/blame", "met": False,
                     **_ev(qs, deflected[0], _sentence_with(qs[deflected[0]][1], DEFLECTION)
                           or qs[deflected[0]][1], "accountability")})
    results["ownership"] = (score, crit)

    # ============ PRIORITISATION ============
    crit = []
    blocker_first = any(
        re.search(r"blocker|migration", t, re.I)
        and re.search(r"\b(?:first|critical path|top priority|most important|before anything)\b", t, re.I)
        for _e, _l, t in texts)
    if blocker_first:
        for eid, _l, t in texts:
            s = _sentence_with(t, re.compile(r"\b(?:first|critical path|top priority|most important)\b", re.I))
            if s and re.search(r"blocker|migration|fix", s, re.I):
                crit.append({"name": "identifies the blocker as the first/critical-path item",
                             "met": True, **_ev(qs, eid, s, "blocker first")})
                break
    plan_seq = False
    fix_tasks = [t for t in tasks
                 if "fix" in (t.get("title") or "").lower() or "migration" in (t.get("title") or "").lower()]
    if fix_tasks:
        f = fix_tasks[0]
        plan_seq = (f.get("priority") == "high" and all(
            (f.get("deadline") or "9999") <= (t.get("deadline") or "9999") for t in tasks))
        crit.append({"name": "plan sequences the fix earliest with high priority", "met": plan_seq,
                     "source": "your recovery plan",
                     "quote": f"'{f['title']}' — priority {f.get('priority')}, deadline {f.get('deadline') or 'none'}",
                     "criterion": "plan sequencing"})
    reasoned_choice = any(
        re.search(r"\b(?:i recommend|my recommendation|i(?:'d| would) (?:recommend|go with))\b", t, re.I)
        and re.search(r"\b(?:because|since|reason|impact|risk)\b", t, re.I)
        for _e, _l, t in texts)
    if reasoned_choice:
        for eid, _l, t in texts:
            s = _sentence_with(t, re.compile(r"\b(?:i recommend|my recommendation)\b", re.I))
            if s:
                crit.append({"name": "makes an explicit recommendation with reasoning", "met": True,
                             **_ev(qs, eid, s, "reasoned trade-off")})
                break
    score = 2
    if blocker_first or plan_seq:
        score = 3
    if blocker_first and plan_seq:
        score = 4
    if blocker_first and plan_seq and reasoned_choice:
        score = 5
    results["prioritisation"] = (score, crit)

    # ============ COMMUNICATION (informing stakeholders, with timeframes) ============
    crit = []
    update_msgs = []
    for eid, _label, text in texts:
        s = _sentence_with(text, UPDATE_COMMIT)
        if s:
            update_msgs.append((eid, s))
    honest = any(HONEST_DECLINE.search(t) for _e, _l, t in texts)
    if update_msgs:
        crit.append({"name": "commits to a specific stakeholder update", "met": True,
                     **_ev(qs, update_msgs[0][0], update_msgs[0][1], "update commitment")})
    if len({e for e, _s in update_msgs}) >= 2:
        crit.append({"name": "repeatedly commits to keep stakeholders informed", "met": True,
                     **_ev(qs, update_msgs[1][0], update_msgs[1][1], "repeated updates")})
    if honest:
        for eid, _l, t in texts:
            s = _sentence_with(t, HONEST_DECLINE)
            if s:
                crit.append({"name": "declines a false commitment honestly, with a follow-up", "met": True,
                             **_ev(qs, eid, s, "honest expectation-setting")})
                break
    timeframe = False
    for eid, _l, t in texts:
        s = _sentence_with(t, BY_WHEN)
        if s:
            timeframe = True
            crit.append({"name": "gives a timeframe for the update", "met": True,
                         **_ev(qs, eid, s, "timeframe")})
            break
    score = 2
    if update_msgs:
        score = 3
    if update_msgs and timeframe:
        score = 4
    if len({e for e, _s in update_msgs}) >= 2 and timeframe and (honest or len(update_msgs) >= 3):
        score = 5
    results["communication"] = (score, crit)

    # ============ COLLABORATION (concrete offers/requests, alignment) ============
    # Generic words ("thanks", "let's", "Dev") alone never count.
    crit = []
    offer = ask_need = align = False
    for eid, _label, text in texts:
        s = _sentence_with(text, OFFER_HELP)
        if s:
            offer = True
            crit.append({"name": "makes a concrete offer of help or pairing", "met": True,
                         **_ev(qs, eid, s, "concrete offer")})
        s = _sentence_with(text, ASK_NEED)
        if s:
            ask_need = True
            crit.append({"name": "asks what the teammate needs", "met": True,
                         **_ev(qs, eid, s, "asks needs")})
        s = _sentence_with(text, ALIGN)
        if s and MENTIONS_PARTY.search(s):
            align = True
            crit.append({"name": "aligns multiple parties explicitly", "met": True,
                         **_ev(qs, eid, s, "cross-party alignment")})
    score = 2
    if offer or ask_need:
        score = 3
    if (offer or ask_need) and align:
        score = 4
    met_crit = [c["name"] for c in crit if c.get("met")]
    if len(met_crit) >= 2 and offer:
        score = 5
    results["collaboration"] = (score, crit)

    # ============ ADAPTABILITY (real contingencies, not the word "fallback") ============
    crit = []
    conditionals = []
    for eid, _label, text in texts:
        for s in _sentences(text):
            if TRADEOFF_IF.search(s) and re.search(r"\b(?:launch|partial|phase|delay|slip|scope)\w*", s, re.I):
                conditionals.append((eid, s))
                break
    scope_changed = any(SCOPE_CHANGE.search(t) for _e, _l, t in texts)
    if conditionals:
        crit.append({"name": "states a concrete if/then contingency", "met": True,
                     **_ev(qs, conditionals[0][0], conditionals[0][1], "conditional plan")})
    if len(conditionals) >= 2:
        crit.append({"name": "plans multiple contingencies", "met": True,
                     **_ev(qs, conditionals[1][0], conditionals[1][1], "multiple contingencies")})
    if scope_changed:
        for eid, _l, t in texts:
            s = _sentence_with(t, SCOPE_CHANGE)
            if s:
                crit.append({"name": "changes course under new constraints (scope change)", "met": True,
                             **_ev(qs, eid, s, "adjusts under pressure")})
                break
    risk_note = (plan.get("risk_note") or "").strip()
    plan_contingency = bool(risk_note) and len(risk_note) > 25 and \
        re.search(r"\b(?:if|in case|should the|worst case)\b", risk_note, re.I)
    if plan_contingency:
        crit.append({"name": "plan risk note is a real conditional contingency", "met": True,
                     "source": "your recovery plan", "quote": risk_note, "criterion": "plan contingency"})
    score = 2
    if scope_changed or conditionals:
        score = 3
    if conditionals and (scope_changed or plan_contingency):
        score = 4
    if len(conditionals) >= 2 and (scope_changed or plan_contingency):
        score = 5
    results["adaptability"] = (score, crit)

    # ============ Assemble report (disjoint strengths/stretch/improvements) ============
    dims_out = []
    scores = {}
    for d in DIMENSIONS:
        score, crit = results[d]
        scores[d] = score
        evidence = [c for c in crit if c.get("met") and c.get("quote")]
        evidence = [{"source": c.get("source", "your responses"),
                     "criterion": c.get("criterion", c["name"]), "quote": c["quote"]}
                    for c in evidence]
        # Evidence integrity: evidence contains ONLY verbatim quotes from the
        # candidate's responses or submitted plan fields. Unmet rubric criteria
        # are guidance, never candidate evidence — they go in `notes`, shown as
        # "Not yet demonstrated" (Phase 3 fix; rubric text never appears as a quote).
        unmet = [c["name"] for c in crit if not c.get("met")]
        notes = ("Not yet demonstrated: " + "; ".join(unmet) + ".") if unmet else ""
        if not evidence:
            evidence = _absent(d)
        dims_out.append({"dimension": d, "score": score, "evidence": evidence, "notes": notes})

    strengths = [d for d in DIMENSIONS if scores[d] == 4]
    stretch = [d for d in DIMENSIONS if scores[d] == 5]
    improvements = [d for d in DIMENSIONS if scores[d] <= 3]  # disjoint from the above by score

    ranked = sorted(DIMENSIONS, key=lambda d: (scores[d], -DIMENSIONS.index(d)))
    weakest = ranked[0]
    next_challenge = {
        "ownership": "Negotiation Rescue: a vendor misses a critical delivery and you must own a difficult conversation with both your manager and the vendor.",
        "prioritisation": "Incident Triage: three production issues land at once and you must rank them under time pressure.",
        "communication": "Client Escalation: an unhappy client escalates to your CEO and you must write the recovery communication.",
        "collaboration": "Cross-Team Dependency: you need engineering and design to deliver on the same day, but neither reports to you.",
        "adaptability": "Scope Shock: mid-project, leadership halves your timeline and you must re-plan live.",
    }[weakest]

    luxor = state.get("luxor_result") or {}
    return {
        "dimensions": dims_out,
        "overall": round(sum(scores.values()) / len(DIMENSIONS), 1),
        "strengths": strengths,
        "stretch_opportunities": stretch,
        "areas_for_improvement": improvements,
        "improvement_note": ("No dimension scored below 4 this round — these are the two "
                             "lowest-scoring areas to keep sharpening."
                             if not improvements else ""),
        "recommended_next_challenge": next_challenge,
        "disclaimer": DISCLAIMER,
        # Sandbox result reported separately; NEVER folded into skill scores.
        "plan_validation": {
            "passed": luxor.get("validation", {}).get("passed"),
            "summary": luxor.get("validation", {}).get("summary"),
            "sandbox": luxor.get("execution", {}).get("sandbox"),
            "verified": luxor.get("execution", {}).get("verified"),
        },
    }

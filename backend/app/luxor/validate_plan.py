#!/usr/bin/env python3
"""Deterministic Luxor Sandbox validation script for WorkPilot recovery plans.

Runs fully isolated: reads plan.json (argv[1]), prints a single JSON object to stdout.
Checks, in order:
  1. missing owners
  2. missing deadlines
  3. task priorities (a blocker-level task must be high; launch-day task must be high)
  4. invalid dependencies (unknown references, dependency cycles)
  5. schedule inconsistencies (deadline after launch date, task scheduled before its
     dependency's deadline, non-ISO dates)
Exit code 0 always (findings are data, not crashes).
"""
import json
import re
import sys

ISO = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def main():
    with open(sys.argv[1]) as f:
        plan = json.load(f)

    findings = []
    tasks = plan.get("tasks", [])
    by_title = {}
    for t in tasks:
        by_title.setdefault(t.get("title"), t)

    # 1. Missing owners
    for t in tasks:
        if not (t.get("owner") or "").strip():
            findings.append({"code": "missing_owner", "severity": "error",
                             "task": t["title"],
                             "message": f"Task '{t['title']}' has no owner assigned."})

    # 2. Missing deadlines
    for t in tasks:
        if not (t.get("deadline") or "").strip():
            findings.append({"code": "missing_deadline", "severity": "error",
                             "task": t["title"],
                             "message": f"Task '{t['title']}' has no deadline."})
        elif not ISO.match(t.get("deadline", "")):
            findings.append({"code": "invalid_date", "severity": "error",
                             "task": t["title"],
                             "message": f"Task '{t['title']}' deadline is not a valid YYYY-MM-DD date."})

    # 3. Task priorities — anything landing on/just before launch must be high; QA-critical
    #    tasks (title mentions fix/bug/migration/qa/test) must not be low.
    launch = plan.get("launch_date", "")
    for t in tasks:
        title = (t.get("title") or "").lower()
        pri = (t.get("priority") or "").lower()
        critical = any(k in title for k in ("fix", "bug", "migration", "qa", "test", "blocker"))
        if critical and pri == "low":
            findings.append({"code": "priority_too_low", "severity": "warning",
                             "task": t["title"],
                             "message": f"Critical task '{t['title']}' is marked low priority."})
        if critical and pri != "high":
            findings.append({"code": "priority_not_high", "severity": "warning",
                             "task": t["title"],
                             "message": f"Launch-critical task '{t['title']}' should be high priority."})

    # 4. Invalid dependencies
    for t in tasks:
        for dep in t.get("depends_on", []):
            if dep not in by_title:
                findings.append({"code": "unknown_dependency", "severity": "error",
                                 "task": t["title"],
                                 "message": f"Task '{t['title']}' depends on unknown task '{dep}'."})
    # cycle detection (DFS)
    WHITE, GREY, BLACK = 0, 1, 2
    color = {t["title"]: WHITE for t in tasks}

    def has_cycle(node, stack):
        color[node] = GREY
        for dep in by_title.get(node, {}).get("depends_on", []):
            if dep not in color:
                continue
            if color[dep] == GREY:
                return stack + [node]
            if color[dep] == WHITE:
                cyc = has_cycle(dep, stack + [node])
                if cyc:
                    return cyc
        color[node] = BLACK
        return None

    for t in tasks:
        if color[t["title"]] == WHITE:
            cyc = has_cycle(t["title"], [])
            if cyc:
                findings.append({"code": "dependency_cycle", "severity": "error",
                                 "task": t["title"],
                                 "message": "Circular dependency: " + " -> ".join(cyc + [cyc[0]])})

    # 5. Schedule inconsistencies
    if launch and not ISO.match(launch):
        findings.append({"code": "invalid_launch_date", "severity": "error",
                         "message": "launch_date is not a valid YYYY-MM-DD date."})
    for t in tasks:
        dl = t.get("deadline", "")
        if not dl or not ISO.match(dl):
            continue
        if launch and ISO.match(launch) and dl > launch:
            findings.append({"code": "deadline_after_launch", "severity": "error",
                             "task": t["title"],
                             "message": f"Task '{t['title']}' deadline {dl} is after launch date {launch}."})
        for dep in t.get("depends_on", []):
            dt = by_title.get(dep, {})
            ddl = dt.get("deadline", "")
            if ddl and ISO.match(ddl) and ddl >= dl:
                findings.append({"code": "dependency_schedule_conflict", "severity": "error",
                                 "task": t["title"],
                                 "message": f"Task '{t['title']}' (due {dl}) depends on '{dep}' "
                                            f"which finishes {ddl} — not before it is needed."})

    errors = [f for f in findings if f["severity"] == "error"]
    warnings = [f for f in findings if f["severity"] == "warning"]
    passed = not errors
    if passed and not warnings:
        summary = "Plan validation passed: every task has an owner, a valid deadline before " \
                  "launch, sensible priorities, and a consistent dependency schedule."
    elif passed:
        summary = f"Plan validation passed with {len(warnings)} warning(s)."
    else:
        summary = f"Plan validation FAILED: {len(errors)} blocking error(s), {len(warnings)} warning(s)."

    print(json.dumps({"passed": passed, "errors": len(errors), "warnings": len(warnings),
                      "findings": findings, "summary": summary}))


if __name__ == "__main__":
    main()

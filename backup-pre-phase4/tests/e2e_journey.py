"""E2E browser test for WorkPilot — the core user journey in headless Chromium.

Run (from project root, with the server already running via ./run.sh):
    /opt/hermes/.venv/bin/python tests/e2e_journey.py
Covers: landing → briefing → 5 replies → plan submit (sandbox validation shown,
including fallback labeling) → report with scores/evidence/disclaimer.
Also asserts the empty-input error state.
"""
import sys
import time

from playwright.sync_api import sync_playwright

BASE = "http://localhost:8000"

REPLIES = [
    "I'll take ownership of this. I'll drive the fix and keep leadership updated daily.",
    "Let's prioritize the blocker first — the migration fix is the critical path. I'll pair with you; archived accounts can be phased after launch. Thanks for reproducing it fast!",
    "I can't commit to the date yet — let me confirm today and update you with an honest timeline tomorrow. Worst case we launch partial as a fallback.",
    "I recommend launching on time with partial migration — the blocker is the only high-impact risk. I'll brief stakeholders on the trade-off.",
    "We're phasing archived accounts out — I'll brief the client myself today. Let's align with Priya so we all say the same thing.",
]

failures = []


def check(name, cond, extra=""):
    print(("PASS " if cond else "FAIL ") + name + ((" :: " + extra) if not cond and extra else ""))
    if not cond:
        failures.append(name)


with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    pg.goto(BASE)

    # 1. Landing
    check("landing shows Start Simulation", pg.is_visible("text=Start Simulation"))
    check("landing names the scenario", "Launch Rescue" in pg.inner_text("body"))
    pg.click("text=Start Simulation")

    # 2. Briefing
    pg.wait_for_selector("text=Scenario Briefing")
    check("briefing from manager appears", "Priya" in pg.inner_text("body"))
    pg.click("text=Begin conversation")

    # 3-5. Conversation: reply to all five events; also test empty-reply error first
    pg.wait_for_selector(".message.other")
    pg.click("text=Send reply")
    check("empty reply blocked with error", pg.is_visible(".alert.error"))
    for reply in REPLIES:
        pg.wait_for_selector(".message.other")
        pg.fill("#reply", reply)
        pg.click("text=Send reply")
        time.sleep(0.3)
    pg.wait_for_selector("text=Conversations complete", timeout=5000)
    check("all 5 events answered", "all 5 messages" in pg.inner_text("body").lower())
    pg.click("text=Continue to recovery plan")

    # 6. Plan: clear the draft owner of task 1 to trigger a real sandbox finding
    pg.wait_for_selector("text=Launch Recovery Plan")
    owners = pg.locator('fieldset.task input').nth(1)  # task 1 owner input
    owners.fill("")
    pg.click("text=Submit plan")
    pg.wait_for_selector(".panel.luxor")
    lux_text = pg.inner_text(".panel.luxor")
    check("sandbox result shown", "Sandbox execution" in lux_text)
    check("genuine finding surfaced (missing owner)",
          "no owner assigned" in lux_text.lower() or "has no owner" in lux_text)
    check("fallback honestly labeled", "LOCAL FALLBACK" in lux_text)
    bundle = pg.evaluate("fetch('/assets/main.js').then(r=>r.text())")
    check("no API keys in frontend bundle", "LUXOR_API_KEY" not in bundle and "api.luxorsandbox" not in bundle)

    # 7-8. Report
    pg.click("text=Get my performance report")
    pg.wait_for_selector("text=Performance Report")
    body = pg.inner_text("body")
    stars = pg.locator(".star.on").count()
    check("report shows 5 scored dimensions", stars >= 5, f"stars={stars}")
    check("evidence quoted from user responses", "your reply" in body.lower())
    check("disclaimer present", "do NOT predict hiring success" in body)
    check("next challenge recommended", "Recommended next challenge" in body)

    # Mobile viewport sanity
    pg2 = b.new_page(viewport={"width": 390, "height": 800})
    pg2.goto(BASE)
    check("mobile landing renders", pg2.is_visible("text=Start Simulation"))
    b.close()

print(f"\n{len(failures)} failed of {len(failures) + 14}")
sys.exit(1 if failures else 0)

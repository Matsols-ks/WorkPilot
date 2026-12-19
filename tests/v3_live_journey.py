"""Opt-in live AI browser journey. Uses the server's configured provider."""
import os
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("WORKPILOT_BASE", "http://127.0.0.1:8000")
REPLIES = [
    "I will own incident coordination. I will ask infrastructure to diagnose the cause and set a shared status channel.",
    "I will have the technical lead verify the critical dependency before we switch traffic. Please flag any blockers.",
    "I will send the client a clear impact update and explain our verification steps without promising an unverified recovery.",
    "I will prioritise restoring the affected service, with the team checking the fallback before we commit.",
    "I will revise the plan with the new evidence, assign owners and keep the client informed of the remaining risk.",
]

with sync_playwright() as p:
    browser = p.chromium.launch(channel=os.environ.get("WORKPILOT_BROWSER", "chrome"), headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    sid = os.environ.get("WORKPILOT_SESSION")
    start = 0
    if sid:
        page.goto(BASE + "/#session=" + sid)
        retry = page.get_by_role("button", name="Retry stakeholder response")
        retry.wait_for(timeout=30000)
        retry.click()
        page.locator("#reply:enabled, .alert.error").first.wait_for(timeout=180000)
        if page.get_by_role("alert").count():
            raise RuntimeError("Stakeholder retry failed: " + page.get_by_role("alert").inner_text())
        expect(page.locator("#reply")).to_be_enabled(timeout=180000)
        start = page.request.get(BASE + "/api/sessions/" + sid).json()["answered"]
    else:
        page.goto(BASE)
        page.get_by_role("button", name="Open simulation").click()
        page.get_by_role("button", name="Start with these settings").click()
        heading = page.get_by_role("heading", name="Here’s the situation.")
        page.locator(".briefing-card, .simulation-setup [role=alert]").first.wait_for(timeout=240000)
        if not heading.is_visible():
            raise RuntimeError("Live generation failed: " + page.get_by_role("alert").inner_text())
        expect(page.get_by_text("Scenario timeline", exact=False).first).to_be_visible()
        page.get_by_role("button", name="Begin conversation").click()
    for reply in REPLIES[start:]:
        expect(page.locator("#reply")).to_be_enabled(timeout=180000)
        page.locator("#reply").fill(reply)
        page.get_by_role("button", name="Send reply").click()
    expect(page.get_by_role("button", name="Continue to recovery plan")).to_be_visible(timeout=120000)
    page.get_by_role("button", name="Continue to recovery plan").click()
    for date in page.locator("fieldset.task input[type=date]").all():
        date.fill(page.locator("input[type=date]").first.input_value())
    page.get_by_role("button", name="Submit plan", exact=False).click()
    expect(page.locator(".panel.luxor")).to_be_visible(timeout=90000)
    page.get_by_role("button", name="Get my performance report").click()
    expect(page.get_by_role("heading", name="Performance report")).to_be_visible(timeout=180000)
    browser.close()
print("Live AI scenario, stakeholder responses, plan and evaluation passed.")

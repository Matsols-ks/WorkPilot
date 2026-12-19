"""Browser regression: the preserved fixed exercise, plan, report and history."""
import os
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("WORKPILOT_BASE", "http://127.0.0.1:8000")
REPLIES = [
    "I will own the fix and keep the manager informed.",
    "I will prioritise the migration blocker and pair with the engineer.",
    "I will confirm the risks before committing and update the client.",
    "I recommend a partial launch if the blocker cannot be resolved.",
    "I will align the team on the scope and communicate it to the client.",
]

with sync_playwright() as p:
    browser = p.chromium.launch(channel=os.environ.get("WORKPILOT_BROWSER", "chrome"), headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    page.goto(BASE)
    page.get_by_role("button", name="Try interactive demo").click()
    page.get_by_text("Original Launch Rescue exercise").click()
    page.get_by_role("button", name="Open fixed exercise").click()
    expect(page.get_by_text("DEMO MODE", exact=False).first).to_be_visible()
    page.get_by_role("button", name="Begin conversation").click()
    page.get_by_role("button", name="Send reply").click()
    expect(page.get_by_role("alert")).to_be_visible()
    for reply in REPLIES:
        page.locator("#reply").fill(reply)
        page.get_by_role("button", name="Send reply").click()
    page.get_by_role("button", name="Continue to recovery plan").click()
    page.locator("fieldset.task input").nth(1).fill("")
    page.get_by_role("button", name="Submit plan", exact=False).click()
    expect(page.locator(".panel.luxor")).to_be_visible(timeout=90000)
    expect(page.locator(".panel.luxor")).to_contain_text("Sandbox execution")
    page.get_by_role("button", name="Get my performance report").click()
    expect(page.get_by_role("heading", name="Performance report")).to_be_visible()
    expect(page.get_by_text("Recommended next challenge")).to_be_visible()
    page.get_by_role("button", name="Compare with history").click()
    expect(page.get_by_role("heading", name="Simulation History")).to_be_visible()
    expect(page.locator(".history-table")).to_contain_text("DEMO")
    browser.close()
print("Fixed exercise, validation, report and history passed.")

"""V3 onboarding and guided tour. Screenshots are saved to artifacts/v3."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("WORKPILOT_BASE", "http://127.0.0.1:8000")
OUT = Path("artifacts/v3")
OUT.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(channel=os.environ.get("WORKPILOT_BROWSER", "chrome"), headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    page.goto(BASE)
    expect(page.get_by_role("button", name="Open simulation")).to_be_visible()
    page.screenshot(path=str(OUT / "desktop.png"), full_page=True, animations="disabled")
    assert page.locator("canvas[aria-label]").count() == 0
    page.get_by_role("button", name="Open simulation").click()
    expect(page.locator("canvas[aria-label]")).to_be_visible()
    assert page.locator(".wo-office button").count() == 0
    assert page.locator(".wo-office").bounding_box()["y"] < page.locator(".simulation-setup").bounding_box()["y"]
    page.go_back()
    expect(page.get_by_role("button", name="Open simulation")).to_be_visible()
    page.go_forward()
    expect(page.locator(".simulation-setup")).to_be_visible()
    page.locator(".wo-office").screenshot(path=str(OUT / "office.png"), animations="disabled")
    page.screenshot(path=str(OUT / "simulation.png"), full_page=True, animations="disabled")
    page.get_by_role("button", name="Back to home").click()
    page.get_by_text("Meet the five agents").click()
    for name in ["Scenario Director", "Manager Agent", "Teammate Agent", "Client Agent", "Evaluator Agent"]:
        expect(page.get_by_text(name, exact=True)).to_be_visible()
    before = page.request.get(BASE + "/api/sessions").json()["sessions"]
    calls = []
    page.on("request", lambda r: calls.append(r.url) if r.method == "POST" else None)
    page.get_by_role("button", name="Try interactive demo").click()
    expect(page.get_by_role("heading", name="Understand the situation")).to_be_visible()
    page.get_by_role("button", name="Next step").click()
    expect(page.get_by_role("heading", name="Meet the stakeholders")).to_be_visible()
    page.get_by_role("button", name="Back").click()
    for _ in range(4):
        page.get_by_role("button", name="Next step").click()
    expect(page.get_by_role("heading", name="Read the assessment")).to_be_visible()
    expect(page.get_by_text("Not assessed", exact=False)).to_be_visible()
    page.screenshot(path=str(OUT / "guided-demo.png"), full_page=True, animations="disabled")
    expect(page.get_by_role("button", name="Start a real simulation")).to_be_visible()
    page.get_by_role("button", name="Replay demo").click()
    page.get_by_role("button", name="Skip demo").click()
    expect(page.get_by_role("button", name="Try interactive demo")).to_be_visible()
    assert calls == [], calls
    after = page.request.get(BASE + "/api/sessions").json()["sessions"]
    assert before == after, "Guided demo must not save a session"
    mobile = browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=1)
    mobile.goto(BASE)
    expect(mobile.get_by_role("button", name="Open simulation")).to_be_visible()
    mobile.screenshot(path=str(OUT / "mobile.png"), full_page=True, animations="disabled")
    mobile.get_by_role("button", name="Try interactive demo").click()
    expect(mobile.get_by_role("heading", name="Understand the situation")).to_be_visible()
    assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
    browser.close()
print("V3 desktop, mobile, guided tour and no-persistence checks passed.")

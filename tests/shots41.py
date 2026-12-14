import os
import sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get("WORKPILOT_BASE", "http://localhost:8000")
OUT = os.environ.get(
    "WORKPILOT_SHOTS_DIR",
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "screenshots41"),
)
os.makedirs(OUT, exist_ok=True)

def main():
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True)
        # ---- desktop landing ----
        pg = b.new_page(viewport={"width": 1440, "height": 900})
        pg.goto(BASE, wait_until="networkidle")
        pg.screenshot(path=f"{OUT}/office-desktop-landing.png")
        # ---- start demo session ----
        pg.click("text=Start Demo Mode")
        pg.wait_for_selector("text=Scenario Briefing", timeout=10000)
        pg.screenshot(path=f"{OUT}/office-desktop-briefing.png")
        pg.click("text=Begin conversation")
        pg.wait_for_selector("#reply", timeout=10000)
        # select an agent in the office
        pg.locator('.wo-office-svg g[role=button][aria-label*="Manager"]').dispatch_event("click")
        pg.wait_for_timeout(600)
        assert pg.is_visible(".wo-sidebar"), "sidebar missing"
        assert pg.is_visible(".wo-office-svg"), "office SVG missing"
        assert pg.is_visible("role=tab[name='Inspector']"), "inspector tab missing"
        assert "Manager Agent" in pg.inner_text(".wo-inspector"), "inspector agent card missing"
        pg.screenshot(path=f"{OUT}/office-desktop-conversation.png")
        # inspector tabs
        pg.click("role=tab[name='Output']"); pg.wait_for_timeout(300)
        pg.screenshot(path=f"{OUT}/office-desktop-inspector-output.png")
        pg.click("role=tab[name='Thread']"); pg.wait_for_timeout(300)
        pg.screenshot(path=f"{OUT}/office-desktop-inspector-thread.png")
        pg.close()
        # ---- mobile ----
        m = b.new_page(viewport={"width": 390, "height": 844})
        m.goto(BASE, wait_until="networkidle")
        m.screenshot(path=f"{OUT}/office-mobile-landing.png")
        # open nav drawer
        m.click("button[aria-label='Open navigation']")
        m.wait_for_timeout(400)
        m.screenshot(path=f"{OUT}/office-mobile-sidebar.png")
        assert m.is_visible(".wo-rooms"), "mobile sidebar drawer missing"
        # close drawer, open session, open inspector drawer
        m.click("button[aria-label='Open navigation']")
        m.click("text=Start Demo Mode")
        m.wait_for_selector("text=Scenario Briefing", timeout=10000)
        m.click("button[aria-label='Open inspector']")
        m.wait_for_timeout(400)
        m.screenshot(path=f"{OUT}/office-mobile-inspector.png")
        assert m.is_visible("role=tab[name='Thread']"), "mobile inspector drawer missing"
        m.close()
        b.close()
        print("SCREENSHOTS_OK")

main()

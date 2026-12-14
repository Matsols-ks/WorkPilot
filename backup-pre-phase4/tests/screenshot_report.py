"""Screenshot the corrected report for the original bug scenario (weak replies)."""
import asyncio
from playwright.async_api import async_playwright

REPLIES = ["ok", "sure", "will do", "fine", "noted"]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True)
        page = await b.new_page(viewport={"width": 1280, "height": 900})
        await page.goto("http://localhost:8000/")
        await page.click("text=Start Simulation")
        await page.click("text=Begin conversation")
        for i, reply in enumerate(REPLIES):
            await page.fill("#reply", reply)
            await page.click("text=Send reply")
            await page.wait_for_timeout(400)
        await page.click("text=Continue to recovery plan")
        await page.click("text=Submit plan → run sandbox validation")
        await page.wait_for_timeout(2500)
        await page.click("text=Get my performance report")
        await page.wait_for_selector("text=Performance Report")
        await page.wait_for_timeout(500)
        await page.screenshot(path="/opt/data/work-20261213/workpilot/results/report-fixed-full.png", full_page=True)
        # assert corrected behaviour in the rendered report
        body = await page.inner_text("body")
        assert "Rubric criteria not yet shown" not in body, "rubric text must not appear as quote"
        assert "Not yet demonstrated:" in body
        assert "absence of evidence, not proven weakness" in body
        print("SCREENSHOT OK; corrected report assertions passed")
        await b.close()

asyncio.run(main())

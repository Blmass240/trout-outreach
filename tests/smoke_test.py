"""Optional local Chromium smoke test. From root: python tests/smoke_test.py"""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
try:
    with sync_playwright() as p:
        import os
        launch = {"headless": True}
        if os.environ.get("CHROMIUM_PATH"):
            launch["executable_path"] = os.environ["CHROMIUM_PATH"]
        browser = p.chromium.launch(**launch)
        for width, height in [(1440, 900), (768, 1024), (390, 844), (320, 780)]:
            page = browser.new_page(viewport={"width":width,"height":height},timezone_id="America/Los_Angeles")
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(url, wait_until="networkidle")
            assert page.title().startswith("TROUT Outreach")
            assert page.locator("h1").count() == 1
            assert page.locator("#countdown").is_visible()
            assert "Tuesday" in page.locator("#next-date").inner_text()
            assert "6:00 PM" in page.locator("#next-date").inner_text()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Horizontal overflow at {width}"
            assert page.locator(".hero-visual img").evaluate("(img)=>img.complete && img.naturalWidth > 0")
            assert page.locator(".serve-mosaic .gallery-photo").count() == 10
            assert page.locator(".team-photo-grid .gallery-photo").count() == 17
            assert page.locator(".serve-mosaic .gallery-feature img").get_attribute("src") == "assets/images/serve8.JPG"
            page.locator('.team-photo-grid .gallery-photo').nth(0).click()
            assert page.locator('#photo-lightbox').evaluate('(dialog) => dialog.open')
            assert page.locator('#lightbox-image').get_attribute('src').endswith('team.JPG')
            page.get_by_role('button', name='Next photo').click()
            assert page.locator('#lightbox-image').get_attribute('src').endswith('team1.JPG')
            page.keyboard.press('ArrowLeft')
            assert page.locator('#lightbox-image').get_attribute('src').endswith('team.JPG')
            page.keyboard.press('Escape')
            assert not page.locator('#photo-lightbox').evaluate('(dialog) => dialog.open')
            assert page.locator(".donate-qr").evaluate("(img)=>img.complete && img.naturalWidth > 0")
            assert page.get_by_role("link", name="Contact us about giving").get_attribute("href") == "https://rcity.churchcenter.com/giving/to/trout"
            assert page.get_by_role("link", name="Ask about food partnerships").get_attribute("href").startswith("mailto:trout@myrestorationcity.com")
            assert page.get_by_role("link", name="Ask about volunteering").get_attribute("href").startswith("mailto:trout@myrestorationcity.com")
            for href in page.locator("a[href^='#']").evaluate_all("(as)=>as.map(a=>a.getAttribute('href'))"):
                assert page.locator(href).count() == 1, href
            if width <= 760:
                menu = page.get_by_role("button", name="Menu")
                assert not page.locator("#navigation").is_visible()
                menu.click()
                assert page.locator("#navigation").is_visible()
                page.keyboard.press("Escape")
                assert not page.locator("#navigation").is_visible()
                menu.click()
                page.locator("#navigation").get_by_text("Get involved").click()
                assert not page.locator("#navigation").is_visible()
                assert page.evaluate("location.hash")=="#involve"
            assert not errors, errors
            assert page.request.get(url+"assets/documents/trout-outreach-flyer.pdf").ok
            page.close()
        # Verify DST and scheduled rollover with frozen times.
        for instant, expected in [
            ("2026-03-08T16:00:00Z", "March 10"),
            ("2026-11-01T16:00:00Z", "November 3"),
            ("2026-12-29T23:01:00Z", "January 5"),
        ]:
            from datetime import datetime
            page = browser.new_page(timezone_id="Asia/Tokyo")
            page.clock.set_fixed_time(datetime.fromisoformat(instant.replace("Z","+00:00")))
            page.goto(url)
            assert expected in page.locator("#next-date").inner_text()
            assert "6:00 PM" in page.locator("#next-date").inner_text()
            page.close()
        page = browser.new_page(java_script_enabled=False,viewport={"width":390,"height":844})
        page.goto(url)
        assert page.locator("#navigation").is_visible()
        assert page.locator("#next-date").inner_text()=="Tuesday at 6 PM Eastern"
        browser.close()
    print("PASS: desktop/mobile, menus, anchors, image, PDF, Eastern schedule, DST, no-JS.")
finally:
    server.shutdown()
    server.server_close()

from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    a = b.new_page(viewport={"width": 1440, "height": 960})
    a.set_default_timeout(6500)
    a.on("pageerror", lambda e: print("ERROR", str(e)[:300]))
    a.on(
        "response",
        lambda r: (
            print(r.status, r.url[:80])
            if r.status >= 400 and "auth/me" not in r.url
            else None
        ),
    )
    a.goto("http://127.0.0.1:3000/", wait_until="domcontentloaded")
    a.wait_for_timeout(1800)
    a.screenshot(path="/tmp/desk.png")
    print(a.locator("body").inner_text()[:500])
    a.set_viewport_size({"width": 390, "height": 844})
    a.wait_for_timeout(550)
    a.screenshot(path="/tmp/phone.png")
    for path in [
        "map",
        "reports",
        "simulator",
        "chat",
        "agents",
        "command",
        "resources",
        "emergency",
        "analytics",
        "profile",
        "guidance",
        "settings",
        "notifications",
    ]:
        a.goto("http://127.0.0.1:3000/" + path, wait_until="domcontentloaded")
        a.wait_for_selector("footer")
        a.wait_for_timeout(380)
        print(
            path, a.evaluate("document.body.scrollWidth"), a.locator("h1").inner_text()
        )
        if path == "map":
            a.get_by_text("Plan route", exact=True).last.click()
            a.wait_for_timeout(300)
            print("route", "km" in a.locator("main").inner_text())
        if path == "command":
            a.get_by_text("Run workflow", exact=True).click()
            a.get_by_text("Completed", exact=False).first.wait_for()

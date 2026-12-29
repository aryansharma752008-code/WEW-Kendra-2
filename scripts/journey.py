"""Against an isolated running local demo. Creates and removes its own test profile."""

from playwright.sync_api import sync_playwright
from uuid import uuid4

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    a = b.new_page(viewport={"width": 390, "height": 844})
    a.set_default_timeout(13000)
    base = "http://127.0.0.1:3000"
    errors = []
    a.on("pageerror", lambda e: errors.append(str(e)))

    def goto(path):
        a.goto(base + path, wait_until="domcontentloaded")
        a.wait_for_selector("footer")

    def click(s):
        a.get_by_text(s, exact=True).last.click()

    goto("/profile")
    click("Create account")
    pw = uuid4().hex
    a.locator("[name=email]").fill(uuid4().hex + "@example.org")
    a.locator("[name=password]").fill(pw)
    a.locator("form button").click()
    a.get_by_text("Sign out", exact=True).wait_for()
    try:
        print("Registration passed")
        goto("/reports")
        a.locator("[name=title]").fill("Training issue")
        a.locator("[name=description]").fill("Test training incident")
        click("Submit")
        a.get_by_text("Pending human verification", exact=False).first.wait_for()
        print("Report passed")
        goto("/agents")
        click("Run agent")
        a.locator("form button.primary").click()
        a.get_by_text("Completed", exact=False).first.wait_for()
        print("Agent passed")
        goto("/")
        a.locator("button.place").click()
        a.locator(".overlay input").fill("Mathura")
        a.locator(".list button").filter(has_text="Mathura").first.click()
        a.locator("button.place").filter(has_text="Mathura").wait_for()
        print("Search passed")
        goto("/settings")
        a.locator("main label select").select_option("hi")
        a.locator("h1").filter(has_text="सेटिंग").wait_for()
        click("डार्क मोड · Off")
        assert a.locator("html").get_attribute("class") == "dark"
        print("Hindi and dark mode passed")
        assert not errors, errors
    finally:
        assert a.request.delete(base + "/api/profile", data={"password": pw}).ok

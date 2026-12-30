"""Browser smoke test for a running local CodePulse demo. See TEST_RESULTS.md."""
import os
import re
from getpass import getpass
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

BASE = "http://127.0.0.1:5173"
PORTALS = {"admin": 14, "faculty": 18, "student": 16}


def check_portal(browser, role, password):
    page = browser.new_page(reduced_motion="reduce", viewport={"width": 1366, "height": 860})
    page.set_default_timeout(12000)
    page.route("https://**", lambda route: route.abort())
    errors = []
    paths = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("framenavigated", lambda frame: paths.append(urlparse(frame.url).path))
    page.goto(BASE)
    page.get_by_role("button", name="START CODING").click()
    dialog = page.get_by_role("dialog")
    dialog.get_by_role("button", name=role.title(), exact=True).click()
    email = f"demo-{role}@example.test"
    dialog.locator("#email").fill(email)
    dialog.locator("#password").fill(password)
    paths.clear()
    dialog.get_by_role("button", name="Login as " + role.title()).click()
    dashboard = f"/{role}/dashboard"
    page.wait_for_url(BASE + dashboard)
    expect(page.get_by_role("button", name="Sample data", exact=True)).to_have_attribute("aria-pressed", "true")
    expect(page.locator("main")).to_contain_text({"admin": "Administrator", "faculty": "Ramesh Kumar", "student": "Sneha"}[role])
    page.get_by_role("button", name="My account", exact=True).click()
    expect(page.locator("main")).to_contain_text("Demo " + role.title())
    expect(page.locator("main")).to_contain_text("Live")
    assert paths and set(paths) == {dashboard}, paths
    links = page.locator("aside a").evaluate_all("(links) => links.map(link => link.pathname)")
    assert len(set(links)) == PORTALS[role], links
    for path in links:
        page.locator(f'aside a[href="{path}"]').click()
        page.wait_for_url(BASE + path)
        expect(page.locator("main").first).to_be_visible()
        expect(page.locator(f'aside a[href="{path}"]')).to_have_attribute("aria-current", "page")
        expect(page.locator("main").first).to_contain_text(re.compile(r".{40,}", re.S))
        content = page.locator("main").first.inner_text()
        assert len(content.strip()) > 40 and "Open live backend" not in content, (path, content[:80])
        if path.endswith("/profile"):
            expect(page.locator("main").first).to_contain_text(email)
        if path.endswith("/ai-chatbot"):
            expect(page.locator("#question")).to_be_visible()
        if path.endswith("/students"):
            page.get_by_role("button", name="Student accounts").click()
            expect(page.get_by_text("demo-student@example.test", exact=True)).to_be_visible()
            page.get_by_role("button", name="Sample roster").click()
            expect(page.get_by_text("Rahul Kumar", exact=True).first).to_be_visible()
        assert not errors, (path, errors)
    print(role, "sidebar pages checked:", len(links))
    page.reload()
    expect(page.locator("aside")).to_contain_text("Demo " + role.title())
    assert page.url == BASE + f"/{role}/profile"
    other = "student" if role == "admin" else "admin"
    for path in (f"/{role}", f"/{other}/profile", "/live-backend", "/unknown-link"):
        page.goto(BASE + path)
        page.wait_for_url(BASE + dashboard)
        expect(page.locator("aside")).to_contain_text("Demo " + role.title())
    page.locator(f'aside a[href="/{role}/profile"]').click()
    page.get_by_role("button", name="Logout", exact=True).click()
    page.wait_for_url(BASE + "/")
    assert not page.evaluate("sessionStorage.getItem('codepulse.api.token')")
    page.go_back()
    page.wait_for_url(BASE + "/")
    expect(page.locator("aside")).to_have_count(0)
    page.goto(BASE + dashboard)
    page.wait_for_url(BASE + "/")
    expect(page.get_by_role("dialog")).to_be_visible()
    assert not errors, errors
    page.close()
    print(role, "direct login, reload, bookmarks, role checks and sign-out passed")


def main():
    password = os.getenv("DEMO_PASSWORD") or getpass("Local demo password: ")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
        for role in PORTALS:
            check_portal(browser, role, password)
        browser.close()


if __name__ == "__main__":
    main()

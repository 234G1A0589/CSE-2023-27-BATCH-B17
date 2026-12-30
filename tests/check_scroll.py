"""Exercise native scrolling and in-page links with the frontend running on port 5173."""
import os
from playwright.sync_api import sync_playwright, expect

URL = "http://127.0.0.1:5173/"


def open_home(browser, mobile=False, reduced=False):
    page = browser.new_page(
        viewport={"width": 390, "height": 844} if mobile else {"width": 1366, "height": 820},
        is_mobile=mobile,
        has_touch=mobile,
        reduced_motion="reduce" if reduced else "no-preference",
    )
    page.route("https://**", lambda route: route.abort())
    page.set_default_timeout(8000)
    page.goto(URL)
    expect(page.locator(".hero-section")).to_be_visible()
    expect(page.locator(".page-loader")).to_be_hidden()
    expect(page.locator(".scroll-progress-button")).to_have_attribute("title", "0%")
    return page


def go_top(page):
    page.get_by_role("button", name="Scroll to top").click()
    page.wait_for_function("scrollY === 0")
    expect(page.locator(".scroll-progress-button")).to_have_attribute("title", "0%")


def check_desktop(browser):
    page = open_home(browser)
    expect(page.locator(".premium-feature-track")).to_have_css("animation-play-state", "paused")
    expect(page.locator(".footer-brand-track")).to_have_css("animation-play-state", "paused")
    page.mouse.move(55, 340)
    page.mouse.wheel(0, 360)
    page.wait_for_function("scrollY > 340")
    page.wait_for_function("parseInt(document.querySelector('.scroll-progress-button').title) > 0")
    page.mouse.wheel(0, -150)
    page.wait_for_function("scrollY < 250")
    go_top(page)
    page.locator('.desktop-navigation a[href="#features"]').click()
    page.wait_for_function("Math.abs(document.getElementById('features').getBoundingClientRect().top) < 2")
    expect(page.locator(".premium-feature-track")).to_have_css("animation-play-state", "running")
    expect(page.locator(".moving-track").first).to_have_css("animation-play-state", "paused")
    page.keyboard.press("End")
    expect(page.locator(".scroll-progress-button")).to_have_attribute("title", "100%")
    expect(page.locator(".footer-brand-track")).to_have_css("animation-play-state", "running")
    go_top(page)
    expect(page.locator(".footer-brand-track")).to_have_css("animation-play-state", "paused")
    page.get_by_role("button", name="START CODING").click()
    expect(page.locator(".scroll-progress-button")).to_be_hidden()
    page.mouse.move(25, 370)
    page.mouse.wheel(0, 340)
    page.wait_for_timeout(350)
    assert page.evaluate("scrollY") == 0
    page.keyboard.press("Escape")
    expect(page.locator(".scroll-progress-button")).to_be_visible()
    assert not page.page_errors(), page.page_errors()
    print("PASS Wheel reversal, progress, section link, keyboard, off-screen animation pause and login overlay")
    page.close()


def check_mobile(browser):
    page = open_home(browser, mobile=True)
    session = page.context.new_cdp_session(page)
    session.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": 180, "y": 700}]})
    for y in range(670, 210, -35):
        session.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": 180, "y": y}]})
    session.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    page.wait_for_function("scrollY > 200")
    page.wait_for_function("parseInt(document.querySelector('.scroll-progress-button').title) > 0")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.wait_for_timeout(600)
    go_top(page)
    page.get_by_role("button", name="Toggle navigation").click()
    page.locator('.mobile-navigation a[href="#demos"]').click()
    page.wait_for_function("Math.abs(document.getElementById('demos').getBoundingClientRect().top) < 2")
    expect(page.locator(".counting-number")).to_have_text("06")
    assert not page.page_errors(), page.page_errors()
    print("PASS Touch swipe, top button, mobile navigation and language counter")
    page.close()


def check_reduced(browser):
    page = open_home(browser, reduced=True)
    expect(page.locator("html")).to_have_css("scroll-behavior", "auto")
    expect(page.locator(".counting-number")).to_have_text("06")
    assert page.evaluate("document.getAnimations().length") == 0
    page.locator('.desktop-navigation a[href="#features"]').click()
    expect(page.locator("#features")).to_be_in_viewport()
    page.reload()
    expect(page.locator("#features")).to_be_in_viewport()
    go_top(page)
    assert not page.page_errors(), page.page_errors()
    print("PASS Reduced motion, instant section links and progress")
    page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=os.getenv("CHROME_PATH"), args=["--enable-smooth-scrolling"])
        check_desktop(chromium)
        check_mobile(chromium)
        check_reduced(chromium)
        chromium.close()

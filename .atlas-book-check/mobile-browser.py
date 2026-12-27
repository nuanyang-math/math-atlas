"""Touch and reflow regression for Math Atlas. Run with a local preview or ATLAS_PREVIEW."""
from os import environ
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright

BASE = environ.get("ATLAS_PREVIEW", "http://127.0.0.1:8744").rstrip("/") + "/"


def check_page(page):
    metrics = page.evaluate("""() => [
        innerWidth, document.documentElement.scrollWidth,
        document.querySelectorAll('[data-mml-node=merror]').length
    ]""")
    assert metrics[0] == metrics[1] and not metrics[2], (page.url, metrics)


def inside(page, locator):
    expect(locator).to_be_visible()
    box = locator.bounding_box()
    assert -1 <= box["x"] and box["x"] + box["width"] <= page.viewport_size["width"] + 1, box
    assert -1 <= box["y"] and box["y"] + box["height"] <= page.viewport_size["height"] + 1, box
    return box


def gesture(page, channel, start, end):
    """Issue both single-finger drags and two-finger pinches through Chrome's touch stack."""
    def emit(kind, coords):
        channel.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [
            {"id": i, "x": x, "y": y} for i, (x, y) in enumerate(coords)]})
    emit("touchStart", start)
    for t in range(1, 7):
        page.wait_for_timeout(42)
        emit("touchMove", [(x+(a-x)*t/6, y+(b-y)*t/6) for (x, y), (a, b) in zip(start, end)])
    page.wait_for_timeout(70)
    emit("touchEnd", [])
    # Chrome suppresses a synthesized tap immediately after a fling.
    page.wait_for_timeout(350)


def phone(page, channel, width):
    def go(path):
        page.goto(BASE + path)
        check_page(page)

    get = page.locator
    go("index.html")
    burger = get(".site-menu-toggle")
    y = inside(page, burger)["y"]
    burger.tap()
    assert abs(inside(page, burger)["y"] - y) < 2
    get(".site-header [data-cmd-trigger]").tap()
    get(".atlas-cmd-input").fill("勾股定理")
    expect(get(".atlas-cmd-item").first).to_contain_text("勾股")
    get(".atlas-cmd-close").tap()
    expect(get(".atlas-cmd-dialog")).to_be_hidden()
    board = get("#sandbox-canvas")
    board.evaluate("el => el.scrollIntoView({block:'center'})")
    b = inside(page, board)
    x, y = width/2, b["y"] + b["height"]/2
    angle = get("#sb-angle").input_value()
    gesture(page, channel, [(x, y)], [(x - 65, y)])
    expect(get("#sb-angle")).not_to_have_value(angle)
    for key in ["primary", "junior", "senior", "university"]:
        get("[data-hero-stage=" + key + "]").tap()
        expect(board).to_have_attribute("data-stage", key)
        check_page(page)
    go("courses.html?level=junior&book=j8a")
    picker = get(".catalog-index .site-compact-select")
    expect(picker).to_be_visible()
    with page.expect_navigation():
        picker.select_option(label="八年级下册")
    assert parse_qs(urlsplit(page.url).query)["book"] == ["j8b"]
    chapter = get(".chapter-list").filter(has_text="勾股定理").first
    chapter.locator(":scope > summary").tap()
    chapter.locator(".chapter-result-fold > summary").tap()
    expect(chapter.locator(".chapter-result-cards a").first).to_be_visible()
    check_page(page)
    go("topic.html?book=j8b&id=pythagorean-theorem")
    get("#tab-experiment").tap()
    tip = get('circle[data-handle="tip"]').first
    expect(tip).to_be_attached()
    get(".graph-stage").first.evaluate("el => el.scrollIntoView({block:'center'})")
    readout = get(".interactive-figure figcaption p").first
    height = get(".graph-object-groups input[type=number]").first
    before = height.input_value()
    b = inside(page, tip)
    x, y = b["x"]+b["width"]/2, b["y"]+b["height"]/2
    gesture(page, channel, [(x, y)], [(x, y-28)])
    assert float(height.input_value()) > float(before)
    expect(readout).to_contain_text("垂直")
    get("#tab-definition").tap()
    expect(get("#definition")).to_be_visible()
    check_page(page)
    go("explore.html")
    assert get("#thought-trails button").evaluate_all("""buttons => buttons.every((b,i) => {
      const a=b.getBoundingClientRect();
      return b.clientWidth >= b.scrollWidth - 1 && buttons.slice(0,i).every(p=>{
        const c=p.getBoundingClientRect();
        return a.left >= c.right || a.top >= c.bottom || a.right <= c.left || a.bottom <= c.top;
      });
    })""")
    last = get("#thought-trails button").last
    last.tap()
    expect(last).to_have_attribute("aria-pressed", "true")
    check_page(page)
    go("labs.html?lab=cube-nets#lab-stage")
    cube = get(".k9-split .study-figure svg")
    b = inside(page, cube)
    rotation = get(".k9-sliders input").last
    old = rotation.input_value()
    y = b["y"] + b["height"] / 2
    gesture(page, channel, [(x, y)], [(x+48, y+14)])
    expect(rotation).not_to_have_value(old)
    with page.expect_navigation():
        get(".lab-stage-section .site-compact-select").select_option(label="函数极限")
    expect(get(".limit-lab .study-figure svg").first).to_be_visible()
    assert page.url.endswith("lab=limit#lab-stage")
    handle = get('.limit-lab circle[data-handle="delta"]')
    b = inside(page, handle)
    x, y = b["x"]+b["width"]/2, b["y"]+b["height"]/2
    delta = get(".limit-parameters input").nth(1)
    previous = delta.input_value()
    # Intentionally land just below the small circle, within its touch radius.
    gesture(page, channel, [(x, y+16)], [(x+30, y+16)])
    expect(delta).not_to_have_value(previous)
    check_page(page)
    go("labs.html?lab=unit-circle-wave")
    open_board = get(".senior-board-open")
    inside(page, open_board)
    open_board.tap()
    plot = get("dialog[open] .senior-lab-canvas")
    b = inside(page, plot)
    assert b["height"] > width, b
    phase = get(".senior-lab input[type=range]").first
    old = phase.input_value()
    x, y = b["x"] + b["width"]*.5, b["y"]
    gesture(page, channel, [(x, y + b["height"]*.6)], [(x, y + b["height"]*.72)])
    expect(phase).not_to_have_value(old)
    changed = phase.input_value()
    get("dialog[open] button").tap()
    expect(plot).to_have_count(0)
    expect(phase).to_have_value(changed)
    inside(page, get(".senior-lab-canvas"))
    check_page(page)
    go("app.html#recent")
    expect(get("#shelf-list")).to_be_visible()


def sky(page, channel):
    get = page.locator
    page.goto(BASE+"universe.html")
    canvas = get("#universe-canvas")
    expect(canvas).to_have_attribute("data-renderer", "webgl2", timeout=25000)
    page.wait_for_function("Number(document.querySelector('#universe-canvas').dataset.visibleStars) > 0")
    b = inside(page, canvas)
    x, y = b["x"]+b["width"]/2, b["y"]+b["height"]/2
    angle = canvas.get_attribute("data-angle")
    gesture(page, channel, [(x,y)], [(x+50,y+9)])
    expect(canvas).not_to_have_attribute("data-angle", angle)
    zoom = int(canvas.get_attribute("data-zoom"))
    gesture(page, channel, [(x-32,y),(x+32,y)], [(x-76,y),(x+76,y)])
    page.wait_for_function("z=>Number(document.querySelector('#universe-canvas').dataset.zoom)>z",arg=zoom)
    get("#universe-fit").tap()
    get("#universe-tree-toggle").tap()
    inside(page, get("#universe-left-drawer"))
    get("#universe-left-close").tap()
    get("#universe-query").fill("勾股定理")
    get("#universe-suggest button").filter(has_text="勾股定理").first.tap()
    expect(get("#universe-detail-title")).to_contain_text("勾股定理", timeout=20000)
    for w,h in [tuple(page.viewport_size.values()),(844,390),(390,844)]:
        page.set_viewport_size({"width":w,"height":h})
        check_page(page)
        box = inside(page, canvas)
        panel = inside(page, get("#universe-inspector"))
        assert box["y"]+box["height"] <= panel["y"]+1 or box["x"]+box["width"] <= panel["x"]+1
        inside(page, get("#universe-drawer-close"))
    get("#universe-drawer-close").tap()
    get("#universe-tour-menu-btn").tap()
    inside(page,get("#universe-tour-menu"))
    check_page(page)


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
        for width,height in [(320,640),(390,844),(430,932)]:
            page = browser.new_page(viewport={"width":width,"height":height}, device_scale_factor=2,
                                    is_mobile=True,has_touch=True,reduced_motion="reduce",locale="zh-CN")
            page.set_default_timeout(12000)
            errors=[]
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type=="error" else None)
            page.on("response", lambda r: errors.append(r.url) if r.status>=400 and r.url.startswith(BASE) else None)
            channel = page.context.new_cdp_session(page)
            try:
                phone(page,channel,width)
                sky(page,channel)
                assert not errors,errors
                print(width, "mobile navigation, figure drag, search, pinch and rotation passed",flush=True)
            except Exception:
                print(page.url,errors)
                raise
            page.close()
        browser.close()

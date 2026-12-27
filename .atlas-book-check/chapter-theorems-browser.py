"""Exercise chapter results in the real catalog, reader and rebuilt 3D atlas."""
from urllib.parse import parse_qs, urlsplit
from os import environ

from playwright.sync_api import expect, sync_playwright

BASE = environ.get("ATLAS_PREVIEW","http://127.0.0.1:8744").rstrip("/") + "/"
SAMPLES = (
    ("primary", "p6a", "体育中的数学", "round-robin-pair-count"),
    ("junior", "j8b", "第二十一章 · 四边形", "square-diagonal-criterion"),
    ("senior", "hx2", "第五章 · 一元函数的导数及其应用", "lagrange-mean-value"),
    ("university", "abstract", "环论 II", "hilbert-basis-theorem"),
)


def routes(links):
    return links.evaluate_all("(anchors) => anchors.map(a => a.getAttribute('href'))")


def check_layout(page):
    page.wait_for_function("document.fonts.status === 'loaded'")
    dims = page.evaluate("() => [document.documentElement.scrollWidth, innerWidth]")
    assert dims[0] <= dims[1], (page.url, dims)
    emojis = page.evaluate(r"""() => (document.body.innerText
        .match(/[\p{Emoji_Presentation}\uFE0F]|\p{Extended_Pictographic}\u200D/gu)||[])""")
    assert not emojis, (page.url, emojis)
    assert page.locator('[data-mml-node="merror"]').count() == 0, page.url


def check_reader(page, title, expected, selected):
    panel = page.get_by_role("navigation", name=title, exact=True)
    expect(panel).to_be_visible()
    expect(page.locator("#definition")).to_be_visible()
    page.wait_for_function("document.documentElement.dataset.mathReady==='true'")
    statement = page.evaluate("""async () => {
        const q=new URLSearchParams(location.search), book=await AtlasBooks.load(q.get('book'));
        return book.chapters.flatMap(c=>c.entries).find(e=>e.id===q.get('id')).statement;
    }""")
    if "\\(" in statement:
        expect(page.locator("#definition .formal-statement mjx-container").first).to_be_visible()
    else:
        expect(page.locator("#definition .formal-statement")).to_have_text(statement)
    assert routes(panel.locator("a")) == expected
    current = panel.locator('[aria-current="page"]')
    expect(current).to_be_visible()
    assert parse_qs(urlsplit(current.get_attribute("href")).query)["id"] == [selected]
    assert page.locator(".reader-stage").evaluate("""el => {
        const s = getComputedStyle(el);
        return !['scroll','auto'].includes(s.overflowY) && s.maxHeight === 'none';
    }""")
    check_layout(page)
    return panel


def check_course(page, stage, book, chapter, selected):
    page.goto(BASE + f"courses.html?level={stage}&book={book}")
    summary = page.locator(".chapter-list > summary").filter(has_text=chapter)
    summary.click()
    chapter_el = summary.locator("..")
    fold = chapter_el.locator(".chapter-result-fold")
    title = "本章核心规律" if stage == "primary" else "本章核心定理"
    expect(fold.locator("summary")).to_contain_text(title)
    assert not fold.evaluate("el => el.open")
    fold.locator("summary").focus()
    fold.locator("summary").press("Enter")
    cards = fold.locator(".chapter-result-cards")
    expect(cards).to_be_visible()
    page.wait_for_function("document.documentElement.dataset.mathReady==='true'")
    expect(cards.locator("mjx-container").first).to_be_visible()
    links = cards.locator(".chapter-result-link")
    expected = routes(links)
    expect(fold.locator("summary")).to_have_text(f"{title}（{len(expected)} 条）")
    assert expected and len(set(expected)) == len(expected)
    assert cards.locator("li > p.chapter-result-hint").count() == len(expected)
    assert all(t.strip() for t in cards.locator("li > p:first-of-type").all_text_contents())
    check_layout(page)
    save = chapter_el.get_by_role("button", name="收藏本章规律卡" if stage=="primary" else "收藏本章定理卡", exact=True)
    save.click()
    stored = chapter_el.locator(".chapter-result-save")
    expect(stored).to_have_attribute("aria-pressed", "true")
    expect(page.get_by_role("dialog")).to_have_count(0)
    stored.click()
    expect(stored).to_have_attribute("aria-pressed", "false")

    if stage == "junior":
        page.locator("#chapter").select_option(label=chapter)
        page.locator("#kind").select_option("定义")
        fold.locator("summary").click()
        expect(cards).to_be_visible()
        assert routes(cards.locator("a")) == expected
        definition = chapter_el.locator(":scope > ul a").first
        definition.click()
        sidebar = page.get_by_role("navigation", name=title, exact=True)
        expect(sidebar).to_be_visible()
        assert routes(sidebar.locator("a")) == expected
        assert sidebar.locator('[aria-current="page"]').count() == 0
        page.go_back()
        expect(fold.locator("summary")).to_be_visible()
        if not fold.evaluate("el => el.open"):
            fold.locator("summary").click()
        expect(cards).to_be_visible()

    cards.locator(f'a[href*="id={selected}#"]').click()
    panel = check_reader(page, title, expected, selected)
    more = panel.locator(".reader-result-more")
    if more.count():
        count = panel.locator("a:visible").count()
        more.click()
        expect(panel.locator("a:visible")).to_have_count(len(expected))
        more.click()
        expect(panel.locator("a:visible")).to_have_count(count)
    other = panel.locator("a:visible:not([aria-current])").first
    if other.count():
        href = other.get_attribute("href")
        other.click()
        expect(page).to_have_url(BASE + href)
        expect(page.locator('.reader-chapter-results a[aria-current="page"]')).to_have_attribute("href", href)
        check_layout(page)
    return len(expected)


def check_sky(page, mobile):
    page.goto(BASE + "universe.html")
    canvas = page.locator("#universe-canvas")
    expect(canvas).to_have_attribute("data-renderer", "webgl2", timeout=30000)
    page.wait_for_function("Number(document.getElementById('universe-surface').dataset.stars)>2500")
    assert page.locator("#universe-webgl").evaluate("""el => {
        const gl=el.getContext('webgl2');
        return gl && !gl.isContextLost() && gl.drawingBufferWidth>0
          && gl.getParameter(gl.DEPTH_BITS)>0 && gl.getError()===gl.NO_ERROR;
    }""")
    surface = page.locator("#universe-surface")
    rendered = surface.screenshot(animations="disabled")
    plain = surface.screenshot(animations="disabled", style="#universe-webgl {visibility:hidden!important}")
    assert rendered != plain, "WebGL layer missing from composited page"
    check_layout(page)
    count = surface.get_attribute("data-stars")
    if not mobile:
        page.goto(BASE + "universe.html?node=abstract%2Fhilbert-basis-theorem&view=local")
        expect(page.locator("#universe-detail-title")).to_contain_text("希尔伯特基定理", timeout=30000)
        check_layout(page)
    return count


def main():
    errors, console, http = [], [], []
    with sync_playwright() as runner:
        chrome = runner.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
        for width in (1440, 390):
            page = chrome.new_page(viewport={"width": width, "height": 900 if width > 500 else 844},
                                   reduced_motion="reduce", has_touch=width == 390)
            page.set_default_timeout(15000)
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("console", lambda msg: console.append(msg.text) if msg.type == "error" else None)
            page.on("response", lambda res: http.append((res.status, res.url))
                    if res.url.startswith(BASE) and res.status >= 400 else None)
            for sample in SAMPLES:
                count = check_course(page, *sample)
                print(width, sample[1], count, "catalog + reader OK", flush=True)
            print(width, "WebGL2 panorama", check_sky(page, width == 390), "visible stars", flush=True)
            page.close()
        chrome.close()
    assert not (errors or console or http), (errors, console, http)
    print("pageerrors=0 console_errors=0 local_http_errors=0 emoji=0 horizontal_overflow=0")


if __name__ == "__main__":
    main()

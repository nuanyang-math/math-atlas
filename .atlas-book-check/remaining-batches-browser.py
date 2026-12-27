"""Local browser acceptance for edition paths, live formulas, drills and study tools."""
from os import environ
from pathlib import Path
from tempfile import gettempdir
from urllib.parse import urlencode
from playwright.sync_api import sync_playwright, expect

BASE = environ.get("ATLAS_PREVIEW", "http://127.0.0.1:8744").rstrip("/")


def open_topic(page, route, section):
    book, id_ = route.split("/")
    page.goto(BASE + "/topic.html?" + urlencode({"book": book, "id": id_}) + "#" + section)
    expect(page.locator("#" + section)).to_be_visible(timeout=15000)


def formulas(page):
    open_topic(page, "h1/change-of-base", "experiment")
    activity = page.locator(".formula-activity").first
    expect(activity).to_be_visible()
    panel = activity.locator(".formula-parameter-grid input")
    panel.nth(0).fill("4")
    panel.nth(1).fill("16")
    panel.nth(2).fill("2")
    activity.get_by_role("button", name="代入", exact=True).click()
    activity.get_by_role("button", name="展开下一步", exact=True).click()
    expect(activity.locator(".formula-steps li").last).to_be_visible()
    expect(activity.locator("mjx-container").first).to_be_visible()
    assert not activity.locator('[data-mml-node="merror"]').count()


def drills(page):
    for route, answers in [
        ("p6a/circle-area", ["49", "36", "18"]),
        ("j8b/parallelogram-diagonals", ["3", "12", "1"]),
        ("hx3/bayes-formula", ["1", "3/4", "1/40"]),
    ]:
        open_topic(page, route, "transfer")
        pack = page.locator(".drill-pack")
        expect(pack).to_be_visible()
        input_ = pack.get_by_role("textbox", name="你的答案")
        button = pack.get_by_role("button", name="核对", exact=True)
        input_.fill("987")
        button.click()
        remedy = pack.locator("p a").first
        expect(remedy).to_be_visible()
        link = remedy.get_attribute("href")
        assert link.startswith("topic.html?book=") and link.endswith("#definition")
        with page.expect_navigation():
            remedy.click()
        expect(page.locator("#definition")).to_be_visible()
        open_topic(page, route, "transfer")
        for tier, answer in zip(("基础", "变式", "真题"), answers):
            pack.get_by_role("button", name=tier, exact=True).click()
            input_.fill(answer)
            button.click()
            expect(pack.locator(".drill-result")).to_have_text("答对了")
        expect(pack.locator(".drill-complete")).to_be_visible()
        assert pack.locator(".drill-reference a").get_attribute("href").startswith("https://")
        pack.get_by_text("再练一道综合题", exact=True).click()
        pack.get_by_text("查看解法", exact=True).click()
        expect(pack.get_by_text("参考答案为", exact=False)).to_be_visible()
        input_.fill("987")
        expect(pack.locator(".drill-complete")).to_be_hidden()
        expect(pack.locator(".drill-result")).to_be_empty()
        input_.fill(answers[-1])
        button.click()
        expect(pack.locator(".drill-complete")).to_be_visible()
        fits(page)


def editions(page):
    page.goto(BASE + "/courses.html?level=primary")
    edition = page.locator("#edition-select")
    expect(edition).to_have_value("pep")
    with page.expect_navigation():
        edition.select_option("bnu")
    expect(edition).to_have_value("bnu")
    chapter=page.locator(".chapter-list").filter(has_text="生活中的数").first
    chapter.locator(":scope > summary").click()
    goal=chapter.locator(".chapter-result-fold summary")
    expect(goal).to_contain_text("核心规律")
    goal.click()
    detail=chapter.locator(".chapter-result-cards a").first
    with page.expect_navigation():
        detail.click()
    assert "edition=bnu" in page.url
    expect(page.locator(".lesson-crumb a").last).to_have_text("生活中的数")
    # The first lesson of the next mapped chapter differs from the canonical next lesson.
    page.goto(BASE + "/topic.html?book=p1a&id=numbers-six-to-ten&edition=bnu&volume=p1a&chapter=1&catalogLevel=primary#transfer")
    next_lesson=page.locator(".step-pager a").last
    expect(next_lesson).to_contain_text("数的分与合")
    with page.expect_navigation():
        next_lesson.click()
    assert "edition=bnu" in page.url and "chapter=2" in page.url
    expect(page.locator(".lesson-crumb a").last).to_have_text("5以内数加与减")
    expect(page.locator(".step-pager a").first).to_contain_text("认识6到10")
    page.goto(BASE + "/courses.html?level=primary&edition=sj&book=p6b&chapter=1")
    expect(page.locator(".chapter-list[open] a[href*='id=pie-chart']").first).to_be_attached()
    page.goto(BASE + "/courses.html?level=primary&edition=sj&book=p5b")
    expect(edition).to_have_value("sj")
    expect(page.locator(".chapter-list summary").filter(has_text="简易方程").first).to_be_visible()
    page.goto(BASE + "/courses.html?book=linear&edition=axler")
    expect(edition).to_have_value("axler")
    expect(page.locator(".chapter-list summary").get_by_text("特征值与特征向量", exact=True)).to_be_visible()


def fits(page):
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), page.url
    assert not page.locator('[data-mml-node="merror"]').count(), page.url
    assert not page.evaluate(r"/[\p{Emoji_Presentation}\uFE0F]|\p{Extended_Pictographic}\u200D/gu.test(document.body.innerText)"), page.url


def download(page, button, format_, basename):
    menu = button.locator(".notes-export")
    menu.locator("summary").click()
    with page.expect_download() as event:
        menu.get_by_role("button", name={"md": "导出 Markdown (.md)", "tex": "导出 LaTeX (.tex)"}[format_]).click()
    result = event.value
    assert result.suggested_filename.endswith("." + format_)
    saved = Path(gettempdir()) / f"math-atlas-{basename}.{format_}"
    result.save_as(saved)
    return saved.read_text(encoding="utf-8")


def learning_tools(page):
    page.goto(BASE + "/explore.html#counterexamples")
    index = page.locator("#counterexamples")
    index.locator("select").select_option("university")
    index.locator("input").fill("控制收敛定理")
    result = index.locator(".counterexample-list").get_by_role("link", name="控制收敛定理", exact=True)
    expect(result).to_be_visible()
    fits(page)
    with page.expect_navigation():
        result.click()
    expect(page.locator("#boundary")).to_be_visible()
    expect(page.get_by_role("navigation", name="知识脉络").get_by_role("link", name="Fatou 引理", exact=True)).to_be_visible()

    open_topic(page, "functional/banach-fixed", "reason")
    card = page.locator(".proof-skeleton")
    expect(card).to_be_visible()
    for n in (1, 2, 3):
        card.get_by_text(f"提示 {n}", exact=True).click()
    card.get_by_text("查看分步证明", exact=True).click()
    expect(card.locator("ol li")).to_have_count(3)
    expect(card.locator("ol mjx-container").first).to_be_visible()
    assert not card.locator('[data-mml-node="merror"]').count()
    md = download(page, page.locator(".topic-site-actions"), "md", "sample")
    tex = download(page, page.locator(".topic-site-actions"), "tex", "sample")
    assert "\n## 证明\n" in md and "$x_" in md
    assert md.count("巴拿赫压缩映射原理")==1 and tex.count("巴拿赫压缩映射原理")==1
    assert r"\documentclass[UTF8]{ctexart}" in tex and r"d(x_" in tex
    fits(page)

    open_topic(page, "functional/compact-full-spectrum", "reason")
    spectral = page.locator(".proof-skeleton")
    spectral.get_by_text("查看分步证明",exact=True).click()
    expect(spectral.locator("ol li")).to_have_count(7)
    expect(spectral.locator("ol li").last.locator("mjx-container").first).to_be_visible()
    edges=page.get_by_role("navigation",name="知识脉络")
    expect(edges.get_by_role("link",name="里斯引理",exact=True)).to_be_visible()
    expect(edges.get_by_text("本课证明用到",exact=True).first).to_be_visible()
    fits(page)

    page.goto(BASE + "/covering.html#definition")
    reverse = page.get_by_role("link", name="回到数学分析教材课页")
    expect(reverse).to_have_attribute("href", "topic.html?book=analysis2&id=t11-1-9#definition")
    with page.expect_navigation():
        reverse.click()
    expect(page.get_by_role("navigation", name="知识脉络").get_by_role("link", name="打开精讲实验 · 有限覆盖定理", exact=True)).to_have_attribute("href", "covering.html")


def new_course_pages(page):
    for book, chapter, lesson in [
        ("real-analysis", 4, "控制收敛定理"),
        ("topology", 3, "Tychonoff 乘积紧致定理"),
        ("diff-geom", 4, "Gauss 绝妙定理"),
        ("pde", 2, "d’Alembert 公式"),
        ("stochastic", 5, "Itô 等距"),
    ]:
        query = urlencode({"book": book, "chapter": chapter})
        page.goto(BASE + "/courses.html?" + query)
        group = page.locator(".chapter-list[open]").first
        fold = group.locator(".chapter-result-fold")
        fold.locator("summary").click()
        card = fold.locator(".chapter-result-cards a").filter(has_text=lesson).first
        expect(card).to_be_visible()
        assert not fold.locator('[data-mml-node="merror"]').count()
        if book == "real-analysis":
            tex = download(page, group.locator(".chapter-result-box"), "tex", "chapter")
            assert "控制收敛定理" in tex and "Fatou 引理" in tex
        fits(page)
        with page.expect_navigation():
            card.click()
        expect(page.get_by_role("heading", level=1)).to_have_text(lesson)
        expect(page.get_by_role("navigation", name="本章核心定理")).to_be_attached()
        fits(page)


def universe(page):
    page.goto(BASE + "/universe.html?" + urlencode({"node":"rt:紧致性", "view":"local"}))
    expect(page.locator("#universe-detail-title")).to_have_text("紧致性", timeout=15000)
    expect(page.locator("#universe-canvas")).to_have_attribute("data-renderer", "webgl2")
    assert page.locator("#universe-webgl").evaluate("el => el.getContext('webgl2').getError() === 0")
    dossier = page.locator(".universe-research-dossier")
    expect(dossier).to_contain_text("核心对象与工具")
    dossier.get_by_text("阅读与验证问题", exact=True).click()
    expect(dossier.get_by_text("为什么由二值离散空间组成", exact=False)).to_be_visible()
    expect(dossier.get_by_role("link", name="Point-Set Topology", exact=True)).to_have_attribute("href", "https://pi.math.cornell.edu/~hatcher/Top/TopNotes.pdf")
    fits(page)
    page.goto(BASE + "/universe.html?" + urlencode({"node":"rt:公理化集合论", "view":"local"}))
    expect(page.locator("#universe-detail-title")).to_have_text("公理化集合论", timeout=15000)
    expect(dossier).to_contain_text("替换公理")
    expect(dossier).to_contain_text("分支共读 · 集合论")
    dossier.get_by_text("阅读与验证问题", exact=True).click()
    expect(dossier.get_by_text("从集合取子集和收集函数值", exact=False)).to_be_visible()
    fits(page)


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel="chrome", args=["--enable-unsafe-swiftshader"])
        for width in (1440,390):
            page=browser.new_page(viewport={"width":width,"height":920},has_touch=width<500,is_mobile=width<500)
            errors=[]
            page.on("pageerror",lambda error:errors.append(str(error)))
            page.on("console",lambda message:errors.append(message.text) if message.type=="error" else None)
            page.on("response",lambda response:errors.append(response.url) if response.status>=400 and response.url.startswith(BASE) else None)
            for test in (editions,formulas,drills,learning_tools,new_course_pages,universe):
                try:
                    test(page)
                    fits(page)
                except Exception:
                    print(page.url,errors,flush=True)
                    raise
                print(f"{width}px {test.__name__}: passed", flush=True)
            assert not errors,errors
            print(f"{width}px: zero page/console errors, zero local HTTP errors.",flush=True)
            page.close()
        browser.close()

"""End-to-end smoke tests for the standalone sharing edition."""
from os import environ
from playwright.sync_api import expect, sync_playwright

BASE = environ.get("ATLAS_PREVIEW","http://127.0.0.1:8744").rstrip("/") + "/"

def run(page, width):
    def visit(href):
        page.goto(BASE + href)
        expect(page.locator("body")).not_to_contain_text("免费注册")
        expect(page.locator("[data-auth-trigger]")).to_have_count(0)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),page.url

    def saved(selector):
        element=page.locator(selector).first
        expect(element).to_have_attribute("aria-pressed","false",timeout=20000)
        element.click()
        expect(element).to_have_attribute("aria-pressed","true")

    visit("index.html")
    if width<500:
        page.locator(".site-menu-toggle").click()
    page.get_by_role("link",name="我的书架").click()
    expect(page.locator("#shelf-list")).to_contain_text("在课页点")
    visit("courses.html?level=junior&book=j8b")
    page.locator(".chapter-list > summary").filter(has_text="四边形").first.click()
    saved(".chapter-result-save")
    visit("topic.html?book=j8b&id=parallelogram#boundary")
    expect(page.locator("#boundary")).to_be_visible()
    saved("#save-lesson")
    saved("#save-boundary")
    page.reload()
    expect(page.locator("#save-lesson")).to_have_attribute("aria-pressed","true")
    visit("app.html#saved")
    expect(page.locator("#shelf-list article")).to_have_count(2)
    page.locator("#shelf-list summary").click()
    assert page.locator("#shelf-list ol a").count()>1
    page.locator("#shelf-list ol a").first.click()
    expect(page.locator("#definition")).to_be_visible()
    visit("app.html#boundary")
    page.locator("#shelf-list article a").first.click()
    expect(page.locator("#boundary")).to_be_visible()
    page.locator("#see-star").click()
    expect(page.locator("#universe-detail-title")).to_contain_text("平行四边形",timeout=25000)
    saved("#universe-detail button[data-shelf-item]")
    visit("explore.html#network")
    page.locator("#thought-trails button").nth(2).click()
    saved("#save-trail")
    visit("app.html#paths")
    items=page.locator("#shelf-list article a")
    expect(items).to_have_count(2)
    items.first.click()
    expect(page.locator("#save-trail")).to_have_attribute("aria-pressed","true")
    visit("labs.html?lab=limit#lab-stage")
    page.get_by_role("button",name="保存当前实验状态").click()
    expect(page.get_by_role("button",name="载入已存状态")).to_be_visible()
    visit("app.html#labs")
    page.locator("#shelf-list article a").first.click()
    expect(page.get_by_text("已载入你保存的实验状态。")).to_be_visible()
    visit("app.html#saved")
    page.locator("#shelf-list article button").first.click()
    page.reload()
    expect(page.locator("#shelf-list article")).to_have_count(1)
    if width>500:
        visit("universe.html")
        page.locator("#universe-path-toggle").click()
        page.locator("#universe-path-presets button").first.click()
        saved("#universe-path-results [data-shelf-item]")
        visit("app.html#paths")
        page.locator('#shelf-list a[href*="route="]').first.click()
        expect(page.locator('#universe-path-results [aria-pressed="true"]')).to_have_count(1,timeout=20000)
        visit("universe.html?node=analysis1%2Fanalysis1-3-1&view=local")
        page.get_by_role("button",name="查看未来进化链").first.click(timeout=20000)
        saved("#universe-evolution-box [data-shelf-item]")
        visit("app.html#paths")
        page.locator('#shelf-list a[href*="evolution="]').first.click()
        expect(page.locator("#universe-evolution-box [aria-pressed=true]")).to_be_visible(timeout=25000)
    visit("app.html#recent")
    assert page.locator("#shelf-list article").count()>=2
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    print(width,"local shelf, chapter, lesson, counterexample, paths, lab and recent visits verified")

if __name__=="__main__":
    with sync_playwright() as p:
        browser=p.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader"])
        for width in [1440,390]:
            errors=[]
            page=browser.new_page(viewport={"width":width,"height":870},reduced_motion="reduce",has_touch=width<500)
            page.set_default_timeout(12000)
            page.on("pageerror",lambda e:errors.append(str(e)))
            page.on("console",lambda m:errors.append(m.text) if m.type=="error" else None)
            page.on("response",lambda r:errors.append(r.url) if r.status>=400 and r.url.startswith(BASE) else None)
            page.on("request",lambda r:errors.append(r.url) if "/api/" in r.url else None)
            try:
                run(page,width)
            except Exception:
                print(page.url,errors)
                raise
            assert not errors,errors
            page.close()
        browser.close()

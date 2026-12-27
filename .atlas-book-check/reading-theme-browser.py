"""Check reading theme, navigation, MathJax and graph surfaces on Chrome."""
from os import environ
from pathlib import Path
from tempfile import gettempdir
from playwright.sync_api import sync_playwright, expect

BASE = environ.get("ATLAS_PREVIEW", "http://127.0.0.1:8744").rstrip("/")
# A regression check of rendered text over flat surfaces. This does not audit
# image backgrounds, individual canvas glyphs, focus state or screen readers.
TEXT_CONTRAST = r"""() => {
  const rgba = s => (s.match(/[\d.]+/g) || []).map(Number);
  const over = (front,back,a=front[3]??1) => [0,1,2].map(i=>front[i]*a+back[i]*(1-a));
  const lum = c => c.slice(0,3).reduce((l,ch,i)=>{
    const s=ch/255;
    return l+[.2126,.7152,.0722][i]*(s<=.04045?s/12.92:((s+.055)/1.055)**2.4);
  },0);
  const surfaces = new Map();
  function background(el) {
    if(!el)return [255,255,255];
    if(surfaces.has(el))return surfaces.get(el);
    const result=over(rgba(getComputedStyle(el).backgroundColor),background(el.parentElement));
    surfaces.set(el,result);
    return result;
  }
  let count=0;
  const low=new Map();
  for(const el of document.querySelectorAll('body *')) {
    if(el.closest('script,style,svg,math,option,[hidden],:disabled,[aria-hidden="true"]'))continue;
    if(!el.matches('input,select,mjx-container')&&![...el.childNodes].some(n=>n.nodeType===3 && n.nodeValue.trim())) continue;
    if(!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})||el.clientWidth===1)continue;
    const style=getComputedStyle(el),bg=background(el),fg=over(rgba(style.color),bg);
    const a=lum(bg),b=lum(fg),ratio=(.05+Math.max(a,b))/(.05+Math.min(a,b));
    const size=parseFloat(style.fontSize),large=size>=24||(size>=18.66&&parseInt(style.fontWeight)>=700);
    count++;
    if(ratio<(large?3:4.5)-.001) {
      const id=el.localName+'.'+el.className;
      low.set(id,[id,el.textContent.trim().slice(0,14),style.color,bg.map(Math.round),ratio.toFixed(2)]);
    }
  }
  return [count, [...low.values()]];
}"""


def toggle(page):
    menu = page.locator(".site-menu-toggle")
    if menu.is_visible() and menu.get_attribute("aria-expanded") != "true":
        menu.click()
    page.locator(".site-reading-theme").click()
    if menu.is_visible() and menu.get_attribute("aria-expanded") == "true":
        menu.click()


def visit(page, url):
    page.goto(BASE + "/" + url)
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    if url.startswith("courses"):
        chapter=page.locator(".chapter-list").first
        chapter.locator(":scope > summary").click()
        chapter.locator(".chapter-result-fold summary").click()
        expect(chapter.locator("mjx-container").first).to_be_visible()
    elif url.endswith("reason"):
        card=page.locator(".proof-skeleton")
        card.get_by_text("查看分步证明", exact=True).click()
        expect(card.locator("ol mjx-container").first).to_be_visible()
    elif url.endswith("experiment"):
        svg = page.locator(".graph-stage > svg").first
        expect(svg).to_be_visible()
        expect(svg.locator(".tex-glyphs").first).to_have_css("color","rgb(26, 66, 154)")
        expect(svg).to_have_css("background-color","rgb(241, 247, 240)")
    elif url.endswith("transfer"):
        pack=page.locator(".drill-pack")
        pack.get_by_role("button",name="真题",exact=True).click()
        pack.get_by_role("textbox",name="你的答案").fill("1/40")
        pack.get_by_role("button",name="核对",exact=True).click()
        expect(pack.locator(".drill-result")).to_have_text("答对了")
        pack.get_by_text("采分步骤与解析", exact=True).click()
        expect(pack.locator("ol mjx-container").first).to_be_visible()
    elif url.startswith("labs"):
        expect(page.locator("canvas.senior-lab-canvas").first).to_be_visible()
    elif url.startswith("explore"):
        expect(page.locator(".counterexample-list a").first).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth"),url
    assert not page.locator('[data-mml-node="merror"]').count(),url
    if environ.get("ATLAS_SNAP"):
        page.screenshot(path=str(Path(gettempdir()) / f"atlas-dark-{page.viewport_size['width']}-{url.split('.')[0]}-{url.split('#')[-1].split('.')[0]}.png"))
    return page.evaluate(TEXT_CONTRAST)


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome",args=["--enable-unsafe-swiftshader"])
        issues=[]
        for width in (1440,390,861,960):
            page=browser.new_page(viewport={"width":width,"height":940},is_mobile=width<500,has_touch=width<500)
            errors=[]
            page.on("pageerror",lambda e: errors.append(str(e)))
            page.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
            page.on("response",lambda r:errors.append(r.url) if r.status>=400 and r.url.startswith(BASE) else None)
            page.goto(BASE+"/courses.html?book=real-analysis")
            button=page.locator(".site-reading-theme")
            expect(button).to_have_attribute("aria-pressed","false")
            toggle(page)
            expect(button).to_have_attribute("aria-pressed","true")
            tested=0
            paths=["courses.html?book=real-analysis","app.html","topic.html?book=functional&id=banach-fixed#reason",
                   "topic.html?book=j8b&id=parallelogram#experiment","topic.html?book=hx3&id=bayes-formula#transfer",
                   "explore.html#counterexamples","labs.html?lab=abs-distance#lab-stage","index.html"]
            for url in paths if width in (1440,390) else paths[:1]:
                count,low=visit(page,url)
                tested+=count
                if low:
                    print(width,url,low,flush=True)
                    issues.append(url)
            toggle(page)
            expect(button).to_have_attribute("aria-pressed","false")
            assert not page.locator("html[data-theme=dark]").count()
            page.reload()
            expect(button).to_have_attribute("aria-pressed","false")
            assert not errors,errors
            print(f"{width}px: theme switch, reading preference, overflow and runtime passed. Checked {tested} text elements.",flush=True)
            page.close()
        browser.close()
        assert not issues,issues

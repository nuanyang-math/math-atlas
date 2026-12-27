(() => {
  "use strict";
  if (window.AtlasCommandPalette) return;

  const STAGE_NAMES = { primary: "小学", junior: "初中", senior: "高中", university: "本科" };
  const norm = s => String(s || "").normalize("NFKC").toLowerCase().replace(/\s+/g, "");

  let root = null;
  let inputEl = null;
  let listEl = null;
  let metaEl = null;
  let opened = false;
  let lastFocused = null;
  let activeIndex = 0;
  let visibleItems = [];
  let indexData = null;
  let indexPromise = null;

  function injectStyles() {
    if (document.querySelector("style[data-atlas-cmd]")) return;
    const style = document.createElement("style");
    style.dataset.atlasCmd = "1";
    style.textContent = `
      .atlas-cmd-backdrop {
        position: fixed; inset: 0; z-index: 9990;
        display: flex; align-items: flex-start; justify-content: center;
        padding: clamp(56px, 11vh, 116px) 16px 24px;
        background: rgba(16, 30, 58, 0.34);
        backdrop-filter: blur(4px);
      }
      .atlas-cmd-backdrop[hidden] { display: none; }
      .atlas-cmd-dialog {
        width: min(640px, 100%);
        max-height: min(560px, calc(100dvh - 110px));
        display: flex; flex-direction: column;
        border: 1px solid rgba(26, 66, 154, 0.16);
        border-radius: 12px;
        background: var(--surface-card, #FAFDF9);
        color: var(--ink-deep, #101E3A);
        box-shadow: 0 20px 56px rgba(16, 30, 58, 0.18);
        overflow: hidden;
        font-family: var(--sans, system-ui, -apple-system, sans-serif);
      }
      .atlas-cmd-head {
        display: flex; align-items: center; gap: 10px;
        padding: 12px 16px;
        border-bottom: 1px solid rgba(26, 66, 154, 0.10);
      }
      .atlas-cmd-input {
        flex: 1 1 auto; min-width: 0; border: 0; outline: 0;
        background: transparent;
        color: var(--ink-deep, #101E3A);
        font: 500 15px/1.4 var(--sans, system-ui, sans-serif);
      }
      .atlas-cmd-input::placeholder { color: var(--ink-soft, #5B6B88); }
      .atlas-cmd-kbd {
        flex: 0 0 auto; padding: 2px 7px;
        border: 1px solid rgba(26, 66, 154, 0.16);
        border-radius: 6px;
        background: var(--bg-cotton, #F1F7F0);
        color: var(--ink-soft, #5B6B88);
        font: 500 11.5px/1.4 ui-monospace, SFMono-Regular, monospace;
      }
      .atlas-cmd-list {
        flex: 1 1 auto; overflow-y: auto; padding: 8px;
        scrollbar-width: thin;
      }
      .atlas-cmd-group {
        padding: 8px 10px 4px;
        font-size: 11.5px; font-weight: 600; letter-spacing: 0.02em;
        color: var(--ink-soft, #5B6B88);
      }
      .atlas-cmd-item {
        display: flex; align-items: baseline; justify-content: space-between; gap: 12px;
        width: 100%; padding: 8px 10px;
        border: 0; border-radius: 8px;
        background: transparent;
        color: var(--ink-deep, #101E3A);
        text-align: left; text-decoration: none; cursor: pointer;
        font: 500 14px/1.4 var(--sans, system-ui, sans-serif);
      }
      .atlas-cmd-item:hover, .atlas-cmd-item[aria-selected="true"] {
        background: var(--bg-cotton, #F1F7F0);
        color: var(--brand-blue, #1A429A);
      }
      .atlas-cmd-item strong { font-weight: 600; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .atlas-cmd-item small {
        flex: 0 0 auto; font-size: 12px; color: var(--ink-soft, #5B6B88);
        max-width: 48%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .atlas-cmd-empty {
        padding: 28px 16px; text-align: center;
        color: var(--ink-soft, #5B6B88); font-size: 13.5px;
      }
      .atlas-cmd-foot {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 8px 16px;
        border-top: 1px solid rgba(26, 66, 154, 0.08);
        background: var(--bg-cotton, #F1F7F0);
        color: var(--ink-soft, #5B6B88);
        font-size: 12px;
      }
      .atlas-cmd-close { display: none; }
      @media (max-width: 860px), (pointer: coarse) {
        .atlas-cmd-backdrop {
          top: var(--cmd-top, 0px);
          height: var(--cmd-height, 100dvh);
          padding: max(10px, env(safe-area-inset-top)) 10px max(10px, env(safe-area-inset-bottom));
        }
        .atlas-cmd-dialog { max-height: min(100%, 620px); }
        .atlas-cmd-head { padding: 4px 6px 4px 14px; }
        .atlas-cmd-input { font-size: 16px; min-height: 42px; }
        .atlas-cmd-kbd, .atlas-cmd-foot span:last-child { display: none; }
        .atlas-cmd-close {
          display: block; flex: none; border: 0; color: var(--brand-blue);
          padding-inline: 8px; min-height: 44px; background: transparent; font-size: 14px;
        }
        .atlas-cmd-list { overscroll-behavior: contain; }
        .atlas-cmd-item { min-height: 44px; align-items: center; }
        .atlas-cmd-item strong { white-space: normal; overflow-wrap: anywhere; }
      }
      @media (max-height: 460px) { .atlas-cmd-foot { display: none; } }
    `;
    document.head.appendChild(style);
  }

  function topicHref(route) {
    const [book, id] = String(route).split("/");
    return `topic.html?book=${encodeURIComponent(book)}&id=${encodeURIComponent(id)}`;
  }

  function ensureIndex() {
    if (indexData) return Promise.resolve(indexData);
    if (!indexPromise) {
      indexPromise = fetch("library/search-index.json")
        .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(raw => {
          const books = raw.books || [];
          const chapters = raw.chapters || [];
          const kindLut = raw.kinds || [];
          const lessons = (raw.items || []).map(([route, title, kIdx, bIdx, cIdx, , isTheorem, snippet]) => {
            const bookRow = books[bIdx] || [];
            const bookName = bookRow[1] || "";
            const stage = bookRow[2] || "university";
            const chName = chapters[cIdx] || "";
            const kind = typeof kIdx === "number" ? (kindLut[kIdx] || "") : kIdx;
            return {
              kind: isTheorem ? "theorem" : "lesson",
              title,
              meta: `${STAGE_NAMES[stage] || stage} · ${bookName} · ${kind}`,
              href: topicHref(route),
              tNorm: norm(title),
              hay: norm(`${title} ${kind} ${bookName} ${chName} ${snippet || ""}`)
            };
          });
          const labs = (raw.labs || []).map(([, title, stage, label, href]) => ({
            kind: "lab",
            title,
            meta: label || STAGE_NAMES[stage] || "互动实验室",
            href,
            tNorm: norm(title),
            hay: norm(`${title} ${label} 实验室`)
          }));
          const trails = (raw.trails || []).map(([, title, summary, firstRoute, count]) => ({
            kind: "trail",
            title,
            meta: `数学思想主线 · ${count} 阶`,
            href: `explore.html?node=${encodeURIComponent(firstRoute)}#network`,
            tNorm: norm(title),
            hay: norm(`${title} ${summary} 思想主线`)
          }));
          indexData = { counts: raw.counts || {}, lessons, labs, trails };
          return indexData;
        })
        .catch(err => {
          indexPromise = null;
          throw err;
        });
    }
    return indexPromise;
  }

  function buildDialog() {
    if (root) return root;
    injectStyles();
    const wrap = document.createElement("div");
    wrap.className = "atlas-cmd-backdrop";
    wrap.hidden = true;
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "全站快捷搜索");
    wrap.innerHTML = `
      <div class="atlas-cmd-dialog">
        <div class="atlas-cmd-head">
          <input type="search" class="atlas-cmd-input" placeholder="搜索课页、定理、实验室或思想主线，如 勾股定理、柯西列、圆锥曲线…" autocomplete="off" spellcheck="false" aria-label="输入搜索关键词">
          <span class="atlas-cmd-kbd">ESC</span>
          <button class="atlas-cmd-close" type="button" aria-label="关闭搜索">取消</button>
        </div>
        <div class="atlas-cmd-list" role="listbox"></div>
        <div class="atlas-cmd-foot">
          <span data-cmd-meta>正在加载索引…</span>
          <span>↑↓ 选择 · Enter 打开</span>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    root = wrap;
    inputEl = wrap.querySelector(".atlas-cmd-input");
    listEl = wrap.querySelector(".atlas-cmd-list");
    metaEl = wrap.querySelector("[data-cmd-meta]");
    wrap.querySelector(".atlas-cmd-close").addEventListener("click", close);
    // The on-screen keyboard can shrink only the visual viewport.
    window.visualViewport?.addEventListener("resize", fitViewport);
    window.visualViewport?.addEventListener("scroll", fitViewport);

    wrap.addEventListener("click", e => {
      if (e.target === wrap) close();
    });
    inputEl.addEventListener("input", () => render(inputEl.value));
    inputEl.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive(activeIndex + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(activeIndex - 1);
      } else if (e.key === "Enter") {
        const current = visibleItems[activeIndex];
        if (current) {
          e.preventDefault();
          close();
          location.href = current.href;
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });
    return root;
  }

  function setActive(idx) {
    if (!visibleItems.length) { activeIndex = 0; return; }
    activeIndex = (idx + visibleItems.length) % visibleItems.length;
    const buttons = listEl.querySelectorAll(".atlas-cmd-item");
    buttons.forEach((btn, i) => {
      const on = i === activeIndex;
      btn.setAttribute("aria-selected", String(on));
      if (on) btn.scrollIntoView({ block: "nearest" });
    });
  }

  function scoreMatch(item, q, terms) {
    if (!terms.every(t => item.hay.includes(t))) return 0;
    if (item.tNorm === q) return 100;
    if (item.tNorm.startsWith(q)) return 60;
    if (item.tNorm.includes(q)) return 35;
    return 10;
  }

  function render(query) {
    if (!indexData) return;
    const raw = String(query || "").trim();
    const q = norm(raw);
    const terms = raw.split(/\s+/).filter(Boolean).map(norm);
    const groups = [];

    if (!q) {
      groups.push(["推荐互动实验室", indexData.labs.slice(0, 6)]);
      groups.push(["数学思想主线", indexData.trails.slice(0, 5)]);
      groups.push(["快捷入口", [
        { title: "三维数学星图（12,148 节点）", meta: "全景导航", href: "universe.html" },
        { title: "同步与拓展课程目录", meta: "小学至本科", href: "courses.html" },
        { title: "全部 37 项互动实验室", meta: "在线交互沙盒", href: "labs.html" }
      ]]);
      metaEl.textContent = `已索引 ${indexData.counts.lessons || 0} 节课页 · ${indexData.counts.labs || 0} 项实验 · ${indexData.counts.trails || 0} 条主线`;
    } else {
      const pickTop = (arr, max) => arr
        .map(it => [scoreMatch(it, q, terms), it])
        .filter(([sc]) => sc > 0)
        .sort((a, b) => b[0] - a[0] || a[1].tNorm.length - b[1].tNorm.length)
        .slice(0, max)
        .map(([, it]) => it);

      const labHits = pickTop(indexData.labs, 6);
      const theoremHits = pickTop(indexData.lessons.filter(x => x.kind === "theorem"), 8);
      const lessonHits = pickTop(indexData.lessons.filter(x => x.kind === "lesson"), 8);
      const trailHits = pickTop(indexData.trails, 4);

      if (labHits.length) groups.push(["互动实验室", labHits]);
      if (theoremHits.length) groups.push(["核心定理与规律", theoremHits]);
      if (lessonHits.length) groups.push(["教材课页", lessonHits]);
      if (trailHits.length) groups.push(["数学思想主线", trailHits]);

      const total = labHits.length + theoremHits.length + lessonHits.length + trailHits.length;
      metaEl.textContent = total ? `展示最相关的 ${total} 条结果` : "没有找到匹配项";
    }

    visibleItems = [];
    const frag = document.createDocumentFragment();
    for (const [heading, rows] of groups) {
      const h = document.createElement("div");
      h.className = "atlas-cmd-group";
      h.textContent = heading;
      frag.appendChild(h);
      for (const row of rows) {
        const idx = visibleItems.length;
        visibleItems.push(row);
        const a = document.createElement("a");
        a.className = "atlas-cmd-item";
        a.href = row.href;
        a.setAttribute("role", "option");
        a.setAttribute("aria-selected", String(idx === 0));
        const strong = document.createElement("strong");
        strong.textContent = row.title;
        const small = document.createElement("small");
        small.textContent = row.meta || "";
        a.append(strong, small);
        a.addEventListener("mouseenter", () => setActive(idx));
        a.addEventListener("click", () => close());
        frag.appendChild(a);
      }
    }
    if (!visibleItems.length) {
      const empty = document.createElement("div");
      empty.className = "atlas-cmd-empty";
      empty.textContent = "未找到相关知识点，换个关键词或前往知识探索页筛选。";
      frag.appendChild(empty);
    }
    listEl.replaceChildren(frag);
    activeIndex = 0;
  }

  function open(prefill = "") {
    buildDialog();
    if (!opened) {
      lastFocused = document.activeElement;
      opened = true;
      root.hidden = false;
      fitViewport();
    }
    if (prefill) inputEl.value = prefill;
    inputEl.focus();
    inputEl.select();
    if (!indexData) {
      listEl.innerHTML = '<div class="atlas-cmd-empty">正在加载全站索引…</div>';
      ensureIndex()
        .then(() => render(inputEl.value))
        .catch(() => {
          metaEl.textContent = "索引加载失败";
          listEl.innerHTML = '<div class="atlas-cmd-empty">暂时无法读取搜索索引，请前往 <a href="explore.html">知识探索页</a>。</div>';
        });
    } else {
      render(inputEl.value);
    }
  }

  function fitViewport() {
    if (!opened || !window.visualViewport) return;
    root.style.setProperty("--cmd-height", window.visualViewport.height + "px");
    root.style.setProperty("--cmd-top", window.visualViewport.offsetTop + "px");
  }

  function close() {
    if (!opened || !root) return;
    opened = false;
    root.hidden = true;
    const target = lastFocused?.getClientRects?.().length ? lastFocused : document.querySelector("[data-site-menu-toggle]");
    target?.focus({preventScroll:true});
  }

  function toggle() {
    if (opened) close(); else open();
  }

  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      toggle();
    } else if (e.key === "Escape" && opened) {
      e.preventDefault();
      close();
    }
  });

  document.addEventListener("click", e => {
    if (e.target.closest?.("[data-cmd-trigger]")) {
      e.preventDefault();
      open();
    }
  });

  window.AtlasCommandPalette = { open, close, toggle, isOpen: () => opened };
})();

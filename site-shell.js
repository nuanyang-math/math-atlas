(() => {
  "use strict";

  let toastRegion = null;
  let cmdLoading = null;

  function ensureToastRegion() {
    if (toastRegion && toastRegion.isConnected) return toastRegion;
    const region = document.createElement("div");
    region.id = "atlas-toast-region";
    region.className = "site-toast-region";
    region.setAttribute("aria-live", "polite");
    region.setAttribute("aria-atomic", "false");
    document.body.appendChild(region);
    toastRegion = region;
    return region;
  }

  function toast(message, type = "info", duration = 3200) {
    if (!message || !document.body) return;
    const region = ensureToastRegion();
    const item = document.createElement("div");
    item.className = "site-toast";
    item.dataset.type = ["info", "ok", "warn"].includes(type) ? type : "info";
    item.setAttribute("role", "status");

    const text = document.createElement("span");
    text.textContent = String(message);
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "site-toast-close";
    closeBtn.setAttribute("aria-label", "关闭提示");
    closeBtn.textContent = "×";

    let removed = false;
    const dismiss = () => {
      if (removed) return;
      removed = true;
      item.classList.remove("is-visible");
      window.setTimeout(() => item.remove(), 180);
    };
    closeBtn.addEventListener("click", dismiss);

    item.append(text, closeBtn);
    region.appendChild(item);
    requestAnimationFrame(() => item.classList.add("is-visible"));

    while (region.children.length > 3) {
      region.firstElementChild.remove();
    }
    if (duration > 0) {
      window.setTimeout(dismiss, duration);
    }
    return { dismiss };
  }

  function ensureCommandPalette() {
    if (window.AtlasCommandPalette) return Promise.resolve(window.AtlasCommandPalette);
    if (cmdLoading) return cmdLoading;
    const existing = document.querySelector('script[src*="cmd-palette.js"]');
    cmdLoading = new Promise(resolve => {
      if (existing) {
        if (window.AtlasCommandPalette) {
          resolve(window.AtlasCommandPalette);
          return;
        }
        existing.addEventListener("load", () => resolve(window.AtlasCommandPalette || null), { once: true });
        existing.addEventListener("error", () => {
          cmdLoading = null;
          resolve(null);
        }, { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = "library/cmd-palette.js";
      script.defer = true;
      script.onload = () => resolve(window.AtlasCommandPalette || null);
      script.onerror = () => {
        cmdLoading = null;
        resolve(null);
      };
      document.head.appendChild(script);
    });
    return cmdLoading;
  }

  function openCommandPalette() {
    ensureCommandPalette().then(api => {
      if (api && typeof api.open === "function") {
        api.open();
      } else {
        location.href = "explore.html";
      }
    });
  }

  function readingTheme(actions) {
    // The atlas has an independent WebGL theme. Only remember the reading
    // preference for the current tab, independently of lesson data.
    if(document.body.classList.contains("universe-page"))return;
    const key="atlas.reading.theme";
    const root=document.documentElement;
    const meta=document.querySelector('meta[name="theme-color"]');
    const original=meta?.content;
    const toggle=document.createElement("button");
    toggle.type="button";
    toggle.className="site-btn-ghost site-reading-theme";
    toggle.setAttribute("aria-label","暗色阅读");
    function show(dark) {
      // Change foregrounds and backgrounds together. Interpolating both
      // briefly makes pale links unreadable while crossing between themes.
      const changing=dark!==(root.dataset.theme==="dark");
      if(changing)root.classList.add("switching-reading-theme");
      if(dark)root.dataset.theme="dark";
      else delete root.dataset.theme;
      toggle.setAttribute("aria-pressed",String(dark));
      toggle.textContent=dark?"浅色":"深色";
      toggle.title=dark?"切换至浅色阅读":"切换至暗色阅读";
      if(meta)meta.content=dark?"#0B152C":original;
      if(changing)requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove("switching-reading-theme")));
    }
    let initial=false;
    try { initial=sessionStorage.getItem(key)==="dark"; } catch {}
    show(initial);
    toggle.onclick=()=>{
      const dark=root.dataset.theme!=="dark";
      show(dark);
      try { if(dark)sessionStorage.setItem(key,"dark"); else sessionStorage.removeItem(key); } catch {}
    };
    actions.prepend(toggle);
  }

  function enhanceHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;
    const actions = header.querySelector(".site-header-tools");
    if (!actions) return;
    readingTheme(actions);

    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");
    if (!header.querySelector("[data-cmd-trigger]")) {
      const cmdBtn = document.createElement("button");
      cmdBtn.type = "button";
      cmdBtn.className = "site-cmd-btn";
      cmdBtn.setAttribute("data-cmd-trigger", "");
      cmdBtn.setAttribute("aria-label", "全站命令搜索");
      const label = document.createElement("span");
      label.textContent = "搜索";
      const kbd = document.createElement("kbd");
      kbd.textContent = isMac ? "⌘K" : "Ctrl K";
      cmdBtn.append(label, kbd);
      actions.prepend(cmdBtn);
    }

    if (!header.querySelector('a[href="app.html"]')) {
      const appLink = document.createElement("a");
      appLink.href = "app.html";
      appLink.className = "site-btn-ghost site-shelf-link";
      appLink.textContent = "我的书架";
      const currentFile = location.pathname.split("/").pop();
      if (currentFile === "app.html") {
        appLink.setAttribute("aria-current", "page");
      }
      const cmdEl = actions.querySelector("[data-cmd-trigger]");
      if (cmdEl) cmdEl.after(appLink);
      else actions.prepend(appLink);
    }
  }

  function initHeaderMenu() {
    const header = document.querySelector("[data-site-header]");
    const toggle = document.querySelector("[data-site-menu-toggle]");
    if (!header || !toggle) return;
    // Mobile keyboard navigation follows the visible toggle into the expanded links.
    header.querySelector(".site-nav")?.before(toggle);

    const setMenu = open => {
      header.classList.toggle("is-menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
      toggle.textContent = open ? "×" : "☰";
    };

    toggle.addEventListener("click", () => {
      setMenu(!header.classList.contains("is-menu-open"));
    });

    document.addEventListener("pointerdown", event => {
      if (header.classList.contains("is-menu-open") && !header.contains(event.target)) setMenu(false);
    });

    header.addEventListener("click", event => {
      if (
        event.target.closest(".site-nav a") ||
        event.target.closest("[data-cmd-trigger]") ||
        event.target.closest(".site-shelf-link")
      ) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && header.classList.contains("is-menu-open")) {
        setMenu(false);
        toggle.focus({preventScroll: true});
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && header.classList.contains("is-menu-open")) {
        setMenu(false);
      }
    });
  }

  function bindGlobalTriggers() {
    document.addEventListener("click", event => {
      const cmdTrigger = event.target.closest("[data-cmd-trigger]");
      if (cmdTrigger) {
        event.preventDefault();
        openCommandPalette();
        return;
      }

    });
    // The loaded palette owns Ctrl/Cmd+K. Handle it here only while loading.
    document.addEventListener("keydown", event => {
      if (!window.AtlasCommandPalette && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openCommandPalette();
      }
    });
  }

  // Keep the desktop links authoritative, including edition parameters and hashes.
  function compactNavigation(nav, label) {
    const select = document.createElement("select");
    select.className = "site-compact-select";
    select.setAttribute("aria-label", label);
    for (const a of nav.querySelectorAll("a[href]")) {
      const current = a.getAttribute("aria-current") === "page";
      select.add(new Option(a.textContent, a.getAttribute("href"), current, current));
    }
    select.addEventListener("change", () => {
      const url = select.value;
      // History restores form values when navigating back to a previous book.
      select.selectedIndex = [...select.options].findIndex(option => option.defaultSelected);
      if (url) location.assign(url);
    });
    nav.before(select);
  }

  window.AtlasSite = {toast, openCommandPalette, compactNavigation};

  function boot() {
    enhanceHeader();
    initHeaderMenu();
    bindGlobalTriggers();
    ensureCommandPalette();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();

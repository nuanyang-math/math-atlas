(() => {
  "use strict";

  const svgNS = "http://www.w3.org/2000/svg";
  const ignored = "script,style,noscript,textarea,select,mjx-container,.tex-glyphs";
  const expressions = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
  const containsMath = value => value.includes("\\(") || value.includes("\\[");
  const cache = new Map();
  const labels = new WeakMap();
  const formulaSizes = new ResizeObserver(items => {
    const changes = [];
    for (const {target,contentRect} of items) {
      if (!contentRect.width) continue;
      const svg = target.querySelector("svg");
      if (!svg) continue;
      const wide = svg.width.baseVal.value > contentRect.width + 2;
      if (target.classList.contains("tex-scroll") !== wide) changes.push({target, wide});
    }
    // A scrollbar changes the reported formula height in WebKit. Finish the
    // current measurement pass before updating anything that affects layout.
    if (changes.length) requestAnimationFrame(() => {
      for (const {target, wide} of changes) {
        if (!target.isConnected) continue;
        target.classList.toggle("tex-scroll", wide);
        if (wide) {
          target.tabIndex = 0;
          target.title = "左右滑动或用方向键查看完整公式";
        } else {
          target.removeAttribute("tabindex");
          target.removeAttribute("title");
        }
      }
    });
  });

  function compiled(source, display = false) {
    const key = (display ? "block " : "inline ") + source;
    if (!cache.has(key)) {
      const container = MathJax.tex2svg(source, {display});
      container.dataset.tex = source;
      // Keep diagram styles for full-size figures off the inline equation SVG.
      const svg = container.querySelector("svg");
      svg.style.width = svg.getAttribute("width");
      svg.style.height = svg.getAttribute("height");
      if (cache.size >= 512) cache.delete(cache.keys().next().value);
      cache.set(key, container);
    }
    return cache.get(key);
  }

  function renderText(node) {
    const text = node.nodeValue;
    if (!containsMath(text)) return;
    const parts = document.createDocumentFragment();
    let end = 0;
    for (const match of text.matchAll(expressions)) {
      parts.append(text.slice(end, match.index));
      const display = match[2] !== undefined;
      const formula = compiled(match[display ? 2 : 1], display).cloneNode(true);
      parts.append(formula);
      if (parseFloat(formula.querySelector("svg").getAttribute("width")) > 12) formulaSizes.observe(formula);
      end = match.index + match[0].length;
    }
    if (!end) return;
    parts.append(text.slice(end));
    node.replaceWith(parts);
  }

  // Keep the original SVG text as the coordinate and content target for the
  // lesson scripts. Position the compiled glyphs in the same SVG coordinate system.
  function renderLabel(anchor) {
    const match = anchor.textContent.trim().match(/^\\\(([\s\S]*)\\\)$/);
    let group = labels.get(anchor);
    if (!match) {
      group?.remove();
      labels.delete(anchor);
      anchor.removeAttribute("data-tex-anchor");
      return;
    }
    if (!group) {
      group = document.createElementNS(svgNS, "g");
      group.classList.add("tex-glyphs");
      group.setAttribute("aria-hidden", "true");
      labels.set(anchor, group);
    }
    if (!group.isConnected) anchor.after(group);
    const svg = compiled(match[1]).querySelector("svg");
    if (group.dataset.tex !== match[1]) {
      group.replaceChildren(...Array.from(svg.children, child => child.cloneNode(true)));
      group.dataset.tex = match[1];
    }
    const style = getComputedStyle(anchor);
    const scale = parseFloat(style.fontSize) / 1000;
    const [left, , width] = svg.getAttribute("viewBox").split(/\s+/).map(Number);
    const align = style.textAnchor;
    const offset = left + (align === "middle" ? width / 2 : align === "end" ? width : 0);
    const x = Number(anchor.getAttribute("x") || 0) - offset * scale;
    const y = Number(anchor.getAttribute("y") || 0);
    group.setAttribute("transform", (anchor.getAttribute("transform") || "") +
      " translate(" + x + " " + y + ") scale(" + scale + ")");
    group.style.color = style.fill;
    anchor.setAttribute("data-tex-anchor", "");
  }

  function scan(node) {
    const el = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    if (!el || el.closest(ignored)) return;
    const anchor = el.closest("svg text");
    if (anchor) {
      renderLabel(anchor);
    } else if (node.nodeType === Node.TEXT_NODE) {
      renderText(node);
    } else {
      // Snapshot the source children because typesetting replaces text nodes.
      for (const child of Array.from(el.childNodes)) {
        if (child.nodeType === Node.TEXT_NODE || child.nodeType === Node.ELEMENT_NODE) scan(child);
      }
    }
  }

  // Native option menus only draw plain text. Use native radios for the visible
  // options and forward their values to the original lesson control.
  function enhanceSelect(select) {
    const options = Array.from(select.options);
    if (!options.some(option => containsMath(option.text))) return;
    const group = document.createElement("div");
    group.className = "tex-options";
    group.setAttribute("role", "radiogroup");
    const label = select.labels[0];
    if (label) {
      label.id ||= select.id + "-label";
      group.setAttribute("aria-labelledby", label.id);
    }
    for (const option of options) {
      const choice = document.createElement("label");
      const radio = document.createElement("input");
      const face = document.createElement("span");
      radio.type = "radio";
      radio.name = select.id + "-choice";
      radio.id = select.id + "-choice-" + option.index;
      radio.value = option.value;
      radio.checked = option.selected;
      radio.disabled = option.disabled;
      face.textContent = option.text;
      radio.addEventListener("change", () => {
        if (!radio.checked) return;
        select.value = radio.value;
        select.dispatchEvent(new Event("input", {bubbles: true}));
        select.dispatchEvent(new Event("change", {bubbles: true}));
      });
      choice.append(radio, face);
      group.append(choice);
    }
    select.addEventListener("change", () => {
      for (const radio of group.querySelectorAll("input")) radio.checked = radio.value === select.value;
      if (label) label.htmlFor = group.querySelector("input:checked").id;
    });
    if (label?.contains(select)) {
      const row = document.createElement("div");
      row.className = "tex-option-row";
      label.before(row);
      row.append(label, select, group);
    } else {
      select.after(group);
    }
    select.hidden = true;
    if (label) label.htmlFor = group.querySelector("input:checked").id;
  }

  let started = false;
  let preObserver = null;
  let loadPromise = null;

  function injectScrollFadeStyle() {
    if (document.querySelector("style[data-atlas-math-scroll]")) return;
    const style = document.createElement("style");
    style.dataset.atlasMathScroll = "1";
    style.textContent = `
      mjx-container.tex-scroll[jax="SVG"] {
        -webkit-overflow-scrolling: touch;
        mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 18px), transparent 100%);
        -webkit-mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 18px), transparent 100%);
      }
      @media print {
        mjx-container.tex-scroll[jax="SVG"] { mask-image: none; -webkit-mask-image: none; overflow: visible; }
      }
    `;
    document.head.append(style);
  }

  function hasMathInNode(root) {
    if (!root) return false;
    if (root.nodeType === Node.TEXT_NODE) {
      const parent = root.parentElement;
      if (parent && parent.closest(ignored)) return false;
      return containsMath(root.nodeValue || "");
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest?.(ignored)) return false;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let cur;
    while ((cur = walker.nextNode())) {
      if (cur.parentElement?.closest(ignored)) continue;
      if (containsMath(cur.nodeValue || "")) return true;
    }
    return false;
  }

  function start() {
    if (started) return;
    started = true;
    if (preObserver) { preObserver.disconnect(); preObserver = null; }
    injectScrollFadeStyle();
    // tex2svg converts individual expressions outside the document typesetting
    // pass. Install the SVG and assistive MathML styles supplied by MathJax.
    document.head.append(MathJax.svgStylesheet());
    for (const select of document.querySelectorAll("select")) enhanceSelect(select);
    scan(document.body);
    const observer = new MutationObserver(records => {
      const changed = new Set();
      for (const record of records) {
        if (record.type === "childList") {
          for (const node of record.removedNodes) {
            if (node.nodeType !== Node.ELEMENT_NODE || node.isConnected) continue;
            if (node.matches("mjx-container")) formulaSizes.unobserve(node);
            else node.querySelectorAll("mjx-container").forEach(formula => formulaSizes.unobserve(formula));
          }
          if (record.target.matches?.("svg text")) changed.add(record.target);
          for (const node of record.addedNodes) {
            if (node.nodeType === Node.TEXT_NODE || node.nodeType === Node.ELEMENT_NODE) changed.add(node);
          }
        } else if (record.type === "characterData" || record.target.matches("svg text")) {
          changed.add(record.target);
        }
      }
      for (const node of changed) if (node.isConnected) scan(node);
    });
    observer.observe(document.body, {subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ["x", "y", "text-anchor", "transform", "fill", "font-size"]});
    // Diagram typography changes at the site's mobile breakpoints.
    for (const width of [500, 600]) {
      matchMedia("(max-width:" + width + "px)").addEventListener("change", () => {
        document.querySelectorAll("text[data-tex-anchor]").forEach(renderLabel);
      });
    }
    document.documentElement.dataset.mathReady = "true";
  }

  let readyResolve;
  const readyPromise = new Promise(resolve => { readyResolve = resolve; });

  function ensureMathJax() {
    if (started) return Promise.resolve();
    if (typeof window.MathJax?.tex2svg === "function") {
      start();
      readyResolve();
      return Promise.resolve();
    }
    if (!loadPromise) {
      loadPromise = new Promise((resolve, reject) => {
        const existing = document.querySelector('script[src*="vendor/mathjax/tex-svg.js"]');
        if (existing) {
          readyPromise.then(resolve);
          return;
        }
        const script = document.createElement("script");
        script.src = "vendor/mathjax/tex-svg.js";
        script.async = true;
        script.onload = () => readyPromise.then(resolve);
        script.onerror = err => { loadPromise = null; reject(err); };
        document.head.appendChild(script);
      });
    }
    return loadPromise;
  }

  function watchForMath() {
    if (started) return;
    if (hasMathInNode(document.body) || Array.from(document.querySelectorAll("select option")).some(o => containsMath(o.text))) {
      ensureMathJax();
      return;
    }
    if (preObserver) return;
    preObserver = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData" && hasMathInNode(record.target)) {
          ensureMathJax();
          return;
        }
        for (const node of record.addedNodes) {
          if (hasMathInNode(node)) {
            ensureMathJax();
            return;
          }
        }
      }
    });
    preObserver.observe(document.body, {subtree: true, childList: true, characterData: true});
  }

  window.MathJax = {
    startup: {
      typeset: false,
      ready() {
        MathJax.startup.defaultReady();
        MathJax.startup.promise.then(() => {
          const boot = () => { start(); readyResolve(); };
          if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, {once:true});
          else boot();
        });
      }
    },
    options: {enableMenu: false},
    svg: {fontCache: "none"}
  };

  window.AtlasMath = { ensure: ensureMathJax, hasMath: containsMath, ready: readyPromise };

  // If the page did not include tex-svg.js statically, lazily watch for formulas
  // so math-free initial views (like index.html or universe.html panorama) save 2.06 MB!
  const hasStaticTag = Boolean(document.querySelector('script[src*="vendor/mathjax/tex-svg.js"]'));
  if (!hasStaticTag) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", watchForMath, {once: true});
    else watchForMath();
  }
})();

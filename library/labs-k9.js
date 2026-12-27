(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const PALETTE = {
    cotton: "#F1F7F0",
    paper: "#FAFDF9",
    ink: "#101E3A",
    blue: "#1A429A",
    blueSoft: "#DCE7FA",
    blueMid: "#4C73C9",
    muted: "#4A5A78",
    rule: "rgba(26, 66, 154, 0.16)",
    ruleStrong: "rgba(26, 66, 154, 0.34)",
    yellow: "#F6C324",
    yellowSoft: "#FDF4D2",
    emerald: "#15805B",
    emeraldSoft: "#DFF3EA",
    vermilion: "#C83E37",
    vermilionSoft: "#FCE7E5"
  };

  function ensureStyles() {
    if (typeof document === "undefined" || document.getElementById("atlas-k9-labs-style")) return;
    const style = document.createElement("style");
    style.id = "atlas-k9-labs-style";
    style.textContent = `
      .k9-lab { display: grid; gap: 10px; color: var(--ink-deep, #101E3A); }
      .k9-lab .study-figure { margin: 0; }
      .k9-lab .study-figure svg {
        display: block; width: 100%; height: auto; max-height: 360px;
        color-scheme: light;
        background: #FAFDF9; border: 1px solid var(--border-medium, rgba(26, 66, 154, 0.20));
        border-radius: 4px; user-select: none;
      }
      svg.k9-drag-surface { touch-action: none; }
      .k9-lab .study-figure figcaption {
        margin-top: 6px; padding: 0; min-block-size: 2.2em;
        font-size: 13px; line-height: 1.55; color: var(--ink-muted, #4A5A78);
      }
      .k9-lab .k9-bar { display: flex; flex-wrap: wrap; gap: 6px 8px; align-items: center; }
      .k9-lab .k9-sliders {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
        gap: 8px 12px;
      }
      .k9-lab .k9-slider-field {
        display: grid; gap: 4px; font-size: 13.5px; color: var(--ink-muted, #4A5A78); min-width: 0;
      }
      .k9-lab .k9-slider-head {
        display: flex; justify-content: space-between; align-items: baseline; gap: 8px;
      }
      .k9-lab .k9-slider-val {
        font-weight: 650; color: var(--ink-deep, #101E3A); font-variant-numeric: tabular-nums;
      }
      .k9-lab input[type="range"] {
        width: 100%; margin: 0; accent-color: var(--brand-blue, #1A429A); cursor: pointer; min-block-size: 26px;
      }
      .k9-lab .k9-metrics {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 6px 8px;
      }
      .k9-lab .k9-metric {
        padding: 7px 10px; background: var(--surface-card, #FAFDF9);
        border: 1px solid var(--border-hairline, rgba(26, 66, 154, 0.14)); border-radius: 3px;
      }
      .k9-lab .k9-metric-label {
        display: block; font-size: 12px; color: var(--ink-muted, #4A5A78); margin-bottom: 2px;
      }
      .k9-lab .k9-metric-value {
        display: block; font-size: 15px; font-weight: 700; color: var(--ink-deep, #101E3A);
        font-variant-numeric: tabular-nums;
      }
      .k9-lab .k9-metric[data-tone="ok"] {
        border-color: var(--semantic-ok, #15805B);
        border-inline-start: 3px solid var(--semantic-ok, #15805B);
        background: var(--surface-card, #FAFDF9);
      }
      .k9-lab .k9-metric[data-tone="ok"] .k9-metric-value { color: var(--semantic-ok, #15805B); }
      .k9-lab .k9-metric[data-tone="warn"] {
        border-color: var(--semantic-warn, #C83E37);
        border-inline-start: 3px solid var(--semantic-warn, #C83E37);
        background: var(--surface-card, #FAFDF9);
      }
      .k9-lab .k9-metric[data-tone="warn"] .k9-metric-value { color: var(--semantic-warn, #C83E37); }
      .k9-lab .k9-drag { cursor: grab; }
      .k9-lab .k9-drag:active { cursor: grabbing; }
      .k9-lab .study-dynamic-formula {
        margin: 0; padding: 8px 11px; background: var(--surface-card, #FAFDF9);
        color: var(--ink-deep, #101E3A);
        border: 1px solid var(--border-hairline, rgba(26, 66, 154, 0.14));
        border-left: 3px solid var(--brand-blue, #1A429A);
        border-radius: 3px; font-size: 14.5px; line-height: 1.65; overflow-x: auto;
      }
      .k9-lab .study-feedback[data-outcome="pass"] {
        border-inline-start-color: var(--semantic-ok, #15805B);
        background: var(--semantic-ok-soft, rgba(21, 128, 91, 0.10));
        color: var(--ink-deep, #101E3A);
      }
      .k9-lab .study-feedback[data-outcome="fail"] {
        border-inline-start-color: var(--semantic-warn, #C83E37);
        background: var(--semantic-warn-soft, rgba(200, 62, 55, 0.10));
        color: var(--ink-deep, #101E3A);
      }
      .k9-lab .k9-split {
        display: grid; grid-template-columns: minmax(190px, 230px) minmax(0, 1fr);
        gap: 10px 14px; align-items: start;
      }
      @media (max-width: 720px) {
        .k9-lab .k9-split { grid-template-columns: minmax(0, 1fr); }
      }
      .k9-lab .k9-net-grid {
        display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px;
        padding: 8px; background: var(--surface-card, #FAFDF9);
        border: 1px solid var(--border-hairline, rgba(26, 66, 154, 0.16));
        border-radius: 4px;
      }
      .k9-lab .k9-net-cell {
        aspect-ratio: 1; border: 1px solid var(--border-medium, rgba(26, 66, 154, 0.22)); border-radius: 2px;
        background: var(--bg-cotton, #F1F7F0); color: var(--ink-muted, #4A5A78); font-weight: 700; font-size: 13px;
        cursor: pointer; padding: 0; transition: background .12s ease, border-color .12s ease;
      }
      .k9-lab .k9-net-cell:hover { border-color: var(--brand-blue, #1A429A); }
      .k9-lab .k9-net-cell[aria-pressed="true"] {
        background: var(--brand-blue, #1A429A); color: var(--bg-cotton, #F1F7F0);
        border-color: var(--ink-deep, #101E3A);
      }
      .k9-lab .k9-net-cell[data-root="true"] {
        box-shadow: inset 0 0 0 2px var(--accent-yellow, #F6C324);
      }
      .k9-lab .k9-net-cell[data-conflict="true"] {
        background: var(--semantic-warn, #C83E37); color: var(--bg-cotton, #F1F7F0);
        border-color: var(--semantic-warn, #C83E37);
      }
    `;
    document.head.appendChild(style);
  }

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== null && text !== undefined) node.textContent = String(text);
    if (className) node.className = className;
    return node;
  }

  function svgEl(tag, attrs = {}, text) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== null && v !== undefined) node.setAttribute(k, String(v));
    }
    if (text !== null && text !== undefined) node.textContent = String(text);
    return node;
  }

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const round = (v, d = 2) => {
    const f = 10 ** d;
    const r = Math.round(v * f) / f;
    return Object.is(r, -0) ? 0 : r;
  };
  const fmt = (v, d = 2) => {
    const r = round(v, d);
    return Number.isInteger(r) ? String(r) : r.toFixed(d).replace(/\.?0+$/, "");
  };

  function makeButton(label, onClick, pressed) {
    const btn = el("button", label, "study-button");
    btn.type = "button";
    if (pressed !== undefined) btn.setAttribute("aria-pressed", String(Boolean(pressed)));
    btn.addEventListener("click", onClick);
    return btn;
  }

  function makeToggleGroup(items, onSelect) {
    const wrap = el("div", null, "study-controls k9-bar");
    const buttons = new Map();
    for (const [value, label] of items) {
      const btn = makeButton(label, () => onSelect(value), false);
      btn.dataset.value = value;
      buttons.set(value, btn);
      wrap.append(btn);
    }
    return {
      node: wrap,
      set(active) {
        for (const [value, btn] of buttons) {
          btn.setAttribute("aria-pressed", String(value === active));
        }
      }
    };
  }

  function makeSlider(label, min, max, step, initial, onInput, formatVal = v => String(v)) {
    const wrap = el("label", null, "study-field k9-slider-field");
    const head = el("span", null, "k9-slider-head");
    const name = el("span", label);
    const val = el("span", formatVal(initial), "k9-slider-val");
    head.append(name, val);
    const input = el("input");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(initial);
    input.addEventListener("input", () => {
      const num = Number(input.value);
      val.textContent = formatVal(num);
      onInput(num);
    });
    wrap.append(head, input);
    return {
      node: wrap,
      input,
      set(v, bounds) {
        if (bounds) {
          if (bounds.min !== undefined) input.min = String(bounds.min);
          if (bounds.max !== undefined) input.max = String(bounds.max);
          if (bounds.step !== undefined) input.step = String(bounds.step);
        }
        input.value = String(v);
        val.textContent = formatVal(Number(v));
      }
    };
  }

  function makeCheck(label, initial, onChange) {
    const wrap = el("label", null, "study-check");
    const input = el("input");
    input.type = "checkbox";
    input.checked = Boolean(initial);
    input.addEventListener("change", () => onChange(input.checked));
    wrap.append(input, el("span", label));
    return {
      node: wrap,
      input,
      set(v) { input.checked = Boolean(v); }
    };
  }

  function makeFigure(viewBox, ariaLabel) {
    const fig = el("figure", null, "study-figure");
    const svg = svgEl("svg", { viewBox, role: "img", "aria-label": ariaLabel });
    const caption = el("figcaption");
    fig.append(svg, caption);
    return { node: fig, svg, caption };
  }

  function makeMetricGrid(specs) {
    const grid = el("div", null, "k9-metrics");
    const map = {};
    for (const [key, label] of specs) {
      const card = el("div", null, "k9-metric");
      const lNode = el("span", label, "k9-metric-label");
      const vNode = el("span", "—", "k9-metric-value");
      card.append(lNode, vNode);
      grid.append(card);
      map[key] = {
        card,
        set(text, tone = "") {
          vNode.textContent = String(text);
          if (tone) card.dataset.tone = tone;
          else delete card.dataset.tone;
        }
      };
    }
    return { node: grid, items: map };
  }

  function makeFeedback() {
    const p = el("p", null, "study-feedback");
    p.setAttribute("role", "status");
    return p;
  }

  function svgPoint(svg, event) {
    const screen = svg.getScreenCTM();
    return screen && new DOMPoint(event.clientX, event.clientY).matrixTransform(screen.inverse());
  }

  function attachSvgDrag(svg, hitTest, onMove, onEnd) {
    let active = null;
    svg.classList.add("k9-drag-surface");
    svg.addEventListener("pointerdown", event => {
      if (active || event.button !== 0 || !event.isPrimary) return;
      const pt = svgPoint(svg, event);
      if (!pt) return;
      const hit = hitTest(pt.x, pt.y, event);
      if (!hit) return;
      const { token, x = pt.x, y = pt.y } = hit;
      active = { token, id: event.pointerId, dx: x-pt.x, dy: y-pt.y, lastX: pt.x, lastY: pt.y };
      svg.setPointerCapture(event.pointerId);
      event.preventDefault();
      onMove(token, x, y, event);
    });
    const move = event => {
      if (active?.id !== event.pointerId) return;
      const pt = svgPoint(svg, event);
      if (!pt || (pt.x === active.lastX && pt.y === active.lastY)) return;
      active.lastX = pt.x;
      active.lastY = pt.y;
      onMove(active.token, pt.x+active.dx, pt.y+active.dy, event);
    };
    svg.addEventListener("pointermove", move);
    const finish = event => {
      if (active?.id !== event.pointerId) return;
      const { token } = active;
      if (event.type === "pointerup") move(event);
      active = null;
      if (onEnd) onEnd(token, event);
    };
    svg.addEventListener("pointerup", finish);
    svg.addEventListener("pointercancel", finish);
    svg.addEventListener("lostpointercapture", finish);
  }

  // =========================================================================
  // LAB 1: place-value (p4a/place-value-blocks)
  // =========================================================================
  function createPlaceValueLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = { base: 10, value: 127 };
    let lastEvent = { type: "init", col: -1, text: "" };

    const modeTabs = makeToggleGroup([
      ["10", "十进制（满十进一）"],
      ["2", "二进制（满二进一）"]
    ], v => {
      const nextBase = Number(v);
      if (nextBase === state.base) return;
      state.base = nextBase;
      state.value = nextBase === 10 ? clamp(state.value, 0, 399) : clamp(state.value, 0, 63);
      lastEvent = { type: "mode", col: -1, text: nextBase === 10 ? "已切换到十进制：相邻数位进率为 10。" : "已切换到二进制：相邻数位进率为 2。" };
      syncControls();
      render();
    });

    const valSlider = makeSlider("总数值", 0, 399, 1, state.value, v => {
      const prev = state.value;
      state.value = v;
      detectCarryBorrow(prev, v);
      render();
    }, v => String(v));

    function detectCarryBorrow(prev, next) {
      if (prev === next) { lastEvent = { type: "idle", col: -1, text: "" }; return; }
      const b = state.base;
      const maxCols = b === 10 ? 3 : 6;
      const dPrev = toDigits(prev, b, maxCols);
      const dNext = toDigits(next, b, maxCols);
      let carryCol = -1;
      let borrowCol = -1;
      if (next > prev) {
        for (let i = maxCols - 1; i >= 1; i--) {
          if (dNext[i] > dPrev[i] && dNext[i - 1] < dPrev[i - 1]) { carryCol = i; break; }
        }
      } else {
        for (let i = maxCols - 1; i >= 1; i--) {
          if (dNext[i] < dPrev[i] && dNext[i - 1] > dPrev[i - 1]) { borrowCol = i; break; }
        }
      }
      if (carryCol >= 1) {
        lastEvent = {
          type: "carry",
          col: carryCol,
          text: b === 10
            ? `触发进位打包：较低位满 10 个，打包为高一位的 1 个单位（${prev} → ${next}）。`
            : `触发二进制进位：较低位满 2 个，打包为高一位的 1 个单位（${prev} → ${next}）。`
        };
      } else if (borrowCol >= 1) {
        lastEvent = {
          type: "borrow",
          col: borrowCol,
          text: b === 10
            ? `触发退位拆包：向高一位借 1，拆散为较低位的 10 个单位（${prev} → ${next}）。`
            : `触发二进制借位：向高一位借 1，拆散为较低位的 2 个单位（${prev} → ${next}）。`
        };
      } else {
        lastEvent = { type: "step", col: -1, text: `数值由 ${prev} 变为 ${next}，未发生跨位打包。` };
      }
    }

    function toDigits(val, base, len) {
      const out = [];
      let n = val;
      for (let i = 0; i < len; i++) {
        out.push(n % base);
        n = Math.floor(n / base);
      }
      return out; // [ones, tens, hundreds]
    }

    function adjust(delta) {
      const hi = state.base === 10 ? 399 : 63;
      const prev = state.value;
      const next = clamp(prev + delta, 0, hi);
      state.value = next;
      valSlider.set(next);
      detectCarryBorrow(prev, next);
      render();
    }

    const stepBar = el("div", null, "study-controls k9-bar");
    const fig = makeFigure("0 0 560 270", "位值积木与进制打包图");
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["dec", "十进制数值"],
      ["rep", "当前进制记法"],
      ["rule", "相邻数位进率"],
      ["event", "打包 / 拆包状态"]
    ]);
    const feedback = makeFeedback();

    function syncControls() {
      modeTabs.set(String(state.base));
      const hi = state.base === 10 ? 399 : 63;
      valSlider.set(state.value, { min: 0, max: hi, step: 1 });
      stepBar.replaceChildren();
      if (state.base === 10) {
        stepBar.append(
          makeButton("-100", () => adjust(-100)),
          makeButton("+100", () => adjust(100)),
          makeButton("-10", () => adjust(-10)),
          makeButton("+10", () => adjust(10)),
          makeButton("-1", () => adjust(-1)),
          makeButton("+1", () => adjust(1)),
          makeButton("跳到 99 体验连进位", () => { state.value = 99; valSlider.set(99); lastEvent = { type: "hint", col: -1, text: "现在点击 +1，观察个位与十位连续满十打包进百位。" }; render(); }),
          makeButton("复位", () => restore({ base: 10, value: 127 }))
        );
      } else {
        stepBar.append(
          makeButton("-8", () => adjust(-8)),
          makeButton("+8", () => adjust(8)),
          makeButton("-4", () => adjust(-4)),
          makeButton("+4", () => adjust(4)),
          makeButton("-1", () => adjust(-1)),
          makeButton("+1", () => adjust(1)),
          makeButton("跳到 15 体验连进位", () => { state.value = 15; valSlider.set(15); lastEvent = { type: "hint", col: -1, text: "15 的二进制是 001111，点击 +1 观察四位连续满二进一变为 010000。" }; render(); }),
          makeButton("复位", () => restore({ base: 2, value: 13 }))
        );
      }
    }

    function renderBase10(frag) {
      const digits = toDigits(state.value, 10, 3); // [ones, tens, hundreds]
      const cols = [
        { idx: 2, title: "百位（100）", count: digits[2], x: 18, w: 170, fill: PALETTE.blueSoft, stroke: PALETTE.blue },
        { idx: 1, title: "十位（10）", count: digits[1], x: 204, w: 162, fill: PALETTE.emeraldSoft, stroke: PALETTE.emerald },
        { idx: 0, title: "个位（1）", count: digits[0], x: 382, w: 160, fill: PALETTE.yellowSoft, stroke: "#B58600" }
      ];
      for (const col of cols) {
        const highlight = (lastEvent.type === "carry" || lastEvent.type === "borrow") &&
          (lastEvent.col === col.idx || lastEvent.col - 1 === col.idx);
        frag.append(svgEl("rect", {
          x: col.x, y: 16, width: col.w, height: 212, rx: 5,
          fill: highlight ? "#FFFDF2" : PALETTE.paper,
          stroke: highlight ? PALETTE.yellow : PALETTE.rule,
          "stroke-width": highlight ? 2.2 : 1.1
        }));
        frag.append(svgEl("text", {
          x: col.x + col.w / 2, y: 36, "text-anchor": "middle",
          fill: PALETTE.muted, "font-size": 12.5, "font-weight": 600
        }, col.title));
        frag.append(svgEl("text", {
          x: col.x + col.w / 2, y: 216, "text-anchor": "middle",
          fill: PALETTE.ink, "font-size": 20, "font-weight": 700
        }, String(col.count)));

        // Draw blocks inside column
        if (col.idx === 2) {
          // 100-plates stacked slightly offset
          const n = col.count;
          for (let i = 0; i < n; i++) {
            const px = col.x + 22 + i * 24;
            const py = 54 + i * 16;
            const size = 76;
            frag.append(svgEl("rect", {
              x: px, y: py, width: size, height: size, rx: 2,
              fill: col.fill, stroke: col.stroke, "stroke-width": 1.4
            }));
            for (let k = 1; k < 10; k++) {
              const step = (size / 10) * k;
              frag.append(svgEl("line", { x1: px + step, y1: py, x2: px + step, y2: py + size, stroke: col.stroke, "stroke-opacity": 0.25, "stroke-width": 0.7 }));
              frag.append(svgEl("line", { x1: px, y1: py + step, x2: px + size, y2: py + step, stroke: col.stroke, "stroke-opacity": 0.25, "stroke-width": 0.7 }));
            }
          }
          if (n === 0) {
            frag.append(svgEl("text", { x: col.x + col.w / 2, y: 126, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 12 }, "0 块百格板"));
          }
        } else if (col.idx === 1) {
          const n = col.count;
          const rodW = 11, rodH = 110, gap = 4.5;
          const totalW = n * rodW + Math.max(0, n - 1) * gap;
          const startX = col.x + (col.w - totalW) / 2;
          for (let i = 0; i < n; i++) {
            const rx = startX + i * (rodW + gap);
            const ry = 60;
            frag.append(svgEl("rect", {
              x: rx, y: ry, width: rodW, height: rodH, rx: 1.5,
              fill: col.fill, stroke: col.stroke, "stroke-width": 1.2
            }));
            for (let k = 1; k < 10; k++) {
              const ly = ry + (rodH / 10) * k;
              frag.append(svgEl("line", { x1: rx, y1: ly, x2: rx + rodW, y2: ly, stroke: col.stroke, "stroke-opacity": 0.35, "stroke-width": 0.7 }));
            }
          }
          if (n === 0) {
            frag.append(svgEl("text", { x: col.x + col.w / 2, y: 126, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 12 }, "0 根十格条"));
          }
        } else {
          const n = col.count;
          const size = 22, gap = 7;
          for (let i = 0; i < n; i++) {
            const row = Math.floor(i / 5);
            const c = i % 5;
            const bx = col.x + 15 + c * (size + gap);
            const by = 78 + row * (size + 14);
            frag.append(svgEl("rect", {
              x: bx, y: by, width: size, height: size, rx: 3,
              fill: col.fill, stroke: col.stroke, "stroke-width": 1.3
            }));
          }
          if (n === 0) {
            frag.append(svgEl("text", { x: col.x + col.w / 2, y: 126, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 12 }, "0 块单位方格"));
          }
        }
      }

      // Carry/Borrow directional badge between columns
      if (lastEvent.type === "carry" || lastEvent.type === "borrow") {
        const boundaryX = lastEvent.col === 2 ? 196 : 374;
        const label = lastEvent.type === "carry" ? "← 满10打包" : "退1拆10 →";
        const color = lastEvent.type === "carry" ? PALETTE.emerald : PALETTE.blue;
        frag.append(svgEl("rect", {
          x: boundaryX - 38, y: 236, width: 76, height: 22, rx: 11,
          fill: color
        }));
        frag.append(svgEl("text", {
          x: boundaryX, y: 251, "text-anchor": "middle",
          fill: PALETTE.paper, "font-size": 11, "font-weight": 700
        }, label));
      } else {
        frag.append(svgEl("text", {
          x: 280, y: 252, "text-anchor": "middle",
          fill: PALETTE.muted, "font-size": 12
        }, "每向右移一位除以 10，每向左移一位乘以 10"));
      }
    }

    function renderBase2(frag) {
      const digits = toDigits(state.value, 2, 6); // [1,2,4,8,16,32]
      const colW = 82, gap = 8, startX = 14;
      for (let i = 5; i >= 0; i--) {
        const pos = 5 - i;
        const x = startX + pos * (colW + gap);
        const bit = digits[i];
        const weight = 1 << i;
        const active = bit === 1;
        const highlight = (lastEvent.type === "carry" || lastEvent.type === "borrow") &&
          (lastEvent.col === i || lastEvent.col - 1 === i);
        frag.append(svgEl("rect", {
          x, y: 18, width: colW, height: 208, rx: 5,
          fill: active ? (highlight ? "#FFFDF2" : PALETTE.paper) : "#F5F8F4",
          stroke: highlight ? PALETTE.yellow : (active ? PALETTE.blue : PALETTE.rule),
          "stroke-width": highlight ? 2.2 : (active ? 1.5 : 1)
        }));
        frag.append(svgEl("text", {
          x: x + colW / 2, y: 37, "text-anchor": "middle",
          fill: PALETTE.muted, "font-size": 12, "font-weight": 600
        }, `2^${i} = ${weight}`));

        // Proportional binary block grid inside
        const gridSpecs = [
          [1, 1], [2, 1], [2, 2], [4, 2], [4, 4], [4, 8]
        ][i];
        const [gx, gy] = gridSpecs;
        const cell = i >= 4 ? 12 : 16;
        const bw = gx * cell, bh = gy * cell;
        const bx = x + (colW - bw) / 2;
        const by = 52 + (120 - bh) / 2;
        frag.append(svgEl("rect", {
          x: bx, y: by, width: bw, height: bh, rx: 2,
          fill: active ? PALETTE.blueSoft : "transparent",
          stroke: active ? PALETTE.blue : PALETTE.rule,
          "stroke-dasharray": active ? null : "3 3",
          "stroke-width": 1.3
        }));
        if (active) {
          for (let c = 1; c < gx; c++) {
            frag.append(svgEl("line", { x1: bx + c * cell, y1: by, x2: bx + c * cell, y2: by + bh, stroke: PALETTE.blue, "stroke-opacity": 0.3, "stroke-width": 0.8 }));
          }
          for (let r = 1; r < gy; r++) {
            frag.append(svgEl("line", { x1: bx, y1: by + r * cell, x2: bx + bw, y2: by + r * cell, stroke: PALETTE.blue, "stroke-opacity": 0.3, "stroke-width": 0.8 }));
          }
        }
        frag.append(svgEl("text", {
          x: x + colW / 2, y: 210, "text-anchor": "middle",
          fill: active ? PALETTE.blue : PALETTE.muted, "font-size": 21, "font-weight": 700
        }, String(bit)));
      }
      frag.append(svgEl("text", {
        x: 280, y: 252, "text-anchor": "middle",
        fill: PALETTE.muted, "font-size": 12
      }, "二进制中每位只能放 0 或 1 份，满 2 立即打包进高一位"));
    }

    function render() {
      const frag = document.createDocumentFragment();
      if (state.base === 10) renderBase10(frag);
      else renderBase2(frag);
      fig.svg.replaceChildren(frag);

      if (state.base === 10) {
        const [u, t, h] = toDigits(state.value, 10, 3);
        formula.textContent = `展开式：\\(${state.value} = ${h}\\times 100 + ${t}\\times 10 + ${u}\\times 1\\)`;
        metrics.items.dec.set(String(state.value));
        metrics.items.rep.set(`${h}${t}${u}（十进制）`);
        metrics.items.rule.set("满 10 进 1");
      } else {
        const bits = toDigits(state.value, 2, 6);
        const binStr = bits.slice().reverse().join("");
        const terms = [];
        for (let i = 5; i >= 0; i--) {
          if (bits[i]) terms.push(`1\\times ${1 << i}`);
        }
        const sumExpr = terms.length ? terms.join(" + ") : "0";
        formula.textContent = `二进制展开：\\(${state.value} = (${binStr})_2 = ${sumExpr}\\)`;
        metrics.items.dec.set(String(state.value));
        metrics.items.rep.set(`(${binStr})₂`);
        metrics.items.rule.set("满 2 进 1");
      }

      if (lastEvent.type === "carry") {
        metrics.items.event.set("已进位打包", "ok");
        feedback.dataset.outcome = "pass";
      } else if (lastEvent.type === "borrow") {
        metrics.items.event.set("已退位拆包", "ok");
        feedback.dataset.outcome = "pass";
      } else {
        metrics.items.event.set("常态计数");
        delete feedback.dataset.outcome;
      }
      feedback.textContent = lastEvent.text || "增减各个数位或拖动滑块，观察积木如何按位值打包和拆包。";
      fig.caption.textContent = state.base === 10
        ? "百格板 = 10 根十格条 = 100 个单位方块；同样一个数字写在不同数位上，代表的实际数量相差十倍。"
        : "二进制每一位对应 2 的幂次，满 2 个同级积木即合并为左侧相邻一位的 1 块。";
    }

    function restore(saved = {}) {
      state.base = saved.base === 2 ? 2 : 10;
      const hi = state.base === 10 ? 399 : 63;
      const def = state.base === 10 ? 127 : 13;
      state.value = clamp(Number.isFinite(saved.value) ? Math.round(saved.value) : def, 0, hi);
      lastEvent = { type: "init", col: -1, text: "" };
      syncControls();
      render();
    }

    const sliders = el("div", null, "k9-sliders");
    sliders.append(valSlider.node);
    node.append(modeTabs.node, stepBar, sliders, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      snapshot: () => ({ base: state.base, value: state.value }),
      restore
    };
  }

  // =========================================================================
  // LAB 2: area-shearing (p5a/parallel-area-shearing)
  // =========================================================================
  function createAreaShearingLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = { shape: "triangle", shift: 1.5, base: 4.0, height: 3.5, breakParallel: false, showSlices: true };

    const shapeTabs = makeToggleGroup([
      ["triangle", "三角形拉窗帘"],
      ["parallelogram", "平行四边形割补"]
    ], v => { state.shape = v; shapeTabs.set(v); render(); });

    const shiftSlider = makeSlider("顶部水平滑动位移 s", -4.0, 4.0, 0.1, state.shift, v => {
      state.shift = v; render();
    }, v => fmt(v, 1));
    const baseSlider = makeSlider("底边长度 a", 2.0, 6.5, 0.5, state.base, v => {
      state.base = v; render();
    }, v => fmt(v, 1));
    const heightSlider = makeSlider("基准高 h₀", 2.0, 4.5, 0.5, state.height, v => {
      state.height = v; render();
    }, v => fmt(v, 1));

    const conds = el("fieldset", null, "study-conditions");
    conds.append(el("legend", "实验条件"));
    const breakChk = makeCheck("打破平行（倾斜上轨）", state.breakParallel, v => { state.breakParallel = v; render(); });
    const sliceChk = makeCheck("显示水平等宽条带（卡瓦列里切分）", state.showSlices, v => { state.showSlices = v; render(); });
    conds.append(breakChk.node, sliceChk.node);

    const actions = el("div", null, "study-controls k9-bar");
    actions.append(
      makeButton("归正顶点 (s=0)", () => { state.shift = 0; shiftSlider.set(0); render(); }),
      makeButton("拉到右侧极限", () => { state.shift = 3.6; shiftSlider.set(3.6); render(); }),
      makeButton("复位", () => restore({}))
    );

    const fig = makeFigure("0 0 560 275", "拉窗帘等积变形画板");
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["base", "底边 a"],
      ["h", "当前垂直高 h"],
      ["area", "当前面积 S"],
      ["delta", "相对初始面积变化"]
    ]);
    const feedback = makeFeedback();

    // Coordinate mapping: x in [-5.5, 7.5] -> [35, 525], y in [-0.8, 5.8] -> [242, 22]
    const ox = 210, oy = 228, scale = 36;
    const toPx = (x, y) => [ox + x * scale, oy - y * scale];
    const fromPxX = px => (px - ox) / scale;
    const railSlope = () => (state.breakParallel ? 0.34 : 0);
    const railY = x => clamp(state.height + railSlope() * x, 0.8, 5.6);

    function handleCoords() {
      const hx = state.shape === "triangle" ? state.base / 2 + state.shift : state.shift + state.base / 2;
      const hy = railY(state.shift);
      return [hx, hy];
    }

    attachSvgDrag(fig.svg, (px, py) => {
      const [hx, hy] = handleCoords();
      const [sx, sy] = toPx(hx, hy);
      return Math.hypot(px - sx, py - sy) < 28 ? {token:"top",x:sx,y:sy} : null;
    }, (_, px) => {
      const wx = fromPxX(px);
      state.shift = round(clamp(wx - state.base / 2, -4.0, 4.0), 2);
      shiftSlider.set(state.shift);
      render();
    });

    function render() {
      const frag = document.createDocumentFragment();
      // Subtle grid
      for (let gx = -5; gx <= 9; gx++) {
        const [x] = toPx(gx, 0);
        frag.append(svgEl("line", { x1: x, y1: 16, x2: x, y2: 256, stroke: PALETTE.rule, "stroke-width": gx === 0 ? 1.1 : 0.7 }));
      }
      for (let gy = 0; gy <= 5; gy++) {
        const [, y] = toPx(0, gy);
        frag.append(svgEl("line", { x1: 18, y1: y, x2: 542, y2: y, stroke: PALETTE.rule, "stroke-width": gy === 0 ? 1.5 : 0.7 }));
      }

      const a = state.base;
      const h0 = state.height;
      const s = state.shift;
      const slope = railSlope();
      const hCur = railY(s);

      // Top rail line
      const railColor = state.breakParallel ? PALETTE.vermilion : PALETTE.emerald;
      const [rx1, ry1] = toPx(-5.2, clamp(h0 + slope * (-5.2 - a / 2), 0.3, 6.2));
      const [rx2, ry2] = toPx(9.2, clamp(h0 + slope * (9.2 - a / 2), 0.3, 6.2));
      // Better: rail passes through (a/2 + s, h0 + slope * s) with slope
      const yAt = x => h0 + slope * (x - a / 2);
      const [r1x, r1y] = toPx(-5.2, yAt(-5.2));
      const [r2x, r2y] = toPx(9.2, yAt(9.2));
      frag.append(svgEl("line", {
        x1: r1x, y1: r1y, x2: r2x, y2: r2y,
        stroke: railColor, "stroke-width": 1.8, "stroke-dasharray": "6 4"
      }));
      frag.append(svgEl("text", {
        x: 534, y: clamp(r2y - 7, 24, 210), "text-anchor": "end",
        fill: railColor, "font-size": 12, "font-weight": 650
      }, state.breakParallel ? "上轨已倾斜（不平行）" : "上轨与底边平行"));

      // Base rail
      const [bx1, by1] = toPx(-5.2, 0);
      const [bx2, by2] = toPx(9.2, 0);
      frag.append(svgEl("line", { x1: bx1, y1: by1, x2: bx2, y2: by2, stroke: PALETTE.ink, "stroke-width": 1.6 }));

      // Ghost original shape (s = 0)
      const ghostPts = state.shape === "triangle"
        ? [[0, 0], [a, 0], [a / 2, h0]]
        : [[0, 0], [a, 0], [a, h0], [0, h0]];
      frag.append(svgEl("polygon", {
        points: ghostPts.map(([x, y]) => toPx(x, y).join(",")).join(" "),
        fill: "none", stroke: PALETTE.muted, "stroke-width": 1.2, "stroke-dasharray": "4 4", "stroke-opacity": 0.65
      }));

      // Active sheared shape
      let activePts;
      let areaCur;
      let areaInit;
      if (state.shape === "triangle") {
        const apexX = a / 2 + s;
        const apexY = hCur;
        activePts = [[0, 0], [a, 0], [apexX, apexY]];
        areaCur = 0.5 * a * apexY;
        areaInit = 0.5 * a * h0;
      } else {
        // Parallelogram: top edge stays horizontal length a at height hCur (parallel rail) or moves vertically to hCur if broken
        const topLeftX = s;
        const topRightX = s + a;
        const topY = hCur;
        activePts = [[0, 0], [a, 0], [topRightX, topY], [topLeftX, topY]];
        areaCur = a * topY;
        areaInit = a * h0;
      }

      // Optional horizontal slices
      if (state.showSlices) {
        const slices = 10;
        for (let i = 0; i < slices; i++) {
          const t0 = i / slices, t1 = (i + 1) / slices;
          const y0 = hCur * t0, y1 = hCur * t1;
          let xl0, xr0, xl1, xr1;
          if (state.shape === "triangle") {
            const ax = a / 2 + s;
            xl0 = ax * t0; xr0 = a + (ax - a) * t0;
            xl1 = ax * t1; xr1 = a + (ax - a) * t1;
          } else {
            xl0 = s * t0; xr0 = a + s * t0;
            xl1 = s * t1; xr1 = a + s * t1;
          }
          const poly = [toPx(xl0, y0), toPx(xr0, y0), toPx(xr1, y1), toPx(xl1, y1)];
          frag.append(svgEl("polygon", {
            points: poly.map(p => p.join(",")).join(" "),
            fill: i % 2 === 0 ? "rgba(26, 66, 154, 0.14)" : "rgba(26, 66, 154, 0.06)",
            stroke: "rgba(26, 66, 154, 0.28)", "stroke-width": 0.7
          }));
        }
      }

      const shapeStroke = state.breakParallel && Math.abs(areaCur - areaInit) > 0.01 ? PALETTE.vermilion : PALETTE.blue;
      frag.append(svgEl("polygon", {
        points: activePts.map(([x, y]) => toPx(x, y).join(",")).join(" "),
        fill: state.showSlices ? "none" : (state.breakParallel ? "rgba(200, 62, 55, 0.12)" : "rgba(26, 66, 154, 0.12)"),
        stroke: shapeStroke, "stroke-width": 2.3, "stroke-linejoin": "round"
      }));

      // Emphasize fixed base AB
      const [aPx, aPy] = toPx(0, 0);
      const [bPx, bPy] = toPx(a, 0);
      frag.append(svgEl("line", { x1: aPx, y1: aPy, x2: bPx, y2: bPy, stroke: PALETTE.ink, "stroke-width": 3.4 }));
      frag.append(svgEl("text", { x: (aPx + bPx) / 2, y: aPy + 18, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 13, "font-weight": 700 }, `底 a = ${fmt(a, 1)}`));

      // Altitude drop line
      const [hx, hy] = handleCoords();
      const [topPx, topPy] = toPx(hx, hy);
      const [footPx, footPy] = toPx(hx, 0);
      frag.append(svgEl("line", {
        x1: topPx, y1: topPy, x2: footPx, y2: footPy,
        stroke: railColor, "stroke-width": 1.6, "stroke-dasharray": "4 3"
      }));
      // Right angle mark
      frag.append(svgEl("polyline", {
        points: `${footPx + 8},${footPy} ${footPx + 8},${footPy - 8} ${footPx},${footPy - 8}`,
        fill: "none", stroke: railColor, "stroke-width": 1.2
      }));
      frag.append(svgEl("text", {
        x: topPx + 10, y: (topPy + footPy) / 2 + 4,
        fill: railColor, "font-size": 12.5, "font-weight": 700
      }, `h = ${fmt(hCur, 2)}`));

      // Draggable handle
      frag.append(svgEl("circle", {
        cx: topPx, cy: topPy, r: 9.5,
        fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 2,
        class: "k9-drag"
      }));
      frag.append(svgEl("text", {
        x: topPx, y: topPy - 14, "text-anchor": "middle",
        fill: PALETTE.ink, "font-size": 12, "font-weight": 700
      }, "拖动"));

      fig.svg.replaceChildren(frag);

      const diff = areaCur - areaInit;
      const conserved = Math.abs(diff) < 1e-6;
      metrics.items.base.set(fmt(a, 1));
      metrics.items.h.set(fmt(hCur, 2), conserved ? "ok" : "warn");
      metrics.items.area.set(fmt(areaCur, 2), conserved ? "ok" : "warn");
      metrics.items.delta.set(conserved ? "0（面积守恒）" : `${diff > 0 ? "+" : ""}${fmt(diff, 2)}（守恒破坏）`, conserved ? "ok" : "warn");

      formula.textContent = state.shape === "triangle"
        ? `\\(S = \\frac{1}{2}ah = \\frac{1}{2}\\times ${fmt(a, 1)}\\times ${fmt(hCur, 2)} = ${fmt(areaCur, 2)}\\)（初始 \\(S_0 = ${fmt(areaInit, 2)}\\)）`
        : `\\(S = ah = ${fmt(a, 1)}\\times ${fmt(hCur, 2)} = ${fmt(areaCur, 2)}\\)（初始 \\(S_0 = ${fmt(areaInit, 2)}\\)）`;

      if (!state.breakParallel) {
        feedback.dataset.outcome = "pass";
        feedback.textContent = "上轨与底边平行，无论怎样水平拉动顶部，每一层水平切条的宽度不变、总高 h 恒定，面积严格守恒。";
      } else if (conserved) {
        feedback.dataset.outcome = "fail";
        feedback.textContent = "已打破平行！现在拖动黄色顶点或滑动 s，观察高度 h 改变如何立刻破坏等积性。";
      } else {
        feedback.dataset.outcome = "fail";
        feedback.textContent = `反例触发：上轨不再平行，高 h 从 ${fmt(h0, 2)} 变为 ${fmt(hCur, 2)}，面积变化了 ${diff > 0 ? "+" : ""}${fmt(diff, 2)}。平行线等距是拉窗帘等积的必要前提！`;
      }
      fig.caption.textContent = "在图上直接左右拖动黄色圆点，或配合滑块与“打破平行”开关检验等积条件。";
    }

    function restore(saved = {}) {
      state = {
        shape: saved.shape === "parallelogram" ? "parallelogram" : "triangle",
        shift: clamp(Number.isFinite(saved.shift) ? saved.shift : 1.5, -4, 4),
        base: clamp(Number.isFinite(saved.base) ? saved.base : 4.0, 2, 6.5),
        height: clamp(Number.isFinite(saved.height) ? saved.height : 3.5, 2, 4.5),
        breakParallel: Boolean(saved.breakParallel),
        showSlices: saved.showSlices !== undefined ? Boolean(saved.showSlices) : true
      };
      shapeTabs.set(state.shape);
      shiftSlider.set(state.shift);
      baseSlider.set(state.base);
      heightSlider.set(state.height);
      breakChk.set(state.breakParallel);
      sliceChk.set(state.showSlices);
      render();
    }

    const sliders = el("div", null, "k9-sliders");
    sliders.append(shiftSlider.node, baseSlider.node, heightSlider.node);
    node.append(shapeTabs.node, sliders, conds, actions, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      snapshot: () => ({ ...state }),
      restore
    };
  }

  // =========================================================================
  // LAB 3: pi-wheel (p6a/pi-wheel-and-circle-slicing)
  // =========================================================================
  function createPiWheelLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = { mode: "roll", d: 1.4, t: 0.72, n: 16, spread: 1 };
    let rafId = 0;

    const modeTabs = makeToggleGroup([
      ["roll", "滚轮测周长（C / d = π）"],
      ["slice", "扇形切拼面积（化圆为方）"]
    ], v => {
      pause();
      state.mode = v;
      syncUI();
      render();
    });

    const dSlider = makeSlider("圆直径 d", 0.8, 2.2, 0.1, state.d, v => { state.d = v; render(); }, v => fmt(v, 1));
    const tSlider = makeSlider("滚动圈数进度 t", 0, 1, 0.01, state.t, v => { pause(); state.t = v; render(); }, v => `${Math.round(v * 100)}%`);
    const nSlider = makeSlider("扇形等分数 n（偶数）", 4, 128, 2, state.n, v => {
      state.n = Math.max(4, Math.round(v / 2) * 2);
      nSlider.set(state.n);
      render();
    }, v => `${v} 份`);
    const spreadSlider = makeSlider("切拼展开进度", 0, 1, 0.02, state.spread, v => { state.spread = v; render(); }, v => `${Math.round(v * 100)}%`);

    const rollControls = el("div", null, "study-controls k9-bar");
    const playBtn = makeButton("滚动演示", () => (rafId ? pause() : startRoll()));
    rollControls.append(
      playBtn,
      makeButton("滚满一圈 (t=1)", () => { pause(); state.t = 1; tSlider.set(1); render(); }),
      makeButton("回到起点", () => { pause(); state.t = 0; tSlider.set(0); render(); })
    );

    const sliceControls = el("div", null, "study-controls k9-bar");
    for (const preset of [4, 8, 16, 32, 64, 128]) {
      sliceControls.append(makeButton(`n = ${preset}`, () => {
        state.n = preset; state.spread = 1;
        nSlider.set(preset); spreadSlider.set(1); render();
      }));
    }

    const sliderBox = el("div", null, "k9-sliders");
    const fig = makeFigure("0 0 560 275", "圆周率滚轮与扇形切拼演示图");
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["m1", "直径 / 等分数"],
      ["m2", "展开弧长 / 拼图底"],
      ["m3", "比值 / 近似高"],
      ["m4", "关键结论"]
    ]);
    const feedback = makeFeedback();

    function pause() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      playBtn.textContent = "滚动演示";
      playBtn.setAttribute("aria-pressed", "false");
    }

    function startRoll() {
      if (state.t >= 0.999) state.t = 0;
      playBtn.textContent = "暂停滚动";
      playBtn.setAttribute("aria-pressed", "true");
      let last = performance.now();
      const tick = now => {
        const dt = (now - last) / 1000;
        last = now;
        state.t = clamp(state.t + dt * 0.28, 0, 1);
        tSlider.set(state.t);
        render();
        if (state.t >= 1) { pause(); return; }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    // Pointer drag on wheel in roll mode
    const rollOriginX = 68;
    const rollAxisY = 212;
    const rollScaleForD = () => Math.min(126, 400 / (Math.PI * state.d));

    attachSvgDrag(fig.svg, (px, py) => {
      if (state.mode !== "roll") return null;
      const pxPerUnit = rollScaleForD();
      const rPx = (state.d / 2) * pxPerUnit;
      const cx = rollOriginX + state.t * Math.PI * state.d * pxPerUnit;
      const cy = rollAxisY - rPx;
      return Math.hypot(px - cx, py - cy) <= rPx + 18 ? {token:"wheel",x:cx,y:cy} : null;
    }, (_, px) => {
      pause();
      const pxPerUnit = rollScaleForD();
      const totalPx = Math.PI * state.d * pxPerUnit;
      state.t = round(clamp((px - rollOriginX) / totalPx, 0, 1), 3);
      tSlider.set(state.t);
      render();
    });

    function syncUI() {
      modeTabs.set(state.mode);
      sliderBox.replaceChildren();
      if (state.mode === "roll") {
        sliderBox.append(dSlider.node, tSlider.node);
        rollControls.hidden = false;
        sliceControls.hidden = true;
      } else {
        sliderBox.append(nSlider.node, spreadSlider.node);
        rollControls.hidden = true;
        sliceControls.hidden = false;
      }
    }

    function renderRoll(frag) {
      const pxPerUnit = rollScaleForD();
      const d = state.d;
      const rPx = (d / 2) * pxPerUnit;
      const arcDist = state.t * Math.PI * d;
      const cx = rollOriginX + arcDist * pxPerUnit;
      const cy = rollAxisY - rPx;

      // Ground axis
      frag.append(svgEl("line", { x1: 30, y1: rollAxisY, x2: 536, y2: rollAxisY, stroke: PALETTE.ink, "stroke-width": 1.6 }));
      // Multiples of d ticks: 0, 1d, 2d, 3d, pi*d
      for (let k = 0; k <= 3; k++) {
        const tx = rollOriginX + k * d * pxPerUnit;
        frag.append(svgEl("line", { x1: tx, y1: rollAxisY - 6, x2: tx, y2: rollAxisY + 6, stroke: PALETTE.muted, "stroke-width": 1.3 }));
        frag.append(svgEl("text", { x: tx, y: rollAxisY + 22, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 12 }, k === 0 ? "0" : `${k}d`));
      }
      const piX = rollOriginX + Math.PI * d * pxPerUnit;
      frag.append(svgEl("line", { x1: piX, y1: 28, x2: piX, y2: rollAxisY + 10, stroke: PALETTE.emerald, "stroke-width": 1.5, "stroke-dasharray": "4 4" }));
      frag.append(svgEl("text", { x: piX, y: rollAxisY + 38, "text-anchor": "middle", fill: PALETTE.emerald, "font-size": 12.5, "font-weight": 700 }, "πd ≈ 3.1416d"));

      // Unrolled arc ribbon on ground
      frag.append(svgEl("line", {
        x1: rollOriginX, y1: rollAxisY, x2: cx, y2: rollAxisY,
        stroke: state.t >= 0.995 ? PALETTE.emerald : PALETTE.blue, "stroke-width": 5, "stroke-linecap": "round"
      }));

      // Wheel body
      frag.append(svgEl("circle", {
        cx, cy, r: rPx, fill: PALETTE.blueSoft, "fill-opacity": 0.6,
        stroke: PALETTE.blue, "stroke-width": 2.2, class: "k9-drag"
      }));

      // Spokes rotating clockwise by 2*pi*t
      const theta = 2 * Math.PI * state.t;
      for (let i = 0; i < 6; i++) {
        const ang = Math.PI / 2 + theta + (i * Math.PI) / 3;
        frag.append(svgEl("line", {
          x1: cx, y1: cy, x2: cx + rPx * Math.cos(ang), y2: cy + rPx * Math.sin(ang),
          stroke: PALETTE.blue, "stroke-opacity": 0.35, "stroke-width": 1.1
        }));
      }
      // Highlight remaining unrolled arc on rim in bold
      const contactX = cx + rPx * Math.cos(Math.PI / 2 + theta);
      const contactY = cy + rPx * Math.sin(Math.PI / 2 + theta);
      frag.append(svgEl("line", { x1: cx, y1: cy, x2: contactX, y2: contactY, stroke: PALETTE.ink, "stroke-width": 2 }));
      frag.append(svgEl("circle", { cx, cy, r: 4, fill: PALETTE.ink }));
      frag.append(svgEl("circle", { cx: contactX, cy: contactY, r: 6.5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.8 }));

      // Diameter dimension bar inside wheel
      frag.append(svgEl("text", {
        x: cx, y: cy - rPx - 10, "text-anchor": "middle",
        fill: PALETTE.blue, "font-size": 12.5, "font-weight": 700
      }, `拖动滚轮 · 直径 d = ${fmt(d, 1)}`));

      const ratio = arcDist / d;
      metrics.items.m1.set(`d = ${fmt(d, 1)}`);
      metrics.items.m2.set(`s = ${fmt(arcDist, 3)}`);
      metrics.items.m3.set(`s / d = ${fmt(ratio, 4)}`, state.t >= 0.995 ? "ok" : "");
      metrics.items.m4.set(state.t >= 0.995 ? "满一圈：C/d = π" : `已滚动 ${Math.round(state.t * 100)}%`, state.t >= 0.995 ? "ok" : "");

      formula.textContent = `\\(s = ${fmt(state.t, 2)}\\cdot\\pi d \\approx ${fmt(arcDist, 3)}\\quad\\Longrightarrow\\quad \\frac{s}{d} \\approx ${fmt(ratio, 4)}\\xrightarrow{t=1}\\pi\\approx 3.1416\\)`;
      feedback.dataset.outcome = state.t >= 0.995 ? "pass" : "";
      if (state.t < 0.995) delete feedback.dataset.outcome;
      feedback.textContent = state.t >= 0.995
        ? `无论把直径 d 调到多大，滚满一圈的周长与直径之比 C/d 恒为同一个无理数 π ≈ 3.14159！`
        : "左右拖动圆轮或滑块滚满一整圈，观察落点与 3d 刻度线的微小超距。";
      fig.caption.textContent = "标在轮缘上的铬黄标记点从 0 点出发，滚满一圈后刚好回到地面并落在 πd 处。";
    }

    function renderSlice(frag) {
      const n = state.n;
      const half = n / 2;
      const dTheta = (2 * Math.PI) / n;
      const R = 74;
      const leftCx = 104, leftCy = 136;

      // Left: circle partitioned into n sectors
      for (let i = 0; i < n; i++) {
        const a0 = -Math.PI / 2 + i * dTheta;
        const a1 = a0 + dTheta;
        const x0 = leftCx + R * Math.cos(a0), y0 = leftCy + R * Math.sin(a0);
        const x1 = leftCx + R * Math.cos(a1), y1 = leftCy + R * Math.sin(a1);
        const upper = i < half;
        const path = `M ${leftCx} ${leftCy} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`;
        frag.append(svgEl("path", {
          d: path,
          fill: upper ? PALETTE.blueSoft : PALETTE.yellowSoft,
          stroke: upper ? PALETTE.blue : "#B58600",
          "stroke-width": n > 48 ? 0.5 : 1
        }));
      }
      frag.append(svgEl("text", { x: leftCx, y: 238, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 12.5, "font-weight": 650 }, `原圆分成 ${n} 份`));

      // Right: interleaved sectors forming approximate pi*r x r rectangle
      const r2 = 76;
      const chord = 2 * r2 * Math.sin(dTheta / 2);
      const baseLen = half * chord;
      const rectW = Math.PI * r2;
      const startX = 236 + (292 - rectW) / 2;
      const topY = 92;
      const botY = topY + r2;
      const sep = (1 - state.spread) * 26;

      // Target pi*r x r dashed rectangle
      frag.append(svgEl("rect", {
        x: startX, y: topY, width: rectW, height: r2,
        fill: "none", stroke: PALETTE.emerald, "stroke-width": 1.6, "stroke-dasharray": "5 4"
      }));

      // Lower half (point up, arcs along bottom)
      for (let i = 0; i < half; i++) {
        const tipX = startX + (i + 0.5) * chord;
        const tipY = topY + sep;
        const aLeft = Math.PI / 2 - dTheta / 2;
        const aRight = Math.PI / 2 + dTheta / 2;
        const lx = tipX + r2 * Math.cos(aRight), ly = tipY + r2 * Math.sin(aRight);
        const rx = tipX + r2 * Math.cos(aLeft), ry = tipY + r2 * Math.sin(aLeft);
        const dPath = `M ${tipX.toFixed(2)} ${tipY.toFixed(2)} L ${rx.toFixed(2)} ${ry.toFixed(2)} A ${r2} ${r2} 0 0 1 ${lx.toFixed(2)} ${ly.toFixed(2)} Z`;
        frag.append(svgEl("path", {
          d: dPath, fill: PALETTE.yellowSoft, stroke: "#B58600", "stroke-width": n > 48 ? 0.45 : 0.9
        }));
      }
      // Upper half (point down, arcs along top, offset by half chord)
      for (let i = 0; i < half; i++) {
        const tipX = startX + (i + 1) * chord;
        const tipY = botY - sep;
        const aLeft = -Math.PI / 2 - dTheta / 2;
        const aRight = -Math.PI / 2 + dTheta / 2;
        const lx = tipX + r2 * Math.cos(aLeft), ly = tipY + r2 * Math.sin(aLeft);
        const rx = tipX + r2 * Math.cos(aRight), ry = tipY + r2 * Math.sin(aRight);
        const dPath = `M ${tipX.toFixed(2)} ${tipY.toFixed(2)} L ${lx.toFixed(2)} ${ly.toFixed(2)} A ${r2} ${r2} 0 0 1 ${rx.toFixed(2)} ${ry.toFixed(2)} Z`;
        frag.append(svgEl("path", {
          d: dPath, fill: PALETTE.blueSoft, stroke: PALETTE.blue, "stroke-width": n > 48 ? 0.45 : 0.9
        }));
      }

      // Dimension callouts
      frag.append(svgEl("text", { x: startX + rectW / 2, y: topY - 22, "text-anchor": "middle", fill: PALETTE.emerald, "font-size": 12.5, "font-weight": 700 }, "上沿弧长和 = πr"));
      frag.append(svgEl("text", { x: startX + rectW + 10, y: (topY + botY) / 2 + 4, fill: PALETTE.ink, "font-size": 12.5, "font-weight": 700 }, "高 → r"));
      frag.append(svgEl("text", { x: startX + rectW / 2, y: 238, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 12 }, `单瓣圆心角 ${fmt(360 / n, 1)}° · 侧边倾角趋近 90°`));

      const effectiveH = Math.cos(dTheta / 2);
      const effectiveW = (n / 2) * Math.sin(dTheta / 2) * 2; // relative to r
      const sagittaPct = (1 - effectiveH) * 100;
      metrics.items.m1.set(`n = ${n} 份`);
      metrics.items.m2.set(`弦长总和 = ${fmt(effectiveW, 4)}r`);
      metrics.items.m3.set(`高 = ${fmt(effectiveH, 4)}r`);
      metrics.items.m4.set(`边缘弧凸误差 ${fmt(sagittaPct, 2)}%`, n >= 32 ? "ok" : "");

      formula.textContent = `\\(S_{\\text{圆}} = \\lim_{n\\to\\infty}\\left(\\text{半周长}\\times\\text{半径}\\right) = (\\pi r)\\cdot r = \\pi r^2\\)（当前 \\(\\frac{n}{2}\\cdot 2r\\sin\\frac{\\pi}{n}\\approx ${fmt(effectiveW, 4)}r\\)）`;
      feedback.dataset.outcome = n >= 32 ? "pass" : "";
      if (n < 32) delete feedback.dataset.outcome;
      feedback.textContent = n >= 32
        ? `当 n = ${n} 时，波浪状弧边几乎拉直为 πr，斜边倾角接近 90°，拼图面积清晰收敛为长方形面积 πr × r = πr²。`
        : `当前 n = ${n}，上下边界仍有明显波浪弧线且左右边略微倾斜；增大 n 观察拼图如何无限逼近 πr × r 矩形。`;
      fig.caption.textContent = "绿色虚线框为理想长方形 πr × r。尝试把 n 从 4 逐步增大到 128。";
    }

    function render() {
      const frag = document.createDocumentFragment();
      if (state.mode === "roll") renderRoll(frag);
      else renderSlice(frag);
      fig.svg.replaceChildren(frag);
    }

    function restore(saved = {}) {
      pause();
      state = {
        mode: saved.mode === "slice" ? "slice" : "roll",
        d: clamp(Number.isFinite(saved.d) ? saved.d : 1.4, 0.8, 2.2),
        t: clamp(Number.isFinite(saved.t) ? saved.t : 0.72, 0, 1),
        n: clamp(Number.isFinite(saved.n) ? Math.round(saved.n / 2) * 2 : 16, 4, 128),
        spread: clamp(Number.isFinite(saved.spread) ? saved.spread : 1, 0, 1)
      };
      dSlider.set(state.d);
      tSlider.set(state.t);
      nSlider.set(state.n);
      spreadSlider.set(state.spread);
      syncUI();
      render();
    }

    node.append(modeTabs.node, sliderBox, rollControls, sliceControls, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      pause,
      snapshot: () => ({ ...state }),
      restore
    };
  }

  // =========================================================================
  // LAB 4: chicken-rabbit (px/chicken-rabbit-balance)
  // =========================================================================
  function createChickenRabbitLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = { heads: 10, targetLegs: 28, rabbits: 0, liftTwo: false };

    const headsSlider = makeSlider("总头数 H", 4, 18, 1, state.heads, v => {
      state.heads = v;
      state.rabbits = clamp(state.rabbits, 0, v);
      const lo = 2 * v - 4, hi = 4 * v + 4;
      state.targetLegs = clamp(state.targetLegs, lo, hi);
      legsSlider.set(state.targetLegs, { min: lo, max: hi, step: 1 });
      rabbitSlider.set(state.rabbits, { min: 0, max: v, step: 1 });
      render();
    }, v => `${v} 只`);

    const legsSlider = makeSlider("目标总脚数 L", 16, 44, 1, state.targetLegs, v => {
      state.targetLegs = v; render();
    }, v => `${v} 只脚`);

    const rabbitSlider = makeSlider("当前替换出的兔数 r", 0, 10, 1, state.rabbits, v => {
      state.rabbits = v; render();
    }, v => `${v} 只兔`);

    const actionBar = el("div", null, "study-controls k9-bar");
    actionBar.append(
      makeButton("1只鸡换1只兔 (+2脚)", () => {
        if (state.rabbits < state.heads) { state.rabbits++; rabbitSlider.set(state.rabbits); render(); }
      }),
      makeButton("1只兔换1只鸡 (-2脚)", () => {
        if (state.rabbits > 0) { state.rabbits--; rabbitSlider.set(state.rabbits); render(); }
      }),
      makeButton("全设为鸡 (r=0)", () => { state.rabbits = 0; rabbitSlider.set(0); render(); }),
      makeButton("对齐目标解", () => {
        const diff = state.targetLegs - 2 * state.heads;
        if (diff >= 0 && diff % 2 === 0 && diff / 2 <= state.heads) {
          state.rabbits = diff / 2;
          rabbitSlider.set(state.rabbits);
          render();
        }
      }),
      makeButton("测试无解反例 (奇数脚)", () => {
        state.heads = 10; state.targetLegs = 27; state.rabbits = 3;
        headsSlider.set(10);
        legsSlider.set(27, { min: 16, max: 44, step: 1 });
        rabbitSlider.set(3, { min: 0, max: 10, step: 1 });
        render();
      })
    );

    const conds = el("fieldset", null, "study-conditions");
    conds.append(el("legend", "视觉解法"));
    const liftChk = makeCheck("全员抬起两只脚（每只鸡剩 0 脚着地，每只兔剩 2 脚着地）", state.liftTwo, v => {
      state.liftTwo = v; render();
    });
    conds.append(liftChk.node);

    const fig = makeFigure("0 0 560 280", "鸡兔同笼抬脚与天平替换图");
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["mix", "当前组合"],
      ["cur", "当前总脚数"],
      ["diff", "与目标脚数差"],
      ["verdict", "天平状态"]
    ]);
    const feedback = makeFeedback();

    function drawAnimal(frag, cx, cy, isRabbit, lifted) {
      if (!isRabbit) {
        // Minimalist geometric chicken
        frag.append(svgEl("ellipse", { cx, cy: cy - 6, rx: 10, ry: 7.5, fill: PALETTE.blueSoft, stroke: PALETTE.blue, "stroke-width": 1.4 }));
        frag.append(svgEl("circle", { cx: cx + 7, cy: cy - 13, r: 4.5, fill: PALETTE.blueSoft, stroke: PALETTE.blue, "stroke-width": 1.3 }));
        frag.append(svgEl("polygon", { points: `${cx + 11},${cy - 14} ${cx + 15},${cy - 12.5} ${cx + 11},${cy - 11}`, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 0.8 }));
        // 2 legs
        const legStroke = lifted ? PALETTE.ruleStrong : PALETTE.blue;
        const dash = lifted ? "2 2" : null;
        frag.append(svgEl("line", { x1: cx - 3, y1: cy + 1, x2: cx - 4, y2: lifted ? cy + 7 : cy + 13, stroke: legStroke, "stroke-width": 1.6, "stroke-dasharray": dash }));
        frag.append(svgEl("line", { x1: cx + 3, y1: cy + 1, x2: cx + 4, y2: lifted ? cy + 7 : cy + 13, stroke: legStroke, "stroke-width": 1.6, "stroke-dasharray": dash }));
      } else {
        // Minimalist geometric rabbit with ears
        frag.append(svgEl("ellipse", { cx: cx - 3, cy: cy - 22, rx: 2.3, ry: 6.5, fill: PALETTE.yellowSoft, stroke: "#B58600", "stroke-width": 1.2 }));
        frag.append(svgEl("ellipse", { cx: cx + 2, cy: cy - 22, rx: 2.3, ry: 6.5, fill: PALETTE.yellowSoft, stroke: "#B58600", "stroke-width": 1.2 }));
        frag.append(svgEl("ellipse", { cx, cy: cy - 7, rx: 11, ry: 8, fill: PALETTE.yellowSoft, stroke: "#B58600", "stroke-width": 1.4 }));
        // 4 legs (2 front lifted when liftTwo, 2 back always grounded)
        const liftedColor = lifted ? PALETTE.ruleStrong : "#B58600";
        const dash = lifted ? "2 2" : null;
        frag.append(svgEl("line", { x1: cx - 7, y1: cy + 1, x2: cx - 8, y2: cy + 13, stroke: "#B58600", "stroke-width": 1.8 }));
        frag.append(svgEl("line", { x1: cx - 2, y1: cy + 1, x2: cx - 2, y2: cy + 13, stroke: "#B58600", "stroke-width": 1.8 }));
        frag.append(svgEl("line", { x1: cx + 3, y1: cy + 1, x2: cx + 4, y2: lifted ? cy + 6 : cy + 13, stroke: liftedColor, "stroke-width": 1.6, "stroke-dasharray": dash }));
        frag.append(svgEl("line", { x1: cx + 8, y1: cy + 1, x2: cx + 9, y2: lifted ? cy + 6 : cy + 13, stroke: liftedColor, "stroke-width": 1.6, "stroke-dasharray": dash }));
      }
    }

    function render() {
      const H = state.heads;
      const r = state.rabbits;
      const c = H - r;
      const L = state.targetLegs;
      const curLegs = 2 * c + 4 * r;
      const diff = curLegs - L;
      const validTarget = L >= 2 * H && L <= 4 * H && (L - 2 * H) % 2 === 0;
      const groundedCur = state.liftTwo ? 2 * r : curLegs;
      const groundedTarget = state.liftTwo ? L - 2 * H : L;

      const frag = document.createDocumentFragment();
      // Animal corral box
      frag.append(svgEl("rect", {
        x: 16, y: 12, width: 528, height: 128, rx: 5,
        fill: "#F7FBF6", stroke: PALETTE.rule, "stroke-width": 1.1
      }));
      frag.append(svgEl("text", { x: 28, y: 31, fill: PALETTE.muted, "font-size": 12, "font-weight": 600 },
        state.liftTwo
          ? `抬脚模式：每只动物抬起 2 只脚（共抬走 ${2 * H} 只脚），地面还剩 ${groundedCur} 只兔脚`
          : `笼中 ${H} 个头：${c} 只鸡（群青，各 2 脚）+ ${r} 只兔（铬黄，各 4 脚）`
      ));

      const perRow = Math.min(9, H);
      const rows = Math.ceil(H / perRow);
      for (let i = 0; i < H; i++) {
        const row = Math.floor(i / perRow);
        const col = i % perRow;
        const countInRow = row === rows - 1 ? H - row * perRow : perRow;
        const spacing = Math.min(54, 490 / Math.max(1, countInRow));
        const sx = 280 - ((countInRow - 1) * spacing) / 2 + col * spacing;
        const sy = rows === 1 ? 86 : (row === 0 ? 68 : 114);
        drawAnimal(frag, sx, sy, i >= c, state.liftTwo);
      }

      // Balance scale in lower half
      const pivotX = 280, pivotY = 236;
      const tiltDeg = clamp(diff * -1.4, -15, 15);
      const tiltRad = (tiltDeg * Math.PI) / 180;
      const arm = 152;
      const lx = pivotX - arm * Math.cos(tiltRad);
      const ly = pivotY - arm * Math.sin(tiltRad);
      const rx = pivotX + arm * Math.cos(tiltRad);
      const ry = pivotY + arm * Math.sin(tiltRad);
      const beamColor = !validTarget ? PALETTE.vermilion : (diff === 0 ? PALETTE.emerald : PALETTE.blue);

      // Stand
      frag.append(svgEl("polygon", {
        points: `${pivotX - 18},268 ${pivotX + 18},268 ${pivotX},${pivotY}`,
        fill: PALETTE.blueSoft, stroke: PALETTE.ink, "stroke-width": 1.4
      }));
      // Beam
      frag.append(svgEl("line", { x1: lx, y1: ly, x2: rx, y2: ry, stroke: beamColor, "stroke-width": 4, "stroke-linecap": "round" }));
      frag.append(svgEl("circle", { cx: pivotX, cy: pivotY, r: 5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.5 }));

      // Left pan (current)
      frag.append(svgEl("rect", {
        x: lx - 68, y: ly - 44, width: 136, height: 38, rx: 4,
        fill: diff === 0 && validTarget ? PALETTE.emeraldSoft : PALETTE.paper,
        stroke: beamColor, "stroke-width": 1.6
      }));
      frag.append(svgEl("text", { x: lx, y: ly - 28, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 11 }, state.liftTwo ? "当前着地脚" : "当前总脚数"));
      frag.append(svgEl("text", { x: lx, y: ly - 12, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 15, "font-weight": 700 }, `${groundedCur} 只`));

      // Right pan (target)
      frag.append(svgEl("rect", {
        x: rx - 68, y: ry - 44, width: 136, height: 38, rx: 4,
        fill: !validTarget ? PALETTE.vermilionSoft : PALETTE.paper,
        stroke: !validTarget ? PALETTE.vermilion : PALETTE.ink, "stroke-width": 1.6
      }));
      frag.append(svgEl("text", { x: rx, y: ry - 28, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 11 }, state.liftTwo ? "目标剩脚 L - 2H" : "目标总脚数 L"));
      frag.append(svgEl("text", { x: rx, y: ry - 12, "text-anchor": "middle", fill: !validTarget ? PALETTE.vermilion : PALETTE.ink, "font-size": 15, "font-weight": 700 }, `${groundedTarget} 只`));

      fig.svg.replaceChildren(frag);

      metrics.items.mix.set(`${c} 鸡 / ${r} 兔`);
      metrics.items.cur.set(`${curLegs} 脚`);
      metrics.items.diff.set(diff === 0 ? "0" : `${diff > 0 ? "+" : ""}${diff}`, diff === 0 ? "ok" : "warn");
      metrics.items.verdict.set(!validTarget ? "目标无整数解" : (diff === 0 ? "天平平衡" : (diff < 0 ? "脚数偏少，需加兔" : "脚数偏多，需减兔")), !validTarget ? "warn" : (diff === 0 ? "ok" : ""));

      formula.textContent = state.liftTwo
        ? `抬脚模型：\\(L - 2H = ${L} - ${2 * H} = ${L - 2 * H}\\)，每只兔剩 2 脚 \\(\\Longrightarrow r = \\frac{${L - 2 * H}}{2}${validTarget ? ` = ${(L - 2 * H) / 2}` : "\\notin\\{0,\\dots,H\\}"}\\)`
        : `天平方程：\\(2c + 4r = 2(${c}) + 4(${r}) = ${curLegs}\\)（目标 \\(L = ${L}\\)；每把 1 只鸡换为兔，总脚数恰好 \\(+2\\)）`;

      if (!validTarget) {
        feedback.dataset.outcome = "fail";
        feedback.textContent = (L - 2 * H) % 2 !== 0
          ? `无解反例：2c + 4r = 2(c + 2r) 必为偶数，而目标总脚数 L = ${L} 是奇数，无论怎样替换都无法配平！`
          : `越界反例：${H} 只动物最少 ${2 * H} 只脚、最多 ${4 * H} 只脚，目标 L = ${L} 超出可行区间 [${2 * H}, ${4 * H}]。`;
      } else if (diff === 0) {
        feedback.dataset.outcome = "pass";
        feedback.textContent = `完全配平！鸡 ${c} 只、兔 ${r} 只，满足头数 ${c}+${r}=${H} 且脚数 2×${c}+4×${r}=${L}。`;
      } else {
        delete feedback.dataset.outcome;
        const need = Math.abs(diff) / 2;
        feedback.textContent = diff < 0
          ? `还少 ${-diff} 只脚。因为每把 1 只鸡换成兔多 2 只脚，还需再换 ${need} 只鸡为兔。`
          : `多出 ${diff} 只脚。需要把 ${need} 只兔换回鸡，每次减少 2 只脚。`;
      }
      fig.caption.textContent = "开启“全员抬起两只脚”可直接把二元问题压成一步除法：剩脚数 ÷ 2 = 兔数。";
    }

    function restore(saved = {}) {
      const H = clamp(Number.isFinite(saved.heads) ? Math.round(saved.heads) : 10, 4, 18);
      const lo = 2 * H - 4, hi = 4 * H + 4;
      state = {
        heads: H,
        targetLegs: clamp(Number.isFinite(saved.targetLegs) ? Math.round(saved.targetLegs) : 28, lo, hi),
        rabbits: clamp(Number.isFinite(saved.rabbits) ? Math.round(saved.rabbits) : 0, 0, H),
        liftTwo: Boolean(saved.liftTwo)
      };
      headsSlider.set(state.heads);
      legsSlider.set(state.targetLegs, { min: lo, max: hi, step: 1 });
      rabbitSlider.set(state.rabbits, { min: 0, max: H, step: 1 });
      liftChk.set(state.liftTwo);
      render();
    }

    const sliders = el("div", null, "k9-sliders");
    sliders.append(headsSlider.node, legsSlider.node, rabbitSlider.node);
    node.append(sliders, actionBar, conds, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      snapshot: () => ({ ...state }),
      restore
    };
  }

  // =========================================================================
  // LAB 5: cube-nets (p5b/cube-eleven-nets)
  // =========================================================================
  function createCubeNetsLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    const ROWS = 4, COLS = 5;

    const PRESETS = {
      "141-a": { label: "1-4-1 十字型（有效）", cells: [[0,1],[1,0],[1,1],[1,2],[1,3],[2,1]] },
      "231-a": { label: "2-3-1 型（有效）", cells: [[0,0],[0,1],[1,1],[1,2],[1,3],[2,2]] },
      "222":   { label: "2-2-2 阶梯型（有效）", cells: [[0,0],[0,1],[1,1],[1,2],[2,2],[2,3]] },
      "33":    { label: "3-3 型（有效）", cells: [[0,0],[0,1],[0,2],[1,2],[1,3],[1,4]] },
      "bad-tian": { label: "反例：田字格（重叠）", cells: [[0,1],[0,2],[1,1],[1,2],[1,3],[2,2]] },
      "bad-ao":   { label: "反例：凹字型（重叠）", cells: [[0,0],[0,2],[1,0],[1,1],[1,2],[1,3]] },
      "bad-line": { label: "反例：一字排开（绕圈重叠）", cells: [[1,0],[1,1],[1,2],[1,3],[1,4],[2,4]] }
    };

    let state = {
      grid: cellsToGrid(PRESETS["141-a"].cells),
      fold: 62,
      yaw: -36,
      pitch: 28
    };
    let rafId = 0;

    function cellsToGrid(cells) {
      const g = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
      for (const [r, c] of cells) {
        if (r >= 0 && r < ROWS && c >= 0 && c < COLS) g[r][c] = true;
      }
      return g;
    }

    const presetBar = el("div", null, "study-controls k9-bar");
    // Keep the default net in view even when only one preset fits on a phone.
    const presets = ["141-a","231-a","222","33","bad-tian","bad-ao","bad-line"].map(id => {
      const info = PRESETS[id];
      const button = makeButton(info.label, () => {
        pause();
        state.grid = cellsToGrid(info.cells);
        render();
      });
      presetBar.append(button);
      return {button, cells:info.cells};
    });

    const foldSlider = makeSlider("3D 折叠进度", 0, 100, 1, state.fold, v => {
      pause(); state.fold = v; render();
    }, v => `${v}%`);
    const yawSlider = makeSlider("水平旋转视角", -180, 180, 2, state.yaw, v => {
      state.yaw = v; render();
    }, v => `${v}°`);

    const animBar = el("div", null, "study-controls k9-bar");
    const foldAnimBtn = makeButton("播放折叠动画", () => (rafId ? pause() : startFoldAnim()));
    animBar.append(
      foldAnimBtn,
      makeButton("完全摊平 (0%)", () => { pause(); state.fold = 0; foldSlider.set(0); render(); }),
      makeButton("完全折合 (100%)", () => { pause(); state.fold = 100; foldSlider.set(100); render(); }),
      makeButton("清空网格", () => { pause(); state.grid = cellsToGrid([]); render(); })
    );

    const split = el("div", null, "k9-split");
    const gridWrap = el("div");
    const gridTitle = el("p", "点击 5×4 网格开关小正方形（选满 6 格）", "k9-metric-label");
    gridTitle.style.margin = "0 0 6px";
    const gridNode = el("div", null, "k9-net-grid");
    const cellButtons = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const btn = el("button", "", "k9-net-cell");
        btn.type = "button";
        btn.setAttribute("aria-label", `第 ${r + 1} 行第 ${c + 1} 列`);
        btn.addEventListener("click", () => {
          state.grid[r][c] = !state.grid[r][c];
          render();
        });
        gridNode.append(btn);
        cellButtons.push({ r, c, btn });
      }
    }
    gridWrap.append(gridTitle, gridNode);

    const fig = makeFigure("0 0 360 270", "正方体展开图 3D 折叠投影");
    split.append(gridWrap, fig.node);

    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["count", "已选面数"],
      ["conn", "连通性"],
      ["covered", "折合覆盖面数"],
      ["verdict", "展开图判定"]
    ]);
    const feedback = makeFeedback();

    function pause() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      foldAnimBtn.textContent = "播放折叠动画";
      foldAnimBtn.setAttribute("aria-pressed", "false");
    }

    function startFoldAnim() {
      let dir = state.fold >= 99 ? -1 : 1;
      foldAnimBtn.textContent = "暂停折叠";
      foldAnimBtn.setAttribute("aria-pressed", "true");
      let last = performance.now();
      const tick = now => {
        const dt = (now - last) / 1000;
        last = now;
        state.fold = clamp(state.fold + dir * dt * 48, 0, 100);
        foldSlider.set(Math.round(state.fold));
        render();
        if ((dir > 0 && state.fold >= 100) || (dir < 0 && state.fold <= 0)) {
          state.fold = Math.round(state.fold);
          foldSlider.set(state.fold);
          pause();
          return;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    // Drag to orbit 3D view
    let dragStart = null;
    attachSvgDrag(fig.svg, (px, py) => {
      dragStart = { px, py, yaw: state.yaw, pitch: state.pitch };
      return {token:"orbit"};
    }, (_, px, py) => {
      if (!dragStart) return;
      state.yaw = clamp(Math.round(dragStart.yaw + (px - dragStart.px) * 0.7), -180, 180);
      state.pitch = clamp(Math.round(dragStart.pitch + (py - dragStart.py) * 0.5), -70, 80);
      yawSlider.set(state.yaw);
      render();
    }, () => { dragStart = null; });

    const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
    const scale3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

    function analyzeAndFold(thetaRad) {
      const active = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (state.grid[r][c]) active.push([r, c]);
        }
      }
      if (!active.length) return { active, connected: false, faces: [], rootKey: null, conflicts: new Set(), covered: 0, oppositePairs: [] };

      // Pick root closest to centroid
      let avgR = 0, avgC = 0;
      for (const [r, c] of active) { avgR += r; avgC += c; }
      avgR /= active.length; avgC /= active.length;
      let root = active[0], bestD = Infinity;
      for (const cell of active) {
        const d = Math.hypot(cell[0] - avgR, cell[1] - avgC);
        if (d < bestD) { bestD = d; root = cell; }
      }
      const keyOf = (r, c) => `${r},${c}`;
      const activeSet = new Set(active.map(([r, c]) => keyOf(r, c)));

      function buildFold(angle) {
        const visited = new Map();
        const rootK = keyOf(root[0], root[1]);
        const queue = [{ r: root[0], c: root[1], center: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0], n: [0, 0, 1], idx: 1 }];
        visited.set(rootK, queue[0]);
        const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        let nextIdx = 2;
        while (queue.length) {
          const cur = queue.shift();
          for (const [dr, dc] of dirs) {
            const nr = cur.r + dr, nc = cur.c + dc;
            const nk = keyOf(nr, nc);
            if (!activeSet.has(nk) || visited.has(nk)) continue;
            const dir = add3(scale3(cur.u, dc), scale3(cur.v, dr));
            const hinge = add3(cur.center, scale3(dir, 0.5));
            const cosT = Math.cos(angle), sinT = Math.sin(angle);
            const dirPrime = add3(scale3(dir, cosT), scale3(cur.n, sinT));
            const nPrime = add3(scale3(dir, -sinT), scale3(cur.n, cosT));
            const center = add3(hinge, scale3(dirPrime, 0.5));
            let uPrime, vPrime;
            if (dc === 1) { uPrime = dirPrime; vPrime = cur.v; }
            else if (dc === -1) { uPrime = scale3(dirPrime, -1); vPrime = cur.v; }
            else if (dr === 1) { uPrime = cur.u; vPrime = dirPrime; }
            else { uPrime = cur.u; vPrime = scale3(dirPrime, -1); }
            const child = { r: nr, c: nc, center, u: uPrime, v: vPrime, n: nPrime, idx: nextIdx++ };
            visited.set(nk, child);
            queue.push(child);
          }
        }
        return Array.from(visited.values());
      }

      const facesFull = buildFold(Math.PI / 2);
      const connected = facesFull.length === active.length;
      const normalMap = new Map();
      const conflicts = new Set();
      for (const f of facesFull) {
        const nk = `${Math.round(f.n[0])},${Math.round(f.n[1])},${Math.round(f.n[2])}`;
        if (!normalMap.has(nk)) normalMap.set(nk, []);
        normalMap.get(nk).push(f);
      }
      for (const list of normalMap.values()) {
        if (list.length > 1) {
          for (const f of list) conflicts.add(keyOf(f.r, f.c));
        }
      }
      const oppositePairs = [];
      if (connected && active.length === 6 && conflicts.size === 0) {
        const seen = new Set();
        for (const [nk, list] of normalMap) {
          if (seen.has(nk)) continue;
          const parts = nk.split(",").map(Number);
          const oppKey = `${-parts[0]},${-parts[1]},${-parts[2]}`;
          if (normalMap.has(oppKey)) {
            seen.add(nk); seen.add(oppKey);
            oppositePairs.push([list[0].idx, normalMap.get(oppKey)[0].idx]);
          }
        }
      }
      const faces = buildFold(thetaRad);
      return {
        active,
        connected,
        faces,
        rootKey: keyOf(root[0], root[1]),
        conflicts,
        covered: normalMap.size,
        oppositePairs
      };
    }

    function detectFamily(active) {
      const rowCounts = Array(ROWS).fill(0);
      const colCounts = Array(COLS).fill(0);
      for (const [r, c] of active) { rowCounts[r]++; colCounts[c]++; }
      const rNonZero = rowCounts.filter(x => x > 0).sort((a, b) => b - a);
      const cNonZero = colCounts.filter(x => x > 0).sort((a, b) => b - a);
      const sigs = [rNonZero.join("-"), cNonZero.join("-")];
      if (sigs.includes("4-1-1")) return "1-4-1 型";
      if (sigs.includes("3-2-1")) return "2-3-1 型";
      if (sigs.includes("2-2-2")) return "2-2-2 型";
      if (sigs.includes("3-3")) return "3-3 型";
      return "有效正方体展开图";
    }

    function project3D(pt, yawDeg, pitchDeg, centerRef, scale) {
      const x = pt[0] - centerRef[0];
      const y = pt[1] - centerRef[1];
      const z = pt[2] - centerRef[2];
      const yr = (yawDeg * Math.PI) / 180;
      const pr = (pitchDeg * Math.PI) / 180;
      const x1 = x * Math.cos(yr) - y * Math.sin(yr);
      const y1 = x * Math.sin(yr) + y * Math.cos(yr);
      const z1 = z;
      const y2 = y1 * Math.cos(pr) - z1 * Math.sin(pr);
      const z2 = y1 * Math.sin(pr) + z1 * Math.cos(pr);
      return { sx: 180 + x1 * scale, sy: 145 - z2 * scale, depth: y2 };
    }

    function render() {
      const theta = (state.fold / 100) * (Math.PI / 2);
      const info = analyzeAndFold(theta);
      const idxMap = new Map();
      for (const f of info.faces) idxMap.set(`${f.r},${f.c}`, f.idx);

      for (const {button, cells} of presets) {
        const match = info.active.length === cells.length && cells.every(([r,c]) => state.grid[r][c]);
        if (button.getAttribute("aria-pressed") !== String(match)) button.setAttribute("aria-pressed",String(match));
      }
      for (const { r, c, btn } of cellButtons) {
        const k = `${r},${c}`;
        const on = state.grid[r][c];
        btn.setAttribute("aria-pressed", String(on));
        btn.textContent = on ? (idxMap.get(k) || "·") : "";
        btn.dataset.root = String(k === info.rootKey);
        btn.dataset.conflict = String(info.conflicts.has(k));
      }

      const frag = document.createDocumentFragment();
      if (!info.faces.length) {
        frag.append(svgEl("text", { x: 180, y: 138, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 13.5 }, "请选择展开图，或在网格里点选方格"));
      } else {
        // Compute centroid of current 3D folded shape for smooth framing
        let cx = 0, cy = 0, cz = 0;
        for (const f of info.faces) { cx += f.center[0]; cy += f.center[1]; cz += f.center[2]; }
        cx /= info.faces.length; cy /= info.faces.length; cz /= info.faces.length;
        const cRef = [cx, cy, cz];
        const scale = state.fold < 25 ? 46 : 62;

        const polys = info.faces.map(f => {
          const halfU = scale3(f.u, 0.49);
          const halfV = scale3(f.v, 0.49);
          const corners = [
            add3(add3(f.center, scale3(halfU, -1)), scale3(halfV, -1)),
            add3(add3(f.center, halfU), scale3(halfV, -1)),
            add3(add3(f.center, halfU), halfV),
            add3(add3(f.center, scale3(halfU, -1)), halfV)
          ];
          const proj = corners.map(p => project3D(p, state.yaw, state.pitch, cRef, scale));
          const cProj = project3D(f.center, state.yaw, state.pitch, cRef, scale);
          const avgDepth = proj.reduce((s, p) => s + p.depth, 0) / 4;
          const isConflict = info.conflicts.has(`${f.r},${f.c}`);
          const isRoot = `${f.r},${f.c}` === info.rootKey;
          return { f, proj, cProj, avgDepth, isConflict, isRoot };
        });

        // Painter's sort back to front
        polys.sort((a, b) => b.avgDepth - a.avgDepth);

        for (const item of polys) {
          const fill = item.isConflict
            ? "rgba(200, 62, 55, 0.48)"
            : item.isRoot
              ? "rgba(246, 195, 36, 0.45)"
              : "rgba(26, 66, 154, 0.24)";
          const stroke = item.isConflict ? PALETTE.vermilion : (item.isRoot ? "#B58600" : PALETTE.blue);
          frag.append(svgEl("polygon", {
            points: item.proj.map(p => `${p.sx.toFixed(1)},${p.sy.toFixed(1)}`).join(" "),
            fill, stroke, "stroke-width": 1.8, "stroke-linejoin": "round", class: "k9-drag"
          }));
          frag.append(svgEl("text", {
            x: item.cProj.sx, y: item.cProj.sy + 4.5, "text-anchor": "middle",
            fill: item.isConflict ? "#7E1B16" : PALETTE.ink, "font-size": 13, "font-weight": 700,
            "pointer-events": "none"
          }, String(item.f.idx)));
        }

        frag.append(svgEl("text", {
          x: 10, y: 20, fill: PALETTE.muted, "font-size": 11.5
        }, `拖动画面可 3D 旋转 · 折叠角 ${fmt(state.fold * 0.9, 0)}°`));
      }

      fig.svg.replaceChildren(frag);

      const n = info.active.length;
      const isValid = n === 6 && info.connected && info.conflicts.size === 0 && info.covered === 6;
      metrics.items.count.set(`${n} / 6 格`, n === 6 ? "ok" : "warn");
      metrics.items.conn.set(n === 0 ? "空" : (info.connected ? "整片连通" : "存在断开块"), info.connected && n > 0 ? "ok" : "warn");
      metrics.items.covered.set(`${info.covered} / 6 面`, info.covered === 6 && isValid ? "ok" : (info.conflicts.size ? "warn" : ""));

      if (isValid) {
        const fam = detectFamily(info.active);
        const oppText = info.oppositePairs.map(([a, b]) => `(${a},${b})`).join("、");
        metrics.items.verdict.set(`有效 · ${fam}`, "ok");
        formula.textContent = `判定：6 面连通且两两无重叠 \\(\\Longrightarrow\\) 属于「${fam}」；三组相对面编号：${oppText}`;
        feedback.dataset.outcome = "pass";
        feedback.textContent = `折叠成功！该展开图完美封闭为 6 个互不重叠的正方体面（${fam}），相对面配对为 ${oppText}。`;
      } else if (n !== 6) {
        metrics.items.verdict.set("面数不等于 6", "warn");
        formula.textContent = `当前选中 \\(${n}\\) 个小正方形，正方体必须恰好由 \\(6\\) 个连通正方形组成。`;
        feedback.dataset.outcome = "fail";
        feedback.textContent = n < 6 ? `还差 ${6 - n} 个面，点击空白格补全到 6 格。` : `多出了 ${n - 6} 个面，点击已选格去掉多余方块。`;
      } else if (!info.connected) {
        metrics.items.verdict.set("未连通", "warn");
        formula.textContent = "6 个面没有通过公共棱连成一整片，无法沿棱一次折叠成完整正方体。";
        feedback.dataset.outcome = "fail";
        feedback.textContent = "反例：存在孤立或仅顶点相接的方块，请确保全部 6 格沿公共边连成一体。";
      } else {
        const conflictIds = info.faces.filter(f => info.conflicts.has(`${f.r},${f.c}`)).map(f => f.idx);
        metrics.items.verdict.set("折叠重叠（无效）", "warn");
        formula.textContent = `反例：6 个面折合后仅覆盖 \\(${info.covered}\\) 个方向，编号 ${conflictIds.join("、")} 的面发生空间重叠！`;
        feedback.dataset.outcome = "fail";
        feedback.textContent = `无效展开图！朱红高亮的面（编号 ${conflictIds.join("、")}）在折到 90° 时撞到同一位置，留下 ${6 - info.covered} 个空面无法封口。`;
      }
      fig.caption.textContent = "拖动立体图可旋转视角。黄边格是底面，红色表示折叠时重叠的面。";
    }

    function restore(saved = {}) {
      pause();
      if (Array.isArray(saved.grid) && saved.grid.length === ROWS && saved.grid.every(r => Array.isArray(r) && r.length === COLS)) {
        state.grid = saved.grid.map(r => r.map(Boolean));
      } else {
        state.grid = cellsToGrid(PRESETS["141-a"].cells);
      }
      state.fold = clamp(Number.isFinite(saved.fold) ? saved.fold : 62, 0, 100);
      state.yaw = clamp(Number.isFinite(saved.yaw) ? saved.yaw : -36, -180, 180);
      state.pitch = clamp(Number.isFinite(saved.pitch) ? saved.pitch : 28, -70, 80);
      foldSlider.set(state.fold);
      yawSlider.set(state.yaw);
      render();
    }

    const sliders = el("div", null, "k9-sliders");
    sliders.append(foldSlider.node, yawSlider.node);
    node.append(presetBar, sliders, animBar, split, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      pause,
      snapshot: () => ({ grid: state.grid.map(r => r.slice()), fold: state.fold, yaw: state.yaw, pitch: state.pitch }),
      restore
    };
  }

  // =========================================================================
  // LAB 6: figurate-numbers (px/odd-squares-and-infinite-halving)
  // =========================================================================
  function createFigurateNumbersLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = { mode: "odd", n: 5, k: 5 };
    let timer = 0;

    const modeTabs = makeToggleGroup([
      ["odd", "L形奇数拼平方（1+3+5+…）"],
      ["halving", "无穷二分正方形（1/2+1/4+…）"]
    ], v => { pause(); state.mode = v; syncUI(); render(); });

    const nSlider = makeSlider("奇数层数 n", 1, 10, 1, state.n, v => { pause(); state.n = v; render(); }, v => `n = ${v}`);
    const kSlider = makeSlider("二分次数 k", 1, 10, 1, state.k, v => { pause(); state.k = v; render(); }, v => `k = ${v}`);

    const ctrlBar = el("div", null, "study-controls k9-bar");
    const playBtn = makeButton("逐层演示", () => (timer ? pause() : startAnim()));
    ctrlBar.append(
      makeButton("上一步 (-1)", () => {
        pause();
        if (state.mode === "odd") { state.n = clamp(state.n - 1, 1, 10); nSlider.set(state.n); }
        else { state.k = clamp(state.k - 1, 1, 10); kSlider.set(state.k); }
        render();
      }),
      makeButton("下一步 (+1)", () => {
        pause();
        if (state.mode === "odd") { state.n = clamp(state.n + 1, 1, 10); nSlider.set(state.n); }
        else { state.k = clamp(state.k + 1, 1, 10); kSlider.set(state.k); }
        render();
      }),
      playBtn,
      makeButton("复位", () => restore({ mode: state.mode, n: 5, k: 5 }))
    );

    const sliderBox = el("div", null, "k9-sliders");
    const fig = makeFigure("0 0 560 275", "数形结合：奇数平方与无穷二分正方形");
    const cornerX = 28, bottomY = 236, gridStep = 21;
    function cutAt(px, py) {
      let x=28, y=24, w=212, h=212;
      for(let step=1;step<=10;step++) {
        if(step%2) {w/=2; x+=w; if(px<x)return step;}
        else {h/=2; y+=h; if(py<y)return step;}
      }
      return 10;
    }
    attachSvgDrag(fig.svg, (x,y) => x>=cornerX-6 && x<=240+6 && y>=18 && y<=bottomY+6
      ? {token:state.mode} : null, (mode,x,y) => {
      pause();
      if(mode==="odd") {
        state.n=clamp(Math.round(Math.max(x-cornerX,bottomY-y)/gridStep),1,10);
        nSlider.set(state.n);
      } else {
        state.k=cutAt(x,y);
        kSlider.set(state.k);
      }
      render();
    });
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["step", "当前步数"],
      ["term", "最新新增项"],
      ["sum", "累计总和"],
      ["gap", "几何对照"]
    ]);
    const feedback = makeFeedback();

    function pause() {
      if (timer) clearInterval(timer);
      timer = 0;
      playBtn.textContent = "逐层演示";
      playBtn.setAttribute("aria-pressed", "false");
    }

    function startAnim() {
      if (state.mode === "odd" && state.n >= 10) { state.n = 1; nSlider.set(1); render(); }
      if (state.mode === "halving" && state.k >= 10) { state.k = 1; kSlider.set(1); render(); }
      playBtn.textContent = "暂停演示";
      playBtn.setAttribute("aria-pressed", "true");
      timer = setInterval(() => {
        if (state.mode === "odd") {
          if (state.n >= 10) { pause(); return; }
          state.n++; nSlider.set(state.n);
        } else {
          if (state.k >= 10) { pause(); return; }
          state.k++; kSlider.set(state.k);
        }
        render();
      }, 650);
    }

    function syncUI() {
      modeTabs.set(state.mode);
      sliderBox.replaceChildren(state.mode === "odd" ? nSlider.node : kSlider.node);
    }

    function renderOdd(frag) {
      const n = state.n;
      const maxSize = gridStep * 10, cell = gridStep;
      const ox = cornerX, oy = bottomY - n*cell;
      for(let i=0;i<=10;i++) {
        frag.append(svgEl("line",{x1:ox+i*cell,y1:bottomY-maxSize,x2:ox+i*cell,y2:bottomY,stroke:PALETTE.rule}),
          svgEl("line",{x1:ox,y1:bottomY-i*cell,x2:ox+maxSize,y2:bottomY-i*cell,stroke:PALETTE.rule}));
      }

      // Draw nested L-gnomons from k=1..n
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const layer = Math.max(r, c) + 1;
          const isOuter = layer === n;
          const fill = isOuter
            ? PALETTE.yellowSoft
            : (layer % 2 === 1 ? PALETTE.blueSoft : "#ECF3FD");
          const stroke = isOuter ? "#B58600" : PALETTE.blue;
          frag.append(svgEl("rect", {
            x: ox + c * cell, y: oy + (n - 1 - r) * cell,
            width: cell - 1, height: cell - 1, rx: 1.5,
            fill, stroke, "stroke-width": isOuter ? 1.5 : 0.9
          }));
        }
      }
      // Highlight border of (n-1)x(n-1) inner square
      if (n > 1) {
        const innerSize = (n - 1) * cell;
        frag.append(svgEl("rect", {
          x: ox, y: oy + cell, width: innerSize - 1, height: innerSize - 1,
          fill: "none", stroke: PALETTE.ink, "stroke-width": 1.8, "stroke-dasharray": "4 3"
        }));
      }
      frag.append(svgEl("text", { x: ox + maxSize / 2, y: 258, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 13, "font-weight": 700 }, `${n} × ${n} = ${n * n} 个单位方格`));

      // Right side: L-layer bar chart 1, 3, 5, ..., 2n-1
      frag.append(svgEl("circle",{cx:ox+n*cell,cy:oy,r:6,fill:PALETTE.yellow,stroke:PALETTE.ink,class:"k9-drag"}));
      const rx = 278, ry = 30, bw = 250;
      const rowH = Math.min(20, 200 / n);
      frag.append(svgEl("text", { x: rx, y: 20, fill: PALETTE.muted, "font-size": 12, "font-weight": 600 }, "每一层 L 形拐角恰好比上一层多 2 格："));
      for (let i = 1; i <= n; i++) {
        const oddVal = 2 * i - 1;
        const barW = (oddVal / (2 * 10 - 1)) * (bw - 42);
        const y = ry + (i - 1) * (rowH + 3);
        const isLast = i === n;
        frag.append(svgEl("rect", {
          x: rx, y, width: barW, height: Math.max(8, rowH - 2), rx: 2,
          fill: isLast ? PALETTE.yellow : PALETTE.blueSoft,
          stroke: isLast ? "#B58600" : PALETTE.blue, "stroke-width": 1
        }));
        frag.append(svgEl("text", {
          x: rx + barW + 6, y: y + Math.max(8, rowH - 2) * 0.78,
          fill: isLast ? PALETTE.ink : PALETTE.muted, "font-size": 11.5, "font-weight": isLast ? 700 : 500
        }, `第${i}层：${oddVal}`));
      }

      const terms = Array.from({ length: n }, (_, i) => 2 * i + 1).join(" + ");
      formula.textContent = `\\(${terms} = ${n}^2 = ${n * n}\\)`;
      metrics.items.step.set(`前 ${n} 个奇数`);
      metrics.items.term.set(`第 ${n} 个奇数 = ${2 * n - 1}`);
      metrics.items.sum.set(`${n * n}`, "ok");
      metrics.items.gap.set(`外框拆解：${n - 1} + ${n - 1} + 1 = ${2 * n - 1}`);
      feedback.dataset.outcome = "pass";
      feedback.textContent = `给 (${n - 1})×(${n - 1}) 正方形右侧补 ${n - 1} 格、上方补 ${n - 1} 格，再补右上角 1 格，共添 2×${n}-1 = ${2 * n - 1} 格，正好拼成 ${n}×${n} 正方形。`;
      fig.caption.textContent = "拖动右上角，加上或取下一层 L 形方格。边长从 n−1 增到 n 时，一层恰好增加 2n−1 格。";
    }

    function renderHalving(frag) {
      const k = state.k;
      const size = 212;
      const ox = 28, oy = 24;

      // Outer unit square
      frag.append(svgEl("rect", { x: ox, y: oy, width: size, height: size, fill: PALETTE.paper, stroke: PALETTE.ink, "stroke-width": 1.8 }));

      // Recursively split remaining rectangle (x, y, w, h)
      let x = ox, y = oy, w = size, h = size;
      for (let i = 1; i <= k; i++) {
        let sx, sy, sw, sh;
        if (i % 2 === 1) {
          // Vertical split: take left half
          sw = w / 2; sh = h; sx = x; sy = y;
          x += sw; w -= sw;
        } else {
          // Horizontal split: take top half
          sw = w; sh = h / 2; sx = x; sy = y;
          y += sh; h -= sh;
        }
        const fill = i % 2 === 1 ? PALETTE.blueSoft : PALETTE.emeraldSoft;
        const stroke = i % 2 === 1 ? PALETTE.blue : PALETTE.emerald;
        frag.append(svgEl("rect", { x: sx, y: sy, width: sw, height: sh, fill, stroke, "stroke-width": 1.1 }));
        if (sw >= 26 && sh >= 18) {
          frag.append(svgEl("text", {
            x: sx + sw / 2, y: sy + sh / 2 + 4, "text-anchor": "middle",
            fill: PALETTE.ink, "font-size": i <= 3 ? 13 : 10.5, "font-weight": 650
          }, `1/${1 << i}`));
        }
      }
      // Highlight remaining unshaded piece 1 / 2^k in chrome yellow
      frag.append(svgEl("rect", {
        x, y, width: Math.max(2, w), height: Math.max(2, h),
        fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.2
      }));
      frag.append(svgEl("text", { x: ox + size / 2, y: 258, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 12.5, "font-weight": 700 }, `单位正方形（面积 = 1），未涂色余角 = 1/${1 << k}`));

      // Right side: convergence gauge on [0, 1]
      const gx = 278, gy = 95, gw = 250;
      const denom = 1 << k;
      const numer = denom - 1;
      const ratio = numer / denom;
      frag.append(svgEl("text", { x: gx, y: 48, fill: PALETTE.ink, "font-size": 13, "font-weight": 700 }, "部分和逼近极限 1："));
      frag.append(svgEl("text", { x: gx, y: 70, fill: PALETTE.muted, "font-size": 12 }, `已涂色 = ${numer}/${denom} ≈ ${ratio.toFixed(5)}`));

      frag.append(svgEl("rect", { x: gx, y: gy, width: gw, height: 26, rx: 3, fill: PALETTE.yellowSoft, stroke: PALETTE.ink, "stroke-width": 1.3 }));
      frag.append(svgEl("rect", { x: gx, y: gy, width: gw * ratio, height: 26, rx: 2, fill: PALETTE.blue, "fill-opacity": 0.85 }));
      frag.append(svgEl("text", { x: gx, y: gy + 44, fill: PALETTE.muted, "font-size": 11.5 }, "0"));
      frag.append(svgEl("text", { x: gx + gw / 2, y: gy + 44, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 11.5 }, "1/2"));
      frag.append(svgEl("text", { x: gx + gw, y: gy + 44, "text-anchor": "end", fill: PALETTE.emerald, "font-size": 12, "font-weight": 700 }, "1（整块正方形）"));

      // Remaining gap callout
      frag.append(svgEl("rect", { x: gx, y: 162, width: gw, height: 68, rx: 4, fill: PALETTE.paper, stroke: PALETTE.rule }));
      frag.append(svgEl("text", { x: gx + 12, y: 185, fill: PALETTE.muted, "font-size": 12 }, "剩余未覆盖面积（铬黄小角）："));
      frag.append(svgEl("text", { x: gx + 12, y: 212, fill: PALETTE.ink, "font-size": 16, "font-weight": 700 }, `1 / 2^${k} = 1 / ${denom} ≈ ${(1 / denom).toFixed(5)}`));

      const shown = k <= 5
        ? Array.from({ length: k }, (_, i) => `\\frac{1}{${1 << (i + 1)}}`).join(" + ")
        : `\\frac{1}{2} + \\frac{1}{4} + \\cdots + \\frac{1}{${denom}}`;
      formula.textContent = `\\(${shown} = 1 - \\frac{1}{${denom}} = \\frac{${numer}}{${denom}} \\approx ${ratio.toFixed(5)}\\)`;
      metrics.items.step.set(`切分 ${k} 次`);
      metrics.items.term.set(`最新一块 = 1/${denom}`);
      metrics.items.sum.set(`${numer}/${denom}`, "ok");
      metrics.items.gap.set(`离 1 还差 1/${denom}`);
      feedback.dataset.outcome = "pass";
      feedback.textContent = `每次切分都把剩余空白面积折半：无论 k 取多大，总和都严格小于 1，但与 1 的差距 1/${denom} 可以任意缩小！`;
      fig.caption.textContent = "触碰不同色块，或向右下角拖，查看这块出现时的切分。每切一次，剩余面积减半。";
    }

    function render() {
      const frag = document.createDocumentFragment();
      if (state.mode === "odd") renderOdd(frag);
      else renderHalving(frag);
      fig.svg.replaceChildren(frag);
    }

    function restore(saved = {}) {
      pause();
      state = {
        mode: saved.mode === "halving" ? "halving" : "odd",
        n: clamp(Number.isFinite(saved.n) ? Math.round(saved.n) : 5, 1, 10),
        k: clamp(Number.isFinite(saved.k) ? Math.round(saved.k) : 5, 1, 10)
      };
      nSlider.set(state.n);
      kSlider.set(state.k);
      syncUI();
      render();
    }

    node.append(modeTabs.node, sliderBox, ctrlBar, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      pause,
      snapshot: () => ({ ...state }),
      restore
    };
  }

  // =========================================================================
  // LAB 7: congruence-ssa (j8a/ssa-counterexample)
  // =========================================================================
  function createCongruenceSsaLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = {
      mode: "SSA",
      angleA: 36,
      angleB: 54,
      sideA: 3.6,
      sideB: 5.0,
      sideC: 5.4,
      ssaView: "both",
      aaaScale: 1.28
    };

    const modeTabs = makeToggleGroup([
      ["SSA", "SSA（反例核心）"],
      ["SSS", "SSS"],
      ["SAS", "SAS"],
      ["ASA", "ASA"],
      ["AAS", "AAS"],
      ["AAA", "AAA（相似反例）"]
    ], v => { state.mode = v; syncUI(); render(); });

    const sAngleA = makeSlider("已知角 ∠A", 20, 120, 1, state.angleA, v => { state.angleA = v; render(); }, v => `${v}°`);
    const sAngleB = makeSlider("已知角 ∠B", 20, 120, 1, state.angleB, v => { state.angleB = v; render(); }, v => `${v}°`);
    const sSideA = makeSlider("对边 a = BC", 1.2, 6.8, 0.1, state.sideA, v => { state.sideA = v; render(); }, v => fmt(v, 1));
    const sSideB = makeSlider("邻边 b = AC", 2.5, 6.2, 0.1, state.sideB, v => { state.sideB = v; render(); }, v => fmt(v, 1));
    const sSideC = makeSlider("底边 c = AB", 2.2, 6.8, 0.1, state.sideC, v => { state.sideC = v; render(); }, v => fmt(v, 1));
    const sScale = makeSlider("相似缩放倍数 k", 0.55, 1.45, 0.05, state.aaaScale, v => { state.aaaScale = v; render(); }, v => `${fmt(v, 2)}×`);

    const ssaBar = el("div", null, "study-controls k9-bar");
    const ssaViewTabs = makeToggleGroup([
      ["both", "叠画双解反例"],
      ["acute", "仅看 ∠B₁ 为锐角的解"],
      ["obtuse", "仅看 ∠B₂ 为钝角的解"]
    ], v => { state.ssaView = v; ssaViewTabs.set(v); render(); });
    ssaBar.append(
      ssaViewTabs.node,
      makeButton("调到双解经典反例", () => {
        state.angleA = 36; state.sideB = 5.0; state.sideA = 3.6; state.ssaView = "both";
        syncValues(); render();
      }),
      makeButton("调到圆与射线相切", () => {
        const sine = Math.sin((state.angleA * Math.PI) / 180);
        if(state.sideB*sine<1.2)state.sideB=Math.ceil(12/sine)/10;
        state.sideA=state.sideB*sine;
        syncValues();
        render();
      })
    );

    const sliderBox = el("div", null, "k9-sliders");
    const fig = makeFigure("0 0 560 288", "三角形全等判定与 SSA 双解反例构造图");
    let grips=[];
    attachSvgDrag(fig.svg,(x,y)=>{
      const closest=grips.reduce((best,p)=>Math.hypot(x-p.x,y-p.y)<Math.hypot(x-best.x,y-best.y)?p:best,
        {x:Infinity,y:Infinity});
      return Math.hypot(x-closest.x,y-closest.y)<=20?{token:closest.edit,x:closest.x,y:closest.y}:null;
    },(edit,x,y,event)=>{
      if(event.type==="pointerdown")return;
      edit(x,y);
      syncValues();
      render();
    });
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["cond", "给定条件"],
      ["sols", "不同三角形个数"],
      ["detail", "关键几何量"],
      ["verdict", "全等判定结论"]
    ]);
    const feedback = makeFeedback();

    function syncValues() {
      sAngleA.set(state.angleA, { min: 20, max: state.mode === "SSA" ? 78 : 120, step: 1 });
      sAngleB.set(state.angleB);
      sSideA.set(state.sideA);
      sSideB.set(state.sideB);
      sSideC.set(state.sideC);
      sScale.set(state.aaaScale);
      ssaViewTabs.set(state.ssaView);
    }

    function syncUI() {
      modeTabs.set(state.mode);
      if (state.mode === "SSA" && state.angleA > 78) state.angleA = 36;
      syncValues();
      sliderBox.replaceChildren();
      ssaBar.hidden = state.mode !== "SSA";
      if (state.mode === "SSA") sliderBox.append(sAngleA.node, sSideB.node, sSideA.node);
      else if (state.mode === "SSS") sliderBox.append(sSideC.node, sSideB.node, sSideA.node);
      else if (state.mode === "SAS") sliderBox.append(sSideC.node, sSideB.node, sAngleA.node);
      else if (state.mode === "ASA") sliderBox.append(sSideC.node, sAngleA.node, sAngleB.node);
      else if (state.mode === "AAS") sliderBox.append(sAngleA.node, sAngleB.node, sSideA.node);
      else sliderBox.append(sAngleA.node, sAngleB.node, sScale.node);
    }

    function drawAngleArc(frag, vx, vy, a1, a2, r, color) {
      const x1 = vx + r * Math.cos(a1), y1 = vy - r * Math.sin(a1);
      const x2 = vx + r * Math.cos(a2), y2 = vy - r * Math.sin(a2);
      frag.append(svgEl("path", {
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        fill: "none", stroke: color, "stroke-width": 1.6
      }));
    }

    function render() {
      const frag = document.createDocumentFragment();
      const ox = state.mode==="SSA"?74:165, oy = 238, sc = 34;
      const toPx = (x, y) => [ox + x * sc, oy - y * sc];
      const rad = deg => (deg * Math.PI) / 180;
      const degrees=(dy,dx)=>Math.round(Math.atan2(dy,dx)*180/Math.PI);
      grips=[];
      const grip=(name,x,y,edit)=>grips.push({name,x,y,edit});
      const setBase=(x)=>{state.sideC=clamp(round((x-ox)/sc,1),2.2,6.8);};
      const setPolarSide=(x,y)=>{
        state.angleA=clamp(degrees(oy-y,x-ox),20,state.mode==="SSA"?78:120);
        state.sideB=clamp(round(Math.hypot(x-ox,oy-y)/sc,1),2.5,6.2);
      };
      const angleGrips=(bx)=>{
        const a=rad(state.angleA),b=rad(state.angleB);
        grip("angle-A",ox+38*Math.cos(a),oy-38*Math.sin(a),(x,y)=>{state.angleA=clamp(degrees(oy-y,x-ox),20,120);});
        grip("angle-B",bx-38*Math.cos(b),oy-38*Math.sin(b),(x,y)=>{state.angleB=clamp(degrees(oy-y,bx-x),20,120);});
      };
      const fitTriangle=(base,cx,cy)=>Math.min(sc,(536-ox)/Math.max(.1,base,cx),
        (ox-18)/Math.max(.1,-cx),(oy-28)/Math.max(.1,cy));

      if (state.mode === "SSA") {
        const A = rad(state.angleA);
        const b = state.sideB;
        const a = state.sideA;
        const cx = b * Math.cos(A), cy = b * Math.sin(A);
        const h = cy;

        // Base ray from A along +x
        const [ax, ay] = toPx(0, 0);
        const [rxEnd] = toPx(8.2, 0);
        frag.append(svgEl("line", { x1: ax, y1: ay, x2: rxEnd, y2: ay, stroke: PALETTE.muted, "stroke-width": 1.5, "stroke-dasharray": "5 4" }));
        // Altitude h from C
        const [cPx, cPy] = toPx(cx, cy);
        grip("C",cPx,cPy,setPolarSide);
        grip("radius",cPx+a*sc,cPy,(x,y)=>{
          const length=Math.hypot(x-cPx,y-cPy)/sc;
          state.sideA=Math.abs(length-h)*sc<2.5 && h>=1.2 && h<=6.8 ? h : clamp(round(length,2),1.2,6.8);
        });
        const [footPx, footPy] = toPx(cx, 0);
        frag.append(svgEl("line", { x1: cPx, y1: cPy, x2: footPx, y2: footPy, stroke: PALETTE.muted, "stroke-width": 1.1, "stroke-dasharray": "3 3" }));
        frag.append(svgEl("text", { x: footPx + 5, y: (cPy + footPy) / 2, fill: PALETTE.muted, "font-size": 11.5 }, `h=${fmt(h, 2)}`));

        // Compass circle centered at C of radius a
        frag.append(svgEl("circle", {
          cx: cPx, cy: cPy, r: a * sc,
          fill: "none", stroke: PALETTE.blue, "stroke-opacity": 0.45, "stroke-width": 1.4, "stroke-dasharray": "5 4"
        }));

        // Solve intersections with positive x-ray: (x - cx)^2 + cy^2 = a^2
        const disc = a * a - h * h;
        const tangent = Math.abs(a-h)<1e-10;
        let roots = [];
        if (tangent) {
          roots = [cx];
        } else if (disc > 0) {
          const dx = Math.sqrt(disc);
          if (cx + dx > 1e-10) roots.push(cx + dx);
          if (cx - dx > 1e-10) roots.push(cx - dx);
        }
        // Sort: roots[0] = larger x (acute B1), roots[1] = smaller x (obtuse B2)
        roots.sort((u, v) => v - u);

        const drawTri = (bx, color, fillTint, label) => {
          const [bPx, bPy] = toPx(bx, 0);
          frag.append(svgEl("polygon", {
            points: `${ax},${ay} ${bPx.toFixed(1)},${bPy.toFixed(1)} ${cPx.toFixed(1)},${cPy.toFixed(1)}`,
            fill: fillTint, stroke: color, "stroke-width": 2.2, "stroke-linejoin": "round"
          }));
          frag.append(svgEl("circle", { cx: bPx, cy: bPy, r: 5.5, fill: color, stroke: PALETTE.paper, "stroke-width": 1.5 }));
          frag.append(svgEl("text", { x: bPx, y: bPy + 20, "text-anchor": "middle", fill: color, "font-size": 13, "font-weight": 700 }, label));
        };

        if (roots.length === 2) {
          if (state.ssaView !== "obtuse") drawTri(roots[0], PALETTE.blue, "rgba(26, 66, 154, 0.10)", "B₁（∠B₁ 锐）");
          if (state.ssaView !== "acute") drawTri(roots[1], PALETTE.vermilion, "rgba(200, 62, 55, 0.14)", "B₂（∠B₂ 钝）");
        } else if (roots.length === 1) {
          drawTri(roots[0], PALETTE.emerald, "rgba(21, 128, 91, 0.14)", "B（唯一解）");
        }

        // Fixed side AC and angle A
        frag.append(svgEl("line", { x1: ax, y1: ay, x2: cPx, y2: cPy, stroke: PALETTE.ink, "stroke-width": 2.8 }));
        drawAngleArc(frag, ax, ay, 0, A, 28, PALETTE.ink);
        frag.append(svgEl("circle", { cx: ax, cy: ay, r: 4.5, fill: PALETTE.ink }));
        frag.append(svgEl("circle", { cx: cPx, cy: cPy, r: 5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.6 }));
        frag.append(svgEl("text", { x: ax - 14, y: ay + 5, fill: PALETTE.ink, "font-size": 13.5, "font-weight": 700 }, "A"));
        frag.append(svgEl("text", { x: cPx, y: cPy - 12, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 13.5, "font-weight": 700 }, "C"));
        frag.append(svgEl("text", { x: (ax + cPx) / 2 - 18, y: (ay + cPy) / 2 - 6, fill: PALETTE.ink, "font-size": 12.5, "font-weight": 650 }, `b=${fmt(b, 1)}`));
        frag.append(svgEl("text", { x: ax + 34, y: ay - 8, fill: PALETTE.ink, "font-size": 12 }, `${state.angleA}°`));

        metrics.items.cond.set(`∠A=${state.angleA}°, b=${fmt(b, 1)}, a=${fmt(a, 1)}`);
        metrics.items.detail.set(`垂高 h = b sin A ≈ ${fmt(h, 2)}`);
        if (roots.length === 2) {
          const angB1 = (Math.asin(clamp(h / a, -1, 1)) * 180) / Math.PI;
          const angB2 = 180 - angB1;
          metrics.items.sols.set("2 个不全等三角形", "warn");
          metrics.items.verdict.set("SSA 不能判全等", "warn");
          formula.textContent = `\\(h = b\\sin A \\approx ${fmt(h, 2)} < a = ${fmt(a, 1)} < b = ${fmt(b, 1)}\\) \\(\\Longrightarrow\\) 圆弧与射线交于两点：\\(AB_1\\approx ${fmt(roots[0], 2)},\\ AB_2\\approx ${fmt(roots[1], 2)}\\)，且 \\(\\angle B_1 + \\angle B_2 = ${fmt(angB1, 1)}^\\circ + ${fmt(angB2, 1)}^\\circ = 180^\\circ\\)`;
          feedback.dataset.outcome = "fail";
          feedback.textContent = "△AB₁C 与 △AB₂C 有相同的 ∠A、b、a。由于 AB₁ ≠ AB₂，它们不全等。两种可能的角 B 互补。";
        } else if (roots.length === 1) {
          metrics.items.sols.set("1 个唯一三角形", "ok");
          metrics.items.verdict.set(tangent ? "相切时唯一" : "a ≥ b 时唯一", "ok");
          formula.textContent = tangent
            ? `\\(a = b\\sin A \\approx ${fmt(h, 2)}\\)，圆与射线相切于垂足，得到一个直角三角形。`
            : `\\(a = ${fmt(a, 1)} \\ge b = ${fmt(b, 1)}\\)，只计底边长为正的交点，得唯一解 \\(AB \\approx ${fmt(roots[0], 2)}\\)。`;
          feedback.dataset.outcome = "pass";
          feedback.textContent = tangent
            ? "当 a 恰好等于垂高 h 时，切点 B 就是垂足，角 B 为直角。"
            : "当对边 a ≥ b 时，只有一个交点能给出正的底边长。把 a 调到 h 与 b 之间，再数一数交点。";
        } else {
          metrics.items.sols.set("0 个（无解）", "warn");
          metrics.items.verdict.set("圆弧够不到射线", "warn");
          formula.textContent = `\\(a = ${fmt(a, 1)} < h = b\\sin A \\approx ${fmt(h, 2)}\\)，以 \\(C\\) 为圆心、\\(a\\) 为半径的圆无法触及底边射线。`;
          feedback.dataset.outcome = "fail";
          feedback.textContent = "对边 a 短于点 C 到射线的垂线段 h，构不成任何三角形。把 a 调大到略大于 h 即可看到双解反例。";
        }
      } else if (state.mode === "SSS") {
        const a = state.sideA, b = state.sideB, c = state.sideC;
        const ok = a + b > c+1e-10 && a + c > b+1e-10 && b + c > a+1e-10;
        const [ax, ay] = toPx(0, 0), [bx, by] = toPx(c, 0);
        grip("B",bx,by,setBase);
        grip("compass-b",ax,ay-b*sc,(_x,y)=>{state.sideB=clamp(round((ay-y)/sc,1),2.5,6.2);});
        grip("compass-a",bx,by-a*sc,(_x,y)=>{state.sideA=clamp(round((by-y)/sc,1),1.2,6.8);});
        frag.append(svgEl("circle", { cx: ax, cy: ay, r: b * sc, fill: "none", stroke: PALETTE.blue, "stroke-opacity": 0.3, "stroke-dasharray": "4 4" }));
        frag.append(svgEl("circle", { cx: bx, cy: by, r: a * sc, fill: "none", stroke: PALETTE.emerald, "stroke-opacity": 0.35, "stroke-dasharray": "4 4" }));
        frag.append(svgEl("line", { x1: ax, y1: ay, x2: bx, y2: by, stroke: PALETTE.ink, "stroke-width": 2.6 }));
        if (ok) {
          const cx = (c * c + b * b - a * a) / (2 * c);
          const cy = Math.sqrt(Math.max(0, b * b - cx * cx));
          const [cPx, cPy] = toPx(cx, cy);
          grip("C",cPx,cPy,(x,y)=>{
            state.sideB=clamp(round(Math.hypot(x-ax,ay-y)/sc,1),2.5,6.2);
            state.sideA=clamp(round(Math.hypot(x-bx,by-y)/sc,1),1.2,6.8);
          });
          frag.append(svgEl("polygon", {
            points: `${ax},${ay} ${bx},${by} ${cPx.toFixed(1)},${cPy.toFixed(1)}`,
            fill: "rgba(21, 128, 91, 0.14)", stroke: PALETTE.emerald, "stroke-width": 2.3
          }));
          frag.append(svgEl("circle", { cx: cPx, cy: cPy, r: 5.5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.6 }));
          frag.append(svgEl("text", { x: cPx, y: cPy - 12, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 13, "font-weight": 700 }, "C（唯一交点）"));
        }
        metrics.items.cond.set(`a=${fmt(a, 1)}, b=${fmt(b, 1)}, c=${fmt(c, 1)}`);
        metrics.items.sols.set(ok ? "1 个（对称全等）" : "0 个", ok ? "ok" : "warn");
        metrics.items.detail.set(ok ? "满足三边不等式" : "不满足两边之和大于第三边");
        metrics.items.verdict.set(ok ? "SSS 全等成立" : "构不成三角形", ok ? "ok" : "warn");
        formula.textContent = ok
          ? `\\(a+b=${fmt(a + b, 1)} > c=${fmt(c, 1)}\\)，两圆在上半平面交点唯一，三角形形状完全锁死（SSS）。`
          : "三边未同时满足三角形不等式。两圆相切时三个顶点共线，分离或内含时没有交点可作第三个顶点。";
        feedback.dataset.outcome = ok ? "pass" : "fail";
        feedback.textContent = ok ? "三边长度全部给定后，两圆在上半平面只交于唯一一点 C，不存在第二个不全等形状。" : "当前三边无法围成三角形，请调大较短边。";
      } else if (state.mode === "SAS") {
        const c = state.sideC, b = state.sideB, A = rad(state.angleA);
        const cx = b * Math.cos(A), cy = b * Math.sin(A);
        const aLen = Math.hypot(cx - c, cy);
        const [ax, ay] = toPx(0, 0), [bx, by] = toPx(c, 0), [cPx, cPy] = toPx(cx, cy);
        grip("B",bx,by,setBase);
        grip("C",cPx,cPy,setPolarSide);
        frag.append(svgEl("polygon", {
          points: `${ax},${ay} ${bx},${by} ${cPx.toFixed(1)},${cPy.toFixed(1)}`,
          fill: "rgba(21, 128, 91, 0.14)", stroke: PALETTE.emerald, "stroke-width": 2.3
        }));
        drawAngleArc(frag, ax, ay, 0, A, 26, PALETTE.ink);
        frag.append(svgEl("circle", { cx: cPx, cy: cPy, r: 5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.6 }));
        frag.append(svgEl("text", { x: (bx + cPx) / 2 + 10, y: (by + cPy) / 2, fill: PALETTE.emerald, "font-size": 12.5, "font-weight": 700 }, `BC ≈ ${fmt(aLen, 2)}`));
        metrics.items.cond.set(`c=${fmt(c, 1)}, ∠A=${state.angleA}°, b=${fmt(b, 1)}`);
        metrics.items.sols.set("1 个唯一三角形", "ok");
        metrics.items.detail.set(`第三边唯一确定 ≈ ${fmt(aLen, 2)}`);
        metrics.items.verdict.set("SAS 全等成立", "ok");
        formula.textContent = `两边与夹角固定后，顶点 \\(B, C\\) 坐标同时锁死，由余弦定理 \\(a = \\sqrt{b^2+c^2-2bc\\cos A} \\approx ${fmt(aLen, 2)}\\) 唯一确定。`;
        feedback.dataset.outcome = "pass";
        feedback.textContent = "与 SSA 不同，SAS 的已知角夹在两已知边之间，端点 B 和 C 位置全被锁死，因此连线 BC 唯一。";
      } else if (state.mode === "ASA" || state.mode === "AAS") {
        const A = state.angleA, B = state.angleB;
        const ok = A + B < 180;
        const C = 180 - A - B;
        const baseC = state.mode === "ASA"
          ? state.sideC
          : (ok ? state.sideA * Math.sin(rad(C)) / Math.sin(rad(A)) : 4);
        const sideB=ok?baseC*Math.sin(rad(B))/Math.sin(rad(C)):0;
        const cx=sideB*Math.cos(rad(A)),cy=sideB*Math.sin(rad(A));
        const fitSc = fitTriangle(baseC,cx,cy);
        const p2 = (x, y) => [ox + x * fitSc, oy - y * fitSc];
        const [ax, ay] = p2(0, 0), [bx, by] = p2(baseC, 0);
        angleGrips(bx);
        if (ok) {
          grip("B",bx,by,(x)=>{
            const c=(x-ax)/fitSc;
            if(state.mode==="ASA")state.sideC=clamp(round(c,1),2.2,6.8);
            else state.sideA=clamp(round(c*Math.sin(rad(A))/Math.sin(rad(C)),1),1.2,6.8);
          });
          const [cPx, cPy] = p2(cx, cy);
          grip("C",cPx,cPy,(x,y)=>{
            state.angleA=clamp(degrees(ay-y,x-ax),20,120);
            state.angleB=clamp(degrees(by-y,bx-x),20,120);
            if(state.mode==="AAS")state.sideA=clamp(round(Math.hypot(x-bx,by-y)/fitSc,1),1.2,6.8);
          });
          frag.append(svgEl("polygon", {
            points: `${ax},${ay} ${bx},${by} ${cPx.toFixed(1)},${cPy.toFixed(1)}`,
            fill: "rgba(21, 128, 91, 0.14)", stroke: PALETTE.emerald, "stroke-width": 2.3
          }));
          frag.append(svgEl("circle", { cx: cPx, cy: cPy, r: 5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.6 }));
          frag.append(svgEl("text", { x: cPx, y: Math.max(22, cPy - 10), "text-anchor": "middle", fill: PALETTE.ink, "font-size": 12.5, "font-weight": 700 }, `C（∠C=${C}°）`));
        } else {
          frag.append(svgEl("text", { x: 280, y: 140, "text-anchor": "middle", fill: PALETTE.vermilion, "font-size": 14, "font-weight": 700 }, `∠A + ∠B = ${A + B}° ≥ 180°，两射线无法在上方相交`));
        }
        metrics.items.cond.set(state.mode === "ASA" ? `∠A=${A}°, c=${fmt(state.sideC, 1)}, ∠B=${B}°` : `∠A=${A}°, ∠B=${B}°, a=${fmt(state.sideA, 1)}`);
        metrics.items.sols.set(ok ? "1 个唯一三角形" : "0 个", ok ? "ok" : "warn");
        metrics.items.detail.set(ok ? `第三角 ∠C = ${C}°` : "两角和不小于 180°");
        metrics.items.verdict.set(ok ? `${state.mode} 全等成立` : "无解", ok ? "ok" : "warn");
        formula.textContent = ok
          ? `由三角形内角和知 \\(\\angle C = 180^\\circ - ${A}^\\circ - ${B}^\\circ = ${C}^\\circ\\)，两射线交点唯一（${state.mode}）。`
          : `\\(\\angle A + \\angle B = ${A + B}^\\circ \\ge 180^\\circ\\)，违反三角形内角和定理。`;
        feedback.dataset.outcome = ok ? "pass" : "fail";
        feedback.textContent = ok
          ? (state.mode === "ASA" ? "底边两端方向同时固定，两条射线只能交于唯一一点 C。" : "两角给定即自动决定第三角，配合对边长度由正弦定理唯一确定整只三角形。")
          : "请调小 ∠A 或 ∠B，使两角和严格小于 180°。";
      } else {
        // AAA similar counterexample
        const A = state.angleA, B = state.angleB;
        const ok = A + B < 180;
        const C = 180 - A - B;
        const base1=3.6, largeBase=base1*Math.max(1,state.aaaScale);
        const ac=ok?largeBase*Math.sin(rad(B))/Math.sin(rad(C)):0;
        const zoom=fitTriangle(largeBase,ac*Math.cos(rad(A)),ac*Math.sin(rad(A)));
        angleGrips(ox+base1*zoom);
        if (ok) {
          const drawSim = (cLen, color, fill, tag) => {
            const sideB = cLen * Math.sin(rad(B)) / Math.sin(rad(C));
            const cx = sideB * Math.cos(rad(A)), cy = sideB * Math.sin(rad(A));
            const ax=ox, ay=oy, bx=ox+cLen*zoom, by=oy, cPx=ox+cx*zoom, cPy=oy-cy*zoom;
            frag.append(svgEl("polygon", {
              points: `${ax},${ay} ${bx},${by} ${cPx.toFixed(1)},${cPy.toFixed(1)}`,
              fill, stroke: color, "stroke-width": 2.2
            }));
            frag.append(svgEl("text", { x: bx, y: by + 18, "text-anchor": "middle", fill: color, "font-size": 12, "font-weight": 700 }, tag));
          };
          grip("scale",ox+base1*state.aaaScale*zoom,oy,x=>{state.aaaScale=clamp(round((x-ox)/(base1*zoom),2),.55,1.45);});
          drawSim(base1 * state.aaaScale, PALETTE.vermilion, "rgba(200, 62, 55, 0.10)", `缩放 ${fmt(state.aaaScale, 2)}×`);
          drawSim(base1, PALETTE.blue, "rgba(26, 66, 154, 0.12)", "原三角形 1×");
        } else {
          frag.append(svgEl("text", { x: 280, y: 140, "text-anchor": "middle", fill: PALETTE.vermilion, "font-size": 14, "font-weight": 700 }, "拖动角的方向，使 ∠A + ∠B < 180°"));
        }
        metrics.items.cond.set(`∠A=${A}°, ∠B=${B}°, ∠C=${C}°`);
        metrics.items.sols.set(ok ? "无穷多个相似三角形" : "0 个", "warn");
        metrics.items.detail.set(`相似比 k = ${fmt(state.aaaScale, 2)}`);
        metrics.items.verdict.set("AAA 只能判相似，不能判全等", "warn");
        formula.textContent = `三个内角完全相等时，任意等比缩放 \\(k=${fmt(state.aaaScale, 2)}\\) 都保持三角不变，面积变为 \\(k^2 = ${fmt(state.aaaScale ** 2, 2)}\\) 倍。`;
        feedback.dataset.outcome = "fail";
        feedback.textContent = "反例：三个角只锁住形状（相似），没有至少一条边长就无法锁住大小（全等）。";
      }

      for(const {name,x,y} of grips)frag.append(svgEl("circle",{cx:x,cy:y,r:6,fill:PALETTE.yellow,
        stroke:PALETTE.ink,"stroke-width":1.8,class:"k9-drag","data-grip":name}));
      fig.svg.replaceChildren(frag);
      fig.caption.textContent = {
        SSA:"拖 C 改变已知边和角，拖圆周上的黄点改变圆规半径。在相切处松手，再稍稍拉大半径，比较交点个数。",
        SSS:"拖 B 改变底边，拖两圆顶端调整半径。两圆在底边上方相交时也可以拖动交点 C。",
        SAS:"拖 B 改变底边，拖 C 改变另一条边与夹角，观察第三边。",
        ASA:"拖底边两端附近的黄点调整角，拖 B 改变底边。两条射线相交时也可以拖动 C。",
        AAS:"拖底边两端附近的黄点调整角，拖 B 改变整体大小，或拖交点 C 改变形状。",
        AAA:"拖底边上副本的端点缩放三角形，拖两个角旁的黄点改变方向，比较对应角。"
      }[state.mode];
    }

    function restore(saved = {}) {
      state = {
        mode: ["SSA", "SSS", "SAS", "ASA", "AAS", "AAA"].includes(saved.mode) ? saved.mode : "SSA",
        angleA: clamp(Number.isFinite(saved.angleA) ? saved.angleA : 36, 20, 120),
        angleB: clamp(Number.isFinite(saved.angleB) ? saved.angleB : 54, 20, 120),
        sideA: clamp(Number.isFinite(saved.sideA) ? saved.sideA : 3.6, 1.2, 6.8),
        sideB: clamp(Number.isFinite(saved.sideB) ? saved.sideB : 5.0, 2.5, 6.2),
        sideC: clamp(Number.isFinite(saved.sideC) ? saved.sideC : 5.4, 2.2, 6.8),
        ssaView: ["both", "acute", "obtuse"].includes(saved.ssaView) ? saved.ssaView : "both",
        aaaScale: clamp(Number.isFinite(saved.aaaScale) ? saved.aaaScale : 1.28, 0.55, 1.45)
      };
      syncUI();
      render();
    }

    node.append(modeTabs.node, sliderBox, ssaBar, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      snapshot: () => ({ ...state }),
      restore
    };
  }

  // =========================================================================
  // LAB 8: horse-drinking (jx/general-horse-shortest-path)
  // =========================================================================
  function createHorseDrinkingLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = { mode: "single", px: -1.2, qx: 2.8, showAux: true };

    const modeTabs = makeToggleGroup([
      ["single", "单河岸反射"],
      ["angle", "角内双反射"],
      ["bridge", "造桥选址（平移）"]
    ], v => {
      state.mode = v;
      if (v === "single") state.px = -1.2;
      else if (v === "angle") { state.px = 2.6; state.qx = 3.2; }
      else state.px = -1.5;
      syncUI();
      render();
    });

    const pSlider = makeSlider("动点 P 位置", -4.5, 4.5, 0.05, state.px, v => { state.px = v; render(); }, v => fmt(v, 2));
    const qSlider = makeSlider("第二动点 N 位置", 0.6, 5.2, 0.05, state.qx, v => { state.qx = v; render(); }, v => fmt(v, 2));

    const conds = el("fieldset", null, "study-conditions");
    conds.append(el("legend", "辅助构造"));
    const auxChk = makeCheck("显示对称像 / 平移线段与最短直线", state.showAux, v => { state.showAux = v; render(); });
    conds.append(auxChk.node);

    const actions = el("div", null, "study-controls k9-bar");
    actions.append(
      makeButton("吸附到最短路径点", () => snapOptimal()),
      makeButton("复位", () => restore({ mode: state.mode }))
    );

    const sliderBox = el("div", null, "k9-sliders");
    const fig = makeFigure("0 0 560 288", "将军饮马对称折线最值实验图");
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["cur", "当前总路程"],
      ["opt", "理论最短路程"],
      ["loss", "多余绕行损耗 Δ"],
      ["verdict", "共线判定"]
    ]);
    const feedback = makeFeedback();

    // Geometry constants
    // Mode 1: A(-3.6, 2.3), B(3.6, 1.3), river y = 0
    const S_A = [-3.6, 2.3], S_B = [3.6, 1.3], S_Bp = [3.6, -1.3];
    // Mode 2: O(0,0), ray OA along x-axis (0°), ray OB along 48°; interior point P0(3.1, 1.45)
    const ANG_RAD = (48 * Math.PI) / 180;
    const A_P0 = [3.1, 1.45];
    const reflectAngle = (pt, ang) => {
      const c = Math.cos(2 * ang), s = Math.sin(2 * ang);
      return [pt[0] * c + pt[1] * s, pt[0] * s - pt[1] * c];
    };
    const A_P1 = [A_P0[0], -A_P0[1]]; // across OA (y=0)
    const A_P2 = reflectAngle(A_P0, ANG_RAD); // across OB
    // Mode 3: River banks y = 0.6 and y = -0.8 (width d = 1.4); A(-3.6, 2.3), B(3.6, -2.5)
    const BR_TOP = 0.6, BR_BOT = -0.8, BR_D = BR_TOP - BR_BOT;
    const B_A = [-3.6, 2.3], B_B = [3.6, -2.5], B_Ap = [-3.6, 2.3 - BR_D];

    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }

    function optimalParams() {
      if (state.mode === "single") {
        // Line S_A -> S_Bp intersects y = 0
        const t = S_A[1] / (S_A[1] - S_Bp[1]);
        return { px: S_A[0] + t * (S_Bp[0] - S_A[0]) };
      }
      if (state.mode === "angle") {
        // Line P1 -> P2 intersects OA (y=0) and OB (x sin - y cos = 0)
        const dx = A_P2[0] - A_P1[0], dy = A_P2[1] - A_P1[1];
        const t1 = -A_P1[1] / dy;
        const mOpt = A_P1[0] + t1 * dx;
        const sA = Math.sin(ANG_RAD), cA = Math.cos(ANG_RAD);
        const t2 = -(A_P1[0] * sA - A_P1[1] * cA) / (dx * sA - dy * cA);
        const nx = A_P1[0] + t2 * dx, ny = A_P1[1] + t2 * dy;
        const nOpt = Math.hypot(nx, ny);
        return { px: mOpt, qx: nOpt };
      }
      // bridge: line B_Ap -> B_B intersects y = BR_BOT
      const t = (BR_BOT - B_Ap[1]) / (B_B[1] - B_Ap[1]);
      return { px: B_Ap[0] + t * (B_B[0] - B_Ap[0]) };
    }

    function snapOptimal() {
      const opt = optimalParams();
      state.px = round(opt.px, 2);
      pSlider.set(state.px);
      if (opt.qx !== undefined) {
        state.qx = round(opt.qx, 2);
        qSlider.set(state.qx);
      }
      render();
    }

    function syncUI() {
      modeTabs.set(state.mode);
      sliderBox.replaceChildren();
      if (state.mode === "single") {
        pSlider.set(state.px, { min: -4.5, max: 4.5, step: 0.05 });
        sliderBox.append(pSlider.node);
      } else if (state.mode === "angle") {
        pSlider.set(state.px, { min: 0.6, max: 5.2, step: 0.05 });
        qSlider.set(state.qx, { min: 0.6, max: 5.2, step: 0.05 });
        sliderBox.append(pSlider.node, qSlider.node);
      } else {
        pSlider.set(state.px, { min: -4.2, max: 4.2, step: 0.05 });
        sliderBox.append(pSlider.node);
      }
    }

    // Coordinate helpers per mode
    function getTransform() {
      if (state.mode === "angle") {
        const ox = 118, oy = 178, sc = 46;
        return { toPx: (x, y) => [ox + x * sc, oy - y * sc], fromPx: (px, py) => [(px - ox) / sc, (oy - py) / sc] };
      }
      const ox = 280, oy = 148, sc = 46;
      return { toPx: (x, y) => [ox + x * sc, oy - y * sc], fromPx: (px, py) => [(px - ox) / sc, (oy - py) / sc] };
    }

    attachSvgDrag(fig.svg, (px, py) => {
      const { toPx } = getTransform();
      if (state.mode === "single") {
        const [sx, sy] = toPx(state.px, 0);
        return Math.hypot(px - sx, py - sy) < 28 ? {token:"p",x:sx,y:sy} : null;
      }
      if (state.mode === "angle") {
        const [mx, my] = toPx(state.px, 0);
        const [nx, ny] = toPx(state.qx * Math.cos(ANG_RAD), state.qx * Math.sin(ANG_RAD));
        if (Math.hypot(px - mx, py - my) < 26) return {token:"p",x:mx,y:my};
        if (Math.hypot(px - nx, py - ny) < 26) return {token:"q",x:nx,y:ny};
        return null;
      }
      const [bx, by1] = toPx(state.px, BR_TOP);
      const [, by2] = toPx(state.px, BR_BOT);
      return Math.abs(px - bx) < 24 && py >= by1 - 14 && py <= by2 + 14 ? {token:"p",x:bx} : null;
    }, (token, px, py) => {
      const { fromPx } = getTransform();
      const [wx, wy] = fromPx(px, py);
      if (state.mode === "single") {
        state.px = round(clamp(wx, -4.5, 4.5), 2);
        pSlider.set(state.px);
      } else if (state.mode === "angle") {
        if (token === "p") {
          state.px = round(clamp(wx, 0.6, 5.2), 2);
          pSlider.set(state.px);
        } else {
          const proj = wx * Math.cos(ANG_RAD) + wy * Math.sin(ANG_RAD);
          state.qx = round(clamp(proj, 0.6, 5.2), 2);
          qSlider.set(state.qx);
        }
      } else {
        state.px = round(clamp(wx, -4.2, 4.2), 2);
        pSlider.set(state.px);
      }
      render();
    });

    function render() {
      const frag = document.createDocumentFragment();
      const { toPx } = getTransform();

      if (state.mode === "single") {
        const P = [state.px, 0];
        const [l1, ly] = toPx(-5.6, 0), [l2] = toPx(5.6, 0);
        // River band
        frag.append(svgEl("rect", { x: 14, y: ly - 5, width: 532, height: 10, fill: PALETTE.blueSoft, "fill-opacity": 0.7 }));
        frag.append(svgEl("line", { x1: l1, y1: ly, x2: l2, y2: ly, stroke: PALETTE.blue, "stroke-width": 2 }));
        frag.append(svgEl("text", { x: 536, y: ly - 9, "text-anchor": "end", fill: PALETTE.blue, "font-size": 12 }, "河岸直线 l"));

        const [ax, ay] = toPx(...S_A), [bx, by] = toPx(...S_B), [bpx, bpy] = toPx(...S_Bp), [px, py] = toPx(...P);
        const opt = optimalParams();
        const [opx, opy] = toPx(opt.px, 0);

        if (state.showAux) {
          // Reflection vertical line B -> B'
          frag.append(svgEl("line", { x1: bx, y1: by, x2: bpx, y2: bpy, stroke: PALETTE.muted, "stroke-width": 1.2, "stroke-dasharray": "3 3" }));
          // Reflected segment P -> B'
          frag.append(svgEl("line", { x1: px, y1: py, x2: bpx, y2: bpy, stroke: PALETTE.blueMid, "stroke-width": 1.8, "stroke-dasharray": "5 3" }));
          // Shortest straight line A -> B'
          frag.append(svgEl("line", { x1: ax, y1: ay, x2: bpx, y2: bpy, stroke: PALETTE.emerald, "stroke-width": 2, "stroke-dasharray": "6 4" }));
          frag.append(svgEl("circle", { cx: bpx, cy: bpy, r: 5, fill: PALETTE.emerald, stroke: PALETTE.paper, "stroke-width": 1.5 }));
          frag.append(svgEl("text", { x: bpx + 10, y: bpy + 4, fill: PALETTE.emerald, "font-size": 13, "font-weight": 700 }, "B'（对称点）"));
          frag.append(svgEl("circle", { cx: opx, cy: opy, r: 4, fill: PALETTE.emerald }));
          frag.append(svgEl("text", { x: opx, y: opy + 18, "text-anchor": "middle", fill: PALETTE.emerald, "font-size": 11.5, "font-weight": 700 }, "P*"));
        }

        // Actual broken line A -> P -> B
        const curLen = dist(S_A, P) + dist(P, S_B);
        const minLen = dist(S_A, S_Bp);
        const loss = curLen - minLen;
        const isOpt = loss < 0.015;
        const pathColor = isOpt ? PALETTE.emerald : PALETTE.blue;

        frag.append(svgEl("polyline", {
          points: `${ax},${ay} ${px},${py} ${bx},${by}`,
          fill: "none", stroke: pathColor, "stroke-width": 2.6, "stroke-linejoin": "round"
        }));

        // Endpoints & draggable P
        for (const [x, y, label] of [[ax, ay, "A（营地）"], [bx, by, "B（目标）"]]) {
          frag.append(svgEl("circle", { cx: x, cy: y, r: 5.5, fill: PALETTE.ink }));
          frag.append(svgEl("text", { x, y: y - 10, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 12.5, "font-weight": 700 }, label));
        }
        frag.append(svgEl("circle", { cx: px, cy: py, r: 9, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 2, class: "k9-drag" }));
        frag.append(svgEl("text", { x: px, y: py - 14, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 12.5, "font-weight": 700 }, "拖动 P"));

        metrics.items.cur.set(fmt(curLen, 3), isOpt ? "ok" : "");
        metrics.items.opt.set(fmt(minLen, 3), "ok");
        metrics.items.loss.set(isOpt ? "0（达到最短）" : `+${fmt(loss, 3)}`, isOpt ? "ok" : "warn");
        metrics.items.verdict.set(isOpt ? "A、P、B' 三点共线" : "折线形成三角形绕行", isOpt ? "ok" : "");

        formula.textContent = `\\(PA + PB = PA + PB' \\approx ${fmt(curLen, 3)} \\ge AB' \\approx ${fmt(minLen, 3)}\\)（多余损耗 \\(\\Delta \\approx ${fmt(loss, 3)}\\)）`;
        feedback.dataset.outcome = isOpt ? "pass" : "";
        if (!isOpt) delete feedback.dataset.outcome;
        feedback.textContent = isOpt
          ? "已到达最短饮马点 P*！此时 A、P、B' 三点共线，且入射角等于反射角。"
          : "作 B 关于河岸的对称点 B'，由垂直平分线性质知 PB = PB'，因此折线长度等于折线 AP + PB'，当且仅当 A、P、B' 共线时最短。";
      } else if (state.mode === "angle") {
        const M = [state.px, 0];
        const N = [state.qx * Math.cos(ANG_RAD), state.qx * Math.sin(ANG_RAD)];
        const [ox, oy] = toPx(0, 0);
        const [oaX, oaY] = toPx(6.6, 0);
        const [obX, obY] = toPx(6.2 * Math.cos(ANG_RAD), 6.2 * Math.sin(ANG_RAD));
        frag.append(svgEl("line", { x1: ox, y1: oy, x2: oaX, y2: oaY, stroke: PALETTE.ink, "stroke-width": 1.8 }));
        frag.append(svgEl("line", { x1: ox, y1: oy, x2: obX, y2: obY, stroke: PALETTE.ink, "stroke-width": 1.8 }));
        frag.append(svgEl("text", { x: ox - 14, y: oy + 5, fill: PALETTE.ink, "font-size": 13, "font-weight": 700 }, "O"));
        frag.append(svgEl("text", { x: oaX - 8, y: oaY + 18, fill: PALETTE.muted, "font-size": 12 }, "OA"));
        frag.append(svgEl("text", { x: obX + 8, y: obY + 4, fill: PALETTE.muted, "font-size": 12 }, "OB"));

        const [p0x, p0y] = toPx(...A_P0), [p1x, p1y] = toPx(...A_P1), [p2x, p2y] = toPx(...A_P2);
        const [mx, my] = toPx(...M), [nx, ny] = toPx(...N);

        const curPerim = dist(A_P0, M) + dist(M, N) + dist(N, A_P0);
        const minPerim = dist(A_P1, A_P2);
        const loss = curPerim - minPerim;
        const isOpt = loss < 0.025;

        if (state.showAux) {
          frag.append(svgEl("line", { x1: p0x, y1: p0y, x2: p1x, y2: p1y, stroke: PALETTE.muted, "stroke-dasharray": "3 3", "stroke-width": 1.1 }));
          frag.append(svgEl("line", { x1: p0x, y1: p0y, x2: p2x, y2: p2y, stroke: PALETTE.muted, "stroke-dasharray": "3 3", "stroke-width": 1.1 }));
          frag.append(svgEl("line", { x1: p1x, y1: p1y, x2: mx, y2: my, stroke: PALETTE.blueMid, "stroke-dasharray": "4 3", "stroke-width": 1.5 }));
          frag.append(svgEl("line", { x1: p2x, y1: p2y, x2: nx, y2: ny, stroke: PALETTE.blueMid, "stroke-dasharray": "4 3", "stroke-width": 1.5 }));
          frag.append(svgEl("line", { x1: p1x, y1: p1y, x2: p2x, y2: p2y, stroke: PALETTE.emerald, "stroke-dasharray": "6 4", "stroke-width": 2 }));
          frag.append(svgEl("circle", { cx: p1x, cy: p1y, r: 4.5, fill: PALETTE.emerald }));
          frag.append(svgEl("circle", { cx: p2x, cy: p2y, r: 4.5, fill: PALETTE.emerald }));
          frag.append(svgEl("text", { x: p1x + 10, y: p1y + 4, fill: PALETTE.emerald, "font-size": 12.5, "font-weight": 700 }, "P₁"));
          frag.append(svgEl("text", { x: p2x - 18, y: p2y - 6, fill: PALETTE.emerald, "font-size": 12.5, "font-weight": 700 }, "P₂"));
        }

        frag.append(svgEl("polygon", {
          points: `${p0x},${p0y} ${mx},${my} ${nx},${ny}`,
          fill: isOpt ? "rgba(21, 128, 91, 0.14)" : "rgba(26, 66, 154, 0.12)",
          stroke: isOpt ? PALETTE.emerald : PALETTE.blue, "stroke-width": 2.4
        }));
        frag.append(svgEl("circle", { cx: p0x, cy: p0y, r: 5, fill: PALETTE.ink }));
        frag.append(svgEl("text", { x: p0x + 10, y: p0y + 4, fill: PALETTE.ink, "font-size": 12.5, "font-weight": 700 }, "P₀"));
        frag.append(svgEl("circle", { cx: mx, cy: my, r: 8.5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.8, class: "k9-drag" }));
        frag.append(svgEl("circle", { cx: nx, cy: ny, r: 8.5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 1.8, class: "k9-drag" }));
        frag.append(svgEl("text", { x: mx, y: my + 20, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 12, "font-weight": 700 }, "M"));
        frag.append(svgEl("text", { x: nx - 14, y: ny - 8, fill: PALETTE.ink, "font-size": 12, "font-weight": 700 }, "N"));

        metrics.items.cur.set(fmt(curPerim, 3), isOpt ? "ok" : "");
        metrics.items.opt.set(fmt(minPerim, 3), "ok");
        metrics.items.loss.set(isOpt ? "0（周长最小）" : `+${fmt(loss, 3)}`, isOpt ? "ok" : "warn");
        metrics.items.verdict.set(isOpt ? "P₁, M, N, P₂ 四点共线" : "尚未拉直", isOpt ? "ok" : "");
        formula.textContent = `\\(C_{\\triangle P_0MN} = P_1M + MN + NP_2 \\approx ${fmt(curPerim, 3)} \\ge P_1P_2 \\approx ${fmt(minPerim, 3)}\\)`;
        feedback.dataset.outcome = isOpt ? "pass" : "";
        if (!isOpt) delete feedback.dataset.outcome;
        feedback.textContent = isOpt
          ? "周长达到最小值！把定点 P₀ 分别关于两射线对称得到 P₁、P₂，连线 P₁P₂ 交两边的点即为最优 M*、N*。"
          : "分别拖动角两边上的黄色点 M、N，观察折线 P₁-M-N-P₂ 如何拉直成绿色虚线段 P₁P₂。";
      } else {
        // Bridge mode
        const M = [state.px, BR_TOP], N = [state.px, BR_BOT];
        const [, topY] = toPx(0, BR_TOP), [, botY] = toPx(0, BR_BOT);
        frag.append(svgEl("rect", { x: 14, y: topY, width: 532, height: botY - topY, fill: PALETTE.blueSoft, "fill-opacity": 0.6 }));
        frag.append(svgEl("line", { x1: 14, y1: topY, x2: 546, y2: topY, stroke: PALETTE.blue, "stroke-width": 1.8 }));
        frag.append(svgEl("line", { x1: 14, y1: botY, x2: 546, y2: botY, stroke: PALETTE.blue, "stroke-width": 1.8 }));
        frag.append(svgEl("text", { x: 538, y: (topY + botY) / 2 + 4, "text-anchor": "end", fill: PALETTE.blue, "font-size": 12 }, `等宽河道 d = ${fmt(BR_D, 1)}`));

        const [ax, ay] = toPx(...B_A), [apx, apy] = toPx(...B_Ap), [bx, by] = toPx(...B_B);
        const [mx, my] = toPx(...M), [nx, ny] = toPx(...N);
        const curLen = dist(B_A, M) + BR_D + dist(N, B_B);
        const minLen = BR_D + dist(B_Ap, B_B);
        const loss = curLen - minLen;
        const isOpt = loss < 0.015;

        if (state.showAux) {
          frag.append(svgEl("line", { x1: ax, y1: ay, x2: apx, y2: apy, stroke: PALETTE.muted, "stroke-dasharray": "3 3", "stroke-width": 1.3 }));
          frag.append(svgEl("line", { x1: apx, y1: apy, x2: nx, y2: ny, stroke: PALETTE.blueMid, "stroke-dasharray": "4 3", "stroke-width": 1.7 }));
          frag.append(svgEl("line", { x1: apx, y1: apy, x2: bx, y2: by, stroke: PALETTE.emerald, "stroke-dasharray": "6 4", "stroke-width": 2 }));
          frag.append(svgEl("circle", { cx: apx, cy: apy, r: 4.8, fill: PALETTE.emerald }));
          frag.append(svgEl("text", { x: apx - 10, y: apy + 16, "text-anchor": "middle", fill: PALETTE.emerald, "font-size": 12, "font-weight": 700 }, "A'（向下平移 d）"));
        }

        // Route A -> M -> N -> B
        frag.append(svgEl("polyline", {
          points: `${ax},${ay} ${mx},${my} ${nx},${ny} ${bx},${by}`,
          fill: "none", stroke: isOpt ? PALETTE.emerald : PALETTE.blue, "stroke-width": 2.6, "stroke-linejoin": "round"
        }));
        // Bridge thick handle
        frag.append(svgEl("line", { x1: mx, y1: my, x2: nx, y2: ny, stroke: PALETTE.yellow, "stroke-width": 7, "stroke-linecap": "round", class: "k9-drag" }));
        frag.append(svgEl("line", { x1: mx, y1: my, x2: nx, y2: ny, stroke: PALETTE.ink, "stroke-width": 2, class: "k9-drag" }));
        frag.append(svgEl("text", { x: mx + 12, y: (my + ny) / 2 + 4, fill: PALETTE.ink, "font-size": 12, "font-weight": 700 }, "拖动桥 MN"));

        for (const [x, y, label] of [[ax, ay, "A"], [bx, by, "B"]]) {
          frag.append(svgEl("circle", { cx: x, cy: y, r: 5.5, fill: PALETTE.ink }));
          frag.append(svgEl("text", { x, y: y - 10, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 13, "font-weight": 700 }, label));
        }

        metrics.items.cur.set(fmt(curLen, 3), isOpt ? "ok" : "");
        metrics.items.opt.set(fmt(minLen, 3), "ok");
        metrics.items.loss.set(isOpt ? "0（造桥最优）" : `+${fmt(loss, 3)}`, isOpt ? "ok" : "warn");
        metrics.items.verdict.set(isOpt ? "A'、N、B 三点共线" : "桥址偏离最优", isOpt ? "ok" : "");
        formula.textContent = `\\(AM + MN + NB = d + (A'N + NB) \\approx ${fmt(curLen, 3)} \\ge d + A'B \\approx ${fmt(minLen, 3)}\\)`;
        feedback.dataset.outcome = isOpt ? "pass" : "";
        if (!isOpt) delete feedback.dataset.outcome;
        feedback.textContent = isOpt
          ? "造桥选址最优！通过平行四边形平移把固定桥长 d 剥离后，A'、N、B 共线给出唯一最短总路径。"
          : "左右拖动河面上的铬黄桥梁 MN，观察平行四边形 AMNA' 如何把 AM 转化为 A'N。";
      }

      fig.svg.replaceChildren(frag);
      fig.caption.textContent = "在画板上直接拖动黄色动点或桥梁，也可点击“吸附到最短路径点”立刻验证三点共线。";
    }

    function restore(saved = {}) {
      state = {
        mode: ["single", "angle", "bridge"].includes(saved.mode) ? saved.mode : "single",
        px: Number.isFinite(saved.px) ? saved.px : -1.2,
        qx: Number.isFinite(saved.qx) ? saved.qx : 3.2,
        showAux: saved.showAux !== undefined ? Boolean(saved.showAux) : true
      };
      auxChk.set(state.showAux);
      syncUI();
      render();
    }

    node.append(modeTabs.node, sliderBox, conds, actions, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      snapshot: () => ({ ...state }),
      restore
    };
  }

  // =========================================================================
  // LAB 9: quadratic-abc (j9a/quadratic-abc-and-roots)
  // =========================================================================
  function createQuadraticAbcLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = { a: 1, b: -2, c: -3, useInterval: false, m: -1, n: 4 };

    const aSlider = makeSlider("二次项系数 a", -3, 3, 0.1, state.a, v => { state.a = round(v, 1); render(); }, v => fmt(v, 1));
    const bSlider = makeSlider("一次项系数 b", -6, 6, 0.2, state.b, v => { state.b = round(v, 1); render(); }, v => fmt(v, 1));
    const cSlider = makeSlider("常数项 c（y 截距）", -5, 5, 0.2, state.c, v => { state.c = round(v, 1); render(); }, v => fmt(v, 1));

    const mSlider = makeSlider("闭区间左端 m", -5, 4, 0.2, state.m, v => {
      state.m = round(Math.min(v, state.n - 0.4), 1);
      mSlider.set(state.m);
      render();
    }, v => fmt(v, 1));
    const nSlider = makeSlider("闭区间右端 n", -4, 5, 0.2, state.n, v => {
      state.n = round(Math.max(v, state.m + 0.4), 1);
      nSlider.set(state.n);
      render();
    }, v => fmt(v, 1));

    const conds = el("fieldset", null, "study-conditions");
    conds.append(el("legend", "闭区间最值开关"));
    const intChk = makeCheck("开启闭区间 [m, n] 最值联动（含轴在区间内外切换）", state.useInterval, v => {
      state.useInterval = v;
      intervalBox.hidden = !v;
      render();
    });
    conds.append(intChk.node);

    const presets = el("div", null, "study-controls k9-bar");
    presets.append(
      makeButton("两不等实根 (Δ>0)", () => applyPreset(1, -2, -3)),
      makeButton("相切重根 (Δ=0)", () => applyPreset(1, -2, 1)),
      makeButton("无实根 (Δ<0)", () => applyPreset(1, -2, 2.5)),
      makeButton("开口向下", () => applyPreset(-0.8, 1.6, 2.4)),
      makeButton("反例：a=0 退化为直线", () => applyPreset(0, 1.2, -1))
    );

    function applyPreset(a, b, c) {
      state.a = a; state.b = b; state.c = c;
      aSlider.set(a); bSlider.set(b); cSlider.set(c);
      render();
    }

    const sliderBox = el("div", null, "k9-sliders");
    sliderBox.append(aSlider.node, bSlider.node, cSlider.node);
    const intervalBox = el("div", null, "k9-sliders");
    intervalBox.append(mSlider.node, nSlider.node);
    intervalBox.hidden = !state.useInterval;

    const fig = makeFigure("0 0 560 294", "二次函数系数 a, b, c 与对称轴、判别式、根联动图");
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["axis", "对称轴与左同右异"],
      ["vertex", "顶点坐标"],
      ["disc", "判别式 Δ"],
      ["roots", "实根 / 区间最值"]
    ]);
    const feedback = makeFeedback();

    const ox = 280, oy = 152, sx = 40, sy = 23;
    const toPx = (x, y) => [ox + x * sx, oy - y * sy];
    const fromPx = (px, py) => [(px - ox) / sx, (oy - py) / sy];

    attachSvgDrag(fig.svg, (px, py) => {
      if (Math.abs(state.a) < 1e-6) return null;
      const h = -state.b / (2 * state.a);
      const k = state.c - (state.b * state.b) / (4 * state.a);
      const [vx, vy] = toPx(h, k);
      return Math.hypot(px - vx, py - vy) < 24 ? {token:"vertex",x:vx,y:vy} : null;
    }, (_, px, py) => {
      if (Math.abs(state.a) < 1e-6) return;
      const [wx, wy] = fromPx(px, py);
      const h = clamp(wx, -4.5, 4.5);
      const k = clamp(wy, -5.2, 5.2);
      const nextB = clamp(round(-2 * state.a * h, 1), -6, 6);
      const actualH = -nextB / (2 * state.a);
      const nextC = clamp(round(k + state.a * actualH * actualH, 1), -5, 5);
      state.b = nextB;
      state.c = nextC;
      bSlider.set(nextB);
      cSlider.set(nextC);
      render();
    });

    function formatPoly(a, b, c) {
      const parts = [];
      if (Math.abs(a) >= 1e-6) parts.push(`${a === 1 ? "" : a === -1 ? "-" : fmt(a, 1)}x^2`);
      if (Math.abs(b) >= 1e-6) {
        const s = b > 0 && parts.length ? "+" : "";
        parts.push(`${s}${b === 1 ? "" : b === -1 ? "-" : fmt(b, 1)}x`);
      }
      if (Math.abs(c) >= 1e-6 || !parts.length) {
        const s = c > 0 && parts.length ? "+" : "";
        parts.push(`${s}${fmt(c, 1)}`);
      }
      return parts.join("");
    }

    function render() {
      const frag = document.createDocumentFragment();
      const { a, b, c, useInterval, m, n } = state;
      const f = x => a * x * x + b * x + c;

      // Grid lines
      for (let gx = -6; gx <= 6; gx++) {
        const [x] = toPx(gx, 0);
        frag.append(svgEl("line", { x1: x, y1: 12, x2: x, y2: 282, stroke: PALETTE.rule, "stroke-width": gx === 0 ? 1.4 : 0.7 }));
        if (gx !== 0 && gx % 2 === 0) {
          frag.append(svgEl("text", { x, y: oy + 15, "text-anchor": "middle", fill: PALETTE.muted, "font-size": 10.5 }, String(gx)));
        }
      }
      for (let gy = -6; gy <= 6; gy++) {
        const [, y] = toPx(0, gy);
        frag.append(svgEl("line", { x1: 16, y1: y, x2: 544, y2: y, stroke: PALETTE.rule, "stroke-width": gy === 0 ? 1.5 : 0.7 }));
        if (gy !== 0 && gy % 2 === 0) {
          frag.append(svgEl("text", { x: ox - 8, y: y + 4, "text-anchor": "end", fill: PALETTE.muted, "font-size": 10.5 }, String(gy)));
        }
      }
      frag.append(svgEl("text", { x: 538, y: oy - 6, "text-anchor": "end", fill: PALETTE.ink, "font-size": 12 }, "x"));
      frag.append(svgEl("text", { x: ox + 10, y: 24, fill: PALETTE.ink, "font-size": 12 }, "y"));

      // Interval shading if active
      if (useInterval) {
        const [mx] = toPx(m, 0), [nx] = toPx(n, 0);
        frag.append(svgEl("rect", { x: mx, y: 12, width: nx - mx, height: 270, fill: PALETTE.emeraldSoft, "fill-opacity": 0.45 }));
        frag.append(svgEl("line", { x1: mx, y1: 12, x2: mx, y2: 282, stroke: PALETTE.emerald, "stroke-width": 1.2, "stroke-dasharray": "4 3" }));
        frag.append(svgEl("line", { x1: nx, y1: 12, x2: nx, y2: 282, stroke: PALETTE.emerald, "stroke-width": 1.2, "stroke-dasharray": "4 3" }));
        frag.append(svgEl("text", { x: mx + 3, y: 25, fill: PALETTE.emerald, "font-size": 11, "font-weight": 700 }, `m=${fmt(m, 1)}`));
        frag.append(svgEl("text", { x: nx - 3, y: 25, "text-anchor": "end", fill: PALETTE.emerald, "font-size": 11, "font-weight": 700 }, `n=${fmt(n, 1)}`));
      }

      const isLinear = Math.abs(a) < 1e-6;
      // Plot full curve
      let pts = [];
      const drawSeg = (arr, color, width) => {
        if (arr.length > 1) {
          frag.append(svgEl("polyline", {
            points: arr.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "),
            fill: "none", stroke: color, "stroke-width": width, "stroke-linejoin": "round"
          }));
        }
      };
      for (let i = 0; i <= 240; i++) {
        const x = -6.5 + (13 * i) / 240;
        const y = f(x);
        if (Math.abs(y) > 7.5) { drawSeg(pts, isLinear ? PALETTE.vermilion : PALETTE.blue, 2.3); pts = []; continue; }
        pts.push(toPx(x, y));
      }
      drawSeg(pts, isLinear ? PALETTE.vermilion : PALETTE.blue, 2.3);

      // Highlight curve on [m, n]
      if (useInterval) {
        const segPts = [];
        for (let i = 0; i <= 80; i++) {
          const x = m + ((n - m) * i) / 80;
          const y = f(x);
          if (Math.abs(y) <= 7.5) segPts.push(toPx(x, y));
        }
        drawSeg(segPts, PALETTE.emerald, 3.8);
      }

      // y-intercept (0, c)
      if (Math.abs(c) <= 6.2) {
        const [cx, cy] = toPx(0, c);
        frag.append(svgEl("circle", { cx, cy, r: 4.5, fill: PALETTE.ink }));
        frag.append(svgEl("text", { x: cx + 8, y: cy + 4, fill: PALETTE.ink, "font-size": 11.5 }, `(0, ${fmt(c, 1)})`));
      }

      if (isLinear) {
        metrics.items.axis.set("无对称轴", "warn");
        metrics.items.vertex.set("无顶点（已退化）", "warn");
        metrics.items.disc.set("不适用 (a=0)", "warn");
        if (Math.abs(b) >= 1e-6) {
          const rx = -c / b;
          if (Math.abs(rx) <= 6.2) {
            const [rPx, rPy] = toPx(rx, 0);
            frag.append(svgEl("circle", { cx: rPx, cy: rPy, r: 5.5, fill: PALETTE.vermilion }));
          }
          metrics.items.roots.set(`一次方程根 x = ${fmt(rx, 2)}`, "warn");
        } else {
          metrics.items.roots.set(Math.abs(c) < 1e-6 ? "恒为零" : "无实根", "warn");
        }
        formula.textContent = `\\(y = ${formatPoly(a, b, c)}\\)（由于 \\(a = 0\\)，二次项消失，退化为直线！）`;
        feedback.dataset.outcome = "fail";
        feedback.textContent = "反例触发：二次函数定义必须要求 a ≠ 0！一旦 a = 0，图像退化为直线，不再具有对称轴、顶点和抛物线开口。";
      } else {
        const h = -b / (2 * a);
        const k = f(h);
        const delta = b * b - 4 * a * c;

        // Axis of symmetry
        if (Math.abs(h) <= 6.4) {
          const [hx] = toPx(h, 0);
          frag.append(svgEl("line", { x1: hx, y1: 12, x2: hx, y2: 282, stroke: PALETTE.muted, "stroke-width": 1.3, "stroke-dasharray": "5 4" }));
          frag.append(svgEl("text", { x: hx + 5, y: 274, fill: PALETTE.muted, "font-size": 11.5, "font-weight": 650 }, `x=${fmt(h, 2)}`));
        }

        // Roots
        let rootText = "无实根";
        if (delta > 1e-6) {
          const sq = Math.sqrt(delta);
          const x1 = (-b - sq) / (2 * a);
          const x2 = (-b + sq) / (2 * a);
          const sorted = [x1, x2].sort((u, v) => u - v);
          rootText = `x₁=${fmt(sorted[0], 2)}, x₂=${fmt(sorted[1], 2)}`;
          for (const r of sorted) {
            if (Math.abs(r) <= 6.4) {
              const [rx, ry] = toPx(r, 0);
              frag.append(svgEl("circle", { cx: rx, cy: ry, r: 5.5, fill: PALETTE.emerald, stroke: PALETTE.paper, "stroke-width": 1.5 }));
            }
          }
        } else if (Math.abs(delta) <= 1e-6) {
          rootText = `重根 x=${fmt(h, 2)}`;
          if (Math.abs(h) <= 6.4) {
            const [rx, ry] = toPx(h, 0);
            frag.append(svgEl("circle", { cx: rx, cy: ry, r: 6, fill: PALETTE.emerald, stroke: PALETTE.paper, "stroke-width": 1.5 }));
          }
        }

        // Draggable vertex
        if (Math.abs(h) <= 6.4 && Math.abs(k) <= 6.4) {
          const [vx, vy] = toPx(h, k);
          frag.append(svgEl("circle", { cx: vx, cy: vy, r: 8.5, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 2, class: "k9-drag" }));
          frag.append(svgEl("text", {
            x: vx, y: a > 0 ? vy + 20 : vy - 12, "text-anchor": "middle",
            fill: PALETTE.ink, "font-size": 11.5, "font-weight": 700
          }, `顶点(${fmt(h, 2)}, ${fmt(k, 2)})`));
        }

        // Interval extrema
        let extText = "";
        if (useInterval) {
          const cands = [{ x: m, y: f(m) }, { x: n, y: f(n) }];
          if (h >= m && h <= n) cands.push({ x: h, y: k });
          cands.sort((u, v) => u.y - v.y);
          const minPt = cands[0], maxPt = cands[cands.length - 1];
          for (const [pt, label, col] of [[minPt, `最小 ${fmt(minPt.y, 2)}`, PALETTE.blue], [maxPt, `最大 ${fmt(maxPt.y, 2)}`, PALETTE.vermilion]]) {
            if (Math.abs(pt.y) <= 6.4) {
              const [px, py] = toPx(pt.x, pt.y);
              frag.append(svgEl("circle", { cx: px, cy: py, r: 6, fill: col, stroke: PALETTE.paper, "stroke-width": 1.6 }));
              frag.append(svgEl("text", { x: px + 8, y: py - 6, fill: col, "font-size": 11.5, "font-weight": 700 }, label));
            }
          }
          extText = `闭区间 [${fmt(m, 1)}, ${fmt(n, 1)}]：min=${fmt(minPt.y, 2)} (x=${fmt(minPt.x, 2)})，max=${fmt(maxPt.y, 2)} (x=${fmt(maxPt.x, 2)})`;
        }

        const lrRule = Math.abs(b) < 1e-6 ? "b=0（轴即 y 轴）" : (a * b > 0 ? "ab>0（左同：轴在左）" : "ab<0（右异：轴在右）");
        metrics.items.axis.set(`x = ${fmt(h, 2)} · ${lrRule}`);
        metrics.items.vertex.set(`(${fmt(h, 2)}, ${fmt(k, 2)})`);
        metrics.items.disc.set(`Δ = ${fmt(delta, 2)}`, delta >= -1e-6 ? "ok" : "warn");
        metrics.items.roots.set(useInterval ? extText : rootText, delta >= -1e-6 ? "ok" : "");

        formula.textContent = `\\(y = ${formatPoly(a, b, c)} = ${fmt(a, 1)}\\left(x ${h >= 0 ? "-" : "+"} ${fmt(Math.abs(h), 2)}\\right)^2 ${k >= 0 ? "+" : "-"} ${fmt(Math.abs(k), 2)}\\)，\\(\\Delta = b^2 - 4ac = ${fmt(delta, 2)}\\)`;
        feedback.dataset.outcome = "pass";
        feedback.textContent = useInterval
          ? `${extText}。${h >= m && h <= n ? "对称轴落在区间内，顶点贡献一端极值！" : "对称轴落在区间外，最值全部在区间端点处取得！"}`
          : `${a > 0 ? "a > 0 开口向上" : "a < 0 开口向下"}；${lrRule}；常数 c = ${fmt(c, 1)} 直接决定与 y 轴交点；${delta > 1e-6 ? "Δ > 0 有两个不同实根。" : Math.abs(delta) <= 1e-6 ? "Δ = 0 抛物线与 x 轴相切。" : "Δ < 0 与 x 轴无交点。"}`;
      }

      fig.svg.replaceChildren(frag);
      fig.caption.textContent = "在坐标平面上可直接拖动黄色顶点，观察一般式系数 b, c 与判别式 Δ 的同步联动。";
    }

    function restore(saved = {}) {
      state = {
        a: clamp(Number.isFinite(saved.a) ? round(saved.a, 1) : 1, -3, 3),
        b: clamp(Number.isFinite(saved.b) ? round(saved.b, 1) : -2, -6, 6),
        c: clamp(Number.isFinite(saved.c) ? round(saved.c, 1) : -3, -5, 5),
        useInterval: Boolean(saved.useInterval),
        m: clamp(Number.isFinite(saved.m) ? round(saved.m, 1) : -1, -5, 4),
        n: clamp(Number.isFinite(saved.n) ? round(saved.n, 1) : 4, -4, 5)
      };
      if (state.m >= state.n - 0.3) state.n = round(Math.min(5, state.m + 1), 1);
      aSlider.set(state.a); bSlider.set(state.b); cSlider.set(state.c);
      mSlider.set(state.m); nSlider.set(state.n);
      intChk.set(state.useInterval);
      intervalBox.hidden = !state.useInterval;
      render();
    }

    node.append(presets, sliderBox, conds, intervalBox, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      snapshot: () => ({ ...state }),
      restore
    };
  }

  // =========================================================================
  // LAB 10: inscribed-circle (jx/fixed-chord-fixed-angle-circle)
  // =========================================================================
  function createInscribedCircleLab() {
    ensureStyles();
    const node = el("div", null, "study-lab k9-lab");
    let state = {
      theta: 60,
      u: 0.38,
      showCircle: true,
      showTarget: true,
      keepTrace: true,
      qx: 2.3,
      qy: -1.9
    };
    let trace = [];

    const thetaSlider = makeSlider("定张角 θ = ∠APB", 25, 135, 1, state.theta, v => {
      state.theta = v;
      trace = [];
      render();
    }, v => `${v}°`);

    const uSlider = makeSlider("动点 P 沿轨迹弧移动", 0.05, 0.95, 0.01, state.u, v => {
      state.u = v;
      recordTrace();
      render();
    }, v => `${Math.round(v * 100)}%`);

    const conds = el("fieldset", null, "study-conditions");
    conds.append(el("legend", "隐圆显示层"));
    const circleChk = makeCheck("显示隐藏外接圆与圆心角 2θ", state.showCircle, v => { state.showCircle = v; render(); });
    const targetChk = makeCheck("显示目标点 Q 与最值连线（一箭穿心）", state.showTarget, v => { state.showTarget = v; render(); });
    const traceChk = makeCheck("保留动点轨迹点迹", state.keepTrace, v => { state.keepTrace = v; render(); });
    conds.append(circleChk.node, targetChk.node, traceChk.node);

    const actions = el("div", null, "study-controls k9-bar");
    actions.append(
      makeButton("调到 90°（直径对直角）", () => { state.theta = 90; thetaSlider.set(90); trace = []; render(); }),
      makeButton("移到 PQ 最小点", () => jumpExtremum("min")),
      makeButton("移到 PQ 最大点", () => jumpExtremum("max")),
      makeButton("清除轨迹", () => { trace = []; render(); }),
      makeButton("复位", () => restore({}))
    );

    const fig = makeFigure("0 0 560 296", "定弦定角隐圆轨迹与最值画板");
    const formula = el("p", null, "study-dynamic-formula");
    const metrics = makeMetricGrid([
      ["ang", "实测 ∠APB"],
      ["center", "对应圆心角与半径 R"],
      ["pq", "当前距离 |PQ|"],
      ["ext", "弧上 |PQ| 最值"]
    ]);
    const feedback = makeFeedback();

    const L = 2.0; // Fixed chord AB = 2L = 4.0, A(-L,0), B(L,0)

    function geom() {
      const thRad = (state.theta * Math.PI) / 180;
      const R = L / Math.sin(thRad);
      const yO = L / Math.tan(thRad);
      const aB = Math.atan2(-yO, L);
      const aA = Math.PI - aB;
      const span = aA - aB; // 2*pi - 2*theta
      const phi = aB + state.u * span;
      const P = [R * Math.cos(phi), yO + R * Math.sin(phi)];
      return { thRad, R, yO, O: [0, yO], aB, aA, span, phi, P };
    }

    function recordTrace() {
      if (!state.keepTrace) return;
      const { P } = geom();
      const last = trace[trace.length - 1];
      if (!last || Math.hypot(P[0] - last[0], P[1] - last[1]) > 0.14) {
        trace.push([P[0], P[1]]);
        if (trace.length > 65) trace.shift();
      }
    }

    function arcExtrema() {
      const g = geom();
      const Q = [state.qx, state.qy];
      const uMin = 0.04, uMax = 0.96;
      const cands = [uMin, uMax];
      const baseAng = Math.atan2(Q[1] - g.yO, Q[0]);
      for (const offset of [0, Math.PI]) {
        let ang = baseAng + offset;
        while (ang < g.aB) ang += 2 * Math.PI;
        while (ang > g.aB + 2 * Math.PI) ang -= 2 * Math.PI;
        const uVal = (ang - g.aB) / g.span;
        if (uVal >= uMin && uVal <= uMax) cands.push(uVal);
      }
      let bestMin = { u: uMin, d: Infinity, pt: null };
      let bestMax = { u: uMin, d: -Infinity, pt: null };
      for (const u of cands) {
        const ang = g.aB + u * g.span;
        const pt = [g.R * Math.cos(ang), g.yO + g.R * Math.sin(ang)];
        const d = Math.hypot(pt[0] - Q[0], pt[1] - Q[1]);
        if (d < bestMin.d) bestMin = { u, d, pt };
        if (d > bestMax.d) bestMax = { u, d, pt };
      }
      return { min: bestMin, max: bestMax };
    }

    function jumpExtremum(kind) {
      const ex = arcExtrema();
      state.u = round(kind === "min" ? ex.min.u : ex.max.u, 3);
      uSlider.set(state.u);
      recordTrace();
      render();
    }

    function getViewport(g) {
      const topY = g.yO + g.R;
      const botY = Math.min(-2.4, g.yO - (state.showCircle ? g.R * 0.55 : 0), state.qy - 0.6);
      const maxX = Math.max(L + 1.2, state.showCircle ? g.R + 0.5 : L + 1.2, Math.abs(state.qx) + 0.8);
      const spanY = Math.max(4.5, topY - botY + 0.9);
      const spanX = Math.max(6.4, maxX * 2 + 0.8);
      const sc = Math.min(500 / spanX, 256 / spanY);
      const midY = (topY + botY) / 2;
      const ox = 280, oy = 148 + midY * sc;
      return {
        sc,
        toPx: (x, y) => [ox + x * sc, oy - y * sc],
        fromPx: (px, py) => [(px - ox) / sc, (oy - py) / sc]
      };
    }

    attachSvgDrag(fig.svg, (px, py) => {
      const g = geom();
      const vp = getViewport(g);
      const [pPx, pPy] = vp.toPx(g.P[0], g.P[1]);
      if (Math.hypot(px - pPx, py - pPy) < 28) return {token:"P",x:pPx,y:pPy};
      if (state.showTarget) {
        const [qPx, qPy] = vp.toPx(state.qx, state.qy);
        if (Math.hypot(px - qPx, py - qPy) < 24) return {token:"Q",x:qPx,y:qPy};
      }
      return null;
    }, (token, px, py) => {
      const g = geom();
      const vp = getViewport(g);
      const [wx, wy] = vp.fromPx(px, py);
      if (token === "P") {
        let ang = Math.atan2(wy - g.yO, wx);
        while (ang < g.aB - 0.5) ang += 2 * Math.PI;
        while (ang > g.aA + 0.5) ang -= 2 * Math.PI;
        state.u = round(clamp((ang - g.aB) / g.span, 0.05, 0.95), 3);
        uSlider.set(state.u);
        recordTrace();
      } else if (token === "Q") {
        state.qx = round(clamp(wx, -4.5, 4.5), 2);
        state.qy = round(clamp(wy, -3.6, 3.6), 2);
      }
      render();
    });

    function render() {
      const g = geom();
      const vp = getViewport(g);
      const frag = document.createDocumentFragment();

      const [ax, ay] = vp.toPx(-L, 0);
      const [bx, by] = vp.toPx(L, 0);
      const [ox, oy] = vp.toPx(0, g.yO);
      const [px, py] = vp.toPx(g.P[0], g.P[1]);

      // Hidden full circumcircle (dashed)
      if (state.showCircle) {
        frag.append(svgEl("circle", {
          cx: ox, cy: oy, r: g.R * vp.sc,
          fill: "rgba(26, 66, 154, 0.04)", stroke: PALETTE.blue,
          "stroke-opacity": 0.45, "stroke-width": 1.4, "stroke-dasharray": "5 4"
        }));
        // Valid upper arc highlighted solid
        const arcPts = [];
        for (let i = 0; i <= 72; i++) {
          const ang = g.aB + (g.span * i) / 72;
          arcPts.push(vp.toPx(g.R * Math.cos(ang), g.yO + g.R * Math.sin(ang)));
        }
        frag.append(svgEl("polyline", {
          points: arcPts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "),
          fill: "none", stroke: PALETTE.blue, "stroke-width": 2.1, "stroke-opacity": 0.72
        }));
        // Radii OA, OB and center O
        frag.append(svgEl("line", { x1: ox, y1: oy, x2: ax, y2: ay, stroke: PALETTE.emerald, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
        frag.append(svgEl("line", { x1: ox, y1: oy, x2: bx, y2: by, stroke: PALETTE.emerald, "stroke-width": 1.5, "stroke-dasharray": "4 3" }));
        frag.append(svgEl("circle", { cx: ox, cy: oy, r: 4.5, fill: PALETTE.emerald }));
        frag.append(svgEl("text", { x: ox + 9, y: oy + 4, fill: PALETTE.emerald, "font-size": 12, "font-weight": 700 }, `O（圆心角 ${state.theta <= 90 ? 2 * state.theta : 360 - 2 * state.theta}°）`));
      }

      // Trace dots left by P
      if (state.keepTrace) {
        for (let i = 0; i < trace.length; i++) {
          const [tx, ty] = vp.toPx(trace[i][0], trace[i][1]);
          frag.append(svgEl("circle", {
            cx: tx, cy: ty, r: 3.1,
            fill: PALETTE.yellow, "fill-opacity": 0.55 + 0.45 * (i / Math.max(1, trace.length)),
            stroke: "#B58600", "stroke-width": 0.7
          }));
        }
      }

      // Target Q and "一箭穿心" line through O
      const ex = arcExtrema();
      const curPQ = Math.hypot(g.P[0] - state.qx, g.P[1] - state.qy);
      if (state.showTarget) {
        const [qx, qy] = vp.toPx(state.qx, state.qy);
        // Line from Q through O to farthest/nearest on arc
        const [minPx, minPy] = vp.toPx(ex.min.pt[0], ex.min.pt[1]);
        const [maxPx, maxPy] = vp.toPx(ex.max.pt[0], ex.max.pt[1]);
        frag.append(svgEl("line", { x1: qx, y1: qy, x2: maxPx, y2: maxPy, stroke: PALETTE.emerald, "stroke-width": 1.3, "stroke-dasharray": "3 3" }));
        frag.append(svgEl("line", { x1: px, y1: py, x2: qx, y2: qy, stroke: PALETTE.vermilion, "stroke-width": 2 }));
        frag.append(svgEl("circle", { cx: minPx, cy: minPy, r: 4, fill: PALETTE.emerald }));
        frag.append(svgEl("circle", { cx: maxPx, cy: maxPy, r: 4, fill: PALETTE.emerald }));
        frag.append(svgEl("circle", { cx: qx, cy: qy, r: 7.5, fill: PALETTE.vermilion, stroke: PALETTE.paper, "stroke-width": 1.8, class: "k9-drag" }));
        frag.append(svgEl("text", { x: qx + 11, y: qy + 4, fill: PALETTE.vermilion, "font-size": 12.5, "font-weight": 700 }, "拖动 Q"));
      }

      // Triangle APB and fixed chord AB
      frag.append(svgEl("polygon", {
        points: `${ax.toFixed(1)},${ay.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)}`,
        fill: "rgba(26, 66, 154, 0.10)", stroke: PALETTE.blue, "stroke-width": 2.2, "stroke-linejoin": "round"
      }));
      frag.append(svgEl("line", { x1: ax, y1: ay, x2: bx, y2: by, stroke: PALETTE.ink, "stroke-width": 3.4 }));

      // Endpoints A, B and draggable P
      frag.append(svgEl("circle", { cx: ax, cy: ay, r: 5, fill: PALETTE.ink }));
      frag.append(svgEl("circle", { cx: bx, cy: by, r: 5, fill: PALETTE.ink }));
      frag.append(svgEl("text", { x: ax - 14, y: ay + 5, fill: PALETTE.ink, "font-size": 13, "font-weight": 700 }, "A"));
      frag.append(svgEl("text", { x: bx + 9, y: by + 5, fill: PALETTE.ink, "font-size": 13, "font-weight": 700 }, "B"));

      frag.append(svgEl("circle", { cx: px, cy: py, r: 9, fill: PALETTE.yellow, stroke: PALETTE.ink, "stroke-width": 2, class: "k9-drag" }));
      frag.append(svgEl("text", { x: px, y: py - 13, "text-anchor": "middle", fill: PALETTE.ink, "font-size": 12.5, "font-weight": 700 }, `拖动 P (${state.theta}°)`));

      fig.svg.replaceChildren(frag);

      // Verify actual ∠APB numerically
      const v1 = [-L - g.P[0], -g.P[1]];
      const v2 = [L - g.P[0], -g.P[1]];
      const dot = v1[0] * v2[0] + v1[1] * v2[1];
      const cosAng = clamp(dot / (Math.hypot(...v1) * Math.hypot(...v2)), -1, 1);
      const measuredDeg = (Math.acos(cosAng) * 180) / Math.PI;
      const hitMin = Math.abs(curPQ - ex.min.d) < 0.03;
      const hitMax = Math.abs(curPQ - ex.max.d) < 0.03;

      metrics.items.ang.set(`${fmt(measuredDeg, 1)}°（恒定）`, "ok");
      metrics.items.center.set(`2θ = ${2 * state.theta}° · R = ${fmt(g.R, 2)}`);
      metrics.items.pq.set(fmt(curPQ, 3), hitMin || hitMax ? "ok" : "");
      metrics.items.ext.set(`最小 ${fmt(ex.min.d, 2)} / 最大 ${fmt(ex.max.d, 2)}`);

      formula.textContent = `定弦 \\(AB = 4\\)、定角 \\(\\angle APB = ${state.theta}^\\circ\\) \\(\\Longrightarrow\\) 隐圆半径 \\(R = \\frac{AB}{2\\sin\\theta} \\approx ${fmt(g.R, 2)}\\)，圆心 \\(O(0, ${fmt(g.yO, 2)})\\)`;
      feedback.dataset.outcome = "pass";
      if (state.theta === 90) {
        feedback.textContent = "当 θ = 90° 时，定弦 AB 恰好成为隐圆的直径（圆心 O 落在 AB 中点），这就是“直径所对圆周角为直角”的逆用！";
      } else if (hitMin || hitMax) {
        feedback.textContent = `动点 P 已触及距 Q 的${hitMin ? "最小" : "最大"}值（${fmt(curPQ, 3)}）！连线 QO 穿心交圆弧处正是“一箭穿心”最值点。`;
      } else {
        feedback.textContent = `拖动黄色动点 P 沿轨迹滑动，观察留下的黄色点迹如何自动拼出圆弧；亦可拖动红点 Q 观察“一箭穿心”最值线 QO。`;
      }
      fig.caption.textContent = "先取消勾选“显示隐藏外接圆”，手动拖动 P 留下黄色点迹，再重新打开隐圆核对点迹是否严丝合缝落在圆弧上！";
    }

    function restore(saved = {}) {
      state = {
        theta: clamp(Number.isFinite(saved.theta) ? Math.round(saved.theta) : 60, 25, 135),
        u: clamp(Number.isFinite(saved.u) ? saved.u : 0.38, 0.05, 0.95),
        showCircle: saved.showCircle !== undefined ? Boolean(saved.showCircle) : true,
        showTarget: saved.showTarget !== undefined ? Boolean(saved.showTarget) : true,
        keepTrace: saved.keepTrace !== undefined ? Boolean(saved.keepTrace) : true,
        qx: clamp(Number.isFinite(saved.qx) ? saved.qx : 2.3, -4.5, 4.5),
        qy: clamp(Number.isFinite(saved.qy) ? saved.qy : -1.9, -3.6, 3.6)
      };
      trace = [];
      thetaSlider.set(state.theta);
      uSlider.set(state.u);
      circleChk.set(state.showCircle);
      targetChk.set(state.showTarget);
      traceChk.set(state.keepTrace);
      recordTrace();
      render();
    }

    const sliders = el("div", null, "k9-sliders");
    sliders.append(thetaSlider.node, uSlider.node);
    node.append(sliders, conds, actions, fig.node, formula, metrics.node, feedback);
    restore(state);

    return {
      node,
      snapshot: () => ({ ...state }),
      restore
    };
  }

  // =========================================================================
  // STUDY DATA (matching library/study-data.js exact schema)
  // =========================================================================
  const STUDY_DATA = {
    "place-value": {
      route: "p4a/place-value-blocks",
      title: "位值积木与进制打包台",
      ask: "同样写下数字 1，为什么在不同位置上表示的大小完全不同？",
      intuition: "位值制把一堆零散方块按固定进率反复打包：十进制每满 10 块绑成一条、每满 10 条拼成一板；二进制则每满 2 块就立刻升级到左邻数位。",
      explore: "先把十进制调到 «99»，点一次 +1 观察连续两次满十打包进百位；再点 -1 体验退一拆十。随后切换到二进制，把数值调到 «15» 再加 «1»，比较两种进制的打包规则。",
      formal: "在 «b» 进制（«b\\ge 2» 为整数）中，非负整数可唯一展开为 «\\sum_{k=0}^{m} d_k b^k»，其中各位数码满足 «0\\le d_k < b»。每向左移动一位，计数单位扩大到原来的 «b» 倍。",
      terms: [
        ["数位与位权", "同一个数码写在不同位置上，乘以不同的底数幂 «b^k»。", "十进制中 «127=1\\times10^2+2\\times10^1+7\\times10^0»，三个数码的位权分别是 «100,10,1»。"],
        ["满 «b» 进一", "某一位攒满 «b» 个单位时，必须整体打包为高一位的 «1» 个单位。", "十进制中 «9+1» 进成 «10»；二进制中 «(1)_2+(1)_2=(10)_2»。"],
        ["退一当 «b»", "某一位不够减时，向高一位借 «1»，拆开后变成低一位的 «b» 个单位。", "十进制中 «100-1» 先把 1 块百格板拆成 10 条十格，再拆 1 条成 10 个一，得 «99»。"]
      ],
      proofTitle: "为什么位值展开能省去无穷多的新符号？",
      proof: [
        ["十进制下，如果只用 «0» 到 «9» 这十个符号，为什么仍然能表示比 «9» 大得多的数？",
         "因为靠位置区分不同倍数的计数单位",
         "因为可以把大于 «9» 的数省略不写",
         "省略高位会丢失数值大小。",
         "观察十位上的 1 根长条包含多少个单位块。",
         "位置本身携带了 «10^k» 的权重信息。",
         "借助位置赋予的位权 «1,10,100,\\dots»，只用 «0\\sim 9» 十个数码就能唯一表示任意非负整数。"],
        ["为什么二进制中某一位的数码只能是 «0» 或 «1»，不能写 «2»？",
         "因为满 «2» 就要立刻打包进高一位",
         "因为数字 «2» 在数学上不存在",
         "数字 «2» 本身存在，只是在二进制中应改写为 «(10)_2»。",
         "回想十进制为什么不在个位写数码 «10»。",
         "每一位能保留的最大散块数是进率减一。",
         "在底数 «b» 的位值制里，一旦攒够 «b» 块就能换高一位的 1 块，故每位数码严格满足 «0\\le d_k\\le b-1»。"]
      ],
      counter: "若忽略位权而只把各位数字直接相加，会把 «105» 与 «15» 混为一谈；在十进制中漏写中间占位零，也会使百位的 «1» 错降到十位。",
      transfer: [
        "二进制数 «(10110)_2» 对应的十进制数是多少？",
        "«22»",
        "«11»",
        "把每位为 «1» 的位置乘上对应的 «2» 的幂次再相加。",
        "从右到左位权依次为 «1,2,4,8,16»，故 «16+4+2=22»。"
      ],
      research: "如果规定每一位的进率固定为 «3»（三进制），前四位从右到左的位权分别是什么？用最少的砝码在天平两侧称重为什么和三进制有关？",
      relations: [
        ["课标主线", "p4a/base-ten-counting", "十进制计数法"],
        ["大数分级", "p4a/integer-place-groups", "个级、万级和亿级"],
        ["读写占位", "p4a/read-and-write-large", "按数级读写大数"]
      ]
    },
    "area-shearing": {
      route: "p5a/parallel-area-shearing",
      title: "图形割补与拉窗帘等积台",
      ask: "把三角形顶点像拉窗帘一样水平拖得很斜，为什么面积一点也没变？",
      intuition: "只要顶点沿着与底边平行的轨道滑动，每一层水平薄条的宽度和总层高都原封不动，改变的只是各层之间的水平错位。",
      explore: "先左右拖动黄色顶点，开启水平等宽条带观察每层切片；再勾选「打破平行（倾斜上轨）」并拖动，观察高度和面积变化量如何立刻跳红。",
      formal: "若三角形（或平行四边形）的底边 «a» 固定，对边或对顶点在距底边恒为 «h» 的平行线上移动，则面积恒为 «S=\\frac12 ah»（或 «S=ah»），与侧边倾斜程度无关。",
      terms: [
        ["同底等高", "底边长度 «a» 不变，且顶点到底边所在直线的垂直距离 «h» 保持相等。", "无论钝角三角形拉得多扁，只要顶点仍在同一条平行线上，面积就与原图完全相同。"],
        ["垂直高 «h»", "从顶点向底边所在直线作垂线的线段长度，而不是斜着画的侧边长度。", "钝角三角形的高可以落在底边延长线上，但公式 «\\frac12 ah» 依旧成立。"],
        ["等宽水平切片", "把图形切成大量等厚水平薄条后做水平错位，面积总和保持不变。", "这正是高阶几何中卡瓦列里（祖暅）原理在平面上的最简雏形。"]
      ],
      proofTitle: "为什么“拉窗帘”必须依赖平行条件？",
      proof: [
        ["顶点沿平行于底边 «AB» 的直线移动时，什么几何量严格保持不变？",
         "顶点到底边所在直线的垂直距离 «h»",
         "另外两条斜边的周长之和",
         "拉得越斜，两侧边越长，周长会不断增大。",
         "观察图中竖直虚线与底边的直角标记。",
         "两条平行线之间的处处垂直距离相等。",
         "平行线间距离处处相等，故高 «h» 恒定，配合固定底 «a»，面积 «\\frac12 ah» 严格守恒。"],
        ["一旦把上轨倾斜（打破平行），为什么面积守恒立即失效？",
         "因为水平移动的同时改变了垂直高 «h»",
         "因为底边 «a» 被拉长了",
         "底边 «AB» 固定在地面轨道上并未改变。",
         "勾选「打破平行」并向右拖动，看读数框里的 «h»。",
         "斜轨上点的纵坐标随横坐标线性变化。",
         "不平行轨道上的点到底边距离不再恒定，高 «h» 变化导致面积随之线性增减。"]
      ],
      counter: "勾选「打破平行（倾斜上轨）」后向右拉动顶点，尽管仍沿直线滑动，高 «h» 增大导致面积立刻偏离初始值，说明“顶点在直线上滑动”不够，必须与底边平行。",
      transfer: [
        "平行四边形 «ABCD» 与三角形 «EBC» 共用底边 «BC»，且点 «E» 落在边 «AD» 所在直线上。两图形面积有什么关系？",
        "三角形面积恰好是平行四边形面积的一半",
        "只有当 «E» 是 «AD» 中点时才是一半",
        "比较二者同底 «BC» 上的高是否相等。",
        "因为 «AD\\parallel BC»，«E» 到 «BC» 的距离恒等于平行四边形的高 «h»，故 «S_{\\triangle EBC}=\\frac12 BC\\cdot h = \\frac12 S_{ABCD}»。"
      ],
      research: "如果保持周长固定而不是保持高固定，拉动三角形的顶点时面积还会守恒吗？什么时候面积最大？",
      relations: [
        ["平行四边形面积", "p5a/parallelogram-area", "平行四边形的面积"],
        ["三角形面积", "p5a/triangle-area", "三角形的面积"],
        ["平行线距离", "p4a/parallel", "平行线"]
      ]
    },
    "pi-wheel": {
      route: "p6a/pi-wheel-and-circle-slicing",
      title: "圆周率滚轮与化圆为方切片器",
      ask: "圆的边界全是弯的，为什么周长和面积都能用同一个数 «\\pi» 精确刻画？",
      intuition: "把轮子在直尺上滚满一整圈，弯曲的周长被拉直为约 «3.1416» 倍直径；把圆切碎成极细的扇形交错拼插，圆又化身为底为半周长 «\\pi r»、高为半径 «r» 的长方形。",
      explore: "先在「滚轮测周长」里改不同直径 «d» 并滚满一圈，验证 «s/d» 始终停在 «\\pi»；再切到「扇形切拼面积」，把等分数 «n» 从 «4» 逐步推到 «128»，观察波浪边如何拉直成 «\\pi r\\times r» 矩形。",
      formal: "任意圆的周长与直径之比为常数 «\\pi=\\frac{C}{d}»，故 «C=\\pi d=2\\pi r»。将圆 «n» 等分为小扇形交错拼接，当 «n\\to\\infty» 时极限矩形的长为 «\\pi r»、宽为 «r»，从而面积 «S=\\pi r^2»。",
      terms: [
        ["圆周率 «\\pi»", "任意圆的周长除以直径所得的不变比值，约为 «3.14159\\dots»。", "把直径从 «1» 放大到 «2»，周长同步放大 «2» 倍，比值 «C/d» 纹丝不动。"],
        ["以直代曲", "用大量极窄的扇形或折线逼近弯曲边界，在细分极限中消除误差。", "当 «n=128» 时，每瓣圆心角仅 «2.8^\\circ»，扇形弧边与弦长几乎无法分辨。"],
        ["«S=\\pi r^2»", "圆面积等于半周长 «\\pi r» 乘以半径 «r»。", "注意公式对半径平方：半径变为 «2» 倍，面积变为 «4» 倍。"]
      ],
      proofTitle: "为什么周长里的 «\\pi» 和面积里的 «\\pi» 是同一个数？",
      proof: [
        ["把圆均分成 «n»（偶数）个小扇形，上下各取一半交错拼合后，上下两条波浪边的弧长之和各是多少？",
         "各为半个圆周，即 «\\pi r»",
         "各为整条圆周，即 «2\\pi r»",
         "上下两边合起来才组成完整的圆周 «2\\pi r»。",
         "数一数上沿由几个扇形弧组成。",
         "上沿恰好占总弧数的一半。",
         "整圆周长为 «2\\pi r»，上下各分得一半扇形弧，因此拼图底长趋近 «\\pi r»。"],
        ["当等分数 «n» 不断加倍时，拼合图形左右两侧的斜边会趋向什么状态？",
         "长度恒为半径 «r»，且越来越垂直于底边",
         "长度越来越短并趋近于零",
         "每一刀都从圆心切到圆周，斜边长度始终等于半径 «r»。",
         "观察单个扇形的圆心角 «360^\\circ/n» 如何变化。",
         "夹角趋于 «0^\\circ» 时，两侧半径几乎重合为垂直高。",
         "极限图形变成底 «\\pi r»、高 «r» 的长方形，因此圆面积 «S=(\\pi r)\\cdot r=\\pi r^2»，与周长共享同一个 «\\pi»。"]
      ],
      counter: "把 «n=4» 或 «n=8» 时的粗切扇形直接当成长方形，会看到明显的拱形弧凸与倾斜侧边；把 «3.14» 当作 «\\pi» 的精确值也会在大半径圆上累积误差。",
      transfer: [
        "一个圆的周长是 «12\\pi» 厘米，用化圆为方思想求它的面积（保留 «\\pi»）。",
        "«36\\pi» 平方厘米",
        "«144\\pi» 平方厘米",
        "先由 «2\\pi r=12\\pi» 算出半径 «r»，再求 «\\pi r^2»。",
        "半径 «r=6» 厘米，半周长 «6\\pi» 厘米，面积为 «6\\pi\\times 6=36\\pi» 平方厘米。"
      ],
      research: "如果不按扇形切，而是把圆想象成一圈圈极细的同心圆绳子剪开拉直，它们会排成什么平面图形？这个图形的面积公式同样给出 «\\pi r^2» 吗？",
      relations: [
        ["圆周率概念", "p6a/pi-as-ratio", "圆周率"],
        ["圆的周长", "p6a/circle-circumference", "圆的周长公式"],
        ["圆的面积", "p6a/circle-area", "圆的面积公式"]
      ]
    },
    "chicken-rabbit": {
      route: "px/chicken-rabbit-balance",
      title: "鸡兔同笼抬脚替换天平",
      ask: "不知道鸡和兔各几只，为什么把它们全看成鸡再一只只替换，就能精准算出来？",
      intuition: "总头数固定时，每把 1 只 2 脚的鸡换成 1 只 4 脚的兔，总脚数精确增加 2；或者让全员同时抬起 2 只脚，地面上剩下的全都是兔脚。",
      explore: "先点「全设为鸡」，再逐次点击「1只鸡换1只兔」观察天平如何每步加 2 脚逼近目标；然后勾选「全员抬起两只脚」对照一步除法；最后点「测试无解反例」看看奇数脚为什么永远配不平。",
      formal: "设鸡有 «c» 只、兔有 «r» 只，满足 «c+r=H» 与 «2c+4r=L»。消元得 «2(H-r)+4r=L\\implies 2r=L-2H\\implies r=\\frac{L-2H}{2}»，存在非负整数解当且仅当 «2H\\le L\\le 4H» 且 «L» 为偶数。",
      terms: [
        ["单次替换增量", "保持总头数不变，用 1 只兔替换 1 只鸡，总脚数增加 «4-2=2»。", "若全部为鸡时差 «8» 只脚，就只需替换 «8\\div 2=4» 次。"],
        ["抬脚消元法", "令全部 «H» 只动物同时抬起 2 只脚，共抬走 «2H» 只脚。", "鸡已 0 脚着地，每只兔剩 2 脚着地，故着地脚数除以 2 即为兔数。"],
        ["奇偶与区间边界", "脚数 «L=2(c+2r)» 必为偶数，且介于全鸡 «2H» 与全兔 «4H» 之间。", "若 «H=10,L=27»，由于 «27» 是奇数，天平在任意整数配比下都无法平衡。"]
      ],
      proofTitle: "为什么抬脚法和假设替换法在代数上是同一回事？",
      proof: [
        ["从方程 «2c+4r=L» 中减去 «2(c+r)=2H»，左边化简成什么？",
         "«2r»",
         "«2c»",
         "每只鸡的 «2c» 与 «2c» 恰好完全抵消。",
         "把 «2(c+r)» 展开成 «2c+2r»。",
         "再用 «(2c+4r)-(2c+2r)»。",
         "«(2c+4r)-2(c+r)=2r=L-2H»，几何上就是全员抬走 «2H» 只脚后只剩每只兔的 2 只脚。"],
        ["若 «L» 为奇数，为什么无论怎么调整非负整数 «c,r» 都不可能平衡？",
         "因为 «2c+4r=2(c+2r)» 永远是偶数",
         "因为兔子的数量不能是奇数",
         "兔数完全可以是奇数，但乘以 4 后依然是偶数。",
         "检查 «2c» 和 «4r» 各自的奇偶性。",
         "偶数加偶数必为偶数。",
         "等式左边恒为偶数，右边 «L» 为奇数时出现奇偶矛盾，故无整数解。"]
      ],
      counter: "点击「测试无解反例 (奇数脚)」把目标设为 «H=10, L=27»，或在滑块上把 «L» 调到小于 «2H» 或大于 «4H»，会看到天平无论怎样替换都无法水平。",
      transfer: [
        "停车场共有两轮车和四轮车 «15» 辆，总轮数为 «46» 个。四轮车有多少辆？",
        "«8» 辆",
        "«7» 辆",
        "令所有车先抬起 2 个轮子，共抬走 «30» 个轮子。",
        "剩余 «46-30=16» 个轮子全属于四轮车，每辆剩 2 个，故四轮车有 «16\\div 2=8» 辆。"
      ],
      research: "如果笼子里出现第三种动物（例如 6 脚昆虫），仅靠头数和脚数两个条件还能唯一确定三种动物的数量吗？还需要补充什么条件？",
      relations: [
        ["等式建模", "p5a/represent-equal-quantities", "用含字母的等式表示数量关系"],
        ["奇偶性质", "p5b/parity-of-sums", "奇数和偶数相加的奇偶性"],
        ["二元方程组", "j7b/linear-system", "二元一次方程组"]
      ]
    },
    "cube-nets": {
      route: "p5b/cube-eleven-nets",
      title: "正方体 11 种展开图 3D 折叠器",
      ask: "同样把 6 个小正方形连在一起，为什么有些能折成正方体，而“田”字和“凹”字却会撞面？",
      intuition: "展开图能否封闭成正方体，关键看沿公共棱逐个折起 90° 后，6 个正方形是否恰好分别占领上、下、左、右、前、后六个不同朝向而不重叠。",
      explore: "试着折起 1-4-1、2-3-1、2-2-2 和 3-3 四种展开图，再换成「田字格」或「凹字型」。哪些面会撞到一起？",
      formal: "由 6 个边长相等的正方形沿公共边连通组成的平面六连块，能折叠成封闭正方体当且仅当折合后 6 个面的外法向量遍历 «\\{\\pm e_1,\\pm e_2,\\pm e_3\\}» 且互不重合。除去旋转与翻转等价，恰有 11 种有效展开图（1-4-1 六种、2-3-1 三种、2-2-2 一种、3-3 一种）。",
      terms: [
        ["相对面判定", "折合后法向量互为相反数的两面成为相对面，在展开图里常呈“隔一格（一字型）”或“Z 字两端”。", "在有效预设下，底栏会自动列出三组相对面编号。"],
        ["禁区结构（田、凹、一字五连）", "含 2×2 田字环、凹字夹角或一行超过 4 格的图形，折起时必产生两面重合。", "一行排 5 个正方形折起时，第 5 格会直接叠在第 1 格上。"],
        ["生成树与无环性", "任何有效的 6 面正方体展开图在面邻接图上都是一棵树（6 顶点、5 条折痕棱、无回路）。", "包含 2×2 田字格就出现了 4 格回路，必然破坏单值折叠。"]
      ],
      proofTitle: "为什么含 2×2 “田”字结构的 6 连块一定折不成正方体？",
      proof: [
        ["在 2×2 田字格的四个正方形交汇的公共顶点处，原来平面上有几个直角拼成 «360^\\circ»？",
         "«4» 个直角",
         "«3» 个直角",
         "平面上围绕田字格中心有四块正方形，每块贡献一个 «90^\\circ» 角。",
         "数一数正方体每个顶点处实际汇集了几个面。",
         "正方体每个角只由三个正方形面围成 «270^\\circ»。",
         "正方体每个顶点只能容下 3 个直角面（共 «270^\\circ»），田字格中心挤了 4 个面，沿棱折起 90° 后必然有两个面撞在一起。"],
        ["如果一行连续排了 5 个正方形，折起 90° 后第 5 个面会落到哪里？",
         "与第 1 个面完全重合",
         "自动封住右侧空口",
         "连续四次 90° 旋转刚好转过 «360^\\circ» 回到起点。",
         "把 4 格看作围成正方体一圈的四个侧面。",
         "第 5 格继续同方向转 90° 会覆盖首格。",
         "绕同一方向折四次刚好绕正方体一周，第 5 格与第 1 格法向相同而重叠，留下未封口的空面。"]
      ],
      counter: "点击「反例：田字格」「反例：凹字型」或「反例：一字排开」，将 3D 折叠滑块推到 100%，朱红色高亮清楚标出发生重叠碰撞的面以及未能封口的缺面数。",
      transfer: [
        "下列哪一种行分布结构绝对不可能折成正方体？",
        "某处出现 2×2 的田字格",
        "三行分别排 2 格、2 格、2 格的阶梯形",
        "回忆正方体一个顶点周围最多能汇集几个面。",
        "2-2-2 阶梯形是 11 种有效展开图之一；而任何含 2×2 田字格的图形都会在公共顶点处撞面重叠。"
      ],
      research: "如果改用正四面体（4 个等边三角形面），一共有多少种互不相同的展开图？它们中会不会也出现类似“田字格”的重叠反例？",
      relations: [
        ["展开图基础", "p5b/surface-area", "表面积和展开图"],
        ["正方体特征", "p5b/cube-as-cuboid", "正方体是特殊的长方体"],
        ["表面积公式", "p5b/cube-surface-area", "正方体表面积公式"]
      ]
    },
    "figurate-numbers": {
      route: "px/odd-squares-and-infinite-halving",
      title: "数形结合：奇数平方与无穷割方台",
      ask: "不用死算加法，怎样一眼看出前 «n» 个奇数之和正好等于 «n^2»，以及无限个一半加起来为什么逼近 «1»？",
      intuition: "把数画成面积：每个新奇数 «2k-1» 恰好是一条 L 形边框，一层层包在旧正方形外侧；而每次切走剩余正方形的一半，总和永远等于 1 减去那个越来越小的余角。",
      explore: "在「L形奇数拼平方」里点下一步观察铬黄 L 形边框如何把 «(n-1)^2» 推进到 «n^2»；再切到「无穷二分正方形」，把 «k» 逐步推到 «10»，观察未涂色余角 «1/2^k» 如何收缩。",
      formal: "对任意正整数 «n,k»，恒有奇数求和公式 «\\sum_{i=1}^{n}(2i-1)=n^2» 与等比二分求和公式 «\\sum_{i=1}^{k}\\frac{1}{2^i}=1-\\frac{1}{2^k}»，且当 «k\\to\\infty» 时 «1-\\frac{1}{2^k}\\to 1»。",
      terms: [
        ["L 形拐角（磬折形）", "包在 «(n-1)\\times(n-1)» 正方形右侧与上方的单层边框。", "右侧 «n-1» 格、上方 «n-1» 格加右上角 «1» 格，正好 «2n-1» 格。"],
        ["余角减法思想", "不去硬通分相加所有涂色块，而是用总面积 «1» 减去剩下的空白角。", "只要看清最后一块空白是 «\\frac{1}{2^k}»，就能一步写出总和 «1-\\frac{1}{2^k}»。"],
        ["有限步与极限", "对任意有限的 «k»，部分和严格小于 «1»；只有 «k\\to\\infty» 时极限才等于 «1»。", "当 «k=10» 时总和为 «\\frac{1023}{1024}»，仍差 «\\frac{1}{1024}»。"]
      ],
      proofTitle: "几何图形怎样直接给出两道代数恒等式的证明？",
      proof: [
        ["已知前 «n-1» 个奇数拼成了边长 «n-1» 的正方形，要拼成边长 «n» 的正方形需要补多少格？",
         "«(n-1)+(n-1)+1=2n-1» 格",
         "«2n» 格",
         "如果右侧补 «n» 格且上方也补 «n» 格，右上角那一格会被重复计算一次。",
         "把新边框拆成右列、上行与右上角三部分。",
         "右列与上行各长 «n-1»，中间夹着 1 个角块。",
         "所补 L 形恰含 «2n-1» 格，即第 «n» 个奇数，故 «(n-1)^2+(2n-1)=n^2»，归纳即得全部结论。"],
        ["在单位正方形里第 «k» 次切走剩余区域的一半后，未涂色面积与刚切下的第 «k» 块面积有什么关系？",
         "两者恰好相等，都是 «\\frac{1}{2^k}»",
         "未涂色面积是刚切下那块的一半",
         "把一块区域对半切，留下的那半与取走的那半大小一样。",
         "检验 «k=1» 和 «k=2» 时空白角与最后一块的大小。",
         "每次对半切分都会留下与当次切块等大的余角。",
         "全部涂色面积等于整块正方形面积 «1» 减去唯一余角 «\\frac{1}{2^k}»，即 «\\sum_{i=1}^k \\frac{1}{2^i}=1-\\frac{1}{2^k}»。"]
      ],
      counter: "如果在奇数求和中漏掉开头的 «1»（从 «3+5+7» 起算），拼出的是中心挖空 1 格的空心方框，不再等于 «n^2»；在二分求和中若把有限步 «k=10» 误写成严格等于 «1»，就忽略了仍存在的 «1/1024» 余角。",
      transfer: [
        "快速计算 «1+3+5+\\cdots+19» 的值，它等于哪个自然数的平方？",
        "«10^2=100»",
        "«19^2=361»",
        "先数清 «19=2n-1» 是第几个奇数，而不是把 «19» 直接平方。",
        "由 «2n-1=19» 得 «n=10»，因此前 10 个奇数之和为 «10^2=100»。"
      ],
      research: "如果把每次切走剩余部分的 «\\frac12» 改成每次切走剩余部分的 «\\frac23»（即 «\\frac23+\\frac29+\\frac{2}{27}+\\cdots»），余角变成什么？你能画出对应的几何割方图吗？",
      relations: [
        ["正方形面积", "p5a/formulas-with-letters", "用字母写公式和运算律"],
        ["分数乘法面积", "p6a/multiply-two-fractions", "分数乘分数"],
        ["数列极限", "analysis1/analysis1-2-12", "数列极限"]
      ]
    },
    "congruence-ssa": {
      route: "j8a/ssa-counterexample",
      title: "全等判定与 SSA 破局实验室",
      ask: "知道了两条边和一个角，为什么“边角边 (SAS)”就能锁死三角形，而“边边角 (SSA)”却不行？",
      intuition: "在 SSA 里，已知角没有夹在两已知边之间，第三条边像一根绕端点摆动的圆规腿：当它比垂高长但比邻边短时，圆弧会在底边射线上扫出锐角和钝角两个不同落点。",
      explore: "拖圆周上的黄点改变半径，比较两个交点处的角 B₁、B₂。点「调到圆与射线相切」，再向内或向外拖动，看解的个数怎样改变。",
      formal: "给定 «\\angle A\\in(0^\\circ,90^\\circ)»、邻边 «b=AC» 与对边 «a=BC»，设垂高 «h=b\\sin A»。当 «h<a<b» 时，以 «C» 为圆心、«a» 为半径的圆与射线 «AB» 有两个正交点 «B_1,B_2»，给出两个不全等三角形（«\\angle B_1+\\angle B_2=180^\\circ»）。",
      terms: [
        ["圆规双交点", "以 «C» 为圆心、对边 «a» 为半径画圆，与底边射线的交点个数决定解的个数。", "当 «b\\sin A<a<b» 时有两个交点 «B_1,B_2»，直接否决 SSA 判定。"],
        ["互补角关系", "两个 SSA 反例三角形在顶点 «B_1,B_2» 处的内角之和恰好为 «180^\\circ»。", "因为 «CB_1=CB_2=a»，«\\triangle CB_1B_2» 为等腰三角形，底角相等从而与补角成互补。"],
        ["相切的临界情形", "当 «a=b\\sin A» 时，圆弧与底边射线相切，双解合二为一成直角三角形。", "在本构图中，已知锐角 A 与 AC，垂足 B 唯一。若另已知是直角三角形，也可用斜边和一条直角边作 HL 判定。"]
      ],
      proofTitle: "为什么 SSA 恰好在 «b\\sin A < a < b» 时产生两个不全等三角形？",
      proof: [
        ["过点 «C» 向底边射线作垂线，垂足为 «H»，垂线段 «CH» 的长度是多少？",
         "«h=b\\sin A»",
         "«b\\cos A»",
         "«b\\cos A» 是底边上的投影长 «AH»，不是垂高。",
         "在直角三角形 «AHC» 中看 «\\angle A» 的对边与斜边。",
         "对边除以斜边等于 «\\sin A»。",
         "由 «\\sin A=CH/b» 得垂高 «h=b\\sin A»。半径 «a>h» 时圆与底边直线必有两个交点。"],
        ["要使这两个交点都落在射线 «AB» 的正方向上（即都能构成含 «\\angle A» 的三角形），半径 «a» 还要满足什么上界？",
         "«a<b»",
         "«a>b»",
         "若 «a\\ge b»，左侧交点会越过顶点 «A» 落到射线反向延长线上。",
         "比较点 «C» 到点 «A» 的距离 «b» 与圆半径 «a»。",
         "圆不能把顶点 «A» 包在内部或压在边上。",
         "当 «a<b» 时，«A» 在圆外，两个交点 «B_1,B_2» 全位于射线正方向，得到两个共享 «(a,b,\\angle A)» 却不全等的三角形。"]
      ],
      counter: "取 «\\angle A=36^\\circ, b=5, a=3.6»，垂高 «h\\approx 2.94<3.6<5»，立即构造出角 B 为锐角与角 B 为钝角的两个不同解。切换到 AAA 模式还可看到缩放倍率 «k» 改变大小而内角全同的相似反例。",
      transfer: [
        "在 «\\triangle ABC» 与 «\\triangle DEF» 中，已知 «AB=DE=6, BC=EF=5, \\angle A=\\angle D=40^\\circ»，能断定两三角形全等吗？",
        "不能，因为 «6\\sin 40^\\circ\\approx 3.86 < 5 < 6»，存在锐角与钝角两种不同三角形",
        "能，因为有两条边和一个角对应相等",
        "先检查已知角是不是两已知边的夹角，再比较对边 «5» 与垂高 «6\\sin 40^\\circ»。",
        "条件为 SSA 且 «h<a<b»，两解分别对应锐角 «\\angle C» 与钝角 «\\angle C'»，故不能判全等。"
      ],
      research: "如果在 SSA 条件之外额外加上一条“已知角 «\\angle A\\ge 90^\\circ»”，此时还能出现双解反例吗？请结合大角对大边给出证明。",
      relations: [
        ["边角边判定", "j8a/sas", "边角边全等判定"],
        ["斜边直角边判定", "j8a/hl", "斜边直角边全等判定"],
        ["三边判定", "j8a/sss", "边边边全等判定"]
      ]
    },
    "horse-drinking": {
      route: "jx/general-horse-shortest-path",
      title: "将军饮马对称折线最值台",
      ask: "必须先去河边饮马再回营地，怎样不靠盲目试错，用尺规一步锁定最短折线？",
      intuition: "把河岸当成一面镜子，把终点 «B» 照进河对面变成 «B'»：任何折线 «AP+PB» 都被等长地“掰直”成跨河路径 «AP+PB'»，而两点之间线段最短。",
      explore: "在「单河岸反射」里左右拖动河岸上的点 «P» 观察多余绕行损耗 «\\Delta»，点「吸附到最短路径点」验证三点共线；再切换「角内双反射」与「造桥选址」对比对称与平移两种化折为直手法。",
      formal: "设直线 «l» 同侧有定点 «A,B»，作 «B» 关于 «l» 的对称点 «B'»。对 «l» 上任意点 «P»，有 «PA+PB=PA+PB'\\ge AB'»，等号成立当且仅当 «P» 为线段 «AB'» 与 «l» 的交点。",
      terms: [
        ["轴对称等距转化", "对称轴是点与像连线的垂直平分线，故轴上任一点到两点等距。", "无论 «P» 怎么沿河岸滑动，始终有 «PB=PB'»。"],
        ["三角不等式取等", "折线 «AP+PB'\\ge AB'»，仅当三点共线时多余绕行损耗为零。", "未共线时 «A,P,B'» 围成三角形，两边之和严格大于第三边。"],
        ["平移剥离定长（造桥）", "面对平行河道与固定桥长 «d»，将起点沿桥方向平移 «d»，把定长剥离为平行四边形对边。", "从而 «AM+MN+NB=d+(A'N+NB)\\ge d+A'B»。"]
      ],
      proofTitle: "为什么对称连线与河岸的交点就是全局唯一最短点？",
      proof: [
        ["作 «B» 关于河岸直线 «l» 的对称点 «B'» 后，对 «l» 上任意一点 «P»，为什么必有 «PB=PB'»？",
         "因为直线 «l» 是线段 «BB'» 的垂直平分线",
         "因为 «P» 必须是 «AB» 的中点",
         "«P» 是河岸上的任意动点，不一定在中点上。",
         "回顾轴对称的定义与垂直平分线的性质。",
         "垂直平分线上每一点到线段两端点距离相等。",
         "由轴对称知 «l» 垂直平分 «BB'»，故对一切 «P\\in l» 恒有 «PB=PB'»。"],
        ["由此推出 «PA+PB=PA+PB'» 后，依据什么几何公理锁定最小值位置？",
         "两点之间线段最短（三角不等式）",
         "平行线间距离处处相等",
         "此处比较的是动折线与直达线段的长度，而非平行线间距。",
         "观察 «A,P,B'» 不共线时组成的三角形。",
         "两边之和大于第三边，共线时取等。",
         "«PA+PB'\\ge AB'»，当且仅当 «P» 落在直达线段 «AB'» 与河岸 «l» 的唯一交点 «P^*» 时取到最小值。"]
      ],
      counter: "如果把河岸上的 «P» 随便取在 «A,B» 水平中点处（而非 «AB'» 交点），当 «A,B» 离河岸高度不同时，多余绕行损耗 «\\Delta>0» 清晰可见，入射角也不再等于反射角。",
      transfer: [
        "平面直角坐标系中，«A(0,3), B(4,1)»，在 «x» 轴上找一点 «P» 使 «PA+PB» 最小，最小值是多少？",
        "«4\\sqrt2»",
        "«2\\sqrt5»",
        "先把 «B(4,1)» 关于 «x» 轴对称得到 «B'(4,-1)»，再求 «|AB'|»。",
        "«B'(4,-1)»，故 «AB'=\\sqrt{(4-0)^2+(-1-3)^2}=\\sqrt{16+16}=4\\sqrt2»。"
      ],
      research: "如果问题变成求 «|PA-PB|» 的最大值（同侧两点，动点 «P» 在直线上），此时还需要做对称点吗？什么时候取到最大值 «AB»？",
      relations: [
        ["轴对称基础", "j8a/reflection-symmetry", "轴对称与轴对称图形"],
        ["垂直平分线", "j8a/perpendicular-bisector-property", "垂直平分线上的点到两端等距"],
        ["坐标对称", "j8a/reflection-coordinates", "关于坐标轴对称的点"]
      ]
    },
    "quadratic-abc": {
      route: "j9a/quadratic-abc-and-roots",
      title: "二次函数 a,b,c 与根联动实验室",
      ask: "调节一般式 «y=ax^2+bx+c» 里的三个系数，为什么对称轴位置同时取决于 «a» 和 «b»，而闭区间最值不一定在顶点？",
      intuition: "«a» 掌管开口方向与胖瘦，«c» 钉住与 «y» 轴的交点，«a,b» 同号与异号把对称轴推向 «y» 轴左右（左同右异），而判别式 «\\Delta» 直接决定抛物线与 «x» 轴的切割次数。",
      explore: "先直接在画板上拖动黄色顶点，观察 «b,c» 与判别式 «\\Delta» 的联动；再勾选「闭区间 [m,n] 最值联动」，分别把区间滑到包含顶点与不含顶点的位置；最后点「反例：a=0 退化为直线」。",
      formal: "二次函数 «f(x)=ax^2+bx+c\\ (a\\ne 0)» 可配方为 «a\\left(x+\\frac{b}{2a}\\right)^2+\\frac{4ac-b^2}{4a}»。对称轴为 «x=-\\frac{b}{2a}»，与 «x» 轴交点数由 «\\Delta=b^2-4ac» 符号决定；闭区间 «[m,n]» 上的最值必在端点 «m,n» 或落入区间的顶点处取得。",
      terms: [
        ["左同右异", "由对称轴 «x=-\\frac{b}{2a}» 可知：«ab>0» 时轴在 «y» 轴左侧，«ab<0» 时轴在右侧。", "当 «a=1,b=-2» 时 «ab<0»，对称轴 «x=1» 位于右侧。"],
        ["判别式 «\\Delta=b^2-4ac»", "决定抛物线与 «x» 轴交点个数，也控制顶点纵坐标 «-\\Delta/(4a)» 的符号。", "«\\Delta>0» 有两交点，«\\Delta=0» 相切，«\\Delta<0» 无交点。"],
        ["闭区间最值分类", "只看顶点会漏解：必须先判断对称轴 «h» 是否落在 «[m,n]» 内部。", "若 «h\\notin[m,n]»，函数在区间上单调，最值全部落在两端点 «m,n»。"]
      ],
      proofTitle: "为什么“左同右异”和判别式都藏在配方公式里？",
      proof: [
        ["将 «y=ax^2+bx+c\\ (a\\ne0)» 配方为 «a(x-h)^2+k» 时，对称轴横坐标 «h» 与常数 «k» 分别是什么？",
         "«h=-\\frac{b}{2a},\\ k=\\frac{4ac-b^2}{4a}»",
         "«h=\\frac{b}{2a},\\ k=c»",
         "配方提取 «a» 后，«x^2+\\frac{b}{a}x» 须写为 «(x+\\frac{b}{2a})^2-\\frac{b^2}{4a^2}»。",
         "把 «(x+\\frac{b}{2a})» 写成 «(x-h)» 对照符号。",
         "再把多减的 «\\frac{b^2}{4a}» 与 «c» 通分合并。",
         "得 «h=-\\frac{b}{2a}»（故 «ab>0\\iff h<0»，即左同右异）与 «k=-\\frac{\\Delta}{4a}»。"],
        ["当 «a>0» 时，为什么 «\\Delta=b^2-4ac>0» 恰好保证抛物线与 «x» 轴有两个不同交点？",
         "因为顶点纵坐标 «k=-\\frac{\\Delta}{4a}<0» 在 «x» 轴下方且开口向上",
         "因为常数项 «c» 一定小于零",
         "«c>0» 时抛物线也可能穿过 «x» 轴两次，例如 «y=(x-2)^2-1=x^2-4x+3»。",
         "检查开口向上时，顶点必须在 «x» 轴哪一侧才能切出两根。",
         "令 «a(x-h)^2=-k=\\frac{\\Delta}{4a}»。",
         "«\\Delta>0» 等价于 «(x-h)^2=\\frac{\\Delta}{4a^2}>0»，开方恰得左右对称的两个不同实根。"]
      ],
      counter: "点击「反例：a=0 退化为直线」，二次项消失后图像立刻变成一次函数直线，既没有对称轴也没有抛物线顶点；另外开启闭区间 «[m,n]» 并把区间移到顶点一侧时，直接拿顶点当区间最值也会出错。",
      transfer: [
        "已知二次函数 «y=x^2-4x+3»，求它在闭区间 «[3,5]» 上的最小值。",
        "«0»（在 «x=3» 处取得）",
        "«-1»（在顶点 «x=2» 处取得）",
        "先检查对称轴 «x=2» 是否落在给定区间 «[3,5]» 内。",
        "顶点 «x=2» 在 «[3,5]» 左侧，函数在 «[3,5]» 上单调递增，故最小值在左端点 «x=3» 处取得，为 «9-12+3=0»。"
      ],
      research: "如果固定对称轴 «x=1» 不变，只连续增大正系数 «a»，抛物线的焦点和通径长度会怎样变化？它与高中的抛物线几何定义有何联系？",
      relations: [
        ["顶点与对称轴", "j9a/parabola-vertex", "二次函数的对称轴与顶点"],
        ["增减与最值", "j9a/quadratic-monotonicity", "二次函数的增减与最值"],
        ["函数与方程", "j9a/parabola-and-roots", "二次函数与一元二次方程"]
      ]
    },
    "inscribed-circle": {
      route: "jx/fixed-chord-fixed-angle-circle",
      title: "圆周角与定弦定角隐圆画板",
      ask: "题目里根本没画圆，为什么只给一条定长线段 «AB» 和一个定张角 «\\angle APB=\\theta»，动点 «P» 就被迫走在圆弧上？",
      intuition: "同一条弧所对的圆周角处处相等。反过来，当动点 «P» 保持对定线段 «AB» 的张角恒定不变时，它就被一只看不见的“隐圆”轨道牢牢锁住。",
      explore: "先取消勾选「显示隐藏外接圆」，拖动黄色动点 «P» 留下一串点迹，猜出轨道形状后再重新打开隐圆核对；再拖动红点 «Q» 并点击「移到 PQ 最小 / 最大点」，体验“一箭穿心”求最值。",
      formal: "给定平面上定点 «A,B»（弦长 «AB=2L»）与定角 «\\theta\\in(0^\\circ,180^\\circ)»，在直线 «AB» 同一侧满足 «\\angle APB=\\theta» 的动点 «P» 的轨迹是一段以 «AB» 为弦、半径 «R=\\frac{AB}{2\\sin\\theta}» 的不含端点圆弧。点 «Q» 到圆上动点 «P» 的距离最值沿直线 «QO»（一箭穿心）取得。",
      terms: [
        ["定弦定角模型", "线段 «AB» 位置与长度固定，且动点视角 «\\angle APB=\\theta» 保持不变。", "当 «\\theta=90^\\circ» 时，隐圆以 «AB» 为直径、中点为圆心，是最常见的直角隐圆。"],
        ["优弧与劣弧切换", "锐角 «\\theta<90^\\circ» 对应优弧（圆心在同侧），钝角 «\\theta>90^\\circ» 对应劣弧（圆心在异侧）。", "把滑块从 «60^\\circ» 拖过 «90^\\circ» 到 «120^\\circ»，观察圆心 «O» 如何跨过弦 «AB»。"],
        ["一箭穿心最值", "外定点 «Q» 到圆上动点 «P» 的距离满足 «||QO|-R|\\le PQ\\le |QO|+R»。", "注意若轨迹只是圆的一部分（一段弧），还需检验连线 «QO» 的交点是否落在有效弧段内。"]
      ],
      proofTitle: "为什么定弦定角动点必然落在圆弧上，且半径为 «\\frac{AB}{2\\sin\\theta}»？",
      proof: [
        ["在弦 «AB» 上方任取一满足 «\\angle APB=\\theta» 的点 «P»，设 «\\triangle APB» 外接圆圆心为 «O»、半径为 «R»，则弦 «AB» 所对的圆心角（同侧对应）与 «\\theta» 有何关系？",
         "圆心角恒为 «2\\theta»（或钝角时优弧对应 «2\\theta»）",
         "圆心角等于 «\\theta»",
         "圆周角等于同弧所对圆心角的一半，而不是相等。",
         "回忆圆周角定理：同弧所对圆心角是圆周角的两倍。",
         "在等腰三角形 «OAB» 中过 «O» 作垂线平分顶角。",
         "由圆周角定理知圆心角仅由定角 «\\theta» 决定，再配合定弦 «AB»，等腰三角形 «OAB» 形状唯一，从而圆心 «O» 与半径 «R=\\frac{AB}{2\\sin\\theta}» 均固定不变。"],
        ["用隐圆求定点 «Q» 到动点 «P» 的最小距离时，为什么说 «PQ\\ge |QO|-R»（当 «Q» 在圆外且交点在弧上）？",
         "在 «\\triangle QOP» 中由三边关系 «PQ+OP\\ge QO» 得 «PQ\\ge QO-R»",
         "因为 «PQ» 总是垂直于 «AB»",
         "最短连线垂直于圆弧切线，即经过圆心 «O»，并不一定垂直于弦 «AB»。",
         "连接 «QO, PO» 组成三角形 «QOP»。",
         "利用 «OP=R» 为定长和三角不等式。",
         "当 «Q,P,O» 共线且 «P» 位于 «QO» 之间时等号成立，这正是“一箭穿心”最值法的本质。"]
      ],
      counter: "容易忽略的两个边界：第一，如果点 «P» 跨到弦 «AB» 的另一侧，同圆上圆周角会变成补角 «180^\\circ-\\theta» 而非 «\\theta»；第二，把红点 «Q» 拖到特殊位置使射线 «QO» 落在缺失弧段时，弧上最值会转而在弧端点处逼近，不能盲目套用 «|QO|-R»。",
      transfer: [
        "已知定线段 «AB=6»，动点 «P» 在直线 «AB» 上方且始终满足 «\\angle APB=30^\\circ»，求点 «P» 所在隐圆的半径 «R»。",
        "«6»",
        "«3»",
        "使用 «R=\\frac{AB}{2\\sin\\theta}» 或用圆心角 «2\\theta=60^\\circ» 构造等边三角形 «OAB»。",
        "圆心角 «\\angle AOB=60^\\circ» 且 «OA=OB=R»，故 «\\triangle OAB» 为等边三角形，半径 «R=AB=6»。"
      ],
      research: "把「定弦定角」中的角度条件换成「定比阿波罗尼斯圆」«PA/PB=k\\ (k\\ne 1)»，动点轨迹同样是一个圆。你能比较这两种隐圆在确定圆心位置上的不同吗？",
      relations: [
        ["圆周角定理", "j9a/inscribed-angle", "圆周角定理"],
        ["圆心角与弧", "j9a/central-angle", "圆心角"],
        ["垂径定理", "j9a/perpendicular-diameter", "垂径定理"]
      ]
    }
  };

  // =========================================================================
  // REGISTRATION CONTRACT
  // =========================================================================
  const FACTORIES = {
    "place-value": createPlaceValueLab,
    "area-shearing": createAreaShearingLab,
    "pi-wheel": createPiWheelLab,
    "chicken-rabbit": createChickenRabbitLab,
    "cube-nets": createCubeNetsLab,
    "figurate-numbers": createFigurateNumbersLab,
    "congruence-ssa": createCongruenceSsaLab,
    "horse-drinking": createHorseDrinkingLab,
    "quadratic-abc": createQuadraticAbcLab,
    "inscribed-circle": createInscribedCircleLab
  };

  const CATALOG = [
    {
      key: "place-value",
      route: "p4a/place-value-blocks",
      stage: "primary",
      gradeLabel: "小学 · 1–4年级",
      title: "位值积木与进制打包台",
      summary: "十进制与二进制切换，直观演示满十打包进位、退一拆十与位值展开式。"
    },
    {
      key: "area-shearing",
      route: "p5a/parallel-area-shearing",
      stage: "primary",
      gradeLabel: "小学 · 五年级",
      title: "图形割补与拉窗帘等积台",
      summary: "拖动顶部顶点检验三角形与平行四边形等积变形，一键打破平行验证反例。"
    },
    {
      key: "pi-wheel",
      route: "p6a/pi-wheel-and-circle-slicing",
      stage: "primary",
      gradeLabel: "小学 · 六年级",
      title: "圆周率滚轮与化圆为方切片器",
      summary: "滚轮实测 C/d = π，并将圆切分为 4–128 个扇形交错拼成近似 πr×r 长方形。"
    },
    {
      key: "chicken-rabbit",
      route: "px/chicken-rabbit-balance",
      stage: "primary",
      gradeLabel: "小学 · 思维拓展",
      title: "鸡兔同笼抬脚替换天平",
      summary: "联动鸡兔替换天平与“全员抬两脚”模型，含奇数脚与越界无解反例。"
    },
    {
      key: "cube-nets",
      route: "p5b/cube-eleven-nets",
      stage: "primary",
      gradeLabel: "小学 · 五年级",
      title: "正方体 11 种展开图 3D 折叠器",
      summary: "5×4 可点击网格 + 3D 立体平滑折叠，实时辨别四大有效家族与田/凹字重叠反例。"
    },
    {
      key: "figurate-numbers",
      route: "px/odd-squares-and-infinite-halving",
      stage: "primary",
      gradeLabel: "小学 · 思维拓展",
      title: "数形结合：奇数平方与无穷割方台",
      summary: "用 L 形奇数拐角拼出 n×n 正方形，并用递归二分单位正方形直观看见 1 - 1/2^k → 1。"
    },
    {
      key: "congruence-ssa",
      route: "j8a/ssa-counterexample",
      stage: "junior",
      gradeLabel: "初中 · 八年级上册",
      title: "全等判定与 SSA 破局实验室",
      summary: "覆盖 SSS/SAS/ASA/AAS/SSA/AAA 六大判定，圆规双交点同屏叠画 SSA 锐角与钝角双解反例。"
    },
    {
      key: "horse-drinking",
      route: "jx/general-horse-shortest-path",
      stage: "junior",
      gradeLabel: "初中 · 中考模型",
      title: "将军饮马对称折线最值台",
      summary: "支持单河岸反射、角内双反射与造桥选址平移，拖动动点实时比对多余绕行损耗。"
    },
    {
      key: "quadratic-abc",
      route: "j9a/quadratic-abc-and-roots",
      stage: "junior",
      gradeLabel: "初中 · 九年级上册",
      title: "二次函数 a,b,c 与根联动实验室",
      summary: "拖动顶点与三系数滑块联动对称轴“左同右异”、判别式 Δ、闭区间最值及 a=0 退化反例。"
    },
    {
      key: "inscribed-circle",
      route: "jx/fixed-chord-fixed-angle-circle",
      stage: "junior",
      gradeLabel: "初中 · 中考模型",
      title: "圆周角与定弦定角隐圆画板",
      summary: "拖动动点留下弧形点迹显形隐圆，联动圆心角 2θ 与定点 Q“一箭穿心”最值。"
    }
  ];

  // 1. Register interactive factories on window.AtlasCustomLabs
  const root = typeof window !== "undefined" ? window : globalThis;
  root.AtlasCustomLabs = root.AtlasCustomLabs || {};
  for (const [key, factory] of Object.entries(FACTORIES)) {
    root.AtlasCustomLabs[key] = factory;
  }

  // 2. Merge study entries into window.AtlasStudyData.data and .byRoute
  if (!root.AtlasStudyData) {
    const TeX = text => text?.replace(/«([^»]+)»/g, (_, formula) => "\\(" + formula + "\\)");
    root.AtlasStudyData = {
      data: {},
      byRoute: {},
      TeX,
      topic(route, hash = "") {
        const [book, id] = route.split("/");
        return (root.AtlasBooks ? root.AtlasBooks.topic(book, { id }) : `topic.html?book=${book}&id=${id}`) + hash;
      }
    };
  }
  root.AtlasStudyData.data = root.AtlasStudyData.data || {};
  root.AtlasStudyData.byRoute = root.AtlasStudyData.byRoute || {};
  for (const [key, entry] of Object.entries(STUDY_DATA)) {
    root.AtlasStudyData.data[key] = entry;
    root.AtlasStudyData.byRoute[entry.route] = { key, ...entry };
  }

  // 3. Expose K12 metadata catalog without duplicates
  const existing = Array.isArray(root.AtlasK12LabCatalog) ? root.AtlasK12LabCatalog : [];
  const seenKeys = new Set(existing.map(item => item && item.key));
  root.AtlasK12LabCatalog = existing.concat(CATALOG.filter(item => !seenKeys.has(item.key)));
})();

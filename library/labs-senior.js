(() => {
  "use strict";

  const C = {
    cotton: "#F1F7F0",
    surface: "#FAFDF9",
    ink: "#101E3A",
    muted: "#4A5A78",
    blue: "#1A429A",
    blueSoft: "rgba(26, 66, 154, 0.13)",
    blueMid: "rgba(26, 66, 154, 0.30)",
    yellow: "#F6C324",
    yellowSoft: "rgba(246, 195, 36, 0.28)",
    emerald: "#15805B",
    emeraldSoft: "rgba(21, 128, 91, 0.15)",
    vermilion: "#C83E37",
    vermilionSoft: "rgba(200, 62, 55, 0.15)",
    rule: "rgba(16, 30, 58, 0.13)",
    grid: "rgba(16, 30, 58, 0.06)"
  };

  const FONT_SANS = 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Noto Sans SC", sans-serif';
  const FONT_MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

  function injectStyles() {
    if (typeof document === "undefined" || document.getElementById("atlas-senior-labs-style")) return;
    const style = document.createElement("style");
    style.id = "atlas-senior-labs-style";
    style.textContent = `
      .senior-lab { display: grid; gap: 10px; }
      .senior-lab .study-figure { margin: 0; }
      .senior-lab-canvas {
        display: block; width: 100%; height: auto;
        background: ${C.surface}; border: 1px solid ${C.rule}; border-radius: 2px;
        touch-action: none; user-select: none;
      }
      .senior-lab-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 8px 12px; }
      .senior-lab-range-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
      .senior-lab-val { font-family: ${FONT_MONO}; font-size: 13px; color: var(--brand-blue); font-weight: 600; font-variant-numeric: tabular-nums; }
      .senior-lab input[type="range"] {
        width: 100%; min-block-size: 28px; padding: 0; border: 0; background: transparent;
        accent-color: var(--brand-blue); cursor: pointer;
      }
      .senior-lab-readout {
        display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: baseline;
        padding: 8px 12px; background: var(--bg-cotton); border: 1px solid var(--border-medium);
        border-inline-start: 3px solid var(--brand-blue); font-size: 14px; color: var(--ink-deep);
        font-variant-numeric: tabular-nums;
      }
      .senior-lab-readout strong { color: var(--brand-blue); font-weight: 650; }
      .senior-lab-readout .is-hold { color: var(--semantic-ok); font-weight: 650; }
      .senior-lab-readout .is-fail { color: var(--semantic-warn); font-weight: 650; }
      .senior-lab .study-feedback[data-outcome="pass"] {
        border-inline-start-color: var(--semantic-ok); background: var(--semantic-ok-soft); color: var(--ink-deep);
      }
      .senior-lab .study-feedback[data-outcome="fail"] {
        border-inline-start-color: var(--semantic-warn); background: var(--semantic-warn-soft); color: var(--ink-deep);
      }
    `;
    document.head.appendChild(style);
  }

  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = String(text);
    return node;
  }

  function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  }

  function fmt(v, digits = 2) {
    if (!Number.isFinite(v)) return "--";
    const r = Math.abs(v) < Math.pow(10, -digits - 1) ? 0 : v;
    return r.toFixed(digits);
  }

  function btn(label, onClick, pressed) {
    const b = el("button", label, "study-button");
    b.type = "button";
    if (typeof pressed === "boolean") b.setAttribute("aria-pressed", String(pressed));
    b.onclick = onClick;
    return b;
  }

  function rangeField(label, { min, max, step, value, format }, onChange) {
    const field = el("label", null, "study-field");
    const head = el("span", null, "senior-lab-range-head");
    const name = el("span", label);
    const valSpan = el("span", format ? format(value) : String(value), "senior-lab-val");
    head.append(name, valSpan);
    const input = el("input");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(value);
    const updateVal = v => {
      valSpan.textContent = format ? format(v) : String(v);
    };
    input.addEventListener("input", () => {
      const num = Number(input.value);
      updateVal(num);
      onChange(num);
    });
    field.append(head, input);
    return {
      node: field,
      input,
      set(v) {
        input.value = String(v);
        updateVal(Number(v));
      }
    };
  }

  function checkField(label, checked, onChange) {
    const field = el("label", null, "study-check");
    const input = el("input");
    input.type = "checkbox";
    input.checked = !!checked;
    input.addEventListener("change", () => onChange(input.checked));
    field.append(input, el("span", label));
    return {
      node: field,
      input,
      set(v) { input.checked = !!v; }
    };
  }

  function announce(initial = "") {
    const p = el("p", initial, "study-feedback");
    p.setAttribute("role", "status");
    return p;
  }

  function makeCanvas(w, h, ariaLabel) {
    const fig = el("figure", null, "study-figure");
    const canvas = el("canvas", null, "senior-lab-canvas");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", ariaLabel);
    canvas.style.aspectRatio = `${w} / ${h}`;
    const caption = el("figcaption");
    const slot = el("div");
    slot.style.aspectRatio = canvas.style.aspectRatio;
    slot.append(canvas);
    fig.append(slot, caption);
    // Move the live board into the top layer. The empty slot keeps the page
    // in place and the existing handlers and experiment state stay attached.
    const dialog = el("dialog", null, "senior-board");
    if (typeof dialog.showModal === "function") {
      dialog.setAttribute("aria-label", ariaLabel);
      dialog.style.setProperty("--board-ratio", String(w / h));
      const area = el("div", null, "senior-board-area");
      const close = btn("收起", () => dialog.close());
      const enlarge = btn("横屏放大", () => {
        area.prepend(canvas);
        dialog.showModal();
      });
      enlarge.classList.add("senior-board-open");
      enlarge.setAttribute("aria-haspopup", "dialog");
      area.append(close);
      dialog.append(area);
      dialog.addEventListener("close", () => slot.append(canvas));
      caption.before(enlarge, dialog);
    }

    function getCtx() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return ctx;
    }

    function toLogical(event) {
      const rect = canvas.getBoundingClientRect();
      const sideways = dialog.open && matchMedia("(orientation: portrait)").matches;
      const u = (event.clientX - rect.left) / (rect.width || 1);
      const v = (event.clientY - rect.top) / (rect.height || 1);
      return {
        x: (sideways ? v : u) * w,
        y: (sideways ? 1-u : v) * h,
        radius: event.pointerType === "touch" ? 22*w/(sideways ? rect.height : rect.width) : 0
      };
    }

    function bindDrag({ onDown, onMove, onUp, onHover }) {
      let activeId = null;
      canvas.addEventListener("pointerdown", e => {
        if (!e.isPrimary || e.button !== 0 || activeId !== null) return;
        const pt = toLogical(e);
        if (onDown && onDown(pt, e) === false) return;
        activeId = e.pointerId;
        canvas.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      canvas.addEventListener("pointermove", e => {
        const pt = toLogical(e);
        if (activeId === e.pointerId) {
          if (onMove) onMove(pt, e);
        } else if (onHover) {
          onHover(pt, e);
        }
      });
      const finish = e => {
        if (activeId !== e.pointerId) return;
        activeId = null;
        if (onUp) onUp(toLogical(e), e);
      };
      canvas.addEventListener("pointerup", finish);
      canvas.addEventListener("pointercancel", finish);
      canvas.addEventListener("lostpointercapture", finish);
    }

    return { fig, canvas, caption, w, h, getCtx, bindDrag };
  }

  function drawHandle(ctx, x, y, r = 6.5, fill = C.yellow, stroke = C.ink) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r + 3.5, 0, Math.PI * 2);
    ctx.fillStyle = fill === C.yellow ? C.yellowSoft : C.blueSoft;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = stroke;
    ctx.stroke();
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color = C.muted, width = 1.4, head = 7) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.36), y2 - head * Math.sin(ang - 0.36));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.36), y2 - head * Math.sin(ang + 0.36));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function setPressed(buttons, activeKey) {
    for (const [k, b] of Object.entries(buttons)) {
      b.setAttribute("aria-pressed", String(k === activeKey));
    }
  }

  // =========================================================================
  // Lab 1: abs-distance (j7a/absolute-value-distance-min)
  // =========================================================================
  function createAbsDistanceLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");
    const presets = {
      2: [-2.5, 2.5],
      3: [-3.5, -0.5, 3.0],
      4: [-4.0, -1.5, 1.5, 4.0]
    };
    let count = 3;
    let anchors = presets[3].slice();
    let xVal = 1.0;
    let dragTarget = null;

    const toolbar = el("div", null, "study-controls");
    const countBtns = {};
    for (const n of [2, 3, 4]) {
      const label = n % 2 === 0 ? `${n} 个定点（偶数）` : `${n} 个定点（奇数）`;
      countBtns[n] = btn(label, () => {
        count = n;
        anchors = presets[n].slice();
        setPressed(countBtns, String(n));
        draw();
      }, n === count);
      toolbar.append(countBtns[n]);
    }
    toolbar.append(
      btn("跳到最小值", () => {
        const sorted = anchors.slice().sort((a, b) => a - b);
        xVal = sorted.length % 2 === 1
          ? sorted[(sorted.length - 1) / 2]
          : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
        xSlider.set(xVal);
        draw();
      }),
      btn("复位实验", () => restore({}))
    );

    const { fig, canvas, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 360, "绝对值距离之和折线图与同步数轴交互画板"
    );
    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();

    const controlsGrid = el("div", null, "senior-lab-grid");
    const xSlider = rangeField("动点坐标 x", {
      min: -6, max: 6, step: 0.05, value: xVal, format: v => fmt(v, 2)
    }, v => {
      xVal = v;
      draw();
    });
    controlsGrid.append(xSlider.node);

    const padL = 54, padR = 28;
    const xMin = -6, xMax = 6;
    const toPx = x => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
    const toWorldX = px => clamp(xMin + ((px - padL) / (w - padL - padR)) * (xMax - xMin), xMin, xMax);
    const evalF = x => anchors.reduce((s, a) => s + Math.abs(x - a), 0);

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      const sorted = anchors.slice().sort((a, b) => a - b);
      const isEven = sorted.length % 2 === 0;
      const midLo = isEven ? sorted[sorted.length / 2 - 1] : sorted[(sorted.length - 1) / 2];
      const midHi = isEven ? sorted[sorted.length / 2] : midLo;
      const minVal = evalF(midLo);
      const maxPlotY = Math.max(14, Math.ceil(Math.max(evalF(-6), evalF(6)) * 1.08));

      const plotTop = 24, plotBottom = 228;
      const toPy = y => plotBottom - (y / maxPlotY) * (plotBottom - plotTop);

      // Grid lines
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1;
      for (let gx = -6; gx <= 6; gx++) {
        const px = toPx(gx);
        ctx.beginPath();
        ctx.moveTo(px, plotTop);
        ctx.lineTo(px, plotBottom);
        ctx.stroke();
      }
      const yStep = maxPlotY > 24 ? 5 : maxPlotY > 12 ? 4 : 2;
      for (let gy = 0; gy <= maxPlotY; gy += yStep) {
        const py = toPy(gy);
        ctx.beginPath();
        ctx.moveTo(padL, py);
        ctx.lineTo(w - padR, py);
        ctx.stroke();
        ctx.fillStyle = C.muted;
        ctx.font = `11px ${FONT_MONO}`;
        ctx.textAlign = "right";
        ctx.fillText(String(gy), padL - 8, py + 4);
      }

      // Valley highlight band
      if (isEven) {
        const x1 = toPx(midLo), x2 = toPx(midHi);
        ctx.fillStyle = C.emeraldSoft;
        ctx.fillRect(x1, plotTop, Math.max(2, x2 - x1), plotBottom - plotTop);
      } else {
        ctx.save();
        ctx.strokeStyle = C.emerald;
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(toPx(midLo), plotTop);
        ctx.lineTo(toPx(midLo), plotBottom);
        ctx.stroke();
        ctx.restore();
      }

      // Axes
      drawArrow(ctx, padL - 6, plotBottom, w - padR + 12, plotBottom, C.muted, 1.3);
      drawArrow(ctx, toPx(0), plotBottom + 4, toPx(0), plotTop - 10, C.muted, 1.3);
      ctx.fillStyle = C.muted;
      ctx.font = `12px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText("y = f(x)", toPx(0) + 6, plotTop - 2);

      // Anchor guide lines
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = C.blueMid;
      ctx.lineWidth = 1;
      for (const a of sorted) {
        const px = toPx(a);
        ctx.beginPath();
        ctx.moveTo(px, toPy(evalF(a)));
        ctx.lineTo(px, 286);
        ctx.stroke();
      }
      ctx.restore();

      // Minimum value horizontal line
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = C.emerald;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, toPy(minVal));
      ctx.lineTo(w - padR, toPy(minVal));
      ctx.stroke();
      ctx.fillStyle = C.emerald;
      ctx.font = `11px ${FONT_MONO}`;
      ctx.textAlign = "left";
      ctx.fillText(`min = ${fmt(minVal, 2)}`, padL + 6, toPy(minVal) - 5);
      ctx.restore();

      // Piecewise-linear curve
      const knots = [xMin, ...sorted, xMax];
      ctx.strokeStyle = C.blue;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      knots.forEach((kx, idx) => {
        const px = toPx(kx), py = toPy(evalF(kx));
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Valley emphasis on curve
      if (isEven) {
        ctx.strokeStyle = C.emerald;
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(toPx(midLo), toPy(minVal));
        ctx.lineTo(toPx(midHi), toPy(minVal));
        ctx.stroke();
      } else {
        ctx.fillStyle = C.emerald;
        ctx.beginPath();
        ctx.arc(toPx(midLo), toPy(minVal), 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Current x vertical guide & curve point
      const curY = evalF(xVal);
      const pxX = toPx(xVal), pyX = toPy(curY);
      ctx.save();
      ctx.strokeStyle = C.ink;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pxX, pyX);
      ctx.lineTo(pxX, 286);
      ctx.stroke();
      ctx.restore();
      drawHandle(ctx, pxX, pyX, 6, C.yellow, C.ink);

      // --- Bottom Number Line ---
      const nlY = 286;
      ctx.fillStyle = C.cotton;
      ctx.fillRect(padL - 8, 250, w - padL - padR + 16, 94);
      ctx.strokeStyle = C.rule;
      ctx.strokeRect(padL - 8, 250, w - padL - padR + 16, 94);

      drawArrow(ctx, padL, nlY, w - padR + 10, nlY, C.ink, 1.6);
      ctx.font = `11px ${FONT_MONO}`;
      ctx.fillStyle = C.muted;
      ctx.textAlign = "center";
      for (let t = -6; t <= 6; t++) {
        const px = toPx(t);
        ctx.beginPath();
        ctx.moveTo(px, nlY - 4);
        ctx.lineTo(px, nlY + 4);
        ctx.strokeStyle = C.muted;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillText(String(t), px, nlY + 18);
      }

      // Valley segment on number line
      if (isEven) {
        ctx.strokeStyle = C.emerald;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(toPx(midLo), nlY);
        ctx.lineTo(toPx(midHi), nlY);
        ctx.stroke();
      }

      // Distance arcs from x to each anchor
      anchors.forEach((a, i) => {
        const ax = toPx(a);
        const levelY = nlY - 12 - i * 6.5;
        ctx.strokeStyle = a < xVal ? C.blue : C.emerald;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ax, nlY - 4);
        ctx.lineTo(ax, levelY);
        ctx.lineTo(pxX, levelY);
        ctx.lineTo(pxX, nlY - 4);
        ctx.stroke();
      });

      // Anchors on number line (draggable)
      anchors.forEach((a, i) => {
        const ax = toPx(a);
        ctx.fillStyle = C.blue;
        ctx.beginPath();
        ctx.arc(ax, nlY, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = C.surface;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = C.blue;
        ctx.font = `12px ${FONT_SANS}`;
        ctx.textAlign = "center";
        ctx.fillText(`a${i + 1}=${fmt(a, 1)}`, ax, nlY + 36);
      });

      // Draggable x handle on number line
      drawHandle(ctx, pxX, nlY, 7, C.yellow, C.ink);
      ctx.fillStyle = C.ink;
      ctx.font = `bold 12px ${FONT_MONO}`;
      ctx.textAlign = "center";
      ctx.fillText(`x=${fmt(xVal, 2)}`, pxX, 264);

      // Compute slope on current open interval
      const leftCount = sorted.filter(a => a < xVal - 1e-6).length;
      const rightCount = sorted.filter(a => a > xVal + 1e-6).length;
      const atMin = Math.abs(curY - minVal) < 1e-4;
      const slopeDesc = leftCount + rightCount < sorted.length
        ? `位于折点，左斜率 ${leftCount - (sorted.length - leftCount)} / 右斜率 ${(sorted.length - rightCount) - rightCount}`
        : `当前段斜率 k = ${leftCount} - ${rightCount} = ${leftCount - rightCount}`;

      const termsStr = sorted.map(a => `|x ${a >= 0 ? "- " + fmt(a, 1) : "+ " + fmt(-a, 1)}|`).join(" + ");
      readout.replaceChildren(
        el("span", `f(x) = ${termsStr} = `),
        el("strong", fmt(curY, 2)),
        el("span", `最小值 = ${fmt(minVal, 2)}`),
        el("span", slopeDesc, atMin ? "is-hold" : "")
      );

      if (atMin) {
        feedback.dataset.outcome = "pass";
        feedback.textContent = isEven
          ? `到达平底谷区间 [${fmt(midLo, 2)}, ${fmt(midHi, 2)}]。左右定点数相等（各 ${sorted.length / 2} 个），向任一侧移动时增加与减少的距离恰好抵消，因此区间内处处取得相同最小值 ${fmt(minVal, 2)}。`
          : `到达唯一谷底中位数 x = ${fmt(midLo, 2)}。奇数个定点时，只有停在最中间的定点上，左右距离拉扯才完全平衡，离开该点哪怕一步，总距离都会严格增大。`;
      } else {
        delete feedback.dataset.outcome;
        const dir = xVal < midLo ? "右" : "左";
        feedback.textContent = `当前尚未到达最低点（偏大 ${fmt(curY - minVal, 2)}）。此时左侧有 ${leftCount} 个定点、右侧有 ${rightCount} 个定点，向${dir}移动可让更多段距离同时缩短。`;
      }
      caption.textContent = "拖动黄色圆点可沿数轴或折线移动 x，也可直接拖动数轴上的蓝色定点 a1..a4 观察谷底形态变化。";
    }

    bindDrag({
      onDown(pt) {
        // When the visible number line is short, several finger targets overlap.
        const pxX = toPx(xVal);
        if (pt.y >= 245) {
          let nearest = Math.min(Math.max(15,pt.radius), Math.hypot(pt.x-pxX, pt.y-286));
          for (let i = 0; i < anchors.length; i++) {
            const d = Math.hypot(pt.x - toPx(anchors[i]), pt.y - 286);
            if (d < nearest) {
              nearest = d;
              dragTarget = { type: "anchor", index: i };
            }
          }
          if (dragTarget) return true;
        }
        dragTarget = { type: "x" };
        xVal = Number(toWorldX(pt.x).toFixed(2));
        xSlider.set(xVal);
        draw();
        return true;
      },
      onMove(pt) {
        if (!dragTarget) return;
        const wx = toWorldX(pt.x);
        if (dragTarget.type === "x") {
          xVal = Number(wx.toFixed(2));
          xSlider.set(xVal);
        } else {
          anchors[dragTarget.index] = Number(clamp(wx, -5.5, 5.5).toFixed(1));
        }
        draw();
      },
      onUp() { dragTarget = null; },
      onHover(pt) {
        const nearX = Math.hypot(pt.x - toPx(xVal), pt.y - 286) < 16;
        const nearA = anchors.some(a => Math.hypot(pt.x - toPx(a), pt.y - 286) < 14);
        canvas.style.cursor = (nearX || nearA || pt.y < 245) ? "grab" : "default";
      }
    });

    function restore(saved = {}) {
      count = [2, 3, 4].includes(saved.count) ? saved.count : 3;
      anchors = Array.isArray(saved.anchors) && saved.anchors.length === count
        ? saved.anchors.map(v => clamp(Number(v) || 0, -5.5, 5.5))
        : presets[count].slice();
      xVal = typeof saved.x === "number" ? clamp(saved.x, -6, 6) : 1.0;
      setPressed(countBtns, String(count));
      xSlider.set(xVal);
      draw();
    }

    node.append(toolbar, fig, controlsGrid, readout, feedback);
    restore({});
    return {
      node,
      restore,
      snapshot: () => ({ count, anchors: anchors.slice(), x: xVal })
    };
  }

  // =========================================================================
  // Lab 2: hand-in-hand (jx/hand-in-hand-rotation)
  // =========================================================================
  function createHandInHandLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");
    const shapes = {
      equilateral: { label: "等边手拉手 (60°)", apexDeg: 60 },
      rightIso: { label: "等腰直角手拉手 (90°)", apexDeg: 90 },
      general: { label: "一般相似等腰 (50°)", apexDeg: 50 }
    };

    let shape = "equilateral";
    let angleDeg = 42;
    let scale = 0.72;
    let broken = false;
    let offset = { x: 42, y: -22 };
    let playing = false;
    let rafId = 0;
    let lastTs = 0;
    let dragMode = null;

    const toolbar = el("div", null, "study-controls");
    const shapeBtns = {};
    for (const [k, info] of Object.entries(shapes)) {
      shapeBtns[k] = btn(info.label, () => {
        shape = k;
        setPressed(shapeBtns, k);
        draw();
      }, k === shape);
      toolbar.append(shapeBtns[k]);
    }
    const playBtn = btn("播放旋转", () => {
      if (playing) pause();
      else startPlay();
    }, false);
    toolbar.append(playBtn, btn("复位实验", () => restore({})));

    const { fig, canvas, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 360, "手拉手共顶点旋转与全等相似不变量画板"
    );

    const grid = el("div", null, "senior-lab-grid");
    const angleSlider = rangeField("旋转角 θ", {
      min: 0, max: 360, step: 1, value: angleDeg, format: v => `${Math.round(v)}°`
    }, v => { angleDeg = v; draw(); });
    const scaleSlider = rangeField("小三角形比例 k", {
      min: 0.4, max: 1.35, step: 0.05, value: scale, format: v => fmt(v, 2)
    }, v => { scale = v; draw(); });
    const breakCheck = checkField("打破共顶点（反例实验）", broken, v => {
      broken = v;
      draw();
    });
    grid.append(angleSlider.node, scaleSlider.node, breakCheck.node);

    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();

    const O = { x: 280, y: 205 };
    const R = 118;

    function computePoints() {
      const alpha = (shapes[shape].apexDeg * Math.PI) / 180;
      const baseA = -Math.PI * 0.78;
      const A = { x: O.x + R * Math.cos(baseA), y: O.y + R * Math.sin(baseA) };
      const B = { x: O.x + R * Math.cos(baseA + alpha), y: O.y + R * Math.sin(baseA + alpha) };

      const O2 = broken ? { x: O.x + offset.x, y: O.y + offset.y } : { x: O.x, y: O.y };
      const r2 = R * scale;
      const angC = baseA + (angleDeg * Math.PI) / 180;
      const C = { x: O2.x + r2 * Math.cos(angC), y: O2.y + r2 * Math.sin(angC) };
      const D = { x: O2.x + r2 * Math.cos(angC + alpha), y: O2.y + r2 * Math.sin(angC + alpha) };
      return { alpha, A, B, O2, C, D };
    }

    function lineIntersect(p1, p2, p3, p4) {
      const den = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
      if (Math.abs(den) < 1e-6) return null;
      const t = ((p1.x - p3.x) * (p3.y - p4.y) - (p1.y - p3.y) * (p3.x - p4.x)) / den;
      return { x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) };
    }

    function drawTri(ctx, p1, p2, p3, fill, stroke, width = 1.6) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
      ctx.restore();
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      const { alpha, A, B, O2, C: P_C, D } = computePoints();
      const apexDeg = shapes[shape].apexDeg;

      // Subtle reference circle around O2
      ctx.save();
      ctx.strokeStyle = C.grid;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(O2.x, O2.y, R * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Hand-in-hand pair triangles: OAC and O'BD
      drawTri(ctx, O, A, P_C, broken ? C.vermilionSoft : C.blueSoft, null);
      drawTri(ctx, O2, B, D, broken ? C.vermilionSoft : C.emeraldSoft, null);

      // Base triangles OAB and O'CD
      drawTri(ctx, O, A, B, "rgba(16, 30, 58, 0.04)", C.ink, 1.8);
      drawTri(ctx, O2, P_C, D, "rgba(246, 195, 36, 0.14)", C.blue, 1.8);

      // Hand-in-hand segments AC and BD
      ctx.save();
      ctx.strokeStyle = broken ? C.vermilion : C.blue;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(P_C.x, P_C.y);
      ctx.stroke();

      ctx.strokeStyle = broken ? C.vermilion : C.emerald;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(B.x, B.y);
      ctx.lineTo(D.x, D.y);
      ctx.stroke();
      ctx.restore();

      // Intersection M of lines AC and BD
      const M = lineIntersect(A, P_C, B, D);
      const v1 = { x: P_C.x - A.x, y: P_C.y - A.y };
      const v2 = { x: D.x - B.x, y: D.y - B.y };
      const lenAC = Math.hypot(v1.x, v1.y);
      const lenBD = Math.hypot(v2.x, v2.y);
      let acuteDeg = 0;
      if (lenAC > 1e-4 && lenBD > 1e-4) {
        const cosA = clamp(Math.abs((v1.x * v2.x + v1.y * v2.y) / (lenAC * lenBD)), 0, 1);
        acuteDeg = (Math.acos(cosA) * 180) / Math.PI;
      }

      if (M && M.x > 16 && M.x < w - 16 && M.y > 16 && M.y < h - 16) {
        ctx.save();
        ctx.strokeStyle = C.muted;
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(A.x, A.y); ctx.lineTo(M.x, M.y);
        ctx.moveTo(B.x, B.y); ctx.lineTo(M.x, M.y);
        ctx.stroke();
        ctx.fillStyle = broken ? C.vermilion : C.emerald;
        ctx.beginPath();
        ctx.arc(M.x, M.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold 12px ${FONT_SANS}`;
        ctx.fillText(`M (夹角 ${fmt(acuteDeg, 1)}°)`, M.x + 8, M.y - 6);
        ctx.restore();
      }

      // Vertices & labels
      const labelPt = (pt, text, dx, dy, color = C.ink) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold 13px ${FONT_SANS}`;
        ctx.textAlign = "center";
        ctx.fillText(text, pt.x + dx, pt.y + dy);
      };
      labelPt(O, "O", -14, 16, C.ink);
      labelPt(A, "A", -14, -8, C.ink);
      labelPt(B, "B", 14, -10, C.ink);
      labelPt(D, "D", 14, 12, C.emerald);
      if (broken) {
        drawHandle(ctx, O2.x, O2.y, 6, C.vermilion, C.surface);
        ctx.fillStyle = C.vermilion;
        ctx.font = `bold 13px ${FONT_SANS}`;
        ctx.fillText("O'", O2.x + 14, O2.y - 8);
      }
      drawHandle(ctx, P_C.x, P_C.y, 6.5, C.yellow, C.ink);
      ctx.fillStyle = C.blue;
      ctx.font = `bold 13px ${FONT_SANS}`;
      ctx.textAlign = "center";
      ctx.fillText("C (拖动旋转)", P_C.x, P_C.y - 13);

      // Right-side invariant card on canvas
      const boxX = 468, boxY = 22, boxW = 194, boxH = 148;
      ctx.fillStyle = C.cotton;
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeStyle = broken ? C.vermilion : C.rule;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(boxX, boxY, boxW, boxH);
      ctx.fillStyle = C.ink;
      ctx.font = `bold 13px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText("实时几何不变量监测", boxX + 12, boxY + 24);
      ctx.font = `12px ${FONT_MONO}`;
      ctx.fillStyle = C.blue;
      ctx.fillText(`|AC| = ${fmt(lenAC, 1)}`, boxX + 12, boxY + 50);
      ctx.fillStyle = C.emerald;
      ctx.fillText(`|BD| = ${fmt(lenBD, 1)}`, boxX + 12, boxY + 72);
      const ratio = lenBD > 1e-4 ? lenAC / lenBD : 0;
      ctx.fillStyle = broken ? C.vermilion : C.ink;
      ctx.fillText(`|AC|/|BD| = ${fmt(ratio, 3)}`, boxX + 12, boxY + 94);
      ctx.fillText(`交角 = ${fmt(acuteDeg, 1)}° (顶角 ${apexDeg}°)`, boxX + 12, boxY + 116);
      ctx.fillStyle = broken ? C.vermilion : C.emerald;
      ctx.font = `bold 12px ${FONT_SANS}`;
      ctx.fillText(broken ? "共顶点已打破：全等失效" : "SAS 全等恒成立：ΔOAC ≅ ΔOBD", boxX + 12, boxY + 138);

      readout.replaceChildren(
        el("span", `顶角 α = ${apexDeg}°`),
        el("span", `|AC| = ${fmt(lenAC, 1)}，|BD| = ${fmt(lenBD, 1)}`),
        el("span", `|AC|/|BD| = ${fmt(ratio, 3)}`, broken ? "is-fail" : "is-hold"),
        el("span", `直线 AC 与 BD 锐夹角 = ${fmt(acuteDeg, 1)}°`, broken ? "is-fail" : "is-hold")
      );

      if (broken) {
        feedback.dataset.outcome = "fail";
        feedback.textContent = "反例触发：当小三角形的顶角顶点 O' 离开 O 后，OA 与 OC 不再共顶点，无法通过旋转角叠加保证 ∠AOC = ∠BO'D，于是 |AC| ≠ |BD| 且交角不再恒等于顶角 α。";
      } else {
        feedback.dataset.outcome = "pass";
        feedback.textContent = `全等成立：由于 OA = OB、OC = OD，且 ∠AOC = ∠AOB + ∠BOC = ∠COD + ∠BOC = ∠BOD，由 SAS 恒有 ΔOAC ≅ ΔOBD，故 |AC| ≡ |BD|，且 AC 与 BD 的夹角恒为 ${apexDeg}°。`;
      }
      caption.textContent = broken
        ? "拖动黄色点 C 可旋转，拖动红色点 O' 可任意改变偏离位置。"
        : "拖动黄色点 C 旋转小三角形，观察蓝色线段 AC 与绿色线段 BD 始终等长且夹角不变。";
    }

    function startPlay() {
      playing = true;
      playBtn.textContent = "暂停旋转";
      playBtn.setAttribute("aria-pressed", "true");
      lastTs = performance.now();
      const tick = ts => {
        if (!playing) return;
        const dt = Math.min((ts - lastTs) / 1000, 0.05);
        lastTs = ts;
        angleDeg = (angleDeg + dt * 38) % 360;
        angleSlider.set(Math.round(angleDeg));
        draw();
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    function pause() {
      playing = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      playBtn.textContent = "播放旋转";
      playBtn.setAttribute("aria-pressed", "false");
    }

    bindDrag({
      onDown(pt) {
        pause();
        const { O2, C: P_C } = computePoints();
        if (broken && Math.hypot(pt.x - O2.x, pt.y - O2.y) < Math.max(16, pt.radius)) {
          dragMode = "origin";
          return true;
        }
        if (Math.hypot(pt.x - P_C.x, pt.y - P_C.y) < 28 || pt.x < 460) {
          dragMode = "rotate";
          return true;
        }
        return false;
      },
      onMove(pt) {
        if (!dragMode) return;
        if (dragMode === "origin") {
          offset.x = clamp(pt.x - O.x, -110, 120);
          offset.y = clamp(pt.y - O.y, -100, 100);
        } else {
          const O2 = broken ? { x: O.x + offset.x, y: O.y + offset.y } : O;
          const baseA = -Math.PI * 0.78;
          let deg = ((Math.atan2(pt.y - O2.y, pt.x - O2.x) - baseA) * 180) / Math.PI;
          deg = ((deg % 360) + 360) % 360;
          angleDeg = Math.round(deg);
          angleSlider.set(angleDeg);
        }
        draw();
      },
      onUp() { dragMode = null; },
      onHover(pt) {
        const { O2, C: P_C } = computePoints();
        const over = Math.hypot(pt.x - P_C.x, pt.y - P_C.y) < 18 || (broken && Math.hypot(pt.x - O2.x, pt.y - O2.y) < 16);
        canvas.style.cursor = over ? "grab" : "default";
      }
    });

    document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
    window.addEventListener("pagehide", pause);

    function restore(saved = {}) {
      pause();
      shape = Object.hasOwn(shapes, saved.shape) ? saved.shape : "equilateral";
      angleDeg = typeof saved.angle === "number" ? ((saved.angle % 360) + 360) % 360 : 42;
      scale = typeof saved.scale === "number" ? clamp(saved.scale, 0.4, 1.35) : 0.72;
      broken = saved.broken === true;
      offset = {
        x: typeof saved.ox === "number" ? clamp(saved.ox, -110, 120) : 42,
        y: typeof saved.oy === "number" ? clamp(saved.oy, -100, 100) : -22
      };
      setPressed(shapeBtns, shape);
      angleSlider.set(Math.round(angleDeg));
      scaleSlider.set(scale);
      breakCheck.set(broken);
      draw();
    }

    node.append(toolbar, fig, grid, readout, feedback);
    restore({});
    return {
      node,
      restore,
      pause,
      snapshot: () => ({ shape, angle: angleDeg, scale, broken, ox: offset.x, oy: offset.y })
    };
  }

  // =========================================================================
  // Lab 3: inverse-area (j9b/inverse-proportion-k-area)
  // =========================================================================
  function createInverseAreaLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");
    let k = 6;
    let xp = 2.0;
    let showRect = true;
    let showTri = true;
    let showCompare = false;
    let dragging = false;

    const toolbar = el("div", null, "study-controls");
    toolbar.append(
      btn("k = 6（一、三象限）", () => { k = 6; xp = 2.0; syncControls(); draw(); }),
      btn("k = -4（二、四象限）", () => { k = -4; xp = -2.0; syncControls(); draw(); }),
      btn("反例 k = 0（退化）", () => { k = 0; syncControls(); draw(); }),
      btn("复位实验", () => restore({}))
    );

    const { fig, canvas, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 350, "反比例函数图像与垂线矩形面积不变性画板"
    );

    const grid = el("div", null, "senior-lab-grid");
    const kSlider = rangeField("比例系数 k", {
      min: -8, max: 8, step: 0.5, value: k, format: v => fmt(v, 1)
    }, v => { k = v; draw(); });
    const xSlider = rangeField("动点横坐标 xP", {
      min: -6, max: 6, step: 0.1, value: xp, format: v => fmt(v, 1)
    }, v => {
      xp = Math.abs(v) < 0.35 ? (v >= 0 ? 0.35 : -0.35) : v;
      draw();
    });
    grid.append(kSlider.node, xSlider.node);

    const cond = el("fieldset", null, "study-conditions");
    cond.append(el("legend", "几何面积构造"));
    const rectCheck = checkField("显示垂线矩形 OMPN（面积 |k|）", showRect, v => { showRect = v; draw(); });
    const triCheck = checkField("显示直角三角形 OPM（面积 |k|/2）", showTri, v => { showTri = v; draw(); });
    const cmpCheck = checkField("显示对比点 Q 同面积矩形", showCompare, v => { showCompare = v; draw(); });
    cond.append(rectCheck.node, triCheck.node, cmpCheck.node);

    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();

    const cx = w / 2, cy = h / 2;
    const unit = 23;
    const toPx = (x, y) => [cx + x * unit, cy - y * unit];
    const toWorld = (px, py) => [(px - cx) / unit, (cy - py) / unit];

    function syncControls() {
      kSlider.set(k);
      xSlider.set(xp);
      rectCheck.set(showRect);
      triCheck.set(showTri);
      cmpCheck.set(showCompare);
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1;
      for (let gx = -14; gx <= 14; gx++) {
        const [px] = toPx(gx, 0);
        ctx.beginPath(); ctx.moveTo(px, 12); ctx.lineTo(px, h - 12); ctx.stroke();
      }
      for (let gy = -7; gy <= 7; gy++) {
        const [, py] = toPx(0, gy);
        ctx.beginPath(); ctx.moveTo(16, py); ctx.lineTo(w - 16, py); ctx.stroke();
      }

      // Axes
      drawArrow(ctx, 18, cy, w - 16, cy, C.muted, 1.4);
      drawArrow(ctx, cx, h - 14, cx, 14, C.muted, 1.4);
      ctx.fillStyle = C.muted;
      ctx.font = `12px ${FONT_SANS}`;
      ctx.fillText("x", w - 24, cy - 8);
      ctx.fillText("y", cx + 8, 24);
      ctx.font = `10px ${FONT_MONO}`;
      ctx.textAlign = "center";
      for (let t = -12; t <= 12; t += 2) {
        if (t === 0) continue;
        const [px] = toPx(t, 0);
        if (px > 26 && px < w - 26) ctx.fillText(String(t), px, cy + 14);
      }

      const isDegenerate = Math.abs(k) < 1e-6;
      const safeX = Math.abs(xp) < 0.35 ? (xp >= 0 ? 0.35 : -0.35) : xp;
      const yp = isDegenerate ? 0 : k / safeX;

      if (isDegenerate) {
        ctx.strokeStyle = C.vermilion;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(22, cy);
        ctx.lineTo(cx - 5, cy);
        ctx.moveTo(cx + 5, cy);
        ctx.lineTo(w - 22, cy);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = C.surface;
        ctx.fill();
        ctx.strokeStyle = C.vermilion;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        // Comparison Q rectangle
        if (showCompare) {
          const xq = safeX > 0 ? Math.max(0.7, Math.min(5.5, Math.abs(k) / (Math.abs(safeX) + 0.5) + 0.4))
            : -Math.max(0.7, Math.min(5.5, Math.abs(k) / (Math.abs(safeX) + 0.5) + 0.4));
          const yq = k / xq;
          const [qx, qy] = toPx(xq, yq);
          ctx.save();
          ctx.fillStyle = C.yellowSoft;
          ctx.strokeStyle = C.muted;
          ctx.setLineDash([4, 3]);
          ctx.lineWidth = 1.4;
          const rx = Math.min(cx, qx), ry = Math.min(cy, qy);
          ctx.fillRect(rx, ry, Math.abs(qx - cx), Math.abs(qy - cy));
          ctx.strokeRect(rx, ry, Math.abs(qx - cx), Math.abs(qy - cy));
          ctx.fillStyle = C.ink;
          ctx.font = `11px ${FONT_SANS}`;
          ctx.fillText(`Q(${fmt(xq, 1)}, ${fmt(yq, 1)})`, qx + (xq > 0 ? 28 : -28), qy - 6);
          ctx.restore();
        }

        // Rectangle OMPN
        const [px, py] = toPx(safeX, yp);
        if (showRect) {
          ctx.save();
          ctx.fillStyle = C.blueSoft;
          ctx.strokeStyle = C.blue;
          ctx.lineWidth = 1.6;
          const rx = Math.min(cx, px), ry = Math.min(cy, py);
          const rw = Math.abs(px - cx), rh = Math.abs(py - cy);
          ctx.fillRect(rx, ry, rw, rh);
          ctx.strokeRect(rx, ry, rw, rh);
          if (rw > 34 && rh > 22) {
            ctx.fillStyle = C.blue;
            ctx.font = `bold 12px ${FONT_MONO}`;
            ctx.textAlign = "center";
            ctx.fillText(`S = ${fmt(Math.abs(k), 1)}`, rx + rw / 2, ry + rh / 2 + 4);
          }
          ctx.restore();
        }

        // Right triangle OPM
        if (showTri) {
          ctx.save();
          ctx.fillStyle = C.emeraldSoft;
          ctx.strokeStyle = C.emerald;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(px, cy);
          ctx.lineTo(px, py);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Hyperbola branches
        ctx.strokeStyle = C.blue;
        ctx.lineWidth = 2.4;
        for (const sign of [-1, 1]) {
          ctx.beginPath();
          let started = false;
          for (let i = 1; i <= 260; i++) {
            const x = sign * (0.12 + (14.2 * i) / 260);
            const y = k / x;
            if (Math.abs(y) > 7.4) { started = false; continue; }
            const [sx, sy] = toPx(x, y);
            if (!started) { ctx.moveTo(sx, sy); started = true; }
            else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }

        // Draggable P handle
        const [pxClamped, pyClamped] = toPx(safeX, clamp(yp, -7.2, 7.2));
        drawHandle(ctx, pxClamped, pyClamped, 6.5, C.yellow, C.ink);
        ctx.fillStyle = C.ink;
        ctx.font = `bold 12px ${FONT_MONO}`;
        ctx.textAlign = safeX >= 0 ? "left" : "right";
        ctx.fillText(`P(${fmt(safeX, 2)}, ${fmt(yp, 2)})`, pxClamped + (safeX >= 0 ? 11 : -11), pyClamped - 8);
      }

      if (isDegenerate) {
        readout.replaceChildren(
          el("span", "y = 0 / x = 0 (x ≠ 0)"),
          el("span", "矩形与三角形面积退化为 0", "is-fail")
        );
        feedback.dataset.outcome = "fail";
        feedback.textContent = "退化反例：反比例函数定义要求 k ≠ 0。当 k = 0 时，图像不再是双曲线，而是挖去原点的 x 轴，垂线矩形压扁成线段，面积恒为 0。";
      } else {
        const areaRect = Math.abs(safeX * yp);
        const areaTri = areaRect / 2;
        readout.replaceChildren(
          el("span", `y = ${fmt(k, 1)} / x`),
          el("span", `xP · yP = (${fmt(safeX, 2)}) · (${fmt(yp, 2)}) = `),
          el("strong", fmt(safeX * yp, 2)),
          el("span", `矩形面积 = ${fmt(areaRect, 2)}`, "is-hold"),
          el("span", `直角三角形面积 = ${fmt(areaTri, 2)}`, "is-hold")
        );
        feedback.dataset.outcome = "pass";
        feedback.textContent = `面积不变性成立：无论动点 P 沿哪一支双曲线滑动，矩形长宽之积 |x|·|y| = |xy| ≡ |k| = ${fmt(Math.abs(k), 1)}，高瘦与矮胖矩形始终等积；连接原点构成的直角三角形面积恒为 |k|/2 = ${fmt(areaTri, 2)}。`;
      }
      caption.textContent = "直接拖动黄色点 P 沿双曲线滑动，或调节 k 跨越正负象限与 k = 0 退化边界。";
    }

    bindDrag({
      onDown(pt) {
        if (Math.abs(k) < 1e-6) return false;
        dragging = true;
        const [wx] = toWorld(pt.x, pt.y);
        xp = clamp(Math.abs(wx) < 0.35 ? (wx >= 0 ? 0.35 : -0.35) : wx, -6, 6);
        xSlider.set(Number(xp.toFixed(1)));
        draw();
        return true;
      },
      onMove(pt) {
        if (!dragging) return;
        const [wx] = toWorld(pt.x, pt.y);
        xp = clamp(Math.abs(wx) < 0.35 ? (wx >= 0 ? 0.35 : -0.35) : wx, -6, 6);
        xSlider.set(Number(xp.toFixed(1)));
        draw();
      },
      onUp() { dragging = false; },
      onHover() { canvas.style.cursor = Math.abs(k) < 1e-6 ? "default" : "ew-resize"; }
    });

    function restore(saved = {}) {
      k = typeof saved.k === "number" ? clamp(saved.k, -8, 8) : 6;
      xp = typeof saved.xp === "number" ? clamp(saved.xp, -6, 6) : 2.0;
      if (Math.abs(xp) < 0.35) xp = 2.0;
      showRect = saved.showRect !== false;
      showTri = saved.showTri !== false;
      showCompare = saved.showCompare === true;
      syncControls();
      draw();
    }

    node.append(toolbar, fig, grid, cond, readout, feedback);
    restore({});
    return {
      node,
      restore,
      snapshot: () => ({ k, xp, showRect, showTri, showCompare })
    };
  }

  // =========================================================================
  // Lab 4: prob-convergence (j9a/frequency-estimates-probability)
  // =========================================================================
  function createProbConvergenceLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");
    const modes = {
      spinner: { label: "小学转盘 (1/4 vs 3/4)", p: 0.25, pText: "1/4 = 0.2500", eventName: "指针落入蓝色 1/4 扇区" },
      dice: { label: "双骰子和为 7 (1/6)", p: 1 / 6, pText: "1/6 ≈ 0.1667", eventName: "两枚骰子点数和为 7" },
      buffon: { label: "蒲丰投针估 π", p: 1 / Math.PI, pText: "1/π ≈ 0.3183", eventName: "长 L=d/2 的针与平行线相交" }
    };

    let mode = "spinner";
    let trials = 0;
    let hits = 0;
    let history = []; // [{ n, f }]
    let lastSpinnerAngle = 0;
    let lastDice = [3, 4];
    let needles = []; // [{ x, y, ang, hit }]
    let inspected = null;

    const modeBar = el("div", null, "study-controls");
    const modeBtns = {};
    for (const [k, info] of Object.entries(modes)) {
      modeBtns[k] = btn(info.label, () => {
        mode = k;
        setPressed(modeBtns, k);
        resetRun();
      }, k === mode);
      modeBar.append(modeBtns[k]);
    }

    const actionBar = el("div", null, "study-controls");
    actionBar.append(
      btn("+1 次", () => runTrials(1)),
      btn("+100 次", () => runTrials(100)),
      btn("+2000 次", () => runTrials(2000)),
      btn("重置", () => resetRun())
    );

    const { fig, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 350, "频率估计概率随机试验场景与大数收敛曲线"
    );
    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();
    const chartX=304, chartWidth=356;
    function inspectHistory(x) {
      if(!history.length)return;
      const n=clamp((x-chartX)/chartWidth,0,1)*Math.max(20,trials);
      inspected=history.reduce((a,b)=>Math.abs(b.n-n)<Math.abs(a.n-n)?b:a);
      draw();
    }
    bindDrag({
      onDown({x,y}) {
        if(x>=14 && x<=254 && y>=16 && y<=334) {runTrials(1);return false;}
        if(!history.length || x<chartX-8 || x>chartX+chartWidth+8 || y<26 || y>310)return false;
        inspectHistory(x);
      },
      onMove({x}) {inspectHistory(x);}
    });

    function recordHistory() {
      const f = trials > 0 ? hits / trials : 0;
      if (history.length < 220 || trials % Math.max(1, Math.floor(trials / 90)) === 0) {
        history.push({ n: trials, f });
        if (history.length > 360) {
          const reduced = [];
          for (let i = 0; i < history.length; i += 2) reduced.push(history[i]);
          if (reduced[reduced.length - 1].n !== trials) reduced.push({ n: trials, f });
          history = reduced;
        }
      }
    }

    function runTrials(count) {
      inspected=null;
      const recordEvery = count <= 10 ? 1 : count <= 200 ? 4 : 40;
      for (let i = 1; i <= count; i++) {
        trials++;
        let hit = false;
        if (mode === "spinner") {
          const ang = Math.random() * Math.PI * 2;
          lastSpinnerAngle = ang;
          hit = ang < Math.PI / 2;
        } else if (mode === "dice") {
          const d1 = 1 + Math.floor(Math.random() * 6);
          const d2 = 1 + Math.floor(Math.random() * 6);
          lastDice = [d1, d2];
          hit = d1 + d2 === 7;
        } else {
          // Parallel lines spaced by d = 40; needle length L = 20 => P(cross) = 2L/(pi*d) = 1/pi
          const needleY = 54 + Math.random()*240;
          const offset = (needleY-54)%40;
          const yCenter = Math.min(offset,40-offset);
          const ang = Math.random() * Math.PI;
          hit = (10 * Math.sin(ang)) >= yCenter;
          if (i > count - 140) {
            needles.push({
              x: 34 + Math.random() * 192,
              y: needleY,
              ang,
              hit
            });
            if (needles.length > 160) needles.shift();
          }
        }
        if (hit) hits++;
        if (i % recordEvery === 0 || i === count) recordHistory();
      }
      draw();
    }

    function resetRun() {
      trials = 0;
      hits = 0;
      history = [];
      inspected = null;
      needles = [];
      lastSpinnerAngle = 0.4;
      lastDice = [3, 4];
      draw();
    }

    function drawDie(ctx, x, y, size, val, highlight) {
      ctx.save();
      ctx.fillStyle = highlight ? C.emeraldSoft : C.surface;
      ctx.strokeStyle = highlight ? C.emerald : C.ink;
      ctx.lineWidth = 1.8;
      ctx.fillRect(x, y, size, size);
      ctx.strokeRect(x, y, size, size);
      const pips = {
        1: [[0.5, 0.5]],
        2: [[0.28, 0.28], [0.72, 0.72]],
        3: [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]],
        4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
        5: [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]],
        6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]]
      }[val];
      ctx.fillStyle = highlight ? C.emerald : C.ink;
      for (const [px, py] of pips) {
        ctx.beginPath();
        ctx.arc(x + px * size, y + py * size, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      const info = modes[mode];
      // Left Arena box
      ctx.fillStyle = C.cotton;
      ctx.fillRect(14, 16, 240, 318);
      ctx.strokeStyle = C.rule;
      ctx.strokeRect(14, 16, 240, 318);
      ctx.fillStyle = C.ink;
      ctx.font = `bold 13px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText("随机试验现场", 26, 38);

      if (mode === "spinner") {
        const sx = 134, sy = 178, sr = 86;
        // 3/4 pale cotton sector
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.arc(sx, sy, sr, Math.PI / 2, Math.PI * 2);
        ctx.closePath();
        ctx.fillStyle = C.surface;
        ctx.fill();
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // 1/4 target sector [0, pi/2]
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.arc(sx, sy, sr, 0, Math.PI / 2);
        ctx.closePath();
        ctx.fillStyle = C.blueSoft;
        ctx.fill();
        ctx.strokeStyle = C.blue;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = C.blue;
        ctx.font = `bold 13px ${FONT_SANS}`;
        ctx.textAlign = "center";
        ctx.fillText("目标 1/4", sx + 38, sy + 42);
        ctx.fillStyle = C.muted;
        ctx.fillText("其余 3/4", sx - 26, sy - 24);

        // Pointer needle
        const nx = sx + (sr - 10) * Math.cos(lastSpinnerAngle);
        const ny = sy + (sr - 10) * Math.sin(lastSpinnerAngle);
        const hitNow = lastSpinnerAngle < Math.PI / 2;
        drawArrow(ctx, sx, sy, nx, ny, hitNow ? C.emerald : C.ink, 2.8, 9);
        ctx.fillStyle = C.yellow;
        ctx.beginPath();
        ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else if (mode === "dice") {
        const isSeven = lastDice[0] + lastDice[1] === 7;
        drawDie(ctx, 56, 62, 62, lastDice[0], isSeven);
        drawDie(ctx, 150, 62, 62, lastDice[1], isSeven);
        ctx.fillStyle = isSeven ? C.emerald : C.muted;
        ctx.font = `bold 13px ${FONT_SANS}`;
        ctx.textAlign = "center";
        ctx.fillText(`最近一次点数和 = ${lastDice[0] + lastDice[1]}`, 134, 148);

        // 6x6 sample space mini-grid
        const gx0 = 56, gy0 = 168, cell = 24;
        for (let r = 1; r <= 6; r++) {
          for (let c = 1; c <= 6; c++) {
            const x = gx0 + (c - 1) * cell, y = gy0 + (r - 1) * cell;
            const sum7 = r + c === 7;
            const active = trials > 0 && r === lastDice[0] && c === lastDice[1];
            ctx.fillStyle = active ? C.yellow : sum7 ? C.emeraldSoft : C.surface;
            ctx.fillRect(x, y, cell - 2, cell - 2);
            ctx.strokeStyle = sum7 ? C.emerald : C.rule;
            ctx.lineWidth = active ? 1.8 : 1;
            ctx.strokeRect(x, y, cell - 2, cell - 2);
            ctx.fillStyle = sum7 ? C.emerald : C.muted;
            ctx.font = `10px ${FONT_MONO}`;
            ctx.fillText(String(r + c), x + cell / 2 - 1, y + 15);
          }
        }
      } else {
        // Buffon parallel lines spacing d = 40, needle length L = 20
        const topY = 54, spacing = 40;
        ctx.strokeStyle = C.blueMid;
        ctx.lineWidth = 1.4;
        for (let ly = topY; ly <= 310; ly += spacing) {
          ctx.beginPath();
          ctx.moveTo(26, ly);
          ctx.lineTo(242, ly);
          ctx.stroke();
        }
        // Draw recent needles
        for (const nd of needles) {
          const dx = 10 * Math.cos(nd.ang), dy = 10 * Math.sin(nd.ang);
          ctx.strokeStyle = nd.hit ? C.emerald : "rgba(74, 90, 120, 0.55)";
          ctx.lineWidth = nd.hit ? 1.8 : 1.1;
          ctx.beginPath();
          ctx.moveTo(nd.x - dx, nd.y - dy);
          ctx.lineTo(nd.x + dx, nd.y + dy);
          ctx.stroke();
        }
        ctx.fillStyle = C.muted;
        ctx.font = `11px ${FONT_SANS}`;
        ctx.textAlign = "left";
        ctx.fillText("线距 d = 2L，绿针表示相交（仅展示最近 160 根）", 22, 326);
      }

      // Right Panel: Frequency Convergence Chart
      const cx0 = chartX, cy0 = 34, cw = chartWidth, ch = 264;
      ctx.fillStyle = C.surface;
      ctx.fillRect(cx0, cy0, cw, ch);
      ctx.strokeStyle = C.rule;
      ctx.strokeRect(cx0, cy0, cw, ch);

      const yMax = Math.max(mode === "dice" ? 0.5 : 0.65,...history.map(point=>point.f));
      const toChartY = f => cy0 + ch - clamp(f / yMax, 0, 1) * ch;
      const maxN = Math.max(20, trials);
      const toChartX = n => cx0 + (n / maxN) * cw;

      // Grid Y
      ctx.font = `10px ${FONT_MONO}`;
      ctx.fillStyle = C.muted;
      ctx.textAlign = "right";
      for (let g = 0; g <= 5; g++) {
        const val = (yMax * g) / 5;
        const py = toChartY(val);
        ctx.strokeStyle = C.grid;
        ctx.beginPath(); ctx.moveTo(cx0, py); ctx.lineTo(cx0 + cw, py); ctx.stroke();
        ctx.fillText(fmt(val, 2), cx0 - 6, py + 3);
      }

      // Standard-error envelope p ± 1.5*sqrt(p(1-p)/n)
      const sd = Math.sqrt(info.p * (1 - info.p));
      ctx.save();
      ctx.fillStyle = C.emeraldSoft;
      ctx.beginPath();
      const steps = 60;
      for (let i = 1; i <= steps; i++) {
        const n = 1 + ((maxN - 1) * i) / steps;
        const x = toChartX(n), y = toChartY(info.p + (1.5 * sd) / Math.sqrt(n));
        if (i === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      for (let i = steps; i >= 1; i--) {
        const n = 1 + ((maxN - 1) * i) / steps;
        const x = toChartX(n), y = toChartY(info.p - (1.5 * sd) / Math.sqrt(n));
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Theoretical probability line
      const pyTheory = toChartY(info.p);
      ctx.save();
      ctx.strokeStyle = C.emerald;
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx0, pyTheory);
      ctx.lineTo(cx0 + cw, pyTheory);
      ctx.stroke();
      ctx.fillStyle = C.emerald;
      ctx.font = `bold 11px ${FONT_MONO}`;
      ctx.textAlign = "right";
      ctx.fillText(`理论概率 p = ${info.pText}`, cx0 + cw - 6, pyTheory - 6);
      ctx.restore();

      // Empirical frequency curve
      if (history.length > 0) {
        ctx.strokeStyle = C.blue;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        history.forEach((pt, idx) => {
          const px = toChartX(pt.n), py = toChartY(pt.f);
          if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.stroke();
        const last = inspected || history[history.length - 1];
        drawHandle(ctx, toChartX(last.n), toChartY(last.f), 4.5, C.yellow, C.blue);
      }

      ctx.fillStyle = C.ink;
      ctx.font = `bold 12px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText("频率折线收敛图（横轴：累计试验次数 n）", cx0, 24);
      ctx.fillStyle = C.muted;
      ctx.font = `11px ${FONT_MONO}`;
      ctx.textAlign = "center";
      ctx.fillText("0", cx0, cy0 + ch + 16);
      ctx.fillText(String(Math.round(maxN / 2)), cx0 + cw / 2, cy0 + ch + 16);
      ctx.fillText(String(maxN), cx0 + cw, cy0 + ch + 16);

      const emp = trials > 0 ? hits / trials : NaN;
      const err = trials > 0 ? Math.abs(emp - info.p) : NaN;
      const nodes = [
        el("span", `总次数 n = ${trials}`),
        el("span", `命中次数 m = ${hits}`),
        el("span", `经验频率 = ${trials ? fmt(emp, 4) : "--"}`, trials >= 200 && err < 0.03 ? "is-hold" : ""),
        el("span", `理论概率 p = ${info.pText}`),
        el("span", `绝对误差 = ${trials ? fmt(err, 4) : "--"}`)
      ];
      if (mode === "buffon") {
        const piEst = hits > 0 ? trials / hits : NaN;
        nodes.push(el("strong", `π 估计值 n/m ≈ ${hits > 0 ? fmt(piEst, 4) : "--"}`));
      }
      if(inspected)nodes.push(el("span","选中记录 · 第 "+inspected.n+" 次，频率 "+fmt(inspected.f,4)));
      readout.replaceChildren(...nodes);

      if (trials === 0) {
        delete feedback.dataset.outcome;
        feedback.textContent = `点击「+1 次」体验单次随机性，再连续点击「+100 次」「+2000 次」，观察频率如何收束到理论概率 ${info.pText}。`;
      } else if (trials < 40) {
        feedback.dataset.outcome = "fail";
        feedback.textContent = `小样本警示（n = ${trials}）：短期内频率剧烈起伏非常正常！即使连续多次未命中，下一次试验依然独立，概率仍是 ${info.pText}（谨防“赌徒谬误”）。`;
      } else {
        feedback.dataset.outcome = "pass";
        feedback.textContent = `大数收敛显现（n = ${trials}）：随着试验次数增多，频率围绕理论概率 ${info.pText} 的波动包络按 1/√n 收缩，当前误差已降至 ${fmt(err, 4)}。`;
      }
      caption.textContent = info.eventName+"。点左图做一次随机试验，在右图沿曲线拖动，比较已记录的频率。";
    }

    function restore(saved = {}) {
      mode = Object.hasOwn(modes, saved.mode) ? saved.mode : "spinner";
      setPressed(modeBtns, mode);
      trials = Number.isInteger(saved.trials) && saved.trials >= 0 ? saved.trials : 0;
      hits = Number.isInteger(saved.hits) && saved.hits >= 0 && saved.hits <= trials ? saved.hits : 0;
      history = Array.isArray(saved.history) ? saved.history.slice(0, 360) : [];
      inspected = null;
      needles = [];
      draw();
    }

    node.append(modeBar, actionBar, fig, readout, feedback);
    restore({});
    return {
      node,
      restore,
      snapshot: () => ({ mode, trials, hits, history: history.slice(-160) })
    };
  }

  // =========================================================================
  // Lab 5: unit-circle-wave (h1/unit-circle-sine-wave)
  // =========================================================================
  function createUnitCircleWaveLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");
    let thetaDeg = 45;
    let A = 1.2;
    let omega = 2.0;
    let phi = Math.PI / 3;
    let compareOrder = true;
    let playing = false;
    let rafId = 0;
    let lastTs = 0;
    let dragMode = null;

    const toolbar = el("div", null, "study-controls");
    const playBtn = btn("播放旋转", () => { if (playing) pause(); else startPlay(); }, false);
    toolbar.append(
      playBtn,
      btn("经典易错：ω=2, φ=π/3", () => {
        A = 1.2; omega = 2.0; phi = Math.PI / 3; compareOrder = true; syncControls(); draw();
      }),
      btn("标准正弦：ω=1, φ=0", () => {
        A = 1.0; omega = 1.0; phi = 0; compareOrder = false; syncControls(); draw();
      }),
      btn("复位实验", () => restore({}))
    );

    const { fig, canvas, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 340, "单位圆投影与三角函数波形变换对比仪"
    );

    const grid = el("div", null, "senior-lab-grid");
    const thetaSlider = rangeField("相位角 x (角度)", {
      min: 0, max: 360, step: 1, value: thetaDeg, format: v => `${Math.round(v)}°`
    }, v => { thetaDeg = v; draw(); });
    const aSlider = rangeField("振幅 A", {
      min: 0.4, max: 2.0, step: 0.1, value: A, format: v => fmt(v, 1)
    }, v => { A = v; draw(); });
    const wSlider = rangeField("角频率 ω", {
      min: 0.5, max: 3.0, step: 0.25, value: omega, format: v => fmt(v, 2)
    }, v => { omega = v; draw(); });
    const pSlider = rangeField("初相 φ (弧度)", {
      min: -3.14, max: 3.14, step: 0.05, value: Number(phi.toFixed(2)), format: v => `${fmt(v / Math.PI, 2)}π`
    }, v => { phi = v; draw(); });
    grid.append(thetaSlider.node, aSlider.node, wSlider.node, pSlider.node);

    const cond = el("fieldset", null, "study-conditions");
    cond.append(el("legend", "变换顺序对比"));
    const orderCheck = checkField("对比：先平移再伸缩（真） vs 先伸缩再按 -φ 平移（错）", compareOrder, v => {
      compareOrder = v;
      draw();
    });
    cond.append(orderCheck.node);

    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();

    const circX = 122, circY = 172, baseR = 54;
    const waveX0 = 266, waveW = 392, waveY0 = 172;
    const xStart = -Math.PI, xEnd = 2.5 * Math.PI;
    const toWaveX = x => waveX0 + ((x - xStart) / (xEnd - xStart)) * waveW;
    const toWaveY = y => waveY0 - y * baseR;

    function syncControls() {
      thetaSlider.set(Math.round(thetaDeg));
      aSlider.set(A);
      wSlider.set(omega);
      pSlider.set(Number(phi.toFixed(2)));
      orderCheck.set(compareOrder);
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      const xRad = (thetaDeg * Math.PI) / 180;
      const phase = omega * xRad + phi;
      const rAmp = baseR * A;

      // Left Unit Circle & Scaled Circle
      ctx.fillStyle = C.cotton;
      ctx.fillRect(14, 16, 218, 308);
      ctx.strokeStyle = C.rule;
      ctx.strokeRect(14, 16, 218, 308);

      drawArrow(ctx, 26, circY, 222, circY, C.muted, 1.2);
      drawArrow(ctx, circX, 306, circX, 34, C.muted, 1.2);

      // Reference unit circle r=1
      ctx.strokeStyle = C.rule;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(circX, circY, baseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Amplitude circle r=A
      ctx.strokeStyle = C.blueMid;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(circX, circY, rAmp, 0, Math.PI * 2);
      ctx.stroke();

      const px = circX + rAmp * Math.cos(phase);
      const py = circY - rAmp * Math.sin(phase);

      // Angle arc
      ctx.strokeStyle = C.blue;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(circX, circY, 18, -phase, 0, phase >= 0);
      ctx.stroke();

      // Projections
      ctx.strokeStyle = C.emerald;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px, circY);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.strokeStyle = C.blue;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(circX, circY);
      ctx.lineTo(px, py);
      ctx.stroke();

      // Right Wave Panel
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1;
      for (let m = -2; m <= 5; m++) {
        const xv = (m * Math.PI) / 2;
        const sx = toWaveX(xv);
        ctx.beginPath(); ctx.moveTo(sx, 26); ctx.lineTo(sx, h - 28); ctx.stroke();
        ctx.fillStyle = C.muted;
        ctx.font = `10px ${FONT_MONO}`;
        ctx.textAlign = "center";
        const lbl = m === 0 ? "0" : m === 2 ? "π" : m === -2 ? "-π" : m === 4 ? "2π" : `${m}π/2`;
        ctx.fillText(lbl, sx, waveY0 + 16);
      }

      drawArrow(ctx, waveX0 - 8, waveY0, waveX0 + waveW + 8, waveY0, C.muted, 1.3);
      drawArrow(ctx, toWaveX(0), h - 26, toWaveX(0), 22, C.muted, 1.3);

      // Base reference sin(x)
      ctx.save();
      ctx.strokeStyle = "rgba(16, 30, 58, 0.16)";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i <= 240; i++) {
        const xv = xStart + ((xEnd - xStart) * i) / 240;
        const sx = toWaveX(xv), sy = toWaveY(Math.sin(xv));
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.restore();

      // Wrong-order comparison curve: A*sin(omega*(x + phi))
      if (compareOrder) {
        ctx.save();
        ctx.strokeStyle = C.vermilion;
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let i = 0; i <= 260; i++) {
          const xv = xStart + ((xEnd - xStart) * i) / 260;
          const sx = toWaveX(xv), sy = toWaveY(A * Math.sin(omega * (xv + phi)));
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.restore();
      }

      // True target curve: A*sin(omega*x + phi)
      ctx.strokeStyle = compareOrder ? C.emerald : C.blue;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const xv = xStart + ((xEnd - xStart) * i) / 260;
        const sx = toWaveX(xv), sy = toWaveY(A * Math.sin(omega * xv + phi));
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Phase shift markers on x-axis when compareOrder is ON
      if (compareOrder && Math.abs(phi) > 0.04) {
        const trueShift = -phi / omega;
        const wrongShift = -phi;
        if (trueShift >= xStart && trueShift <= xEnd) {
          drawArrow(ctx, toWaveX(0), waveY0 - 20, toWaveX(trueShift), waveY0 - 20, C.emerald, 2.0, 6);
          ctx.fillStyle = C.emerald;
          ctx.font = `bold 11px ${FONT_MONO}`;
          ctx.textAlign = "center";
          ctx.fillText(`真平移 -φ/ω=${fmt(trueShift, 2)}`, toWaveX(trueShift / 2), waveY0 - 26);
        }
        if (wrongShift >= xStart && wrongShift <= xEnd && Math.abs(omega - 1) > 0.05) {
          drawArrow(ctx, toWaveX(0), waveY0 + 34, toWaveX(wrongShift), waveY0 + 34, C.vermilion, 2.0, 6);
          ctx.fillStyle = C.vermilion;
          ctx.font = `bold 11px ${FONT_MONO}`;
          ctx.textAlign = "center";
          ctx.fillText(`误平移 -φ=${fmt(wrongShift, 2)}`, toWaveX(wrongShift / 2), waveY0 + 49);
        }
      }

      // Horizontal projection beam from circle to wave
      const wxPt = toWaveX(xRad);
      const wyPt = toWaveY(A * Math.sin(phase));
      ctx.save();
      ctx.strokeStyle = C.yellow;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(wxPt, wyPt);
      ctx.stroke();
      ctx.restore();

      drawHandle(ctx, px, py, 6, C.yellow, C.ink);
      drawHandle(ctx, wxPt, wyPt, 6, C.yellow, C.ink);

      // Legend
      ctx.font = `11px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillStyle = compareOrder ? C.emerald : C.blue;
      ctx.fillText("实线：y = A sin(ωx + φ)", waveX0 + 6, 26);
      if (compareOrder) {
        ctx.fillStyle = C.vermilion;
        ctx.fillText("虚线：y = A sin(ω(x + φ))（先伸缩后按 -φ 平移）", waveX0 + 165, 26);
      }
      ctx.fillStyle = C.ink;
      ctx.fillText(`单位圆投影 (R = A = ${fmt(A, 1)})`, 24, 34);

      const trueShift = -phi / omega;
      const misaligned = compareOrder && Math.abs(omega - 1) > 0.05 && Math.abs(phi) > 0.04;
      readout.replaceChildren(
        el("span", `y = ${fmt(A, 1)} sin(${fmt(omega, 2)}x ${phi >= 0 ? "+ " : "- "}${fmt(Math.abs(phi), 2)})`),
        el("span", `周期 T = 2π/ω = ${fmt((2 * Math.PI) / omega, 2)}`),
        el("strong", `实际横移 = -φ/ω = ${fmt(trueShift, 2)}`),
        el("span", `当前 y = ${fmt(A * Math.sin(phase), 3)}`, misaligned ? "is-fail" : "is-hold")
      );

      if (misaligned) {
        feedback.dataset.outcome = "fail";
        feedback.textContent = `变换次序陷阱：因为 ωx + φ = ω(x + φ/ω)，先将横坐标伸缩为 1/ω 倍后，必须平移 -φ/ω = ${fmt(trueShift, 2)}（绿实线），若误按 -φ = ${fmt(-phi, 2)} 平移就会落到红虚线位置！`;
      } else {
        feedback.dataset.outcome = "pass";
        feedback.textContent = "纵坐标就是圆周动点的竖直高度投影。调节 ω 改变旋转角速度与周期 T = 2π/ω，调节 φ 改变初始相位角。";
      }
      caption.textContent = "在左侧圆周或右侧波形上拖动黄色控制点可实时驱动相位角 x，开启对比开关直观辨析平移伸缩次序。";
    }

    function startPlay() {
      playing = true;
      playBtn.textContent = "暂停旋转";
      playBtn.setAttribute("aria-pressed", "true");
      lastTs = performance.now();
      const tick = ts => {
        if (!playing) return;
        const dt = Math.min((ts - lastTs) / 1000, 0.05);
        lastTs = ts;
        thetaDeg = (thetaDeg + dt * 56) % 360;
        thetaSlider.set(Math.round(thetaDeg));
        draw();
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    function pause() {
      playing = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      playBtn.textContent = "播放旋转";
      playBtn.setAttribute("aria-pressed", "false");
    }

    bindDrag({
      onDown(pt) {
        pause();
        if (pt.x < 240) { dragMode = "circle"; return true; }
        if (pt.x >= waveX0 - 10) { dragMode = "wave"; return true; }
        return false;
      },
      onMove(pt) {
        if (dragMode === "circle") {
          let ang = Math.atan2(circY - pt.y, pt.x - circX);
          let xRad = (ang - phi) / omega;
          let deg = (((xRad * 180) / Math.PI) % 360 + 360) % 360;
          thetaDeg = Math.round(deg);
          thetaSlider.set(thetaDeg);
          draw();
        } else if (dragMode === "wave") {
          const xv = xStart + ((pt.x - waveX0) / waveW) * (xEnd - xStart);
          thetaDeg = Math.round(clamp((xv * 180) / Math.PI, 0, 360));
          thetaSlider.set(thetaDeg);
          draw();
        }
      },
      onUp() { dragMode = null; },
      onHover(pt) { canvas.style.cursor = (pt.x < 240 || pt.x >= waveX0 - 10) ? "grab" : "default"; }
    });

    document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
    window.addEventListener("pagehide", pause);

    function restore(saved = {}) {
      pause();
      thetaDeg = typeof saved.theta === "number" ? clamp(saved.theta, 0, 360) : 45;
      A = typeof saved.A === "number" ? clamp(saved.A, 0.4, 2.0) : 1.2;
      omega = typeof saved.omega === "number" ? clamp(saved.omega, 0.5, 3.0) : 2.0;
      phi = typeof saved.phi === "number" ? clamp(saved.phi, -Math.PI, Math.PI) : Math.PI / 3;
      compareOrder = saved.compareOrder !== false;
      syncControls();
      draw();
    }

    node.append(toolbar, fig, grid, cond, readout, feedback);
    restore({});
    return {
      node,
      restore,
      pause,
      snapshot: () => ({ theta: thetaDeg, A, omega, phi, compareOrder })
    };
  }

  // =========================================================================
  // Lab 6: conic-eccentricity (hx1/conic-unified-eccentricity)
  // =========================================================================
  function createConicEccentricityLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");
    let eVal = 0.65;
    let thetaDeg = 55;
    let dragging = false;

    const toolbar = el("div", null, "study-controls");
    const presetDefs = [
      { key: "circle", label: "圆 (e = 0)", e: 0, th: 50 },
      { key: "ellipse", label: "椭圆 (e = 0.65)", e: 0.65, th: 55 },
      { key: "parabola", label: "抛物线 (e = 1)", e: 1.0, th: 75 },
      { key: "hyperbola", label: "双曲线 (e = 1.5)", e: 1.5, th: 115 }
    ];
    const presetBtns = {};
    for (const p of presetDefs) {
      presetBtns[p.key] = btn(p.label, () => {
        eVal = p.e;
        thetaDeg = p.th;
        syncControls();
        draw();
      }, p.key === "ellipse");
      toolbar.append(presetBtns[p.key]);
    }
    toolbar.append(btn("复位实验", () => restore({})));

    const { fig, canvas, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 350, "圆锥曲线焦点、准线与离心率统一定义动态画板"
    );

    const grid = el("div", null, "senior-lab-grid");
    const eSlider = rangeField("离心率 e", {
      min: 0, max: 2.2, step: 0.01, value: eVal, format: v => fmt(v, 2)
    }, v => { eVal = v; updatePresetHighlight(); draw(); });
    const thSlider = rangeField("动点极角 θ", {
      min: 0, max: 360, step: 1, value: thetaDeg, format: v => `${Math.round(v)}°`
    }, v => { thetaDeg = v; draw(); });
    grid.append(eSlider.node, thSlider.node);

    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();

    const L0 = 1.8; // semi-latus rectum r = L0 / (1 - e cos theta)
    const cx = 365, cy = h / 2, scale = 46;
    const toPx = (x, y) => [cx + x * scale, cy - y * scale];
    const toWorld = (px, py) => [(px - cx) / scale, (cy - py) / scale];

    function updatePresetHighlight() {
      const active = Math.abs(eVal) < 0.01 ? "circle"
        : Math.abs(eVal - 0.65) < 0.02 ? "ellipse"
        : Math.abs(eVal - 1.0) < 0.015 ? "parabola"
        : Math.abs(eVal - 1.5) < 0.02 ? "hyperbola" : "";
      setPressed(presetBtns, active);
    }

    function syncControls() {
      eSlider.set(Number(eVal.toFixed(2)));
      thSlider.set(Math.round(thetaDeg));
      updatePresetHighlight();
    }

    function safePointOnConic(e, deg) {
      let rad = (deg * Math.PI) / 180;
      let denom = 1 - e * Math.cos(rad);
      if (Math.abs(denom) < 0.16) {
        const asym = e >= 1 ? Math.acos(clamp(1 / e, -1, 1)) : 0;
        rad = rad < Math.PI ? asym + 0.25 : 2 * Math.PI - asym - 0.25;
        denom = 1 - e * Math.cos(rad);
      }
      const r = L0 / denom;
      return { r, x: r * Math.cos(rad), y: r * Math.sin(rad), rad };
    }

    function classify(e) {
      if (e < 0.005) return "圆 (e = 0)";
      if (e < 0.995) return "椭圆 (0 < e < 1)";
      if (e <= 1.005) return "抛物线 (e = 1)";
      return "双曲线 (e > 1)";
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1;
      for (let gx = -8; gx <= 7; gx++) {
        const [px] = toPx(gx, 0);
        if (px > 10 && px < w - 10) {
          ctx.beginPath(); ctx.moveTo(px, 12); ctx.lineTo(px, h - 12); ctx.stroke();
        }
      }
      for (let gy = -4; gy <= 4; gy++) {
        const [, py] = toPx(0, gy);
        ctx.beginPath(); ctx.moveTo(12, py); ctx.lineTo(w - 12, py); ctx.stroke();
      }

      // Axes through focus F(0,0)
      drawArrow(ctx, 16, cy, w - 14, cy, C.muted, 1.2);
      drawArrow(ctx, cx, h - 14, cx, 14, C.muted, 1.2);

      // Directrix l: x = -L0 / e
      const hasDirectrix = eVal > 0.005;
      const dirXWorld = hasDirectrix ? -L0 / eVal : -999;
      const [dirPx] = toPx(dirXWorld, 0);
      if (hasDirectrix && dirPx >= 18 && dirPx <= w - 18) {
        ctx.save();
        ctx.strokeStyle = C.emerald;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(dirPx, 18);
        ctx.lineTo(dirPx, h - 18);
        ctx.stroke();
        ctx.fillStyle = C.emerald;
        ctx.font = `bold 12px ${FONT_SANS}`;
        ctx.textAlign = "left";
        ctx.fillText(`准线 l (x = ${fmt(dirXWorld, 2)})`, dirPx + 6, 30);
        ctx.restore();
      } else if (!hasDirectrix) {
        ctx.fillStyle = C.muted;
        ctx.font = `12px ${FONT_SANS}`;
        ctx.textAlign = "left";
        ctx.fillText("e = 0：准线退至无穷远 (x → -∞)", 22, 30);
      } else {
        ctx.fillStyle = C.emerald;
        ctx.font = `12px ${FONT_SANS}`;
        ctx.textAlign = "left";
        ctx.fillText(`准线 l 在视野左侧 (x = ${fmt(dirXWorld, 2)})`, 22, 30);
      }

      // Plot conic polar curve r(t) = L0 / (1 - e cos t)
      ctx.strokeStyle = C.blue;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      let penDown = false;
      let prevPx = 0, prevPy = 0;
      const N = 720;
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * Math.PI * 2;
        const denom = 1 - eVal * Math.cos(t);
        if (Math.abs(denom) < 0.025) { penDown = false; continue; }
        const r = L0 / denom;
        const wx = r * Math.cos(t), wy = r * Math.sin(t);
        const [px, py] = toPx(wx, wy);
        if (px < -40 || px > w + 40 || py < -40 || py > h + 40) { penDown = false; continue; }
        if (penDown && Math.hypot(px - prevPx, py - prevPy) < 42) {
          ctx.lineTo(px, py);
        } else {
          ctx.moveTo(px, py);
          penDown = true;
        }
        prevPx = px; prevPy = py;
      }
      ctx.stroke();

      // Point P on conic
      const pt = safePointOnConic(eVal, thetaDeg);
      const [fx, fy] = toPx(0, 0);
      const [ppx, ppy] = toPx(pt.x, pt.y);
      const inView = ppx >= 20 && ppx <= w - 20 && ppy >= 20 && ppy <= h - 20;

      const distPF = Math.abs(pt.r);
      const distPL = hasDirectrix ? Math.abs(pt.x - dirXWorld) : Infinity;

      if (inView) {
        // Segment PF
        ctx.strokeStyle = C.blue;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(ppx, ppy);
        ctx.stroke();

        // Segment PH to directrix
        if (hasDirectrix && dirPx >= 18 && dirPx <= w - 18) {
          ctx.strokeStyle = C.emerald;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(ppx, ppy);
          ctx.lineTo(dirPx, ppy);
          ctx.stroke();
          // Right angle mark at H
          const sgn = ppx >= dirPx ? 1 : -1;
          ctx.strokeRect(dirPx, ppy - 7, sgn * 7, 7);
          ctx.fillStyle = C.emerald;
          ctx.font = `11px ${FONT_MONO}`;
          ctx.textAlign = "center";
          ctx.fillText(`d = ${fmt(distPL, 2)}`, (ppx + dirPx) / 2, ppy - 8);
        }

        ctx.fillStyle = C.blue;
        ctx.font = `11px ${FONT_MONO}`;
        ctx.textAlign = "center";
        ctx.fillText(`|PF| = ${fmt(distPF, 2)}`, (fx + ppx) / 2 + 8, (fy + ppy) / 2 - 8);

        drawHandle(ctx, ppx, ppy, 6.5, C.yellow, C.ink);
        ctx.fillStyle = C.ink;
        ctx.font = `bold 12px ${FONT_SANS}`;
        ctx.textAlign = "left";
        ctx.fillText("P", ppx + 10, ppy - 6);
      }

      // Focus F
      ctx.fillStyle = C.blue;
      ctx.beginPath();
      ctx.arc(fx, fy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.ink;
      ctx.font = `bold 12px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText("焦点 F", fx + 8, fy + 16);

      // Type badge top-right
      ctx.fillStyle = C.cotton;
      ctx.fillRect(w - 178, 16, 162, 34);
      ctx.strokeStyle = C.rule;
      ctx.strokeRect(w - 178, 16, 162, 34);
      ctx.fillStyle = C.blue;
      ctx.font = `bold 13px ${FONT_SANS}`;
      ctx.textAlign = "center";
      ctx.fillText(classify(eVal), w - 97, 38);

      const ratio = hasDirectrix ? distPF / distPL : 0;
      readout.replaceChildren(
        el("strong", classify(eVal)),
        el("span", `|PF| = ${fmt(distPF, 3)}`),
        el("span", hasDirectrix ? `d(P, l) = ${fmt(distPL, 3)}` : "d(P, l) → ∞"),
        el("span", `|PF| / d(P, l) = ${fmt(ratio, 3)} ≡ e`, "is-hold")
      );

      feedback.dataset.outcome = "pass";
      if (eVal < 0.005) {
        feedback.textContent = "当 e = 0 时，准线退至无穷远，动点到焦点 F 的距离恒为定值 |PF| = 1.80，轨迹退化为圆。";
      } else if (eVal < 0.995) {
        feedback.textContent = `0 < e = ${fmt(eVal, 2)} < 1：动点到焦点距离总小于到准线距离，曲线闭合为椭圆；e 越接近 1，椭圆越扁长。`;
      } else if (eVal <= 1.005) {
        feedback.textContent = "临界状态 e = 1：|PF| 严格等于 d(P, l)，右端点恰好逃逸至无穷远，曲线开口成为抛物线！";
      } else {
        feedback.textContent = `e = ${fmt(eVal, 2)} > 1：1 - e cosθ 出现变号，曲线分裂为左右两支双曲线，两支上的任意点均满足 |PF| / d(P, l) ≡ ${fmt(eVal, 2)}。`;
      }
      caption.textContent = "拖动黄色点 P 可沿曲线任意分支滑动（双曲线支持跨越左右两支），连续推动离心率 e 观察四类圆锥曲线的统一演变。";
    }

    function updateThetaFromPointer(pt) {
      const [wx, wy] = toWorld(pt.x, pt.y);
      const a1 = ((Math.atan2(wy, wx) * 180) / Math.PI + 360) % 360;
      const a2 = (a1 + 180) % 360;
      const c1 = safePointOnConic(eVal, a1);
      const c2 = safePointOnConic(eVal, a2);
      const d1 = Math.hypot(c1.x - wx, c1.y - wy);
      const d2 = Math.hypot(c2.x - wx, c2.y - wy);
      thetaDeg = Math.round(d1 <= d2 ? a1 : a2);
      thSlider.set(thetaDeg);
      draw();
    }

    bindDrag({
      onDown(pt) { dragging = true; updateThetaFromPointer(pt); return true; },
      onMove(pt) { if (dragging) updateThetaFromPointer(pt); },
      onUp() { dragging = false; },
      onHover() { canvas.style.cursor = "grab"; }
    });

    function restore(saved = {}) {
      eVal = typeof saved.e === "number" ? clamp(saved.e, 0, 2.2) : 0.65;
      thetaDeg = typeof saved.theta === "number" ? ((saved.theta % 360) + 360) % 360 : 55;
      syncControls();
      draw();
    }

    node.append(toolbar, fig, grid, readout, feedback);
    restore({});
    return {
      node,
      restore,
      snapshot: () => ({ e: eVal, theta: thetaDeg })
    };
  }

  // =========================================================================
  // Lab 7: solid-cross-section (h2/polyhedron-cross-section)
  // =========================================================================
  function createSolidCrossSectionLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");

    // Unit cube [-1, 1]^3 vertices
    const VERTS = [
      { id: "A", p: [-1, -1, -1] },
      { id: "B", p: [1, -1, -1] },
      { id: "C", p: [1, 1, -1] },
      { id: "D", p: [-1, 1, -1] },
      { id: "A1", p: [-1, -1, 1] },
      { id: "B1", p: [1, -1, 1] },
      { id: "C1", p: [1, 1, 1] },
      { id: "D1", p: [-1, 1, 1] }
    ];
    const EDGES = [
      [0, 1], [1, 2], [2, 3], [3, 0], // bottom: 0:AB, 1:BC, 2:CD, 3:DA
      [4, 5], [5, 6], [6, 7], [7, 4], // top: 4:A1B1, 5:B1C1, 6:C1D1, 7:D1A1
      [0, 4], [1, 5], [2, 6], [3, 7]  // vertical: 8:AA1, 9:BB1, 10:CC1, 11:DD1
    ];

    const presets = {
      triangle: { label: "正三角形", edges: [4, 7, 8], ts: [0.65, 0.35, 0.35] },
      trapezoid: { label: "等腰梯形", edges: [4, 7, 9], ts: [0.5, 0.5, 0.0] },
      pentagon: { label: "五边形", edges: [7, 5, 1], ts: [0.23, 0.10, 0.77] },
      hexagon: { label: "正六边形", edges: [4, 11, 1], ts: [0.5, 0.5, 0.5] },
      degenerate: { label: "共线反例", edges: [4, 4, 4], ts: [0.2, 0.5, 0.8] }
    };

    let preset = "hexagon";
    let edges = presets.hexagon.edges.slice();
    let ts = presets.hexagon.ts.slice();
    let yaw = 0.62;
    let pitch = 0.44;
    let dragState = null;

    const toolbar = el("div", null, "study-controls");
    const presetBtns = {};
    for (const [k, info] of Object.entries(presets)) {
      presetBtns[k] = btn(info.label, () => {
        preset = k;
        edges = info.edges.slice();
        ts = info.ts.slice();
        syncControls();
        draw();
      }, k === preset);
      toolbar.append(presetBtns[k]);
    }
    toolbar.append(btn("复位视角", () => {
      yaw = 0.62; pitch = 0.44;
      yawSlider.set(Math.round((yaw * 180) / Math.PI));
      pitchSlider.set(Math.round((pitch * 180) / Math.PI));
      draw();
    }));

    const { fig, canvas, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 380, "正方体三维线框与三点动态截面画板"
    );

    const grid = el("div", null, "senior-lab-grid");
    const pSliders = ["P", "Q", "R"].map((name, i) => rangeField(`点 ${name} 沿棱位置`, {
      min: 0, max: 1, step: 0.02, value: ts[i], format: v => fmt(v, 2)
    }, v => { ts[i] = v; draw(); }));
    const yawSlider = rangeField("水平视角 yaw", {
      min: -180, max: 180, step: 1, value: Math.round((yaw * 180) / Math.PI), format: v => `${Math.round(v)}°`
    }, v => { yaw = (v * Math.PI) / 180; draw(); });
    const pitchSlider = rangeField("俯仰视角 pitch", {
      min: -75, max: 75, step: 1, value: Math.round((pitch * 180) / Math.PI), format: v => `${Math.round(v)}°`
    }, v => { pitch = (v * Math.PI) / 180; draw(); });
    grid.append(...pSliders.map(s => s.node), yawSlider.node, pitchSlider.node);

    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();

    const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
    const scale3 = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
    const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const cross3 = (a, b) => [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
    const norm3 = a => Math.hypot(a[0], a[1], a[2]);

    function edgePoint(edgeIdx, t) {
      const [i0, i1] = EDGES[edgeIdx];
      const a = VERTS[i0].p, b = VERTS[i1].p;
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    }

    function project3D(p) {
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      // Rotate around Z by yaw, then tilt by pitch
      const x1 = p[0] * cy - p[1] * sy;
      const y1 = p[0] * sy + p[1] * cy;
      const z1 = p[2];
      const y2 = y1 * sp + z1 * cp;
      const depth = y1 * cp - z1 * sp;
      const persp = 5.4 / (5.4 - depth * 0.45);
      const s = 112 * persp;
      return { x: w * 0.44 + x1 * s, y: h * 0.52 - y2 * s, depth };
    }

    function computeSection(P, Q, R) {
      const n = cross3(sub3(Q, P), sub3(R, P));
      const nLen = norm3(n);
      if (nLen < 1e-4) return { degenerate: true, poly: [] };
      const unitN = scale3(n, 1 / nLen);
      const d = dot3(unitN, P);

      const hits = [];
      for (const [i0, i1] of EDGES) {
        const a = VERTS[i0].p, b = VERTS[i1].p;
        const da = dot3(unitN, a) - d;
        const db = dot3(unitN, b) - d;
        if (Math.abs(da) < 1e-5 && Math.abs(db) < 1e-5) {
          hits.push(a, b);
        } else if (Math.abs(da) < 1e-5) {
          hits.push(a);
        } else if (Math.abs(db) < 1e-5) {
          hits.push(b);
        } else if (da * db < 0) {
          const t = da / (da - db);
          hits.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
        }
      }

      // Deduplicate within eps
      const unique = [];
      for (const pt of hits) {
        if (!unique.some(u => norm3(sub3(u, pt)) < 1e-3)) unique.push(pt);
      }
      if (unique.length < 3) return { degenerate: true, poly: [] };

      // Sort cyclically around centroid in plane
      const centroid = scale3(unique.reduce((acc, p) => add3(acc, p), [0, 0, 0]), 1 / unique.length);
      const ref = Math.abs(unitN[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
      const uRaw = cross3(unitN, ref);
      const uAxis = scale3(uRaw, 1 / norm3(uRaw));
      const vAxis = cross3(unitN, uAxis);

      unique.sort((a, b) => {
        const ra = sub3(a, centroid), rb = sub3(b, centroid);
        return Math.atan2(dot3(ra, vAxis), dot3(ra, uAxis)) - Math.atan2(dot3(rb, vAxis), dot3(rb, uAxis));
      });
      return { degenerate: false, poly: unique, normal: unitN };
    }

    function classifyPolygon(poly) {
      const n = poly.length;
      if (n < 3) return "退化（无截面）";
      const lens = poly.map((p, i) => norm3(sub3(poly[(i + 1) % n], p)));
      const dirs = poly.map((p, i) => {
        const d = sub3(poly[(i + 1) % n], p);
        const l = norm3(d) || 1;
        return scale3(d, 1 / l);
      });
      const eqAll = lens.every(l => Math.abs(l - lens[0]) < 0.05);
      if (n === 3) return eqAll ? "正三角形 (3 边形)" : "三角形 (3 边形)";
      if (n === 4) {
        const p02 = Math.abs(Math.abs(dot3(dirs[0], dirs[2])) - 1) < 0.03;
        const p13 = Math.abs(Math.abs(dot3(dirs[1], dirs[3])) - 1) < 0.03;
        if (p02 && p13) {
          const right = Math.abs(dot3(dirs[0], dirs[1])) < 0.03;
          if (right && eqAll) return "正方形 (4 边形)";
          if (right) return "矩形 (4 边形)";
          return eqAll ? "菱形 (4 边形)" : "平行四边形 (4 边形)";
        }
        if (p02 || p13) {
          const iso = p02 ? Math.abs(lens[1] - lens[3]) < 0.05 : Math.abs(lens[0] - lens[2]) < 0.05;
          return iso ? "等腰梯形 (4 边形)" : "梯形 (4 边形)";
        }
        return "一般四边形 (4 边形)";
      }
      if (n === 5) return "五边形 (5 边形)";
      if (n === 6) return eqAll ? "正六边形 (6 边形)" : "六边形 (6 边形)";
      return `${n} 边形`;
    }

    function syncControls() {
      setPressed(presetBtns, preset);
      pSliders.forEach((s, i) => s.set(Number(ts[i].toFixed(2))));
      yawSlider.set(Math.round((yaw * 180) / Math.PI));
      pitchSlider.set(Math.round((pitch * 180) / Math.PI));
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      const projV = VERTS.map(v => project3D(v.p));
      // Find farthest vertex to mark back-facing edges dashed
      let minDepth = Infinity, backIdx = 0;
      projV.forEach((pv, i) => { if (pv.depth < minDepth) { minDepth = pv.depth; backIdx = i; } });

      // Draw back edges first
      for (const [i0, i1] of EDGES) {
        if (i0 === backIdx || i1 === backIdx) {
          ctx.save();
          ctx.strokeStyle = "rgba(16, 30, 58, 0.25)";
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(projV[i0].x, projV[i0].y);
          ctx.lineTo(projV[i1].x, projV[i1].y);
          ctx.stroke();
          ctx.restore();
        }
      }

      const ctrl3D = [edgePoint(edges[0], ts[0]), edgePoint(edges[1], ts[1]), edgePoint(edges[2], ts[2])];
      const sec = computeSection(ctrl3D[0], ctrl3D[1], ctrl3D[2]);

      // Shaded cross-section polygon
      if (!sec.degenerate) {
        const poly2D = sec.poly.map(project3D);
        ctx.save();
        ctx.beginPath();
        poly2D.forEach((p, idx) => { if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
        ctx.closePath();
        ctx.fillStyle = C.emeraldSoft;
        ctx.fill();
        ctx.strokeStyle = C.emerald;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        for (const p of poly2D) {
          ctx.fillStyle = C.emerald;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw front edges
      for (const [i0, i1] of EDGES) {
        if (i0 !== backIdx && i1 !== backIdx) {
          ctx.strokeStyle = C.ink;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(projV[i0].x, projV[i0].y);
          ctx.lineTo(projV[i1].x, projV[i1].y);
          ctx.stroke();
        }
      }

      // Vertex labels
      ctx.font = `11px ${FONT_SANS}`;
      ctx.fillStyle = C.muted;
      ctx.textAlign = "center";
      VERTS.forEach((v, i) => {
        const pv = projV[i];
        const dx = pv.x >= w * 0.44 ? 12 : -12;
        const dy = pv.y >= h * 0.52 ? 12 : -8;
        ctx.fillText(v.id, pv.x + dx, pv.y + dy);
      });

      // Control points P, Q, R
      const names = ["P", "Q", "R"];
      ctrl3D.forEach((p3, i) => {
        const p2 = project3D(p3);
        drawHandle(ctx, p2.x, p2.y, 6.5, sec.degenerate ? C.vermilion : C.yellow, C.ink);
        ctx.fillStyle = C.blue;
        ctx.font = `bold 13px ${FONT_SANS}`;
        ctx.textAlign = "left";
        ctx.fillText(names[i], p2.x + 10, p2.y - 6);
      });

      // Side info card
      const bx = 480, by = 22, bw = 184, bh = 166;
      ctx.fillStyle = C.cotton;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = sec.degenerate ? C.vermilion : C.rule;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = C.ink;
      ctx.font = `bold 13px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText("截面拓扑诊断", bx + 12, by + 24);

      const polyType = sec.degenerate ? "三点共线 · 无唯一截面" : classifyPolygon(sec.poly);
      ctx.fillStyle = sec.degenerate ? C.vermilion : C.emerald;
      ctx.font = `bold 13px ${FONT_SANS}`;
      ctx.fillText(polyType, bx + 12, by + 50);

      ctx.fillStyle = C.muted;
      ctx.font = `12px ${FONT_SANS}`;
      ctx.fillText(`截交顶点数：${sec.degenerate ? 0 : sec.poly.length}`, bx + 12, by + 76);
      ctx.fillText("正方体共有 6 个面，", bx + 12, by + 102);
      ctx.fillText("截面最多与 6 个面相交，", bx + 12, by + 122);
      ctx.fillText("因此边数只能为 3, 4, 5, 6。", bx + 12, by + 142);

      const nVerts = sec.degenerate ? 0 : sec.poly.length;
      readout.replaceChildren(
        el("strong", `截面形状：${polyType}`),
        el("span", `截面顶点数 = ${nVerts}`, sec.degenerate ? "is-fail" : "is-hold"),
        el("span", `视角 yaw=${Math.round((yaw * 180) / Math.PI)}° / pitch=${Math.round((pitch * 180) / Math.PI)}°`)
      );

      if (sec.degenerate) {
        feedback.dataset.outcome = "fail";
        feedback.textContent = "公理反例：不共线的三点才能唯一确定一个平面。当前 P、Q、R 三点共线，经过这条直线的平面有无穷多个，无法唯一确定截面。";
      } else {
        feedback.dataset.outcome = "pass";
        feedback.textContent = `截面为 ${polyType}。依据面面平行性质定理：当截面同时与正方体一对相对面相交时，两条交线必互相平行（可旋转观察正六边形与等腰梯形的平行对边）。`;
      }
      caption.textContent = "在画板空白处拖动可三维旋转正方体；直接拖动黄色点 P、Q、R 可沿所在棱实时改变截面。";
    }

    bindDrag({
      onDown(pt) {
        const ctrl2D = [0, 1, 2].map(i => project3D(edgePoint(edges[i], ts[i])));
        let nearest = Math.max(16, pt.radius);
        let index = -1;
        for (let i = 0; i < 3; i++) {
          const d = Math.hypot(pt.x - ctrl2D[i].x, pt.y - ctrl2D[i].y);
          if (d < nearest) { index = i; nearest = d; }
        }
        if (index !== -1) {
          dragState = { type: "point", index };
          return true;
        }
        dragState = { type: "orbit", sx: pt.x, sy: pt.y, syaw: yaw, spitch: pitch };
        return true;
      },
      onMove(pt) {
        if (!dragState) return;
        if (dragState.type === "orbit") {
          yaw = dragState.syaw + (pt.x - dragState.sx) * 0.012;
          pitch = clamp(dragState.spitch + (pt.y - dragState.sy) * 0.012, -1.3, 1.3);
          yawSlider.set(Math.round((((yaw * 180) / Math.PI + 540) % 360) - 180));
          pitchSlider.set(Math.round((pitch * 180) / Math.PI));
        } else {
          const i = dragState.index;
          const [i0, i1] = EDGES[edges[i]];
          const p0 = project3D(VERTS[i0].p), p1 = project3D(VERTS[i1].p);
          const dx = p1.x - p0.x, dy = p1.y - p0.y;
          const len2 = dx * dx + dy * dy;
          if (len2 > 1e-3) {
            const t = clamp(((pt.x - p0.x) * dx + (pt.y - p0.y) * dy) / len2, 0, 1);
            ts[i] = Number(t.toFixed(2));
            pSliders[i].set(ts[i]);
          }
        }
        draw();
      },
      onUp() { dragState = null; },
      onHover(pt) {
        const ctrl2D = [0, 1, 2].map(i => project3D(edgePoint(edges[i], ts[i])));
        const onPt = ctrl2D.some(p => Math.hypot(pt.x - p.x, pt.y - p.y) < 16);
        canvas.style.cursor = onPt ? "pointer" : "grab";
      }
    });

    function restore(saved = {}) {
      preset = Object.hasOwn(presets, saved.preset) ? saved.preset : "hexagon";
      edges = Array.isArray(saved.edges) && saved.edges.length === 3
        ? saved.edges.map(e => clamp(Math.round(e), 0, 11))
        : presets[preset].edges.slice();
      ts = Array.isArray(saved.ts) && saved.ts.length === 3
        ? saved.ts.map(v => clamp(Number(v) || 0, 0, 1))
        : presets[preset].ts.slice();
      yaw = typeof saved.yaw === "number" ? saved.yaw : 0.62;
      pitch = typeof saved.pitch === "number" ? clamp(saved.pitch, -1.3, 1.3) : 0.44;
      syncControls();
      draw();
    }

    node.append(toolbar, fig, grid, readout, feedback);
    restore({});
    return {
      node,
      restore,
      snapshot: () => ({ preset, edges: edges.slice(), ts: ts.slice(), yaw, pitch })
    };
  }

  // =========================================================================
  // Lab 8: derivative-extrema (hx2/stationary-point-non-extremum)
  // =========================================================================
  function createDerivativeExtremaLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");

    const mode1Fns = {
      cube: {
        label: "反例：f(x) = x³（驻点非极值）",
        f: x => x * x * x,
        df: x => 3 * x * x,
        keyX: 0,
        verdict: "fail",
        summary: "f'(0) = 0 是驻点，但左右两侧 f'(x) 均大于 0（单调递增不变号），因此 x = 0 是拐点而非极值点！"
      },
      square: {
        label: "正例：f(x) = x²（严格极小值）",
        f: x => x * x,
        df: x => 2 * x,
        keyX: 0,
        verdict: "pass",
        summary: "f'(0) = 0 且导数在 x = 0 处由负变正（先减后增），因此 x = 0 是严格极小值点。"
      },
      abs: {
        label: "反例：f(x) = |x|（不可导却有极值）",
        f: x => Math.abs(x),
        df: x => (Math.abs(x) < 1e-4 ? NaN : x > 0 ? 1 : -1),
        keyX: 0,
        verdict: "fail",
        summary: "x = 0 处左导数为 -1、右导数为 +1，导数不存在（不是驻点），但函数左减右增，仍取到严格极小值！"
      }
    };

    const mode2Fns = {
      exp: {
        label: "e^x ≥ x + 1（下凸函数在切线上方）",
        f: x => Math.exp(x),
        df: x => Math.exp(x),
        defaultA: 0,
        xMin: -2.2, xMax: 2.2, yMin: -1.5, yMax: 6.0,
        ineqText: (a, x) => `e^x - T_a(x) ≥ 0（在 x = a = ${fmt(a, 2)} 处取等）`,
        sign: 1
      },
      ln: {
        label: "ln x ≤ x - 1（上凸函数在切线下方）",
        f: x => (x > 0.02 ? Math.log(x) : NaN),
        df: x => (x > 0.02 ? 1 / x : NaN),
        defaultA: 1,
        xMin: 0.05, xMax: 4.5, yMin: -3.2, yMax: 2.8,
        ineqText: (a, x) => `T_a(x) - ln x ≥ 0（在 x = a = ${fmt(a, 2)} 处取等）`,
        sign: -1
      }
    };

    let mode = "extrema"; // "extrema" | "tangent"
    let fn1 = "cube";
    let fn2 = "exp";
    let x0 = 0.0;
    let baseA = 0.0;
    let dragging = false;

    const modeBar = el("div", null, "study-controls");
    const modeBtns = {
      extrema: btn("模式一：驻点非极值反例", () => { mode = "extrema"; x0 = 0; syncAll(); draw(); }, true),
      tangent: btn("模式二：经典切线放缩", () => { mode = "tangent"; baseA = mode2Fns[fn2].defaultA; x0 = fn2 === "exp" ? 0.9 : 2.2; syncAll(); draw(); }, false)
    };
    modeBar.append(modeBtns.extrema, modeBtns.tangent, btn("复位实验", () => restore({})));

    const subBar = el("div", null, "study-controls");
    const subBtns = {};
    function rebuildSubBar() {
      subBar.replaceChildren();
      for (const k of Object.keys(subBtns)) delete subBtns[k];
      const map = mode === "extrema" ? mode1Fns : mode2Fns;
      const cur = mode === "extrema" ? fn1 : fn2;
      for (const [k, info] of Object.entries(map)) {
        subBtns[k] = btn(info.label, () => {
          if (mode === "extrema") { fn1 = k; x0 = 0; }
          else { fn2 = k; baseA = info.defaultA; x0 = k === "exp" ? 0.9 : 2.2; }
          syncAll();
          draw();
        }, k === cur);
        subBar.append(subBtns[k]);
      }
    }

    const { fig, canvas, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 360, "导数极值符号判别与凸函数切线放缩画板"
    );

    const grid = el("div", null, "senior-lab-grid");
    const xSlider = rangeField("考察点 x0", {
      min: -2.2, max: 2.2, step: 0.05, value: x0, format: v => fmt(v, 2)
    }, v => { x0 = v; draw(); });
    const aSlider = rangeField("切点位置 a", {
      min: -1.5, max: 1.5, step: 0.05, value: baseA, format: v => fmt(v, 2)
    }, v => { baseA = v; draw(); });
    grid.append(xSlider.node, aSlider.node);

    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();

    function getBounds() {
      if (mode === "extrema") return { xMin: -2.2, xMax: 2.2, yMin: -3.2, yMax: 3.2, plotBottom: 274 };
      const spec = mode2Fns[fn2];
      return { xMin: spec.xMin, xMax: spec.xMax, yMin: spec.yMin, yMax: spec.yMax, plotBottom: 326 };
    }

    function syncAll() {
      setPressed(modeBtns, mode);
      rebuildSubBar();
      const b = getBounds();
      xSlider.input.min = String(b.xMin);
      xSlider.input.max = String(b.xMax);
      x0 = clamp(x0, b.xMin, b.xMax);
      xSlider.set(Number(x0.toFixed(2)));
      aSlider.node.hidden = mode !== "tangent";
      if (mode === "tangent") {
        aSlider.input.min = fn2 === "exp" ? "-1.5" : "0.25";
        aSlider.input.max = fn2 === "exp" ? "1.5" : "3.5";
        baseA = clamp(baseA, Number(aSlider.input.min), Number(aSlider.input.max));
        aSlider.set(Number(baseA.toFixed(2)));
      }
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      const padL = 52, padR = 26, plotTop = 22;
      const b = getBounds();
      const toPx = x => padL + ((x - b.xMin) / (b.xMax - b.xMin)) * (w - padL - padR);
      const toPy = y => b.plotBottom - ((y - b.yMin) / (b.yMax - b.yMin)) * (b.plotBottom - plotTop);

      // Grid
      ctx.strokeStyle = C.grid;
      ctx.lineWidth = 1;
      for (let gx = Math.ceil(b.xMin); gx <= Math.floor(b.xMax); gx++) {
        const px = toPx(gx);
        ctx.beginPath(); ctx.moveTo(px, plotTop); ctx.lineTo(px, b.plotBottom); ctx.stroke();
      }
      for (let gy = Math.ceil(b.yMin); gy <= Math.floor(b.yMax); gy++) {
        const py = toPy(gy);
        ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(w - padR, py); ctx.stroke();
      }

      // Axes
      if (b.yMin <= 0 && b.yMax >= 0) drawArrow(ctx, padL - 6, toPy(0), w - padR + 10, toPy(0), C.muted, 1.3);
      if (b.xMin <= 0 && b.xMax >= 0) drawArrow(ctx, toPx(0), b.plotBottom + 4, toPx(0), plotTop - 8, C.muted, 1.3);

      if (mode === "extrema") {
        const spec = mode1Fns[fn1];
        // Curve f(x)
        ctx.strokeStyle = C.blue;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 260; i++) {
          const x = b.xMin + ((b.xMax - b.xMin) * i) / 260;
          const y = spec.f(x);
          if (y < b.yMin - 0.5 || y > b.yMax + 0.5) { started = false; continue; }
          const px = toPx(x), py = toPy(y);
          if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Tangent line at x0
        const y0 = spec.f(x0);
        const slope = spec.df(x0);
        if (Number.isFinite(slope)) {
          const span = 1.1;
          const tx1 = x0 - span, ty1 = y0 - slope * span;
          const tx2 = x0 + span, ty2 = y0 + slope * span;
          ctx.strokeStyle = Math.abs(slope) < 0.08 ? C.vermilion : C.emerald;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(toPx(tx1), toPy(ty1));
          ctx.lineTo(toPx(tx2), toPy(ty2));
          ctx.stroke();
        } else {
          // Left/right one-sided tangents for |x| at 0
          ctx.save();
          ctx.strokeStyle = C.vermilion;
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(toPx(-1.1), toPy(1.1)); ctx.lineTo(toPx(0), toPy(0)); ctx.lineTo(toPx(1.1), toPy(1.1));
          ctx.stroke();
          ctx.restore();
        }

        drawHandle(ctx, toPx(x0), toPy(clamp(y0, b.yMin, b.yMax)), 6.5, C.yellow, C.ink);

        // Derivative sign bar at bottom
        const barY = 300, barH = 34;
        ctx.fillStyle = C.cotton;
        ctx.fillRect(padL, barY, w - padL - padR, barH);
        ctx.strokeStyle = C.rule;
        ctx.strokeRect(padL, barY, w - padL - padR, barH);

        const midPx = toPx(0);
        const leftPos = spec.df(-0.5) > 0;
        const rightPos = spec.df(0.5) > 0;
        ctx.fillStyle = leftPos ? C.emeraldSoft : C.vermilionSoft;
        ctx.fillRect(padL, barY, midPx - padL, barH);
        ctx.fillStyle = rightPos ? C.emeraldSoft : C.vermilionSoft;
        ctx.fillRect(midPx, barY, w - padR - midPx, barH);

        ctx.font = `bold 12px ${FONT_SANS}`;
        ctx.textAlign = "center";
        ctx.fillStyle = leftPos ? C.emerald : C.vermilion;
        ctx.fillText(leftPos ? "左侧 f'(x) > 0（递增）" : "左侧 f'(x) < 0（递减）", (padL + midPx) / 2, barY + 21);
        ctx.fillStyle = rightPos ? C.emerald : C.vermilion;
        ctx.fillText(rightPos ? "右侧 f'(x) > 0（递增）" : "右侧 f'(x) < 0（递减）", (midPx + w - padR) / 2, barY + 21);

        // Marker at x=0 on sign bar
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(midPx, barY); ctx.lineTo(midPx, barY + barH); ctx.stroke();
        ctx.fillStyle = C.ink;
        ctx.font = `11px ${FONT_MONO}`;
        ctx.fillText(fn1 === "abs" ? "x=0: f'不存在" : "x=0: f'(0)=0", midPx, barY - 6);

        // Current x0 indicator on sign bar
        ctx.fillStyle = C.yellow;
        ctx.beginPath();
        ctx.arc(toPx(x0), barY + barH / 2, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = C.ink;
        ctx.stroke();

        const slopeText = Number.isFinite(slope) ? fmt(slope, 2) : "不存在（左 -1，右 +1）";
        readout.replaceChildren(
          el("span", `x0 = ${fmt(x0, 2)}`),
          el("span", `f(x0) = ${fmt(y0, 3)}`),
          el("strong", `f'(x0) = ${slopeText}`),
          el("span", leftPos !== rightPos ? "x = 0 导数变号：是极值点" : "x = 0 导数不变号：非极值点", leftPos !== rightPos ? "is-hold" : "is-fail")
        );
        feedback.dataset.outcome = spec.verdict;
        feedback.textContent = spec.summary;
        caption.textContent = "拖动黄色点观察切线斜率与底部 f'(x) 符号带：极值的充分条件是导数在临界点两侧变号，而非仅 f'(x0) = 0。";
      } else {
        const spec = mode2Fns[fn2];
        const fa = spec.f(baseA), dfa = spec.df(baseA);
        const tangentAt = x => fa + dfa * (x - baseA);

        // Shaded gap area between curve and tangent
        ctx.save();
        ctx.fillStyle = C.emeraldSoft;
        ctx.beginPath();
        const ptsTop = [], ptsBot = [];
        for (let i = 0; i <= 180; i++) {
          const x = b.xMin + ((b.xMax - b.xMin) * i) / 180;
          const yf = spec.f(x), yt = tangentAt(x);
          if (!Number.isFinite(yf)) continue;
          ptsTop.push([toPx(x), toPy(clamp(yf, b.yMin, b.yMax))]);
          ptsBot.push([toPx(x), toPy(clamp(yt, b.yMin, b.yMax))]);
        }
        ptsTop.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
        for (let i = ptsBot.length - 1; i >= 0; i--) ctx.lineTo(ptsBot[i][0], ptsBot[i][1]);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Tangent line
        ctx.strokeStyle = C.emerald;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(toPx(b.xMin), toPy(tangentAt(b.xMin)));
        ctx.lineTo(toPx(b.xMax), toPy(tangentAt(b.xMax)));
        ctx.stroke();

        // Curve f(x)
        ctx.strokeStyle = C.blue;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 240; i++) {
          const x = b.xMin + ((b.xMax - b.xMin) * i) / 240;
          const y = spec.f(x);
          if (!Number.isFinite(y) || y < b.yMin - 0.5 || y > b.yMax + 0.5) { started = false; continue; }
          const px = toPx(x), py = toPy(y);
          if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Vertical gap segment at x0
        const yCurve = spec.f(x0), yTan = tangentAt(x0);
        const gap = spec.sign * (yCurve - yTan);
        const px0 = toPx(x0);
        ctx.strokeStyle = C.vermilion;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(px0, toPy(clamp(yCurve, b.yMin, b.yMax)));
        ctx.lineTo(px0, toPy(clamp(yTan, b.yMin, b.yMax)));
        ctx.stroke();

        // Tangent base point a
        ctx.fillStyle = C.emerald;
        ctx.beginPath();
        ctx.arc(toPx(baseA), toPy(fa), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold 12px ${FONT_SANS}`;
        ctx.textAlign = "left";
        ctx.fillText(`切点 a=${fmt(baseA, 2)}`, toPx(baseA) + 8, toPy(fa) + 14);

        // Draggable x0 handle
        drawHandle(ctx, px0, toPy(clamp(yCurve, b.yMin, b.yMax)), 6.5, C.yellow, C.ink);

        const gapLabel = fn2 === "exp"
          ? `e^x - T_a(x) = ${fmt(gap, 4)} ≥ 0`
          : `T_a(x) - ln x = ${fmt(gap, 4)} ≥ 0`;
        readout.replaceChildren(
          el("span", `切点 a = ${fmt(baseA, 2)}`),
          el("span", `测试点 x0 = ${fmt(x0, 2)}`),
          el("span", `曲线值 = ${fmt(yCurve, 3)}，切线值 = ${fmt(yTan, 3)}`),
          el("strong", gapLabel, "is-hold")
        );
        feedback.dataset.outcome = "pass";
        feedback.textContent = fn2 === "exp"
          ? `切线放缩恒成立：因 (e^x)'' = e^x > 0（严格下凸），曲线处处位于任意切线上方。特别在 a = 0 处得最常用放缩 e^x ≥ x + 1，差值 ${fmt(gap, 4)} 仅在 x = a 时为零。`
          : `切线放缩恒成立：因 (ln x)'' = -1/x² < 0（严格上凸），曲线处处位于任意切线下方。特别在 a = 1 处得 ln x ≤ x - 1，差值 ${fmt(gap, 4)} 仅在 x = a 时为零。`;
        caption.textContent = "在画板上左右拖动黄色点检验任意 x0 处的纵坐标差，调节切点 a 可生成一族更精准的局部切线界。";
      }
    }

    bindDrag({
      onDown(pt) {
        dragging = true;
        const b = getBounds();
        const wx = clamp(b.xMin + ((pt.x - 52) / (w - 78)) * (b.xMax - b.xMin), b.xMin, b.xMax);
        x0 = Number(wx.toFixed(2));
        xSlider.set(x0);
        draw();
        return true;
      },
      onMove(pt) {
        if (!dragging) return;
        const b = getBounds();
        const wx = clamp(b.xMin + ((pt.x - 52) / (w - 78)) * (b.xMax - b.xMin), b.xMin, b.xMax);
        x0 = Number(wx.toFixed(2));
        xSlider.set(x0);
        draw();
      },
      onUp() { dragging = false; },
      onHover() { canvas.style.cursor = "ew-resize"; }
    });

    function restore(saved = {}) {
      mode = saved.mode === "tangent" ? "tangent" : "extrema";
      fn1 = Object.hasOwn(mode1Fns, saved.fn1) ? saved.fn1 : "cube";
      fn2 = Object.hasOwn(mode2Fns, saved.fn2) ? saved.fn2 : "exp";
      baseA = typeof saved.a === "number" ? saved.a : mode2Fns[fn2].defaultA;
      x0 = typeof saved.x0 === "number" ? saved.x0 : (mode === "extrema" ? 0.0 : 0.9);
      syncAll();
      draw();
    }

    node.append(modeBar, subBar, fig, grid, readout, feedback);
    restore({});
    return {
      node,
      restore,
      snapshot: () => ({ mode, fn1, fn2, x0, a: baseA })
    };
  }

  // =========================================================================
  // Lab 9: sequence-cobweb (hx2/recurrence-cobweb-fixed-point)
  // =========================================================================
  function createSequenceCobwebLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");

    const presets = {
      linearConv: {
        label: "线性收敛 0.6a+2",
        formula: "a_{n+1} = 0.6 a_n + 2",
        f: x => 0.6 * x + 2,
        df: () => 0.6,
        fixed: 5.0,
        min: 0, max: 7.5, defaultA1: 1.0,
        converges: true,
        desc: "0 < f'(x*) = 0.6 < 1，阶梯单调趋近不动点 x* = 5。"
      },
      oscConv: {
        label: "振荡收敛 -0.7a+3",
        formula: "a_{n+1} = -0.7 a_n + 3",
        f: x => -0.7 * x + 3,
        df: () => -0.7,
        fixed: 30 / 17,
        min: -0.5, max: 4.5, defaultA1: 0.3,
        converges: true,
        desc: "|f'(x*)| = 0.7 < 1 且导数为负，蛛网向内螺旋振荡收敛于 x* = 30/17 ≈ 1.765。"
      },
      diverge: {
        label: "发散反例 1.3a-1",
        formula: "a_{n+1} = 1.3 a_n - 1",
        f: x => 1.3 * x - 1,
        df: () => 1.3,
        fixed: 10 / 3,
        min: 0, max: 7.5, defaultA1: 3.8,
        converges: false,
        desc: "|f'(x*)| = 1.3 > 1，不动点 x* = 10/3 是排斥点：只要初值略偏离 x*，数列就指数发散！"
      },
      newton: {
        label: "牛顿开方 (a+2/a)/2",
        formula: "a_{n+1} = (a_n + 2/a_n) / 2",
        f: x => 0.5 * (x + 2 / Math.max(0.15, x)),
        df: x => 0.5 * (1 - 2 / (x * x)),
        fixed: Math.SQRT2,
        min: 0.2, max: 4.5, defaultA1: 3.8,
        converges: true,
        desc: "在不动点 x* = √2 处 f'(x*) = 0，产生二阶超快收敛，仅 4 步即可精确到小数点后多位！"
      }
    };

    let presetKey = "linearConv";
    let a1 = 1.0;
    let steps = 8;
    let timer = 0;
    let dragging = false;

    const toolbar = el("div", null, "study-controls");
    const presetBtns = {};
    for (const [k, info] of Object.entries(presets)) {
      presetBtns[k] = btn(info.label, () => {
        pause();
        presetKey = k;
        a1 = info.defaultA1;
        steps = 8;
        syncControls();
        draw();
      }, k === presetKey);
      toolbar.append(presetBtns[k]);
    }

    const playBar = el("div", null, "study-controls");
    const playBtn = btn("播放推演", () => { if (timer) pause(); else startPlay(); }, false);
    playBar.append(
      btn("单步 +1", () => { pause(); steps = Math.min(20, steps + 1); stepSlider.set(steps); draw(); }),
      playBtn,
      btn("复位实验", () => restore({}))
    );

    const { fig, canvas, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 360, "数列递推蛛网图与不动点收敛轨迹双联图"
    );

    const grid = el("div", null, "senior-lab-grid");
    const a1Slider = rangeField("首项 a1", {
      min: 0, max: 7.5, step: 0.05, value: a1, format: v => fmt(v, 2)
    }, v => { a1 = v; draw(); });
    const stepSlider = rangeField("迭代步数 n", {
      min: 1, max: 20, step: 1, value: steps, format: v => `${Math.round(v)} 步`
    }, v => { steps = Math.round(v); draw(); });
    grid.append(a1Slider.node, stepSlider.node);

    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();

    const cobX0 = 46, cobY0 = 24, cobSize = 296;
    const trX0 = 414, trY0 = 36, trW = 246, trH = 276;

    function syncControls() {
      const spec = presets[presetKey];
      setPressed(presetBtns, presetKey);
      a1Slider.input.min = String(spec.min);
      a1Slider.input.max = String(spec.max);
      a1 = clamp(a1, spec.min, spec.max);
      a1Slider.set(Number(a1.toFixed(2)));
      stepSlider.set(steps);
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      const spec = presets[presetKey];
      const lo = spec.min, hi = spec.max;
      const toCx = x => cobX0 + ((x - lo) / (hi - lo)) * cobSize;
      const toCy = y => cobY0 + cobSize - ((y - lo) / (hi - lo)) * cobSize;

      // Compute sequence terms
      const seq = [a1];
      let cur = a1;
      for (let i = 1; i <= steps; i++) {
        cur = spec.f(cur);
        if (!Number.isFinite(cur) || Math.abs(cur) > 1e5) break;
        seq.push(cur);
      }

      // Left Cobweb Box
      ctx.fillStyle = C.surface;
      ctx.fillRect(cobX0, cobY0, cobSize, cobSize);
      ctx.strokeStyle = C.rule;
      ctx.strokeRect(cobX0, cobY0, cobSize, cobSize);

      // Grid & ticks
      ctx.font = `10px ${FONT_MONO}`;
      ctx.fillStyle = C.muted;
      for (let t = Math.ceil(lo); t <= Math.floor(hi); t++) {
        const px = toCx(t), py = toCy(t);
        ctx.strokeStyle = C.grid;
        ctx.beginPath(); ctx.moveTo(px, cobY0); ctx.lineTo(px, cobY0 + cobSize); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cobX0, py); ctx.lineTo(cobX0 + cobSize, py); ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillText(String(t), px, cobY0 + cobSize + 14);
        ctx.textAlign = "right";
        ctx.fillText(String(t), cobX0 - 6, py + 3);
      }

      // Clip inside cobweb box for curves and stairs
      ctx.save();
      ctx.beginPath();
      ctx.rect(cobX0, cobY0, cobSize, cobSize);
      ctx.clip();

      // y = x diagonal
      ctx.strokeStyle = C.muted;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(toCx(lo), toCy(lo));
      ctx.lineTo(toCx(hi), toCy(hi));
      ctx.stroke();
      ctx.setLineDash([]);

      // y = f(x) curve
      ctx.strokeStyle = C.blue;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const x = lo + ((hi - lo) * i) / 200;
        const y = spec.f(x);
        const px = toCx(x), py = toCy(y);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Cobweb polyline
      ctx.strokeStyle = spec.converges ? C.emerald : C.vermilion;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(toCx(seq[0]), cobY0 + cobSize);
      for (let i = 0; i < seq.length - 1; i++) {
        const xk = seq[i], yk = seq[i + 1];
        ctx.lineTo(toCx(xk), toCy(yk));
        ctx.lineTo(toCx(yk), toCy(yk));
      }
      ctx.stroke();

      // Fixed point x*
      const fx = toCx(spec.fixed), fy = toCy(spec.fixed);
      ctx.fillStyle = spec.converges ? C.emerald : C.vermilion;
      ctx.beginPath();
      ctx.arc(fx, fy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = C.surface;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Last term marker on y=x
      const lastVal = seq[seq.length - 1];
      ctx.fillStyle = C.blue;
      ctx.beginPath();
      ctx.arc(toCx(lastVal), toCy(lastVal), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Draggable a1 handle on bottom axis of cobweb
      drawHandle(ctx, toCx(a1), cobY0 + cobSize, 6.5, C.yellow, C.ink);
      ctx.fillStyle = C.ink;
      ctx.font = `bold 11px ${FONT_MONO}`;
      ctx.textAlign = "center";
      ctx.fillText(`a1=${fmt(a1, 2)}`, toCx(a1), cobY0 + cobSize + 28);
      ctx.fillStyle = C.ink;
      ctx.font = `bold 12px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText(`蛛网图：${spec.formula}`, cobX0, 16);

      // Right Panel: Sequence (k, a_k) trajectory
      ctx.fillStyle = C.cotton;
      ctx.fillRect(trX0, trY0, trW, trH);
      ctx.strokeStyle = C.rule;
      ctx.strokeRect(trX0, trY0, trW, trH);

      const vals = seq.filter(v => Math.abs(v) < 50);
      const yLo = Math.min(lo, ...vals, spec.fixed) - 0.3;
      const yHi = Math.max(hi, ...vals, spec.fixed) + 0.3;
      const toTx = k => trX0 + 16 + ((k - 1) / Math.max(1, steps)) * (trW - 32);
      const toTy = v => trY0 + trH - 18 - ((clamp(v, yLo, yHi) - yLo) / (yHi - yLo || 1)) * (trH - 36);

      // Horizontal fixed point line
      const pyFix = toTy(spec.fixed);
      ctx.save();
      ctx.strokeStyle = spec.converges ? C.emerald : C.vermilion;
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(trX0, pyFix); ctx.lineTo(trX0 + trW, pyFix); ctx.stroke();
      ctx.fillStyle = spec.converges ? C.emerald : C.vermilion;
      ctx.font = `11px ${FONT_MONO}`;
      ctx.textAlign = "right";
      ctx.fillText(`x*=${fmt(spec.fixed, 3)}`, trX0 + trW - 6, pyFix - 5);
      ctx.restore();

      // Trajectory polyline
      ctx.strokeStyle = C.blue;
      ctx.lineWidth = 2;
      ctx.beginPath();
      seq.forEach((v, idx) => {
        const px = toTx(idx + 1), py = toTy(v);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
      seq.forEach((v, idx) => {
        ctx.fillStyle = idx === 0 ? C.yellow : C.blue;
        ctx.beginPath();
        ctx.arc(toTx(idx + 1), toTy(v), 3.3, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = C.ink;
      ctx.font = `bold 12px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillText("数列项轨迹 (k, a_k)", trX0, 24);

      const derivAtFix = spec.df(spec.fixed);
      const distEnd = Math.abs(lastVal - spec.fixed);
      const exactHit = Math.abs(a1 - spec.fixed) < 1e-3;
      readout.replaceChildren(
        el("span", `不动点 x* = ${fmt(spec.fixed, 4)}`),
        el("span", `|f'(x*)| = ${fmt(Math.abs(derivAtFix), 2)}`, Math.abs(derivAtFix) < 1 ? "is-hold" : "is-fail"),
        el("strong", `a_${seq.length} = ${fmt(lastVal, 4)}`),
        el("span", `与 x* 距离 = ${fmt(distEnd, 4)}`)
      );

      if (spec.converges) {
        feedback.dataset.outcome = "pass";
        feedback.textContent = `吸引不动点（|f'(x*)| = ${fmt(Math.abs(derivAtFix), 2)} < 1）：${spec.desc}`;
      } else {
        feedback.dataset.outcome = exactHit ? "pass" : "fail";
        feedback.textContent = exactHit
          ? "初值恰好落在不动点上，数列保持常数列；只要稍微拖动 a1 离开 x* 哪怕 0.05，就会立刻发散！"
          : `排斥不动点（|f'(x*)| = ${fmt(Math.abs(derivAtFix), 2)} > 1）：${spec.desc}`;
      }
      caption.textContent = "在左侧蛛网图底轴拖动黄色控制点改变首项 a1，观察竖直映射 y=f(x) 与水平折返 y=x 如何生成整条数列。";
    }

    function startPlay() {
      steps = 1;
      stepSlider.set(steps);
      playBtn.textContent = "暂停推演";
      playBtn.setAttribute("aria-pressed", "true");
      draw();
      timer = setInterval(() => {
        if (steps >= 20) { pause(); return; }
        steps++;
        stepSlider.set(steps);
        draw();
      }, 340);
    }

    function pause() {
      if (timer) clearInterval(timer);
      timer = 0;
      playBtn.textContent = "播放推演";
      playBtn.setAttribute("aria-pressed", "false");
    }

    bindDrag({
      onDown(pt) {
        if (pt.x >= cobX0 - 12 && pt.x <= cobX0 + cobSize + 12) {
          dragging = true;
          const spec = presets[presetKey];
          const wx = clamp(spec.min + ((pt.x - cobX0) / cobSize) * (spec.max - spec.min), spec.min, spec.max);
          a1 = Number(wx.toFixed(2));
          a1Slider.set(a1);
          draw();
          return true;
        }
        return false;
      },
      onMove(pt) {
        if (!dragging) return;
        const spec = presets[presetKey];
        const wx = clamp(spec.min + ((pt.x - cobX0) / cobSize) * (spec.max - spec.min), spec.min, spec.max);
        a1 = Number(wx.toFixed(2));
        a1Slider.set(a1);
        draw();
      },
      onUp() { dragging = false; },
      onHover(pt) { canvas.style.cursor = (pt.x >= cobX0 - 12 && pt.x <= cobX0 + cobSize + 12) ? "ew-resize" : "default"; }
    });

    document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
    window.addEventListener("pagehide", pause);

    function restore(saved = {}) {
      pause();
      presetKey = Object.hasOwn(presets, saved.preset) ? saved.preset : "linearConv";
      const spec = presets[presetKey];
      a1 = typeof saved.a1 === "number" ? clamp(saved.a1, spec.min, spec.max) : spec.defaultA1;
      steps = Number.isInteger(saved.steps) ? clamp(saved.steps, 1, 20) : 8;
      syncControls();
      draw();
    }

    node.append(toolbar, playBar, fig, grid, readout, feedback);
    restore({});
    return {
      node,
      restore,
      pause,
      snapshot: () => ({ preset: presetKey, a1, steps })
    };
  }

  // =========================================================================
  // Lab 10: galton-normal (hx3/binomial-to-normal-galton)
  // =========================================================================
  function createGaltonNormalLab() {
    injectStyles();
    const node = el("div", null, "study-lab senior-lab");

    let nRows = 12;
    let prob = 0.5;
    let counts = new Array(nRows + 1).fill(0);
    let totalBalls = 0;
    let showBinom = true;
    let showNormal = true;
    let balls = []; // active animated particles { path: [k0..kn], step: float, speed: float, targetBin }
    let rafId = 0;
    let lastTs = 0;

    const toolbar = el("div", null, "study-controls");
    toolbar.append(
      btn("+10 球（逐颗下落）", () => spawnBalls(10, true)),
      btn("+200 球（批量脉冲）", () => spawnBalls(200, true)),
      btn("+1000 球（大数填充）", () => spawnBalls(1000, false)),
      btn("清空重置", () => resetBoard())
    );

    const { fig, caption, w, h, getCtx, bindDrag } = makeCanvas(
      680, 380, "高尔顿钉板下落模拟与二项分布正态逼近直方图"
    );

    const grid = el("div", null, "senior-lab-grid");
    const nSlider = rangeField("钉板层数 n", {
      min: 6, max: 20, step: 1, value: nRows, format: v => `${Math.round(v)} 层`
    }, v => { nRows = Math.round(v); resetBoard(); });
    const pSlider = rangeField("向右偏转概率 p", {
      min: 0.2, max: 0.8, step: 0.05, value: prob, format: v => fmt(v, 2)
    }, v => { prob = v; resetBoard(); });
    grid.append(nSlider.node, pSlider.node);

    const cond = el("fieldset", null, "study-conditions");
    cond.append(el("legend", "理论分布叠加"));
    const binomCheck = checkField("叠加精确二项分布 B(n, p) 标点", showBinom, v => { showBinom = v; draw(); });
    const normalCheck = checkField("叠加正态近似曲线 N(np, np(1-p))", showNormal, v => { showNormal = v; draw(); });
    cond.append(binomCheck.node, normalCheck.node);

    const readout = el("div", null, "senior-lab-readout study-dynamic-formula");
    const feedback = announce();
    const meanY=201;
    const binSpacing=()=>Math.min(28,(w-110)/(nRows+1));
    const meanX=()=>w/2+(nRows*prob-nRows/2)*binSpacing();
    let grabOffset=0;
    bindDrag({
      onDown({x,y,radius}) {
        if(Math.hypot(x-meanX(),y-meanY)<=Math.max(18,radius)) {grabOffset=meanX()-x;return true;}
        if(x>28 && x<w-28 && y>12 && y<meanY-18)spawnBalls(1,true);
        return false;
      },
      onMove({x}) {
        const p=clamp(Math.round((.5+(x+grabOffset-w/2)/(nRows*binSpacing()))*20)/20,.2,.8);
        if(p===prob)return;
        prob=p;
        pSlider.set(p);
        resetBoard();
      }
    });

    function binomPMF(n, p) {
      const pmf = new Array(n + 1).fill(0);
      // Use log-factorial for numerical stability
      const logFact = [0];
      for (let i = 1; i <= n; i++) logFact[i] = logFact[i - 1] + Math.log(i);
      for (let k = 0; k <= n; k++) {
        const logP = logFact[n] - logFact[k] - logFact[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p);
        pmf[k] = Math.exp(logP);
      }
      return pmf;
    }

    function normalPDF(x, mu, sigma) {
      const z = (x - mu) / sigma;
      return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
    }

    function samplePath() {
      const path = [0];
      let pos = 0;
      for (let r = 0; r < nRows; r++) {
        if (Math.random() < prob) pos++;
        path.push(pos);
      }
      return { path, bin: pos };
    }

    function spawnBalls(num, animate) {
      const animCount = animate ? Math.min(num, 65) : Math.min(num, 24);
      const instantCount = num - animCount;
      for (let i = 0; i < instantCount; i++) {
        let pos = 0;
        for (let r = 0; r < nRows; r++) if (Math.random() < prob) pos++;
        counts[pos]++;
        totalBalls++;
      }
      for (let i = 0; i < animCount; i++) {
        const { path, bin } = samplePath();
        balls.push({
          path,
          bin,
          progress: -i * (animCount > 20 ? 0.14 : 0.35),
          speed: 7.5 + Math.random() * 2.2
        });
      }
      startAnim();
      draw();
    }

    function startAnim() {
      if (rafId) return;
      lastTs = performance.now();
      const tick = ts => {
        const dt = Math.min((ts - lastTs) / 1000, 0.05);
        lastTs = ts;
        const remaining = [];
        for (const b of balls) {
          b.progress += dt * b.speed;
          if (b.progress >= nRows) {
            counts[b.bin]++;
            totalBalls++;
          } else {
            remaining.push(b);
          }
        }
        balls = remaining;
        draw();
        if (balls.length > 0) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      };
      rafId = requestAnimationFrame(tick);
    }

    function settleAll() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      for (const b of balls) {
        counts[b.bin]++;
        totalBalls++;
      }
      balls = [];
    }

    function pause() {
      settleAll();
      draw();
    }

    function resetBoard() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      balls = [];
      counts = new Array(nRows + 1).fill(0);
      totalBalls = 0;
      draw();
    }

    function draw() {
      const ctx = getCtx();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = C.surface;
      ctx.fillRect(0, 0, w, h);

      const boardCenterX = w / 2;
      const topY = 24, boardH = 174;
      const binGap = binSpacing();
      const rowGap = boardH / (nRows + 0.5);
      const binX = k => boardCenterX + (k - nRows / 2) * binGap;

      // Peg board background
      ctx.fillStyle = C.cotton;
      ctx.fillRect(28, 12, w - 56, 194);
      ctx.strokeStyle = C.rule;
      ctx.strokeRect(28, 12, w - 56, 194);

      // Draw pegs
      ctx.fillStyle = C.muted;
      for (let r = 0; r < nRows; r++) {
        const py = topY + (r + 0.5) * rowGap;
        for (let c = 0; c <= r; c++) {
          const px = boardCenterX + (c - r / 2) * binGap;
          ctx.beginPath();
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw animated falling balls
      for (const b of balls) {
        if (b.progress < 0) continue;
        const rIdx = Math.min(nRows - 1, Math.floor(b.progress));
        const frac = b.progress - rIdx;
        const x0 = boardCenterX + (b.path[rIdx] - rIdx / 2) * binGap;
        const x1 = boardCenterX + (b.path[rIdx + 1] - (rIdx + 1) / 2) * binGap;
        const y0 = topY + rIdx * rowGap;
        const y1 = topY + (rIdx + 1) * rowGap;
        const bx = x0 + (x1 - x0) * frac;
        const by = y0 + (y1 - y0) * frac - Math.sin(frac * Math.PI) * 3.5;
        ctx.fillStyle = C.yellow;
        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Bottom Histogram & Theoretical Distributions
      const histTop = 220, histBottom = 352, histH = histBottom - histTop;
      const pmf = binomPMF(nRows, prob);
      const mu = nRows * prob;
      const sigma = Math.sqrt(nRows * prob * (1 - prob));
      drawHandle(ctx,meanX(),meanY,5.5);
      ctx.fillStyle=C.ink;
      ctx.font=`11px ${FONT_SANS}`;
      ctx.textAlign="left";
      ctx.fillText("均值 "+fmt(mu,1),meanX()+12,meanY+3);
      const maxTheory = Math.max(...pmf, normalPDF(mu, mu, sigma));
      const empMax = totalBalls > 0 ? Math.max(...counts) / totalBalls : 0;
      const yScaleMax = Math.max(maxTheory * 1.18, empMax * 1.12, 0.12);
      const toHistY = probVal => histBottom - (probVal / yScaleMax) * histH;

      // Baseline
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(32, histBottom);
      ctx.lineTo(w - 32, histBottom);
      ctx.stroke();

      // Empirical bars
      const barW = Math.max(8, binGap * 0.72);
      for (let k = 0; k <= nRows; k++) {
        const cxBin = binX(k);
        const rel = totalBalls > 0 ? counts[k] / totalBalls : 0;
        const barTop = toHistY(rel);
        if (rel > 0) {
          ctx.fillStyle = C.blueSoft;
          ctx.fillRect(cxBin - barW / 2, barTop, barW, histBottom - barTop);
          ctx.strokeStyle = C.blue;
          ctx.lineWidth = 1.3;
          ctx.strokeRect(cxBin - barW / 2, barTop, barW, histBottom - barTop);
        }
        // Bin index ticks
        if (nRows <= 14 || k % 2 === 0 || k === nRows) {
          ctx.fillStyle = C.muted;
          ctx.font = `10px ${FONT_MONO}`;
          ctx.textAlign = "center";
          ctx.fillText(String(k), cxBin, histBottom + 15);
        }
      }

      // Exact Binomial B(n, p) stems & dots
      if (showBinom) {
        ctx.strokeStyle = C.emerald;
        ctx.fillStyle = C.emerald;
        ctx.lineWidth = 1.4;
        for (let k = 0; k <= nRows; k++) {
          const cxBin = binX(k), py = toHistY(pmf[k]);
          ctx.beginPath();
          ctx.moveTo(cxBin, histBottom);
          ctx.lineTo(cxBin, py);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cxBin, py, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Continuous Normal N(np, np(1-p)) bell curve
      if (showNormal) {
        ctx.strokeStyle = C.vermilion;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        const steps = 160;
        for (let i = 0; i <= steps; i++) {
          const xk = -0.5 + ((nRows + 1) * i) / steps;
          const px = binX(xk);
          const py = toHistY(normalPDF(xk, mu, sigma));
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Legend
      ctx.font = `11px ${FONT_SANS}`;
      ctx.textAlign = "left";
      ctx.fillStyle = C.blue;
      ctx.fillText("蓝柱：经验频率直方图", 36, 224);
      if (showBinom) {
        ctx.fillStyle = C.emerald;
        ctx.fillText("绿点：精确二项 B(n,p)", 186, 224);
      }
      if (showNormal) {
        ctx.fillStyle = C.vermilion;
        ctx.fillText("红线：正态近似 N(np, np(1-p))", 336, 224);
      }

      // Statistics readout
      let empMean = NaN, empStd = NaN, maxDiff = NaN;
      if (totalBalls > 0) {
        let sum = 0, sumSq = 0;
        maxDiff = 0;
        for (let k = 0; k <= nRows; k++) {
          sum += k * counts[k];
          sumSq += k * k * counts[k];
          maxDiff = Math.max(maxDiff, Math.abs(counts[k] / totalBalls - pmf[k]));
        }
        empMean = sum / totalBalls;
        empStd = Math.sqrt(Math.max(0, sumSq / totalBalls - empMean * empMean));
      }

      readout.replaceChildren(
        el("span", `累计小球 N = ${totalBalls}`),
        el("span", `理论 μ = np = ${fmt(mu, 2)}，σ = ${fmt(sigma, 2)}`),
        el("strong", totalBalls > 0 ? `样本均值 = ${fmt(empMean, 2)}，标准差 = ${fmt(empStd, 2)}` : "点击上方按钮投放小球"),
        el("span", totalBalls > 0 ? `最大柱误差 = ${fmt(maxDiff, 3)}` : "", totalBalls >= 200 && maxDiff < 0.03 ? "is-hold" : "")
      );

      if (totalBalls === 0) {
        delete feedback.dataset.outcome;
        feedback.textContent = "每颗小球经过 n 层钉子相当于做 n 次独立伯努利试验，最终落入第 k 个槽的概率恰服从二项分布 B(n, p)。投放小球观察分布涌现！";
      } else {
        const skewed = Math.abs(prob - 0.5) >= 0.18 && nRows <= 10;
        feedback.dataset.outcome = skewed ? "fail" : "pass";
        feedback.textContent = skewed
          ? `偏态提示（n = ${nRows}, p = ${fmt(prob, 2)}）：当 p 偏离 0.5 且层数较小时，二项分布明显不对称，正态钟形曲线在尾部存在可见偏差；增大层数 n 会使正态近似迅速改善。`
          : `已落入槽中的小球有 ${totalBalls} 个。固定层数再投球可比较经验频率与二项概率。固定 p 并增加层数，可研究二项分布的正态近似。`;
      }
      caption.textContent = "点钉板投一颗球。左右拖动底部的理论均值 np，会改变每层向右的概率 p，并从零开始记录这一组落点。";
    }

    document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
    window.addEventListener("pagehide", pause);

    function restore(saved = {}) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      balls = [];
      nRows = Number.isInteger(saved.n) ? clamp(saved.n, 6, 20) : 12;
      prob = typeof saved.p === "number" ? clamp(saved.p, 0.2, 0.8) : 0.5;
      showBinom = saved.showBinom !== false;
      showNormal = saved.showNormal !== false;
      if (Array.isArray(saved.counts) && saved.counts.length === nRows + 1) {
        counts = saved.counts.map(v => Math.max(0, Math.round(Number(v) || 0)));
        totalBalls = counts.reduce((a, b) => a + b, 0);
      } else {
        counts = new Array(nRows + 1).fill(0);
        totalBalls = 0;
      }
      nSlider.set(nRows);
      pSlider.set(Number(prob.toFixed(2)));
      binomCheck.set(showBinom);
      normalCheck.set(showNormal);
      draw();
    }

    node.append(toolbar, fig, grid, cond, readout, feedback);
    restore({});
    return {
      node,
      restore,
      pause,
      snapshot: () => ({ n: nRows, p: prob, counts: counts.slice(), showBinom, showNormal })
    };
  }

  // =========================================================================
  // Study Data Entries (10 Flagship Middle & High School Labs)
  // =========================================================================
  const studyEntries = {
    "abs-distance": {
      route: "j7a/absolute-value-distance-min",
      title: "绝对值距离与折线谷底实验室",
      ask: "数轴上有若干个定点，动点停在哪里才能使到各定点的距离之和最小？",
      intuition: "把每一项 «|x-a_i|» 看作一根拉紧的橡皮筋长度。向左或向右移动 «x» 一小步时，只要一侧橡皮筋比另一侧多，总长度就会被更多根拉短。",
      explore: "依次切换 2、3、4 个定点，拖动黄色动点 «x» 观察折线斜率怎样在每个定点处跳变，比较偶数个定点出现的「平底谷」与奇数个定点的「唯一谷底」。",
      formal: "设实数 «a_1\\le a_2\\le\\dots\\le a_k»，考察目标函数 «f(x)=\\sum_{i=1}^k |x-a_i|»。当 «k=2m+1» 为奇数时，«f(x)» 在中位数 «x=a_{m+1}» 取得唯一最小值；当 «k=2m» 为偶数时，«f(x)» 在闭区间 «[a_m, a_{m+1}]» 上处处取得相同最小值。",
      terms: [
        ["«|x-a_i|»", "数轴上点 «x» 与定点 «a_i» 之间的非负距离。", "它不关心谁在左谁在右，«|x-3|» 在 «x=3» 处形成尖折点。"],
        ["分段斜率", "在相邻两个定点之间，«f(x)» 是直线段，斜率等于左侧定点数减去右侧定点数。", "共有 4 个定点时，各段斜率依次为 «-4,-2,0,2,4»。"],
        ["奇点偶段", "奇数个定点只有中间一点使左右平衡；偶数个定点在中间两定点之间处处平衡。", "3 个定点只在 «a_2» 最小；4 个定点在 «[a_2,a_3]» 上形成水平谷底。"]
      ],
      proofTitle: "为什么中位数（或中间区间）给出最小距离和？",
      proof: [
        ["把最外侧的一对定点 «a_1,a_k» 单独配对，«|x-a_1|+|x-a_k|» 何时最小？",
          "当 «x\\in[a_1,a_k]» 时恒等于 «a_k-a_1»",
          "只有取算术平均数 «(a_1+a_k)/2» 时才最小",
          "把 «x» 放在 «[a_1,a_k]» 内任何位置，两段之和恰好拼成整段 «a_k-a_1»。",
          "在数轴上画 «a_1» 到 «a_k» 的线段，比较 «x» 在线段内与线段外的总长度。",
          "线段内总长为 «(x-a_1)+(a_k-x)=a_k-a_1»，线段外严格更长。",
          "由三角不等式（或分段去绝对值），«|x-a_1|+|x-a_k|\\ge a_k-a_1»，等号成立当且仅当 «x\\in[a_1,a_k]»。"],
        ["由外向内逐层两两配对 «(a_1,a_k),(a_2,a_{k-1}),\\dots» 后，所有等号如何同时成立？",
          "让 «x» 落在最内层区间（或剩留的唯一中位数）",
          "让 «x» 等于全部定点的平均数",
          "算术平均数受极端大数拉偏，未必落在最内层配对区间内。",
          "每一层嵌套区间都包含更内层的区间。",
          "奇数个点最后剩一个 «a_{(k+1)/2}»；偶数个点最后剩区间 «[a_{k/2},a_{k/2+1}]»。",
          "因为嵌套区间逐层包含，只要 «x» 落在最内层区间（奇数为中位数，偶数为中间闭区间），每一对的距离和都同时取到下界，从而总和达到最小。"]
      ],
      counter: "误用算术平均数求最小值是经典错误：取三点 «a_1=-4,a_2=-3,a_3=7»，平均数为 «0»，对应总距离 «4+3+7=14»；而中位数 «x=-3» 给出总距离 «1+0+10=11»，严格更小。",
      transfer: ["数轴上 4 个仓库位于 «-2, 1, 5, 9»，要建一个中转站使到四仓库距离之和最小，中转站可建在哪里？",
        "区间 «[1, 5]» 内任意一点",
        "只能建在平均数 «3.25» 处",
        "偶数个定点对应平底谷，检验端点 «1» 与 «5» 的总距离。",
        "配对 «(-2,9)» 与 «(1,5)»，只要 «x\\in[1,5]»，两组同时取等，最小总距离恒为 «11+4=15»。"],
      research: "如果每个定点带有正整数权重，即极小化 «\\sum w_i|x-a_i|»，如何把权重转化为“重复定点”从而用加权中位数求出谷底？",
      relations: [
        ["前置基础", "j7a/absolute-value", "绝对值"],
        ["同类最值", "jx/general-horse-shortest-path", "将军饮马最短路径"],
        ["统计联系", "j8b/median-and-mode", "中位数与众数"]
      ]
    },
    "hand-in-hand": {
      route: "jx/hand-in-hand-rotation",
      title: "手拉手与半角旋转实验室",
      ask: "两个共顶点的相似等腰三角形相对旋转时，为什么连线长度与夹角始终锁死不变？",
      intuition: "把其中一个三角形绕公共顶点 «O» 整体旋转顶角 «\\alpha»，左边的「牵手三角形」恰好严丝合缝地落到右边，仿佛一对被刚性旋转锁定的孪生体。",
      explore: "拖动黄色顶点 «C» 旋转小三角形，观察 «|AC|»、«|BD|» 和交角 «\\angle AMB» 的读数；勾选「打破共顶点」并拖动红色点 «O'»，亲眼验证前提失效后的崩塌。",
      formal: "若 «\\triangle OAB» 与 «\\triangle OCD» 均为等腰三角形，共顶角顶点 «O»，且顶角 «\\angle AOB=\\angle COD=\\alpha»（同向排列），则 «\\triangle OAC\\cong\\triangle OBD»，从而 «AC=BD» 且直线 «AC» 与 «BD» 所成锐角（或钝角）恒由 «\\alpha» 决定。",
      terms: [
        ["共顶点", "两三角形的顶角顶点重合于同一点 «O»，使两边长能纳入同一组边角边条件。", "一旦打破共顶点，«O'C» 与 «OA» 不再有公共端点，无法直接凑出全等。"],
        ["旋转角叠加", "«\\angle AOC=\\angle AOB+\\angle BOC=\\angle COD+\\angle BOC=\\angle BOD»。", "即使两三角形发生重叠，改用减法同样得到夹角相等。"],
        ["八字形倒角", "利用全等得 «\\angle OAC=\\angle OBD»，在交叉三角形中消去对顶角，直接推出交角等于顶角 «\\alpha»。", "等边三角形手拉手交角恒为 «60^\\circ»，等腰直角恒为 «90^\\circ»。"]
      ],
      proofTitle: "两步锁定手拉手全等与定交角",
      proof: [
        ["为什么无论旋转到哪个角度，总有 «\\triangle OAC\\cong\\triangle OBD»？",
          "两组腰相等且夹角同加（或同减）公共角 «\\angle BOC»，满足 SAS",
          "因为 «AC» 与 «BD» 看起来总是对称平行",
          "旋转后 «AC» 与 «BD» 一般相交成角 «\\alpha»，并不平行。",
          "分别写出 «\\triangle OAC» 与 «\\triangle OBD» 中以 «O» 为顶点的两条边。",
          "由等腰得 «OA=OB, OC=OD»，再看夹角 «\\angle AOC» 与 «\\angle BOD»。",
          "由 «OA=OB, OC=OD» 及 «\\angle AOC=\\angle AOB\\pm\\angle BOC=\\angle COD\\pm\\angle BOC=\\angle BOD»，据 SAS 必有 «\\triangle OAC\\cong\\triangle OBD»。"],
        ["由全等得出 «\\angle OAC=\\angle OBD» 后，如何证明直线 «AC» 与 «BD» 的交角恒为 «\\alpha»？",
          "用八字形三角形内角和，把对顶角相消得 «\\angle AMB=\\angle AOB=\\alpha»",
          "必须分别讨论 «C» 在每一个象限的位置并用余弦定理计算",
          "利用三角形内角和与外角性质可一步无坐标倒角。",
          "关注 «AC» 与 «OB» 的交点，以及由它分出的两个对顶三角形。",
          "两个三角形有一对对顶角相等，又有一对对应角 «\\angle OAC=\\angle OBD» 相等。",
          "因此第三对角必相等，即 «\\angle AMB=\\angle AOB=\\alpha»（或补角 «180^\\circ-\\alpha»），与旋转角度和缩放比例无关。"]
      ],
      counter: "勾选「打破共顶点」将 «O'» 偏离 «O» 后，即使两三角形仍是全等或相似的等边三角形，«|AC|/|BD|» 也不再恒等于 «1»，交角随旋转不断漂移；同样，若两等腰三角形顶角不等，手拉手全等也会立刻失效。",
      transfer: ["将两个共顶点 «O» 的相似直角三角形（«OA/OB=OC/OD=k»，«\\angle AOB=\\angle COD=90^\\circ»）做手拉手连接，线段比 «AC/BD» 与交角各是多少？",
        "比值恒为 «k»，且 «AC\\perp BD»",
        "比值仍为 «1»，交角为 «45^\\circ»",
        "由 SAS 相似判定 «\\triangle OAC\\sim\\triangle OBD»。",
        "因 «OA/OB=OC/OD=k» 且夹角相等，得 «\\triangle OAC\\sim\\triangle OBD»，故 «AC/BD=k» 且交角恒等于 «90^\\circ»。"],
      research: "在等边手拉手模型中，证明交点 «M» 与顶点 «O» 的连线 «OM» 恰好平分 «\\angle AMD»（提示：利用全等三角形对应高相等与角平分线逆定理）。",
      relations: [
        ["判定基石", "j8a/sas", "边角边全等"],
        ["几何变换", "j9a/rotation", "图形的旋转"],
        ["轨迹延伸", "jx/fixed-chord-fixed-angle-circle", "定弦定角隐圆"]
      ]
    },
    "inverse-area": {
      route: "j9b/inverse-proportion-k-area",
      title: "反比例函数 k 面积不变性实验室",
      ask: "双曲线上的点一会高瘦一会矮胖，为什么向两坐标轴作垂线围出的矩形面积总不改变？",
      intuition: "反比例关系 «xy=k» 本身就是「底乘高等于定值」的代数翻译。横坐标拉长两倍时，纵坐标精确缩为一半，面积守恒是方程最直接的几何化身。",
      explore: "拖动黄色点 «P» 沿两支双曲线滑动，勾选「对比点 Q」同时观察高瘦与矮胖两个矩形的面积；再把滑块拖到 «k=0» 检验退化反例。",
      formal: "设反比例函数 «y=\\frac kx\\ (k\\ne 0)» 图像上任一点为 «P(x,y)»。过 «P» 分别向 «x» 轴、«y» 轴作垂线，垂足为 «M,N»，则矩形 «OMPN» 的面积恒为 «|x|\\cdot|y|=|k|»，直角三角形 «\\triangle OPM» 与 «\\triangle OPN» 的面积恒为 «\\frac12|k|»。",
      terms: [
        ["«k\\ne 0»", "反比例函数成立的必要前提，决定双曲线所在象限与开口宽窄。", "当 «k=0» 时函数退化为 «y=0\\ (x\\ne 0)»，矩形压扁成线段。"],
        ["«|xy|=|k|»", "坐标带正负号，而几何长度取绝对值，因此面积只取决于 «|k|»。", "«k=-4» 位于二、四象限，但垂线矩形面积仍为正数 «4»。"],
        ["直角三角形 «\\frac12|k|»", "连接原点 «O» 把矩形沿对角线平分成两个全等直角三角形。", "在综合题中常借助同底等高转化，将斜三角形面积还原为 «\\frac12|k|»。"]
      ],
      proofTitle: "从代数乘积定值到几何等积不变",
      proof: [
        ["点 «P(x,y)» 在第二象限时，«x<0, y>0»，矩形 «OMPN» 的边长分别是多少？",
          "边长为 «|x|=-x» 与 «|y|=y»，面积为 «(-x)y=-xy=|k|»",
          "面积直接等于 «xy=k»（是一个负数）",
          "面积必须非负，负号源于横坐标位于原点左侧。",
          "区分点的坐标与垂线段的长度。",
          "长度取绝对值：«OM=|x|»，«PM=|y|»。",
          "无论 «P» 在哪一象限，«S_{\\text{矩}}=OM\\cdot PM=|x|\\cdot|y|=|xy|=|k|»。"],
        ["若在双曲线上另取点 «Q»，怎样不经坐标计算直接比较 «\\triangle OPM» 与 «\\triangle OQN» 的面积？",
          "两者各等于各自矩形面积的一半，故均等于 «\\frac12|k|»",
          "需要测量两条斜边 «OP» 与 «OQ» 的长度",
          "直角三角形面积只看两直角边之积，与斜边无关。",
          "分别把两直角三角形补成各自的垂线矩形。",
          "两个矩形面积同为 «|k|»。",
          "故 «S_{\\triangle OPM}=\\frac12|k|=S_{\\triangle OQN}»，这说明双曲线上任意点生成的直角三角形处处等积。"]
      ],
      counter: "把滑块移至 «k=0» 时，方程变为 «y=0\\ (x\\ne 0)»，图像塌缩到挖去原点的横轴上，所有矩形面积退化为 «0»；此外，若已知矩形面积为 «6» 且未告知象限，不能草率断言 «k=6»，因为 «k=-6» 同样成立。",
      transfer: ["已知点 «P» 在双曲线 «y=k/x» 第二象限一支上，过 «P» 作 «x» 轴垂线垂足为 «M»，若 «S_{\\triangle OPM}=5»，则 «k» 的值是多少？",
        "«k=-10»",
        "«k=10»",
        "先由三角形面积得 «|k|=10»，再根据第二象限确定 «k» 的符号。",
        "由 «\\frac12|k|=5» 得 «|k|=10»；又图像在第二象限，«xy<0»，故 «k=-10»。"],
      research: "过双曲线 «y=k/x» 上两点 «A,B» 分别向 «x» 轴作垂线 «AC,BD»，证明阴影梯形 «ABDC» 的面积等于 «\\triangle OAB» 的面积。",
      relations: [
        ["代数起源", "j9b/inverse-proportion", "反比例函数概念"],
        ["面积转化", "p5a/parallel-area-shearing", "等积变形与剪切"],
        ["双曲线进阶", "hx1/conic-unified-eccentricity", "圆锥曲线统一定义"]
      ]
    },
    "prob-convergence": {
      route: "j9a/frequency-estimates-probability",
      title: "频率估计概率大数模拟台",
      ask: "连抛五次硬币全是正面，下一次出现反面的机会会变大吗？频率究竟怎样逼近概率？",
      intuition: "单次试验没有记忆，短期结果会剧烈起伏；但当独立重复试验累积到成百上千次，偶然的偏高与偏低彼此抵消，频率曲线自然收拢到理论概率线附近。",
      explore: "在小学转盘、双骰子和蒲丰投针三个场景间切换，先点几次「+1 次」体验小样本剧烈波动，再连续点击「+100 次」「+2000 次」观看频率曲线落入绿色收敛包络。",
      formal: "在相同条件下独立重复进行 «n» 次试验，事件 «A» 发生 «m» 次，称 «f_n(A)=\\frac mn» 为频率。大数定律表明，对任意误差 «\\varepsilon>0»，当 «n\\to\\infty» 时 «P\\big(|f_n(A)-P(A)|<\\varepsilon\\big)\\to 1»，因此可用大样本稳定频率估计未知概率。",
      terms: [
        ["频率 «m/n»", "一次具体试验统计出的比例，是随样本变化的随机变量。", "做 10 次转盘可能出现 0 次或 5 次命中，频率未必等于 «0.25»。"],
        ["概率 «P(A)»", "刻画事件发生可能性的固有常数，由对称性或物理结构决定。", "只要转盘不变，理论概率恒为 «1/4»，不会因前几次结果改变。"],
        ["收敛速度 «1/\\sqrt n»", "典型随机误差随样本量的平方根反比缩小。", "要把估计误差缩小为原来的十分之一，试验次数大约需增加到 100 倍。"]
      ],
      proofTitle: "为什么大样本频率能逼近概率（及蒲丰投针为何估出 π）？",
      proof: [
        ["为什么独立试验次数 «n» 增大时，频率 «m/n» 的波动会越来越小？",
          "频率的方差为 «\\frac{p(1-p)}{n}»，随 «n\\to\\infty» 趋于零",
          "因为前面偏多后，后面试验会自动补偿使总数拉平",
          "「自动补偿」是典型的赌徒谬误，独立试验并无记忆。",
          "计算 «n» 次独立伯努利试验成功次数 «m» 的方差 «np(1-p)»。",
          "除以 «n» 后，方差缩小 «n^2» 倍。",
          "因为 «\\mathrm{Var}(m/n)=\\frac{p(1-p)}{n}\\to 0»，由切比雪夫不等式，频率偏离 «p» 超过任意正阈值的概率都趋于零。"],
        ["在蒲丰投针（线距 «d=2L»）中，为什么相交概率恰为 «1/\\pi»，从而 «n/m» 逼近 «\\pi»？",
          "针中点到最近线距离 «y\\in[0,L]» 与倾角 «\\theta\\in[0,\\pi]» 满足 «y\\le\\frac L2\\sin\\theta»，面积比恰为 «1/\\pi»",
          "因为圆周率是所有随机试验共同的默认极限",
          "只有当几何测度比涉及 «\\sin\\theta» 积分时，«\\pi» 才会自然出现。",
          "写出针与平行线相交的几何条件：半针竖直投影 «\\frac L2\\sin\\theta\\ge y»。",
          "积分 «\\int_0^\\pi \\frac L2\\sin\\theta\\,d\\theta = L»，再除以样本矩形面积 «\\pi L»。",
          "相交区域面积与总样本空间面积之比为 «\\frac{L}{\\pi L}=\\frac{1}{\\pi}»，故大样本频率 «m/n\\approx 1/\\pi»，倒数 «n/m» 即给出 «\\pi» 的蒙特卡洛估计。"]
      ],
      counter: "在样本量 «n<30» 时点击重置并重复几次，常会看到 1/4 转盘的频率跑偏到 0.05 或 0.50 以上。把短期样本频率直接当成概率，或相信「连输十把下把必赢」，都是混淆频率与概率的反例。",
      transfer: ["某工厂抽检 5000 件零件发现 15 件次品，再用相同工艺生产下一件零件，最合理的次品率估计是多少？",
        "约 «0.003»（千分之三）",
        "因为已经出现 15 件次品，下一件一定是正品",
        "用大样本稳定频率估计未知概率，且单次试验彼此独立。",
        "大样本频率 «15/5000=0.003» 稳定逼近真实次品概率，但不能断言下一件必然合格。"],
      research: "把双骰子试验改为「三枚骰子点数之和」，猜想哪个和的概率最大，并用组合计数与模拟频率对照验证。",
      relations: [
        ["小学直觉", "p5a/possibility", "可能性的大小"],
        ["分布进阶", "hx3/binomial-to-normal-galton", "高尔顿板与二项逼近正态"],
        ["理论深化", "probability/law-of-large-numbers", "大数定律"]
      ]
    },
    "unit-circle-wave": {
      route: "h1/unit-circle-sine-wave",
      title: "单位圆与正余弦波形投影仪",
      ask: "把 «\\sin x» 变成 «\\sin(2x+\\frac\\pi3)»，先伸缩再平移时究竟该向左移 «\\frac\\pi3» 还是 «\\frac\\pi6»？",
      intuition: "正弦波其实就是匀速转动的圆周动点在竖直轴上的影子。横坐标 «x» 只是时间，真正决定影子高度的是括号里打包在一起的「总相位 «\\omega x+\\varphi»」。",
      explore: "拖动滑块调节 «A,\\omega,\\varphi» 并播放旋转，开启「先平移再伸缩 vs 先伸缩再平移」开关，对比绿实线与红虚线的横移箭头为何相差 «\\omega» 倍。",
      formal: "函数 «y=A\\sin(\\omega x+\\varphi)\\ (A>0,\\omega>0)» 的振幅为 «A»，最小正周期为 «T=\\frac{2\\pi}{\\omega}»。将其改写为 «y=A\\sin\\big(\\omega(x+\\frac{\\varphi}{\\omega})\\big)» 可知：若先伸缩横坐标为 «1/\\omega» 倍，则必须再平移 «-\\frac{\\varphi}{\\omega}»；若先平移 «-\\varphi»，则再伸缩为 «1/\\omega» 倍。",
      terms: [
        ["振幅 «A»", "圆周运动半径，决定波形上下拉伸的高度区间 «[-A, A]»。", "«A» 只改纵坐标，不影响周期与零点位置。"],
        ["角频率 «\\omega»", "单位时间转过的弧度，使周期压缩为 «2\\pi/\\omega»。", "«\\omega=2» 时转速加倍，波长减半。"],
        ["初相 «\\varphi» 与真平移 «-\\varphi/\\omega»", "平移始终针对自变量 «x» 本身而非 «\\omega x»。", "在 «\\sin(2x+\\pi/3)=\\sin(2(x+\\pi/6))» 中，若已压缩为 «\\sin(2x)»，只需左移 «\\pi/6»。"]
      ],
      proofTitle: "用代入规则一步看穿两种变换路径",
      proof: [
        ["对已有函数 «g(x)=\\sin(2x)» 向左平移 «h» 个单位，新解析式应如何代换？",
          "把所有 «x» 整体替换为 «(x+h)»，得到 «\\sin(2(x+h))=\\sin(2x+2h)»",
          "在括号末尾直接加 «h»，得到 «\\sin(2x+h)»",
          "平移是把原图像点 «(x_0,y_0)» 搬到 «(x_0-h,y_0)»，故新自变量满足 «x+h=x_0»。",
          "设新点为 «(x,y)»，它对应的旧点横坐标是 «x+h»。",
          "把 «x+h» 代入 «g» 的表达式 «\\sin(2\\cdot(\\text{输入}))»。",
          "令 «2h=\\varphi» 解得 «h=\\varphi/2»，因此先伸缩后必须左移 «\\varphi/\\omega»。"],
        ["反过来，若先对 «\\sin x» 向左平移 «\\varphi» 得 «\\sin(x+\\varphi)»，再将横坐标缩为 «1/\\omega» 倍，结果是什么？",
          "把 «x» 替换为 «\\omega x»，直接得到 «\\sin(\\omega x+\\varphi)»",
          "需要把 «\\varphi» 也乘以 «\\omega»",
          "横坐标伸缩只作用于自变量 «x»，常数 «\\varphi» 不变。",
          "原图像上的 «(x_0,y_0)» 缩成 «(x_0/\\omega,y_0)»。",
          "因此满足 «x_0=\\omega x»。",
          "代入 «y=\\sin(x_0+\\varphi)» 立刻得 «y=\\sin(\\omega x+\\varphi)»，这证明两条顺序路径完全等价，只差在平移量是否被 «\\omega» 缩放。"]
      ],
      counter: "点击「经典易错：ω=2, φ=π/3」并勾选对比，绿色真曲线的零点位于 «x=-\\pi/6»，而误按 «-\\pi/3» 平移得到的红虚线零点落在 «x=-\\pi/3»，两者相位错开整整 «\\pi/3» 弧度。",
      transfer: ["要从 «y=\\cos(3x)» 的图像平移得到 «y=\\cos(3x-\\frac{\\pi}{2})»，应当如何平移？",
        "向右平移 «\\frac{\\pi}{6}» 个单位",
        "向右平移 «\\frac{\\pi}{2}» 个单位",
        "先提取系数 «3» 改写括号：«3x-\\frac{\\pi}{2}=3(x-\\frac{\\pi}{6})»。",
        "提取 «3» 后，用 «x-\\frac{\\pi}{6}» 替换 «x» 即得目标函数，故向右平移 «\\frac{\\pi}{6}»。"],
      research: "在单位圆投影中同时画出 «\\cos(\\omega x+\\varphi)»（横坐标投影），解释为什么余弦波总比正弦波提前四分之一个周期。",
      relations: [
        ["前置定义", "h1/trigonometric-functions", "任意角的三角函数"],
        ["图像性质", "h1/trig-graph-transformations", "三角函数图像变换"],
        ["微积分联系", "hx2/derivative-at-point", "一点处的导数"]
      ]
    },
    "conic-eccentricity": {
      route: "hx1/conic-unified-eccentricity",
      title: "圆锥曲线统一定义与离心率变形机",
      ask: "圆、椭圆、抛物线、双曲线长得截然不同，为什么只用一个数 «e» 就能把它们连续贯通？",
      intuition: "焦点 «F» 像引力中心，准线 «l» 像基准墙。离心率 «e» 衡量「到焦点距离」与「到墙距离」的比值：比值小于 1 时曲线被拉回闭合；恰等于 1 时刚好挣脱成抛物线；大于 1 时撕裂为双支。",
      explore: "缓慢拖动离心率滑块 «e» 从 «0» 越过 «1» 到 «2.2»，同时拖动黄色点 «P» 沿曲线（含双曲线左右两支）滑动，观察 «|PF|/d(P,l)» 始终锁死等于 «e»。",
      formal: "平面内定焦点 «F» 与不过 «F» 的定直线（准线）«l» 给定，满足 «\\frac{|PF|}{d(P,l)}=e»（«e>0»）的动点 «P» 轨迹为圆锥曲线：«0<e<1» 为椭圆，«e=1» 为抛物线，«e>1» 为双曲线；当 «e\\to 0^+» 且焦准距按 «ep=L_0» 保持通径不变时，轨迹极限为半径 «L_0» 的圆。",
      terms: [
        ["离心率 «e»", "距离比 «|PF|/d(P,l)»，唯一决定圆锥曲线的几何形状（相似类）。", "两个椭圆只要 «e» 相同，就一定彼此相似。"],
        ["极坐标统一式", "以焦点为极点，方程统一写作 «r(\\theta)=\\frac{L_0}{1-e\\cos\\theta}»。", "无需分四套直角坐标方程，一条公式覆盖全部圆锥曲线。"],
        ["临界值 «e=1»", "分母 «1-e\\cos\\theta» 首次在 «\\theta=0» 处归零，导致曲线右端逃逸至无穷远。", "«e>1» 时分母在两渐近线方向 «\\cos\\theta=1/e» 处变号，自然生出第二支。"]
      ],
      proofTitle: "从极坐标方程看清四种曲线如何连续变形",
      proof: [
        ["设焦点在原点，准线为 «x=-p»，如何由 «|PF|=e\\cdot d(P,l)» 导出极坐标方程？",
          "由 «r=e(p+r\\cos\\theta)» 解出 «r=\\frac{ep}{1-e\\cos\\theta}»",
          "直接把 «x=r\\cos\\theta» 令为 «e»",
          "到准线 «x=-p» 的有向水平距离是 «x-(-p)=p+r\\cos\\theta»。",
          "在极坐标中，«|PF|=r»，点 «P» 的横坐标为 «r\\cos\\theta»。",
          "将 «r=e(p+r\\cos\\theta)» 移项合并含 «r» 的项。",
          "整理得 «r(1-e\\cos\\theta)=ep»，即 «r(\\theta)=\\frac{ep}{1-e\\cos\\theta}»。"],
        ["为何当 «e>1» 时，同一方程能自动画出位于准线左侧的双曲线另一支？",
          "当 «1-e\\cos\\theta<0» 时极径 «r<0»，反向延伸恰好落到准线左侧且仍满足 «|PF|/d=e»",
          "极坐标方程只能画出右支，左支需要另外规定方程",
          "极坐标允许负极径表示反方向，代入检验即可发现比值不变。",
          "设 «r<0»，则 «|PF|=-r» 且 «x=r\\cos\\theta<-p»。",
          "此时 «d(P,l)=-(x+p)=-\\frac{p}{1-e\\cos\\theta}»。",
          "两式相除得 «\\frac{|PF|}{d(P,l)}=\\frac{-ep/(1-e\\cos\\theta)}{-p/(1-e\\cos\\theta)}=e»，证明一支与两支全由同一方程给出。"]
      ],
      counter: "如果把焦点 «F» 放在准线 «l» 上（违反「不过焦点」条件），则 «p=0»，方程退化为 «r(1-e\\cos\\theta)=0»：当 «e<1» 时仅剩单点 «F»，当 «e=1» 时退化为射线，当 «e>1» 时退化为两条相交直线，不再是非退化圆锥曲线。",
      transfer: ["已知某圆锥曲线上一点到焦点距离为 «6»，到对应准线距离为 «4»，该曲线属于哪一类？",
        "双曲线（«e=1.5»）",
        "椭圆（«e=2/3»）",
        "严格区分分子与分母：离心率是「到焦点距离」除以「到准线距离」。",
        "由 «e=|PF|/d(P,l)=6/4=1.5>1»，直接判定为双曲线。"],
      research: "把开普勒行星轨道能量与离心率联系起来：为何束缚轨道对应 «e<1»，逃逸速度对应 «e=1»，星际掠过对应 «e>1»？",
      relations: [
        ["前序特例", "hx1/ellipse", "椭圆及其标准方程"],
        ["抛物线焦点", "hx1/parabola", "抛物线及其标准方程"],
        ["反比例桥梁", "j9b/inverse-proportion-k-area", "反比例函数 k 面积不变性"]
      ]
    },
    "solid-cross-section": {
      route: "h2/polyhedron-cross-section",
      title: "立体几何动态截面画板",
      ask: "一刀切过正方体，截面最多能切出几边形？为什么永远切不出七边形或直角三角形？",
      intuition: "截面是平面与多面体表面的交线闭环。平面每切过正方体的一个面，最多贡献一条直交线；正方体只有 6 个面，因此截面边数天然封顶在 6。",
      explore: "依次点击「正三角形」「等腰梯形」「五边形」「正六边形」预设，在画板空白处拖动三维旋转正方体，或沿棱拖动黄色控制点 «P,Q,R» 观察截交多边形实时重构。",
      formal: "空间不共线三点 «P,Q,R» 唯一确定平面 «\\alpha»。若 «\\alpha» 与凸多面体表面相交，每对相对平行面被 «\\alpha» 所截的交线互相平行；对正方体（6 个面），截面必为边数 «n\\in\\{3,4,5,6\\}» 的凸多边形。",
      terms: [
        ["三点定面公理", "不共线的三个点确定唯一平面，法向量为 «\\vec n=(Q-P)\\times(R-P)»。", "三点共线时法向量为零，平面退化为绕该直线转动的平面束。"],
        ["面面平行性质", "平行平面同时被第三平面所截，所得两条交线必平行。", "这是手绘截面时「作平行线找交点」的根本依据。"],
        ["边数上界", "截面的每一条边对应多面体的一个面，故边数不超过多面体的面数。", "正方体只有 6 个面，因此最多只能截出六边形。"]
      ],
      proofTitle: "为什么正方体截面不能是直角三角形，也切不出七边形？",
      proof: [
        ["为什么截面不可能是七边形？",
          "平面与正方体每个面最多交出一条线段，而正方体仅有 6 个面",
          "因为七边形内角和不是 360 度的倍数",
          "多边形内角和与能否作为截面无关，关键在面数上限。",
          "数一数截面每一条边分别落在正方体的哪一个面上。",
          "同一平面不能与正方体同一个面交出两条不同线段。",
          "因此截面边数 «\\le» 正方体面数 «6»，七边形在拓扑上绝无可能。"],
        ["若截面是三角形（切下正方体一角，交三条共顶点棱于距顶点 «a,b,c>0» 处），为什么必为锐角三角形？",
          "三边平方为 «a^2+b^2, b^2+c^2, c^2+a^2»，任意两边平方和严格大于第三边平方",
          "因为正方体的六个面全都是正方形",
          "用勾股定理写出三边平方，再用余弦定理判断每个内角的余弦符号。",
          "三边长分别为 «\\sqrt{a^2+b^2},\\sqrt{b^2+c^2},\\sqrt{c^2+a^2}»。",
          "计算 «(a^2+b^2)+(b^2+c^2)-(c^2+a^2)=2b^2>0»。",
          "三个内角的余弦全严格为正，因此正方体的三角形截面必为锐角三角形，绝不可能是直角或钝角三角形！"]
      ],
      counter: "点击「共线反例」将 «P,Q,R» 放到同一条棱 «A_1B_1» 上，此时 «(Q-P)\\times(R-P)=\\vec 0»，三点共线无法唯一确定截面。此外，误以为「只要经过三条棱就只能截出三角形」也是常见错觉——「正六边形」预设仅靠 3 个棱中点就切穿了全部 6 个面。",
      transfer: ["一个平面截正方体得到六边形，这六条边之间必定满足什么位置关系？",
        "三组对边分别互相平行",
        "六条边必定全部相等",
        "六边形必同时切穿正方体的三对相对平行面。",
        "由面面平行性质定理，每对相对面上的两条交线平行，故六边形的三组对边必分别平行（但边长未必全等）。"],
      research: "如果截面是正六边形（经过 6 条棱中点），计算它的面积与正方体单个表面面积之比，再探求正方体截面面积的最大值出现在哪里。",
      relations: [
        ["空间公理", "h2/planes-and-axioms", "平面的基本事实"],
        ["核心定理", "h2/parallel-planes", "面面平行的性质"],
        ["向量计算", "hx1/space-vector-normal", "空间平面法向量"]
      ]
    },
    "derivative-extrema": {
      route: "hx2/stationary-point-non-extremum",
      title: "导数极值反例与切线放缩实验室",
      ask: "«f'(x_0)=0» 一定意味着取极值吗？没有导数的尖点能不能取极值？",
      intuition: "极值意味着「翻过山顶或走过谷底」，关键是坡度（导数）从正变负或从负变正；如果只是半山腰短暂水平歇脚，走过去后继续上坡，那就不是极值。",
      explore: "在模式一依次对比 «x^3»、«x^2» 与 «|x|»，拖动黄色点观察底部导数符号带是否变号；切换到模式二，滑动切点 «a» 与测试点 «x_0» 检验凸函数切线放缩的非负间隙。",
      formal: "费马引理指出：若 «f» 在内点 «x_0» 可导且取极值，则必有 «f'(x_0)=0»（必要不充分）。判别极值的充分条件是导数在 «x_0» 两侧异号。此外，若二阶导数 «f''(x)\\ge 0»（下凸），则曲线恒在任意切线上方：«f(x)\\ge f(a)+f'(a)(x-a)»。",
      terms: [
        ["驻点 «f'(x_0)=0»", "切线水平的点，但水平切线可能是极值点，也可能是拐点。", "«f(x)=x^3» 在 «x=0» 处切线水平，却严格单调递增。"],
        ["不可导极值点", "函数在尖点处无导数，仍可能左减右增形成严格极值。", "«f(x)=|x|» 在 «x=0» 处左导数为 «-1»、右导数为 «+1»，是严格极小值。"],
        ["切线放缩", "利用严格凸性把超越函数统一界定为一次线性函数。", "«e^x\\ge x+1»（«a=0»）与 «\\ln x\\le x-1»（«a=1»）是压轴证明的常用利器。"]
      ],
      proofTitle: "辨析必要条件与切线不等式的构造证明",
      proof: [
        ["为什么对 «f(x)=x^3» 而言，«f'(0)=0» 却不能推出 «x=0» 是极值点？",
          "对一切 «x\\ne 0» 都有 «f'(x)=3x^2>0»，导数在零点两侧未变号",
          "因为 «x^3» 在零点处不连续",
          "多项式处处无穷次可导且连续，问题在于导数符号未发生反转。",
          "比较 «x<0» 与 «x>0» 时 «f(x)» 与 «f(0)=0» 的大小。",
          "左侧 «x^3<0»，右侧 «x^3>0»，函数一路单调上升。",
          "极值要求某邻域内 «f(x)» 恒不大于或恒不小于 «f(0)»，而 «x^3» 在任意小邻域内既有负值又有正值，故非极值。"],
        ["怎样用导数严格证明经典切线放缩 «e^x\\ge x+1» 对全体实数成立？",
          "构造 «g(x)=e^x-x-1»，求导 «g'(x)=e^x-1»，在 «x=0» 由负变正得最小值 «g(0)=0»",
          "在几个整数点代入验证即可",
          "有限个点成立不能保证全体实数成立，必须用单调性锁定全局最小值。",
          "考察差函数 «g(x)=e^x-(x+1)» 的导数符号。",
          "当 «x<0» 时 «g'(x)<0»，当 «x>0» 时 «g'(x)>0»。",
          "因此 «g(x)» 在 «(-\\infty,0]» 递减、在 «[0,+\\infty)» 递增，全局最小值为 «g(0)=0»，即 «e^x\\ge x+1» 恒成立且仅在 «x=0» 取等。"]
      ],
      counter: "两个经典双向反例必须牢记：（1）«f(x)=x^3» 在 «x=0» 满足 «f'(0)=0» 却无极值（否定充分性）；（2）«f(x)=|x|» 在 «x=0» 取严格极小值却不可导（说明寻找极值时除驻点外还须排查不可导点）。",
      transfer: ["已知可导函数 «f(x)» 的导函数为 «f'(x)=(x-1)^2(x-3)»，则 «f(x)» 有几个极值点？",
        "只有 1 个极值点（«x=3»）",
        "有 2 个极值点（«x=1» 与 «x=3»）",
        "检查导函数在每个零点两侧是否变号：偶次因式 «(x-1)^2» 不变号。",
        "在 «x=1» 两侧 «f'(x)» 均小于 0（不变号，非极值）；仅在 «x=3» 处由负变正，故只有 «x=3» 是极小值点。"],
      research: "把 «e^x\\ge x+1» 中的 «x» 替换为 «x-1» 再取对数，能否一步反推出 «\\ln x\\le x-1»？思考这对切线放缩为何互为反函数镜像。",
      relations: [
        ["导数基础", "hx2/derivative-at-point", "一点处的导数"],
        ["函数极限", "analysis1/analysis1-3-1", "函数极限"],
        ["递推联系", "hx2/recurrence-cobweb-fixed-point", "数列递推蛛网图与不动点"]
      ]
    },
    "sequence-cobweb": {
      route: "hx2/recurrence-cobweb-fixed-point",
      title: "数列递推蛛网图与不动点台",
      ask: "把一个数反复代入 «a_{n+1}=f(a_n)»，数列究竟会稳定、振荡还是飞向无穷？",
      intuition: "在图上，每次递推只需做两笔：竖直撞到曲线 «y=f(x)» 算出新值，再水平折返到对角线 «y=x» 把输出变成下一次输入。像蜘蛛织网一样，曲线在交点处越平缓，网就越紧地把数列吸向中心。",
      explore: "切换四种经典递推预设，拖动底轴黄色点改变首项 «a_1»，对比 «|f'(x^*)|<1» 的单调/螺旋收敛与 «|f'(x^*)|>1» 的排斥发散，感受牛顿开方 «f'(x^*)=0» 的极速收敛。",
      formal: "对递推数列 «a_{n+1}=f(a_n)»，满足 «f(x^*)=x^*» 的点称为不动点。若 «f» 在 «x^*» 附近可导：当 «|f'(x^*)|<1» 时 «x^*» 为局部吸引不动点（初值充分接近时 «a_n\\to x^*»）；当 «|f'(x^*)|>1» 时为排斥不动点（非平凡初值均远离 «x^*»）。",
      terms: [
        ["不动点 «f(x^*)=x^*»", "曲线 «y=f(x)» 与对角线 «y=x» 的交点；若数列有极限且 «f» 连续，极限必是不动点。", "仅解出不动点不能保证收敛，必须检验稳定性！"],
        ["压缩系数 «|f'(x^*)|»", "衡量每迭代一步误差被缩放的近似倍率：«|a_{n+1}-x^*|\\approx |f'(x^*)|\\cdot|a_n-x^*|»。", "«f'(x^*)» 为正时单调趋近，为负时左右振荡。"],
        ["牛顿二阶收敛", "当 «f'(x^*)=0» 时，误差每步变为平方量级缩小，有效数字每步翻倍。", "开方迭代 «a_{n+1}=\\frac12(a_n+2/a_n)» 4 步就能逼近 «\\sqrt 2»。"]
      ],
      proofTitle: "用线性化与中值定理判定不动点吸斥",
      proof: [
        ["对线性递推 «a_{n+1}=ka_n+b\\ (k\\ne 1)»，构造不动点 «x^*=\\frac{b}{1-k}» 后，误差 «a_n-x^*» 满足什么规律？",
          "构成公比为 «k» 的等比数列：«a_n-x^*=k^{n-1}(a_1-x^*)»",
          "构成公差为 «b» 的等差数列",
          "将 «a_{n+1}=ka_n+b» 与 «x^*=kx^*+b» 两式相减即可消去常数 «b»。",
          "相减得 «a_{n+1}-x^*=k(a_n-x^*)»。",
          "每迭代一步，与不动点的有向距离乘以 «k»。",
          "故 «a_n-x^*=k^{n-1}(a_1-x^*)»：当 «|k|<1» 时趋于 0（收敛），当 «|k|>1» 且 «a_1\\ne x^*» 时发散！"],
        ["对一般光滑函数 «f»，为什么在不动点附近只需看导数 «|f'(x^*)|»？",
          "由拉格朗日中值定理，«|a_{n+1}-x^*|=|f(a_n)-f(x^*)|=|f'(\\xi_n)|\\cdot|a_n-x^*|»",
          "因为任意曲线都可以直接换成过原点的直线",
          "中值定理把非线性递推误差精确地联系到中间点处的导数。",
          "在 «x^*» 的小邻域内，连续导数 «|f'(\\xi)|» 接近 «|f'(x^*)|»。",
          "若 «|f'(x^*)|<q<1»，则误差每步至少缩为原来的 «q» 倍。",
          "于是 «|a_n-x^*|\\le q^{n-1}|a_1-x^*|\\to 0»，这就是压缩映射原理的直观核心。"]
      ],
      counter: "切换到「发散反例 «a_{n+1}=1.3a_n-1»」：许多同学见递推式就令 «L=1.3L-1» 算出 «L=10/3»，便错误宣称数列极限是 «10/3»！实则 «|f'(x^*)|=1.3>1»，只要 «a_1\\ne 10/3»，数列根本没有极限。先证明极限存在，才能用不动点求极限。",
      transfer: ["已知递推数列 «a_{n+1}=-\\frac12 a_n+6»，首项 «a_1=2»，该数列的极限与收敛形态是什么？",
        "振荡收敛于 «4»",
        "单调递增发散",
        "解不动点 «x^*=-\\frac12 x^*+6» 得 «x^*=4»，再看公比 «k=-\\frac12» 的符号与绝对值。",
        "因为 «|k|=\\frac12<1» 且 «k<0»，误差每步反号并减半，故数列振荡收敛于 «4»。"],
      research: "考察逻辑斯蒂映射 «a_{n+1}=r\\,a_n(1-a_n)» 在 «r=2.5, 3.2, 3.8» 时的蛛网图，探索当不动点失去稳定后为何会出现周期倍增甚至混沌。",
      relations: [
        ["数列基础", "hx2/geometric-sequence", "等比数列"],
        ["极限严谨化", "analysis1/analysis1-2-12", "数列极限"],
        ["导数工具", "hx2/stationary-point-non-extremum", "导数极值与切线"]
      ]
    },
    "galton-normal": {
      route: "hx3/binomial-to-normal-galton",
      title: "高尔顿板与二项逼近正态模拟台",
      ask: "每颗小球在每层钉子处只是盲目地左跳或右跳，为什么几百颗球落下后总会自动堆出一座光滑钟形山？",
      intuition: "落到最左或最右边缘只有唯一一条极端路径，而落到中间槽位却有成千上万条「左右穿插」的组合路径。随机性叠加组合数，让最寻常的结果压倒性地涌现在中央。",
      explore: "先以 «n=12, p=0.5» 投放 «+10»「+200»「+1000» 颗小球，看蓝柱怎样贴合绿点（二项分布）和红线（正态钟形）；再把 «p» 调偏至 «0.25» 并缩小 «n»，观察偏态下正态近似的误差。",
      formal: "小球经 «n» 层独立碰撞，每层向右概率为 «p»，最终落入第 «k» 槽（«k=0,1,\\dots,n»）服从二项分布 «X\\sim B(n,p)»，«P(X=k)=C_n^k p^k(1-p)^{n-k}»，均值 «\\mu=np»，方差 «\\sigma^2=np(1-p)»。当 «n» 较大且 «np,n(1-p)» 均不小时，可由正态分布 «\\mathcal N(np,np(1-p))» 良好近似。",
      terms: [
        ["二项分布 «B(n,p)»", "«n» 次独立伯努利试验成功次数的离散概率分布。", "对应高尔顿板第 «k» 槽的精确理论高度（绿色标点）。"],
        ["正态近似 «\\mathcal N(np,np(1-p))»", "连续钟形曲线，其位置由 «\\mu=np» 决定，胖瘦由标准差 «\\sigma=\\sqrt{np(1-p)}» 决定。", "棣莫弗-拉普拉斯定理保证了标准化二项变量趋于标准正态。"],
        ["偏态边界", "当 «p» 靠近 «0» 或 «1» 且 «n» 较小时，分布一侧被墙截断而偏斜。", "经验准则通常要求 «np\\ge 5» 且 «n(1-p)\\ge 5»，正态近似才足够准确。"]
      ],
      proofTitle: "从路径组合数到钟形正态曲线",
      proof: [
        ["小球经过 «n» 层钉子落入第 «k» 槽，为什么路径条数恰为组合数 «C_n^k»？",
          "落入第 «k» 槽等价于在 «n» 层中任选 «k» 层向右、其余 «n-k» 层向左",
          "因为每层钉子数量相加恰好等于 «C_n^k»",
          "把每次向右记为 R、向左记为 L，统计所有含 «k» 个 R 的长度为 «n» 的序列。",
          "每条合法下落路径都唯一对应一个由 «n» 个 L/R 构成的序列。",
          "向右总次数就是落槽编号 «k»。",
          "从 «n» 次选择中挑出 «k» 次向右的方案数是 «C_n^k»，每条路径概率为 «p^k(1-p)^{n-k}»，故 «P(X=k)=C_n^k p^k(1-p)^{n-k}»。"],
        ["当层数 «n» 增大到 4 倍时，分布中心 «\\mu» 与离散宽度 «\\sigma» 各自怎样变化？",
          "中心 «\\mu=np» 变为 4 倍，标准差 «\\sigma=\\sqrt{np(1-p)}» 仅变为 2 倍",
          "中心和标准差都一起变为 4 倍",
          "方差按 «n» 线性增长，开方后标准差只按 «\\sqrt n» 增长。",
          "比较 «\\mu=np» 与 «\\sigma=\\sqrt{np(1-p)}» 对 «n» 的幂次。",
          "相对宽度 «\\sigma/n \\propto 1/\\sqrt n» 会越来越窄。",
          "正因 «\\sigma\\propto\\sqrt n»，在标准化坐标 «Z=(X-np)/\\sqrt{np(1-p)}» 下，离散柱状图越来越密并趋近标准正态密度 «\\frac{1}{\\sqrt{2\\pi}}e^{-z^2/2}»。"]
      ],
      counter: "把层数调到 «n=6» 且偏转概率调到 «p=0.20»（此时 «np=1.2<5»）：正态红线在 «k<0» 处甚至伸出左墙给出负槽概率，而真实二项分布明显右偏。这说明正态近似并非无条件成立，小样本极端概率下应保留精确二项分布或泊松近似。",
      transfer: ["已知高尔顿板有 «n=16» 层且左右等概率 «p=0.5»，落槽编号 «X» 的均值与标准差分别是多少？",
        "均值 «8»，标准差 «2»",
        "均值 «8»，标准差 «4»",
        "别忘了对「方差 «np(1-p)»」开平方才能得到标准差。",
        "均值 «\\mu=16\\times 0.5=8»，方差 «\\sigma^2=16\\times 0.5\\times 0.5=4»，故标准差 «\\sigma=\\sqrt 4=2»。"],
      research: "如果钉板每层的偏转不再彼此独立（例如小球偏向惯性方向），落槽分布还会是二项分布和钟形曲线吗？讨论中心极限定理对「独立性」的依赖。",
      relations: [
        ["前序基础", "j9a/frequency-estimates-probability", "频率估计概率大数模拟台"],
        ["计数基石", "hx3/binomial-theorem", "二项式定理"],
        ["分布进阶", "hx3/normal-distribution", "正态分布"]
      ]
    }
  };

  // =========================================================================
  // Registration Contract
  // =========================================================================
  const labFactories = {
    "abs-distance": createAbsDistanceLab,
    "hand-in-hand": createHandInHandLab,
    "inverse-area": createInverseAreaLab,
    "prob-convergence": createProbConvergenceLab,
    "unit-circle-wave": createUnitCircleWaveLab,
    "conic-eccentricity": createConicEccentricityLab,
    "solid-cross-section": createSolidCrossSectionLab,
    "derivative-extrema": createDerivativeExtremaLab,
    "sequence-cobweb": createSequenceCobwebLab,
    "galton-normal": createGaltonNormalLab
  };

  const catalogEntries = [
    {
      key: "abs-distance",
      route: "j7a/absolute-value-distance-min",
      stage: "junior",
      gradeLabel: "初中 · 七年级上册",
      title: "绝对值距离与折线谷底实验室",
      summary: "同步联动数轴与分段折线，切换奇偶个定点对比唯一中位数谷底与水平平底谷区间。"
    },
    {
      key: "hand-in-hand",
      route: "jx/hand-in-hand-rotation",
      stage: "junior",
      gradeLabel: "初中 · 中考模型",
      title: "手拉手与半角旋转实验室",
      summary: "全周旋转共顶点等腰三角形观测全等与定交角，支持打破共顶点一键触发反例。"
    },
    {
      key: "inverse-area",
      route: "j9b/inverse-proportion-k-area",
      stage: "junior",
      gradeLabel: "初中 · 九年级下册",
      title: "反比例函数 k 面积不变性实验室",
      summary: "沿双曲线滑动动点实时验证垂线矩形 |k| 与直角三角形 |k|/2 面积守恒及 k=0 退化。"
    },
    {
      key: "prob-convergence",
      route: "j9a/frequency-estimates-probability",
      stage: "junior",
      gradeLabel: "初中 · 九年级上册（含小学转盘）",
      title: "频率估计概率大数模拟台",
      summary: "转盘、双骰子与蒲丰投针三场景联动实时频率收敛曲线，破除小样本赌徒谬误。"
    },
    {
      key: "unit-circle-wave",
      route: "h1/unit-circle-sine-wave",
      stage: "senior",
      gradeLabel: "高中 · 必修第一册",
      title: "单位圆与正余弦波形投影仪",
      summary: "单位圆竖直投影联动波形，双线同屏揭秘先平移再伸缩与先伸缩再平移的相位差陷阱。"
    },
    {
      key: "conic-eccentricity",
      route: "hx1/conic-unified-eccentricity",
      stage: "senior",
      gradeLabel: "高中 · 选择性必修第一册",
      title: "圆锥曲线统一定义与离心率变形机",
      summary: "单滑块连续驱动离心率 e 贯通圆、椭圆、抛物线与双曲线，实时测量焦准距恒定比值。"
    },
    {
      key: "solid-cross-section",
      route: "h2/polyhedron-cross-section",
      stage: "senior",
      gradeLabel: "高中 · 必修第二册",
      title: "立体几何动态截面画板",
      summary: "可旋转 3D 正方体线框与三棱动点实时求交，动态生成正三角形、梯形、五边形与正六边形截面。"
    },
    {
      key: "derivative-extrema",
      route: "hx2/stationary-point-non-extremum",
      stage: "senior",
      gradeLabel: "高中 · 选择性必修第二册",
      title: "导数极值反例与切线放缩实验室",
      summary: "对比驻点非极值与不可导极值反例，并交互验证 e^x >= x+1 与 ln x <= x-1 凸性切线放缩。"
    },
    {
      key: "sequence-cobweb",
      route: "hx2/recurrence-cobweb-fixed-point",
      stage: "senior",
      gradeLabel: "高中 · 选择性必修第二册",
      title: "数列递推蛛网图与不动点台",
      summary: "蛛网折返与序列轨迹双联图直观展示吸引收敛、螺旋振荡、排斥发散与牛顿二阶开方。"
    },
    {
      key: "galton-normal",
      route: "hx3/binomial-to-normal-galton",
      stage: "senior",
      gradeLabel: "高中 · 选择性必修第三册",
      title: "高尔顿板与二项逼近正态模拟台",
      summary: "动画模拟小球逐层偏转落槽，直方图叠加精确二项标点与正态钟形曲线验证中心极限定理。"
    }
  ];

  // 1. Register custom lab factories
  window.AtlasCustomLabs = window.AtlasCustomLabs || {};
  for (const [key, factory] of Object.entries(labFactories)) {
    window.AtlasCustomLabs[key] = factory;
  }

  // 2. Merge study entries into AtlasStudyData.data and AtlasStudyData.byRoute
  const defaultTeX = text => (text ? text.replace(/«([^»]+)»/g, (_, formula) => "\\(" + formula + "\\)") : text);
  const defaultTopic = (route, hash = "") => {
    if (window.AtlasBooks && typeof window.AtlasBooks.topic === "function") {
      const [book, id] = route.split("/");
      return window.AtlasBooks.topic(book, { id }) + hash;
    }
    return route + hash;
  };
  window.AtlasStudyData = window.AtlasStudyData || {
    data: {},
    byRoute: {},
    TeX: defaultTeX,
    topic: defaultTopic
  };
  window.AtlasStudyData.data = window.AtlasStudyData.data || {};
  window.AtlasStudyData.byRoute = window.AtlasStudyData.byRoute || {};
  for (const [key, entry] of Object.entries(studyEntries)) {
    window.AtlasStudyData.data[key] = entry;
    window.AtlasStudyData.byRoute[entry.route] = { key, ...entry };
  }

  // 3. Append metadata to AtlasK12LabCatalog
  const existingCatalog = Array.isArray(window.AtlasK12LabCatalog) ? window.AtlasK12LabCatalog : [];
  const existingKeys = new Set(existingCatalog.map(item => item && item.key));
  window.AtlasK12LabCatalog = existingCatalog.concat(
    catalogEntries.filter(item => !existingKeys.has(item.key))
  );
})();

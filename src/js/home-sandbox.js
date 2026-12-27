(() => {
  "use strict";

  const SANS_FONT = '"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif';
  const COLORS = {
    card: "#FAFDF9",
    ink: "#101E3A",
    muted: "#4A5A78",
    blue: "#1A429A",
    yellow: "#F6C324",
    yellowStroke: "#B88B06",
    ok: "#15805B",
    okFill: "rgba(21, 128, 91, 0.14)",
    warn: "#C83E37",
    warnFill: "rgba(200, 62, 55, 0.12)",
    grid: "rgba(26, 66, 154, 0.055)"
  };

  const STAGE_META = {
    primary: {
      title: "等值分数面积对比",
      linkHref: "courses.html?level=primary",
      linkText: "小学课程 →"
    },
    junior: {
      title: "勾股定理：拖动顶角观察面积",
      linkHref: "courses.html?level=junior",
      linkText: "初中课程 →"
    },
    senior: {
      title: "圆锥曲线：转动截平面演化",
      linkHref: "courses.html?level=senior",
      linkText: "高中课程 →"
    },
    university: {
      title: "卡拉比–丘五次流形（z₁⁵ + z₂⁵ = 1）",
      linkHref: "labs.html",
      linkText: "互动实验室 →"
    }
  };

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function setupWorkbench() {
    const root = document.getElementById("hero-workbench");
    if (!root) return;

    const canvas = root.querySelector("#sandbox-canvas");
    const ctx = canvas.getContext("2d");
    const titleEl = root.querySelector("#sandbox-title");
    const eqEl = root.querySelector("#sandbox-eq");
    const controlsEl = root.querySelector("#sandbox-controls");
    const noteEl = root.querySelector("#sandbox-note");
    const exploreLink = root.querySelector("#sandbox-stage-link");
    const tabBtns = Array.from(root.querySelectorAll("[data-hero-stage]"));

    const state = {
      stage: "junior",
      interacted: false,
      num: 3,
      den: 4,
      mult: 2,
      angleDeg: 72,
      cutDeg: 28,
      yaw: -0.58,
      pitch: 0.36,
      phase: 45
    };

    let dragging = false;
    let dragStart = null;
    let cyMeshCache = null;

    function markInteracted() {
      if (state.interacted) return;
      state.interacted = true;
      updateNoteStage();
    }

    function updateNoteStage() {
      noteEl.textContent = state.interacted ? {
        primary: "同时放大分子和分母，涂色面积会变吗？",
        junior: "改变顶角，比较两边平方和与对边的平方。",
        senior: "转动截平面，观察截线何时改变形状。",
        university: "旋转投影，观察曲面的重叠位置。"
      }[state.stage] : "拖动滑块或直接拖动画布图形";
    }

    function buildControls() {
      if (state.stage === "primary") {
        controlsEl.dataset.layout = "triple";
        controlsEl.innerHTML = `
          <label class="sb-control">
            <span>分子 <b><output id="sb-num-out">${state.num}</output></b></span>
            <input id="sb-num" type="range" min="1" max="${state.den}" step="1" value="${state.num}">
          </label>
          <label class="sb-control">
            <span>分母 <b><output id="sb-den-out">${state.den}</output></b></span>
            <input id="sb-den" type="range" min="2" max="8" step="1" value="${state.den}">
          </label>
          <label class="sb-control">
            <span>细分 <b><output id="sb-mult-out">${state.mult}</output>×</b></span>
            <input id="sb-mult" type="range" min="1" max="4" step="1" value="${state.mult}">
          </label>
        `;
        const numIn = controlsEl.querySelector("#sb-num");
        const denIn = controlsEl.querySelector("#sb-den");
        const multIn = controlsEl.querySelector("#sb-mult");
        const update = () => {
          state.den = Number(denIn.value);
          if (state.num > state.den) state.num = state.den;
          numIn.max = String(state.den);
          state.num = Math.min(state.den, Number(numIn.value));
          numIn.value = String(state.num);
          state.mult = Number(multIn.value);
          controlsEl.querySelector("#sb-num-out").textContent = String(state.num);
          controlsEl.querySelector("#sb-den-out").textContent = String(state.den);
          controlsEl.querySelector("#sb-mult-out").textContent = String(state.mult);
          markInteracted();
          draw();
        };
        numIn.addEventListener("input", update);
        denIn.addEventListener("input", update);
        multIn.addEventListener("input", update);
      } else if (state.stage === "junior") {
        controlsEl.dataset.layout = "split";
        controlsEl.innerHTML = `
          <label class="sb-control">
            <span>顶角 ∠C = <b><output id="sb-angle-out">${state.angleDeg}°</output></b></span>
            <input id="sb-angle" type="range" min="45" max="135" step="1" value="${state.angleDeg}">
          </label>
          <div class="sb-quick">
            <button type="button" data-preset-angle="60">60°</button>
            <button type="button" data-preset-angle="90">90°</button>
            <button type="button" data-preset-angle="120">120°</button>
          </div>
        `;
        const angleIn = controlsEl.querySelector("#sb-angle");
        const applyAngle = val => {
          let v = Math.round(val);
          if (Math.abs(v - 90) <= 2) v = 90;
          state.angleDeg = Math.max(45, Math.min(135, v));
          angleIn.value = String(state.angleDeg);
          controlsEl.querySelector("#sb-angle-out").textContent = `${state.angleDeg}°`;
          markInteracted();
          draw();
        };
        angleIn.addEventListener("input", () => applyAngle(Number(angleIn.value)));
        controlsEl.querySelectorAll("[data-preset-angle]").forEach(btn => {
          btn.addEventListener("click", () => applyAngle(Number(btn.dataset.presetAngle)));
        });
      } else if (state.stage === "senior") {
        controlsEl.dataset.layout = "split";
        controlsEl.innerHTML = `
          <label class="sb-control">
            <span>截平面倾角 α = <b><output id="sb-cut-out">${state.cutDeg}°</output></b></span>
            <input id="sb-cut" type="range" min="0" max="76" step="1" value="${state.cutDeg}">
          </label>
          <div class="sb-quick">
            <button type="button" data-preset-cut="0">圆</button>
            <button type="button" data-preset-cut="28">椭圆</button>
            <button type="button" data-preset-cut="50">抛物线</button>
            <button type="button" data-preset-cut="68">双曲线</button>
          </div>
        `;
        const cutIn = controlsEl.querySelector("#sb-cut");
        const applyCut = val => {
          let v = Math.round(val);
          if (Math.abs(v - 50) <= 2) v = 50;
          state.cutDeg = Math.max(0, Math.min(76, v));
          cutIn.value = String(state.cutDeg);
          controlsEl.querySelector("#sb-cut-out").textContent = `${state.cutDeg}°`;
          markInteracted();
          draw();
        };
        cutIn.addEventListener("input", () => applyCut(Number(cutIn.value)));
        controlsEl.querySelectorAll("[data-preset-cut]").forEach(btn => {
          btn.addEventListener("click", () => applyCut(Number(btn.dataset.presetCut)));
        });
      } else {
        controlsEl.dataset.layout = "split";
        controlsEl.innerHTML = `
          <label class="sb-control">
            <span>投影相位 α = <b><output id="sb-phase-out">${state.phase}°</output></b></span>
            <input id="sb-phase" type="range" min="0" max="90" step="1" value="${state.phase}">
          </label>
          <div class="sb-quick">
            <button type="button" data-preset-phase="0">0°</button>
            <button type="button" data-preset-phase="45">45°</button>
            <button type="button" data-preset-phase="90">90°</button>
          </div>
        `;
        const phaseIn = controlsEl.querySelector("#sb-phase");
        const applyPhase = val => {
          state.phase = Math.max(0, Math.min(90, Math.round(val)));
          cyMeshCache = null;
          phaseIn.value = String(state.phase);
          controlsEl.querySelector("#sb-phase-out").textContent = `${state.phase}°`;
          markInteracted();
          draw();
        };
        phaseIn.addEventListener("input", () => applyPhase(Number(phaseIn.value)));
        controlsEl.querySelectorAll("[data-preset-phase]").forEach(btn => {
          btn.addEventListener("click", () => applyPhase(Number(btn.dataset.presetPhase)));
        });
      }
    }

    function drawGrid(w, h) {
      ctx.fillStyle = COLORS.card;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = COLORS.grid;
      ctx.lineWidth = 1;
      const step = 24;
      ctx.beginPath();
      for (let x = step; x < w; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = step; y < h; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();
    }

    function drawPrimary(w, h) {
      const padX = fractionInset(w);
      const barW = w - padX * 2;
      const barH = Math.min(48, h * 0.21);
      const y1 = h * 0.24;
      const y2 = h * 0.62;
      const frac = state.num / state.den;
      const fineNum = state.num * state.mult;
      const fineDen = state.den * state.mult;

      ctx.fillStyle = COLORS.ink;
      ctx.font = `600 13px ${SANS_FONT}`;
      ctx.textAlign = "left";
      ctx.fillText(`原始分数 ${state.num}/${state.den}`, padX, y1 - 9);

      ctx.fillStyle = "#E8F0E7";
      roundRect(ctx, padX, y1, barW, barH, 6);
      ctx.fill();
      ctx.save();
      roundRect(ctx, padX, y1, barW, barH, 6);
      ctx.clip();
      ctx.fillStyle = COLORS.blue;
      ctx.fillRect(padX, y1, barW * frac, barH);
      for (let i = 1; i < state.den; i++) {
        const x = padX + (barW * i) / state.den;
        ctx.strokeStyle = i <= state.num ? "rgba(250,253,249,0.75)" : "rgba(26,66,154,0.22)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, y1 + barH);
        ctx.stroke();
      }
      ctx.restore();

      const guideX = padX + barW * frac;
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = COLORS.yellowStroke;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(guideX, y1 - 6);
      ctx.lineTo(guideX, y2 + barH + 8);
      ctx.stroke();
      ctx.restore();

      // Pinpoint yellow focus dot on alignment line
      ctx.beginPath();
      ctx.arc(guideX, (y1 + barH + y2) / 2, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.yellow;
      ctx.fill();
      ctx.strokeStyle = COLORS.ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = COLORS.ink;
      ctx.font = `600 13px ${SANS_FONT}`;
      ctx.fillText(`细分为 ${fineNum}/${fineDen}`, padX, y2 - 9);

      ctx.fillStyle = "#E8F0E7";
      roundRect(ctx, padX, y2, barW, barH, 6);
      ctx.fill();
      ctx.save();
      roundRect(ctx, padX, y2, barW, barH, 6);
      ctx.clip();
      ctx.fillStyle = "rgba(26, 66, 154, 0.24)";
      ctx.fillRect(padX, y2, barW * frac, barH);
      for (let i = 1; i < fineDen; i++) {
        const x = padX + (barW * i) / fineDen;
        ctx.strokeStyle = i % state.mult === 0 ? "rgba(26,66,154,0.55)" : "rgba(26,66,154,0.22)";
        ctx.lineWidth = i % state.mult === 0 ? 1.3 : 0.9;
        ctx.beginPath();
        ctx.moveTo(x, y2);
        ctx.lineTo(x, y2 + barH);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = "rgba(26, 66, 154, 0.35)";
      ctx.lineWidth = 1.2;
      roundRect(ctx, padX, y2, barW, barH, 6);
      ctx.stroke();

      const pct = Math.round(frac * 100);
      eqEl.textContent = `${state.num}/${state.den} = ${fineNum}/${fineDen}（面积同为 ${pct}%）`;
      eqEl.dataset.state = "ok";
    }

    function drawJunior(w, h) {
      const a = 3.0;
      const b = 4.0;
      const rad = (state.angleDeg * Math.PI) / 180;
      const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad));
      const a2 = a * a;
      const b2 = b * b;
      const c2 = c * c;
      const diff = c2 - (a2 + b2);
      const isRight = state.angleDeg === 90;

      // Keep C fixed through the full 45°–135° gesture. The far corners
      // of the three squares span [-a√2,b+a] × [-(b+a√2),b].
      const diagonal = a * Math.SQRT2;
      const scale = Math.min((w - 24) / (b + a + diagonal), (h - 20) / (2 * b + diagonal));
      const C = [(w - (b + a - diagonal) * scale) / 2, (h + diagonal * scale) / 2];
      const B = [C[0] + b * scale, C[1]];
      const A = [C[0] + a * Math.cos(rad) * scale, C[1] - a * Math.sin(rad) * scale];

      const drawSquare = (p, q, fill, stroke, label) => {
        const dx = q[0] - p[0];
        const dy = q[1] - p[1];
        const nx = dy;
        const ny = -dx;
        const p2 = [p[0] + nx, p[1] + ny];
        const q2 = [q[0] + nx, q[1] + ny];
        ctx.beginPath();
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
        ctx.lineTo(q2[0], q2[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        const mx = (p[0] + q[0] + p2[0] + q2[0]) / 4;
        const my = (p[1] + q[1] + p2[1] + q2[1]) / 4;
        ctx.fillStyle = COLORS.ink;
        ctx.font = "600 12.5px Georgia, serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, mx, my);
      };

      drawSquare(B, C, "rgba(26, 66, 154, 0.08)", "rgba(26, 66, 154, 0.55)", `b² = ${b2.toFixed(0)}`);
      drawSquare(C, A, "rgba(26, 66, 154, 0.13)", "rgba(26, 66, 154, 0.65)", `a² = ${a2.toFixed(0)}`);
      drawSquare(
        A,
        B,
        isRight ? COLORS.okFill : diff > 0 ? COLORS.warnFill : "rgba(246, 195, 36, 0.14)",
        isRight ? COLORS.ok : diff > 0 ? COLORS.warn : COLORS.yellowStroke,
        `c² = ${c2.toFixed(1)}`
      );

      ctx.beginPath();
      ctx.moveTo(C[0], C[1]);
      ctx.lineTo(B[0], B[1]);
      ctx.lineTo(A[0], A[1]);
      ctx.closePath();
      ctx.fillStyle = COLORS.card;
      ctx.fill();
      ctx.strokeStyle = COLORS.ink;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const arcR = 14;
      ctx.beginPath();
      ctx.strokeStyle = isRight ? COLORS.ok : COLORS.blue;
      ctx.lineWidth = 1.6;
      if (isRight) {
        ctx.moveTo(C[0] + arcR, C[1]);
        ctx.lineTo(C[0] + arcR, C[1] - arcR);
        ctx.lineTo(C[0], C[1] - arcR);
      } else {
        ctx.arc(C[0], C[1], arcR, -rad, 0);
      }
      ctx.stroke();

      // Pinpoint chrome yellow draggable vertex
      ctx.beginPath();
      ctx.arc(A[0], A[1], 6, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.yellow;
      ctx.fill();
      ctx.strokeStyle = COLORS.ink;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = COLORS.muted;
      ctx.font = `600 12px ${SANS_FONT}`;
      ctx.textBaseline = "alphabetic";
      ctx.textAlign = "left";
      ctx.fillText(`∠C = ${state.angleDeg}°`, 12, h - 16);

      if (isRight) {
        eqEl.textContent = `a² + b² = 25，c² = 25.0（直角时恰好相等）`;
        eqEl.dataset.state = "ok";
      } else if (diff > 0) {
        eqEl.textContent = `a² + b² = 25，c² = ${c2.toFixed(1)}（钝角，差值 +${diff.toFixed(1)}）`;
        eqEl.dataset.state = "warn";
      } else {
        eqEl.textContent = `a² + b² = 25，c² = ${c2.toFixed(1)}（锐角，差值 ${diff.toFixed(1)}）`;
        eqEl.dataset.state = "neutral";
      }
    }

    function drawSenior(w, h) {
      const coneSlopeDeg = 50;
      const alpha = (state.cutDeg * Math.PI) / 180;
      const beta = (coneSlopeDeg * Math.PI) / 180;
      const e = Math.sin(alpha) / Math.sin(beta);

      const leftCx = w * 0.25;
      const cy = (h - 22) / 2;
      const halfH = Math.min((cy - 8) / 1.46, w * 0.23 * Math.tan(beta), 102);
      const halfW = halfH / Math.tan(beta);

      ctx.save();
      ctx.strokeStyle = "rgba(26, 66, 154, 0.32)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(leftCx - halfW, cy - halfH);
      ctx.lineTo(leftCx + halfW, cy + halfH);
      ctx.moveTo(leftCx + halfW, cy - halfH);
      ctx.lineTo(leftCx - halfW, cy + halfH);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(leftCx, cy - halfH, halfW, halfW * 0.24, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(26, 66, 154, 0.06)";
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(leftCx, cy + halfH, halfW, halfW * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cutting plane with pinpoint yellow focus
      const planeY = cy + halfH * 0.32;
      const planeLen = Math.min(halfW * 1.38, (leftCx - 8) / Math.cos(alpha));
      const dx = Math.cos(alpha) * planeLen;
      const dy = Math.sin(alpha) * planeLen;
      ctx.beginPath();
      ctx.moveTo(leftCx - dx, planeY + dy);
      ctx.lineTo(leftCx + dx, planeY - dy);
      ctx.strokeStyle = COLORS.yellow;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.fillStyle = COLORS.muted;
      ctx.font = `500 12px ${SANS_FONT}`;
      ctx.textAlign = "center";
      ctx.fillText("圆锥与截平面", leftCx, h - 12);

      const rx = w * 0.75;
      const ry = cy;
      const rBox = Math.min(w * 0.25 - 14, h * 0.33);

      ctx.strokeStyle = "rgba(16, 30, 58, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rx - rBox - 10, ry);
      ctx.lineTo(rx + rBox + 10, ry);
      ctx.moveTo(rx, ry - rBox - 10);
      ctx.lineTo(rx, ry + rBox + 10);
      ctx.stroke();

      ctx.strokeStyle = state.cutDeg === coneSlopeDeg ? COLORS.ok : COLORS.blue;
      ctx.lineWidth = 2.4;

      let kindName = "圆";
      if (state.cutDeg === 0) {
        kindName = "圆";
        ctx.beginPath();
        ctx.arc(rx, ry, rBox * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(26, 66, 154, 0.07)";
        ctx.fill();
        ctx.stroke();
      } else if (state.cutDeg < coneSlopeDeg) {
        kindName = "椭圆";
        const aAxis = rBox * (0.72 + 0.24 * e);
        const bAxis = aAxis * Math.sqrt(Math.max(0.12, 1 - e * e));
        ctx.beginPath();
        ctx.ellipse(rx, ry, aAxis, bAxis, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(26, 66, 154, 0.07)";
        ctx.fill();
        ctx.stroke();
      } else if (state.cutDeg === coneSlopeDeg) {
        kindName = "抛物线";
        ctx.beginPath();
        const p = rBox * 0.42;
        for (let t = -1; t <= 1; t += 0.04) {
          const y = t * rBox * 0.94;
          const x = (y * y) / (4 * p) - rBox * 0.58;
          if (t === -1) ctx.moveTo(rx + x, ry + y);
          else ctx.lineTo(rx + x, ry + y);
        }
        ctx.stroke();
      } else {
        kindName = "双曲线";
        const aAxis = rBox * Math.max(0.28, 0.52 / e);
        const bAxis = aAxis * Math.sqrt(Math.max(0.2, e * e - 1));
        for (const sign of [-1, 1]) {
          ctx.beginPath();
          let started = false;
          for (let t = -1.35; t <= 1.35; t += 0.06) {
            const x = sign * aAxis * Math.cosh(t);
            const y = bAxis * Math.sinh(t);
            if (Math.abs(x) > rBox + 6 || Math.abs(y) > rBox + 6) continue;
            if (!started) {
              ctx.moveTo(rx + x, ry + y);
              started = true;
            } else {
              ctx.lineTo(rx + x, ry + y);
            }
          }
          ctx.stroke();
        }
      }

      ctx.fillStyle = COLORS.ink;
      ctx.font = `600 12px ${SANS_FONT}`;
      ctx.fillText(`截面：${kindName}`, rx, h - 12);
      ctx.restore();

      eqEl.textContent = `${kindName} · 离心率 e = ${e.toFixed(2)}（α = ${state.cutDeg}°）`;
      eqEl.dataset.state = state.cutDeg === coneSlopeDeg ? "ok" : "neutral";
    }

    function getCalabiYauMesh() {
      if (cyMeshCache) return cyMeshCache;
      const cols = 10;
      const rows = 10;
      const tau = Math.PI * 2;
      const proj = (state.phase * Math.PI) / 180;
      const sheets = [];
      for (let k = 0; k < 5; k++) {
        for (let l = 0; l < 5; l++) {
          const pts = [];
          const highlight = (k === 1 && l < 2) || (k === 4 && l === 4);
          for (let i = 0; i <= cols; i++) {
            const u = ((1 - Math.cos((Math.PI * i) / cols)) * Math.PI) / 4;
            const row = [];
            for (let j = 0; j <= rows; j++) {
              const v = 0.96 * Math.sin(Math.PI * (j / rows - 0.5));
              const a = Math.cos(u) * Math.cosh(v);
              const b = -Math.sin(u) * Math.sinh(v);
              const c = Math.sin(u) * Math.cosh(v);
              const d = Math.cos(u) * Math.sinh(v);
              const r = Math.hypot(a, b) ** 0.4;
              const s = Math.hypot(c, d) ** 0.4;
              const a1 = 0.4 * Math.atan2(b, a) + (k * tau) / 5;
              const a2 = 0.4 * Math.atan2(d, c) + (l * tau) / 5;
              const x = r * Math.cos(a1);
              const y = s * Math.cos(a2);
              const z = Math.cos(proj) * r * Math.sin(a1) + Math.sin(proj) * s * Math.sin(a2);
              row.push([x, y, z]);
            }
            pts.push(row);
          }
          sheets.push({ pts, highlight });
        }
      }
      cyMeshCache = { sheets, cols, rows };
      return cyMeshCache;
    }

    function drawUniversity(w, h) {
      const { sheets, cols, rows } = getCalabiYauMesh();
      const cy = Math.cos(state.yaw);
      const sy = Math.sin(state.yaw);
      const cp = Math.cos(state.pitch);
      const sp = Math.sin(state.pitch);
      const scale = Math.min(w, h) * 0.295;
      const ox = w * 0.5;
      const oy = h * 0.51;

      const quads = [];
      for (const sheet of sheets) {
        const projected = sheet.pts.map(row =>
          row.map(([x, y, z]) => {
            const x1 = x * cy + z * sy;
            const z1 = z * cy - x * sy;
            const y2 = y * cp - z1 * sp;
            const z2 = y * sp + z1 * cp;
            return [ox + x1 * scale, oy - y2 * scale, z2];
          })
        );
        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            const p0 = projected[i][j];
            const p1 = projected[i + 1][j];
            const p2 = projected[i + 1][j + 1];
            const p3 = projected[i][j + 1];
            const zAvg = (p0[2] + p1[2] + p2[2] + p3[2]) * 0.25;
            quads.push({ p0, p1, p2, p3, zAvg, highlight: sheet.highlight });
          }
        }
      }

      quads.sort((a, b) => a.zAvg - b.zAvg);

      for (const q of quads) {
        const light = Math.max(0.25, Math.min(1, 0.55 + q.zAvg * 0.32));
        ctx.beginPath();
        ctx.moveTo(q.p0[0], q.p0[1]);
        ctx.lineTo(q.p1[0], q.p1[1]);
        ctx.lineTo(q.p2[0], q.p2[1]);
        ctx.lineTo(q.p3[0], q.p3[1]);
        ctx.closePath();
        if (q.highlight) {
          ctx.fillStyle = `rgba(246, 195, 36, ${(0.5 + light * 0.35).toFixed(2)})`;
          ctx.strokeStyle = "rgba(16, 30, 58, 0.26)";
        } else {
          const r = Math.round(26 + (241 - 26) * (1 - light) * 0.55);
          const g = Math.round(66 + (247 - 66) * (1 - light) * 0.55);
          const b = Math.round(154 + (240 - 154) * (1 - light) * 0.45);
          ctx.fillStyle = `rgb(${r},${g},${b})`;
          ctx.strokeStyle = "rgba(241, 247, 240, 0.22)";
        }
        ctx.lineWidth = 0.65;
        ctx.fill();
        ctx.stroke();
      }

      eqEl.textContent = `z₁⁵ + z₂⁵ = 1 · 相位 ${state.phase}°`;
      eqEl.dataset.state = "neutral";
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const bw = Math.round(rect.width * dpr);
      const bh = Math.round(rect.height * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawGrid(rect.width, rect.height);
      if (state.stage === "primary") drawPrimary(rect.width, rect.height);
      else if (state.stage === "junior") drawJunior(rect.width, rect.height);
      else if (state.stage === "senior") drawSenior(rect.width, rect.height);
      else drawUniversity(rect.width, rect.height);
    }

    function setStage(stage) {
      if (!STAGE_META[stage]) return;
      state.stage = stage;
      canvas.dataset.stage = stage;
      const meta = STAGE_META[stage];
      titleEl.textContent = meta.title;
      exploreLink.href = meta.linkHref;
      exploreLink.textContent = meta.linkText;
      tabBtns.forEach(btn => {
        btn.setAttribute("aria-selected", String(btn.dataset.heroStage === stage));
      });
      buildControls();
      updateNoteStage();
      draw();
    }

    tabBtns.forEach(btn => {
      btn.addEventListener("click", () => setStage(btn.dataset.heroStage));
    });

    function fractionInset(width) { return Math.max(24, width * 0.08); }
    canvas.addEventListener("pointerdown", e => {
      if (!e.isPrimary) return;
      dragging = true;
      dragStart = { x: e.clientX, y: e.clientY, angle: state.angleDeg, cut: state.cutDeg, yaw: state.yaw, pitch: state.pitch };
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", e => {
      if (!e.isPrimary || !dragging || !dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      if (state.stage === "junior") {
        let next = Math.round(dragStart.angle - dx * 0.45);
        if (Math.abs(next - 90) <= 2) next = 90;
        state.angleDeg = Math.max(45, Math.min(135, next));
        const inp = controlsEl.querySelector("#sb-angle");
        const out = controlsEl.querySelector("#sb-angle-out");
        if (inp) inp.value = String(state.angleDeg);
        if (out) out.textContent = `${state.angleDeg}°`;
        markInteracted();
        draw();
      } else if (state.stage === "senior") {
        let next = Math.round(dragStart.cut - dy * 0.45);
        if (Math.abs(next - 50) <= 2) next = 50;
        state.cutDeg = Math.max(0, Math.min(76, next));
        const inp = controlsEl.querySelector("#sb-cut");
        const out = controlsEl.querySelector("#sb-cut-out");
        if (inp) inp.value = String(state.cutDeg);
        if (out) out.textContent = `${state.cutDeg}°`;
        markInteracted();
        draw();
      } else if (state.stage === "university") {
        state.yaw = dragStart.yaw + dx * 0.012;
        state.pitch = Math.max(-1.2, Math.min(1.2, dragStart.pitch + dy * 0.012));
        markInteracted();
        draw();
      } else if (state.stage === "primary") {
        const rect = canvas.getBoundingClientRect();
        const inset = fractionInset(rect.width);
        const frac = Math.max(0, Math.min(1, (e.clientX - rect.left - inset) / (rect.width - 2 * inset)));
        const nextNum = Math.max(1, Math.min(state.den, Math.round(frac * state.den)));
        if (nextNum !== state.num) {
          state.num = nextNum;
          const inp = controlsEl.querySelector("#sb-num");
          const out = controlsEl.querySelector("#sb-num-out");
          if (inp) inp.value = String(state.num);
          if (out) out.textContent = String(state.num);
          markInteracted();
          draw();
        }
      }
    });

    const endDrag = e => {
      if (!e.isPrimary) return;
      dragging = false;
      dragStart = null;
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    new ResizeObserver(() => draw()).observe(canvas);
    setStage("junior");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupWorkbench, { once: true });
  } else {
    setupWorkbench();
  }
})();

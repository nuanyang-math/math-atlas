/* ==========================================================================
   Math Atlas · Minimalist Deep-Space 3D Star-Map Showcase
   Renders real coordinates from library/universe-network-data.js on #0E2356
   with pinpoint Chrome Yellow (#F6C324) evolution arcs and drag-to-orbit.
   ========================================================================== */

const SANS_FONT = '"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif';

const CHAINS = {
  fractions: {
    summary: "从小学分数的切分与通分出发，一路生长为有理数域、同余算术与现代代数数论。",
    steps: [
      { stage: "小学", label: "分数与通分", pos: [-0.62, 0.24, 0.42] },
      { stage: "初中", label: "有理数与整除", pos: [-0.22, 0.36, 0.26] },
      { stage: "高中", label: "二项式与数列", pos: [0.24, 0.22, 0.14] },
      { stage: "本科", label: "代数数论", pos: [0.66, -0.08, -0.18] }
    ],
    yaw: 0.32,
    pitch: -0.16,
    href: "universe.html?q=%E5%88%86%E6%95%B0"
  },
  pythagoras: {
    summary: "直角三角形里的 a² + b² = c²，最终推广为内积空间与弯曲时空里的黎曼度量。",
    steps: [
      { stage: "初中", label: "勾股定理", pos: [-0.58, -0.22, 0.38] },
      { stage: "高中", label: "向量内积", pos: [-0.14, -0.34, 0.32] },
      { stage: "本科", label: "欧氏空间", pos: [0.3, -0.16, 0.16] },
      { stage: "前沿", label: "黎曼几何", pos: [0.64, 0.26, -0.2] }
    ],
    yaw: -0.42,
    pitch: 0.2,
    href: "universe.html?q=%E5%8B%BE%E8%82%A1"
  },
  derivative: {
    summary: "从刻画瞬时变化率的一条切线斜率出发，延伸至微分方程与现代泛函分析。",
    steps: [
      { stage: "高中", label: "导数与切线", pos: [-0.54, 0.34, -0.18] },
      { stage: "本科", label: "微分中值", pos: [-0.12, 0.14, 0.42] },
      { stage: "本科", label: "微分方程", pos: [0.34, -0.12, 0.32] },
      { stage: "前沿", label: "泛函分析", pos: [0.62, -0.34, -0.12] }
    ],
    yaw: 0.78,
    pitch: 0.12,
    href: "universe.html?q=%E5%AF%BC%E6%95%B0"
  },
  completeness: {
    summary: "把数轴上“有没有空隙”的直觉，锻造成确界原理、柯西收敛准则与一般拓扑。",
    steps: [
      { stage: "高中", label: "集合与上界", pos: [-0.6, -0.05, 0.44] },
      { stage: "本科", label: "确界原理", pos: [-0.18, 0.28, 0.34] },
      { stage: "本科", label: "柯西列", pos: [0.28, 0.3, -0.06] },
      { stage: "前沿", label: "拓扑紧致性", pos: [0.64, 0.04, -0.34] }
    ],
    yaw: -0.12,
    pitch: -0.24,
    href: "universe.html?q=%E7%A1%AE%E7%95%8C"
  }
};

function generateFallbackStars(count = 360) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const y = 1 - 2 * t;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const shell = 0.56 + 0.4 * (((i * 73) % 100) / 100);
    pts.push({
      x: Math.cos(theta) * r * shell,
      y: y * shell,
      z: Math.sin(theta) * r * shell,
      major: i % 23 === 0
    });
  }
  return pts;
}

async function loadRealStars() {
  try {
    await import("./library/universe-network-data.js?v=linked-opening");
    const raw = window.AtlasUniverseNetwork?.points;
    if (!Array.isArray(raw) || !raw.length) return generateFallbackStars();
    let maxR = 1;
    for (let i = 0; i < raw.length; i++) {
      const [, x, y, z] = raw[i];
      const r = Math.hypot(x, y, z);
      if (r > maxR) maxR = r;
    }
    const stride = Math.max(1, Math.floor(raw.length / 460));
    const stars = [];
    for (let i = 0; i < raw.length; i += stride) {
      const [id, x, y, z] = raw[i];
      stars.push({
        x: x / maxR,
        y: y / maxR,
        z: z / maxR,
        major: typeof id === "string" && /^(?:d|b):/.test(id)
      });
    }
    return stars;
  } catch {
    return generateFallbackStars();
  }
}

function bootStarMapShowcase() {
  const canvas = document.getElementById("home-starmap-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const chainBtns = Array.from(document.querySelectorAll("[data-chain]"));
  const summaryEl = document.getElementById("starmap-chain-summary");
  const openBtn = document.getElementById("starmap-open-link");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  let stars = generateFallbackStars();
  let edges = [];
  let activeKey = "pythagoras";
  let yaw = CHAINS[activeKey].yaw;
  let pitch = CHAINS[activeKey].pitch;
  let targetYaw = yaw;
  let targetPitch = pitch;
  let pulse = 0;
  let visible = true;
  let rafId = 0;
  let lastTime = 0;
  let dragging = false;
  let dragPrev = null;

  function buildConstellationEdges(list) {
    const out = [];
    const limit = Math.min(list.length, 210);
    for (let i = 0; i < limit; i += 2) {
      let bestJ = -1;
      let bestD = 0.23;
      const a = list[i];
      for (let j = i + 1; j < limit; j++) {
        const b = list[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        if (d < bestD) {
          bestD = d;
          bestJ = j;
        }
      }
      if (bestJ !== -1) out.push([i, bestJ]);
    }
    return out;
  }

  edges = buildConstellationEdges(stars);

  loadRealStars().then(real => {
    stars = real;
    edges = buildConstellationEdges(stars);
  });

  function projectPoint(x, y, z, cx, cy, rad) {
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const x1 = x * cosY + z * sinY;
    const z1 = z * cosY - x * sinY;
    const y2 = y * cosP - z1 * sinP;
    const z2 = y * sinP + z1 * cosP;

    const persp = 2.65 / (2.65 - z2 * 0.72);
    return {
      sx: cx + x1 * rad * persp,
      sy: cy - y2 * rad * persp,
      z: z2,
      persp
    };
  }

  function renderFrame(now) {
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;

    if (!dragging) {
      if (!reducedMotion.matches) targetYaw += dt * 0.11;
      yaw += (targetYaw - yaw) * Math.min(1, dt * 4.5);
      pitch += (targetPitch - pitch) * Math.min(1, dt * 4.5);
    }
    pulse = (pulse + dt * 0.36) % 1;

    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bw = Math.round(rect.width * dpr);
    const bh = Math.round(rect.height * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }

    const w = rect.width;
    const h = rect.height;
    const cx = w * 0.5;
    const cy = h * 0.52;
    const rad = Math.min(w * 0.4, h * 0.41);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bg = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, Math.max(w, h) * 0.78);
    bg.addColorStop(0, "#173A8A");
    bg.addColorStop(0.55, "#0E2356");
    bg.addColorStop(1, "#0B1B44");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle geometric latitude ring
    ctx.strokeStyle = "rgba(241, 247, 240, 0.07)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rad * 1.02, rad * 0.34, -0.16, 0, Math.PI * 2);
    ctx.stroke();

    const projected = stars.map(s => ({
      ...projectPoint(s.x, s.y, s.z, cx, cy, rad),
      major: s.major
    }));

    ctx.beginPath();
    ctx.strokeStyle = "rgba(216, 232, 255, 0.10)";
    ctx.lineWidth = 0.8;
    for (const [i, j] of edges) {
      const a = projected[i];
      const b = projected[j];
      if (!a || !b) continue;
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
    }
    ctx.stroke();

    for (const p of projected) {
      const depthAlpha = Math.max(0.16, Math.min(0.88, (p.z + 1.1) / 2.2));
      const radius = (p.major ? 2.1 : 1.25) * p.persp;
      ctx.globalAlpha = depthAlpha;
      ctx.fillStyle = p.major ? "#F1F7F0" : "#A8C6FA";
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Active pinpoint chrome-yellow evolution trail
    const chain = CHAINS[activeKey];
    const chainPts = chain.steps.map(step => ({
      ...step,
      ...projectPoint(step.pos[0], step.pos[1], step.pos[2], cx, cy, rad)
    }));

    ctx.save();
    ctx.beginPath();
    chainPts.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.sx, p.sy);
      else {
        const prev = chainPts[idx - 1];
        const mx = (prev.sx + p.sx) / 2;
        const my = (prev.sy + p.sy) / 2 - 16;
        ctx.quadraticCurveTo(mx, my, p.sx, p.sy);
      }
    });
    ctx.strokeStyle = "rgba(246, 195, 36, 0.25)";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.strokeStyle = "#F6C324";
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();

    if (!reducedMotion.matches) {
      const totalSeg = chainPts.length - 1;
      const segFloat = pulse * totalSeg;
      const segIdx = Math.min(totalSeg - 1, Math.floor(segFloat));
      const t = segFloat - segIdx;
      const p0 = chainPts[segIdx];
      const p1 = chainPts[segIdx + 1];
      const mx = (p0.sx + p1.sx) / 2;
      const my = (p0.sy + p1.sy) / 2 - 16;
      const px = (1 - t) * (1 - t) * p0.sx + 2 * (1 - t) * t * mx + t * t * p1.sx;
      const py = (1 - t) * (1 - t) * p0.sy + 2 * (1 - t) * t * my + t * t * p1.sy;

      const glow = ctx.createRadialGradient(px, py, 1, px, py, 13);
      glow.addColorStop(0, "rgba(255, 246, 200, 1)");
      glow.addColorStop(0.45, "rgba(246, 195, 36, 0.7)");
      glow.addColorStop(1, "rgba(246, 195, 36, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, 13, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let idx = 0; idx < chainPts.length; idx++) {
      const p = chainPts[idx];
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#F6C324";
      ctx.fill();
      ctx.strokeStyle = "#0E2356";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      const tag = `${p.stage} · ${p.label}`;
      ctx.font = `600 12px ${SANS_FONT}`;
      const tw = ctx.measureText(tag).width + 14;
      const lx = Math.max(10, Math.min(w - tw - 10, p.sx - tw / 2));
      const ly = idx % 2 === 0 ? p.sy - 28 : p.sy + 10;

      ctx.fillStyle = "rgba(11, 27, 68, 0.84)";
      ctx.strokeStyle = "rgba(241, 247, 240, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(lx, ly, tw, 21, 6);
      else ctx.rect(lx, ly, tw, 21);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FAFDF9";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tag, lx + tw / 2, ly + 11);
    }
  }

  function loop(now) {
    if (!visible || document.hidden) {
      rafId = 0;
      return;
    }
    renderFrame(now);
    rafId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!rafId && visible && !document.hidden) {
      lastTime = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function selectChain(key) {
    if (!CHAINS[key]) return;
    activeKey = key;
    const chain = CHAINS[key];
    targetYaw = chain.yaw;
    targetPitch = chain.pitch;

    chainBtns.forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.chain === key));
    });
    if (summaryEl) summaryEl.textContent = chain.summary;
    if (openBtn) openBtn.href = chain.href;
    renderFrame(performance.now());
  }

  chainBtns.forEach(btn => {
    btn.addEventListener("click", () => selectChain(btn.dataset.chain));
  });

  canvas.addEventListener("pointerdown", e => {
    dragging = true;
    dragPrev = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", e => {
    if (!dragging || !dragPrev) return;
    const dx = e.clientX - dragPrev.x;
    const dy = e.clientY - dragPrev.y;
    dragPrev = { x: e.clientX, y: e.clientY };
    yaw += dx * 0.008;
    targetYaw = yaw;
    pitch = Math.max(-0.85, Math.min(0.85, pitch + dy * 0.008));
    targetPitch = pitch;
    renderFrame(performance.now());
  });
  const stopDrag = () => {
    dragging = false;
    dragPrev = null;
  };
  canvas.addEventListener("pointerup", stopDrag);
  canvas.addEventListener("pointercancel", stopDrag);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) startLoop();
  }).observe(canvas);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && visible) startLoop();
  });

  selectChain(activeKey);
  startLoop();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootStarMapShowcase, { once: true });
} else {
  bootStarMapShowcase();
}

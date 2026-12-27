(() => {
  "use strict";

  const tau = 2 * Math.PI;
  const {hex,blend,paper,ink:blue,yellow} = AtlasPalette;
  const ink = hex(paper);
  const faint = hex(blend(paper,blue,.46));
  const accent = hex(yellow);
  const accentLight = hex(blend(yellow,paper,.23));
  const plate = hex(blend(blue,paper,.1));

  // Hanson's parametrization takes all fifth-root choices of cos(w)^2 and
  // sin(w)^2 on a branch-safe rectangle. Their fifth powers always sum to 1.
  function quinticMesh() {
    const columns = 24, rows = 28, stride = rows + 1;
    const vertices = [], faces = [], projection = Math.PI / 4;
    let left = Infinity, right = -Infinity, bottom = Infinity, top = -Infinity;
    const tilt = .38, roll = -.22, yaw = -.58;
    for (let k = 0; k < 5; k++) for (let l = 0; l < 5; l++) {
      const start = vertices.length;
      const pigment = (k === 1 && l < 2) || (k === 4 && l === 4) ? yellow : blue;
      for (let i = 0; i <= columns; i++) {
        const u = (1 - Math.cos(Math.PI * i / columns)) * Math.PI / 4;
        for (let j = 0; j <= rows; j++) {
          const v = 1.03 * Math.sin(Math.PI * (j / rows - .5));
          const a = Math.cos(u) * Math.cosh(v), b = -Math.sin(u) * Math.sinh(v);
          const c = Math.sin(u) * Math.cosh(v), d = Math.cos(u) * Math.sinh(v);
          const r = Math.hypot(a, b) ** .4, s = Math.hypot(c, d) ** .4;
          const a1 = .4 * Math.atan2(b, a) + k * tau / 5;
          const a2 = .4 * Math.atan2(d, c) + l * tau / 5;
          const re1 = r * Math.cos(a1), re2 = s * Math.cos(a2);
          const depth = Math.cos(projection) * r * Math.sin(a1) + Math.sin(projection) * s * Math.sin(a2);
          const x0 = re1 * Math.cos(yaw) + depth * Math.sin(yaw);
          const z0 = depth * Math.cos(yaw) - re1 * Math.sin(yaw);
          const y0 = re2 * Math.cos(tilt) - z0 * Math.sin(tilt);
          const x = x0 * Math.cos(roll) - y0 * Math.sin(roll);
          const y = x0 * Math.sin(roll) + y0 * Math.cos(roll);
          const z = re2 * Math.sin(tilt) + z0 * Math.cos(tilt);
          vertices.push({x, y, z, u: i / 3, v: j / 4, pigment});
          left = Math.min(left, x); right = Math.max(right, x);
          bottom = Math.min(bottom, y); top = Math.max(top, y);
        }
      }
      for (let i = 0; i < columns; i++) for (let j = 0; j < rows; j++) {
        const a = start + i * stride + j, b = a + stride;
        faces.push([a, b, b + 1], [a, b + 1, a + 1]);
      }
      // Use a consistent lighting direction on each side of the projected sheet.
      for (let i = 0; i <= columns; i++) for (let j = 0; j <= rows; j++) {
        const point = vertices[start + i * stride + j];
        const from = vertices[start + Math.max(0, i - 1) * stride + j];
        const to = vertices[start + Math.min(columns, i + 1) * stride + j];
        const low = vertices[start + i * stride + Math.max(0, j - 1)];
        const high = vertices[start + i * stride + Math.min(rows, j + 1)];
        const ux = to.x - from.x, uy = to.y - from.y, uz = to.z - from.z;
        const vx = high.x - low.x, vy = high.y - low.y, vz = high.z - low.z;
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const length = Math.hypot(nx, ny, nz) || 1;
        const diffuse = (nz < 0 ? -1 : 1) * (-.44 * nx + .66 * ny + .61 * nz) / length;
        point.shade = .5 + .5 * Math.max(-1, Math.min(1, diffuse));
      }
    }
    return {vertices, faces, left, right, bottom, top};
  }

  let mesh;
  function drawQuintic(ctx, width, height, pixelRatio) {
    mesh ||= quinticMesh();
    const zoom = Math.min(width * .95 / (mesh.right - mesh.left), height * .91 / (mesh.top - mesh.bottom));
    const cx0 = (mesh.right + mesh.left) / 2, cy0 = (mesh.top + mesh.bottom) / 2;
    const w = ctx.canvas.width, h = ctx.canvas.height;
    const out = ctx.createImageData(w, h), pixels = out.data;
    const depth = new Float32Array(w * h);
    depth.fill(-Infinity);
    const projected = mesh.vertices.map(p => ({
      ...p, x: (width / 2 + (p.x - cx0) * zoom) * pixelRatio,
      y: (height / 2 - (p.y - cy0) * zoom) * pixelRatio
    }));

    // Interpolated depths hide the back mesh. The local screen derivatives
    // of u and v give the two families of curves a constant optical weight.
    for (const [ia, ib, ic] of mesh.faces) {
      const a = projected[ia], b = projected[ib], c = projected[ic];
      const ex = b.x - a.x, ey = b.y - a.y;
      const fx = c.x - a.x, fy = c.y - a.y;
      const det = ex * fy - ey * fx;
      if (Math.abs(det) < 0.00001) continue;
      const bx = fy / det, by = -fx / det, cx = -ey / det, cy = ex / det;
      const bu = b.u - a.u, bv = b.v - a.v, cu = c.u - a.u, cv = c.v - a.v;
      const slopeU = Math.hypot(bu * bx + cu * cx, bu * by + cu * cy);
      const slopeV = Math.hypot(bv * bx + cv * cx, bv * by + cv * cy);
      const minX = Math.max(0, Math.floor(Math.min(a.x, b.x, c.x)));
      const maxX = Math.min(w - 1, Math.ceil(Math.max(a.x, b.x, c.x)));
      const minY = Math.max(0, Math.floor(Math.min(a.y, b.y, c.y)));
      const maxY = Math.min(h - 1, Math.ceil(Math.max(a.y, b.y, c.y)));
      for (let y = minY; y <= maxY; ++y) {
        let wb = (minX + 0.5 - a.x) * bx + (y + 0.5 - a.y) * by;
        let wc = (minX + 0.5 - a.x) * cx + (y + 0.5 - a.y) * cy;
        for (let x = minX; x <= maxX; ++x, wb += bx, wc += cx) {
          const wa = 1 - wb - wc;
          if (wa < -1e-7 || wb < -1e-7 || wc < -1e-7) continue;
          const z = wa * a.z + wb * b.z + wc * c.z, index = y * w + x;
          if (depth[index] >= z) continue;
          depth[index] = z;
          const u = a.u + bu * wb + cu * wc, v = a.v + bv * wb + cv * wc;
          const du = Math.abs(u - Math.round(u)) / (slopeU || 1);
          const dv = Math.abs(v - Math.round(v)) / (slopeV || 1);
          const line = Math.max(0, Math.min(1, .26 * pixelRatio + .47 - Math.min(du, dv)));
          const s = wa * a.shade + wb * b.shade + wc * c.shade;
          const tone = .35 + .58 * (1 - s);
          const k = index * 4;
          for (let channel = 0; channel < 3; channel++) {
            const fill = paper[channel] + (a.pigment[channel] - paper[channel]) * tone;
            pixels[k + channel] = fill + (blue[channel] - fill) * line * .64;
          }
          pixels[k + 3] = 255;
        }
      }
    }
    ctx.putImageData(out, 0, 0);
  }

  function path(ctx, points, color = ink, weight = 1, fill = null) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    points.slice(1).forEach(point => ctx.lineTo(...point));
    if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
    ctx.lineWidth = weight; ctx.strokeStyle = color; ctx.stroke();
  }

  function triangularNumbers(ctx) {
    path(ctx, [[14,65], [60,2], [106,65]], faint, 1, plate);
    for (let row = 0; row < 6; row++) {
      ctx.fillStyle = row === 5 ? accent : ink;
      for (let column = 0; column <= row; column++) {
        ctx.beginPath();
        ctx.arc(60 + (column - row / 2) * 14.5, 12 + 9.3 * row, 3.2, 0, tau);
        ctx.fill();
      }
    }
  }

  function pythagoreanSquares(ctx) {
    ctx.translate(49, 29);
    ctx.rotate(-.14);
    const a = [0,0], b = [21.2,0], c = [0,15.9];
    const square = (p, q, stroke, fill) => {
      const outward = [q[1] - p[1], p[0] - q[0]];
      path(ctx, [p, q, [q[0] + outward[0], q[1] + outward[1]],
        [p[0] + outward[0], p[1] + outward[1]]], stroke, 1.5, fill);
    };
    square(a, b, ink, hex(blend(blue, paper, .29)));
    square(c, a, faint, hex(blend(blue, paper, .16)));
    square(b, c, accentLight, accent);
    for (const fraction of [.25,.5,.75]) {
      const x = b[0] * (1 - fraction), y = c[1] * fraction;
      path(ctx, [[x,y], [x + c[1], y + b[0]]], hex(blend(yellow, blue, .24)), .9);
    }
    path(ctx, [a, b, c], ink, 1.65, plate);
    path(ctx, [[0,4], [4,4], [4,0]], ink, 1.1);
  }

  function conicSection(ctx) {
    const radius = .86, height = 48, depth = 14;
    const tip = [60,5];
    const project = (h, theta) => [
      tip[0] + 52 * radius * h * Math.cos(theta),
      tip[1] + height * h + depth * radius * h * Math.sin(theta)
    ];
    const trace = (from, to, point) => Array.from({length:49}, (_, index) => {
      const theta = from + (to - from) * index / 48;
      return point(theta);
    });
    const tangent = Math.asin(-depth * radius / height);
    const front = trace(tangent, Math.PI - tangent, theta => project(1, theta));
    path(ctx, [tip, ...front], ink, 1.6, plate);
    ctx.setLineDash([2.5, 2.5]);
    path(ctx, trace(Math.PI - tangent, tau + tangent, theta => project(1, theta)), faint, 1);
    ctx.setLineDash([]);
    // The cutting plane intersects each cone generator at h = .53 + .48x'.
    const oval = trace(0, tau, theta => {
      const h = .53 / (1 - .48 * radius * Math.cos(theta - .35));
      return project(h, theta);
    });
    path(ctx, oval, accentLight, 1.7, hex(blend(yellow, blue, .29)));
  }

  function mobiusRibbon(ctx) {
    const steps = 64, halfWidth = .29;
    const point = (angle, side) => {
      const radius = 1 + side * Math.cos(angle / 2);
      const x = radius * Math.cos(angle + .55);
      const y = radius * Math.sin(angle + .55);
      const z = side * Math.sin(angle / 2);
      return {xy:[60 + 39*x, 35 + 39*(.50*y - .86*z)], depth:.86*y + .50*z};
    };
    const strips = Array.from({length:steps}, (_, index) => {
      const a = tau * index / steps, b = tau * (index + 1) / steps;
      const corners = [point(a,-halfWidth),point(b,-halfWidth),point(b,halfWidth),point(a,halfWidth)];
      const depth = corners.reduce((total, corner) => total + corner.depth, 0) / 4;
      const face = hex(blend(blue, paper, .56 + .32 * (1 + Math.cos(a - .85)) / 2));
      return {corners:corners.map(corner => corner.xy),depth,face};
    });
    strips.sort((a, b) => a.depth - b.depth);
    for (const {corners,face} of strips) {
      path(ctx, corners, face, .8, face);
      path(ctx, corners.slice(0,2), accent, 1.55);
      path(ctx, corners.slice(2), accent, 1.55);
    }
  }

  const illustrations = {primary:triangularNumbers, middle:pythagoreanSquares, high:conicSection, university:mobiusRibbon};
  const painted = new WeakMap();
  function render(canvas) {
    const {width, height} = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(3, Math.max(1.5, window.devicePixelRatio || 1));
    const w = Math.round(width * ratio), h = Math.round(height * ratio);
    const figure = canvas.dataset.figure;
    const key = [w, h, figure].join("/");
    if (painted.get(canvas) === key) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = w; canvas.height = h;
    if (figure === "calabi-yau") drawQuintic(ctx, width, height, ratio);
    else if (illustrations[figure]) {
      const scale = Math.min(w/120, h/70);
      ctx.setTransform(scale, 0, 0, scale, (w-120*scale)/2, (h-70*scale)/2);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      illustrations[figure](ctx);
    }
    painted.set(canvas, key);
  }

  // Provide intrinsic CSS sizes independently from the high-DPI bitmap.
  // Component styles can override these zero-specificity defaults.
  const defaults = document.createElement("style");
  defaults.textContent = ':where(canvas[data-figure]){width:120px;height:70px}' +
    ':where(canvas[data-figure="calabi-yau"]){width:470px;max-width:100%;height:320px}';
  document.head.append(defaults);
  const watch = new ResizeObserver(entries => {
    for (const entry of entries) render(entry.target);
  });
  function track(root, attach) {
    const update = canvas => attach ? watch.observe(canvas) : watch.unobserve(canvas);
    if (root.matches?.("canvas[data-figure]")) update(root);
    root.querySelectorAll?.("canvas[data-figure]").forEach(update);
  }
  track(document, true);
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.removedNodes) track(node, false);
      for (const node of record.addedNodes) track(node, true);
    }
  }).observe(document.documentElement, {childList:true, subtree:true});
})();

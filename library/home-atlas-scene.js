const pulseTime = 140;
const nodeAccentTime = 220;
const clampFraction = value => Math.max(0, Math.min(1, value));

export function planHomeAtlasWave(routes, count, root) {
  const links = Array.from({length: count}, () => []);
  for (const route of routes) {
    links[route.from].push(route);
    links[route.to].push(route);
  }

  // Durations are positive integers, so the queues can be visited in clock order.
  const arrivals = new Float64Array(count).fill(Infinity);
  const incoming = new Array(count);
  const buckets = [[root]];
  arrivals[root] = 0;
  for (let clock = 0; clock < buckets.length; clock++) {
    for (const node of buckets[clock] || []) {
      if (arrivals[node] !== clock) continue;
      for (const route of links[node]) {
        const next = route.from === node ? route.to : route.from;
        const arrival = clock + route.delay + route.travel;
        if (arrival >= arrivals[next]) continue;
        arrivals[next] = arrival;
        incoming[next] = route;
        (buckets[arrival] ??= []).push(next);
      }
    }
  }
  if (arrivals.includes(Infinity)) throw new Error("首页星图存在无法从数学根节点到达的知识点");

  const scheduled = [];
  let duration = 0;
  for (const route of routes) {
    const {from, to, classification} = route;
    const reversed = arrivals[to] < arrivals[from];
    const source = reversed ? to : from, target = reversed ? from : to;
    const carriesWave = incoming[target] === route;
    if (classification && !carriesWave) continue;
    const departure = arrivals[source] + route.delay;
    const travel = carriesWave ? route.travel : Math.min(route.travel, arrivals[target] - departure + pulseTime);
    scheduled.push({route, reversed, departure, travel});
    duration = Math.max(duration, departure + travel + nodeAccentTime);
  }
  return {arrivals, scheduled, duration};
}

const distanceBetween = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function curvePoint(a, b, c, d, t) {
  const s = 1 - t;
  return s * s * (s * a + 3 * t * b) + t * t * (3 * s * c + t * d);
}
function curveTangent(a, b, c, d, t) {
  const s = 1 - t;
  return s * s * (b - a) + 2 * s * t * (c - b) + t * t * (d - c);
}

function trace(path, screen, route, from = 0, to = 1) {
  const {controls, fractions} = route;
  let a = route.from * 3, previous = 0, begun = false;
  for (let i = 0; i < controls.length; i += 3) {
    const b = controls[i], c = controls[i + 1], d = controls[i + 2];
    const end = fractions[i / 3];
    if (end > from && previous < to) {
      const low = Math.max(0, (from - previous) / (end - previous));
      const high = Math.min(1, (to - previous) / (end - previous));
      if (low === 0 && high === 1) {
        if (!begun) path.moveTo(screen[a], screen[a + 1]);
        path.bezierCurveTo(screen[b], screen[b + 1], screen[c], screen[c + 1], screen[d], screen[d + 1]);
      } else {
        const ax = screen[a], bx = screen[b], cx = screen[c], dx = screen[d];
        const ay = screen[a + 1], by = screen[b + 1], cy = screen[c + 1], dy = screen[d + 1];
        const x0 = curvePoint(ax, bx, cx, dx, low), x1 = curvePoint(ax, bx, cx, dx, high);
        const y0 = curvePoint(ay, by, cy, dy, low), y1 = curvePoint(ay, by, cy, dy, high);
        const span = high - low;
        if (!begun) path.moveTo(x0, y0);
        path.bezierCurveTo(x0 + span * curveTangent(ax, bx, cx, dx, low),
          y0 + span * curveTangent(ay, by, cy, dy, low),
          x1 - span * curveTangent(ax, bx, cx, dx, high),
          y1 - span * curveTangent(ay, by, cy, dy, high), x1, y1);
      }
      begun = true;
    }
    if (end >= to) break;
    a = d;
    previous = end;
  }
}

function rootCurve(start, end) {
  const [x, y, z] = end;
  const bend = .14;
  return [[start, [.28 * x - bend * y, .28 * y + bend * x, .28 * z],
    [.73 * x - bend * y, .73 * y + bend * x, .73 * z], end]];
}

export function createHomeAtlasScene(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return null;

  const network = window.AtlasUniverseNetwork;
  const camera = window.AtlasUniverseCamera;
  const layout = window.AtlasUniverseLayout;
  const {ink, yellow} = window.AtlasPalette.colors;
  const points = network.points.map(([id, x, y, z]) => ({id, x, y, z}));
  // The overview's root has a fixed position and is stored separately from the particles.
  const root = points.length;
  points.push({id: "math", x: 0, y: 0, z: 0});
  const coordinates = points.flatMap(({x, y, z}) => [x, y, z]);
  const landmarks = points.map(({id}) => id.startsWith("d:"));
  const addControl = point => {
    const offset = coordinates.length;
    coordinates.push(...point);
    return offset;
  };
  function makeRoute(from, to, classification = false) {
    const a = points[from], b = points[to];
    const rootLink = from === root;
    const majorBranch = classification && /^(?:d|b|course|r):/.test(b.id);
    const segments = rootLink ? rootCurve([a.x, a.y, a.z], [b.x, b.y, b.z]) :
      layout.arc(a, b, {source: a.id, target: b.id, family: classification ? "taxonomy" : undefined});
    let length = 0;
    const lengths = segments.map(([start, first, second, end]) => {
      length += Math.max(.01, (distanceBetween(start, end) + distanceBetween(start, first) +
        distanceBetween(first, second) + distanceBetween(second, end)) / 2);
      return length;
    });
    return {
      from, to, classification, majorBranch, rootLink, fractions: lengths.map(stop => stop / length),
      delay: classification ? layout.hash(b.id) % (majorBranch ? 120 : 340) : 0,
      travel: Math.round((125 + length * 1.18) * (classification ? 1.18 : 1)),
      controls: segments.flatMap(([, first, second, end], index) => [
        addControl(first), addControl(second), index === segments.length - 1 ? to * 3 : addControl(end)
      ])
    };
  }
  const routes = network.paths.map(([from, to]) => makeRoute(from, to));
  const overviewEnd = coordinates.length;
  let world = Float32Array.from(coordinates), screen = new Float32Array(overviewEnd);
  let propagation;

  function prepareWave() {
    if (propagation) return;
    const branches = network.openingParents.map((from, to) => makeRoute(from, to, true));
    propagation = planHomeAtlasWave([...routes, ...branches], points.length, root);
    world = Float32Array.from(coordinates);
    screen = new Float32Array(world.length);
  }

  function draw({width, height, x = width / 2, y = height / 2, radius, yaw, pitch, wave = 1, detail = 1}) {
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.65);
    const pixelWidth = Math.round(width * dpr), pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    const {right, down, toward} = camera.view({x: 0, y: 0, z: 0, yaw, pitch, zoom: 1}, width, height, layout.overviewBounds);
    const distance = 1550, focal = distance * radius / 500;

    const spreading = wave < 1 && propagation;
    const clock = spreading ? wave * propagation.duration : Infinity;
    const limit = spreading ? world.length : overviewEnd;
    for (let i = 0; i < limit; i += 3) {
      const a = world[i], b = world[i + 1], c = world[i + 2];
      const front = toward[0] * a + toward[1] * b + toward[2] * c;
      const scale = focal / (distance - front);
      screen[i] = x + (right[0] * a + right[2] * c) * scale;
      screen[i + 1] = y + (down[0] * a + down[1] * b + down[2] * c) * scale;
      screen[i + 2] = front;
    }

    const stars = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    const dotSize = radius > 260 ? .8 : .62;
    for (let i = 0; i < points.length; i++) {
      const age = spreading ? clock - propagation.arrivals[i] : Infinity;
      if (age < 0 || i === root) continue;
      const offset = i * 3, px = screen[offset], py = screen[offset + 1];
      if (px < -4 || px > width + 4 || py < -4 || py > height + 4) continue;
      const front = screen[offset + 2];
      const bright = landmarks[i] || age < nodeAccentTime;
      const group = bright ? 3 : front > 185 ? 2 : front > -45 ? 1 : 0;
      const size = landmarks[i] ? 2.25 : dotSize + (bright ? .3 : group === 2 ? .18 : 0);
      stars[group].moveTo(px + size, py);
      stars[group].arc(px, py, size, 0, Math.PI * 2);
    }

    const edges = [new Path2D(), new Path2D(), new Path2D()];
    const branchTrails = new Path2D(), rootTrails = new Path2D();
    const fineTips = new Path2D(), highlights = new Path2D();
    const edgeLayer = ({from, to}, index) => index % 3 ? edges[0] :
      edges[screen[from * 3 + 2] + screen[to * 3 + 2] > 60 ? 2 : 1];

    if (spreading) {
      propagation.scheduled.forEach(({route, reversed, departure, travel}, index) => {
        const progress = clock - departure;
        if (progress <= 0) return;
        const head = clampFraction(progress / travel);
        const pulse = route.classification && !route.majorBranch ? pulseTime * .53 : pulseTime;
        const tail = clampFraction((progress - pulse) / travel);
        if (!route.classification) {
          trace(edgeLayer(route, index), screen, route, reversed ? 1 - head : 0, reversed ? 1 : head);
        } else if (route.rootLink) {
          trace(rootTrails, screen, route, 0, head);
        } else {
          const wake = clampFraction((progress - pulseTime * 2) / travel);
          if (head > wake) trace(branchTrails, screen, route,
            reversed ? 1 - head : wake, reversed ? 1 - wake : head);
        }
        if (head > tail) {
          const trail = route.classification && !route.majorBranch ? fineTips : highlights;
          trace(trail, screen, route,
            reversed ? 1 - head : tail, reversed ? 1 - tail : head);
        }
      });
    } else {
      routes.forEach((route, index) => {
        if (detail > 0 || index % 3 === 0) trace(edgeLayer(route, index), screen, route);
      });
    }

    function stroke(path, color, alpha, width) {
      context.strokeStyle = color;
      context.globalAlpha = alpha;
      context.lineWidth = width;
      context.stroke(path);
    }
    context.lineCap = "round";
    if (detail > 0) stroke(edges[0], ink, .13 * detail, .64);
    stroke(edges[1], ink, .2, .64);
    stroke(edges[2], ink, .37, .9);
    if (spreading) {
      stroke(rootTrails, ink, .34 * clampFraction((1 - wave) * 5), .88);
      stroke(branchTrails, ink, .15, .75);
      stroke(fineTips, yellow, .68, .72);
      stroke(highlights, yellow, .95, 1.25);
    }

    const opacities = [.28, .46, .76, .95];
    stars.forEach((path, i) => {
      context.fillStyle = i === 3 ? yellow : ink;
      context.globalAlpha = opacities[i];
      context.fill(path);
    });
    context.globalAlpha = 1;
    context.fillStyle = yellow;
    context.strokeStyle = ink;
    context.lineWidth = .85;
    context.beginPath();
    context.arc(x, y, 2.6 + 4.4 * (1 - wave), 0, Math.PI * 2);
    context.fill();
    context.stroke();
  }

  return {draw, prepareWave, angles: camera.initialAngles};
}

(() => {
  "use strict";
  const near = 12, far = 30000;
  const zoomRange = [0.4, 11.5];
  const initialAngles = {yaw: -0.32, pitch: 0.19};
  const farSideInk = [-240, 315, .18];
  const clamp = (n, lower, upper) => Math.min(upper, Math.max(lower, n));
  const dot = (axis, x, y, z) => axis[0] * x + axis[1] * y + axis[2] * z;

  function normalizeAngle(angle) {
    const turn = Math.PI * 2;
    return ((angle + Math.PI) % turn + turn) % turn - Math.PI;
  }

  function shortestAngle(from, to) {
    return normalizeAngle(to - from);
  }

  function aimAngles(point, fallback = initialAngles) {
    if (!point) return {...fallback};
    const {x, y, z} = point;
    const horiz = Math.hypot(x, z);
    if (horiz < 18 && Math.abs(y) < 18) return {...fallback};
    // Choose yaw/pitch so the vector from origin toward `point` faces the camera softly.
    const yaw = normalizeAngle(Math.atan2(-x, z) - 0.18);
    const pitch = clamp(Math.atan2(y, Math.max(60, horiz)) * 0.55 + 0.12, -0.78, 0.78);
    return {yaw, pitch};
  }

  function view(camera, width, height, bounds) {
    const {x, y, z, yaw, pitch, zoom} = camera;
    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    const focal = height / (2 * Math.tan(Math.PI / 7.6));
    const fitDistance = focal * Math.max(bounds.w / width, bounds.h / height) * 1.02;
    return {
      right: [cosY, 0, sinY],
      down: [sinY * sinP, cosP, -cosY * sinP],
      toward: [-sinY * cosP, sinP, cosY * cosP],
      target: [x, y, z], distance: fitDistance / zoom, fitDistance, focal, width, height, near, far,
      clip: [2 * focal / width, 2 * focal / height, (far + near) / (far - near), -2 * far * near / (far - near)]
    };
  }

  function coordinates(frame, x, y, z) {
    x -= frame.target[0];
    y -= frame.target[1];
    z -= frame.target[2];
    return [dot(frame.right, x, y, z), dot(frame.down, x, y, z), dot(frame.toward, x, y, z)];
  }

  function depthOpacity(front) {
    const [back, face, floor] = farSideInk;
    const t = clamp((front - back) / (face - back), 0, 1);
    return floor + (1 - floor) * t * t * (3 - 2 * t);
  }

  function project(frame, x, y, z) {
    const [u, v, front] = coordinates(frame, x, y, z);
    const depth = frame.distance - front;
    if (depth <= near || depth >= far) return null;
    const scale = frame.focal / depth;
    return [frame.width / 2 + u * scale, frame.height / 2 + v * scale, depth];
  }

  function inTargetPlane(frame, x, y, unitsPerPixel = frame.distance / frame.focal) {
    return frame.target.map((value, axis) => value + unitsPerPixel * (x * frame.right[axis] + y * frame.down[axis]));
  }

  function setTarget(camera, [x, y, z]) {
    camera.x = x;
    camera.y = y;
    camera.z = z;
  }

  function pan(camera, frame, dx, dy) {
    setTarget(camera, inTargetPlane(frame, dx, dy));
  }

  function orbit(camera, dx, dy) {
    camera.yaw = normalizeAngle(camera.yaw + dx * 0.006);
    camera.pitch = clamp(camera.pitch + dy * 0.006, -Math.PI / 2 + 0.06, Math.PI / 2 - 0.06);
  }

  function zoomAt(camera, frame, multiplier, pointer) {
    const next = clamp(camera.zoom * multiplier, ...zoomRange);
    if (pointer) {
      const units = frame.distance / frame.focal * (1 - camera.zoom / next);
      setTarget(camera, inTargetPlane(frame, pointer.x - frame.width / 2, pointer.y - frame.height / 2, units));
    }
    camera.zoom = next;
  }

  function fitPoints(camera, points, width, height, bounds, orbitToCenter = true) {
    const limits = key => [Math.min(...points.map(p => p[key])), Math.max(...points.map(p => p[key]))];
    const center = key => limits(key).reduce((a, b) => a + b) / 2;
    const target = {x: center("x"), y: center("y"), z: center("z")};
    const angles = orbitToCenter ? aimAngles(target, {yaw: camera.yaw, pitch: camera.pitch}) : {yaw: camera.yaw, pitch: camera.pitch};
    const frame = view({...camera, ...target, ...angles}, width, height, bounds);
    const marginX = width * 0.34, marginY = height * 0.32;
    let distance = near + 36;
    for (const point of points) {
      const [x, y, front] = coordinates(frame, point.x, point.y, point.z);
      distance = Math.max(distance, front + Math.max(near + 36, Math.abs(x) * frame.focal / marginX,
        Math.abs(y) * frame.focal / marginY));
    }
    return {...target, ...angles, zoom: clamp(frame.fitDistance / distance, zoomRange[0], 3.4)};
  }

  window.AtlasUniverseCamera = {
    view, project, inTargetPlane, initialAngles, farSideInk, depthOpacity,
    pan, orbit, zoomAt, fitPoints, normalizeAngle, shortestAngle, aimAngles
  };
})();

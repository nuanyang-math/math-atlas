(() => {
  "use strict";
  const perspective = `
    uniform vec3 uTarget, uRight, uDown, uToward;
    uniform vec4 uLens;
    uniform float uDistance;

    vec4 project(vec3 position) {
      vec3 relative = position - uTarget;
      float depth = uDistance - dot(uToward, relative);
      return vec4(dot(uRight, relative) * uLens.x, -dot(uDown, relative) * uLens.y,
                  depth * uLens.z + uLens.w, depth);
    }
  `;
  const starVertex = `#version 300 es
    precision highp float;
    layout(location=0) in vec3 aPosition;
    layout(location=1) in vec4 aColor;
    layout(location=2) in vec3 aStyle;
    uniform float uPixelRatio, uPointLimit, uFocal;
    out vec4 vColor;
    out vec3 vStyle;
    out float vDepth, vExtent, vWorldRadius;
    ${perspective}

    void main() {
      gl_Position = project(aPosition);
      vDepth = gl_Position.w;
      vWorldRadius = aStyle.x * vDepth / uFocal;
      float haloPad = aStyle.z > 0.0 ? 5.2 : 1.05;
      float radius = aStyle.x + haloPad;
      gl_PointSize = clamp(2.0 * radius * uPixelRatio, 1.0, uPointLimit);
      vExtent = gl_PointSize / (2.0 * uPixelRatio);
      vColor = aColor;
      vStyle = aStyle;
    }
  `;
  const starFragment = `#version 300 es
    precision highp float;
    uniform vec4 uLens;
    uniform vec3 uInk;
    uniform float uDark;
    in vec4 vColor;
    in vec3 vStyle;
    in float vDepth, vExtent, vWorldRadius;
    out vec4 pixel;

    void main() {
      vec2 p = (gl_PointCoord * 2.0 - 1.0) * (vExtent / max(0.001, vStyle.x));
      float r = length(p);
      float shape = r;
      if (vStyle.y == 1.0) shape = abs(p.x) + abs(p.y);
      if (vStyle.y == 2.0) shape = max(abs(p.x), abs(p.y)) * 1.32;
      float coverage = clamp((1.0 - shape) * vStyle.x + 0.5, 0.0, 1.0);
      if (vStyle.y == 3.0) coverage *= smoothstep(0.46, 0.80, r);

      float ringDist = abs((r - 1.0) * vStyle.x - 2.35);
      float ring = clamp(1.0 - ringDist * 0.85, 0.0, 1.0) * vStyle.z;
      float glow = exp(-max(0.0, r - 0.85) * 1.55) * vStyle.z * (uDark > 0.5 ? 0.52 : 0.22);

      vec3 ringInk = uDark > 0.5 ? mix(vColor.rgb, vec3(0.965, 0.765, 0.141), 0.72) : uInk;
      vec3 baseRgb = vColor.rgb;
      if (uDark > 0.5 && vStyle.y != 3.0 && r < 0.72) {
        baseRgb = mix(baseRgb, vec3(1.0), (1.0 - r / 0.72) * 0.22);
      }
      vec3 finalRgb = ring > coverage ? ringInk : baseRgb;
      float totalAlpha = max(max(coverage, ring), glow);
      if (totalAlpha < 0.03) discard;

      float front = sqrt(max(0.0, 1.0 - min(1.0, r * r)));
      pixel = vec4(finalRgb, totalAlpha * vColor.a);
      float surfaceDepth = max(0.1, vDepth - vWorldRadius * front);
      gl_FragDepth = clamp(0.5 + 0.5 * (uLens.z + uLens.w / surfaceDepth), 0.0, 1.0);
    }
  `;
  const edgeVertex = `#version 300 es
    precision highp float;
    layout(location=0) in vec3 aSource;
    layout(location=1) in vec3 aFirst;
    layout(location=2) in vec3 aSecond;
    layout(location=3) in vec3 aTarget;
    layout(location=4) in vec4 aStroke;
    layout(location=5) in vec3 aStyle;
    uniform vec2 uViewport;
    uniform float uStep, uPixelRatio, uOverviewFade;
    uniform vec3 uFarSideInk;
    out vec4 vColor;
    out float vAcross, vHalfWidth, vT, vPulse;
    ${perspective}

    void main() {
      float t = min(1.0, float(gl_VertexID / 2) * uStep);
      float side = float(gl_VertexID % 2) * 2.0 - 1.0;
      vec3 left = mix(mix(aSource, aFirst, t), mix(aFirst, aSecond, t), t);
      vec3 right = mix(mix(aFirst, aSecond, t), mix(aSecond, aTarget, t), t);
      vec3 position = mix(left, right, t);
      vec4 clip = project(position);
      vec3 tangent = right - left;
      vec2 tangentXY = vec2(dot(uRight, tangent) * uLens.x, -dot(uDown, tangent) * uLens.y);
      float depthChange = -dot(uToward, tangent);
      vec2 screenTangent = (tangentXY * clip.w - clip.xy * depthChange) * uViewport;
      float span = length(screenTangent);
      vec2 normal = span > 0.0001 ? vec2(-screenTangent.y, screenTangent.x) / span : vec2(0.0, 1.0);
      vHalfWidth = 0.5 * aStyle.x;
      vAcross = side * (vHalfWidth + 0.65 / uPixelRatio);
      clip.xy += normal * vAcross * 2.0 / uViewport * clip.w;
      gl_Position = clip;
      vColor = aStroke;
      vT = t;
      vPulse = aStyle.z;
      float facing = smoothstep(uFarSideInk.x, uFarSideInk.y, dot(uToward, position));
      vColor.a *= mix(1.0, mix(uFarSideInk.z, 1.0, facing), aStyle.y * uOverviewFade);
    }
  `;
  const edgeFragment = `#version 300 es
    precision highp float;
    in vec4 vColor;
    in float vAcross, vHalfWidth, vT, vPulse;
    uniform float uPixelRatio, uTime, uDark;
    out vec4 pixel;

    void main() {
      float coverage = clamp((vHalfWidth - abs(vAcross)) * uPixelRatio + 0.5, 0.0, 1.0);
      vec3 rgb = vColor.rgb;
      float alpha = vColor.a * coverage;
      if (vPulse > 0.5) {
        float wave = pow(0.5 + 0.5 * sin(vT * 9.5 - uTime * 4.2), 4.0);
        vec3 pulseColor = uDark > 0.5 ? vec3(1.0, 0.94, 0.66) : vec3(0.965, 0.765, 0.141);
        rgb = mix(rgb, pulseColor, wave * 0.72);
        alpha = clamp(alpha * (0.86 + wave * 0.42), 0.0, 1.0);
      }
      pixel = vec4(rgb * alpha, alpha);
    }
  `;

  function compile(gl, kind, source) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(message);
    }
    return shader;
  }

  function pipeline(gl, vertex, fragment, sizes, instanced = false) {
    const vert = compile(gl, gl.VERTEX_SHADER, vertex), frag = compile(gl, gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram();
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));

    const buffer = gl.createBuffer(), vao = gl.createVertexArray();
    const stride = sizes.reduce((a, b) => a + b, 0);
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    let offset = 0;
    sizes.forEach((size, index) => {
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, size, gl.FLOAT, false, stride * 4, offset * 4);
      if (instanced) gl.vertexAttribDivisor(index, 1);
      offset += size;
    });
    gl.bindVertexArray(null);

    const uniforms = new Map();
    const uniform = name => {
      if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(program, name));
      return uniforms.get(name);
    };
    function use(frame) {
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform3fv(uniform("uTarget"), frame.target);
      gl.uniform3fv(uniform("uRight"), frame.right);
      gl.uniform3fv(uniform("uDown"), frame.down);
      gl.uniform3fv(uniform("uToward"), frame.toward);
      gl.uniform4fv(uniform("uLens"), frame.clip);
      gl.uniform1f(uniform("uDistance"), frame.distance);
    }
    function upload(data, length, usage) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, usage, 0, length);
    }
    return {use, upload, uniform, stride};
  }

  function create(canvas, handlers = {}) {
    const gl = canvas.getContext("webgl2", {alpha: true, antialias: true, depth: true, preserveDrawingBuffer: true});
    if (!gl) return null;
    const colors = new Map();
    let stars = null, edges = null, maxSize = 64;
    let starData = new Float32Array(0), edgeData = new Float32Array(0), edgeCount = 0, pulsing = false;
    let lastLines = null, lost = gl.isContextLost();
    function color(hex) {
      if (!colors.has(hex)) {
        const clean = (hex || "#1A429A").trim();
        const value = Number.parseInt(clean.slice(1), 16);
        if (Number.isNaN(value)) colors.set(hex, [0.1, 0.26, 0.6]);
        else colors.set(hex, [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255]);
      }
      return colors.get(hex);
    }
    function initPipelines() {
      stars = pipeline(gl, starVertex, starFragment, [3, 4, 3]);
      edges = pipeline(gl, edgeVertex, edgeFragment, [3, 3, 3, 3, 4, 3], true);
      maxSize = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1] || 64;
      gl.clearColor(0, 0, 0, 0);
      gl.enable(gl.BLEND);
      gl.depthFunc(gl.LEQUAL);
    }
    initPipelines();
    function setEdges(lines) {
      lastLines = lines;
      edgeCount = lines.reduce((sum, line) => sum + line.curves.length, 0);
      pulsing = false;
      if (!edgeCount || lost || gl.isContextLost()) return;
      const length = edgeCount * edges.stride;
      if (edgeData.length < length) edgeData = new Float32Array(length * 2);
      let index = 0;
      for (const line of lines) {
        const stroke = color(line.stroke);
        const pulseFlag = line.pulse ? 1 : 0;
        if (pulseFlag) pulsing = true;
        for (const curve of line.curves) {
          for (const point of curve) { edgeData.set(point, index); index += 3; }
          edgeData.set(stroke, index); index += 3;
          edgeData[index++] = line.alpha;
          edgeData[index++] = line.width;
          edgeData[index++] = Number(line.fade);
          edgeData[index++] = pulseFlag;
        }
      }
      edges.upload(edgeData, length, gl.DYNAMIC_DRAW);
    }
    function draw(frame, pixelRatio, points, lite, ink, fade, timeSec = 0, isDark = true) {
      if (lost || gl.isContextLost() || !stars || !edges) return false;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.depthMask(true);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (edgeCount) {
        const segments = lite ? 6 : 12;
        edges.use(frame);
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(false);
        gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform2f(edges.uniform("uViewport"), frame.width, frame.height);
        gl.uniform1f(edges.uniform("uPixelRatio"), pixelRatio);
        gl.uniform1f(edges.uniform("uStep"), 1 / segments);
        gl.uniform1f(edges.uniform("uOverviewFade"), fade);
        gl.uniform1f(edges.uniform("uTime"), timeSec);
        gl.uniform1f(edges.uniform("uDark"), isDark ? 1 : 0);
        gl.uniform3fv(edges.uniform("uFarSideInk"), AtlasUniverseCamera.farSideInk);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 2 * (segments + 1), edgeCount);
        gl.depthMask(true);
      }
      const length = points.length * stars.stride;
      if (length) {
        if (starData.length < length) starData = new Float32Array(length * 2);
        let index = 0;
        for (const point of points) {
          starData.set(point.world, index); index += 3;
          starData.set(color(point.sphereColor), index); index += 3;
          starData[index++] = point.alpha;
          starData[index++] = point.r;
          starData[index++] = point.shape;
          starData[index++] = point.ring;
        }
        stars.upload(starData, length, gl.STREAM_DRAW);
        stars.use(frame);
        gl.uniform1f(stars.uniform("uPixelRatio"), pixelRatio);
        gl.uniform1f(stars.uniform("uPointLimit"), maxSize);
        gl.uniform1f(stars.uniform("uFocal"), frame.focal);
        gl.uniform1f(stars.uniform("uDark"), isDark ? 1 : 0);
        gl.uniform3fv(stars.uniform("uInk"), color(ink));
        gl.enable(gl.DEPTH_TEST);
        gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.drawArrays(gl.POINTS, 0, points.length);
      }
      gl.bindVertexArray(null);
      return true;
    }
    const onContextLost = event => {
      event.preventDefault();
      lost = true;
      handlers.onLost?.();
    };
    const onContextRestored = () => {
      try {
        initPipelines();
        lost = false;
        if (lastLines) setEdges(lastLines);
        handlers.onRestored?.();
      } catch (err) {
        lost = true;
        console.warn("WebGL2 上下文恢复失败，继续使用 2D 透视降级渲染。", err);
      }
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    const dispose = () => {
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
    };
    return {draw, setEdges, hasPulse: () => !lost && pulsing, isLost: () => lost || gl.isContextLost(), dispose};
  }

  window.AtlasUniverseWebGL = {create};
})();

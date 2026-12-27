"use strict";

(function () {
  const figure = document.getElementById("figure");
  const result = document.getElementById("result");
  const ink = "var(--ink)";
  const axis = "var(--plot-axis)";
  const faded = "var(--plot-faded)";
  const secondary = "var(--plot-secondary)";
  const amber = "var(--plot-amber)";
  const count = 32;
  const svgNS = "http://www.w3.org/2000/svg";
  const math = tex => "\\(" + tex + "\\)";
  const fraction = (a, b) => "\\frac{" + a + "}{" + b + "}";
  figure.setAttribute("aria-describedby", result.id);

  function shape(tag, attributes) {
    const el = document.createElementNS(svgNS, tag);
    Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
    figure.appendChild(el);
    return el;
  }

  function line(x1, y1, x2, y2, color = axis, width = 1.5, dashed = false) {
    const el = shape("line", {x1, y1, x2, y2, stroke: color, "stroke-width": width});
    if (dashed) el.setAttribute("stroke-dasharray", "4 4");
  }

  function dot(x, y, radius, color, open = false) {
    shape("circle", {cx: x, cy: y, r: radius, stroke: color, "stroke-width": 2, fill: open ? "var(--surface)" : color});
  }

  function label(x, y, content, anchor = "middle") {
    if (content === "") return;
    shape("text", {x, y, "text-anchor": anchor}).textContent = math(content);
  }

  function finish(description) {
    result.textContent = description;
  }

  function drawMonotone() {
    const step = Number(document.getElementById("step").value);
    document.getElementById("step-value").textContent = math(step);
    const px = v => 45 + 230 * v;
    const term = n => 2 - 2 ** (1 - n);
    figure.replaceChildren();
    line(25, 115, 535, 115);
    [0, 1, 2].forEach(v => {line(px(v), 110, px(v), 123); label(px(v), 148, v);});
    line(px(2), 30, px(2), 110, ink, 1.5, true);
    for (let k = 0; k < step; k++) dot(px(term(k)), 100, 4, faded);
    line(px(0), 100, px(term(step)), 100, ink, 2);
    dot(px(term(step)), 100, 7, ink);
    const pointLabel = "x_{" + step + "}";
    label(px(term(step)), 76, pointLabel, step > 4 ? "end" : "middle");
    const denominator = 2 ** Math.max(0, step - 1);
    const reached = step < 2 ? term(step) : fraction(2 * denominator - 1, denominator);
    const gap = step < 2 ? 2 - term(step) : fraction(1, denominator);
    finish("第 " + math(step) + " 步得到 " + math(reached) + "，到 \\(2\\) 还差 " + math(gap) + "。");
  }

  function drawCauchy() {
    const epsilon = Number(document.getElementById("epsilon").value);
    const N = Math.floor(2 / epsilon) + 1;
    const px = n => 43 + (n - 1) * 15.5;
    const py = x => 98 - (x - 3) * 64;
    figure.replaceChildren();
    shape("rect", {x: px(N) - 3, y: py(3 + 1/N), width: 528 - px(N), height: 128/N, fill: "var(--pale)"});
    line(30, py(3), 530, py(3), axis, 1.3, true);
    line(35, 165, 535, 165);
    label(19, py(3) + 5, "3");
    [1, 8, 16, 24, 32].forEach(n => label(px(n), 184, n));
    line(px(N), 34, px(N), 163, ink, 1.2, true);
    label(px(N), 24, "N = " + N);
    for (let n = 1; n <= count; n++) dot(px(n), py(3 + (-1) ** n / n), 3.6, n >= N ? ink : faded);
    finish("取 " + math("N = " + N) + "。从第 " + math(N) + " 项起，任意两项的距离都不超过 " +
      math(fraction(2, N)) + "，严格小于所选的 \\(\\varepsilon\\)。");
  }

  function drawSubsequence() {
    const choice = document.querySelector('input[name="parity"]:checked').value;
    const px = n => 40 + (n - 1) * 18;
    const py = v => 95 - v * 42;
    figure.replaceChildren();
    [-1, 1].forEach(v => {line(30, py(v), 538, py(v), axis, 1.1, true); label(17, py(v) + 5, v);});
    line(30, 161, 538, 161);
    [1, 8, 16, 24, 28].forEach(n => label(px(n), 183, n));
    for (let n = 1; n <= 28; n++) {
      const selected = choice === "all" || (n % 2 === 0 ? choice === "even" : choice === "odd");
      dot(px(n), py((-1) ** n + 1 / n), selected ? 4 : 2.5, selected ? ink : faded);
    }
    const readings = {
      all: "全部项在两条支线之间往返，原数列没有极限。",
      even: "保留第 \\(2,4,6,\\ldots\\) 项。它们都大于 \\(1\\)，分别与 \\(1\\) 相距 \\(\\frac{1}{2},\\frac{1}{4},\\frac{1}{6},\\ldots\\)，因此趋于 \\(1\\)。",
      odd: "保留第 \\(1,3,5,\\ldots\\) 项。它们都大于 \\(-1\\)，随着项号增大，逐渐趋于 \\(-1\\)。"
    };
    finish(readings[choice]);
  }

  function drawCovering() {
    const n = Number(document.getElementById("cover-index").value);
    document.getElementById("cover-value").textContent = math(n);
    const px = x => 120 + 315 * x;
    figure.replaceChildren();
    function row(left, right, y, name, color, open) {
      label(13, y + 5, name, "start");
      line(px(left), y, px(right), y, color, 4);
      dot(px(left), y, 5, color, open);
      dot(px(right), y, 5, color, open);
    }
    row(-0.25, 0.5, 45, "A", ink, true);
    row(1/n, 1.25, 90, "B_{" + n + "}", secondary, true);
    row(0, 1, 141, "", ink, false);
    [0, 0.5, 1].forEach((v, i) => label(px(v), 172, ["0", fraction(1, 2), "1"][i]));
    if (n === 1) line(px(0.5), 131, px(1), 131, amber, 3);
    if (n === 2) dot(px(0.5), 141, 6, amber, true);
    const feedback = n === 1 ? "还未盖住。\\(\\left[\\frac{1}{2},1\\right]\\) 中的每一点都落在两个开区间以外。" :
      n === 2 ? "还差一个点。\\(\\frac{1}{2}\\) 同时是 \\(A\\) 的右端和 \\(B_{2}\\) 的左端，两个开区间都不包含它。" :
      "已经盖住。" + math(fraction(1, n) + " < \\frac{1}{2}") + "，两开区间有重叠。\\(0\\) 落在 \\(A\\) 中，\\(1\\) 落在 " + math("B_{" + n + "}") + " 中。";
    finish(feedback);
  }

  const drawings = {
    monotone: drawMonotone,
    cauchy: drawCauchy,
    subsequence: drawSubsequence,
    covering: drawCovering
  };
  const draw = drawings[figure.dataset.figure];
  document.querySelectorAll(".theorem-controls input, .theorem-controls select").forEach(control => {
    control.addEventListener(control.type === "range" ? "input" : "change", draw);
  });
  draw();
})();

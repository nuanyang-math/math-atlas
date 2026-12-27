(() => {
  "use strict";

  if (document.body.dataset.concept !== "cauchy-sequence") return;
  const math = expression => "\\(" + expression + "\\)";
  const ratio = (top, bottom) => "\\frac{" + top + "}{" + bottom + "}";
  const byId = id => document.getElementById(id);
  if (!byId("question") || byId("cv-gathering")) return;

  function makeFigure(id, title) {
    const figure = document.createElement("figure");
    figure.id = id;
    figure.className = "cv-figure";
    const heading = document.createElement("div");
    heading.className = "cv-title";
    heading.textContent = title;
    const drawing = document.createElement("div");
    drawing.className = "cv-drawing";
    const caption = document.createElement("figcaption");
    figure.append(heading, drawing, caption);
    return {figure, heading, drawing, caption};
  }

  function svg(content, height, description) {
    return '<svg viewBox="0 0 400 ' + height + '" role="img" aria-label="' + description + '">' + content + '</svg>';
  }

  function line(x1, y1, x2, y2, type = "axis") {
    return '<line class="cv-' + type + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  }

  function point(x, y, radius = 3.5, type = "dot") {
    return '<circle class="cv-' + type + '" cx="' + x + '" cy="' + y + '" r="' + radius + '"/>';
  }

  function text(x, y, label, anchor = "middle") {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '">' + math(label) + '</text>';
  }

  function band(left, top, width, height) {
    return '<rect class="cv-band" x="' + left + '" y="' + top + '" width="' + width + '" height="' + height + '"/>';
  }

  function drawGathering() {
    const card = makeFigure("cv-gathering", "把数列项放在同一把尺上");
    const x = value => 93 + value * 275;
    let chart = "";
    [[1, 4, 34], [8, 11, 78]].forEach(([first, last, y]) => {
      chart += text(0, y + 4, "\\text{第 }" + first + "\\text{ 至 }" + last + "\\text{ 项}", "start");
      chart += line(x(0), y, x(1), y);
      for (let n = first; n <= last; n++) chart += point(x(1 / n), y, first === 1 ? 4 : 2.6);
    });
    for (const v of [0, 0.5, 1]) {
      chart += line(x(v), 83, x(v), 88);
      chart += text(x(v), 106, v === 0.5 ? ratio(1,2) : String(v));
    }
    card.drawing.innerHTML = svg(chart, 114, "同尺度比较 1/n 的第 1 至 4 项和第 8 至 11 项。后一组在零的右侧聚得更近。");
    card.caption.textContent = "以 \\(\\frac{1}{n}\\) 为例，早期四项从 \\(\\frac{1}{4}\\) 跨到 \\(1\\)。第 \\(8\\) 至 \\(11\\) 项则全部挤在 \\(\\left[\\frac{1}{11},\\frac{1}{8}\\right]\\)。";
    byId("question").append(card.figure);
  }

  function reducedFraction(top, bottom) {
    let a = top;
    let b = bottom;
    while (b) [a, b] = [b, a % b];
    return bottom === a ? String(top / a) : ratio(top / a, bottom / a);
  }

  function connectComparison() {
    const card = makeFigure("cv-comparison", "比较两项的距离与允许误差");
    byId("experiment").querySelector(".lab-workspace").after(card.figure);
    const update = () => {
      const k = Number(byId("tolerance").value);
      const n = Number(byId("adjust").value);
      const fails = n < k;
      const j = fails ? Math.ceil(k * n / (k - n)) : null;
      const top = fails ? j - n : 1;
      const bottom = fails ? n * j : n;
      const measurement = reducedFraction(top, bottom);
      const epsilon = ratio(1,k);
      const length = value => 167 * value / Math.max(1 / k, top / bottom);
      const start = 108;
      const endTolerance = start + length(1 / k);
      const endSample = start + length(top / bottom);
      let chart = line(start, 12, start, 80);
      chart += text(0, 30, "\\text{允许误差 }\\varepsilon", "start");
      chart += line(start, 26, endTolerance, 26, "threshold");
      chart += line(endTolerance, 20, endTolerance, 32, "threshold");
      chart += text(endTolerance + 10, 31, epsilon, "start");
      chart += text(0, 69, fails ? "\\text{反例两项距离}" : "\\text{尾项距离上界}", "start");
      chart += line(start, 64, endSample, 64, fails ? "failure" : "success");
      chart += point(endSample, 64, 4.2, fails ? "bad-dot" : "open");
      chart += text(endSample + 10, 69, measurement, "start");
      const relation = top * k === bottom ? "等于" : "超过";
      const detail = fails
        ? "第 " + math(n) + "、" + math(j) + " 项相距 " + math(measurement) + "，" + relation + "误差 " + math(epsilon) + "。这一对已能否决起点。"
        : "所有尾项都在 " + math("\\left(0," + ratio(1,n) + "\\right]") + " 中，两项距离严格小于 " + math(measurement) + "。空心端点表示该上界取不到。" +
          (n === k ? "即使上界等于误差，每一对仍能通过。" : "");
      card.drawing.innerHTML = svg(chart, 86, fails ? "黄色实心端点标出反例两项的实测距离。" : "空心端点标出尾项距离可逼近的上界。");
      card.caption.textContent = detail;
    };
    const controls = byId("experiment").querySelector(".adjust-box");
    controls.addEventListener("input", update);
    controls.addEventListener("change", update);
    update();
  }

  function showQuantifiers() {
    const card = makeFigure("cv-order", "一个 " + math("\\varepsilon") + " 对应一次起点选择");
    const flow = document.createElement("div");
    flow.className = "cv-flow";
    const stages = [
      ["\\forall\\,\\varepsilon>0", "指定任意误差"],
      ["\\exists\\,N", "按误差选起点"],
      ["\\forall\\,m,n\\ge N", "检验任意两项"]
    ];
    for (const [symbol, explanation] of stages) {
      const cell = document.createElement("div");
      const formula = document.createElement("strong");
      const wording = document.createElement("span");
      formula.textContent = math(symbol);
      wording.textContent = explanation;
      cell.append(formula, wording);
      flow.append(cell);
    }
    card.drawing.append(flow);
    card.caption.textContent = "例如对 \\(\\frac{1}{n}\\)，给出 \\(\\varepsilon=\\frac{1}{5}\\) 后可以选 \\(N=5\\)。无论接下来挑哪两个大于或等于 \\(5\\) 的项号，这个起点都须有效。";
    byId("definition").querySelector(".theorem").after(card.figure);
  }

  function showEnvelope() {
    const card = makeFigure("cv-envelope", "正负两侧的包络如何收紧");
    const x = n => 26 + (n - 1) * 17;
    const y = a => 69 - 54 * a;
    const start = 4;
    const last = 21;
    let chart = band(x(start), y(1 / start), x(last) - x(start), y(-1 / start) - y(1 / start));
    chart += line(17, y(0), x(last) + 9, y(0));
    [1, -1].forEach(sign => {
      const coords = Array.from({length: last}, (_, i) => x(i + 1) + "," + y(sign / (i + 1))).join(" ");
      chart += '<polyline class="cv-envelope-line" points="' + coords + '"/>';
    });
    for (let n = 1; n <= last; n++) chart += point(x(n), y((-1) ** n / n), 3, n < start ? "muted-dot" : "dot");
    chart += line(x(start), 30, x(start), 107, "guide");
    chart += text(x(start), 19, "N = 4");
    chart += text(x(1), 141, "1") + text(x(11), 141, "11") + text(x(last), 141, "21");
    chart += text(393, 141, "n");
    card.drawing.innerHTML = svg(chart, 148, "点列在正负 1/n 两条包络之间。以 N 等于 4 为例，第 4 项以后的项都在负四分之一到正四分之一之间。");
    card.caption.textContent = "虚线分别连接 \\(\\frac{1}{n}\\) 和 \\(-\\frac{1}{n}\\)。取 \\(N=4\\)，第 \\(4\\) 项及以后都落在阴影带 \\(\\left[-\\frac{1}{4},\\frac{1}{4}\\right]\\) 中，带宽 \\(\\frac{2}{N}\\) 为任意两项的距离提供上界。";
    byId("reason").querySelector("p").after(card.figure);
  }

  function showCounterexample() {
    const card = makeFigure("cv-counterexample", "用同一纵向刻度比较振幅");
    const x = n => 96 + (n - 1) * 24;
    let chart = "";
    [[39, true], [107, false]].forEach(([baseline, shrinks]) => {
      chart += text(0, baseline + 5, shrinks ? ratio("(-1)^n","n") : "(-1)^n", "start");
      chart += line(x(1) - 3, baseline, x(12) + 12, baseline);
      for (let n = 1; n <= 12; n++) {
        const y = baseline - 22 * (-1) ** n / (shrinks ? n : 1);
        chart += line(x(n), baseline, x(n), y, "stem");
        chart += point(x(n), y, 3.2, shrinks ? "dot" : "bad-dot");
      }
    });
    chart += text(x(1), 152, "1") + text(x(6), 152, "6") + text(x(12), 152, "12") + text(392, 152, "n");
    card.drawing.innerHTML = svg(chart, 159, "上方的交错数列随项号增大向零收缩，下方的交错数列始终在负一和正一之间往返。");
    card.caption.textContent = "比较第 \\(8\\)、\\(9\\) 项。上图两点距离是 \\(\\frac{1}{8}+\\frac{1}{9}=\\frac{17}{72}\\)，下图距离是 \\(2\\)。继续增大项号，下图相邻点仍相距 \\(2\\)。";
    byId("boundary").querySelector("p").after(card.figure);
  }

  function showTransfer() {
    const card = makeFigure("cv-transfer", "把尾部放大到一条数轴上");
    const left = 40;
    const right = 357;
    const width = right - left;
    let chart = band(left, 44, width, 18);
    chart += line(16, 54, 385, 54);
    for (const factor of [1, 2, 3, 4, 6, 8, 12]) {
      chart += point(right - width / factor, 54, factor < 3 ? 4.5 : 3);
    }
    chart += point(right, 54, 5, "open");
    chart += text(left, 33, "b_N");
    chart += text(left, 87, "7-" + ratio(2,"N"), "start");
    chart += text(right, 87, "7");
    chart += line(left, 106, right, 106, "guide") + line(left, 101, left, 110) + line(right, 101, right, 110);
    chart += text((left + right) / 2, 126, ratio(2,"N"));
    card.drawing.innerHTML = svg(chart, 132, "从第 N 项起，最左点为 7 减 2/N，7 处为空心端点。全部点都落在这个长度为 2/N 的半开区间内。");
    card.caption.textContent = "图中依次标出第 \\(N,2N,3N,4N,6N,8N,12N\\) 项。左端可以取到，右端 \\(7\\) 始终取不到。把区间长度和题中的 \\(0.1\\) 比一比。";
    byId("construct-start").after(card.figure);
  }

  drawGathering();
  connectComparison();
  showQuantifiers();
  showEnvelope();
  showCounterexample();
  showTransfer();
})();

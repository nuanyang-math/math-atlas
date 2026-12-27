(() => {
  "use strict";
  const kind = document.body.dataset.concept;
  const canvas = document.querySelector(".definition-figure");
  const ctx = canvas.getContext("2d");
  const slider = document.getElementById("adjust");
  const feedback = document.getElementById("feedback");
  const tolerance = document.getElementById("tolerance");
  if (tolerance) {
    const params = new URLSearchParams(location.search);
    const k = params.get("denominator");
    const start = params.get("start");
    if (Array.from(tolerance.options).some(option => option.value === k)) tolerance.value = k;
    if (/^(?:[1-9]|1[0-2])$/.test(start || "")) slider.value = start;
  }
  const {colors, paper, ink:blue, blend, hex} = AtlasPalette;
  const {ink, accent:point, warn, yellow} = colors;
  const axis = hex(blend(blue, paper, .52));
  const faded = hex(blend(blue, paper, .65));
  const paperColor = hex(paper);
  const math = expression => "\\(" + expression + "\\)";
  const ratio = (a, b) => "\\frac{" + a + "}{" + b + "}";
  const graphic = document.createElement("div");
  graphic.className = "definition-graphic";
  const labels = document.createElement("div");
  labels.className = "definition-labels";
  labels.setAttribute("aria-hidden", "true");
  canvas.before(graphic);
  graphic.append(canvas, labels);
  let labelIndex = 0;

  function setMathText(target, original) {
    if (target.dataset.mathValue !== original) {
      target.textContent = original;
      target.dataset.mathValue = original;
    }
  }

  // Preserve the actual mathematical relation in the text read by assistive
  // technology. Emphasis adds a second cue to the comparison.
  function writeComparisonText(target, message) {
    if (target.dataset.lastMessage === message) return;
    const parts = message.split(/(大于或等于|小于或等于|恰好等于|达到或超过|严格小于|严格大于|不超过|大于|小于|等于|超过|更小|更大)/g);
    const content = document.createDocumentFragment();
    parts.forEach((part, index) => {
      if (index % 2 === 0) {
        content.append(part);
      } else {
        const keyword = document.createElement("strong");
        keyword.className = "relation-term";
        keyword.textContent = part;
        content.append(keyword);
      }
    });
    target.replaceChildren(content);
    target.dataset.lastMessage = message;
  }

  function line(x, y, toX, toY, color, width = 1, dash = []) {
    ctx.beginPath(); ctx.setLineDash(dash); ctx.lineCap = "round";
    ctx.moveTo(x, y); ctx.lineTo(toX, toY); ctx.lineWidth = width;
    ctx.strokeStyle = color; ctx.stroke(); ctx.setLineDash([]);
  }
  function dot(x, y, radius, solid = true, color = point, rim = color) {
    ctx.beginPath(); ctx.arc(x, y, radius, 0, 2*Math.PI);
    ctx.fillStyle = solid ? color : paperColor; ctx.fill();
    ctx.strokeStyle = rim; ctx.lineWidth = 2; ctx.stroke();
  }
  function text(label, x, y, align = "center", color = ink, size = 15) {
    let item = labels.children[labelIndex++];
    if (!item) {
      item = document.createElement("span");
      labels.append(item);
    }
    item.style.left = x + "px";
    item.style.top = y + "px";
    item.dataset.anchor = align;
    item.style.color = color;
    item.style.fontSize = size + "px";
    setMathText(item, math(label));
  }
  function drawSet(width, height, value, closed) {
    const discrete = kind === "upper-bound", candidate = kind !== "maximum";
    const left = 16, right = width - 16, y = Math.round(height * 0.59);
    const lo = discrete ? -3.5 : -0.45, hi = discrete ? 5.55 : 3.45;
    const x = n => left + (right - left) * (n - lo) / (hi - lo);
    line(left, y, right, y, axis, 1.2);
    line(right-6, y-3, right, y, axis, 1.2);
    line(right-6, y+3, right, y, axis, 1.2);
    for (let n = Math.ceil(lo); n <= Math.floor(hi); n++) {
      line(x(n), y-4, x(n), y+4, axis);
      text(String(n), x(n), y+23);
    }
    if (discrete) {
      for (const n of [-2, 1, 3]) dot(x(n), y, 4.5);
    } else {
      line(x(0), y, x(2), y, colors.teal, 5.5);
      dot(x(0), y, 4.5); dot(x(2), y, 5, closed);
    }
    if (candidate) {
      const pin = x(value);
      line(pin, y-36, pin, y-8, ink, 1.7, [3, 3]);
      line(pin-3.5, y-12, pin, y-7, ink, 1.7);
      line(pin+3.5, y-12, pin, y-7, ink, 1.7);
      const labelX = Math.min(width - 30, Math.max(30, pin));
      text((discrete ? "M" : "s") + " = " + value, labelX, y-43, "center", ink, 17);
    }
  }

  // For epsilon = 1/k and N < k, solve 1/N - 1/j >= 1/k.
  function counterexampleIndex(start, k) {
    return start >= k ? null : Math.ceil(k * start / (k - start));
  }

  function fraction(top, bottom) {
    let a = top, b = bottom;
    while (b) [a, b] = [b, a % b];
    return bottom / a === 1 ? String(top / a) : ratio(top / a, bottom / a);
  }

  function drawSequence(width, height, value, k) {
    const other = counterexampleIndex(value, k);
    const last = Math.max(16, value + 4, other || 0);
    const left = 48, right = width - 19, base = height - 28, top = 12;
    const x = n => left + (right-left)*(n-1)/(last-1);
    const y = a => base - (base-top)*a;
    ctx.fillStyle = colors.pale;
    ctx.fillRect(x(value)-4, y(1/value), right-x(value)+4, base-y(1/value));
    line(x(value), y(1/value), right, y(1/value), axis, 1.2, [4,3]);
    line(left, top-3, left, base, axis);
    line(left, base, right, base, axis);
    for (const a of [0, 0.5, 1]) {
      line(left-3,y(a),left,y(a),axis);
      text(String(a),left-7,y(a)+4,"right",ink,13);
    }
    for (const n of [1, Math.round(last/2), last]) text(String(n), x(n), base+18, "center", ink, 13);
    for (let n = 1; n <= last; n++) dot(x(n), y(1/n), n===value?4.5:3, true, n>=value?point:faded);
    if (other) {
      line(x(value), y(1/value), x(other), y(1/other), warn, 1.8, [3,3]);
      for (const n of [value,other]) dot(x(n),y(1/n),4.5,true,yellow,ink);
    }
    setMathText(document.getElementById("plot-description"), other
      ? "横轴是项号，纵轴是数值。虚线两端的黄色点是第 " + math(value) + " 项和第 " + math(other) + " 项，它们给出了反例。"
      : "横轴是项号，纵轴是数值。阴影标出尾项所在的范围。图只画到第 " + math(last) + " 项，同一个范围也约束其后的所有项。");
  }

  function response(v, closed) {
    switch (kind) {
      case "upper-bound":
        return v >= 3 ? math(v) + " 是一个上界，因为 " + math("-2") + "、" + math(1) + " 和 " + math(3) + " 都不超过它。"
          : math(v) + " 不是上界，因为集合中的 " + math(3) + " 大于 " + math(v) + "。";
      case "supremum":
        if (v < 2) return math(v) + " 还不是上界。例如 " + math((v+2)/2) + " 属于 " + math("[0,2)") + "，并且比它大。";
        if (v > 2) return math(v) + " 是上界，但 " + math((v+2)/2) + " 也是上界，而且更小。";
        return math(2) + " 是上确界。所有元素都小于 " + math(2) + "，而任何比 " + math(2) + " 小的候选值都能被集合里的某个元素超过。";
      case "maximum":
        return closed ? math(2) + " 属于 " + math("[0,2]") + "，集合里的每个数都不超过 " + math(2) + "，因此最大元是 " + math(2) + "。"
          : math(2) + " 不属于 " + math("[0,2)") + "。任取其中一个数 " + math("x") + "，" + math(ratio("x+2",2)) + " 也属于这个区间，且比 " + math("x") + " 大。因此没有最大元。";
      case "cauchy-sequence":
        const k = Number(tolerance.value);
        const j = counterexampleIndex(v,k);
        if (j) {
          const relation = (j-v)*k === v*j ? "恰好等于" : "大于";
          return "第 " + math(v) + " 项与第 " + math(j) + " 项都在尾部。两项相距 " +
            math(fraction(j-v,v*j)) + "，" + relation + "指定的误差 " + math(ratio(1,k)) + "，这个起点还不够靠后。";
        }
        return "从第 " + math(v) + " 项起，所有项都在 " + math("\\left(0," + ratio(1,v) + "\\right]") +
          " 中。任意两项的距离严格小于 " + math(ratio(1,v)) +
          (v === k ? "，恰好满足所选精度。" : "，也就小于所选误差 " + math(ratio(1,k)) + "。");
    }
  }

  function render() {
    const {width, height} = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    labelIndex = 0;
    const value = slider ? Number(slider.value) : 0;
    const closed = kind === "maximum" && document.querySelector('[name="endpoint"]:checked').value === "closed";
    if (kind === "cauchy-sequence") {
      setMathText(document.getElementById("set-formula"), math("a_n=" + ratio(1,"n") + ",\\quad \\varepsilon=" + ratio(1,tolerance.value)));
      drawSequence(width, height, value, Number(tolerance.value));
    } else drawSet(width, height, value, closed);
    while (labels.children.length > labelIndex) labels.lastElementChild.remove();
    if (slider) setMathText(document.getElementById("current"), math(value));
    if (kind === "maximum") setMathText(document.getElementById("set-formula"), math(closed ? "A=[0,2]" : "A=[0,2)"));
    const verdict = response(value, closed);
    const holds = kind === "cauchy-sequence" ? value >= Number(tolerance.value)
      : kind === "upper-bound" ? value >= 3 : kind === "maximum" ? closed : value === 2;
    feedback.dataset.verdict = holds ? "pass" : "fail";
    writeComparisonText(feedback, verdict);
    canvas.setAttribute("aria-describedby", feedback.id);
  }
  document.querySelector(".adjust-box").addEventListener("input", render);
  new ResizeObserver(render).observe(canvas);
  render();

  function checkStart(form) {
    const input = form.querySelector("#answer-n");
    const raw = input.value.trim().normalize("NFKC");
    if (!/^\d+$/.test(raw) || !/[1-9]/.test(raw)) {
      input.focus();
      return ["empty", "请填写一个正整数，例如从一个你愿意试验的项号开始。"];
    }
    const n = BigInt(raw);
    if (n >= 20n) {
      return ["correct", "这个起点可用。任意两个尾项相距严格小于 " + math(ratio(2,"N")) + "，而你选的 " + math("N") + " 满足 " + math(ratio(2,"N") + "\\le 0.1") + "。"];
    }
    const start = Number(n);
    const other = Math.ceil(20 * start / (20 - start));
    const distance = fraction(2 * (other-start), start * other);
    return ["retry", "试比较第 " + math(start) + " 项和第 " + math(other) + " 项。两项相距 " + math(distance) +
      "，已经达到或超过 " + math("0.1") + "。请将起点往后移，再检验一次。"];
  }

  function checkChoice(form) {
    const choice = form.querySelector("input[type=radio]:checked");
    if (!choice) {
      form.querySelector("input[type=radio]").focus();
      return ["empty", "请先选一个判断，再核对理由。"];
    }
    const correct = choice.hasAttribute("data-correct");
    const explanation = choice.dataset.feedback.replace(/^正确。/, "");
    return [correct ? "correct" : "retry", (correct ? "判断成立。" : "再想一步。") + explanation];
  }

  for (const form of document.querySelectorAll(".concept-check")) {
    const result = form.querySelector(".check-result");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const [state, message] = form.id === "construct-start" ? checkStart(form) : checkChoice(form);
      result.dataset.state = state;
      writeComparisonText(result, message);
    });
    form.addEventListener("input", () => {
      delete result.dataset.state;
      delete result.dataset.lastMessage;
      result.textContent = "";
    });
  }
})();

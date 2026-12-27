"use strict";

(function () {
  const byId = (id) => document.getElementById(id);
  const math = tex => "\\(" + tex + "\\)";
  const maxRounds = 12;
  const history = [{ left: 1, right: 2, denominator: 1 }];
  let fullView = true;

  function fraction(numerator, denominator) {
    while (denominator > 1 && numerator % 2 === 0) {
      numerator /= 2;
      denominator /= 2;
    }
    return denominator === 1 ? String(numerator) : "\\frac{" + numerator + "}{" + denominator + "}";
  }

  function current() {
    return history[history.length - 1];
  }

  function midpoint(state) {
    const numerator = state.left + state.right;
    const denominator = state.denominator * 2;
    return {
      numerator: numerator,
      denominator: denominator,
      belowRoot: numerator * numerator < 2 * denominator * denominator
    };
  }

  function step() {
    if (history.length - 1 >= maxRounds) return;
    const state = current();
    const mid = midpoint(state);
    history.push({
      left: mid.belowRoot ? mid.numerator : state.left * 2,
      right: mid.belowRoot ? state.right * 2 : mid.numerator,
      denominator: mid.denominator
    });
    render();
  }

  function setPoint(id, x, initialX) {
    byId(id).setAttribute("transform", "translate(" + (x - initialX) + " 0)");
  }

  function drawPrevious(position) {
    const group = byId("previous-intervals");
    group.replaceChildren();
    if (!fullView) return;
    const previous = history.slice(-4, -1);
    previous.forEach(function (state, index) {
      const left = position(state.left / state.denominator);
      const right = position(state.right / state.denominator);
      const y = 76 - (previous.length - 1 - index) * 8;
      const bracket = document.createElementNS("http://www.w3.org/2000/svg", "path");
      bracket.setAttribute("d", "M" + left + " " + (y - 3) + "v3H" + right + "v-3");
      bracket.setAttribute("stroke", "var(--plot-secondary)");
      bracket.setAttribute("stroke-width", "1.6");
      bracket.setAttribute("stroke-opacity", String(0.48 + index * 0.17));
      group.appendChild(bracket);
    });
  }

  function drawAxis(state, mid) {
    const left = state.left / state.denominator;
    const right = state.right / state.denominator;
    const middle = mid.numerator / mid.denominator;
    const start = fullView ? 1 : left;
    const end = fullView ? 2 : right;
    const position = (number) => 60 + ((number - start) / (end - start)) * 480;
    const xMiddle = position(middle);
    drawPrevious(position);
    byId("active-line").setAttribute("x1", position(left));
    byId("active-line").setAttribute("x2", position(right));
    setPoint("left-pin", position(left), 60);
    setPoint("right-pin", position(right), 540);
    setPoint("middle-pin", xMiddle, 300);
    const middleLabel = byId("axis-middle");
    middleLabel.setAttribute("x", xMiddle);
    middleLabel.textContent = math("m = " + fraction(mid.numerator, mid.denominator));
    byId("axis-left").textContent = math(fullView ? "1" : fraction(state.left, state.denominator));
    byId("axis-right").textContent = math(fullView ? "2" : fraction(state.right, state.denominator));
    byId("axis").setAttribute("aria-label", "显示范围从 " + start + " 到 " + end +
      "。保留区间的左端点为 " + left + "，右端点为 " + right + "，中点为 " + middle + "。");
    const fullCaption = history.length > 1
      ? "蓝色粗线是当前区间，上方细线保留之前最多三轮的区间。"
      : "数轴固定在 \\([1, 2]\\)。蓝色线段是当前区间，空心点是中点。";
    byId("plot-caption").textContent = fullView ? fullCaption :
      "蓝色线段是保留的区间，空心点是中点。数轴随每轮区间放大。";
  }

  function render() {
    const state = current();
    const round = history.length - 1;
    const mid = midpoint(state);
    const atEnd = round === maxRounds;
    byId("round-number").textContent = math(round);
    byId("bounds").textContent = math("\\left[" + fraction(state.left, state.denominator) +
      ", " + fraction(state.right, state.denominator) + "\\right]");
    byId("interval-width").textContent = math(fraction(1, state.denominator));
    byId("decision").textContent = atEnd
      ? "已完成 \\(12\\) 轮，区间长度为 \\(\\frac{1}{4096}\\)。继续对半分，区间长度会趋于零。"
      : "中点 " + math(fraction(mid.numerator, mid.denominator)) + " 的平方" +
        (mid.belowRoot ? "小于 \\(2\\)，下一轮保留右半段。" : "大于 \\(2\\)，下一轮保留左半段。");
    byId("next").disabled = atEnd;
    byId("undo").disabled = round === 0;
    byId("reset").disabled = round === 0;
    byId("zoom-current").setAttribute("aria-pressed", String(!fullView));
    byId("zoom-total").setAttribute("aria-pressed", String(fullView));
    drawAxis(state, mid);
  }

  const ticks = byId("ticks");
  for (let index = 0; index <= 16; index++) {
    const tick = document.createElementNS("http://www.w3.org/2000/svg", "line");
    const x = 60 + index * 30;
    tick.setAttribute("x1", x);
    tick.setAttribute("x2", x);
    tick.setAttribute("y1", "94");
    tick.setAttribute("y2", index % 4 === 0 ? "103" : "99");
    ticks.appendChild(tick);
  }
  byId("next").addEventListener("click", step);
  byId("undo").addEventListener("click", function () {
    if (history.length > 1) history.pop();
    render();
  });
  byId("reset").addEventListener("click", function () {
    history.length = 1;
    render();
  });
  byId("zoom-current").addEventListener("click", function () {
    fullView = false;
    render();
  });
  byId("zoom-total").addEventListener("click", function () {
    fullView = true;
    render();
  });

  const domains = {
    real: {
      title: "在实数中，恰有一个公共点。",
      text: "每个闭区间都包含 \\(\\sqrt{2}\\)。第 \\(n\\) 轮区间的长度是 \\(\\frac{1}{2^{n}}\\)，趋于零，因此两个不同的实数不可能同时留在全部区间内。"
    },
    rational: {
      title: "在有理数中，所有区间没有公共点。",
      text: "单独看任何一轮，端点和中点都还是有理数。但在实数中，唯一能留在所有区间内的是 \\(\\sqrt{2}\\)，而 \\(\\sqrt{2}\\) 是无理数。因此没有一个有理数能留在每一轮。"
    }
  };
  const domainRadios = document.querySelectorAll('input[name="domain"]');
  function showDomain() {
    const selected = document.querySelector('input[name="domain"]:checked');
    const result = domains[selected.value];
    byId("domain-title").textContent = result.title;
    byId("domain-text").textContent = result.text;
  }
  domainRadios.forEach((radio) => radio.addEventListener("change", showDomain));

  const feedback = {
    both: "例如 \\(\\frac{1}{2}\\) 和 \\(1\\) 也属于每个区间。再看看每轮保留下来的整段。",
    correct: "答对了。\\([0, 1]\\) 中的每个点都留在所有区间里。每个大于 \\(1\\) 的数最终都会被右端点越过，负数从一开始就已排除。",
    unchanged: "两个端点 \\(0\\) 和 \\(1\\) 同样落在每个闭区间里，交集也应当包含它们。"
  };
  function showAnswer() {
    const selected = document.querySelector('input[name="quiz"]:checked');
    byId("quiz-feedback").textContent = selected ? feedback[selected.value] : "";
  }
  document.querySelectorAll('input[name="quiz"]').forEach((radio) => {
    radio.addEventListener("change", showAnswer);
  });
  render();
  showDomain();
  showAnswer();
})();

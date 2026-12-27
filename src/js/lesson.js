"use strict";

(() => {
  const byId = (id) => document.getElementById(id);
  const candidate = byId("candidate");
  const drawing = byId("drawing");
  const witness = byId("witness");
  const presets = [...document.querySelectorAll("[data-offset]")];
  const math = tex => "\\(" + tex + "\\)";
  const examples = {
    interval: {
      end: 100, expression: math("A = [0, 1)"), note: "包含 \\(0\\)，右端点 \\(1\\) 不属于集合。"
    },
    sequence: {
      end: 200, expression: math("A = \\left\\{2 - \\frac{1}{n} \\mid n = 1, 2, \\ldots\\right\\}"), note: "只标出部分元素，点一直向 \\(2\\) 靠近。"
    }
  };
  let example = examples.interval;
  const value = (hundredths) => String(hundredths / 100);
  const maxTick = () => example.end + 50;
  const percent = (tick) => (100 * tick / maxTick()) + "%";

  function renderSet() {
    const continuous = example === examples.interval;
    byId("set-expression").textContent = example.expression;
    byId("set-note").textContent = example.note;
    byId("interval-ink").hidden = !continuous;
    byId("origin").hidden = !continuous;
    drawing.style.setProperty("--boundary", percent(example.end));
    const dots = byId("dots");
    dots.replaceChildren();
    if (!continuous) {
      for (const n of [1,2,3,4,5,6,8,10,14,20,32]) {
        const dot = document.createElement("i");
        dot.className = "sample";
        dot.style.left = percent(200 - 100/n);
        dots.append(dot);
      }
    }
    const ticks = byId("ticks");
    ticks.replaceChildren();
    for (let tick = 0; tick <= maxTick(); tick += 50) {
      const mark = document.createElement("i");
      const label = document.createElement("span");
      mark.className = "scale-tick";
      mark.style.left = percent(tick);
      label.textContent = math(value(tick));
      mark.append(label);
      ticks.append(mark);
    }
    candidate.max = value(maxTick());
    for (const button of presets) {
      button.textContent = math(value(example.end + Number(button.dataset.offset)));
    }
  }

  function renderCandidate(tick) {
    const u = value(tick);
    const edge = value(example.end);
    candidate.value = u;
    candidate.setAttribute("aria-valuetext", u);
    byId("candidate-value").textContent = math(u);
    byId("needle-label").textContent = math("u = " + u);
    drawing.style.setProperty("--u", percent(tick));
    drawing.dataset.edge = tick >= maxTick() - 8 ? "right" : "";
    for (const button of presets) {
      button.setAttribute("aria-pressed", String(tick === example.end + Number(button.dataset.offset)));
    }

    let title, formula, explanation;
    witness.hidden = tick === example.end;
    if (tick < example.end) {
      title = "还有元素越过竖线";
      witness.dataset.lane = "set";
      let witnessTick, witnessLabel;
      if (example === examples.interval) {
        witnessTick = (tick + example.end) / 2;
        witnessLabel = value(witnessTick);
      } else {
        const n = Math.floor(100 / (example.end - tick)) + 1;
        witnessTick = 200 - 100/n;
        witnessLabel = n === 1 ? "1" : "\\frac{" + (2*n - 1) + "}{" + n + "}";
      }
      witness.style.left = percent(witnessTick);
      formula = u + " < " + witnessLabel + " < " + edge;
      explanation = math(witnessLabel + " \\in A") + "，却比 " + math(u) + " 大。上面一行的菱形标出了这个反例。";
    } else if (tick > example.end) {
      title = "已经是上界，还能往左";
      witness.dataset.lane = "upper";
      const smaller = (tick + example.end) / 2;
      witness.style.left = percent(smaller);
      formula = edge + " < " + value(smaller) + " < " + u;
      explanation = "下面一行的菱形在 " + math(value(smaller)) + "。它比 " + math(u) + " 更小，也能挡住 \\(A\\) 的所有元素。";
    } else {
      title = "正好是最左边的上界";
      formula = "\\sup A = " + edge;
      explanation = example === examples.interval
        ? "\\(1\\) 挡住了全部元素。向左移到任意 \\(0 \\le t < 1\\)，取 \\(t\\) 和 \\(1\\) 的中点，就找到一个越过 \\(t\\) 的元素。若 \\(t < 0\\)，取 \\(0\\) 即可。"
        : "每一点都小于 \\(2\\)。任取 \\(t < 2\\)，选正整数 \\(n > \\frac{1}{2-t}\\)，集合中的 \\(2 - \\frac{1}{n}\\) 就比 \\(t\\) 大。";
    }
    byId("verdict").textContent = title;
    byId("evidence-math").textContent = math(formula);
    byId("explanation").textContent = explanation;
  }

  candidate.addEventListener("input", () => renderCandidate(Math.round(Number(candidate.value) * 100)));
  presets.forEach((button) => button.addEventListener("click", () => {
    renderCandidate(example.end + Number(button.dataset.offset));
  }));
  document.querySelectorAll('input[name="example"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const relative = Math.round(Number(candidate.value) * 100) - example.end;
      example = examples[radio.value];
      renderSet();
      renderCandidate(Math.max(0, Math.min(maxTick(), example.end + relative)));
    });
  });

  let activePointer = null;
  function moveNeedle(event) {
    const box = drawing.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
    renderCandidate(Math.round(ratio * maxTick()));
  }
  drawing.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    activePointer = event.pointerId;
    drawing.setPointerCapture(activePointer);
    moveNeedle(event);
  });
  drawing.addEventListener("pointermove", (event) => {
    if (event.pointerId === activePointer) moveNeedle(event);
  });
  drawing.addEventListener("lostpointercapture", () => { activePointer = null; });

  const conditions = {
    empty: ["空集的每个实数上界，都还能再小。", "空集中没有元素能超过候选值，所以每个实数都是它的上界。无论选哪个实数 \\(u\\)，\\(u-1\\) 仍然是上界。全体实数没有最小的一个。"],
    unbounded: ["正整数集连第一个上界也找不到。", "给出任何实数 \\(u\\)，总能找到比它还大的正整数。所有上界组成的集合是空的，自然无法从中选出一个最小者。"],
    rational: ["有理数上界可以逼近缺口，取不到缺口。", "只取满足 \\(q \\ge 0\\) 且 \\(q^{2} < 2\\) 的有理数 \\(q\\)。这个集合非空，\\(2\\) 是它的一个有理数上界。在实数里，其最小上界是 \\(\\sqrt{2}\\)。由于 \\(\\sqrt{2}\\) 是无理数，每个有理数上界都比它大，两者之间又总有更小的有理数上界。"]
  };
  function showCondition() {
    const [heading, detail] = conditions[document.querySelector('input[name="condition"]:checked').value];
    byId("condition-heading").textContent = heading;
    byId("condition-detail").textContent = detail;
  }
  document.querySelectorAll('input[name="condition"]').forEach((radio) => radio.addEventListener("change", showCondition));
  example = examples[document.querySelector('input[name="example"]:checked').value];
  renderSet();
  renderCandidate(example.end - 20);
  showCondition();
})();

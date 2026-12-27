(() => {
  "use strict";

  const main = document.querySelector("main#main");
  const route = main.querySelector(".step-tabs");
  const links = Array.from(route.querySelectorAll("a[href^='#']"));
  const panels = links.map(link => document.getElementById(link.hash.slice(1)));
  const titles = links.map(link => link.lastChild.textContent.trim());
  let selected = -1;

  // Keep the original reading wrappers together inside one scrollable lesson area.
  const blocks = new Set(panels.map(panel => {
    let block = panel;
    while (block.parentElement !== main) block = block.parentElement;
    return block;
  }));
  const stage = document.createElement("div");
  stage.className = "reader-stage";
  const firstBlock = blocks.values().next().value;
  firstBlock.before(stage);
  stage.append(...blocks);

  // Native fragment links still work when the reader is opened without scripts.
  route.querySelector("ol").setAttribute("role", "tablist");
  route.querySelector("ol").setAttribute("aria-label", "本课学习步骤");
  links.forEach((link, i) => {
    link.parentElement.setAttribute("role", "presentation");
    link.id = "tab-" + panels[i].id;
    link.setAttribute("role", "tab");
    link.setAttribute("aria-controls", panels[i].id);
    panels[i].classList.add("reader-panel");
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", link.id);
    panels[i].tabIndex = 0;
  });

  const pager = document.createElement("nav");
  pager.className = "step-pager";
  pager.setAttribute("aria-label", "继续学习");
  const previous = document.createElement("a");
  const next = document.createElement("a");
  pager.append(previous, next);
  main.append(pager);
  main.classList.add("reader-ready");

  // On a phone the two sides of the desktop experiment share one slot.
  const lab = main.querySelector("#experiment.lesson-lab");
  if (document.body.dataset.concept && lab) {
    const choices = document.createElement("div");
    choices.className = "experiment-views";
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "实验视图");
    const question = lab.querySelector(".concept-check");
    const graph = lab.querySelector(".lab-workspace");
    question.id = "experiment-prediction";
    graph.id = "experiment-graph";
    for (const [key, label, controls] of [
      ["prediction", "先做预测", question.id], ["graph", "操作图像", graph.id]
    ]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.dataset.view = key;
      button.setAttribute("aria-controls", controls);
      button.setAttribute("aria-pressed", String(key === "prediction"));
      button.addEventListener("click", () => {
        lab.dataset.labView = key;
        for (const other of choices.children) other.setAttribute("aria-pressed", String(other === button));
      });
      choices.append(button);
    }
    lab.dataset.labView = "prediction";
    lab.querySelector(".lab-head").after(choices);
    if (document.body.dataset.concept === "cauchy-sequence" && new URLSearchParams(location.search).has("denominator")) {
      choices.querySelector('[data-view="graph"]').click();
    }
  }

  const exercises = main.querySelector(".practice-chooser");
  if (exercises) {
    const buttons = [...exercises.querySelectorAll("button")];
    function openExercise(target, focus) {
      for (const button of buttons) {
        const id = button.getAttribute("aria-controls");
        const active = id === target;
        button.setAttribute("aria-pressed", String(active));
        document.getElementById(id).hidden = !active;
        if (focus && active) button.focus();
      }
    }
    buttons.forEach(button => button.addEventListener("click", () => openExercise(button.getAttribute("aria-controls"), false)));
    const advance = main.querySelector(".advance-exercise");
    advance.addEventListener("click", () => {
      openExercise(advance.getAttribute("aria-controls"), true);
      exercises.scrollIntoView({block:"nearest", behavior:"instant"});
    });
    openExercise(buttons[0].getAttribute("aria-controls"), false);
  }

  function showStep(index) {
    selected = index;
    for (let i = 0; i < links.length; i++) {
      const active = i === index;
      panels[i].hidden = !active;
      links[i].setAttribute("aria-selected", String(active));
      links[i].tabIndex = active ? 0 : -1;
    }
    previous.hidden = index === 0 && !main.dataset.previousUrl;
    if (index > 0) {
      previous.href = links[index - 1].hash;
      previous.textContent = "上一步 · " + titles[index - 1];
    } else if (main.dataset.previousUrl) {
      previous.href = main.dataset.previousUrl;
      previous.textContent = "上一课 · " + main.dataset.previousTitle;
    }
    if (index < links.length - 1) {
      next.href = links[index + 1].hash;
      next.textContent = "下一步 · " + titles[index + 1];
    } else {
      next.href = main.dataset.nextUrl;
      next.textContent = main.dataset.endsAtCatalog === "true"
        ? "返回" + main.dataset.nextTitle : "下一课 · " + main.dataset.nextTitle;
    }
    previous.title = previous.textContent;
    next.title = next.textContent;
    // A wrapper with no visible panels must not reserve space above the pager.
    for (const block of main.querySelectorAll(".reading-layout, .lesson-reading")) {
      block.hidden = !block.contains(panels[index]);
    }
    stage.scrollTop = 0;
    main.dispatchEvent(new CustomEvent("atlas-step",{detail:panels[index].id}));
  }

  function revealStart() {
    // Keep the tabs plus the first line of the new lesson in view, even when
    // the last action was at the bottom of a long example.
    if (matchMedia("(max-width: 860px), (max-height: 500px)").matches && route.offsetHeight) {
      const header=document.querySelector("[data-site-header]")?.offsetHeight || 0;
      const offset=stage.getBoundingClientRect().top - route.offsetHeight - header - 12;
      window.scrollBy({top:offset,behavior:"instant"});
      return;
    }
    const top = main.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > top) window.scrollTo({top:Math.max(0, top - 12), behavior:"instant"});
  }

  function activate(index) {
    if (location.hash !== links[index].hash) history.pushState(null, "", links[index].hash);
    showStep(index);
    links[index].focus({preventScroll:true});
    revealStart();
  }

  function intercept(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const trigger = event.target.closest("a[href^='#']");
    if (!trigger) return;
    const index = links.findIndex(link => link.hash === trigger.hash);
    if (index < 0) return;
    event.preventDefault();
    activate(index);
  }
  route.addEventListener("click", intercept);
  pager.addEventListener("click", intercept);
  main.addEventListener("click", event=>{
    if(event.target.closest?.("[data-step-link]"))intercept(event);
  });
  route.addEventListener("keydown", event => {
    if (!event.target.matches("[role=tab]")) return;
    const count = links.length;
    const keys = {ArrowRight:(selected+1)%count, ArrowLeft:(selected+count-1)%count, Home:0, End:count-1};
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    activate(keys[event.key]);
  });

  function locationStep() {
    const hashTarget = document.getElementById(location.hash.slice(1));
    return hashTarget ? panels.findIndex(panel => panel === hashTarget || panel.contains(hashTarget)) : -1;
  }
  function restoreStep() {
    const step = locationStep();
    const mode=main.dataset.studyMode;
    const defaultId=mode?AtlasStudy.modeDefault(mode,main.dataset.hasWorkspace==="true"):"question";
    const defaultStep=Math.max(0,panels.findIndex(panel=>panel.id===defaultId));
    const fromHistory=mode==="quick"?defaultStep:step>=0?step:defaultStep;
    if (selected !== fromHistory) showStep(fromHistory);
    // A valid panel fragment describes panel state, rather than a scroll target.
    if (step >= 0 && links[step].hash === location.hash) revealStart();
  }
  restoreStep();
  if(!window.bookLessonNavigation){
    fetch("library/topic-deps/handcrafted.json").then(res=>res.ok?res.json():{}).then(links=>{
      const source=links[location.pathname.split("/").at(-1)];
      if(!source)return;
      const [book,id]=source.split("/");
      const anchor=document.createElement("a");
      anchor.className="study-step-link";
      anchor.href="topic.html?"+new URLSearchParams({book,id})+"#definition";
      anchor.textContent="回到数学分析教材课页";
      const actions=document.querySelector(".topic-site-actions");
      if(actions)actions.append(anchor);
      else {
        const paragraph=document.createElement("p");
        paragraph.append(anchor);
        main.querySelector("h1")?.after(paragraph);
      }
    }).catch(()=>{});
  }
  window.addEventListener("hashchange", restoreStep);
  window.addEventListener("popstate", restoreStep);
  window.addEventListener("pageshow", () => {
    restoreStep();
    if (links[selected].hash === location.hash) requestAnimationFrame(revealStart);
  });
})();

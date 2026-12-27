(() => {
  "use strict";

  // 10 handcrafted real-completeness interactive lessons (unsealed for direct access).
  const handcraftedSeries = [
    ["maximum.html", "最大元"],
    ["upper-bound.html", "上界"],
    ["supremum.html", "上确界"],
    ["lesson.html", "确界原理"],
    ["monotone.html", "单调有界定理"],
    ["nested.html", "闭区间套定理"],
    ["subsequence.html", "致密性定理"],
    ["cauchy-sequence.html", "柯西列"],
    ["cauchy.html", "柯西收敛准则"],
    ["covering.html", "有限覆盖定理"]
  ];

  let context = window.bookLessonNavigation;
  if (!context) {
    const file = location.pathname.split("/").pop();
    const handcraftedIndex = handcraftedSeries.findIndex(([href]) => href === file);
    if (handcraftedIndex < 0) return;
    context = {
      lessons: handcraftedSeries,
      index: handcraftedIndex,
      catalog: ["labs.html", "互动实验室与精讲"],
      heading: "实数完备性精讲"
    };
  }

  const {lessons, index, catalog} = context;
  const main = document.querySelector("main#main");
  if (index < 0 || !main || main.parentElement.classList.contains("course-layout")) return;

  const next = lessons[index + 1] || context.next || catalog;
  main.dataset.nextUrl = next[0];
  main.dataset.nextTitle = next[1];
  const previous = lessons[index - 1] || context.previous;
  if (previous) {
    [main.dataset.previousUrl, main.dataset.previousTitle] = previous;
  }

  function topicLink(topic, prefix = "") {
    const link = document.createElement("a");
    link.href = topic[0];
    link.textContent = topic[1];
    if (prefix) {
      const label = document.createElement("span");
      label.className = "course-link-label";
      label.textContent = prefix;
      link.prepend(label);
    }
    return link;
  }

  const layout = document.createElement("div");
  layout.className = "course-layout";
  main.before(layout);
  const menu = document.createElement("nav");
  menu.className = "course-menu";
  menu.setAttribute("aria-label", "本章课程导航");
  layout.append(menu, main);

  const menuHead = document.createElement("div");
  menuHead.className = "course-menu-head";
  const heading = document.createElement("h2");
  heading.textContent = context.heading || "本章课程";
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "course-toggle";
  toggle.textContent = heading.textContent;
  toggle.setAttribute("aria-controls", "course-list");
  toggle.setAttribute("aria-expanded", "false");
  const position = document.createElement("span");
  position.className = "course-position";
  position.textContent = (index + 1) + " / " + lessons.length;
  position.setAttribute("aria-label", "第 " + (index + 1) + " 课，共 " + lessons.length + " 课");
  menuHead.append(heading, toggle, position);
  main.dataset.endsAtCatalog = String(next === catalog);
  const nextLabel = next === catalog ? "返回" : "下一课";
  const shortcut = topicLink(next, nextLabel);
  shortcut.className = "course-shortcut";

  const menuContent = document.createElement("div");
  menuContent.id = "course-list";
  const list = document.createElement("ol");
  lessons.forEach((topic, topicIndex) => {
    const item = document.createElement("li");
    const link = topicLink(topic);
    if (topicIndex === index) link.setAttribute("aria-current", "page");
    const number = document.createElement("span");
    number.className = "course-number";
    number.setAttribute("aria-hidden", "true");
    number.textContent = String(topicIndex + 1).padStart(2, "0");
    link.prepend(number);
    item.append(link);
    list.append(item);
  });
  menuContent.append(list);
  if (next !== catalog) {
    const catalogLink = topicLink(catalog);
    catalogLink.className = "course-index-link";
    menuContent.append(catalogLink);
  }
  menu.append(menuHead, shortcut, menuContent);

  function revealCurrentLesson() {
    if (!menuContent.clientHeight || menuContent.scrollHeight <= menuContent.clientHeight) return;
    const box = menuContent.getBoundingClientRect();
    const current = list.children[index].getBoundingClientRect();
    if (current.top < box.top || current.bottom > box.bottom) {
      menuContent.scrollTop += current.top - box.top - (box.height - current.height) / 2;
    }
  }
  requestAnimationFrame(revealCurrentLesson);
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("menu-expanded");
    toggle.setAttribute("aria-expanded", String(open));
    if (open) revealCurrentLesson();
  });
})();

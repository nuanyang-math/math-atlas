(() => {
  "use strict";
  const recent=document.getElementById("home-recent");
  function show() {
    const entries=AtlasStudyState.recent().slice(0,4);
    recent.hidden=!entries.length;
    if(!entries.length)return;
    const title=document.createElement("h3");
    title.textContent="最近浏览";
    const list=document.createElement("ul");
    list.className="discovery-experiments";
    for(const entry of entries) {
      const [book,id]=entry.route.split("/");
      const row=document.createElement("li"),anchor=document.createElement("a");
      anchor.textContent=entry.title;
      anchor.href="topic.html?"+new URLSearchParams({book,id});
      row.append(anchor);list.append(row);
    }
    recent.replaceChildren(title,list);
  }
  show();
  window.addEventListener("pageshow",show);
})();

(() => {
  "use strict";
  const {el,topic}=AtlasBooks;
  const labels=new Map([["定理","定理"],["引理","引理"],["推论","推论"],["命题","性质"]]);
  const entries=chapter=>chapter.entries.filter(entry=>labels.has(entry.kind));
  const heading=level=>level==="primary"?"本章核心规律":"本章核心定理";

  function lessonLink(source,entry,context) {
    const a=el("a",null,"chapter-result-link");
    a.href=(window.AtlasEditionNavigation?.lessonLink(source,entry,context)??topic(source,entry))+"#definition";
    a.append(el("small",labels.get(entry.kind)),el("span",entry.title));
    return a;
  }

  function boundaryHint(pitfall) {
    if(!pitfall)return "";
    if(pitfall.length<=90)return pitfall;
    // Keep entire sentences and TeX expressions together.
    const sentences=pitfall.match(/(?:\\\([\s\S]*?\\\)|[^。！？])+[。！？]?/gu);
    if(!sentences?.length)return pitfall;
    return sentences[0].length<25&&sentences[1]?sentences[0]+sentences[1]:sentences[0];
  }

  function catalog(chapter,level,context) {
    const results=entries(chapter);
    if(!results.length)return null;
    const box=el("div",null,"chapter-result-box");
    const fold=el("details",null,"chapter-result-fold");
    fold.append(el("summary",heading(level)+"（"+results.length+" 条）"));
    fold.addEventListener("toggle",()=>{
      if(!fold.open||fold.childElementCount>1)return;
      const list=el("ol",null,"chapter-result-cards");
      for(const entry of results) {
        const row=el("li");
        const hint=el("p",null,"chapter-result-hint");
        hint.append(el("strong","条件辨析"),document.createTextNode(boundaryHint(entry.pitfall)));
        row.append(lessonLink(chapter.source,entry,context),el("p",entry.statement),hint);
        list.append(row);
      }
      fold.append(list);
    });
    const actions=el("div",null,"chapter-result-actions");
    const save=el("button",level==="primary"?"收藏本章规律卡":"收藏本章定理卡","catalog-subtle-link chapter-result-save");
    save.type="button";
    const cards=results.map(entry=>({
      title:entry.title,href:lessonLink(chapter.source,entry,context).getAttribute("href")
    }));
    AtlasStudyState.bindSave(save,{
      id:"chapter:"+JSON.stringify([context?.edition,context?.volume??chapter.source,context?.chapter,chapter.title]),
      type:"chapter",title:chapter.title,cards,href:cards[0].href
    },save.textContent,"已收藏本章");
    actions.append(save);
    if(window.AtlasExportNotes) {
      actions.append(AtlasExportNotes.menu(chapter.title,results.map(entry=>({
        entry,route:(entry.mappedSource??chapter.source)+"/"+entry.id
      }))));
    }
    box.append(fold,actions);
    return box;
  }

  function sidebar(chapter,source,level,currentId,context) {
    const results=entries(chapter);
    if(!results.length)return null;
    const panel=el("nav",null,"reader-chapter-results");
    const title=heading(level);
    panel.setAttribute("aria-label",title);
    panel.append(el("h2",title));
    const list=el("ul");
    list.id="reader-chapter-result-list";
    const extra=[];
    for(const [index,entry] of results.entries()) {
      const row=el("li"),a=lessonLink(source,entry,context);
      if(entry.id===currentId&&(entry.mappedSource??source)===source)a.setAttribute("aria-current","page");
      else if(index>=5) {
        row.hidden=true;
        extra.push(row);
      }
      row.append(a);
      list.append(row);
    }
    panel.append(list);
    if(extra.length) {
      const expandText="展开其余 "+extra.length+" 条";
      const more=el("button",expandText,"reader-result-more");
      more.type="button";
      more.setAttribute("aria-controls",list.id);
      more.setAttribute("aria-expanded","false");
      more.addEventListener("click",()=>{
        const expand=more.getAttribute("aria-expanded")==="false";
        for(const row of extra)row.hidden=!expand;
        more.setAttribute("aria-expanded",String(expand));
        more.textContent=expand?"收起列表":expandText;
      });
      panel.append(more);
    }
    return panel;
  }
  window.AtlasChapterTheorems={entries,catalog,sidebar};
})();

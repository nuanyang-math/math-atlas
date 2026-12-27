(() => {
  "use strict";
  const {el,levels,topic}=AtlasBooks;
  const section=document.getElementById("counterexamples");
  const heading=document.querySelector(".discovery-head");
  const trails=document.querySelector(".discovery-index");
  const network=document.getElementById("network");
  const main=section.closest("main");
  const buttons=[...document.querySelectorAll(".explore-views a")];
  const find=section.querySelector("input");
  const stage=section.querySelector("select");
  const tags=section.querySelector(".counterexample-tags");
  const output=section.querySelector(".counterexample-list");
  const status=section.querySelector("[role=status]");
  const more=section.querySelector("button");
  let rows,request,activeTag="",limit=18,timer=0;

  const key=text=>text.normalize("NFKC").toLowerCase().replace(/\s+/g,"");
  function render() {
    const query=key(find.value),results=rows.filter(row=>(!stage.value||row.level===stage.value)&&
      (!activeTag||row.tags.includes(activeTag))&&(!query||row.search.includes(query)));
    status.textContent=results.length?"找到 "+results.length+" 条条件辨析":"没有符合条件的条目。";
    output.replaceChildren(...results.slice(0,limit).map(row=>{
      const item=el("li");
      const [book,id]=row.route.split("/");
      item.append(Object.assign(el("a",row.title),{href:topic(book,{id})+"#boundary"}),
        el("small",levels[row.level].name+" · "+row.book+" · "+row.kind),el("p",row.pitfall));
      return item;
    }));
    more.hidden=results.length<=limit;
  }
  function filter() {limit=18;render();}
  function display() {
    const active=location.hash==="#counterexamples";
    main.classList.toggle("shows-counterexamples",active);
    section.hidden=!active;
    trails.hidden=network.hidden=active;
    buttons.forEach((tab,i)=>tab.setAttribute("aria-current", active===Boolean(i)?"page":"false"));
    if(!active||request)return;
    status.textContent="正在读取反例与易错条件…";
    request=fetch("library/counterexamples-index.json").then(response=>{
      if(!response.ok)throw Error(response.status);
      return response.json();
    }).then(entries=>{
      rows=entries.map(row=>({...row,search:key([row.title,row.book,row.pitfall,...row.tags].join(" "))}));
      const all=[...new Set(rows.flatMap(row=>row.tags))];
      document.querySelector("[data-counterexample-count]").textContent="（"+rows.length.toLocaleString("zh-CN")+" 条）";
      tags.replaceChildren(...all.map(tag=>{
        const control=Object.assign(el("button",tag),{type:"button"});
        control.setAttribute("aria-pressed","false");
        control.onclick=()=>{
          activeTag=activeTag===tag?"":tag;
          for(const item of tags.children)item.setAttribute("aria-pressed",String(item.textContent===activeTag));
          filter();
        };
        return control;
      }));
      render();
    }).catch(()=>{
      status.textContent="反例索引暂时无法打开。";
      const retry=Object.assign(el("button","重新读取"),{type:"button"});
      retry.onclick=display;
      status.append(" ",retry);
      request=null;
    });
  }
  for(const [id,value] of Object.entries(levels))stage.add(new Option(value.name,id));
  find.addEventListener("input",()=>{
    if(!rows)return;
    clearTimeout(timer);
    timer=setTimeout(filter,75);
  });
  stage.addEventListener("change",()=>{if(rows)filter();});
  more.onclick=()=>{limit+=18;render();};
  heading.querySelector(".explore-views").addEventListener("click",event=>{
    const anchor=event.target.closest("a");
    if(!anchor)return;
    if(anchor.hash===location.hash)display();
  });
  window.addEventListener("hashchange",display);
  display();
})();

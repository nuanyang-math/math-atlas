(() => {
  "use strict";
  const state=AtlasStudyState;
  const sections={
    saved:["我的收藏","在课页点「收藏」，或从目录收藏一章的定理卡。","浏览课程","courses.html"],
    boundary:["反例本","在课页选择「加入反例本」，把容易遗漏的条件留在这里。","浏览反例","explore.html#counterexamples"],
    paths:["星图与主线","在星图中收藏节点、保存星路，或在探索页收藏思想主线。","打开数学星图","universe.html"],
    labs:["已存实验","在实验中选择「保存当前实验状态」，下次可从这里接着操作。","挑一个实验","labs.html"],
    notes:["探索笔记","在课页写下猜想、解题思路或笔记，内容会自动保存在这里。","浏览课程","courses.html"],
    recent:["最近浏览","读过的最近 16 节课会在这里列出。","浏览课程","courses.html"]
  };
  const list=document.getElementById("shelf-list");
  const nav=document.getElementById("shelf-index");
  function el(tag,text){
    const node=document.createElement(tag);
    if(text)node.textContent=text;
    return node;
  }
  function link(title,href){
    const a=el("a",title);
    // Saved links may outlive a deployment or be edited outside this site.
    if(typeof href==="string" && /^(?:courses|topic|labs|universe|explore)\.html(?:[?#]|$)/.test(href))a.href=href;
    return a;
  }
  function lessonUrl(route){
    const [book,id]=route.split("/");
    return "topic.html?"+new URLSearchParams({book,id});
  }
  const noteTypes=[["notebook","探索笔记"],["prediction","猜想"],["notes","迁移练习"]];
  function entries(){
    const result={saved:[],boundary:[],paths:[],labs:[],notes:[],recent:[]};
    for(const item of state.saved()){
      const target={lesson:"saved",chapter:"saved",boundary:"boundary",path:"paths"}[item.type];
      if(Object.hasOwn(result,target))result[target].push(item);
    }
    const lessons=state.lessons();
    for(const {route,title} of state.recent()){
      const value=lessons[route]||{};
      const details=[value.drillsPassed&&"三题已通过",value.proof&&"已核对推理",value.transfer&&"已核对迁移题"].filter(Boolean);
      result.recent.push({title,href:lessonUrl(route),text:details.join(" · ")});
    }
    for(const [route,value] of Object.entries(lessons)){
      const lab=AtlasStudyData.byRoute[route];
      if(lab&&value.workspace)result.labs.push({title:lab.title,href:"labs.html?lab="+lab.key+"&restore=1#lab-stage"});
      const notes=noteTypes.filter(([key])=>value[key]?.trim()).map(([key,label])=>[label,value[key]]);
      if(notes.length)result.notes.push({title:value.title||lab?.title||route,href:lessonUrl(route),notes});
    }
    return result;
  }
  function render(){
    const data=entries();
    if(!state.durable())document.getElementById("storage-note").textContent="无法访问本机存储，当前页面的操作可能无法保留。";
    const requested=location.hash.slice(1);
    const key=Object.hasOwn(sections,requested)?requested:Object.keys(data).find(k=>data[k].length)||"saved";
    const [heading,explanation,action,destination]=sections[key];
    nav.replaceChildren();
    for(const [id,[label]] of Object.entries(sections)){
      const tab=el("a",label);
      tab.href="#"+id;
      if(data[id].length)tab.append(el("small",String(data[id].length)));
      if(id===key)tab.setAttribute("aria-current","page");
      nav.append(tab);
    }
    document.getElementById("shelf-title").textContent=heading;
    list.replaceChildren();
    if(!data[key].length){
      list.append(el("p",explanation),link(action,destination));
      return;
    }
    for(const [index,item] of data[key].entries()){
      const row=el("article");
      const content=el("div");
      if(item.type==="chapter" && Array.isArray(item.cards)){
        const group=el("details");
        const summary=el("summary",item.title);
        summary.append(el("small",item.cards.length+" 条"));
        group.append(summary);
        const cards=el("ol");
        for(const card of item.cards){
          const li=el("li");
          li.append(link(card.title,card.href));
          cards.append(li);
        }
        group.append(cards);
        content.append(group);
      }else content.append(link(item.title,item.href));
      if(item.text)content.append(el("p",item.text));
      for(const [label,text] of item.notes||[]){
        const p=el("p",text);
        p.prepend(el("strong",label));
        content.append(p);
      }
      row.append(content);
      if(item.id){
        const remove=el("button","移除");
        remove.type="button";
        remove.setAttribute("aria-label","移除「"+item.title+"」");
        remove.onclick=()=>{
          const durable=state.remove(item.id);
          render();
          const buttons=list.querySelectorAll("button");
          (buttons[index]||buttons[index-1]||list.querySelector("a"))?.focus();
          if(!durable)AtlasSite.toast("未能写入浏览器，移除仅在本页生效。","warn");
        };
        row.append(remove);
      }
      list.append(row);
    }
  }
  addEventListener("hashchange",render);
  addEventListener("pageshow",event=>{if(event.persisted)render();});
  addEventListener("storage",render);
  render();
})();

(() => {
  "use strict";
  const {el,info,levels,load,courseOf,levelOf,courses,entryLabel}=AtlasBooks;
  const {names,forLesson}=AtlasBranches,{nodes,edges,trails}=AtlasStudyNetwork;
  const {topic}=AtlasStudyData;
  const get=id=>document.getElementById(id);
  const link=(text,href)=>Object.assign(el("a",text),{href});
  const button=(text,action)=>Object.assign(el("button",text,"study-button"),{type:"button",onclick:action});
  const stage=route=>levelOf(courseOf(route.split("/")[0]));
  const addOptions=(input,values)=>values.forEach(([value,title])=>input.add(new Option(title,value)));
  const stageChoices=Object.entries(levels).map(([value,info])=>[value,info.name]);
  const branchChoices=Object.entries(names);
  const normalise=value=>value.toLowerCase().replace(/\[()[\]]/g,"").replace(/\s/g,"");
  const search=get("global-search"),searchStatus=get("search-status"),results=get("search-results"),more=get("search-more");
  const params=new URLSearchParams(location.search);
  const q=search.elements.namedItem("q"),level=search.elements.namedItem("level"),branch=search.elements.namedItem("branch");
  addOptions(level,stageChoices);addOptions(branch,branchChoices);
  q.value=params.get("q")||"";level.value=params.get("level")||"";branch.value=params.get("branch")||"";
  let list=[],limit=24,searchVersion=0;
  const indices=new Map();
  let unifiedIndexPromise=null;
  function loadUnifiedIndex() {
    if(!unifiedIndexPromise) {
      unifiedIndexPromise=fetch("library/search-index.json")
        .then(res=>{if(!res.ok)throw new Error("HTTP "+res.status);return res.json();})
        .then(data=>{
          const {books,chapters,branches:branchLut=[],kinds:kindLut=[],items}=data;
          return items.map(([route,title,kIdx,bIdx,cIdx,branchIds,,snippet])=>{
            const bookRow=books[bIdx]||[];
            const bookName=bookRow[1]||"";
            const itemStage=bookRow[2]||"university";
            const chapterTitle=chapters[cIdx]||"";
            const kind=typeof kIdx==="number"?(kindLut[kIdx]||""):kIdx;
            const branches=(branchIds||[]).map(b=>typeof b==="number"?branchLut[b]:b);
            return {
              route,title,kind,stage:itemStage,display:bookName+" · "+chapterTitle,branches,
              titleIndex:normalise(title),
              index:normalise([title,kind,bookName,chapterTitle,snippet].join(" "))
            };
          });
        })
        .catch(()=>{unifiedIndexPromise=null;return null;});
    }
    return unifiedIndexPromise;
  }
  function indexBook(key) {
    if(!indices.has(key))indices.set(key,load(key).then(book=>book.chapters.flatMap((chapter,i)=>chapter.entries.map(entry=>{
      const course=courseOf(key);
      const display=courses[course].name+" · "+chapter.title;
      return {route:key+"/"+entry.id,title:entry.title,kind:entryLabel(entry),display,
        branches:forLesson(key,entry,i),titleIndex:normalise(entry.title),
        index:normalise([entry.title,entry.question,entry.statement,entry.kind,entry.number,chapter.title,courses[course].name].join(" "))};
    }))).catch(error=>{indices.delete(key);throw error;}));
    return indices.get(key);
  }
  function showResults() {
    results.replaceChildren(...list.slice(0,limit).map(match=>{
      const row=el("li");row.append(link(match.title,topic(match.route)),el("small",match.kind+" · "+match.display));return row;
    }));
    results.hidden=!list.length;more.hidden=limit>=list.length;
  }
  async function runSearch(save=false) {
    const token=++searchVersion,query=q.value.trim(),inLevel=level.value,inBranch=branch.value;
    if(save) {
      const url=new URL(location.href);url.hash="";
      for(const [key,value] of [["q",query],["level",inLevel],["branch",inBranch]]) {
        if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);
      }
      history.replaceState(history.state,"",url);
    }
    searchStatus.hidden=false;results.hidden=true;more.hidden=true;
    if(!query&&!inLevel&&!inBranch) {searchStatus.textContent="请输入关键词或选择一个筛选条件。";return;}
    searchStatus.textContent="正在查找课程…";
    const terms=query.split(/\s+/).filter(Boolean).map(normalise);
    const found=[];let unavailable=0;
    const unified=await loadUnifiedIndex();
    if(token!==searchVersion)return;
    if(unified) {
      for(const entry of unified) {
        if((!inLevel||entry.stage===inLevel)&&(!inBranch||entry.branches.includes(inBranch))&&
           terms.every(term=>entry.index.includes(term)))found.push(entry);
      }
    } else {
      const keys=Object.keys(info).filter(key=>!inLevel||stage(key)===inLevel);
      for(let start=0;start<keys.length;start+=4) {
        const collections=await Promise.allSettled(keys.slice(start,start+4).map(indexBook));
        if(token!==searchVersion)return;
        for(const collection of collections) {
          if(collection.status!=="fulfilled"){unavailable++;continue;}
          for(const entry of collection.value) {
            if((!inBranch||entry.branches.includes(inBranch))&&terms.every(term=>entry.index.includes(term)))found.push(entry);
          }
        }
      }
    }
    const keyword=normalise(query);
    const rank=item=>item.titleIndex===keyword?4:item.titleIndex.startsWith(keyword)?3:item.titleIndex.includes(keyword)?2:1;
    list=found.sort((a,b)=>rank(b)-rank(a)||a.titleIndex.length-b.titleIndex.length);
    limit=24;showResults();
    searchStatus.textContent=(list.length?"找到 "+list.length+" 个课程条目。":"当前条件下没有匹配的条目。")+
      (unavailable?" 有 "+unavailable+" 册暂未读到，可重新搜索。":"");
  }
  search.addEventListener("submit",event=>{event.preventDefault();runSearch(true);});
  more.onclick=()=>{limit+=24;showResults();if(more.hidden)results.lastElementChild?.querySelector("a").focus();};
  if(q.value||level.value||branch.value)runSearch();

  const filters=get("network-filters"),trailList=get("thought-trails"),trailRoute=get("trail-route"),local=get("network-local");
  trailList.addEventListener("focusin", ({target}) => {
    if (trailList.scrollWidth > trailList.clientWidth) target.scrollIntoView({block:"nearest", inline:"nearest"});
  });
  const matches=get("network-matches");
  const nodeSearch=filters.elements.namedItem("node-search");
  const nodeLevel=filters.elements.namedItem("node-level");
  const nodeBranch=filters.elements.namedItem("node-branch");
  const relation=filters.elements.namedItem("relation");
  addOptions(nodeLevel,stageChoices);addOptions(nodeBranch,branchChoices);
  addOptions(relation,[...new Set(edges.map(edge=>edge.kind))].map(kind=>[kind,kind]));
  let active=params.get("node")||trails[0].ids[0];
  const contained=trails.findIndex(path=>path.ids.includes(active));
  const requestedTrail=trails.findIndex(path=>path.title===params.get("trail"));
  let trailIndex=requestedTrail>=0?requestedTrail:Math.max(0,contained);
  if(requestedTrail>=0&&!trails[trailIndex].ids.includes(active))active=trails[trailIndex].ids[0];
  const trailButtons=trails.map((path,i)=>button(path.title,()=>{
    showTrail(i,true);
    get("network").scrollIntoView({block:"start"});
  }));
  trailList.append(...trailButtons);
  function setNode(route,save) {
    active=route;
    const found=trails.findIndex(path=>path.ids.includes(route));
    if(!trails[trailIndex].ids.includes(route)&&found>=0)showTrail(found,false);
    else markTrailNode();
    if(save){
      const url=new URL(location.href);url.searchParams.set("node",route);url.hash="network";
      url.searchParams.set("trail",trails[trailIndex].title);
      history.replaceState(history.state,"",url);
    }
    drawLocal();
  }
  function markTrailNode() {
    for(const control of trailRoute.querySelectorAll("button"))control.setAttribute("aria-pressed",String(control.dataset.route===active));
  }
  function showTrail(index,activate) {
    trailIndex=index;const path=trails[index];
    AtlasStudyState.bindSave(get("save-trail"),{
      id:"trail:"+path.title,type:"path",title:path.title,
      href:"explore.html?"+new URLSearchParams({trail:path.title,node:path.ids[0]})+"#network"
    },"收藏主线","已收藏主线");
    get("trail-summary").textContent=path.summary;
    trailButtons.forEach((item,i)=>item.setAttribute("aria-pressed",String(i===trailIndex)));
    if (trailList.scrollWidth > trailList.clientWidth) {
      const button = trailButtons[index].getBoundingClientRect();
      const list = trailList.getBoundingClientRect();
      if (button.left < list.left || button.right > list.right) {
        trailList.scrollLeft += button.left - list.left - 3;
      }
    }
    trailRoute.replaceChildren(...path.ids.map((route,i)=>{
      const item=el("li"),node=nodes.get(route);
      const choose=button(node.title,()=>setNode(route,true));
      choose.dataset.route=route;
      item.append(choose,el("small",levels[stage(route)].name));
      if(i){
        const edge=edges.find(edge=>edge.from===path.ids[i-1]&&edge.to===route);
        item.append(el("small",edge.kind+" · "+edge.why));
      }
      return item;
    }));
    markTrailNode();
    if(activate)setNode(path.ids[0],true);
  }
  const directPrereqs=route=>edges.flatMap(edge=>{
    if(edge.to===route&&["前置","定义使用"].includes(edge.kind))return [edge.from];
    if(edge.from===route&&edge.kind==="定义依赖")return [edge.to];
    return [];
  });
  async function drawLocal() {
    const node=nodes.get(active);
    const universe=get("discovery-universe-link");
    if(universe)universe.href="universe.html?"+new URLSearchParams({node:active,view:"local"});
    if(!node){
      const requested=active,[book,id]=requested.split("/");
      local.textContent="正在查找课程…";
      try{
        const lessons=await indexBook(book);
        if(active!==requested)return;
        const current=lessons.find(item=>item.route===book+"/"+id);
        if(!current)throw new Error("missing");
        local.replaceChildren(el("h4",current.title),el("p","这门课的跨学段关系尚未编入网络。"),link("打开课程",topic(current.route)));
      }catch{
        if(active===requested)local.replaceChildren(el("p","未找到这个节点。可在思想主线中选择其他节点。"));
      }
      return;
    }
    const h=el("h4",null);
    h.append(link(node.title,topic(active)));
    const related=el("ul",null,"discovery-relations");
    for(const edge of edges) {
      if(relation.value&&edge.kind!==relation.value)continue;
      if(edge.to!==active&&edge.from!==active)continue;
      const outgoing=edge.from===active,next=outgoing?edge.to:edge.from,nextNode=nodes.get(next);
      if(nodeLevel.value&&stage(next)!==nodeLevel.value||nodeBranch.value&&nextNode.subject!==nodeBranch.value)continue;
      const row=el("li");
      row.append(el("small",outgoing?edge.kind+" →":"← "+edge.kind),
        button(nextNode.title,()=>setNode(next,true)),el("small",edge.why));
      related.append(row);
    }
    if(!related.children.length)related.append(el("li","当前筛选下没有直接连接。"));
    const path=el("details",null,"study-disclosure");
    const first=directPrereqs(active),second=first.flatMap(directPrereqs);
    const ordered=[...new Set([...second,...first])].filter(route=>route!==active);
    if(ordered.length){
      const chain=el("ol");
      for(const route of ordered){
        const item=el("li");item.append(link(nodes.get(route).title,topic(route)));chain.append(item);
      }
      path.append(el("summary","查看这课的前置知识"),chain);
    }
    local.replaceChildren(h,el("p",levels[stage(active)].name+" · "+names[node.subject]),related);
    if(ordered.length)local.append(path);
  }
  function findNodes() {
    const needle=normalise(nodeSearch.value),stageFilter=nodeLevel.value,branchFilter=nodeBranch.value;
    matches.hidden=!needle&&!stageFilter&&!branchFilter;
    matches.replaceChildren();
    if(matches.hidden)return;
    const available=[...nodes.values()].filter(node=>(!needle||normalise(node.title).includes(needle))&&
      (!stageFilter||stage(node.route)===stageFilter)&&(!branchFilter||node.subject===branchFilter));
    for(const node of available)matches.append(button(node.title,()=>setNode(node.route,true)));
    if(!available.length)matches.append(el("p","未在已编入思想网络的节点中找到匹配。"));
  }
  filters.addEventListener("submit",event=>event.preventDefault());
  nodeSearch.addEventListener("input",findNodes);
  for(const filter of [nodeLevel,nodeBranch])filter.addEventListener("change",()=>{findNodes();drawLocal();});
  relation.addEventListener("change",drawLocal);
  showTrail(trailIndex,false);drawLocal();
})();

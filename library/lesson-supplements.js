(() => {
  "use strict";
  const {el,topic,script}=AtlasBooks;
  const tex=source=>String(source).replace(/«([^»]+)»/g,(_,m)=>"\\("+m+"\\)");
  const proofs=window.AtlasProofSkeletons=Object.create(null);
  const shards={analysis1:"analysis",analysis2:"analysis",linear:"linear",abstract:"abstract",complex:"complex",functional:"functional"};
  const loaded=new Map();
  function shard(book){
    const name=shards[book];
    if(!name)return Promise.resolve();
    if(!loaded.has(name))loaded.set(name,script("library/proof-skeletons/"+name+".js").catch(error=>{loaded.delete(name);throw error;}));
    return loaded.get(name);
  }
  const proof=(route)=>shard(route.split("/")[0]).then(()=>proofs[route]);
  const lessonLink=([route,title,why])=>{
    const [book,id]=route.split("/");
    const li=el("li");
    li.append(Object.assign(el("a",title),{href:topic(book,{id})+"#definition"}));
    if(why)li.append(el("small",why));
    return li;
  };
  function disclosure(title,...body){
    const details=el("details",null,"topic-disclosure");
    details.append(el("summary",title),...body);
    return details;
  }
  function proofPanel(data){
    const section=el("section",null,"proof-skeleton");
    section.append(el("h3","证明核心思路"),el("p",tex(data.idea)));
    if(data.lemmas.length){
      const list=el("ul");
      list.append(...data.lemmas.map(({route,label})=>lessonLink([route,label])));
      section.append(disclosure("证明用到的前置结论",list));
    }
    let hint=null;
    for(let i=data.hints.length-1;i>=0;i--){
      hint=disclosure("提示 "+(i+1),el("p",tex(data.hints[i])),...(hint?[hint]:[]));
    }
    if(hint)section.append(hint);
    const list=el("ol");
    for(const {title,body} of data.steps){
      const step=el("li");
      step.append(el("strong",title),el("p",tex(body)));
      list.append(step);
    }
    section.append(disclosure("查看分步证明",list));
    if(data.equivalences?.length){
      const equivalent=el("ul");
      equivalent.append(...data.equivalences.map(({route,label})=>lessonLink([route,label])));
      section.append(disclosure("等价表述",equivalent));
    }
    return section;
  }
  function parseLinks(list){
    return list?list.split(";").filter(Boolean).map(pair=>{
      const [route,label]=pair.split("=");
      return {route,label};
    }):[];
  }
  function registerProofs(book,source){
    for(const record of source.trim().split(/^@@ /m).filter(part=>part.trim())){
      const [header,hints,...steps]=record.trim().split(/\r?\n/);
      const [id,idea,list="",equivList=""]=header.split("¦");
      proofs[(id.includes("/")?id:book+"/"+id)]={
        idea,
        lemmas:parseLinks(list),
        equivalences:parseLinks(equivList),
        hints:hints.split("¦"),
        steps:steps.map(line=>{const [title,body]=line.split("¦");return {title,body};})
      };
    }
  }
  function observePanel(panel,start){
    const main=document.getElementById("main");
    function activate(event){
      if(event.detail!==panel.id)return;
      main.removeEventListener("atlas-step",activate);
      start();
    }
    main.addEventListener("atlas-step",activate);
  }
  function setupProof(route,panel){
    if(!Object.hasOwn(shards,route.split("/")[0]))return;
    observePanel(panel,()=>proof(route).then(data=>{if(data)panel.append(proofPanel(data));}).catch(()=>{}));
  }
  function dependencies(book,id,pane){
    fetch("library/topic-deps/"+book+".json").then(response=>response.ok?response.json():{}).then(all=>{
      const entry=all[id];
      if(!entry)return;
      const {prereqs,next,mentions,mentionedBy,related,handcrafted}=entry;
      const card=el("nav",null,"lesson-dependencies");
      card.setAttribute("aria-label","知识脉络");
      card.append(el("h2","知识脉络"));
      for(const [label,rows] of [["前置先修",prereqs],["后续延伸",next],["本课提及",mentions],
        ["提到本课的内容",mentionedBy],["相关概念",related]]){
        if(!rows?.length)continue;
        const list=el("ul");
        list.append(...rows.map(lessonLink));
        card.append(el("h3",label),list);
      }
      if(handcrafted){
        const [href,title]=handcrafted;
        card.append(Object.assign(el("a","打开精讲实验 · "+title),{href}));
      }
      const chapter=pane.querySelector(".reader-chapter-results");
      if(chapter)chapter.after(card);
      else pane.prepend(card);
    }).catch(()=>{});
  }
  window.AtlasLessonSupplements={registerProofs,proof,setupProof,dependencies,observePanel};
})();

(() => {
  "use strict";
  const {el,script}=AtlasBooks;
  const {TeX,topic}=AtlasStudyData;
  const state=AtlasStudyState;
  const txt=(tag,text,style)=>el(tag,TeX(text),style);
  const link=(text,href,style)=>Object.assign(txt("a",text,style),{href});
  const button=(text,action,style="study-button")=>{
    const control=Object.assign(txt("button",text,style),{type:"button"});
    control.onclick=action;
    return control;
  };
  function detail(title,...content) {
    const d=el("details",null,"study-disclosure");d.append(txt("summary",title),...content);return d;
  }
  function section(title,...parts) {
    const node=el("section",null,"study-section");node.append(txt("h3",title),...parts);return node;
  }
  function status(text) {
    const node=txt("p",text,"study-feedback");node.setAttribute("role","status");return node;
  }
  function step(text,hash) {
    const node=link(text,"#"+hash,"study-step-link");node.dataset.stepLink="";return node;
  }
  function persistedText(route,key,field) {
    field.value=state.entry(route)[key]||"";
    field.maxLength=3000;
    function save() {
      if(field.value!==(state.entry(route)[key]||""))state.update(route,{[key]:field.value});
    }
    field.addEventListener("change",save);
    field.addEventListener("input",save);
  }

  function encodeLabState(value) {
    try {
      const bytes=new TextEncoder().encode(JSON.stringify(value));
      let bin="";
      for(const b of bytes)bin+=String.fromCharCode(b);
      return btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
    } catch {return "";}
  }
  function decodeLabState(encoded) {
    if(!encoded||encoded.length>8192)return null;
    try {
      const padded=encoded.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((encoded.length+3)%4);
      const bin=atob(padded);
      const bytes=Uint8Array.from(bin,ch=>ch.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch {return null;}
  }
  function copyShareText(text) {
    if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(text);
    return new Promise((resolve,reject)=>{
      const box=el("textarea");
      box.value=text;box.style.position="fixed";box.style.opacity="0";
      document.body.append(box);box.select();
      try {document.execCommand("copy");resolve();}
      catch(err){reject(err);}
      finally{box.remove();}
    });
  }

  let loadWidgets;
  function getWidgets() {
    if(!loadWidgets)loadWidgets=(async()=>{
      if(!window.AtlasLabMath)await script("library/lab-math.js");
      if(!window.AtlasLabModels)await script("library/lab-models.js");
      if(!window.AtlasLabWidgets)await script("library/lab-widgets.js");
      return window.AtlasLabWidgets;
    })().catch(error=>{loadWidgets=null;throw error;});
    return loadWidgets;
  }
  function workspace(key,entry) {
    const node=el("div",null,"study-workspace");
    node.dataset.lab=key;
    const presentBar=el("div",null,"study-present-bar");
    const presentTitle=txt("strong",entry.title+" · 课堂投屏演示");
    const exitPresent=button("退出全屏演示 (Esc)",()=>setPresenting(false),"study-button study-present-exit");
    presentBar.append(presentTitle,exitPresent);
    const host=el("div",null,"study-workspace-host");
    const stateStatus=status("");
    stateStatus.hidden=true;
    const actions=el("div",null,"study-controls study-save-controls");
    let widget,pending,presenting=false;
    function message(value) {
      stateStatus.textContent=value;stateStatus.hidden=false;
    }
    const presentBtn=button("全屏演示",()=>setPresenting(!presenting));
    function setPresenting(active) {
      presenting=Boolean(active);
      node.classList.toggle("is-presenting",presenting);
      if (presenting) node.scrollTop=0;
      document.documentElement.classList.toggle("atlas-lab-presenting",presenting);
      presentBtn.setAttribute("aria-pressed",String(presenting));
      presentBtn.textContent=presenting?"退出全屏演示":"全屏演示";
    }
    presentBtn.setAttribute("aria-pressed","false");
    document.addEventListener("keydown",event=>{
      if(event.key==="Escape"&&presenting)setPresenting(false);
    });

    const shareBtn=button("复制分享链接",()=>{
      if(!widget||typeof widget.snapshot!=="function")return;
      const encoded=encodeLabState(widget.snapshot());
      if(!encoded){message("当前实验状态未能编码。");return;}
      const url=new URL(location.href);
      if(location.pathname.endsWith("labs.html")) {
        url.searchParams.set("lab",key);
        url.hash="lab-stage";
      } else {
        const [book,id]=(entry.route||"").split("/");
        if(book&&!url.searchParams.get("book"))url.searchParams.set("book",book);
        if(id&&!url.searchParams.get("id"))url.searchParams.set("id",id);
        url.hash="experiment";
      }
      url.searchParams.delete("present");
      url.searchParams.set("s",encoded);
      copyShareText(url.href).then(()=>{
        message("已复制带当前参数的演示链接。");
        window.AtlasSite?.toast?.("已复制带当前参数的演示链接","ok");
      }).catch(()=>{
        history.replaceState(null,"",url);
        message("已将当前参数写入地址栏，可直接复制浏览器链接分享。");
        window.AtlasSite?.toast?.("已将当前参数写入地址栏，可直接复制分享","info");
      });
    });

    const recall=button("载入已存状态",()=>{
      const saved=state.entry(entry.route).workspace;
      if(!widget||!saved)return;
      widget.restore(saved);message("已载入你保存的实验状态。");
    });
    recall.hidden=!state.entry(entry.route).workspace;
    actions.append(presentBtn,shareBtn,button("保存当前实验状态",()=>{
      if(!widget)return;
      const durable=state.update(entry.route,{workspace:widget.snapshot()});
      recall.hidden=false;
      message(durable?"已保存到当前浏览器。":"已保留在本页，浏览器未能写入本地存储。");
    }),recall);
    actions.hidden=true;
    node.append(presentBar,host,actions,stateStatus);
    function start() {
      if(!pending) {
        host.replaceChildren(status("正在打开实验…"));
        pending=getWidgets().then(api=>{
          widget=api.mount(key);
          host.replaceChildren(widget.node);actions.hidden=false;
          const urlParams=new URLSearchParams(location.search);
          const shared=decodeLabState(urlParams.get("s"));
          if(shared&&typeof widget.restore==="function") {
            try {
              widget.restore(shared);
              message("已还原分享链接中的实验参数。");
            } catch(restoreError) {
              console.warn("无法还原分享参数",restoreError);
            }
          }
          if(!shared&&urlParams.get("restore")==="1"&&!recall.hidden)recall.click();
          if(urlParams.get("present")==="1")setPresenting(true);
        }).catch(error=>{
          console.error(error);
          pending=null;host.replaceChildren(status("实验加载失败。"),button("重试",start));
        });
      }
      return pending;
    }
    return {node,start,pause:()=>{if(presenting)setPresenting(false);widget?.pause?.();}};
  }

  function anatomy(entry) {
    const row=el("div",null,"study-term-list");
    const current=el("div",null,"study-clause");
    current.setAttribute("aria-live","polite");
    const terms=entry.terms.map(([term,meaning,example],i)=>button(term,()=>show(i),"study-term"));
    function show(index) {
      terms.forEach((control,i)=>control.setAttribute("aria-pressed",String(i===index)));
      const [term,meaning,example]=entry.terms[index];
      current.replaceChildren(txt("strong",term),txt("p",meaning),txt("p",example));
    }
    row.append(...terms);show(0);
    const result=section("逐句查看条件",row,current);
    result.append(step("到实验中改变条件","experiment"));
    return result;
  }

  function proof(entry,report) {
    const frame=el("div",null,"study-proof");
    const body=el("div",null,"study-proof-position");
    const ledger=el("ol",null,"study-proof-ledger");
    const controls=el("div",null,"study-controls");
    const notices=status("");
    let index=0,level=0;
    const verified=new Set();
    const previous=button("回到上一段",()=>{index--;show(true);});
    const forward=button("继续推理",()=>{index++;show(true);});
    const hint=button("看一级提示",()=>{level++;presentHint();});
    const hintText=el("p",null,"study-hint");hintText.hidden=true;
    controls.append(previous,hint,forward);
    function presentHint() {
      const part=entry.proof[index];
      hintText.textContent=TeX(part[3+level]);
      hintText.hidden=false;
      hint.textContent=level===1?"看二级提示":"看完整推导";
      hint.hidden=level===3;
      if(level===3)forward.hidden=index===entry.proof.length-1;
    }
    function show(focus) {
      const [question,answer,wrong,error,,,explanation]=entry.proof[index];
      level=0;
      previous.hidden=index===0;forward.hidden=!verified.has(index)||index===entry.proof.length-1;
      hint.hidden=false;hint.textContent="看一级提示";hintText.hidden=true;
      notices.hidden=!verified.has(index);notices.textContent=verified.has(index)?TeX(explanation):"";
      delete notices.dataset.outcome;
      const heading=txt("h4",question);heading.tabIndex=-1;
      const options=el("div",null,"study-options");
      const choices=index%2?[[answer,true],[wrong,false]]:[[wrong,false],[answer,true]];
      for(const [label,isAnswer] of choices) {
        options.append(button(label,()=>{
          notices.hidden=false;
          notices.dataset.outcome=isAnswer?"pass":"fail";
          notices.textContent=TeX(isAnswer?explanation:error);
          if(!isAnswer)return;
          verified.add(index);
          ledger.children[index].textContent=TeX(explanation);
          ledger.children[index].hidden=false;
          if(index!==entry.proof.length-1)forward.hidden=false;
          if(verified.size===entry.proof.length){
            report({proof:true});
            notices.append(" 已核对全部推理步骤。");
          }
        }));
      }
      body.replaceChildren(heading,options);
      if(focus)heading.focus({preventScroll:true});
    }
    for(const _part of entry.proof) {
      const item=el("li");item.hidden=true;ledger.append(item);
    }
    const proofs=entry.proof.map(part=>txt("li",part[6]));
    const full=el("ol");full.append(...proofs);
    frame.append(body,notices,hintText,controls,ledger,detail("查看完整证明",full));show(false);
    return section(entry.proofTitle,frame);
  }

  function transfer(entry,report) {
    const [question,right,wrong,help,solution]=entry.transfer;
    const choices=el("div",null,"study-options");
    const feedback=status("");feedback.hidden=true;
    for(const [label,valid] of [[right,true],[wrong,false]])choices.append(button(label,()=>{
      feedback.dataset.outcome=valid?"pass":"fail";
      feedback.textContent=TeX(valid?solution:help);
      feedback.hidden=false;
      if(valid)report({transfer:true});
    }));
    return section("试用到新问题",txt("p",question),choices,feedback,detail("查看解答",txt("p",solution)));
  }

  function relatedList(links) {
    const list=el("ul",null,"study-context-links");
    for(const [relation,route,title] of links) {
      const li=el("li");li.append(txt("small",relation),link(title,topic(route)));list.append(li);
    }
    return list;
  }
  const modeFromUrl=()=>{
    const value=new URLSearchParams(location.search).get("mode");
    return ["quick","research"].includes(value)?value:"explore";
  };
  const modeDefault=(mode,hasLab)=>mode==="quick"?"definition":mode==="research"?(hasLab?"experiment":"reason"):"question";

  function install({route,entry,level,head,panels,bookExample,course,chapter,chapterTheorems,predictionInput,notes}) {
    const main=head.closest("main"),layout=main.parentElement;
    const deep=AtlasStudyData.byRoute[route];
    main.dataset.study="true";main.dataset.hasWorkspace=String(!!deep);
    const saved=state.entry(route);
    const cleanTitle=entry.title.replace(/\\\((.*?)\\\)/g,"$1");
    state.visit(route,cleanTitle);
    persistedText(route,"prediction",predictionInput);
    persistedText(route,"notes",notes);
    const use=el("fieldset",null,"study-modes");use.append(el("legend","学习模式"));
    const quick=el("div",null,"study-quick");
    const readings=bookExample.filter(Boolean).map(text=>txt("p",text));
    if(readings.length)quick.append(section("例子与边界",...readings));
    if(deep)quick.append(section("联系",relatedList(deep.relations)));
    panels.definition.append(quick);

    const pane=el("aside",null,"study-context");pane.id="study-context";
    const notebook=el("textarea");notebook.rows=3;
    const note=el("label",null,"study-field");note.append(el("span","我的探索笔记"),notebook);
    persistedText(route,"notebook",notebook);
    const records=el("p",null,"study-records");
    function syncRecords(value) {
      const activities=[value.proof?"已核对推理":null,value.transfer?"已核对迁移题":null].filter(Boolean);
      records.textContent=["已浏览",...activities].join(" · ");
    }
    function report(patch) {
      state.update(route,patch);syncRecords(state.entry(route));
    }
    syncRecords(saved);
    const context=detail("课内联系与笔记",txt("p",level+" · "+course,"study-context-course"),txt("p",chapter,"study-context-chapter"));
    context.classList.add("study-context-panel");
    if(deep)context.append(relatedList(deep.relations));
    else {
      const existing=[...panels.definition.querySelectorAll(".related-topics a")];
      if(existing.length)context.append(section("课内关联",...existing.map(anchor=>anchor.cloneNode(true))));
    }
    context.append(link("在数学星图中查看","universe.html?"+new URLSearchParams({node:route,view:"local"}),"study-step-link"),
      link("查看思想主线","explore.html?node="+encodeURIComponent(route)+"#network","study-step-link"),
      note,records);
    if(!state.durable())context.append(txt("p","当前浏览器无法写入学习记录。","study-records"));
    if(chapterTheorems)pane.append(chapterTheorems);
    pane.append(context);layout.append(pane);layout.classList.add("study-layout");
    const wide=matchMedia("(min-width: 1180px)");
    context.open=wide.matches;
    wide.addEventListener("change",event=>{context.open=event.matches;});

    const nav=layout.querySelector(".course-menu");
    const toggleMenu=button("折叠目录",()=>{
      const hidden=layout.classList.toggle("study-menu-hidden");
      toggleMenu.setAttribute("aria-expanded",String(!hidden));
      toggleMenu.textContent=hidden?"展开目录":"折叠目录";
    },"study-button study-toggle-menu");
    if(nav){nav.id="study-course-navigation";toggleMenu.setAttribute("aria-controls",nav.id);}
    toggleMenu.setAttribute("aria-expanded","true");
    const focus=button("专注阅读",()=>{
      const active=layout.classList.toggle("study-focus");
      focus.setAttribute("aria-pressed",String(active));focus.textContent=active?"退出专注":"专注阅读";
    });
    focus.setAttribute("aria-pressed","false");
    const toolbar=el("div",null,"study-toolbar");
    const adjustments=el("div",null,"study-adjustments");adjustments.append(toggleMenu,focus);
    toolbar.append(use,adjustments);head.after(toolbar);

    function changeMode(mode) {
      const url=new URL(location.href);
      if(mode==="explore")url.searchParams.delete("mode");
      else url.searchParams.set("mode",mode);
      url.hash=modeDefault(mode,!!deep);
      if(url.href!==location.href)history.pushState(null,"",url);
      syncMode();window.dispatchEvent(new PopStateEvent("popstate"));
    }
    for(const [key,label] of [["quick","速览"],["explore","探索"],["research","研究"]]) {
      const item=button(label,()=>changeMode(key));
      item.dataset.modeChoice=key;use.append(item);
    }
    function syncMode() {
      const mode=modeFromUrl();main.dataset.studyMode=mode;
      for(const control of use.querySelectorAll("button"))control.setAttribute("aria-pressed",String(mode===control.dataset.modeChoice));
    }
    syncMode();
    window.addEventListener("popstate",syncMode);
    window.addEventListener("pageshow",syncMode);

    if(!deep)return;
    const bench=workspace(deep.key,deep);
    const host=el("div",null,"study-benchmark");
    const heading=txt("h2",deep.title+"实验");
    heading.id="study-experiment-heading";host.setAttribute("role","region");host.setAttribute("aria-labelledby",heading.id);
    const observe=el("textarea");observe.rows=2;persistedText(route,"observation",observe);
    const observation=el("label",null,"study-field");observation.append(el("span","写下观察结果与修正后的猜想"),observe);
    host.append(heading,txt("p",deep.explore,"study-prompt"),bench.node,
      detail("记录观察与修正猜想",observation),step("用正式表述核对发现","definition"));
    const textbook=panels.experiment.querySelector(".study-textbook");
    if(textbook&&new URLSearchParams(location.search).has("view"))textbook.after(host);
    else if(textbook)textbook.before(host);
    else panels.experiment.append(host);
    panels.definition.querySelector(".study-quick").before(anatomy(deep));
    panels.reason.insertBefore(proof(deep,report),panels.reason.children[1]);
    panels.boundary.insertBefore(section("构造反例并核对条件",txt("p",deep.counter),step("在同一个实验里试试","experiment")),panels.boundary.children[1]);
    panels.transfer.insertBefore(transfer(deep,report),panels.transfer.children[1]);
    const openQuestion=section("开放研究",txt("p",deep.research),detail("记录我的论证",note.cloneNode(true)));
    openQuestion.classList.add("study-research-only");
    const researchNote=openQuestion.querySelector("textarea");
    persistedText(route,"research",researchNote);
    panels.reason.append(openQuestion);
    main.addEventListener("atlas-step",event=>{
      if(event.detail==="experiment")bench.start();
      else bench.pause();
    });
  }

  window.AtlasStudy={install,workspace,relatedList,modeDefault};
})();

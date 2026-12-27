(() => {
  "use strict";
  const {info,courses,courseOf,levels,levelOf,catalogUrl,load,script,topic,el}=AtlasBooks;
  const main=document.getElementById("main");
  const q=new URLSearchParams(location.search);
  const requested=q.get("book"), id=q.get("id");
  const link=(text,href) => Object.assign(el("a",text),{href});
  function disclosure(title,body) {
    const d=el("details",null,"topic-disclosure");
    d.append(el("summary",title),el("p",body));return d;
  }
  async function loadModels(key) {
    if(info[key].modelScript) return script(info[key].modelScript);
    await script("library/models-"+key+".js");
    const extensions={
      analysis2:["extra","topology","applications"],
      linear:["extra","results1","results2","results3","results4"],
      abstract:["results1","results2","results3"]
    };
    for(const extension of extensions[key]||[]) {
      await script("library/models-"+key+"-"+extension+".js");
    }
  }
  async function open() {
    const key=requested==="analysis"?(id?.startsWith("analysis1-")?"analysis1":"analysis2"):requested;
    const courseKey=courseOf(key);
    if(!courseKey)throw new Error("missing");
    const course=courses[courseKey];
    const level=levelOf(courseKey);
    const book=await load(key);
    const ci=book.chapters.findIndex(c=>c.entries.some(e=>e.id===id));
    if(ci<0)throw new Error("missing");
    const c=book.chapters[ci],ix=c.entries.findIndex(e=>e.id===id),e=c.entries[ix];
    const asLink=(entry,source=key)=>[topic(source,entry),entry.title];
    const flat=book.chapters.flatMap(ch=>ch.entries),globalIndex=flat.indexOf(e);
    let courseUrl=catalogUrl(level,courseKey);
    let catalog=catalogUrl(level,courseKey,ci+(info[key].firstChapter??1));
    let directoryChapter=c,editionContext=null,editionTable=null;
    if(q.has("edition")&&q.has("volume")) {
      const catalogLevel=Object.hasOwn(levels,q.get("catalogLevel"))?q.get("catalogLevel"):level;
      const context={edition:q.get("edition"),volume:q.get("volume"),chapter:q.get("chapter"),catalogLevel};
      const navigation=AtlasEditionNavigation;
      try {
        await script(catalogLevel==="university"?"library/univ-edition-maps.js":"library/school-edition-maps.js");
        const volume=navigation.valid(context,catalogLevel);
        if(volume) {
          const table=await navigation.mapped(volume);
          const selected=table.chapters[Number(context.chapter)-1];
          if(selected?.entries.some(entry=>entry.id===id&&(entry.mappedSource??selected.source)===key)) {
            directoryChapter=selected;
            editionContext=context;
            editionTable=table;
            courseUrl=navigation.courseLink(catalogLevel,context.volume,context.edition);
            catalog=navigation.courseLink(catalogLevel,context.volume,context.edition,context.chapter);
          }
        }
      } catch { /* The canonical course route is still usable. */ }
    }
    let previous,next;
    if(editionTable) {
      previous=AtlasEditionNavigation.adjacent(editionTable,editionContext,-1);
      next=AtlasEditionNavigation.adjacent(editionTable,editionContext,1);
    } else {
      previous=flat[globalIndex-1]?asLink(flat[globalIndex-1]):null;
      next=flat[globalIndex+1]?asLink(flat[globalIndex+1]):null;
      const sequence=level==="university"?course.sources:Object.keys(courses).filter(id=>levelOf(id)===level);
      const volumeIndex=sequence.indexOf(key);
      if(!previous&&volumeIndex>0) {
        const source=sequence[volumeIndex-1],volume=await load(source);
        previous=asLink(volume.chapters.at(-1).entries.at(-1),source);
      }
      if(!next&&sequence[volumeIndex+1]) {
        const source=sequence[volumeIndex+1],volume=await load(source);
        next=asLink(volume.chapters[0].entries[0],source);
      }
    }
    window.bookLessonNavigation={
      lessons:directoryChapter.entries.map(entry=>[AtlasEditionNavigation.lessonLink(key,entry,editionContext),entry.title]),
      index:directoryChapter.entries.findIndex(entry=>entry.id===id&&(entry.mappedSource??key)===key),
      catalog:editionTable?[courseUrl,"本册目录"]:[catalog,"本章目录"],previous,next
    };
    const route=key+"/"+id;
    const href=AtlasEditionNavigation.lessonLink(key,e,editionContext);
    AtlasStudyState.bindSave(document.getElementById("save-lesson"),{
      id:"lesson:"+route,type:"lesson",title:e.title,href
    });
    const boundary=document.getElementById("save-boundary");
    if(e.pitfall)AtlasStudyState.bindSave(boundary,{
      id:"boundary:"+route,type:"boundary",title:e.title,href:href+"#boundary",text:e.pitfall
    },"加入反例本","已加入反例本");
    const star=document.getElementById("see-star");
    star.href="universe.html?"+new URLSearchParams({node:route,view:"local"});
    star.hidden=false;
    const study=AtlasStudyData.byRoute[route];
    let material;
    async function textbookMaterial() {
      if(e.model!=="formula") await loadModels(key);
      if(e.model==="formula"&&level!=="university"&&!AtlasFormulaActivities.lookup(key,id))
        await script("library/formula-activities-k12.js");
      const authored=e.model==="formula"?null:info[key].modelScript?AtlasTextbookModels[e.model]:AtlasModels.byBook[key](e,c);
      if(e.model!=="formula"&&!authored)throw new Error("缺少实验 "+e.id);
      const model=e.modelCase===undefined?authored:{...authored,defaultCase:e.modelCase};
      const specs=AtlasCourseExperiments.plan(key,e,ci,model,AtlasFormulaActivities.lookup(key,id));
      return {model,experiment:AtlasCourseExperiments.create(specs,e,q.get("view"),key)};
    }
    const getMaterial=()=>material??=textbookMaterial().catch(error=>{material=null;throw error;});
    const original=study?null:await getMaterial();
    const displayCourse=editionTable?.name??course.name;
    const displayLevel=editionContext?.catalogLevel??level;
    const stageLabel=levels[displayLevel].name+"课程";
    const stageUrl=displayLevel==="university"?catalogUrl(displayLevel):
      AtlasEditionNavigation.courseLink(displayLevel,undefined,editionContext?.edition);
    document.title=e.title.replace(/\\\(([\s\S]*?)\\\)/g,"$1")+" · "+displayCourse+" · 数学图志";
    const stageNav=document.getElementById("stage-nav");
    stageNav.textContent=stageLabel;stageNav.href=stageUrl;
    const head=el("header",null,"reader-heading");
    const crumb=el("nav",null,"lesson-crumb");
    crumb.setAttribute("aria-label","当前位置");
    crumb.append(link(stageLabel,stageUrl),el("span","/"),link(displayCourse,courseUrl),
      el("span","/"),link(directoryChapter.title,catalog));
    const lessonKind=el("p",AtlasBooks.entryLabel(e,level),"lesson-kind");
    head.append(crumb,el("h1",e.title),lessonKind);
    const tabs=el("nav",null,"step-tabs"),list=el("ol");tabs.setAttribute("aria-label","本课学习顺序");tabs.append(list);
    const formalTitle=e.kind.includes("定义")?"正式定义":e.kind==="定理"?"定理陈述":
      level==="primary"&&e.kind==="命题"?"核心规律":"正式表述";
    const steps=[["question","问题引入"],["experiment","猜想与实验"],["definition",formalTitle],
      ["reason","示范推理"],["boundary","反例辨析"],["transfer","独立迁移"]];
    const panels={}; main.replaceChildren(head,tabs);
    for(const [i,[slug,title]] of steps.entries()) {
      const li=el("li"),a=link("","#"+slug);
      const order=el("span",String(i+1));order.setAttribute("aria-hidden","true");
      a.append(order,document.createTextNode(title));li.append(a);list.append(li);
      const panel=el("section",null,"reader-question topic-panel");panel.id=slug;
      panel.append(el("span","第 "+(i+1)+" 步 · "+title,"topic-step"));
      panels[slug]=panel;main.append(panel);
    }
    panels.question.append(el("h2",study?.ask||e.question||AtlasPalette.text(original?.model?.prompt)||e.title),
      study?el("p",study.intuition,"lesson-lead"):original.experiment.intro());
    const prediction=el("details",null,"topic-disclosure prediction");
    prediction.append(el("summary","先写下我的猜想"));
    const predictionLabel=el("label",null,"transfer-response");
    const predictionInput=el("textarea");predictionInput.rows=2;
    predictionLabel.append(el("span",study?AtlasStudyData.TeX(study.explore):"动手之前，写下你预计会发生什么，以及你的理由。"),predictionInput);
    prediction.append(predictionLabel);
    const experimentHead=el("div",null,"course-experiment-head");
    experimentHead.append(panels.experiment.firstElementChild,prediction);
    panels.experiment.append(experimentHead);
    if(original)panels.experiment.append(original.experiment.node);
    else {
      const textbook=el("details",null,"study-disclosure study-textbook");
      const body=el("div");
      textbook.append(el("summary","教材中的其他表现形式"),body);
      panels.experiment.append(textbook);
      let shown=false;
      const reveal=()=>{
        if(!textbook.open||shown)return;
        shown=true;
        body.replaceChildren(el("p","正在读取教材表现形式…"));
        getMaterial().then(({experiment})=>body.replaceChildren(experiment.node)).catch(error=>{
          const retry=el("button","重试");retry.type="button";
          retry.onclick=reveal;shown=false;
          body.replaceChildren(el("p","教材表现形式加载失败。"),retry);console.error(error);
        });
      };
      textbook.addEventListener("toggle",reveal);
      if(q.has("view")){textbook.open=true;reveal();}
    }
    panels.definition.append(el("h2",e.title),el("p",study?.formal?AtlasStudyData.TeX(study.formal):e.statement,"formal-statement"));
    const exampleNote=el("details",null,"topic-disclosure statement-snapshot");
    exampleNote.append(el("summary","用当前算例对照表述"));
    async function syncExample() {
      if(!exampleNote.open || panels.definition.hidden) return;
      let example;
      try {
        const {experiment}=await getMaterial();
        if(!exampleNote.open||panels.definition.hidden)return;
        example=experiment.snapshot();
      } catch(error) {
        example=el("p","教材算例暂时无法读取，关闭后可再次打开。");
        console.error(error);
      }
      const previous=exampleNote.children[1];
      if(previous) previous.replaceWith(example);
      else exampleNote.append(example);
    }
    exampleNote.addEventListener("toggle",syncExample);
    new MutationObserver(syncExample).observe(panels.definition,{attributes:true,attributeFilter:["hidden"]});
    panels.definition.append(exampleNote);
    if(e.relatedIds?.length){
      const nav=el("nav",null,"related-topics");nav.setAttribute("aria-label","相关课页");
      for(const otherId of e.relatedIds){
        const other=flat.find(item=>item.id===otherId);
        if(other)nav.append(link(other.title+" →",topic(key,other)));
      }
      panels.definition.append(nav);
    }
    panels.reason.append(el("h2","示范推理"),el("p",e.example));
    AtlasLessonSupplements.setupProof(route,panels.reason);
    document.querySelector(".topic-site-actions")?.append(AtlasExportNotes.menu(e.title,[{route,entry:e}]));
    panels.boundary.append(el("h2","检查适用条件"),el("p",e.pitfall));
    const attempt=el("label",null,"transfer-response");
    const notes=el("textarea");notes.rows=3;notes.placeholder="写下你用到的条件、计算或反例";
    attempt.append(el("span","我的判断与理由"),notes);
    panels.transfer.append(el("h2",e.exercise),attempt,disclosure("核对思路与答案",e.answer));
    if(level!=="university") {
      const suffix={primary:"p",junior:"j",senior:"h"}[level];
      const startDrills=()=>{
        panels.transfer.querySelector(".drill-load-error")?.remove();
        script("library/k12-drills.js").then(()=>script("library/k12-drills-"+suffix+".js"))
          .then(()=>{
            const pack=window.AtlasK12Drills?.[route];
            if(pack)panels.transfer.append(window.AtlasDrillUI.create(pack,route));
          }).catch(error=>{
            console.error(error);
            const note=el("p","三题分层练习暂时未能加载，请检查网络后重试。","drill-load-error");
            note.setAttribute("role","status");
            const retry=Object.assign(el("button","重新加载","study-button"),{type:"button"});
            retry.onclick=startDrills;
            note.append(" ",retry);
            panels.transfer.append(note);
          });
      };
      AtlasLessonSupplements.observePanel(panels.transfer,startDrills);
    }
    await script("course-menu.js");
    const chapterTheorems=AtlasChapterTheorems.sidebar(directoryChapter,key,displayLevel,id,editionContext);
    AtlasStudy.install({route,entry:e,level:levels[level].name,course:course.name,chapter:c.title,chapterTheorems,
      head,panels,bookExample:[e.example,e.pitfall],predictionInput,notes});
    AtlasLessonSupplements.dependencies(key,id,document.getElementById("study-context"));
    await script("lesson-reader.js");
  }
  open().catch(error=>{
    const message=error.message==="missing"?"这个条目不在当前教材中。":"课程暂时无法打开。";
    const level=levelOf(courseOf(requested));
    main.replaceChildren(el("h1",message),link("返回"+levels[level].name+"课程目录",catalogUrl(level)));
    console.error(error);
  });
})();

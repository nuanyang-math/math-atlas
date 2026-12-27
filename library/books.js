(() => {
  "use strict";
  window.MathBooks = {};
  window.AtlasAbstractResults = {};
  window.AtlasLinearResults = {};
  window.Analysis2Chapters = {};
  const lessonParts = new Map();
  window.analysisNotes=(number,source)=>{
    const entries=window.Analysis2Chapters[number].entries;
    for(const line of source.trim().split(/\r?\n/)){
      const [id,q,p]=line.split("¦").map(s=>s.replace(/«([^»]+)»/g,(_,t)=>"\\("+t+"\\)"));
      const e=entries.find(e=>e.id===id);
      if(!e) throw new Error("未知课程："+id);
      e.question=q;e.pitfall=p;
    }
  };
  // Chapter manuscripts use «…» for TeX and a separate field for each teaching step.
  window.analysisChapter = (title, manuscript) => ({
    title, entries: manuscript.trim().split(/\r?\n/).map(line => {
      const [page,mark,title,statement,example,exercise,answer,model] = line.split("¦")
        .map(s => s.trim().replace(/«([^»]+)»/g, (_,tex) => "\\("+tex+"\\)"));
      const kind = {D:"定义",T:"定理",L:"引理",C:"推论"}[mark[0]];
      const number = mark[1]==="~" ? "" : mark.slice(1).replace(/'$/,"′");
      return {id:mark.toLowerCase().replaceAll(".","-").replace("'","p"),kind,number,
        title,page:Number(page),statement,example,exercise,answer,model};
    })
  });
  const recordKinds = {D:"定义",T:"定理",L:"引理",C:"推论",P:"命题",M:"方法"};
  function addChapter(key, ordinal, title, manuscript) {
    const entries = manuscript.trim().split(/\r?\n/).filter(line=>line.trim()).map(line=>{
      const [locator, mark, id, title, modelSpec, question, statement, example, pitfall, exercise, answer, views] =
        line.split("¦").map(s=>s.trim().replace(/«([^»]+)»/g,(_,tex)=>"\\("+tex+"\\)"));
      const level=info[key]?.level;
      const school=level&&level!=="university";
      const original=locator==="原创";
      const [page, sourceRef] = school||original?[null,locator]:locator.split(" ");
      if (!recordKinds[mark[0]] || !id || !answer || !locator || (!school&&!original&&!Number(page))) {
        throw new Error("课程字段不全 · "+key+" · "+line);
      }
      const number = mark.slice(1);
      const [model, modelCase] = modelSpec.split("@");
      return {id, title, number, kind:recordKinds[mark[0]], page:page===null?null:Number(page), sourceRef,
        model, question, statement, example, pitfall, exercise, answer,
        ...(modelCase===undefined?{}:{modelCase:Number(modelCase)}),
        ...(views?{views:views.split(",")}:{})};
    });
    if(!lessonParts.has(key))lessonParts.set(key,new Map());
    lessonParts.get(key).set(ordinal,{title,entries});
  }
  function addChapters(key, manuscript, extend=false) {
    for(const chapter of manuscript.trim().split(/^@@ /m).filter(part=>part.trim())) {
      const newline=chapter.indexOf("\n");
      const [ordinal,title]=chapter.slice(0,newline).trim().split("¦");
      const index=Number(ordinal);
      const previous=extend?lessonParts.get(key)?.get(index):null;
      addChapter(key,index,previous?.title||title,chapter.slice(newline+1));
      if(previous){
        const added=lessonParts.get(key).get(index);
        added.entries=previous.entries.concat(added.entries).sort((a,b)=>a.page-b.page);
      }
    }
  }
  const info = {
    analysis1: {name:"数学分析（上册）",volume:"上册",offset:19},
    analysis2: {name:"数学分析（下册）",volume:"下册",offset:20,firstChapter:9},
    linear: {name:"高等代数学",offset:16},
    abstract: {name:"抽象代数"},
    functional: {name:"泛函分析",offset:13,
      parts:[0,1,2,3,4,5,6], scope:"收录所给扫描件中的绪论及第 1 至第 6 章。"},
    complex: {name:"复变函数",offset:7,
      parts:[1,2,3,4,5,6,7,8,9]},
    ode: {name:"常微分方程",
      parts:[1,2,3,4,5,6], scope:"第 1 章为原创基础导读，第 2 至第 6 章依据习题解答选题编排。"}
  };
  const courses = {
    analysis:{name:"数学分析",sources:["analysis1","analysis2"]},
    linear:{name:info.linear.name,sources:["linear"]},
    abstract:{name:info.abstract.name,sources:["abstract"]},
    functional:{name:info.functional.name,sources:["functional"]},
    complex:{name:info.complex.name,sources:["complex"]},
    ode:{name:info.ode.name,sources:["ode"]}
  };
  const courseOf = source => Object.keys(courses).find(key=>courses[key].sources.includes(source));
  const levels={
    university:{name:"本科",summary:"选择课程，按章节学习。也可以搜索定义、定理和方法。"},
    primary:{name:"小学",summary:"按一到六年级的册次进入章节，也可以直接搜索知识点。"},
    junior:{name:"初中",summary:"按七至九年级的册次进入章节，或直接搜索知识点。"},
    senior:{name:"高中",summary:"按必修和选择性必修的册次进入章节，或直接搜索知识点。"}
  };
  const levelOf=key=>courses[key]?.level||"university";
  function catalogUrl(level,key,chapter) {
    const params=new URLSearchParams();
    if(level!=="university")params.set("level",level);
    if(key)params.set("book",key);
    if(chapter)params.set("chapter",chapter);
    return "courses.html"+(params.size?"?"+params:"");
  }
  function registerEdition(id, edition, course = id) {
    info[id]=edition;
    if (courses[course]) courses[course].sources.push(id);
    else courses[course]={name:edition.name,sources:[id],level:edition.level};
  }
  function script(src) {
    return new Promise((resolve,reject) => {
      function append(retry) {
        const element = document.createElement("script");
        element.src = src;
        element.onload = resolve;
        element.onerror = () => {
          element.remove();
          if(retry) reject(new Error(src));
          else setTimeout(()=>append(true),180);
        };
        document.head.append(element);
      }
      append(false);
    });
  }
  const loads = new Map();
  function supplementedBook(key) {
    const source=window.MathBooks[key];
    const sections=Object.values(key==="abstract"?window.AtlasAbstractResults:window.AtlasLinearResults).flat();
    return {...source,chapters:source.chapters.map((chapter,i)=>({
      ...chapter,entries:chapter.entries.concat(sections.filter(e=>(e.chapterIndex??Number(e.number.split(".")[0]))===i+1),
        lessonParts.get(key)?.get(i+1)?.entries || [])
        .sort((a,b)=>a.page-b.page)
    }))};
  }
  async function loadBook(key) {
    const meta=info[key];
    if (meta.textbook) {
      await script("library/textbooks/"+key+".js");
      const chapters=[...lessonParts.get(key)].sort(([a],[b])=>a-b).map(([,chapter])=>chapter);
      return {title:meta.name,chapters};
    }
    if (meta.parts) {
      await Promise.all(meta.parts.map(n=>script("library/"+key+"-c"+n+".js")));
      return partBook(key);
    }
    if(key==="analysis2"){
      const chapters=Array.from({length:8},(_,i)=>meta.firstChapter+i);
      await Promise.all(chapters.map(n=>script("library/analysis2-c"+n+".js")));
      return {title:info[key].name,chapters:Object.values(window.Analysis2Chapters)};
    }
    if(key==="abstract" || key==="linear"){
      const parts=key==="abstract"?[1,2,3]:[1,2,3,4];
      // Chapter 6 is initialized by abstract.js. Its extension must never run first.
      const base=script("library/"+key+".js");
      const manuscript=key==="abstract"?base.then(()=>script("library/abstract-advanced.js")):base;
      await Promise.all([manuscript,...parts.map(n=>script("library/"+key+"-results"+n+".js"))]);
      return supplementedBook(key);
    }
    await script("library/"+key+".js");
    return window.MathBooks[key];
  }
  function partBook(key) {
    return {title:info[key].name,chapters:info[key].parts.map(n=>lessonParts.get(key).get(n))};
  }
  function load(key) {
    if (!Object.hasOwn(info,key)) return Promise.reject(new Error("教材不存在"));
    if (!loads.has(key)) {
      loads.set(key, loadBook(key).catch(error => { loads.delete(key); throw error; }));
    }
    return loads.get(key);
  }
  async function loadCourse(key) {
    const course=courses[key];
    const books=await Promise.all(course.sources.map(load));
    const chapters=books.flatMap((book,i)=>book.chapters.map((chapter,sourceIndex)=>({
      ...chapter,source:course.sources[i],sourceIndex
    })));
    return {...course,chapters};
  }
  function topic(key, entry) {
    return "topic.html?" + new URLSearchParams({book:key,id:entry.id});
  }
  function kindLabel(kind,level) {
    return level==="primary"&&kind==="命题"?"性质":kind;
  }
  function entryLabel(entry,level) {
    const numbered=entry.number?" "+entry.number:"";
    if(entry.kind==="札记" && entry.sourceKind)return "原书"+entry.sourceKind+numbered+" · 札记";
    return kindLabel(entry.kind,level)+numbered;
  }
  function el(tag,text,cls) {
    const result = document.createElement(tag);
    if (text !== undefined && text !== null) result.textContent = text;
    if (cls) result.className = cls;
    return result;
  }
  window.AtlasBooks = {info,courses,courseOf,levels,levelOf,catalogUrl,script,load,loadCourse,topic,el,supplementedBook,
    kindLabel,entryLabel,addChapter,addChapters,partBook,registerEdition};
})();

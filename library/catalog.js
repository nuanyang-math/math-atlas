(() => {
  "use strict";
  const {info,courses,courseOf,levels,levelOf,catalogUrl,loadCourse,script,el} = AtlasBooks;
  const {mapped,courseLink,lessonLink}=AtlasEditionNavigation;
  const {names,forLesson,displayName} = AtlasBranches;
  const params = new URLSearchParams(location.search);
  const requested = params.get("book");
  const requestedCourse = Object.hasOwn(courses,requested) ? requested : courseOf(requested);
  const desiredLevel=params.get("level");
  const fromEdition=params.has("edition")&&Object.hasOwn(levels,desiredLevel);
  const level=fromEdition?desiredLevel:requestedCourse?levelOf(requestedCourse):Object.hasOwn(levels,desiredLevel)?desiredLevel:"university";
  const levelCourses=Object.keys(courses).filter(id=>levelOf(id)===level);
  let key=levelCourses.includes(requestedCourse)?requestedCourse:levelCourses[0];
  let activeEdition="";
  const search = document.querySelector("#topic-search");
  const editionSelect=document.querySelector("#edition-select");
  const kind = document.querySelector("#kind");
  const field = document.querySelector("#field");
  const chapter = document.querySelector("#chapter");
  const results = document.querySelector("#book-results");
  const status = document.querySelector("#matches");
  const indexLink = (text,url) => Object.assign(el("a",text), {href:url});
  const aliases=[
    [/fourier|傅立叶/g,"傅里叶"],[/cauchy|柯西/g,"柯西"],[/riemann/g,"黎曼"],
    [/bolzano|波尔查诺/g,"博尔查诺"],[/weierstrass|魏尔施特拉斯|维尔斯特拉斯/g,"魏尔斯特拉斯"],
    [/taylor|泰勒/g,"泰勒"],[/lagrange|拉格朗日/g,"拉格朗日"],[/leibniz/g,"莱布尼茨"],
    [/lebesgue/g,"勒贝格"],[/euler/g,"欧拉"],[/dirichlet|狄利克雷|狄里克雷/g,"狄利克雷"],
    [/jordan|约当|若当|约尔当/g,"若尔当"],[/schwarz|施瓦茨/g,"施瓦尔茨"],
    [/jacobi|雅可比/g,"雅可比"],[/hesse|hessian|黑塞/g,"海森"],[/abel/g,"阿贝尔"],
    [/bernstein|伯恩斯坦/g,"伯恩斯坦"],[/euclid|欧几里得/g,"欧氏"],
    [/parseval/g,"帕塞瓦尔"],[/stokes|斯托克斯/g,"斯托克斯"],
    [/green/g,"格林"],[/gauss|高斯/g,"高斯"],[/gamma|伽玛/g,"伽马"],[/beta/g,"贝塔"],
    [/确界存在定理|上确界原理/g,"确界原理"],[/最小二乘|最小平方/g,"最小二乘"],
    [/picard/g,"皮卡"],[/gronwall|格朗沃尔/g,"格龙沃尔"],[/lyapunov|liapunov|李雅普诺夫/g,"李亚普诺夫"],
    [/hahn[–—-]?banach|哈恩[–—-]?巴拿赫/g,"哈恩巴拿赫"],[/banach/g,"巴拿赫"],[/hilbert/g,"希尔伯特"],[/riesz/g,"里斯"],
    [/laurent/g,"洛朗"],[/rouch[eé]/g,"儒歇"],[/montel/g,"蒙泰尔"],
    [/holomorphic|解析函数/g,"全纯"],[/residue|留数/g,"残数"]
  ];
  const normalize=value=>value.normalize("NFKC").toLowerCase().replace(/\s+/gu,"").replace(/[’']/gu,"′");
  const canonical=value=>aliases.reduce((text,[pattern,term])=>text.replace(pattern,term),value);

  function show(course) {
    const query = normalize(search.value);
    const synonym=canonical(query);
    const sections=course.chapters.flatMap((chapterData,i) => {
      if (chapter.value && String(i+1) !== chapter.value) return [];
      const items=chapterData.items.filter(({entry,branches,searchTerms})=> (!kind.value || entry.kind === kind.value) &&
        (!field.value || branches.includes(field.value)) &&
        (!query || searchTerms.some(text=>text.includes(query) || text.includes(synonym))));
      return items.length?[{chapterData,items,ordinal:i+1}]:[];
    });
    const group=el("section",null,"course-chapters");
    group.dataset.course=key;
    group.append(el("h3",course.name));
    let count = 0;
    for (const {chapterData,items,ordinal} of sections) {
      const {title,source}=chapterData;
      count += items.length;
      const details = el("details",null,"chapter-list");
      details.append(el("summary",title));
      // Build the chapter entries when they are opened.
      let filled=false;
      const fill = () => {
        if (filled) return;
        filled=true;
        const context={edition:activeEdition,volume:key,chapter:ordinal,catalogLevel:level};
        const overview=AtlasChapterTheorems.catalog(chapterData,level,context);
        if(overview)details.append(overview);
        const list = el("ul");
        for (const {entry} of items) {
          const href=lessonLink(source,entry,context)+(field.value?"&view="+field.value:"");
          const a = indexLink("",href);
          a.append(el("small",AtlasBooks.entryLabel(entry,level)),el("span",entry.title));
          const li = el("li"); li.append(a); list.append(li);
        }
        details.append(list);
      };
      details.addEventListener("toggle",() => {if (details.open) fill();});
      if (query || chapter.value || sections.length===1) {fill();details.open=true;}
      group.append(details);
    }
    const filtering=search.value.trim() || kind.value || field.value || chapter.value;
    status.textContent = count ? (filtering ? "找到 " + count + " 个条目" : "") : "本课程没有匹配的条目。";
    if (count) results.replaceChildren(group);
    else results.replaceChildren();
  }
  async function init() {
    const stage=levels[level],school=level!=="university";
    await script(school?"library/school-edition-maps.js":"library/univ-edition-maps.js");
    const editionData=school?AtlasSchoolEditionMaps:AtlasUnivEditionMaps;
    const choices=editionData.editions.filter(row=>school?row.stages.includes(level):row.course===key);
    const current=choices.find(({id})=>id===params.get("edition"));
    activeEdition=current&&current.id!=="pep"?current.id:"";
    const shelf=school&&activeEdition?editionData.map[activeEdition][level]:null;
    if(shelf)key=Object.hasOwn(shelf,requested)?requested:Object.keys(shelf)[0];
    const navBooks=shelf?Object.keys(shelf):levelCourses;
    const stageUrl=courseLink(level,undefined,school?activeEdition:"");
    document.title=stage.name+"课程 · 数学图志";
    const header=document.querySelector("#stage-nav");
    header.textContent=stage.name+"课程";header.href=stageUrl;
    document.querySelector("#catalog-level").textContent=stage.name;
    document.querySelector(".catalog-intro h1").textContent=stage.name+"数学课程";
    const summary=document.querySelector("#catalog-summary");
    summary.textContent=stage.summary;
    if(activeEdition) {
      summary.textContent="按所选版本的主题查找对应课页。";
      summary.append(" ",indexLink("查看目录参考",current.url));
    }
    for(const {id,name} of (school?choices:[{id:"",name:"本站课程"},...choices]))editionSelect.add(new Option(name,id));
    editionSelect.value=activeEdition||(school?"pep":"");
    editionSelect.closest("label").hidden=choices.length===0;
    if(level==="junior")for(const option of editionSelect.options) {
      if(option.value==="sj")option.text="江苏版（苏教／苏科）";
      if(option.value==="sh")option.text="沪教版（五四学制）";
    }
    editionSelect.addEventListener("change",()=>{
      const chosen=editionSelect.value;
      const newQuery=new URLSearchParams(params);
      if(school)newQuery.set("level",level);
      newQuery.set("book",key);
      if(chosen&&chosen!=="pep")newQuery.set("edition",chosen);
      else newQuery.delete("edition");
      newQuery.delete("chapter");
      location.assign("courses.html?"+newQuery);
    });
    const nav = document.querySelector("#book-choices");
    nav.dataset.level=level;
    nav.addEventListener("focusin", ({target}) => {
      if (nav.scrollWidth > nav.clientWidth || nav.scrollHeight > nav.clientHeight) {
        target.scrollIntoView({block:"nearest", inline:"nearest"});
      }
    });
    for (const id of navBooks) {
      const a = indexLink("",courseLink(level,id,school?activeEdition:""));
      a.dataset.book=id;
      a.append(el("strong",shelf?.[id]?.name??courses[id].name));
      if (id === key) a.setAttribute("aria-current","page");
      nav.append(a);
    }
    window.AtlasSite?.compactNavigation(nav, "切换教材与课程");
    if (nav.scrollWidth > nav.clientWidth || nav.scrollHeight > nav.clientHeight) {
      const visible = nav.getBoundingClientRect();
      const selected = nav.querySelector('[aria-current="page"]').getBoundingClientRect();
      nav.scrollTo({left: Math.max(0, selected.right - visible.right), top: Math.max(0, selected.bottom - visible.bottom)});
    }
    let course;
    try {
      const volume=shelf?.[key]??(!school&&activeEdition?editionData.map[activeEdition]:null);
      course=volume?await mapped(volume):await loadCourse(key);
    } catch {
      status.textContent="";
      document.querySelector("#book-error").textContent="课程加载失败，请刷新后重试。";
      return;
    }
    const directions=new Set(),kinds=new Set();
    for (const c of course.chapters) {
      c.items=c.entries.map(entry=>{
        const source=entry.mappedSource??c.source;
        const branches=forLesson(source,entry,entry.mappedChapter??c.sourceIndex);
        for(const branch of branches) directions.add(branch);
        kinds.add(entry.kind);
        const searchTerms=[entry.title,entry.kind,AtlasBooks.entryLabel(entry,level),entry.sourceRef||"",c.title,
          course.name,info[source].name,...branches.map(branch=>displayName(branch,level))].flatMap(part=>{
            const term=normalize(part);
            return [term,canonical(term)];
          });
        return {entry,branches,searchTerms};
      });
    }
    chapter.closest("label").hidden=false;
    course.chapters.forEach((c,i) => {
      if (c.entries.length) chapter.add(new Option(c.title,String(i+1)));
    });
    if (!activeEdition&&requestedCourse&&requested!==key) {
      const selectedChapter=params.get("chapter");
      params.set("book",key);
      const at=selectedChapter?course.chapters.findIndex(c=>c.source===requested&&c.sourceIndex===Number(selectedChapter)-1):-1;
      if(at>=0) params.set("chapter",String(at+1));
      else params.delete("chapter");
      history.replaceState(null,"",location.pathname+"?"+params+location.hash);
    }
    chapter.value = params.get("chapter") || "";
    for (const k of kinds) kind.add(new Option(AtlasBooks.kindLabel(k,level),k));
    for (const value of Object.keys(names)) {
      if(directions.has(value)) field.add(new Option(displayName(value,level),value));
    }
    search.value=params.get("q") || ""; kind.value=params.get("kind") || "";
    field.value=params.get("field") || "";
    function update() {
      for (const [param,v] of [["chapter",chapter.value],["q",search.value.trim()],["kind",kind.value],["field",field.value]]) {
        if(v) params.set(param,v); else params.delete(param);
      }
      history.replaceState(null,"",location.pathname + (params.size ? "?"+params : "") + location.hash);
      show(course);
    }
    search.addEventListener("input",update); chapter.addEventListener("change",update);
    kind.addEventListener("change",update);
    field.addEventListener("change",update);
    show(course);
  }
  init();
})();

(() => {
  "use strict";
  const {el, script, topic}=AtlasBooks;
  const {TeX}=AtlasStudyData;
  const paragraph=text=>el("p",text);
  const shardRequests=new Map();
  let catalogIndex=null;

  const CROSS_GALAXY_FALLBACK={
    "x:optimal-transport":"R15",
    "x:geometric-analysis":"R08",
    "x:spectral-theory":"R06",
    "x:noncommutative-geometry":"R02",
    "x:topology-geometry":"R09",
    "x:geometric-representation":"R02",
    "x:arithmetic-geometry":"R03",
    "x:math-ml":"R19",
    "x:random-matrices":"R12",
    "x:stochastic-pde":"R07",
    "x:physics-geometry":"R18",
    "x:quantum-information":"R17",
    "x:complex-networks":"R19",
    "x:computational-biology":"R19",
    "x:multiscale-analysis":"R06",
    "x:inverse-problems":"R07",
    "x:uncertainty":"R14",
    "x:computational-topology":"R14",
    "x:computational-ag":"R04",
    "x:data-modelling":"R19",
    "x:geometric-groups":"R08",
    "x:harmonic-number":"R06",
    "x:probability-physics":"R12",
    "x:optimization-control":"R15",
    "r:cross":"R19"
  };

  function buildCatalogIndex() {
    if(catalogIndex)return catalogIndex;
    const byName=new Map();
    const parentBranch=new Map();
    const catalog=window.AtlasResearchCatalog||[];
    for(const [code,galaxyName,groups] of catalog) {
      byName.set(galaxyName,code);
      for(const [groupName] of groups) {
        if(!byName.has(groupName))byName.set(groupName,code);
      }
    }
    for(const [code,,groups] of catalog) {
      for(const [groupName,terms] of groups) {
        for(const term of terms) {
          if(!byName.has(term))byName.set(term,code);
          if(!parentBranch.has(term))parentBranch.set(term,groupName);
        }
      }
    }
    for(const [parent,name] of window.AtlasUniverseSemantics?.specials||[]) {
      const code=byName.get(parent);
      if(code&&!byName.has(name))byName.set(name,code);
      if(!parentBranch.has(name))parentBranch.set(name,parent);
    }
    byName.set("多复变量的全纯函数","R05");
    byName.set("拓扑向量空间的对偶空间","R06");
    byName.set("跨领域研究主题","R19");
    if(catalog.length)catalogIndex={byName,parentBranch};
    return {byName,parentBranch};
  }

  function resolveGalaxy(record) {
    if(!record)return null;
    if(record.id&&/^r:(R\d{2})$/.test(record.id))return record.id.slice(2);
    if(record.id&&CROSS_GALAXY_FALLBACK[record.id])return CROSS_GALAXY_FALLBACK[record.id];
    const {byName}=buildCatalogIndex();
    if(record.name&&byName.has(record.name))return byName.get(record.name);
    if(record.subdomain&&byName.has(record.subdomain))return byName.get(record.subdomain);
    for(const pid of record.parentIds||[]) {
      if(/^r:(R\d{2})$/.test(pid))return pid.slice(2);
      if(CROSS_GALAXY_FALLBACK[pid])return CROSS_GALAXY_FALLBACK[pid];
    }
    return null;
  }

  function isResearchRecord(record) {
    if(!record)return false;
    return record.stage==="graduate_research"||
      record.nodeType==="research_field"||
      record.nodeType==="research_topic"||
      record.nodeType==="interdisciplinary_topic"||
      /^(?:r:|rt:|x:)/.test(record.id||"");
  }

  // Each seminar has its own objects and question. Keep the scope of shared
  // bibliography and research questions explicit, including for fourth-level topics.
  const hydrated=new WeakSet();
  function prepareShard(shard) {
    if(!shard||hydrated.has(shard))return shard;
    const {entries,meta,seminars=[]}=shard;
    const {parentBranch}=buildCatalogIndex();
    for(const [name,entry] of Object.entries(entries)) {
      if(!entry.readingQuestions || entry.openProblems)continue;
      const branch=parentBranch.get(name);
      if(entries[branch]?.openProblems?.length) {
        entry.problemScope=branch;
        entry.openProblems=entries[branch].openProblems;
      }
    }
    for(const [name,branch,object,tool,question] of seminars) {
      const [en,msc,summary]=meta[name];
      const foundation=entries[branch];
      entries[name]={
        en,msc,summary,coreObjects:[object,tool],
        undergradBridge:foundation.undergradBridge,
        readingQuestions:[question],readingScope:branch,
        keyPapers:foundation.keyPapers,externalLinks:foundation.externalLinks,
        problemScope:foundation.problemScope||branch,openProblems:foundation.openProblems
      };
    }
    hydrated.add(shard);
    return shard;
  }

  function loadResearchShard(galaxy) {
    if(!galaxy||!/^R\d{2}$/.test(galaxy))return Promise.resolve(null);
    const existing=window.AtlasResearchShards?.[galaxy];
    if(existing)return Promise.resolve(prepareShard(existing));
    if(!shardRequests.has(galaxy)) {
      const src="library/research/"+galaxy.toLowerCase()+".js";
      const req=script(src).then(()=>prepareShard(window.AtlasResearchShards?.[galaxy]||null)).catch(()=>{
        shardRequests.delete(galaxy);
        return null;
      });
      shardRequests.set(galaxy,req);
    }
    return shardRequests.get(galaxy);
  }

  function lookupShardData(record,primaryShard) {
    const name=record.name;
    const scoped=primaryShard?.contexts?.[record.id];
    if(scoped&&primaryShard.entries[name]) {
      return {kind:"full",data:{...primaryShard.entries[name],...scoped},shard:primaryShard};
    }
    const candidates=[];
    if(primaryShard)candidates.push(primaryShard);
    for(const shard of Object.values(window.AtlasResearchShards||{})) {
      if(shard&&shard!==primaryShard)candidates.push(shard);
    }
    for(const shard of candidates) {
      if(shard.entries&&Object.hasOwn(shard.entries,name))return {kind:"full",data:shard.entries[name],shard};
    }
    for(const shard of candidates) {
      if(shard.meta&&Object.hasOwn(shard.meta,name))return {kind:"meta",data:shard.meta[name],shard};
    }
    return null;
  }

  function matchingResearchBridges(record) {
    const links=window.AtlasUniverseSemantics?.researchLinks;
    if(!links?.length||!record)return [];
    const targetRef="@"+record.name;
    const id=record.id;
    const canonical=window.AtlasUniverseContent?.canonical||(x=>x);
    if(isResearchRecord(record)) {
      return links.filter(([,to])=>to===targetRef||to===id||(id==="r:"+to)).map(([src,,kind,why])=>({
        direction:"in",route:canonical(src),kind,why
      }));
    }
    return links.filter(([src])=>canonical(src)===id).map(([,to,kind,why])=>({
      direction:"out",target:to.startsWith("@")?to.slice(1):to,kind,why
    }));
  }

  function lessonLinkElement(route) {
    const [book,id]=route.split("/");
    const entryTitle=window.AtlasSkyCatalog?.flatMap(([,chs])=>chs.flatMap(([,,,ms])=>ms))
      .find(([mid])=>mid===route)?.[1]||route;
    const a=el("a",entryTitle,"universe-inline-button");
    a.href=book&&id?topic(book,{id}):"#";
    return a;
  }

  function disclosure(label,fill,kind="") {
    const details=el("details",null,kind);
    details.append(el("summary",label));
    const reveal=()=>{
      if(!details.open)return;
      details.removeEventListener("toggle",reveal);
      fill(details);
    };
    details.addEventListener("toggle",reveal);
    return details;
  }

  function renderExternalLinks(links) {
    if(!links?.length)return null;
    const wrap=el("div",null,"universe-branch-actions");
    for(const item of links) {
      const a=el("a",item.label+" ↗","hud-mini-btn hud-mini-link");
      a.href=item.url;
      a.target="_blank";
      a.rel="noopener noreferrer";
      wrap.append(a);
    }
    return wrap;
  }

  function literatureIndex(record,en,msc) {
    const search=new URLSearchParams({query:en||record.name,searchtype:"all"});
    return renderExternalLinks([
      {label:"arXiv · 按方向名称检索",url:"https://arxiv.org/search/?"+search},
      {label:msc?"MathSciNet · 分类 "+msc:"MathSciNet · MSC2020 分类",
        url:"https://mathscinet.ams.org/mathscinet/msc/msc2020.html"}
    ]);
  }

  function renderResearchBody(section,record,shard) {
    section.replaceChildren();
    const hit=lookupShardData(record,shard);
    const {parentBranch}=buildCatalogIndex();
    const bridges=matchingResearchBridges(record);

    if(hit?.kind==="full") {
      const item=hit.data;
      const box=el("div",null,"universe-formal");
      const headLabel="前沿主线"+(item.msc?" · MSC "+item.msc:"");
      box.append(el("h3",headLabel));
      if(item.en&&item.en!==record.nameEn) {
        const enLine=el("p",item.en,"universe-english");
        box.append(enLine);
      }
      box.append(paragraph(TeX(item.summary)));
      section.append(box);

      if(item.coreObjects?.length) {
        const det=el("details",null,"universe-content-notes");
        det.open=true;
        det.append(el("summary","核心对象与工具 · "+item.coreObjects.length));
        const ul=el("ul");
        for(const obj of item.coreObjects)ul.append(el("li",obj));
        det.append(ul);
        section.append(det);
      }

      if(item.undergradBridge||bridges.length) {
        const det=el("details",null,"universe-content-notes");
        det.open=true;
        det.append(el("summary",item.readingScope?"本科基础 · "+item.readingScope:"本科先修"+(bridges.length?" · "+bridges.length+" 条定理衔接":"")));
        if(item.undergradBridge)det.append(paragraph(item.undergradBridge));
        if(bridges.length) {
          const ul=el("ul");
          for(const b of bridges.slice(0,8)) {
            const li=el("li");
            li.append(lessonLinkElement(b.route),paragraph(b.why));
            ul.append(li);
          }
          det.append(ul);
        }
        section.append(det);
      }

      if(item.keyPapers?.length||item.externalLinks?.length) {
        const det=el("details",null,"universe-content-notes");
        det.open=true;
        det.append(el("summary",item.readingScope?"分支共读 · "+item.readingScope:"经典文献与权威外链"));
        if(item.keyPapers?.length) {
          const ul=el("ul");
          for(const p of item.keyPapers) {
            const li=el("li");
            const titleEl=p.url?Object.assign(el("a",p.title),{href:p.url,target:"_blank",rel:"noopener noreferrer"}):el("strong",p.title);
            li.append(titleEl,el("small"," — "+p.authors+(p.year?" ("+p.year+")":"")));
            if(p.note)li.append(paragraph(p.note));
            ul.append(li);
          }
          det.append(ul);
        }
        if(item.readingScope)det.append(literatureIndex(record,item.en,item.msc));
        const ext=renderExternalLinks(item.externalLinks);
        if(ext)det.append(ext);
        section.append(det);
      }

      if(item.readingQuestions?.length) {
        const det=el("details",null,"universe-content-notes");
        det.append(el("summary","阅读与验证问题"));
        const ol=el("ol");
        for(const question of item.readingQuestions)ol.append(el("li",TeX(question)));
        det.append(ol);
        section.append(det);
      }

      if(item.openProblems?.length) {
        const det=el("details",null,"universe-content-notes");
        det.append(el("summary","研究议题 · "+(item.problemScope||record.name)));
        const ol=el("ol");
        for(const prob of item.openProblems)ol.append(el("li",prob));
        det.append(ol);
        section.append(det);
      }
      return;
    }

    if(hit?.kind==="meta") {
      const [en,msc,scope]=hit.data;
      const box=el("div",null,"universe-formal");
      box.append(el("h3","研究方向"+(msc?" · MSC "+msc:"")));
      if(en&&en!==record.nameEn)box.append(el("p",en,"universe-english"));
      box.append(paragraph(scope));
      section.append(box);

      if(bridges.length) {
        const det=el("details",null,"universe-content-notes");
        det.open=true;
        det.append(el("summary","本科定理直通衔接 · "+bridges.length));
        const ul=el("ul");
        for(const b of bridges.slice(0,8)) {
          const li=el("li");
          li.append(lessonLinkElement(b.route),paragraph(b.why));
          ul.append(li);
        }
        det.append(ul);
        section.append(det);
      }

      const parentName=parentBranch.get(record.name)||record.subdomain;
      const parentEntry=parentName&&hit.shard?.entries?.[parentName];
      if(parentEntry) {
        const det=el("details",null,"universe-content-notes");
        det.append(el("summary","所属分支导读与外链 · "+parentName));
        if(parentEntry.undergradBridge)det.append(el("h4","本科前置路径"),paragraph(parentEntry.undergradBridge));
        if(parentEntry.keyPapers?.length) {
          det.append(el("h4","分支经典读物"));
          const ul=el("ul");
          for(const p of parentEntry.keyPapers) {
            const li=el("li");
            li.append(el("strong",p.title),el("small"," — "+p.authors+(p.year?" ("+p.year+")":"")));
            ul.append(li);
          }
          det.append(ul);
        }
        const ext=renderExternalLinks(parentEntry.externalLinks);
        if(ext)det.append(ext);
        section.append(det);
      }
      section.append(literatureIndex(record,en,msc));
      return;
    }

    const fallbackBox=el("div",null,"universe-formal");
    fallbackBox.append(el("h3","前沿研究节点"),paragraph("当前研究分支正在扩充文献与前沿专题索引。"));
    section.append(fallbackBox,literatureIndex(record,record.nameEn));
  }

  function researchContent(record) {
    const section=el("section",null,"universe-knowledge universe-research-dossier");
    const galaxy=resolveGalaxy(record);
    const cached=galaxy?window.AtlasResearchShards?.[galaxy]:null;
    if(cached) {
      renderResearchBody(section,record,prepareShard(cached));
      return section;
    }
    const loadingBox=el("div",null,"universe-formal");
    loadingBox.append(el("h3","前沿档案"),paragraph("正在按需载入星系研究档案…"));
    section.append(loadingBox);
    if(galaxy) {
      loadResearchShard(galaxy).then(shard=>{
        if(!section.isConnected)return;
        renderResearchBody(section,record,shard);
        if(window.AtlasMath?.typeset)window.AtlasMath.typeset(section);
      });
    } else {
      renderResearchBody(section,record,null);
    }
    return section;
  }

  function readingContents(item,reading) {
    item.append(paragraph(reading.statement));
    if(reading.originalStatement!==reading.statement) {
      item.append(el("h4","课程原表述"),paragraph(reading.originalStatement));
    }
    for(const {label,text} of reading.explanation)item.append(el("h4",label),paragraph(text));
    reading.examples.forEach(text=>item.append(el("h4","示例"),paragraph(text)));
    reading.counterexamples.forEach(text=>item.append(el("h4","反例"),paragraph(text)));
    if(reading.question)item.append(el("h4","引入问题"),paragraph(reading.question));
    if(reading.practice[0])item.append(el("h4","练习"),...reading.practice.filter(Boolean).map(paragraph));
    if(reading.study?.proof?.length) {
      const steps=el("ol");
      for(const step of reading.study.proof)steps.append(el("li",TeX(step[6])));
      item.append(el("h4",reading.study.proofTitle||"证明思路"),steps);
    }
  }

  function pageContents(item,page) {
    item.append(...page.statements.map(paragraph));
    item.append(disclosure("精讲页的说明、推理与练习",body=>{
      for(const section of page.sections) {
        const blocks=section.blocks.filter(part=>!page.statements.includes(part.text));
        if(blocks.length) {
          body.append(...blocks.map(({tag,text})=>/^h\d$/.test(tag)?el("h4",text):paragraph(text)));
        }
        if(section.feedback.length)body.append(el("h4","练习反馈"),...section.feedback.map(paragraph));
      }
    }));
  }

  function content(record,loading) {
    if(!record)return null;
    const {readings,pages,unit}=record;
    const reading=readings[0],page=pages[0];
    const texts=unit?[unit.text]:reading?[reading.statement]:page?.statements||(record.definition?[record.definition]:[]);
    if(!texts.length) {
      return isResearchRecord(record)?researchContent(record):null;
    }
    const section=el("section",null,"universe-knowledge");
    const labels={example:"实例原文",counterexample:"反例原文",formula:"公式与适用范围",method:"方法要点",theorem:"定理陈述"};
    const label=record.definition?"正式定义":labels[record.nodeType]||"核心表述";
    const statement=el("div",null,"universe-formal");
    statement.append(el("h3",label),...texts.map(paragraph));
    section.append(statement);
    if(unit)return section;

    const {symbolExplanation,conditions,examples,counterexamples}=record;
    const hasNotes=symbolExplanation.length||conditions.length||examples.length||counterexamples.length||(reading?.explanation?.length||0);
    if(hasNotes) {
      section.append(disclosure("条件、符号与例证",body=>{
        if(conditions.length)body.append(el("h4","适用条件"),...conditions.map(paragraph));
        if(symbolExplanation.length) {
          const terms=el("dl");
          for(const [term,...notes] of symbolExplanation) {
            terms.append(el("dt",term),...notes.map(note=>el("dd",note)));
          }
          body.append(el("h4","符号说明"),terms);
        }
        for(const {label,text} of reading?.explanation||[])body.append(el("h4",label),paragraph(text));
        if(examples.length)body.append(el("h4","典型示例"),...examples.map(paragraph));
        if(counterexamples.length)body.append(el("h4","经典反例"),...counterexamples.map(paragraph));
      },"universe-content-notes"));
    }

    const frontierBridges=matchingResearchBridges(record);
    if(frontierBridges.length) {
      section.append(disclosure("通向前沿研究 · "+frontierBridges.length,body=>{
        const ul=el("ul");
        for(const b of frontierBridges) {
          const li=el("li");
          li.append(el("strong",b.target),paragraph(b.why));
          ul.append(li);
        }
        body.append(ul);
      },"universe-content-notes"));
    }

    if(!loading&&(readings.length||pages.length)) {
      section.append(disclosure("多学段与教材原表述 · "+(readings.length+pages.length),body=>{
        for(const version of readings)body.append(disclosure(version.chapter,detail=>readingContents(detail,version)));
        for(const source of pages)body.append(disclosure(source.title+" · 专题精讲",detail=>pageContents(detail,source)));
      },"universe-source-readings"));
    }
    return section;
  }
  let citationsIndex=null,citationsRequest=null;
  function buildCitationsIndex(rows) {
    const byNode=new Map();
    const canonical=window.AtlasUniverseContent?.canonical||(x=>x);
    for(const [rawSource,rawTarget,kind,count,witnesses] of rows||[]) {
      const source=canonical(rawSource),target=canonical(rawTarget);
      if(!source||!target||source===target)continue;
      const cited=kind==="cited_in";
      const label=cited?"原文提及":"同段共现";
      const direction=cited?"one":"none";
      const description=cited?"这条知识的名称出现在另一条知识的原文里。":"这两条知识的名称出现在同一段原文里。";
      const id=(direction==="both"?[source,target].sort():[source,target]).join("→")+"#"+kind;
      const record={id,source,target,relationType:kind,description,descriptions:[description],label,family:"citation",direction,count,witnesses,confidence:"source"};
      if(!byNode.has(source))byNode.set(source,[]);
      byNode.get(source).push(record);
      if(!byNode.has(target))byNode.set(target,[]);
      byNode.get(target).push(record);
    }
    return byNode;
  }
  function loadCitations() {
    if(citationsIndex)return Promise.resolve(citationsIndex);
    if(window.AtlasUniverseNetwork?.citations?.length) {
      citationsIndex=buildCitationsIndex(window.AtlasUniverseNetwork.citations);
      return Promise.resolve(citationsIndex);
    }
    if(!citationsRequest) {
      citationsRequest=fetch("library/universe-citations.json").then(res=>{
        if(!res.ok)throw new Error("citations "+res.status);
        return res.json();
      }).then(rows=>{
        citationsIndex=buildCitationsIndex(rows);
        return citationsIndex;
      }).catch(()=>{
        citationsRequest=null;
        return null;
      });
    }
    return citationsRequest;
  }
  function citationsFor(nodeId,canonicalFn) {
    if(!citationsIndex&&window.AtlasUniverseNetwork?.citations?.length) {
      citationsIndex=buildCitationsIndex(window.AtlasUniverseNetwork.citations);
    }
    if(!citationsIndex)return [];
    const id=canonicalFn?canonicalFn(nodeId):nodeId;
    return citationsIndex.get(id)||[];
  }
  async function dossier(record) {
    const hit=lookupShardData(record,await loadResearchShard(resolveGalaxy(record)));
    return hit?.kind==="full"?hit.data:null;
  }
  window.AtlasUniverseDetail={content,loadResearchShard,resolveGalaxy,dossier,loadCitations,citationsFor};
})();

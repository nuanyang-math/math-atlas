"use strict";
const fs = require("node:fs");
const vm = require("node:vm");
const layout = require("../scripts/site-layout.json");
const {compile:collectCitations}=require("./universe-citations.cjs");
const {compile:compileGeometry}=require("./universe-geometry.cjs");
const read = path => fs.readFileSync(path, "utf8");
const script = path => vm.runInThisContext(read(path), {filename:path});
global.window = global;
global.document = {createElement:()=>({}),head:{append(element){script(element.src);element.onload();}}};
for (const file of ["books","editions","school-editions","course-branches","study-data","study-network",
  "universe-content","universe-semantics","universe-subjects","universe-model"]) script("library/"+file+".js");

const standaloneSources = [
  ["upper-bound.html","analysis1/analysis1-2-2","定义","definition","reason","boundary"],
  ["maximum.html","analysis1/analysis1-2-1","定义","definition","reason","boundary"],
  ["supremum.html","analysis1/analysis1-2-3","定义","definition","reason","boundary"],
  ["lesson.html","analysis1/analysis1-2-4","定理","intro","meaning","domains"],
  ["cauchy-sequence.html","analysis1/analysis1-2-32","定义","definition","reason","boundary"],
  ["cauchy.html","analysis1/analysis1-2-33","定理","principle","principle","check"],
  ["monotone.html","analysis1/analysis1-2-24","定理","principle","principle","check"],
  ["nested.html","analysis1/analysis1-2-26","定理","principle","experiment","domains"],
  ["subsequence.html","analysis1/analysis1-2-30","定理","principle","principle","check"],
  ["covering.html","page:closed-interval-finite-cover","定理","principle","principle","check","analysis2/t11-1-9"]
];

function htmlText(body) {
  const entities = {amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\u00a0"};
  return body.replace(/<[^>]*>/g, "").replace(/&(#x[\da-f]+|#\d+|\w+);/gi,(all, name)=>{
    if(name[0]==="#")return String.fromCodePoint(name[1].toLowerCase()==="x"?parseInt(name.slice(2),16):Number(name.slice(1)));
    return entities[name]??all;
  }).replace(/\r?\n\s*/g," ").trim();
}

function blocks(body) {
  return [...body.matchAll(/<(h[1-4]|p|li|dt|dd|legend|summary|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map(([,tag,html])=>({tag,text:htmlText(html)})).filter(part=>part.text);
}

function scriptRecord(file,name) {
  const declaration=read(layout[".js"]+"/"+file).match(new RegExp("const "+name+" = (\\{[\\s\\S]*?\\n\\s*\\});"));
  return vm.runInNewContext("("+declaration[1]+")");
}

function pageRecords() {
  return standaloneSources.map(([href,id,kind,formal,example,counter,parent])=>{
    const source=read(layout[".html"]+"/"+href);
    const raw=new Map([...source.matchAll(/<section\b[^>]*?\bid="([\w-]+)"[^>]*>([\s\S]*?)<\/section>/gi)]
      .map(([,key,body])=>[key,body]));
    const title=htmlText(source.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)[1]);
    const formalMarkup=formal==="intro"?source.match(/<blockquote>([\s\S]*?)<\/blockquote>/i)[1]:raw.get(formal);
    const statements=formal==="intro"?blocks(formalMarkup).filter(part=>part.tag==="p").map(part=>part.text):
      [...formalMarkup.matchAll(/<p\b[^>]*\bclass="theorem"[^>]*>([\s\S]*?)<\/p>/gi)].map(([,value])=>htmlText(value));
    if(!statements.length)throw new Error("找不到独立课页的原文 "+href);
    const sections=[...raw].map(([anchor,body])=>({anchor,blocks:blocks(body), feedback:
      [...body.matchAll(/\bdata-feedback="([^"]+)"/g)].map(([,text])=>htmlText(text))}));
    const conditions=href==="lesson.html"?Object.values(scriptRecord("lesson.js","conditions")):[];
    const units=[];
    for(const [nodeType,anchor] of [["example",example],["counterexample",counter]]) {
      const section=sections.find(part=>part.anchor===anchor);
      const text=section?.blocks.filter(part=>!statements.includes(part.text)&&["p","li","dt","dd"].includes(part.tag)).map(part=>part.text).join("\n");
      if(!text||nodeType==="counterexample"&&["lesson.html","nested.html"].includes(href))continue;
      units.push({id:nodeType+":page:"+href.slice(0,-5)+":"+anchor,name:title+" · "+(nodeType==="example"?"独立课页实例":"独立课页反例"),
        nodeType,parent:id,text,href:href+"#"+anchor});
    }
    for(const [index,[name,text]] of conditions.entries())units.push({id:"counterexample:page:supremum-principle:"+index,
      name,nodeType:"counterexample",parent:id,text,href:href+"#domains"});
    if(href==="nested.html") {
      const rational=scriptRecord("nested.js","domains").rational;
      units.push({id:"counterexample:page:nested:rational",name:rational.title,nodeType:"counterexample",parent:id,
        text:sections.find(part=>part.anchor==="domains").blocks.find(part=>part.tag==="p").text+"\n"+rational.text,href:href+"#domains"});
      const terms=blocks(formalMarkup).filter(part=>["dt","dd"].includes(part.tag));
      for(const [index,key] of ["open-intervals","nonunique-intersection"].entries()) {
        const [term,description]=terms.slice(2*index,2*index+2);
        units.push({id:"counterexample:page:nested:"+key,name:"闭区间套定理 · "+term.text,
          nodeType:"counterexample",parent:id,text:description.text,href:href+"#principle"});
      }
    }
    const formalConditions=[...formalMarkup.matchAll(/<span class="condition">([\s\S]*?)<\/span>/g)].map(([,text])=>htmlText(text));
    return {href,id,title,kind,parent,statements,sections,units,conditions:formalConditions,
      relations:parent?[[parent,"related_to","闭区间是实数轴上的紧集。这里陈述它的有限子覆盖性质。"]]:[]};
  });
}

function indexModel(model) {
  const groups=new Map();
  for(const chapter of model.nodes.values()) {
    if(!chapter.id.startsWith("ch:"))continue;
    const entries=model.children(chapter.id).filter(node=>node.lessonRoute&&node.primaryParentId===chapter.id);
    if(!groups.has(chapter.domain))groups.set(chapter.domain,[]);
    groups.get(chapter.domain).push([chapter.id,chapter.name,chapter.educationStage,
      entries.map(node=>[node.id,node.name,node.nodeType,node.nameEn||"",node.descriptionShort,
        node.otherDomains,node.educationStages,node.aliases,node.entryKind]),chapter.primaryParentId]);
  }
  return [...groups];
}

function openingParents(model, points) {
  const placed = new Map(points.map(([id], index) => [id, index]));
  placed.set("math", points.length);
  return points.map(([id]) => {
    const candidates = [model.subjectPath(id), model.ancestry(id)];
    for (const path of candidates) {
      const parent = path.slice(0, -1).findLast(node => placed.has(node.id));
      if (parent) return placed.get(parent.id);
    }
    throw new Error("开屏星图缺少上级节点 " + id);
  });
}

function report(model,pages,index) {
  const versions=[...model.versions.values()],learned=versions.filter(row=>row.definition);
  const definitions=new Set(learned.map(row=>model.canonical(row.route)));
  const legacyDefinitions=pages.filter(page=>page.kind==="定义");
  const particles=[...model.nodes.values()].filter(node=>node.particle);
  const canonicalLessons=particles.filter(node=>node.lessonRoute);
  const titles=new Map();
  for(const row of versions) {
    if(!titles.has(row.title))titles.set(row.title,[]);
    titles.get(row.title).push(row.route);
  }
  const distinct=[...titles].filter(([,ids])=>new Set(ids.map(model.canonical)).size>1);
  const researched=particles.filter(node=>node.researchContexts?.length);
  const missingNotes=particles.filter(node=>{
    const record=model.knowledge(node.id);
    return record.definition&&record.definitionLatex.length&&!record.symbolExplanation.length;
  });
  const orphan=versions.filter(row=>!model.knowledge(row.route)?.readings.some(reading=>reading.route===row.route&&
    reading.originalStatement===row.sourceData.statement)).map(row=>row.route);
  const missing=particles.filter(node=>node.entryKind?.includes("定义")&&!model.knowledge(node.id)?.definition).map(node=>node.id);
  const fmt=(value)=>value.toLocaleString("en-US");
  const lines=["# 数学星图知识迁移报告","",
    "本次审计以网站可打开的课页与独立讲解页为准。课程表述通过原课数据读取，独立讲解页提取其原文和 TeX。不同版本并存于同一知识节点。",
    "", "## 迁移与覆盖", "",
    "| 项目 | 数量 |", "| --- | ---: |",
    `| 原有章节化课页 | ${fmt(versions.length)} |`,
    `| 原有课页中的定义原文 | ${fmt(learned.length)} |`,
    `| 独立讲解页 | ${fmt(pages.length)} |`,
    `| 独立讲解页中的定义版本 | ${fmt(legacyDefinitions.length)} |`,
    `| 成功保留的定义版本 | ${fmt(learned.length+legacyDefinitions.length)} |`,
    `| 合并后承载章节化课页的知识节点 | ${fmt(canonicalLessons.length)} |`,
    `| 合并后承载章节化定义的知识节点 | ${fmt(definitions.size)} |`,
    `| 初始索引中的课程知识节点 | ${fmt(index.flatMap(([,chapters])=>chapters.flatMap(chapter=>chapter[3])).length)} |`,
    `| 独立实例节点 | ${fmt(particles.filter(node=>node.nodeType==="example").length)} |`,
    `| 独立反例节点 | ${fmt(particles.filter(node=>node.nodeType==="counterexample").length)} |`,
    `| 独立研究方向星点 | ${fmt(particles.filter(model.isResearch).length)} |`,
    `| 具有研究层级的节点（含共用入口） | ${fmt([...model.nodes.values()].filter(node=>node.researchLevel).length)} |`,
    `| 课程与研究分支共用的知识节点 | ${fmt(researched.length)} |`,
    `| 数学思想节点 | ${fmt(particles.filter(node=>node.nodeType==="idea").length)} |`,
    `| 全部可参与星图的知识节点 | **${fmt(particles.length)}** |`,
    `| 未迁移的课页 | ${orphan.length?orphan.join("、"):"0"} |`,
    `| 期待正式定义但缺正文的节点 | ${missing.length?missing.join("、"):"0"} |`,"",
    "所有原课表述、示范推理、条件辨析、练习和答案均保留。含公式的定义中有 "+fmt(missingNotes.length)+" 个节点待补独立符号释义，详情沿用原文并标注相应缺项。图形实验仍由相应原课页运行，星图保存入口和原有文字配套内容。研究档案按分支加载，共读书目和研究议题标注了适用的分支。各类节点存在重合，数量不能直接相加。",
    "", "## 各学段课页与原定义版本", "", "| 学段 | 课页 | 定义 |", "| --- | ---: | ---: |"];
  for(const [key,title] of Object.entries(model.stages)) {
    const rows=versions.filter(row=>row.stage===key);
    if(rows.length)lines.push(`| ${title} | ${fmt(rows.length)} | ${fmt(rows.filter(row=>row.definition).length)} |`);
  }
  lines.push("", "## 已核对并共用知识 ID 的条目", "",
    `现有 ${AtlasUniverseContent.editions.length} 组课页共用知识身份。其余课页 URL 可作为该知识节点的来源版本访问。`,"",
    "| 知识 | 规范 ID | 其他原课 ID |","| --- | --- | --- |");
  for(const [id,...aliases] of AtlasUniverseContent.editions)lines.push(`| ${model.nodes.get(id).name} | \`${id}\` | ${aliases.map(key=>"`"+key+"`").join("、")} |`);
  lines.push("", "## 共用课程与研究身份的知识", "",
    "| 知识 | 规范 ID | 研究分支 |","| --- | --- | --- |");
  for(const node of researched)lines.push("| "+node.name+" | `"+node.id+"` | "+
    node.researchContexts.map(context=>model.nodes.get(context.parentId).name).join("、")+" |");
  lines.push("", "单复变量全纯性和多复变量全纯性保留各自的范围。线性空间的代数对偶与拓扑向量空间的连续对偶分别显示。");
  lines.push("", "## 同名且保留独立 ID 的条目", "",
    "下列定义或结论具有不同的数学对象、适用范围或约定。每个版本继续展示其完整原文。",
    "", "| 名称 | 各自的原课 ID |", "| --- | --- |");
  for(const [label,ids] of distinct)lines.push(`| ${label} | ${ids.map(key=>"`"+key+"`").join("、")} |`);
  lines.push("", "## 独立讲解页映射", "", "| 独立页 | 知识 ID |", "| --- | --- |");
  for(const page of pages)lines.push(`| [${page.title}](./${page.href}) | \`${page.id}\` |`);
  lines.push("", "## 复核", "", "运行 `node .atlas-book-check/build-universe-sky.cjs` 重建索引和报告。运行 `node .atlas-book-check/universe-model.cjs` 核对来源身份、原文、关系端点和布局。", "");
  if(orphan.length||missing.length)throw new Error("知识迁移缺失 "+[...orphan,...missing].join(","));
  return lines.join("\n");
}

async function main() {
  const pages=pageRecords();
  const model=AtlasUniverseModel.create({catalog:[],pages,citations:[]});
  await model.prepareSearch({research:true});
  const citations=collectCitations(model,AtlasStudyData.TeX);
  const {points,paths,links}=compileGeometry(model,citations);
  const catalog=indexModel(model);
  const markdown=report(model,pages,catalog);
  const lines=catalog.map(([domain,chapters])=>"  ["+JSON.stringify(domain)+", [\n"+
    chapters.map(chapter=>"    "+JSON.stringify(chapter)).join(",\n")+"\n  ]]");
  fs.writeFileSync("library/universe-sky-data.js","// Generated from the site's course and lesson sources.\nwindow.AtlasSkyCatalog=[\n"+
    lines.join(",\n")+"\n];\nwindow.AtlasKnowledgePages="+JSON.stringify(pages)+";\n");
  fs.writeFileSync("library/universe-network-data.js","// Generated by .atlas-book-check/build-universe-sky.cjs.\n"+
    "window.AtlasUniverseNetwork={\nopeningParents:"+JSON.stringify(openingParents(model,points))+",\n"+
    [["points",points],["paths",paths]].map(([key,rows])=>
      key+":[\n"+rows.map(row=>JSON.stringify(row)).join(",\n")+"\n]").join(",\n")+"\n};\n");
  fs.writeFileSync("library/universe-citations.json",JSON.stringify(citations));
  fs.writeFileSync("数学星图知识迁移报告.md",markdown);
  console.log("Indexed original lesson records:",model.versions.size,"unique curriculum nodes:",
    catalog.flatMap(([,chapters])=>chapters.flatMap(chapter=>chapter[3])).length,"source-backed units:",model.units.size);
  console.log("Spatial network:",points.length,"stars,",links,"relationship pairs,",paths.length,"precomputed curves.",
    "Source citations:",citations.filter(row=>row[2]==="cited_in").length,"mentions and",
    citations.filter(row=>row[2]==="co_cited_with").length,"co-occurrences.");
}

main().catch(error=>{console.error(error);process.exitCode=1;});

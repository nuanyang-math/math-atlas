"use strict";
const fs=require("node:fs");
const vm=require("node:vm");
const assert=require("node:assert/strict");
const {bundle,relax}=require("./universe-geometry.cjs");
const read=path=>vm.runInThisContext(fs.readFileSync(path,"utf8"),{filename:path});
global.window=global;
global.document={createElement:()=>({}),head:{append(script){read(script.src);script.onload();}}};
for(const name of ["books","editions","school-editions","course-branches","study-data","study-network",
  "universe-semantics","universe-content","universe-subjects","universe-model","universe-sky-data","universe-network-data",
  "universe-layout","universe-camera"])read("library/"+name+".js");
const expected=JSON.parse(fs.readFileSync(".atlas-book-check/exploration-manifest.json","utf8"));
const externalCitations=JSON.parse(fs.readFileSync("library/universe-citations.json","utf8"));

function verifyCoverage(model,scene,context,relation) {
  const shown=new Set(scene.positions.filter(point=>point.shown).map(point=>point.id));
  const linked=new Set();
  for(const edge of scene.edges) {
    assert(shown.has(edge.source)&&shown.has(edge.target),context+" / "+edge.id);
    if(relation)assert.equal(edge.relationType,relation,context);
    if(edge.coverage) {
      assert.equal(edge.family,"taxonomy",edge.id);
      assert(model.parentIds.get(edge.target)?.has(edge.source),"unrecorded classification: "+edge.id);
    }
    linked.add(edge.source);linked.add(edge.target);
  }
  assert.deepEqual([...shown].filter(id=>!linked.has(id)),[],"isolated points: "+context);
}

function verifyPerspective() {
  const {view,project,inTargetPlane,zoomAt,orbit}=AtlasUniverseCamera;
  const camera={x:0,y:0,z:0,yaw:0,pitch:0,zoom:1};
  const bounds={w:1300,h:800};
  const frame=view(camera,900,680,bounds);
  assert.deepEqual(project(frame,0,0,0).slice(0,2),[450,340]);
  const nearer=project(frame,100,40,180),farther=project(frame,100,40,-180);
  assert(nearer[0]>farther[0]&&nearer[1]>farther[1]&&nearer[2]<farther[2]);
  assert.equal(project(frame,100,40,frame.distance+10),null);
  const anchor=inTargetPlane(frame,-80,90);
  zoomAt(camera,frame,1.8,{x:370,y:430});
  const [x,y]=project(view(camera,900,680,bounds),...anchor);
  assert(Math.abs(x-370)<1e-10&&Math.abs(y-430)<1e-10);
  orbit(camera,Math.PI/.006,0);
  const reverse=view({...camera,x:0,y:0,z:0},900,680,bounds);
  assert(project(reverse,0,0,180)[2]>project(reverse,0,0,-180)[2]);
}

function verifyBundledRoutes() {
  const coordinates={a:[0,-18,0],b:[160,-18,0],c:[0,18,0],d:[160,18,0],e:[35,0,-60],f:[35,0,60]};
  const positions=new Map(Object.entries(coordinates));
  const links=[{a:"a",b:"b"},{a:"d",b:"c"},{a:"e",b:"f"}];
  const [top,bottom,crossing]=bundle(positions,links);
  assert.deepEqual(crossing,bundle(positions,[links[2]])[0],"crossing strokes keep their own paths");
  const distance=(a,b)=>Math.hypot(...a.map((value,i)=>value-b[i]));
  const endGap=distance(coordinates.a,coordinates.c);
  for(let i=0;i<3;i++) {
    const a=top[2].slice(3*i,3*i+3),b=bottom[2].slice(6-3*i,9-3*i);
    assert(a[1]<b[1],"parallel routes do not merge or cross");
    assert(distance(a,b)<endGap*.75,"parallel routes converge across an entire stretch");
    assert.equal(a[0],40*(i+1),"the backbone never doubles back along its chord");
  }
  const anchors=[[-80,0,0],[80,0,0]];
  const config={iterations:100,repulsion:12,gravity:0,anchors,tethers:[.045,.045]};
  const weighted=relax(anchors.map(p=>[...p]),[1,1],[[0,1,.33,15]],config);
  const unlinked=relax(anchors.map(p=>[...p]),[1,1],[],config);
  assert(distance(...weighted)<distance(...unlinked)*.45,"evidence influences coordinates as well as stroke geometry");
}

function verifyCitations(model) {
  const {points,paths}=AtlasUniverseNetwork;
  const citations=AtlasUniverseNetwork.citations||externalCitations;
  assert(Array.isArray(externalCitations)&&externalCitations.length>2000,"library/universe-citations.json must contain compiled citations");
  const placed=new Set(points.map(([id])=>id)),pairs=new Set();
  assert(placed.size===points.length&&points.every(([id,...xyz])=>model.nodes.get(id)?.particle&&xyz.every(Number.isFinite)));
  const localTopics=new Set(AtlasUniverseSubjects.newTopics.map(([id])=>id));
  assert([...model.nodes.values()].every(node=>!node.particle||placed.has(node.id)||localTopics.has(node.id)));
  assert(new Set(points.map(([,x,y,z])=>z)).size>200,"the generated graph has substantial depth");
  assert(citations.filter(row=>row[2]==="cited_in").length>2000&&citations.some(row=>row[2]==="co_cited_with"));
  for(const [from,to,kind,count,witnesses] of citations) {
    assert(placed.has(from)&&placed.has(to)&&from!==to&&count>=witnesses.length&&witnesses.length>0);
    pairs.add([from,to].sort().join("\0"));
    for(const [route,label,anchor,quote,terms] of witnesses) {
      const original=model.versions.get(route);
      assert(original,route);
      const passages=[original.statement,original.originalStatement, ...original.examples,...original.practice,
        ...(original.study?.proof||[]).map(step=>AtlasStudyData.TeX(step.at(-1)))];
      assert(passages.some(text=>text?.includes(quote)),route+" • "+label);
      assert(terms.every(term=>quote.normalize("NFKC").includes(term)),route);
      assert.equal(terms.length,kind==="cited_in"?1:2);
      assert(["definition","reason","transfer"].includes(anchor),route);
      if(kind==="cited_in")assert.equal(model.canonical(route),to);
      else assert(![from,to].includes(model.canonical(route)),route);
      if(terms.includes("平方根"))assert(!["abstract","complex","number"].includes(route.split("/")[0]));
    }
  }
  for(const edge of model.edgeMap.values())if(edge.family!=="taxonomy")pairs.add([edge.source,edge.target].sort().join("\0"));
  for(const [a,b,...knots] of paths) {
    assert(a<b&&[9,15].includes(knots.length)&&knots.every(Number.isFinite));
    assert(pairs.has([points[a][0],points[b][0]].join("\0")),"precomputed paths have real, evidenced endpoints");
  }
  assert(paths.filter(([, ,...knots])=>knots.length===15).length>100,"dense areas share extended trajectories");
  const bridge=model.relations("p1a/add-to-nine").find(edge=>edge.source==="p1a/bridge-ten");
  assert.equal(bridge?.relationType,"uses_method_from");
  assert(citations.some(([from,to,type])=>from==="number/euler-theorem"&&to==="number/fermat-little"&&type==="cited_in"));
}

function verifySphericalBrain() {
  const {points,paths}=AtlasUniverseNetwork;
  const {project,view,initialAngles}=AtlasUniverseCamera;
  const span=values=>Math.max(...values)-Math.min(...values);
  const diameters=[1,2,3].map(axis=>span(points.map(point=>point[axis])));
  assert(Math.max(...diameters)/Math.min(...diameters)<1.2,"depth and width are comparable in world space");
  assert(points.filter(([,x,y,z])=>Math.hypot(x,y,z)<245).length>points.length*.045,"the brain has stars inside the shell");
  const middle=points.filter(([,x])=>Math.abs(x)<45);
  assert(middle.length>points.length*.07&&span(middle.map(([, ,y])=>y))>760,"the middle stays populated from top to bottom");
  const angles=[initialAngles,{yaw:Math.PI/2,pitch:0},{yaw:Math.PI,pitch:0},
    {yaw:Math.PI/4,pitch:.9},{yaw:-1.71,pitch:-.84},{yaw:-.13,pitch:1.46}];
  for(const [width,height] of [[900,700],[294,318]]) for(const angle of angles) {
    const camera=view({x:0,y:0,z:0,zoom:1,...angle},width,height,AtlasUniverseLayout.overviewBounds);
    const pixels=points.map(([,x,y,z])=>project(camera,x,y,z));
    assert(pixels.every(point=>point&&point[0]>0&&point[0]<width&&point[1]>0&&point[1]<height),"the whole brain fits through an orbit");
    const [horizontal,vertical]=[0,1].map(axis=>span(pixels.map(pixel=>pixel[axis])));
    assert(horizontal/vertical>.83&&horizontal/vertical<1.2,"the silhouette stays round from front, side and above");
  }
  const lanes=new Set();
  for(const [a,b,...knots] of paths) {
    if(points[a][1]*points[b][1]<0) {
      const closest=Array.from({length:knots.length/3},(_,i)=>i*3)
        .reduce((best,i)=>Math.abs(knots[i])<Math.abs(knots[best])?i:best,0);
      lanes.add(Math.round(knots[closest+1]/85)+","+Math.round(knots[closest+2]/85));
    }
  }
  assert(lanes.size>30,"relationships cross the middle at different heights and depths");
}

async function verifyOpeningWave(model) {
  const {planHomeAtlasWave}=await import("../library/home-atlas-scene.js");
  const {points,openingParents}=AtlasUniverseNetwork;
  const root=points.length;
  const ids=[...points.map(([id])=>id),"math"];
  assert.equal(openingParents.length,root);
  const branches=openingParents.map((from,to)=>{
    const id=ids[to];
    const recorded=[...model.subjectPath(id),...model.ancestry(id)].some(node=>node.id!==id&&node.id===ids[from]);
    assert(recorded,"Opening route must use a recorded classification for "+id);
    return {from,to,travel:1,delay:0,classification:true};
  });
  assert.equal(planHomeAtlasWave(branches,ids.length,root).scheduled.length,root);

  const start={from:0,to:1,travel:40,delay:7,classification:true};
  const slower={from:0,to:2,travel:130,delay:0,classification:true};
  const reverse={from:2,to:1,travel:42,delay:0};
  const next={from:2,to:3,travel:27,delay:13,classification:true};
  const {arrivals,scheduled}=planHomeAtlasWave([start,slower,reverse,next],4,0);
  assert.deepEqual([...arrivals],[0,47,89,129]);
  assert(!scheduled.some(edge=>edge.route===slower));
  assert(scheduled.find(edge=>edge.route===reverse).reversed);
  for(const edge of scheduled) {
    const target=edge.reversed?edge.route.from:edge.route.to;
    assert.equal(edge.departure+edge.travel,arrivals[target]);
  }
  assert.throws(()=>planHomeAtlasWave([start],3,0),/无法从数学根节点到达/);
}

async function main() {
  verifyPerspective();
  verifyBundledRoutes();
  const model=AtlasUniverseModel.create({citations:AtlasUniverseNetwork.citations||externalCitations});
  assert.equal(model.children("math").length,10);
  assert.equal(model.versions.size,0,"panorama should load metadata without textbook bodies");
  assert.equal(window.AtlasResearchCatalog,undefined);
  const subsetTrail=["d:logic","rt:集合论","h1/subset","h1/proper-subset"];
  assert.deepEqual(model.subjectPath("h1/proper-subset").map(node=>node.id),subsetTrail);
  assert.deepEqual(model.subjectPath("h1/universal-quantifier").map(node=>node.id),
    ["d:logic","course:logic","ch:logic:3","h1/universal-quantifier"]);
  const setTheory=model.nodes.get("rt:集合论");
  assert(model.predicate(setTheory,{research:false,stage:"senior"}));
  assert.equal(model.nodes.get("h1/proper-subset").primaryParentId,"ch:h1:1");
  verifyCoverage(model,AtlasUniverseLayout.create(model,AtlasSkyCatalog).scene(),"metadata-only overview");
  await model.prepareSearch({research:false});
  assert.equal(window.AtlasResearchCatalog,undefined,"research must stay lazy");
  const addressable=[...model.nodes.values()].filter(node=>node.detailPageEnabled);
  assert.deepEqual(new Set(addressable.map(node=>node.id)),new Set(expected.map(row=>model.canonical(row.source+"/"+row.id))));
  assert.equal(model.versions.size,expected.length);
  const countByStage={};
  for(const source of Object.keys(AtlasBooks.info)) {
    const book=await AtlasBooks.load(source);
    assert.equal(AtlasUniverseSubjects.chapters[source].length,book.chapters.length,source);
    for(const chapter of book.chapters)for(const entry of chapter.entries) {
      const raw=source+"/"+entry.id,record=model.knowledge(raw);
      const version=record.readings.find(row=>row.route===raw);
      assert.strictEqual(version.sourceData,entry,raw);
      assert.equal(version.originalStatement,entry.statement,raw);
      assert(version.examples.includes(entry.example),raw);
      assert(version.explanation.some(row=>row.text===entry.pitfall),raw);
      assert.deepEqual(version.practice,[entry.exercise,entry.answer],raw);
      if(entry.kind.includes("定义"))assert(record.definition&&version.definition,raw);
      for(const formula of AtlasUniverseContent.formulas([entry.statement]))assert(record.definitionLatex.includes(formula),raw);
      countByStage[version.stage]=(countByStage[version.stage]||0)+1;
    }
  }
  const countsByDomain={};
  for(const node of addressable) {
    assert(node.lessonHref.startsWith("topic.html?"),node.id);
    assert(model.nodes.has(node.primaryParentId),node.id);
    assert(model.ancestry(node.id).some(parent=>parent.educationStage===node.educationStage),node.id);
    countsByDomain[node.domain]??={};
    countsByDomain[node.domain][node.educationStage]=(countsByDomain[node.domain][node.educationStage]||0)+1;
  }
  assert.equal([...model.versions.values()].filter(version=>version.definition).length,2073);
  assert.equal(AtlasKnowledgePages.filter(page=>page.kind==="定义").length,4);
  for(const page of AtlasKnowledgePages)assert(model.knowledge(page.id).pages.includes(page)&&page.statements.every(Boolean),page.id);
  const limitRecord=await model.prepareKnowledge("analysis1/analysis1-3-1");
  assert(limitRecord.definition.includes("\\forall\\varepsilon")&&limitRecord.symbolExplanation.length===4);
  assert(limitRecord.counterexamples.some(text=>text.includes("f(0)=2")));
  assert(model.knowledge("analysis1/analysis1-2-4").conditions.includes("非空"));
  assert(model.knowledge("counterexample:page:nested:rational").unit.text.includes("\\sqrt{2}"));
  for(const [id,...aliases] of AtlasUniverseContent.editions)for(const raw of aliases) {
    assert.equal(model.canonical(raw),id);
    assert(!model.nodes.has(raw),raw);
  }
  assert.equal(model.search("函数极限",{stage:"university"})[0].id,"analysis1/analysis1-3-1");
  assert(model.search("最小二乘",{type:"application"}).length>=2);
  const geometry=model.children("s:geometry:university");
  assert(geometry.some(chapter=>model.children(chapter.id).some(node=>node.id==="functional/metric-continuity")));
  await model.loadResearch();
  const world=[...model.nodes.values()];
  const subjectCounts={chapters:0,lessons:0,sourceUnits:0,research:0};
  for(const node of world) {
    const path=model.subjectPath(node.id);
    if(node.lessonRoute){assert(path.length>1,node.id);subjectCounts.lessons++;}
    else if(node.contentUnit||node.id.startsWith("page:")){assert(path.length>1,node.id);subjectCounts.sourceUnits++;}
    else if(node.researchLevel){assert(path.length>1,node.id);subjectCounts.research++;}
    else if(node.nodeType==="chapter"&&path.length)subjectCounts.chapters++;
    if(!path.length)continue;
    assert.equal(path[0].nodeType,"domain",node.id);
    assert.equal(path.at(-1),node);
    assert.equal(new Set(path).size,path.length,"academic hierarchy cycle at "+node.id);
    for(let index=1;index<path.length;index++) {
      assert(model.parentIds.get(path[index].id)?.has(path[index-1].id),"missing membership at "+node.id);
    }
  }
  const knownSubjectIds=[
    ...Object.values(AtlasUniverseSubjects.chapters).flat().filter(Boolean),
    ...AtlasUniverseSubjects.anchors.flatMap(([parent,ids])=>[parent,...ids]),
    ...AtlasUniverseSubjects.lessonGroups.flatMap(([parent,ids])=>[parent,...ids])
  ];
  for(const id of knownSubjectIds)assert(model.nodes.has(model.canonical(id)),id);
  for(const [parent,id] of AtlasUniverseSubjects.crossMemberships) {
    assert(model.nodes.has(model.canonical(parent))&&model.nodes.has(model.canonical(id)),id);
    assert(model.parentIds.get(model.canonical(id)).has(model.canonical(parent)),id);
  }
  for(const [id,path] of [
    ["number/prime",["d:algebra","r:R03","ch:number:1","number/prime"]],
    ["p5b/prime-and-composite",["d:algebra","r:R03","ch:number:1","p5b/prime-and-composite"]],
    ["abstract/abstract-def-1-13",["d:algebra","course:abstract","rt:群论","abstract/abstract-def-1-13"]],
    ["hx3/conditional-probability",["d:stochastic","course:probability","hx3/conditional-probability"]],
    ["functional/metric-open",["d:geometry","r:R09","rt:一般拓扑","functional/metric","functional/metric-open"]],
    ["rt:理想类群",["d:algebra","r:R03","rt:代数数论","rt:理想类群"]]
  ])assert.deepEqual(model.subjectPath(id).map(node=>node.id),path,id);
  assert(model.hasSubjectStage("ch:number:1","primary"));
  assert(model.hasSubjectStage("course:probability","senior"));
  assert(model.parentIds.get("functional/metric-open").has("rt:泛函分析"));
  assert(model.relations("functional/metric-open").some(edge=>edge.target==="b:geometry:topological-open"&&edge.relationType==="generalizes"));
  assert.strictEqual(model.children("r:R01").find(node=>node.name==="集合论"),setTheory);
  assert.equal(model.search("Set Theory",{research:false})[0].id,setTheory.id);
  assert(model.children(setTheory.id).some(node=>node.id==="logic/cantor-powerset-argument"));
  assert.equal(model.children("h1/subset")[0].id,"h1/proper-subset");
  assert.equal(world.filter(node=>node.researchLevel===1&&/^r:R\d+$/.test(node.id)).length,20);
  assert.equal(world.filter(node=>node.researchLevel===4).length,20);
  const catalog=AtlasResearchCatalog;
  assert.equal(catalog.reduce((sum,[, ,groups])=>sum+groups.length,0),150);
  assert.equal(catalog.reduce((sum,[, ,groups])=>sum+groups.reduce((n,[,leaves])=>n+leaves.length,0),0),885);
  for(const [id,name,groups] of catalog) {
    const node=model.nodes.get("r:"+id);
    assert.equal(node.name,name);
    const researchBranches=model.children(node.id).filter(branch=>branch.researchLevel===2);
    assert.equal(researchBranches.length,groups.length);
    assert(researchBranches.every(branch=>branch.nameEn),node.id+" missing a bilingual branch name");
    assert(model.relations(node.id).some(edge=>edge.target===node.id&&edge.family==="research"),id);
  }
  const allCross=model.children(model.crossGallery);
  assert.equal(allCross.length,25);
  for(const node of allCross) {
    assert(node.crossTheme,node.id);
    assert(model.relations(node.id).filter(edge=>edge.relationType==="interdisciplinary_link").length>=3,node.id);
  }
  const research=world.filter(model.isResearch);
  for(const [researchId,courseId] of AtlasUniverseContent.researchAliases) {
    assert.equal((await model.prepare(researchId)).id,courseId);
    assert(!model.nodes.has(researchId));
    assert(model.knowledge(courseId).researchContexts.every(context=>model.children(context.parentId).some(node=>node.id===courseId)));
    assert(model.knowledge(courseId).researchContexts.length>0);
  }
  assert.notEqual((await model.prepare("rt:对偶空间")).id,"linear/lin-d-458-230");
  assert.notEqual((await model.prepare("rt:全纯函数")).id,"complex/holomorphic");
  for(const node of research) {
    assert.equal(node.status,"planned",node.id);
    assert.equal(node.detailPageEnabled,false,node.id);
    assert.equal(node.lessonHref,undefined,node.id);
  }
  assert.equal(model.search("Fourier Analysis")[0].name,"调和分析");
  assert.deepEqual(model.search("量子信息",{stage:"graduate_research"}).slice(0,1).map(node=>node.id),["x:quantum-information"]);
  assert.equal(world.filter(node=>node.name==="热方程"&&model.isResearch(node)).length,1);
  assert.equal(research.filter(node=>node.nameEn).length>110,true);
  assert.equal(model.search("Fourier Analysis",{research:false}).every(node=>!model.isResearch(node)),true);

  for(const node of world) {
    const visited=new Set();
    for(let parent=node;parent;parent=model.nodes.get(parent.primaryParentId)) {
      assert(!visited.has(parent.id),"primary classification cycle: "+node.id);
      visited.add(parent.id);
    }
    assert(visited.has("math"),"unreachable node: "+node.id);
  }
  for(const edge of model.edgeMap.values()) {
    assert.notEqual(edge.source,edge.target,edge.id);
    assert(model.nodes.has(edge.source)&&model.nodes.has(edge.target),edge.id);
    assert(edge.description&&model.relationTypes[edge.relationType],edge.id);
    if(edge.family==="research") {
      const target=model.nodes.get(edge.target);
      assert(model.isResearch(target)||target.subjectRoot||target.researchContexts?.length,edge.id);
    }
  }
  verifyCitations(model);
  verifySphericalBrain();
  await verifyOpeningWave(model);
  const paths=model.paths("hx1/space-vector","x:spectral-theory");
  assert(paths.length>=2);
  assert.equal(paths[0].title,"有限维谱与算子谱");
  assert(paths.every(path=>path.research&&path.steps.every(step=>step.pathRole&&step.direction==="one")));
  assert.equal(model.paths("x:spectral-theory","hx1/space-vector").length,0);
  const beginner=model.paths("p1a/numbers-to-five","h2/complex-number");
  assert.equal(beginner.length,1);
  assert(!beginner[0].research);
  assert.equal(model.paths("j8b/linear-function","r:R10")[0].title,"函数与变化");
  assert.equal(model.paths("j8b/linear-function","x:random-matrices").length,0);
  const samples=AtlasSkyCatalog.flatMap(([,groups])=>groups.flatMap(([chapterId,,,entries,parentId])=>{
    const members=new Set(model.children(chapterId).map(node=>node.id));
    assert.equal(parentId,model.nodes.get(chapterId).primaryParentId);
    for(const [id] of entries)assert(members.has(id)&&model.nodes.get(id).detailPageEnabled,id);
    return entries.map(([id])=>id);
  }));
  assert.equal(samples.length,addressable.length);
  assert.equal(new Set(samples).size,samples.length);
  const sky=AtlasUniverseLayout.create(model,AtlasSkyCatalog);
  sky.seedResearch();
  const before=sky.scene(),another=AtlasUniverseLayout.create(model,AtlasSkyCatalog);
  another.seedResearch();
  const setTheoryScene=sky.scene({branchRoot:"h1/proper-subset",allow:node=>!model.isResearch(node)});
  assert.deepEqual(setTheoryScene.subjectPath,subsetTrail);
  assert.deepEqual(setTheoryScene.edges.filter(edge=>edge.mainline)
    .map(edge=>[edge.source,edge.target,edge.relationType]).sort(),[
    ["d:logic","rt:集合论","contains"],
    ["h1/subset","h1/proper-subset","prerequisite_of"],
    ["rt:集合论","h1/subset","belongs_to"]
  ]);
  assert(model.relations("h1/proper-subset").some(edge=>edge.relationType==="cited_in"));
  verifyCoverage(model,setTheoryScene,"set theory path");
  assert.equal(before.positions.filter(item=>item.node.nodeType==="domain").length,10);
  assert(before.positions.length>1700&&before.edges.length>1800);
  assert(before.edges.filter(edge=>edge.backbone).length>=15);
  verifyCoverage(model,before,"panorama");
  assert(before.edges.some(edge=>edge.coverage&&edge.target==="rt:理想类群"&&edge.source==="rt:代数数论"));
  for(const [stage] of Object.entries(model.stages)) {
    const allow=node=>node.nodeType==="domain"||model.predicate(node,{stage});
    verifyCoverage(model,sky.scene({allow}),stage);
  }
  verifyCoverage(model,sky.scene({allow:node=>!model.isResearch(node)}),"research hidden");
  for(const relation of Object.keys(model.relationTypes)) {
    verifyCoverage(model,sky.scene({relations:relation}),relation,relation);
  }
  const complete=AtlasUniverseLayout.create(model,AtlasSkyCatalog),allStars=world.filter(node=>node.particle);
  for(const node of allStars)complete.reveal(node,node.primaryParentId);
  const everyStar=complete.scene({pins:allStars.map(node=>node.id)});
  assert.equal(everyStar.positions.filter(point=>point.shown&&point.node.particle).length,allStars.length);
  verifyCoverage(model,everyStar,"all registered stars");
  const coordinates=id=>{
    const {x,y,z}=sky.placed.get(id);
    return [x,y,z];
  };
  const routes=AtlasUniverseLayout.edgeRoutes(sky.placed,before.edges);
  assert.equal(routes.size,before.edges.length);
  assert([...routes.values()].filter(segments=>segments.length>1).length>100);
  for(const edge of before.edges) {
    const from=sky.placed.get(edge.source),to=sky.placed.get(edge.target);
    if(edge.family==="taxonomy")assert(edge.coverage||edge.backbone,edge.id);
    assert(Math.hypot(...coordinates(edge.source).map((value,index)=>value-coordinates(edge.target)[index]))>0,edge.id);
    const segments=routes.get(edge.id);
    assert.deepEqual(segments[0][0],coordinates(edge.source));
    assert.deepEqual(segments.at(-1)[3],coordinates(edge.target));
    for(let i=1;i<segments.length;i++) {
      const left=segments[i-1],right=segments[i];
      assert.deepEqual(left[3],right[0]);
      assert(left[3].every((value,j)=>Math.abs(2*value-left[2][j]-right[1][j])<1e-9),edge.id);
    }
  }
  const classifications=sky.scene({relations:"contains"}).edges;
  assert(classifications.length&&classifications.every(edge=>edge.family==="taxonomy"&&model.isPrimaryChild(edge.source,edge.target)));
  const functionalRoot="rt:泛函分析";
  const functionalScene=sky.scene({branchRoot:functionalRoot});
  const functionalBranches=functionalScene.edges.filter(edge=>edge.source===functionalRoot&&edge.family==="taxonomy"&&!edge.coverage);
  assert(functionalBranches.length>=8);
  assert(functionalBranches.every(edge=>model.parentIds.get(edge.target)?.has(functionalRoot)));
  assert(model.children(functionalRoot).includes(model.nodes.get("functional/hilbert")));
  assert.deepEqual(functionalScene.subjectPath,["d:analysis",functionalRoot]);
  assert(functionalScene.edges.some(edge=>edge.target===functionalRoot&&edge.family==="research"));
  const citationScene=sky.scene({branchRoot:functionalRoot,relations:"cited_in"});
  assert(citationScene.edges.length&&citationScene.edges.every(edge=>edge.relationType==="cited_in"));
  for(const root of ["d:analysis","s:geometry:primary","course:functional","ch:functional:3","r:R06","p1b/triangle"]) {
    const node=model.nodes.get(root);
    sky.reveal(node,node.primaryParentId);
    const view=sky.scene({branchRoot:root,previewBranches:true});
    const children=model.branchChildren(root).slice(0,12);
    assert(children.length>0,root);
    assert.deepEqual(view.branchChildren,children.map(child=>child.id),root);
    const shown=new Set(view.positions.filter(point=>point.shown).map(point=>point.id));
    assert(shown.has(root)&&children.every(child=>shown.has(child.id)),root);
    for(const child of children) {
      const links=view.edges.filter(edge=>edge.source===root&&edge.target===child.id||
        edge.target===root&&edge.source===child.id);
      assert.equal(links.length,1,root+" / "+child.id);
    }
    assert.equal(sky.children(root).size,0,"preview does not put a branch in the expanded state");
    verifyCoverage(model,view,root);
  }
  const triangle="p1b/triangle";
  const triangleView=sky.scene({branchRoot:triangle,relations:"example_for",previewBranches:true});
  assert.equal(triangleView.branchChildren.length,2);
  assert.equal(triangleView.edges.filter(edge=>edge.target===triangle&&edge.relationType==="example_for").length,2);
  const restored=sky.scene(),contextAnchors=new Set(restored.edges.filter(edge=>edge.coverage).flatMap(edge=>[edge.source,edge.target]));
  assert(restored.positions.filter(point=>point.shown).every(point=>point.node.particle||contextAnchors.has(point.id)));
  assert(!before.edges.some(edge=>edge.source==="d:algebra"&&edge.target==="p1a/add-to-nine"));
  assert(before.edges.some(edge=>edge.source==="p1a/bridge-ten"&&edge.target==="p1a/add-to-nine"&&edge.family==="method"));
  const undirected=new Set(before.edges.map(edge=>[edge.source,edge.target].sort().join("\0")));
  assert.equal(undirected.size,before.edges.length,"each pair paints one line with its best available evidence");
  assert(before.positions.every(item=>model.nodes.has(item.id)&&[item.x,item.y,item.z].every(Number.isFinite)));
  assert(before.positions.every(item=>item.node===model.nodes.get(item.id)));
  assert.equal(new Set(before.positions.map(item=>item.id)).size,before.positions.length);
  assert(before.positions.filter(item=>item.node.particle).every(item=>item.node.name&&!["chapter","stage","universe"].includes(item.node.nodeType)));
  for(const unit of model.units.values()) {
    assert(model.nodes.get(unit.id)?.particle&&unit.text.trim(),unit.id);
    assert(model.children(unit.parent).some(node=>node.id===unit.id),unit.id);
  }
  assert.deepEqual(before,another.scene());
  assert(sky.scene({allow:node=>!model.isResearch(node)}).positions.every(item=>!model.isResearch(item.node)));
  const analysis=await model.branches("d:analysis"),limit="b:analysis:limits",continuity="b:analysis:continuity";
  const shared="analysis1/analysis1-3-1";
  assert.equal(analysis.length,7);
  assert.deepEqual(analysis.map(item=>item.name),["实数理论","极限理论","连续性","微分学","积分学","级数理论","多元分析"]);
  assert(!sky.has(shared,[]));
  const limits=await model.branches(limit);
  assert(limits.length>=11);
  assert(limits.some(node=>node.name==="左极限")&&limits.some(node=>node.name==="右极限"));
  assert.equal(model.branchSize(limit),limits.length);
  sky.attach("d:analysis",[model.nodes.get(limit)],analysis);
  another.attach("d:analysis",analysis);
  assert.deepEqual(sky.placed.get(limit),another.placed.get(limit),"one branch should keep its position when its siblings appear");
  sky.attach(limit,limits);
  assert(sky.has(shared,[])&&!sky.has(continuity,[]));
  const point=sky.placed.get(shared);
  sky.attach("d:analysis",analysis);
  const guided=sky.scene().opened.filter(edge=>edge.source==="d:analysis"&&edge.target.startsWith("b:analysis:"));
  assert.equal(guided.length,analysis.length);
  sky.attach(continuity,await model.branches(continuity));
  for(const parent of [limit,continuity])assert(sky.scene().opened.some(edge=>edge.source===parent&&edge.target===shared));
  sky.detach(limit);
  assert(sky.has(shared,[])&&!sky.has("analysis1/analysis1-3-8",[]));
  assert.strictEqual(sky.placed.get(shared),point,"shared stars must not move");
  sky.detach(continuity);
  assert(!sky.has(shared,[]));
  sky.attach(limit,limits);
  assert.strictEqual(sky.placed.get(shared),point,"reopened stars use their previous positions");
  const children=await model.branches(shared);
  sky.attach(shared,children);
  assert(children.some(child=>child.id==="counterexample:"+shared));
  assert(sky.scene().positions.some(item=>item.id==="example:"+shared&&item.node.particle));
  sky.detach(shared);
  assert(!sky.has("example:"+shared,[]));
  const analysisStage="s:analysis:university";
  sky.reveal(model.nodes.get(analysisStage),"d:analysis");
  sky.attach(analysisStage,[model.nodes.get(limit)],await model.branches(analysisStage));
  sky.detach("d:analysis",limit,[analysisStage]);
  assert(sky.has(shared,[analysisStage]),"folding a shared child from one parent preserves its active references");
  sky.detach(analysisStage,limit,[analysisStage]);
  assert(!sky.has(shared,[analysisStage]));
  assert(before.edges.every(edge=>edge.family==="taxonomy"||model.edgeMap.has(edge.id)));
  read("library/universe-detail.js");
  const dossiers=world.filter(n=>n.researchLevel);
  assert.equal(dossiers.length,1020);
  const seminars=new Set();
  for(const node of dossiers) {
    const data=await AtlasUniverseDetail.dossier(model.knowledge(node.id));
    for(const key of ["en","msc","summary","coreObjects","undergradBridge","keyPapers","externalLinks","openProblems"]) {
      assert(data?.[key]?.length,node.id+" / "+key);
    }
    if(data.readingScope) {
      assert(data.readingQuestions?.length,node.id+" / seminar");
      assert(!seminars.has(data.readingQuestions[0]),node.id+" / duplicate question");
      seminars.add(data.readingQuestions[0]);
    }
  }
  console.log(JSON.stringify({countByStage,countsByDomain,nodes:world.length,subjectCounts,planned:research.length,
    dossiers:dossiers.length,seminars:seminars.size,
    researchLevelCounts:research.reduce((counts,item)=>(counts[item.researchLevel]=(counts[item.researchLevel]||0)+1,counts),{}),
    bilingualResearch:research.filter(n=>n.nameEn).length,relations:model.edgeMap.size,cross:allCross.length,
    definitions:[...model.versions.values()].filter(version=>version.definition).length+AtlasKnowledgePages.filter(page=>page.kind==="定义").length,
    universeStars:world.filter(node=>node.particle).length,
    panorama:{stars:before.positions.filter(item=>item.node.particle).length,connections:before.edges.length}}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});

"use strict";

const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const read=src=>vm.runInThisContext(fs.readFileSync(src,"utf8"),{filename:src});
global.window=global;
global.document={createElement:()=>({}),head:{append(node){read(node.src);node.onload();}}};
for(const stem of ["books","editions","school-editions","edition-navigation","school-edition-maps","univ-edition-maps",
  "formula-activities","formula-activities-k12","k12-drills","k12-drills-p","k12-drills-j","k12-drills-h",
  "universe-subjects","lesson-supplements","export-notes"])read("library/"+stem+".js");

async function main() {
  const catalog=new Map();
  const formulas={primary:0,junior:0,senior:0};
  for(const [source,info] of Object.entries(AtlasBooks.info)){
    const {chapters}=await AtlasBooks.load(source);
    for(const chapter of chapters)for(const entry of chapter.entries){
      const route=source+"/"+entry.id;
      assert(!catalog.has(route),"重复路径 "+route);
      catalog.set(route,entry);
      const level=info.level;
      if(!level||level==="university"||entry.model!=="formula")continue;
      formulas[level]++;
      const activity=AtlasFormulaActivities.lookup(source,entry.id);
      assert(activity?.derive,"缺少输入推演 "+route);
      const test=activity.parameters.map(p=>[p.min,p.value,p.max]);
      const combinations=test.reduce((rows,values)=>rows.flatMap(row=>values.map(v=>[...row,v])),[[]]);
      for(const choice of combinations){
        const result=activity.derive(...choice);
        assert(result.given&&result.steps.length&&result.conclusion, route);
        assert(!/NaN|undefined|Infinity/.test(JSON.stringify(result)),route+" "+choice);
      }
    }
  }
  assert.deepEqual(formulas,{primary:25,junior:64,senior:16});

  const {map,editions}=AtlasSchoolEditionMaps;
  assert.equal(editions.length,6);
  const schoolMap=await AtlasEditionNavigation.mapped(map.sj.primary.p6b);
  assert(schoolMap.chapters[0].routes.includes("p6b/pie-chart"));
  assert(!schoolMap.chapters[0].routes.includes("p6a/schedule-pairs"));
  let volumes=0,chapters=0,mappedRoutes=0;
  for(const volume of [
    ...Object.values(map).flatMap(stage=>Object.values(stage).flatMap(volumes=>Object.values(volumes))),
    ...Object.values(AtlasUnivEditionMaps.map)
  ]){
    const projection=await AtlasEditionNavigation.mapped(volume);
    volumes++;
    for(const [i,section] of projection.chapters.entries()){
      chapters++;
      const routes=section.routes??section.entries.map(entry=>section.source+"/"+entry.id);
      assert(routes.length&&routes.length===new Set(routes).size,volume.name+" "+section.title);
      for(const route of routes)assert(catalog.has(route),route);
      for(const direction of [-1,1]){
        const adjacent=AtlasEditionNavigation.adjacent(projection,{chapter:i+1,edition:"test"},direction);
        const neighbor=projection.chapters[i+direction];
        if(!neighbor){assert.equal(adjacent,null);continue;}
        const expected=neighbor.entries.at(direction===1?0:-1);
        const target=new URL(adjacent[0],"https://atlas.example/").searchParams;
        assert.equal(target.get("chapter"),String(i+direction+1));
        assert.equal(target.get("id"),expected.id);
        assert.equal(target.get("book"),expected.mappedSource??neighbor.source);
      }
      mappedRoutes+=routes.length;
    }
  }

  const counts={primary:0,junior:0,senior:0};
  const papers=new Set();
  for(const [route,{drills,practice}] of Object.entries(AtlasK12Drills)){
    assert(catalog.has(route),route);
    counts[AtlasBooks.info[route.split("/")[0]].level]++;
    assert.deepEqual(drills.map(x=>x.tier),["基础","变式","真题"],route);
    const {name,number,url}=drills[2].reference;
    assert(name&&number&&new URL(url).protocol==="https:",route);
    papers.add(url);
    assert.equal(practice.tier,"综合");
    for(const drill of [...drills,practice]){
      assert(drill.stem&&drill.answer.every(Boolean)&&drill.checkpoints.length>=2&&drill.checkpoints.every(Boolean),route);
      assert(catalog.has(drill.remedialRoute)&&drill.remedialRoute!==route,route+" "+drill.remedialRoute);
      assert(AtlasDrillUI.matches(drill.answer[0],drill.answer));
      assert(!AtlasDrillUI.matches("",drill.answer));
    }
  }
  assert.deepEqual(counts,{primary:25,junior:50,senior:45});
  assert(AtlasDrillUI.matches("３ / ６",["0.5"]));
  assert(!AtlasDrillUI.matches("1/0",["0.5"]));
  const proofs={};
  const textFields=(values,route)=>{
    for(const value of values){
      assert(value&&value.trim().length>0,route);
      assert(!/[«»]/.test(value.replace(/«[^«»]+»/g,"")),route+" "+value);
    }
  };
  for(const [name,sources] of Object.entries({analysis:["analysis1","analysis2"],linear:["linear"],abstract:["abstract"],
    complex:["complex"],functional:["functional"]})){
    const source=fs.readFileSync("library/proof-skeletons/"+name+".js","utf8");
    const before=Object.keys(AtlasProofSkeletons).length;
    read("library/proof-skeletons/"+name+".js");
    proofs[name]=Object.keys(AtlasProofSkeletons).length-before;
    assert.equal(proofs[name],(source.match(/^@@ /gm)||[]).length,"重复证明 "+name);
    assert(proofs[name]>0,name);
    for(const [route,data] of Object.entries(AtlasProofSkeletons).filter(([r])=>sources.includes(r.split("/")[0]))){
      assert(catalog.has(route),"缺少证明课页 "+route);
      assert.equal(data.hints.length,3,route);
      assert(data.steps.length>=3,route);
      textFields([data.idea,...data.hints,...data.steps.flatMap(step=>[step.title,step.body])],route);
      for(const lemma of data.lemmas)assert(catalog.has(lemma.route)&&lemma.label,route+" 前置 "+lemma.route);
    }
  }
  assert.deepEqual(proofs,{analysis:100,linear:60,abstract:50,complex:45,functional:46});
  assert(AtlasProofSkeletons["functional/compact-full-spectrum"].steps.length>=7);
  const newCourses={};
  const minimums={"real-analysis":135,topology:125,"diff-geom":110,pde:115,stochastic:105};
  for(const [book,length] of Object.entries({"real-analysis":6,topology:6,"diff-geom":5,pde:5,stochastic:5})){
    const {chapters}=await AtlasBooks.load(book);
    assert.equal(chapters.length,length,book);
    newCourses[book]=chapters.map(chapter=>{
      assert(chapter.entries.some(entry=>["定理","命题","推论","引理"].includes(entry.kind)),chapter.title);
      for(const entry of chapter.entries)assert.notEqual(entry.question,entry.exercise,book+"/"+entry.id);
      return chapter.entries.length;
    });
    assert(newCourses[book].reduce((a,b)=>a+b,0)>=minimums[book],book+" 课页数量不足");
  }
  const record=[{entry:catalog.get("functional/banach-fixed"),proof:AtlasProofSkeletons["functional/banach-fixed"]}];
  assert(AtlasExportNotes.build("示范",record,"md").includes("\n### 证明\n"));
  assert(AtlasExportNotes.build("示范",record,"tex").includes("\\documentclass[UTF8]{ctexart}"));
  assert(AtlasExportNotes.convert("σ","tex").includes("\\sigma"));
  console.log(JSON.stringify({lessons:catalog.size,formulas,editions:editions.length,volumes,chapters,mappedRoutes,
    drills:counts,examSources:papers.size,proofs,newCourses}));
}
main().catch(error=>{console.error(error);process.exitCode=1;});

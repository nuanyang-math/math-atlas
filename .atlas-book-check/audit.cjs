"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
function read(path){vm.runInThisContext(fs.readFileSync(path,"utf8"),{filename:path});}
global.window=global;
global.document={createElement:()=>({}),head:{append(node){read(node.src);node.onload();}}};
for(const stem of ["books","editions","school-editions","palette","diagrams","advanced-plots","course-branches","course-models",
  "formula-activities","formula-activities-k12","course-experiments","models-textbook-university","models-textbook-school","models-textbook-primary"]){
  const path="library/"+stem+".js";
  if(fs.existsSync(path))read(path);
}
(async()=>{
  const manifest=[];
  const models=new Set(),ids=new Set();
  for(const [source,edition] of Object.entries(AtlasBooks.info)){
    if(!edition.textbook)continue;
    const book=await AtlasBooks.load(source);
    for(const [i,chapter] of book.chapters.entries()){
      assert(chapter.title&&chapter.entries.length);
      for(const entry of chapter.entries){
        assert(!ids.has(source+"/"+entry.id),entry.id);
        ids.add(source+"/"+entry.id);
        for(const field of ["title","question","statement","example","pitfall","exercise","answer"])assert(entry[field],source+"/"+entry.id+" missing "+field);
        const model=entry.model==="formula"?null:AtlasTextbookModels[entry.model];
        if(entry.model!=="formula")assert(model,source+"/"+entry.id+" missing "+entry.model);
        if(entry.modelCase!==undefined)assert(model?.cases?.some(option=>option.value===entry.modelCase),source+"/"+entry.id+" invalid initial case");
        const branches=AtlasBranches.forLesson(source,entry,i);
        branches.forEach(branch=>assert(AtlasBranches.names[branch],entry.id+" unknown "+branch));
        const views=AtlasCourseExperiments.plan(source,entry,i,model,AtlasFormulaActivities.lookup(source,entry.id));
        if(model&&!models.has(model)){
          for(const option of model.cases||[{}]){
            const min=model.min??1,max=model.max??20,step=model.step??1;
            const steps=Math.floor((max-min)/step+1e-9),samples=Math.min(steps,200);
            for(let k=0;k<=samples;k++){
              const index=samples?Math.round(k*steps/samples):0;
              const state=AtlasModels.read(model,Number((min+index*step).toFixed(9)),option.value);
              assert(state&&!/(NaN|undefined|Infinity|«|»)/.test(state),entry.model+" invalid "+String(state));
            }
          }
          models.add(model);
        }
        manifest.push({
          source,level:edition.level||"university",chapter:i+1,title:entry.title,id:entry.id,section:entry.sourceRef,
          tags:branches,views:views.map(x=>x.type),graph:views.some(x=>x.type==="graph"),
          hasMath:["title","statement","question","example","exercise"].some(k=>entry[k].includes("\\("))
        });
      }
    }
    console.log(source,book.chapters.length,book.chapters.reduce((sum,c)=>sum+c.entries.length,0));
  }
  console.log("total",manifest.length,"graph models",models.size);
  fs.writeFileSync(".atlas-book-check/manifest.json",JSON.stringify(manifest),"utf8");
})().catch(error=>{console.error(error);process.exitCode=1;});

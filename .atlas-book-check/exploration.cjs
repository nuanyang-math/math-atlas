"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const read=path=>vm.runInThisContext(fs.readFileSync(path,"utf8"),{filename:path});
global.window=global;
global.document={createElement:()=>({}),head:{append(node){read(node.src);node.onload();}}};
for(const stem of ["books","editions","school-editions","palette","graph-interaction","diagrams","advanced-plots","course-branches","course-models",
  "formula-activities","formula-activities-k12","course-experiments"]) {
  read("library/"+stem+".js");
}
const modelScripts=new Map();
for(const script of new Set(Object.values(AtlasBooks.info).map(info=>info.modelScript).filter(Boolean))) {
  global.AtlasTextbookModels=undefined;
  read(script);
  modelScripts.set(script,AtlasTextbookModels);
}

const colors={ink:"ink",accent:"accent",muted:"muted",warn:"warn",pale:"pale",teal:"teal"};
function verifyModel(model,key) {
  const params=model.parameters||[];
  const limits=[model.min??1,model.start??model.min??1,model.max??20];
  assert(limits.every(Number.isFinite),key);
  function check(coordinates) {
    assert(coordinates.every(Number.isFinite),key+" "+JSON.stringify(coordinates));
  }
  const drawing={colors,
    line(x,y,u,v){check([x,y,u,v]);},arrow(u,v){check([...u,...v]);},
    dot(x,y){check([x,y]);},handle(x,y){check([x,y]);},hotspot(x,y,w,h){check([x,y,w,h]);},
    editor(x,y,w,h,parameter="n"){check([x,y,w,h]);assert(parameter==="n"||[...params,...(model.editors||[])].some(p=>p.key===parameter),key+" "+parameter);},
    path(points){for(const pair of points)check(pair);},
    rect(x,y,w,h){check([x,y,w,h]);},
    text(x,y){check([x,y]);}
  };
  let count=0;
  for(const option of model.cases||[{}]) {
    const base=Object.fromEntries(params.map(p=>[p.key,typeof p.start==="function"?p.start(option.value):p.start]));
    const variations=[base];
    for(const p of params) {
      assert(Number.isFinite(base[p.key])&&base[p.key]>=p.min&&base[p.key]<=p.max,key+" "+p.key);
      variations.push({...base,[p.key]:p.min},{...base,[p.key]:p.max});
    }
    for(const edge of ["min","max"]) {
      variations.push(Object.fromEntries(params.map(p=>[p.key,p[edge]])));
    }
    for(const n of limits)for(const values of variations) {
      const message=model.draw(drawing,n,option.value,values);
      assert(typeof message==="string"&&!/(NaN|undefined|Infinity)/.test(message),key+" "+String(message));
      count++;
    }
  }
  return count;
}
async function main() {
  const manifest=[],checked=new Set(),added=new Set(),levels={};
  let visited=0;
  const controls={objects:0,tracked:0,choices:0},gaps=[];
  const extensions={analysis2:["extra","topology","applications"],linear:["extra","results1","results2","results3","results4"],
    abstract:["results1","results2","results3"]};
  for(const [source,edition] of Object.entries(AtlasBooks.info)){
    if(!edition.modelScript) {
      for(const stem of [source,...(extensions[source]||[]).map(key=>source+"-"+key)])read("library/models-"+stem+".js");
    }
    const book=await AtlasBooks.load(source);
    const level=edition.level||"university";
    for(const [i,chapter] of book.chapters.entries())for(const entry of chapter.entries) {
      const model=entry.model==="formula"?null:edition.modelScript?modelScripts.get(edition.modelScript)[entry.model]:AtlasModels.byBook[source](entry,chapter);
      const specs=AtlasCourseExperiments.plan(source,entry,i,model,AtlasFormulaActivities.lookup(source,entry.id));
      assert(specs.length,entry.id);
      for(const item of specs)if(item.type==="graph"&&!checked.has(item.model)) {
        checked.add(item.model);
        const key=source+"/"+entry.id;
        const graph=item.model;
        const range={key:"n",min:graph.min??1,max:graph.max??20,step:graph.step??1};
        const normalise=(p,v)=>{
          const value=p.min+Math.round((v-p.min)/p.step)*p.step;
          return Number(Math.min(p.max,Math.max(p.min,value)).toFixed(10));
        };
        const params=graph.parameters||[];
        const track=AtlasGraphInteraction.create(graph,range,normalise,colors);
        const choices=graph.cases?.map(c=>c.value)??[undefined];
        let modes=new Set();
        for(const choice of choices) {
          const start=typeof graph.start==="function"?graph.start(choice):(graph.start??range.min);
          const first=normalise(range,start);
          const base=Object.fromEntries(params.map(p=>[p.key,typeof p.start==="function"?p.start(choice):p.start]));
          const states=[{choice,n:first,values:base}];
          if(process.env.ATLAS_GRAPH_EDGES)for(const n of new Set([range.min,range.max])) {
            if(n!==first)states.push({choice,n,values:base});
          }
          if(process.env.ATLAS_GRAPH_TUNING) {
            for(const p of params)for(const value of new Set([p.min,p.max]))if(value!==base[p.key]) {
              states.push({choice,n:first,values:{...base,[p.key]:value}});
            }
            if(params.length>1)for(const edge of ["min","max"]) {
              states.push({choice,n:first,values:Object.fromEntries(params.map(p=>[p.key,p[edge]]))});
            }
          }
          for(const state of states) {
            const {n}=state;
            let direct=false;
            const box=(x,y,w,h)=>x+w>0&&x<520&&y+h>0&&y<240&&w>0&&h>0;
            graph.draw({colors,line(){},arrow(){},dot(){},path(){},rect(){},text(){},
              handle(x,y){direct||=Boolean((graph.drag||graph.pick)&&box(x-15,y-15,30,30));},
              hotspot(x,y,w,h){direct||=Boolean(graph.pick&&box(x,y,w,h));},
              editor(x,y,w,h,key="n"){direct||=box(x,y,w,h)&&(key==="n"||[...params,...(graph.editors||[])].some(p=>p.key===key));}
            },n,choice,state.values);
            if(direct){modes.add("objects");continue;}
            const markers=track.measure(state);
            if(markers.length) {
              modes.add("tracked");
              const first=markers[0];
              const target=first.trace.filter(Boolean).at(-1);
              assert(Number.isFinite(track.drag(first,target.x,target.y,state)[first.parameter.key]),key);
            } else {
              modes.add("choices");
              gaps.push([source,entry.id,entry.model,graph.title,graph.parameter,choice,n,JSON.stringify(state.values)]);
            }
          }
        }
        controls[modes.has("choices")?"choices":modes.has("tracked")?"tracked":"objects"]++;
        // Chapter models can have different legacy state ranges. Exercise every tuned
        // model's extremes in addition to the defaults exercised on each course route.
        if(item.model.parameters?.length||item.model.pick||level==="primary") {
          visited+=verifyModel(item.model,key);
          added.add(item.model);
        }
      }
      const graph=specs.some(item=>item.type==="graph");
      const tuned=specs.some(item=>item.type==="graph"&&(item.model.parameters?.length||item.model.pick||item.model.drag));
      manifest.push({source,level,id:entry.id,title:entry.title,graph,tuned});
      levels[level]=(levels[level]||0)+1;
    }
  }
  console.log(JSON.stringify({levels,pages:manifest.length,tunedPages:manifest.filter(row=>row.tuned).length,
    tunedModels:added.size,tunedStates:visited,controls}));
  if(process.env.ATLAS_GRAPH_GAPS)for(const gap of gaps)console.log(gap.join(" | "));
  assert.equal(gaps.length,0,"Some graph states lack in-plot controls");
  fs.writeFileSync(".atlas-book-check/exploration-manifest.json",JSON.stringify(manifest),"utf8");
}
main().catch(error=>{console.error(error);process.exitCode=1;});

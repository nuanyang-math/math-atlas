"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const M=require("../library/lab-math");
const parse=M.parse;

assert.equal(M.input(parse("-6/-8")),"3/4");
assert.equal(M.input(parse("-.125e1")),"-5/4");
assert.deepEqual(M.parseSaved(M.input(parse("1e-999"))),parse("1e-999"));
assert.throws(()=>parse("1/0"),RangeError);
assert.throws(()=>parse("5+2"),TypeError);
assert.throws(()=>parse("1e1001"),RangeError);
assert.equal(M.compare(parse("1e1000"),parse("-1e1000")),1);

function check(kind,epsilon,delta,conditions={}) {
  return M.limitCheck({kind,epsilon:parse(epsilon),delta:parse(delta),...conditions});
}
function rationalWitness(kind,epsilon,delta,conditions={}) {
  const test=check(kind,epsilon,delta,conditions);
  assert.equal(test.ok,false);
  if(!test.x)return test;
  const x=M.magnitude(test.x);
  assert(conditions.center||x.n>0n);
  assert(M.compare(x,parse(delta))<0||(conditions.closed&&M.compare(x,parse(delta))===0));
  assert(M.compare(test.y,test.epsilon)>=0);
  return test;
}
assert.equal(check("square","1/4","1/2").ok,true);
assert.equal(check("square","1e-800","1e-400").ok,true);
assert.equal(check("square","1e-800","2e-400").ok,false);
assert.equal(check("removable","1/4","1/4").ok,true);
assert.equal(check("removable","1/4","0.24",{closed:true}).ok,true);
assert.equal(rationalWitness("square","1/4","1/2",{closed:true}).xTex,String.raw`\frac{1}{2}`);
assert.equal(rationalWitness("square","1/4","1").xTex,String.raw`\frac{5}{8}`);
assert.equal(rationalWitness("removable","1/4","1",{center:true}).xTex,"0");
assert.equal(rationalWitness("square","1/4","1",{reversed:true}).xTex,String.raw`\frac{1}{2}`);
assert.equal(check("constant","1e-50",100,{reversed:true}).ok,true);
assert.equal(check("constant",3,1,{center:true}).ok,true);
assert.equal(rationalWitness("constant",2,1,{center:true}).xTex,"0");
assert.equal(check("jump",2,2).ok,true);
assert.equal(rationalWitness("jump",1,"1e-500").y.n,1n);
assert.equal(check("oscillating",2,"1/100").ok,true);
assert.match(rationalWitness("oscillating",1,"1/100").xTex,/\(401\)\\pi/);
assert(rationalWitness("oscillating","1/4","1/100").point<.01);
assert.equal(rationalWitness("unbounded",400,1).y.n,800n);
assert.equal(rationalWitness("unbounded",1,"1e-400",{reversed:true}).y.n,2n*10n**400n);
assert.throws(()=>check("square",0,1),RangeError);
assert.throws(()=>check("jump",1,-1),RangeError);

const eigen=(matrix,vector)=>M.eigen(matrix.map(parse),vector.map(parse));
const roots=result=>M.realEigenvalues(result).map(root=>root.exact?M.input(root.exact):root.sign);
let result=eigen([2,1,0,-1],[1,-3]);
assert.equal(result.matches,true);
assert.equal(M.input(result.lambda),"-1");
assert.deepEqual(roots(result),["-1","2"]);
result=eigen([1,0,0,0],[0,2]);
assert.equal(result.matches,true);
assert.equal(M.input(result.lambda),"0");
assert.deepEqual(roots(eigen([0,-1,1,0],[1,0])),[]);
assert.deepEqual(roots(eigen([0,2,1,0],[1,0])),[-1,1]);
assert.deepEqual(roots(eigen([1,.25,0,1],[1,0])),["1"]);
assert.equal(eigen([2,0,0,2],[0,0]).matches,false);
assert.equal(eigen([2,0,0,2],[1,2]).scalar,true);
assert.equal(eigen([0,0,0,0],[1,2]).matches,true);

let relationCount=0;
for(let n=1;n<=3;n++){
  const matrices=Array.from({length:2**(n*n)},(_,mask)=>M.grid(n,(a,b)=>Boolean(mask&(1<<(a*n+b)))));
  const equivalences=matrices.filter(matrix=>M.relation(matrix).classes);
  for(const matrix of matrices) {
    relationCount++;
    const result=M.relation(matrix),closure=M.equivalenceClosure(matrix);
    assert(M.relation(closure).classes);
    assert(matrix.every((row,a)=>row.every((value,b)=>!value||closure[a][b])));
    for(const candidate of equivalences) {
      if(!matrix.every((row,a)=>row.every((value,b)=>!value||candidate[a][b])))continue;
      assert(closure.every((row,a)=>row.every((value,b)=>!value||candidate[a][b])));
    }
    const {reflexive,symmetric,transitive}=result.failures;
    if(reflexive){const [a]=reflexive;assert(!matrix[a][a]);}
    if(symmetric){const [a,b]=symmetric;assert(matrix[a][b]&&!matrix[b][a]);}
    if(transitive){const [a,b,c]=transitive;assert(matrix[a][b]&&matrix[b][c]&&!matrix[a][c]);}
    if(result.classes)assert.equal(new Set(result.classes.flat()).size,n);
  }
}
for(const property of ["reflexive","symmetric","transitive"]) {
  const witness=M.smallRelationWitness(property),test=M.relation(witness);
  assert.deepEqual(Object.keys(test.failures).filter(key=>test.failures[key]),[property]);
}
for(const [name,make] of Object.entries(M.groupTables)) {
  const table=make(),test=M.group(table);
  assert.equal(test.isGroup,["cyclic","klein","symmetry"].includes(name));
  if(test.assoc) {
    const {triple:[a,b,c],left,right}=test.assoc;
    assert.equal(table[table[a][b]][c],left);
    assert.equal(table[a][table[b][c]],right);
    assert.notEqual(left,right);
  }
  if(test.inverses)test.inverses.forEach((b,a)=>{
    if(b!==null){
      assert.equal(table[a][b],test.identity);
      assert.equal(table[b][a],test.identity);
    }
  });
}
assert(M.group(M.groupTables.symmetry()).commute);
assert(M.group(M.groupTables.nonassociative()).inverses.every(v=>v!==null));
assert.deepEqual(M.group([[0,1],[1,2]]).outside,[1,1]);

const run=path=>vm.runInThisContext(fs.readFileSync(path,"utf8"),{filename:path});
global.window=global;global.AtlasLabMath=M;
global.document={documentElement:{},createElement:()=>({}),head:{append(script){run(script.src);script.onload();}}};
const layout=require("../scripts/site-layout.json");
const folio=fs.readFileSync(layout[".css"]+"/folio.css","utf8");
global.getComputedStyle=()=>({getPropertyValue:name=>folio.match(new RegExp(name+":\\s*(#[0-9a-fA-F]{6})"))?.[1]||""});
for(const name of ["books","editions","school-editions","palette","diagrams","lab-models","study-data","study-network"])
  run("library/"+name+".js");

function testDrawing() {
  let count=0;
  for(const model of Object.values(AtlasLabModels))for(const {value:choice} of model.cases) {
    const params=model.parameters;
    for(const n of [model.min,model.start,model.max])for(const edge of ["min","start","max"]){
      const values=Object.fromEntries(params.map(p=>[p.key,typeof p[edge]==="function"?p[edge](choice):p[edge]]));
      const output=AtlasModels.read(model,n,choice,values);
      assert(output&&!/(NaN|undefined|Infinity)/.test(output),output);
      count++;
    }
  }
  const {fraction,pythagoras,derivative}=AtlasLabModels;
  assert.deepEqual(fraction.pick("top-split",{n:1,values:{b:2}}),{n:2,b:4});
  assert(!fraction.pick("top-split",{n:1,values:{b:12}}));
  assert.match(AtlasModels.read(pythagoras,4,"free",{height:3,offset:-1}),/2ax=-8/);
  assert.match(AtlasModels.read(derivative,1,"square",{h:0}),/差商未定义/);
  assert.match(AtlasModels.read(derivative,0,"absolute",{h:-.5}),/导数不存在/);
  return count;
}
async function main() {
  const readings=testDrawing();
  const routes=new Set(AtlasStudyNetwork.nodes.keys());
  for(const entry of Object.values(AtlasStudyData.data)) {
    routes.add(entry.route);entry.relations.forEach(([,route])=>routes.add(route));
    assert(entry.proof.every(part=>part.length===7&&part.every(Boolean)),entry.title);
  }
  for(const route of routes) {
    const [book,id]=route.split("/");
    const volume=await AtlasBooks.load(book);
    assert(volume.chapters.some(chapter=>chapter.entries.some(entry=>entry.id===id)),route);
  }
  assert.equal(AtlasStudyNetwork.trails.length,21);
  assert.equal(new Set(AtlasStudyNetwork.trails.map(trail=>trail.title)).size,21);
  console.log("Exact limit, eigenvalue and group certificates passed. Relationship tables:",relationCount,
    "figure states:",readings,"live curriculum references:",routes.size,"graph edges:",AtlasStudyNetwork.edges.length);
}
main().catch(error=>{console.error(error);process.exitCode=1;});

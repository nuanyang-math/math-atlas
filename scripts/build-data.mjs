import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const read = rel => fs.readFileSync(path.join(root, rel), "utf8");

function loadAtlasRuntime() {
  const sandbox = {
    console, Map, Set, Array, Object, Number, String, RegExp, Error, Math, JSON,
    Promise, URLSearchParams, BigInt, Uint8Array, Float32Array
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.global = sandbox;
  sandbox.document = {
    documentElement: {},
    createElement: () => ({}),
    head: {
      append(node) {
        const src = String(node.src || "").split("?")[0];
        vm.runInContext(read(src), sandbox, { filename: src });
        if (typeof node.onload === "function") node.onload();
      }
    }
  };
  vm.createContext(sandbox);
  for (const file of [
    "library/books.js",
    "library/editions.js",
    "library/school-editions.js",
    "library/course-branches.js",
    "library/chapter-theorems.js",
    "library/lesson-supplements.js",
    ...["analysis","linear","abstract","complex","functional"].map(name=>"library/proof-skeletons/"+name+".js"),
    "library/study-data.js",
    "library/labs-k9.js",
    "library/labs-senior.js",
    "library/study-network.js",
    "library/universe-content.js",
    "library/universe-sky-data.js",
    "library/universe-network-data.js"
  ]) {
    const full = path.join(root, file);
    if (fs.existsSync(full)) {
      vm.runInContext(fs.readFileSync(full, "utf8"), sandbox, { filename: file });
    }
  }
  return sandbox;
}

const stripMath = s => String(s || "")
  .replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, " ")
  .replace(/\s+/g, " ")
  .trim();

const pitfallTags=[
  ["非零前提",/非零|除数|分母.*零|约分|增根/u],
  ["连续与可导",/不可导|可导|差商|连续性/u],
  ["收敛方式",/一致收敛|逐点|绝对收敛|条件收敛|柯西/u],
  ["交换与顺序",/非交换|不可交换|顺序|不可颠倒/u],
  ["紧性与闭集",/闭区间|紧致|紧性|闭集/u],
  ["可逆与秩",/可逆|满秩|奇异矩阵|行列式.*零/u],
  ["边界与取等",/等号|端点|边界|退化|取等/u],
  ["概率与独立",/条件概率|互斥|独立|样本空间|频率/u],
  ["定义域",/定义域|被开方数|真数|增根/u],
  ["逆命题",/逆命题|逆向|逆推|充分|必要/u]
];

const HANDCRAFTED_LABS = [
  ["maximum.html", "最大元", "university", "本科 · 实数完备性 · 精讲课", "maximum.html"],
  ["upper-bound.html", "上界", "university", "本科 · 实数完备性 · 精讲课", "upper-bound.html"],
  ["supremum.html", "上确界", "university", "本科 · 实数完备性 · 精讲课", "supremum.html"],
  ["lesson.html", "确界原理", "university", "本科 · 实数完备性 · 精讲课", "lesson.html"],
  ["monotone.html", "单调有界定理", "university", "本科 · 实数完备性 · 精讲课", "monotone.html"],
  ["nested.html", "闭区间套定理", "university", "本科 · 实数完备性 · 精讲课", "nested.html"],
  ["subsequence.html", "致密性定理", "university", "本科 · 实数完备性 · 精讲课", "subsequence.html"],
  ["cauchy-sequence.html", "柯西列", "university", "本科 · 实数完备性 · 精讲课", "cauchy-sequence.html"],
  ["cauchy.html", "柯西收敛准则", "university", "本科 · 实数完备性 · 精讲课", "cauchy.html"],
  ["covering.html", "有限覆盖定理", "university", "本科 · 实数完备性 · 精讲课", "covering.html"]
];

async function main() {
  const ctx = loadAtlasRuntime();
  const { info, courses, courseOf, levelOf, load, entryLabel } = ctx.AtlasBooks;
  const { forLesson } = ctx.AtlasBranches;
  const isCoreResult = ctx.AtlasChapterTheorems?.isCoreResult;

  const bookNames = [];
  const bookIndex = new Map();
  const chapterNames = [];
  const chapterIndex = new Map();
  const branchNames = [];
  const branchIndex = new Map();
  const kindNames = [];
  const kindIndex = new Map();
  const items = [];
  const titleByRoute = new Map();
  const counterexamples=[];

  const bookKeys = Object.keys(info);
  for (const key of bookKeys) {
    const book = await load(key);
    const courseKey = courseOf(key);
    const stage = levelOf(courseKey);
    const courseName = courses[courseKey]?.name || info[key].name;
    if (!bookIndex.has(key)) {
      bookIndex.set(key, bookNames.length);
      bookNames.push([key, courseName, stage]);
    }
    const bIdx = bookIndex.get(key);
    for (let ci = 0; ci < book.chapters.length; ci++) {
      const ch = book.chapters[ci];
      const chKey = `${key}:${ci}`;
      if (!chapterIndex.has(chKey)) {
        chapterIndex.set(chKey, chapterNames.length);
        chapterNames.push(ch.title);
      }
      const cIdx = chapterIndex.get(chKey);
      for (const entry of ch.entries) {
        const route = `${key}/${entry.id}`;
        const branches = forLesson(key, entry, ci).map(b => {
          if (!branchIndex.has(b)) { branchIndex.set(b, branchNames.length); branchNames.push(b); }
          return branchIndex.get(b);
        });
        const kindLabel = entryLabel(entry);
        if (!kindIndex.has(kindLabel)) { kindIndex.set(kindLabel, kindNames.length); kindNames.push(kindLabel); }
        const kIdx = kindIndex.get(kindLabel);
        const isTheorem = isCoreResult ? (isCoreResult(entry) ? 1 : 0) : (/定理|引理|推论|命题|性质|公式/.test(entry.kind) ? 1 : 0);
        const snippet = stripMath(entry.statement || entry.question || "").slice(0, 22);
        items.push([route, entry.title, kIdx, bIdx, cIdx, branches, isTheorem, snippet]);
        titleByRoute.set(route, entry.title);
        if(entry.pitfall?.trim()){
          const tags=pitfallTags.filter(([,pattern])=>pattern.test(entry.title+" "+entry.pitfall)).map(([tag])=>tag);
          counterexamples.push({route,title:entry.title,book:courseName,level:stage,kind:entry.kind,pitfall:entry.pitfall,tags});
        }
      }
    }
  }

  // Build labs list (27 interactive + 10 handcrafted = 37)
  const k12Meta = new Map((ctx.AtlasK12LabCatalog || []).map(x => [x.key, x]));
  const labs = [];
  for (const [key, entry] of Object.entries(ctx.AtlasStudyData?.data || {})) {
    const meta = k12Meta.get(key);
    const srcBook = String(entry.route || "").split("/")[0];
    const stage = meta?.stage || levelOf(courseOf(srcBook));
    const label = meta?.gradeLabel || (stage === "primary" ? "小学" : stage === "junior" ? "初中" : stage === "senior" ? "高中" : "本科") + " · 交互沙盒";
    labs.push([key, entry.title, stage, label, `labs.html?lab=${encodeURIComponent(key)}#lab-stage`, entry.route]);
  }
  for (const [id, title, stage, label, href] of HANDCRAFTED_LABS) {
    labs.push([id, title, stage, label, href, ""]);
  }

  // Build 21 thought trails
  const trails = (ctx.AtlasStudyNetwork?.trails || []).map((t, idx) => [
    idx, t.title, t.summary, t.ids[0] || "", t.ids.length
  ]);

  const searchIndex = {
    version: 2,
    counts: { lessons: items.length, labs: labs.length, trails: trails.length, books: bookKeys.length },
    books: bookNames,
    chapters: chapterNames,
    branches: branchNames,
    kinds: kindNames,
    items,
    labs,
    trails
  };
  fs.writeFileSync(path.join(root, "library/search-index.json"), JSON.stringify(searchIndex), "utf8");
  fs.writeFileSync(path.join(root,"library/counterexamples-index.json"),JSON.stringify(counterexamples),"utf8");

  // Build per-book topic-deps/<book>.json from study-network + citations
  const depsDir = path.join(root, "library/topic-deps");
  fs.mkdirSync(depsDir, { recursive: true });
  const prereqMap = new Map();
  const nextMap = new Map();
  const mentions = new Map();
  const mentionedBy = new Map();
  const relatedMap = new Map();

  const pushEdge = (map, fromRoute, targetRoute, reason) => {
    if (!fromRoute || !targetRoute || fromRoute === targetRoute) return;
    if (!titleByRoute.has(fromRoute) || !titleByRoute.has(targetRoute)) return;
    if (!map.has(fromRoute)) map.set(fromRoute, []);
    const list = map.get(fromRoute);
    if (list.length >= 4 || list.some(x => x[0] === targetRoute)) return;
    list.push([targetRoute, titleByRoute.get(targetRoute), reason || ""]);
  };

  // Reserve the first slots for results explicitly used by an authored proof.
  for(const [route,proof] of Object.entries(ctx.AtlasProofSkeletons)) {
    for(const lemma of proof.lemmas) {
      if(!titleByRoute.has(lemma.route)||!titleByRoute.has(route))throw Error("Unknown proof edge: "+lemma.route+" -> "+route);
      pushEdge(prereqMap,route,lemma.route,"本课证明用到");
      pushEdge(nextMap,lemma.route,route,"用于这条证明");
    }
  }
  const forwardKinds=new Set(["前置","定义使用","增添结构","一般化","数学应用","形式化","定理推出"]);
  for (const edge of ctx.AtlasStudyNetwork?.edges || []) {
    if(edge.kind==="定义依赖"){
      pushEdge(nextMap,edge.to,edge.from,edge.why);
      pushEdge(prereqMap,edge.from,edge.to,edge.why);
    } else if(forwardKinds.has(edge.kind)){
      pushEdge(nextMap,edge.from,edge.to,edge.why);
      pushEdge(prereqMap,edge.to,edge.from,edge.why);
    } else {
      pushEdge(relatedMap,edge.from,edge.to,edge.why);
      pushEdge(relatedMap,edge.to,edge.from,edge.why);
    }
  }
  const citationsPath = path.join(root, "library/universe-citations.json");
  const citations = ctx.AtlasUniverseNetwork?.citations?.length
    ? ctx.AtlasUniverseNetwork.citations
    : (fs.existsSync(citationsPath) ? JSON.parse(fs.readFileSync(citationsPath, "utf8")) : []);
  for (const row of citations) {
    const [from, to, kind] = row;
    if (kind === "cited_in") {
      // A text mention may come from an example or a counterexample.
      pushEdge(mentions, to, from);
      pushEdge(mentionedBy, from, to);
    } else if (kind === "co_cited_with") {
      pushEdge(relatedMap, from, to, "相关概念");
      pushEdge(relatedMap, to, from, "相关概念");
    }
  }

  let depFiles = 0, depNodes = 0;
  const labNames=new Map(HANDCRAFTED_LABS.map(([href,title])=>[href,title]));
  const pagesByRoute=new Map((ctx.AtlasKnowledgePages||[]).filter(p=>labNames.has(p.href)&&titleByRoute.has(p.id))
    .map(p=>[p.id,[p.href,labNames.get(p.href)]]));
  if(titleByRoute.has("analysis2/t11-1-9"))pagesByRoute.set("analysis2/t11-1-9",["covering.html","有限覆盖定理"]);
  const reverseLinks=Object.fromEntries([...pagesByRoute].map(([route,[href]])=>[href,route]));
  fs.writeFileSync(path.join(depsDir,"handcrafted.json"),JSON.stringify(reverseLinks),"utf8");
  for (const key of bookKeys) {
    const prefix = key + "/";
    const out = {};
    for (const route of titleByRoute.keys()) {
      if (!route.startsWith(prefix)) continue;
      const links={};
      const shown=new Set();
      for(const [kind,map] of Object.entries({prereqs:prereqMap,next:nextMap,mentions,mentionedBy,related:relatedMap})){
        const rows=(map.get(route)||[]).filter(([id])=>!shown.has(id));
        if(!rows.length)continue;
        links[kind]=rows;
        for(const [id] of rows)shown.add(id);
      }
      const handcrafted=pagesByRoute.get(route);
      if (Object.keys(links).length || handcrafted) {
        const id = route.slice(prefix.length);
        out[id] = { ...links, ...(handcrafted?{handcrafted}:{}) };
        depNodes++;
      }
    }
    fs.writeFileSync(path.join(depsDir, `${key}.json`), JSON.stringify(out), "utf8");
    depFiles++;
  }

  // Ensure sharded universe-citations.json is preserved (written by build-universe-sky.cjs)
  if (ctx.AtlasUniverseNetwork?.citations?.length || !fs.existsSync(citationsPath)) {
    fs.writeFileSync(citationsPath, JSON.stringify(citations), "utf8");
  }

  const idxSize = fs.statSync(path.join(root, "library/search-index.json")).size;
  const citSize = fs.existsSync(citationsPath) ? fs.statSync(citationsPath).size : 0;
  console.log(
    `build-data OK: search-index.json (${(idxSize / 1024).toFixed(1)} KB, ${items.length} lessons, ${labs.length} labs, ${trails.length} trails), ` +
    `${depFiles} topic-deps files (${depNodes} linked lessons), ${counterexamples.length} pitfalls, universe-citations.json (${(citSize / 1024).toFixed(1)} KB)`
  );
}

main().catch(err => { console.error(err); process.exitCode = 1; });

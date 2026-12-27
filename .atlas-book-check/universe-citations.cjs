"use strict";

const shorthand = new Map([
  ["凑十法", "p1a/bridge-ten"], ["凑十", "p1a/bridge-ten"],
  ["函数极限", "analysis1/analysis1-3-1"], ["数列极限", "analysis1/analysis1-2-12"],
  ["单侧极限", "analysis1/analysis1-3-8"],
  ["傅里叶级数", "analysis2/u16-1-series"], ["傅里叶变换", "analysis2/u16-4-transform"],
  ["一致收敛", "analysis2/d10-1-2"], ["多元函数极限", "analysis2/d11-2-2"],
  ["去心邻域", "analysis1/analysis1-2-13"],
  ["特征值与特征向量", "linear/lin-d-6-1-2"], ["特征值", "linear/lin-d-6-1-2"],
  ["特征向量", "linear/lin-d-6-1-2"], ["特征多项式", "linear/lin-d-6-1-4"],
  ["多项式的零点", "linear/lin-d-5-5-1"], ["希尔伯特空间", "functional/hilbert"],
  ["巴拿赫空间", "functional/banach-space"], ["度量空间", "functional/metric"],
  ["全纯函数", "complex/holomorphic"],
  ["区间二分法", "numerical/bisection"], ["马尔可夫链", "probability/markov-chain"],
  ["欧拉函数", "number/euler-totient"], ["模同余", "number/congruence"]
]);
const skip = new Set(["数学定义", "数学定理", "举例说明", "反例", "两个数", "解方程", "列式计算", "数学应用"]);
// The school definition of square root is over the reals, for example; it
// cannot disambiguate a square root in a finite-field computation by spelling.
const scoped = new Map([["平方根", new Set(["abstract","complex","number"])]]);
const escape = term => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const math = /\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g;

function passages(version, toTeX) {
  const {sourceData, study} = version;
  return [
    ["表述", version.statement, "definition"], ["原表述", version.originalStatement, "definition"],
    ...(study?.proof || []).map(step => ["推理", toTeX(step.at(-1)), "reason"]),
    ["示例", sourceData.example, "reason"], ["练习解答", sourceData.answer, "transfer"]
  ];
}

function compile(model, toTeX) {
  const names = new Map(), explicit = new Set();
  const normalize = text => text.normalize("NFKC");
  const register = (name, id, book = "") => {
    const term = normalize(name).trim();
    if (!/^[\p{L}\d· –-]+$/u.test(term) || skip.has(term) ||
        Array.from(term).length < (explicit.has(term) ? 2 : 3) || term.length > 34) return;
    if (!names.has(term)) names.set(term, new Map());
    const choices = names.get(term);
    if (!choices.has(id)) choices.set(id, new Set());
    choices.get(id).add(book);
  };
  for (const version of model.versions.values()) {
    const id = model.canonical(version.route);
    if (model.nodes.has(id)) register(version.title, id, version.route.split("/")[0]);
  }
  for (const [term, route] of shorthand) {
    const id = model.canonical(route);
    if (!model.nodes.has(id)) throw new Error("Unknown citation term: " + term + " (" + route + ")");
    explicit.add(term);
    register(term, id, route.split("/")[0]);
  }
  const knownTerms = [...names.keys()].sort((a,b) => b.length - a.length || (a < b ? -1 : 1));
  const matcher = new RegExp(knownTerms.map(escape).join("|"), "gu");
  const getId = (term, book) => {
    const choices = names.get(term);
    if (choices.size === 1) return choices.keys().next().value;
    const local = [...choices].filter(([, sources]) => sources.has(book));
    if (local.length === 1) return local[0][0];
  };
  const directs = new Map(), pairs = new Map();
  const semantic = new Set([...model.edgeMap.values()].filter(edge => edge.family !== "taxonomy")
    .map(edge => [edge.source, edge.target].sort().join("\0")));
  const attach = (map, a, b, reading, witness) => {
    const sorted = [a,b].sort().join("\0");
    if (semantic.has(sorted)) return;
    const key = a + "\0" + b;
    if (!map.has(key)) map.set(key, {a,b,readings:new Set(),witnesses:[]});
    const record = map.get(key);
    if (record.readings.has(reading)) return;
    record.readings.add(reading);
    if (record.witnesses.length < 2) record.witnesses.push(witness);
  };
  for (const reading of model.versions.values()) {
    const current = model.canonical(reading.route), book = reading.route.split("/")[0];
    const visited = new Set();
    for (const [label, passage, anchor] of passages(reading,toTeX)) {
      if (!passage || visited.has(passage)) continue;
      visited.add(passage);
      // Keep each formula intact when cutting a source into short passages.
      const sections = passage.match(/(?:\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|[^。！？\\]|\\)+[。！？]?/g) || [];
      for (const excerpt of sections) {
        if (excerpt.length > 235) continue;
        const plain = normalize(excerpt.replace(math, value => " ".repeat(value.length)));
        const mentions = new Map();
        for (const {0:term, index} of plain.matchAll(matcher)) {
          if (scoped.get(term)?.has(book)) continue;
          if (/^[a-z\d]/i.test(term) && /[a-z\d]/i.test(plain[index-1] || "")) continue;
          if (/[a-z\d]$/i.test(term) && /[a-z\d]/i.test(plain[index+term.length] || "")) continue;
          const id = getId(term, book);
          if (id && id !== current && !mentions.has(id)) mentions.set(id, {term,index});
        }
        const found = [...mentions];
        const scope = [reading.route, label, anchor, excerpt.trim()];
        for (const [id, {term}] of found) {
          attach(directs,id,current,current,[...scope,[term]]);
        }
        // One source-backed pair per two distinct concepts in the same sentence.
        for (let i = 0; i < found.length; i++) for (let j = i+1; j < found.length; j++) {
          const [a,left] = found[i], [b,right] = found[j];
          if (right.index - left.index > 84) break;
          const [first,second] = [a,b].sort();
          attach(pairs,first,second,current,[...scope,[left.term,right.term]]);
        }
      }
    }
  }
  const directPairs = new Set([...directs.values()].map(({a,b}) => [a,b].sort().join("\0")));
  const collect = (map, kind, avoid = new Set()) => [...map.entries()]
    .filter(([key]) => !avoid.has(key))
    .map(([, {a,b,readings,witnesses}]) => [a,b,kind,readings.size,witnesses]);
  return [...collect(directs,"cited_in"), ...collect(pairs,"co_cited_with",directPairs)]
    .sort((a,b) => (a[0]+"\0"+a[1]).localeCompare(b[0]+"\0"+b[1],"en"));
}

module.exports = {compile};

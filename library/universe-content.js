(() => {
  "use strict";

  // Only reviewed matches share an ID. Each original route still resolves to its own text.
  const editions = [
    ["h1/zero-existence", "analysis1/analysis1-3-28"],
    ["h1/function-zero", "analysis1/analysis1-3-44"],
    ["hx2/derivative-at-point", "analysis1/analysis1-4-2"],
    ["numerical/fixed-point", "analysis1/analysis1-3-45"],
    ["hx2/derivative-function", "analysis1/analysis1-4-3"],
    ["hx2/product-derivative", "analysis1/analysis1-4-8"],
    ["hx2/quotient-derivative", "analysis1/analysis1-4-10"],
    ["analysis1/analysis1-5-4", "hx2/lagrange-mean-value"],
    ["analysis1/analysis1-1-26", "combinatorics/de-morgan", "h1/de-morgan-set-laws"],
    ["p5a/trapezoid-area", "p5a/two-copies-trapezoid-area"],
    ["graph/pert-longest-path-duration", "operations/critical-path-duration"],
    ["numerical/legendre-polynomials", "analysis1/analysis1-5-36"],
    ["numerical/absolute-error", "analysis1/analysis1-5-30"],
    ["h1/maximum-minimum", "analysis1/analysis1-5-25"],
    ["numerical/bisection", "analysis1/analysis1-5-21", "h1/bisection-method"],
    ["analysis2/t10-2-2", "complex/complex-m-test"],
    ["linear/lin-d-237-319", "abstract/abstract-prose-18"],
    ["linear/lin-d-284-266", "functional/eigenspace-fa"],
    ["linear/lin-cor-6-2-1", "functional/distinct-eigenvectors-fa"],
    ["linear/lin-d-386-330", "numerical/cholesky"],
    ["linear/lin-d-386-331", "numerical/lu-factorization"],
    ["linear/lin-t-9-2-1", "functional/gram-schmidt-fa"],
    ["linear/lin-d-9-2-2", "functional/perp-complement"],
    ["linear/lin-t-9-4-8", "numerical/qr-factorization"],
    ["linear/lin-d-458-337", "functional/linear-functional-fa"],
    ["abstract/abstract-def-1-9", "combinatorics/finite-group"],
    ["abstract/abstract-def-1-13", "combinatorics/subgroup"],
    ["complex/complex-roots-of-unity", "abstract/abstract-prose-3"],
    ["abstract/abstract-def-1-36", "number/congruence"],
    ["number/fermat-little", "abstract/abstract-prop-1-54"],
    ["number/euler-theorem", "abstract/abstract-thm-1-5"],
    ["number/wilson", "abstract/abstract-thm-1-6"],
    ["number/euler-totient", "abstract/abstract-prose-8"],
    ["abstract/abstract-def-4-8", "combinatorics/finite-field"],
    ["ode-text/eigenvalue-bvp", "functional/sl-intro"],
    ["optimization/convex-set", "functional/convex-set", "combinatorics/convex-set"],
    ["h2/complex-conjugate", "complex/complex-conjugate"],
    ["dynamics/asymptotic-stability", "ode/asymptotic-stability"],
    ["hx2/mathematical-induction", "number/induction"],
    ["combinatorics/pigeonhole-principle", "number/pigeonhole", "p6b/pigeonhole-principle"],
    ["hx3/addition-counting-principle", "combinatorics/sum-principle"],
    ["hx3/multiplication-counting-principle", "combinatorics/product-principle"],
    ["hx3/binomial-theorem", "combinatorics/binomial-theorem"],
    ["graph/ramsey-number", "combinatorics/ramsey-number"],
    ["operations/branch-and-bound", "combinatorics/branch-bound"],
    ["graph/tree", "operations/network-tree"],
    ["hx3/conditional-probability", "probability/conditional-probability"],
    ["hx3/total-probability", "probability/total-probability"],
    ["hx3/bayes-formula", "probability/bayes"],
    ["hx3/binomial-distribution", "probability/binomial-distribution"],
    ["hx3/chi-square-independence", "statistics/contingency-independence"],
    ["p1b/square", "j8b/square"],
    ["p1b/triangle", "j8a/triangle"],
    ["p3a/line-segment", "j7a/lines-rays-segments"],
    ["p3a/ray", "j7a/ray"],
    ["p3a/straight-line", "j7a/straight-line"],
    ["p3b/translation", "j7b/translation"],
    ["p4a/parallel", "j7b/parallel-lines"],
    ["p6a/reciprocal", "j7a/reciprocal-number"]
  ];
  const byRoute = new Map(), byIdentity = new Map();
  for (const group of editions) {
    byIdentity.set(group[0], group);
    for (const route of group) {
      if (byRoute.has(route)) throw new Error("重复的星图别名 " + route);
      byRoute.set(route, group[0]);
    }
  }
  const researchAliases=new Map([
    ["rt:调和函数","complex/harmonic-complex"],
    ["rt:次调和函数","complex/subharmonic-function"],
    ["rt:单叶函数","complex/univalent"],
    ["rt:fourier变换","analysis2/u16-4-transform"],
    ["rt:banach空间","functional/banach-space"],
    ["rt:hilbert空间","functional/hilbert"],
    ["rt:群作用","abstract/abstract-def-1-31"],
    ["rt:条件概率","hx3/conditional-probability"],
    ["rt:充分统计量","statistics/sufficiency"],
    ["rt:凸集","optimization/convex-set"],
    ["rt:凸函数","optimization/convex-function"],
    ["rt:整数规划","operations/integer-program"]
  ]);
  const canonical = id => byRoute.get(id) || researchAliases.get(id) || id;
  const routesFor = id => byIdentity.get(canonical(id)) || [id];
  const formulaPattern = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
  const formulas = texts => [...new Set(texts.flatMap(text => [...(text || "").matchAll(formulaPattern)].map(match => match[1] ?? match[2])))];
  function excerpt(text = "", length = 82) {
    const tokens=text.match(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|[^\\]+|\\/g)||[];
    let result="",remaining=length;
    for(const token of tokens) {
      const math=token.startsWith("\\(")||token.startsWith("\\[");
      const letters=Array.from(token);
      if(letters.length>remaining) {
        if(math&&!result.trim())return "查看完整数学表述";
        return (result+(math?"":letters.slice(0,remaining).join(""))).trimEnd()+"…";
      }
      result+=math?"\\("+token.slice(2,-2)+"\\)":token;
      remaining-=letters.length;
    }
    return result;
  }
  function nodeType(entry, application) {
    if (entry.kind === "札记") return "note";
    if (application || /应用|案例/.test(entry.kind)) return "application";
    if (/模型/.test(entry.title)) return "model";
    if (/定义/.test(entry.kind)) return "concept";
    if (/公式|法则/.test(entry.title)) return "formula";
    if (/性质/.test(entry.kind) || /性质$/.test(entry.title)) return "property";
    if (/定理|引理|推论|命题/.test(entry.kind)) return "theorem";
    return /方法/.test(entry.kind) ? "method" : "concept";
  }

  function lessonVersion(source, entry, chapter) {
    const route = source + "/" + entry.id;
    const study = window.AtlasStudyData.byRoute[route];
    const TeX = window.AtlasStudyData.TeX;
    const explanation = [];
    if (entry.pitfall) explanation.push({label:"原课辨析", text:entry.pitfall});
    if (study) for (const [label, value] of [["直观解释", study.intuition], ["探索提示", study.explore]]) {
      if (value) explanation.push({label,text:TeX(value)});
    }
    const terms = study?.terms?.map(row => row.map(TeX)) || [];
    const statement = study?.formal ? TeX(study.formal) : entry.statement;
    const condition = statement?.match(/^(?:设|若|如果|当|给定|固定)[\s\S]+?(?=，(?:则|那么|就称|便称|称|定义|记))/)?.[0];
    return {route,title:entry.title,kind:entry.kind,stage:AtlasBooks.levelOf(AtlasBooks.courseOf(source)),
      href:AtlasBooks.topic(source,entry),chapter,statement,originalStatement:entry.statement,
      definition:/定义/.test(entry.kind) ? statement : undefined,
      latex:formulas([statement,entry.statement]),notation:terms,conditions:condition?[condition]:[],explanation,
      examples:entry.example?[entry.example]:[],counterexamples:study?.counter?[TeX(study.counter)]:[],
      question:entry.question,practice:[entry.exercise,entry.answer],study,sourceData:entry,model:entry.model};
  }

  function lessonUnits(version) {
    const output=[];
    for (const [type, texts] of [["example",version.examples],["counterexample",version.counterexamples]]) {
      for (const [index, text] of texts.entries()) {
        const label=type==="example"?"示例":"反例";
        output.push({id:type+":"+version.route+(index?":"+index:""),name:version.title+" · "+label,
          nodeType:type,parent:canonical(version.route),text,href:version.href+"#"+(type==="example"?"reason":"boundary")});
      }
    }
    if (version.route==="analysis1/analysis1-3-8") {
      const [left,right]=version.originalStatement.split("。");
      for (const [key,name,text] of [["left","左极限",left+"。"],["right","右极限",left+"。"+right+"。"]]) {
        output.push({id:"concept:"+version.route+":"+key,name,nodeType:"concept",parent:version.route,
          text,definition:text,href:version.href+"#definition"});
      }
    }
    return output;
  }
  const sourceRoute = id => id.replace(/^(?:example|counterexample|concept):/, "").split(":")[0];
  const labelAliases = new Map([
    ["analysis1/analysis1-3-1",["函数极限","ε-δ 定义","epsilon-delta"]],
    ["analysis1/analysis1-3-8",["单侧极限"]],
    ["analysis1/analysis1-2-30",["致密性定理","Bolzano–Weierstrass"]],
    ["analysis1/analysis1-2-4",["确界原理"]],
    ["analysis2/u16-1-series",["傅里叶级数","Fourier 级数"]]
  ]);
  window.AtlasUniverseContent = {canonical,routesFor,sourceRoute,editions,researchAliases,formulas,excerpt,nodeType,lessonVersion,lessonUnits,labelAliases};
})();

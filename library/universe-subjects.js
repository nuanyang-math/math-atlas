(() => {
  "use strict";

  const arithmetic="b:algebra:arithmetic", fractions="b:algebra:fractions", ratio="b:algebra:ratio";
  const expressions="b:algebra:expressions", equations="b:algebra:equations";
  const number="r:R03", divisibility="ch:number:1", congruences="number/congruence";
  const group="rt:群论", ring="rt:环论与模论", abstract="course:abstract", linear="course:linear";
  const matrix="linear/lin-d-2-1-1";
  const functionBasics="ch:h1:3", sequence="hx2/sequence", real="b:analysis:real", limits="b:analysis:limits";
  const continuity="b:analysis:continuity", differential="b:analysis:differentiation";
  const integral="b:analysis:integration", series="b:analysis:series", multivariable="b:analysis:multivariable";
  const complex="course:complex", functional="rt:泛函分析", metric="functional/metric";
  const realAnalysis="course:real-analysis";
  const pde="course:pde";
  const plane="b:geometry:plane", solid="b:geometry:solid", analytic="b:geometry:analytic";
  const measure="b:geometry:measurement", topology="r:R09", generalTopology="rt:一般拓扑";
  const topologyCourse="course:topology";
  const diffGeom="course:diff-geom";
  const triangle="p1b/triangle", circle="j9a/circle";
  const probability="course:probability", conditional="hx3/conditional-probability";
  const stochastic="course:stochastic";
  const randomVariable="probability/random-variable", descriptive="ch:statistics:1", statistics="course:statistics";
  const combinatorics="course:combinatorics", graph="course:graph", logic="course:logic", sets="rt:集合论";
  const ode="course:ode", dynamics="course:dynamics", numerical="course:numerical";
  const optimization="course:optimization", operations="course:operations", convex="b:applied:convex-analysis";
  const undergraduate=["university"], school=["primary","junior","senior"];
  const allStudyStages=[...school,...undergraduate];

  // Real mathematical branches that have no existing node with the same scope.
  const newTopics=[
    [arithmetic,"数与运算","d:algebra",allStudyStages],
    [fractions,"分数与小数",arithmetic,["primary","junior"]],
    [ratio,"比与比例",arithmetic,school],
    [expressions,"代数式与多项式","d:algebra",allStudyStages],
    [equations,"方程与不等式","d:algebra",allStudyStages],
    [plane,"平面几何","d:geometry",school],
    [solid,"立体几何","d:geometry",school],
    [analytic,"解析几何","d:geometry",["junior","senior","university"]],
    [measure,"度量与单位","d:geometry",["primary","junior"]],
    [convex,"凸分析",optimization,undergraduate],
    ["b:geometry:topological-open","拓扑空间中的开集",generalTopology,undergraduate,
      "若 \\(\\tau\\) 是集合 \\(X\\) 上的拓扑，称 \\(\\tau\\) 的成员为拓扑空间 \\((X,\\tau)\\) 中的开集。"]
  ];

  // These existing IDs serve both the academic and research directories.
  const sharedResearch=[
    [sets,"集合论","Set Theory","d:logic",["senior","university"],
      "从集合、元素、包含关系与集合运算出发，可以继续研究集合的大小和集合论公理。"],
    [number,"数论","Number Theory","d:algebra",allStudyStages,
      "研究整数的整除、同余、素数分布以及丢番图方程。"],
    [topology,"拓扑学","Topology","d:geometry",undergraduate,
      "通过开集与连续映射研究空间，进而讨论连通性、紧致性和拓扑不变量。"],
    [generalTopology,"一般拓扑","General Topology",topology,undergraduate,
      "研究拓扑空间的开集、邻域、连续映射、连通性与紧致性。"],
    [group,"群论","Group Theory",abstract,undergraduate,
      "研究群的运算、子群、同态、群作用与分类。"],
    [ring,"环论与模论","Ring Theory and Module Theory",abstract,undergraduate,
      "研究带加法和乘法的环，以及环上模的结构。"],
    [functional,"泛函分析","Functional Analysis","d:analysis",undergraduate,
      "以距离、范数和内积描述函数空间，并研究线性泛函与算子。"],
    ["rt:调和分析","调和分析","Harmonic Analysis","d:analysis",undergraduate,
      "通过傅里叶级数、傅里叶变换等工具研究函数的频率结构。"]
  ];

  // Keep source chapters as they are. These labels appear only in the academic route.
  const topicLabels={
    [divisibility]:"整除理论", [functionBasics]:"函数的概念与性质", [descriptive]:"描述性统计",
    "ch:linear:1":"行列式", "ch:linear:6":"特征值理论",
    "ch:abstract:4":"域论", [metric]:"度量空间", "ch:number:2":"不定方程", "ch:number:5":"指数与原根",
    "ch:number:7":"连分数", "ch:number:8":"素数分布", "ch:number:9":"数论函数",
    "ch:functional:6":"连续线性泛函与对偶空间", "ch:functional:7":"算子谱理论",
    "ch:logic:2":"命题逻辑", "ch:logic:3":"谓词逻辑", "ch:logic:4":"形式算术与递归函数",
    "ch:logic:5":"不完备性", "ch:operations:2":"线性规划",
    "ch:numerical:2":"数值插值"
  };

  // Parents of reusable theory anchors, including course headings and actual definitions.
  const anchors=[
    ["d:analysis",[complex,realAnalysis,pde,functionBasics,sequence,real,limits,continuity,differential,integral,series,multivariable]],
    ["d:algebra",[abstract,linear]],
    ["d:stochastic",[probability,stochastic,statistics,descriptive]],
    ["d:discrete",[combinatorics,graph]],
    ["d:logic",[logic]],
    ["d:geometry",[diffGeom]],
    ["d:computing",[numerical]],
    ["d:applied",[ode,dynamics,optimization,operations]],
    [number,["course:number",divisibility,congruences,"ch:number:2","ch:number:5","ch:number:7","ch:number:8","ch:number:9"]],
    [topology,[topologyCourse]],
    [generalTopology,[metric]],
    [functional,["functional/normed-space","functional/inner-product","functional/linear-operator","ch:functional:6","ch:functional:7"]],
    [linear,["ch:linear:1",matrix,"linear/lin-d-3-3-1","linear/lin-d-4-1-1","ch:linear:6","linear/lin-d-8-1-1"]],
    [expressions,["linear/lin-d-5-1-1"]],
    [equations,["j7a/linear-equation","j9a/quadratic-equation"]],
    [plane,[triangle,circle,"j9b/similar-figures","p1a/relative-position"]],
    [solid,["hx1/space-vector"]],
    [analytic,["h2/plane-vector"]],
    [abstract,["ch:abstract:3","ch:abstract:4"]],
    [probability,[conditional,randomVariable]],
    [logic,["ch:logic:2","ch:logic:3","ch:logic:4","ch:logic:5"]],
    [operations,["ch:operations:2","operations/integer-program"]],
    [numerical,["ch:numerical:2"]]
  ];

  // The same ordering as the source books. Each entry records the topic actually taught.
  // A null is intentional for a mixed chapter whose lessons are placed individually below.
  const chapters={
    p1a:[null,arithmetic,arithmetic,solid,arithmetic,arithmetic,arithmetic],
    p1b:[plane,arithmetic,arithmetic,arithmetic,arithmetic,arithmetic,arithmetic,arithmetic],
    p2a:[descriptive,arithmetic,arithmetic,"p1a/relative-position",measure,measure,arithmetic,arithmetic],
    p2b:[measure,divisibility,arithmetic,arithmetic,arithmetic,arithmetic,divisibility],
    p3a:[solid,arithmetic,measure,measure,arithmetic,combinatorics,plane,fractions,measure],
    p3b:[plane,arithmetic,plane,measure,descriptive,measure,fractions,measure],
    p4a:[arithmetic,arithmetic,plane,arithmetic,arithmetic,plane,descriptive,analytic,descriptive],
    p4b:[arithmetic,solid,arithmetic,fractions,triangle,fractions,plane,descriptive,equations,equations,fractions],
    p5a:[solid,fractions,fractions,plane,expressions,measure,plane,probability,measure],
    p5b:[solid,divisibility,solid,solid,fractions,plane,combinatorics,fractions,descriptive,combinatorics,fractions],
    p6a:[analytic,fractions,fractions,arithmetic,circle,null,ratio,null,ratio],
    p6b:[arithmetic,ratio,ratio,solid,ratio,ratio,combinatorics,null],
    px:[arithmetic,equations,combinatorics,divisibility,logic],
    j7a:[arithmetic,arithmetic,expressions,expressions,"j7a/linear-equation",plane],
    j7b:[plane,real,analytic,equations,equations,descriptive],
    j8a:[triangle,triangle,plane,expressions,expressions,expressions],
    j8b:[real,triangle,plane,functionBasics,functionBasics,descriptive],
    j9a:["j9a/quadratic-equation",functionBasics,plane,circle,circle,probability],
    j9b:[functionBasics,"j9b/similar-figures",functionBasics,solid],
    jx:[plane,plane,functionBasics,expressions],
    h1:[null,equations,functionBasics,functionBasics,functionBasics],
    h2:["h2/plane-vector",complex,solid,descriptive,probability],
    hx1:["hx1/space-vector",analytic,analytic],
    hx2:[sequence,differential],
    hx3:[combinatorics,randomVariable,statistics],
    hx4:[differential,analytic,sequence,solid,differential],
    analysis1:[null,null,null,differential,differential,integral,integral,integral],
    analysis2:[series,series,null,multivariable,integral,integral,integral,"rt:调和分析"],
    "real-analysis":[realAnalysis,realAnalysis,realAnalysis,realAnalysis,realAnalysis,realAnalysis],
    topology:[generalTopology,generalTopology,generalTopology,generalTopology,topologyCourse,topologyCourse],
    "diff-geom":[diffGeom,diffGeom,diffGeom,diffGeom,diffGeom],
    pde:[pde,pde,pde,pde,pde],
    stochastic:[stochastic,stochastic,stochastic,stochastic,stochastic],
    linear:["ch:linear:1",matrix,"linear/lin-d-3-3-1","linear/lin-d-4-1-1","linear/lin-d-5-1-1",
      "ch:linear:6","ch:linear:6","linear/lin-d-8-1-1",linear,linear],
    abstract:[group,ring,"ch:abstract:3","ch:abstract:4",group,ring],
    functional:[functional,metric,"functional/normed-space","functional/inner-product","functional/linear-operator",
      "ch:functional:6","ch:functional:7"],
    complex:[complex,complex,complex,complex,complex,complex,complex,complex,complex],
    ode:[ode,ode,ode,ode,ode,dynamics],
    "ode-text":[ode,ode,ode],
    number:[divisibility,"ch:number:2",congruences,congruences,"ch:number:5","ch:number:2",
      "ch:number:7","ch:number:8","ch:number:9",arithmetic,ring],
    combinatorics:[combinatorics,combinatorics,combinatorics,combinatorics,combinatorics,"ch:operations:2",
      combinatorics,combinatorics],
    graph:[graph,graph,graph,graph,graph,graph,graph,graph,graph,graph,graph],
    probability:[probability,randomVariable,randomVariable,conditional,randomVariable,randomVariable,randomVariable,
      probability,probability,randomVariable,probability],
    statistics:[descriptive,statistics,statistics,statistics,statistics,statistics,statistics,statistics,statistics],
    logic:[null,"ch:logic:2","ch:logic:3","ch:logic:4","ch:logic:5"],
    dynamics:[dynamics,dynamics,dynamics,dynamics],
    numerical:[numerical,"ch:numerical:2",numerical,numerical,numerical,numerical,numerical,numerical,numerical],
    optimization:[optimization,null,optimization,optimization,optimization],
    operations:[operations,"ch:operations:2","ch:operations:2","ch:operations:2","ch:operations:2",
      "operations/integer-program",operations,operations,operations,operations,operations,operations,operations]
  };

  // Exceptions and narrower foundations. The references are source routes, canonicalized by the model.
  const lessonGroups=[
    [sets,[
      "h1/set-element","h1/subset","h1/empty-set","h1/set-equality","h1/set-representation",
      "h1/parameter-set-empty-trap","h1/set-intersection","h1/set-union","h1/set-complement","h1/de-morgan-set-laws",
      "analysis1/analysis1-1-1","analysis1/analysis1-1-2","analysis1/analysis1-1-4","analysis1/analysis1-1-5",
      "analysis1/analysis1-1-25","analysis1/analysis1-1-26","analysis1/analysis1-1-6","analysis1/analysis1-1-7",
      "analysis1/analysis1-1-8","analysis1/analysis1-1-9","analysis1/analysis1-2-27",
      "logic/countable-set","logic/countable-set-including-finite","logic/infinite-subset-countable",
      "logic/countable-product","logic/countable-union","logic/cantor-powerset-argument","logic/equivalence-relation"
    ]],
    ["h1/subset",["h1/proper-subset"]],
    [logic,["h1/sufficient-condition","h1/necessary-condition","h1/necessary-sufficient",
      "h1/condition-as-set-inclusion","hx4/strong-mathematical-induction","analysis1/analysis1-1-28"]],
    ["ch:logic:3",["h1/universal-quantifier","h1/existential-quantifier","h1/quantifier-negation"]],
    ["ch:logic:4",["logic/peano-axioms","logic/strong-induction"]],
    [functionBasics,[
      "analysis1/analysis1-1-10","analysis1/analysis1-1-11","analysis1/analysis1-1-12","analysis1/analysis1-1-13",
      "analysis1/analysis1-1-14","analysis1/analysis1-1-15","analysis1/analysis1-1-16","analysis1/analysis1-1-17",
      "analysis1/analysis1-1-18","analysis1/analysis1-1-19","analysis1/analysis1-1-20","analysis1/analysis1-1-21",
      "analysis1/analysis1-1-27","analysis1/analysis1-1-29","analysis1/analysis1-1-30","analysis1/analysis1-1-31",
      "analysis1/analysis1-1-32","analysis1/analysis1-1-33","analysis1/analysis1-1-34","logic/function-image-preimage",
      "linear/lin-d-199-307","linear/lin-d-199-308","linear/lin-d-199-309","linear/lin-d-199-310","linear/lin-d-200-311",
      "linear/lin-p-4-1-1"
    ]],
    [arithmetic,[
      "p1a/count-objects","p1a/pair-and-compare","p1a/count-order-invariance","p6b/convert-number-forms","analysis1/analysis1-1-23",
      "analysis1/analysis1-1-24","analysis1/analysis1-2-44"
    ]],
    [real,[
      "analysis1/analysis1-1-3","analysis1/analysis1-1-22","analysis1/analysis1-2-1","analysis1/analysis1-2-2",
      "analysis1/analysis1-2-3","analysis1/analysis1-2-4","analysis1/analysis1-2-5","analysis1/analysis1-2-6",
      "analysis1/analysis1-2-7","analysis1/analysis1-2-8","analysis1/analysis1-2-9","analysis1/analysis1-2-10",
      "analysis1/analysis1-2-35","analysis1/analysis1-2-36","analysis1/analysis1-2-39","analysis1/analysis1-2-40",
      "analysis1/analysis1-2-48","analysis1/analysis1-2-49","analysis1/analysis1-2-51","analysis1/analysis1-2-52",
      "analysis1/analysis1-2-53","analysis1/analysis1-2-54"
    ]],
    [sequence,["analysis1/analysis1-2-11","analysis1/analysis1-2-22","analysis1/analysis1-2-41"]],
    [limits,[
      "analysis1/analysis1-2-12","analysis1/analysis1-2-13","analysis1/analysis1-2-14","analysis1/analysis1-2-15",
      "analysis1/analysis1-2-16","analysis1/analysis1-2-17","analysis1/analysis1-2-18","analysis1/analysis1-2-19",
      "analysis1/analysis1-2-20","analysis1/analysis1-2-21","analysis1/analysis1-2-23","analysis1/analysis1-2-24",
      "analysis1/analysis1-2-25","analysis1/analysis1-2-26","analysis1/analysis1-2-28","analysis1/analysis1-2-29",
      "analysis1/analysis1-2-30","analysis1/analysis1-2-31","analysis1/analysis1-2-32","analysis1/analysis1-2-33",
      "analysis1/analysis1-2-34","analysis1/analysis1-2-37","analysis1/analysis1-2-38","analysis1/analysis1-2-42",
      "analysis1/analysis1-2-43","analysis1/analysis1-2-45","analysis1/analysis1-2-46","analysis1/analysis1-2-47",
      "analysis1/analysis1-2-50",
      "analysis1/analysis1-3-1","analysis1/analysis1-3-2","analysis1/analysis1-3-3","analysis1/analysis1-3-4",
      "analysis1/analysis1-3-5","analysis1/analysis1-3-6","analysis1/analysis1-3-7","analysis1/analysis1-3-8",
      "analysis1/analysis1-3-9","analysis1/analysis1-3-10","analysis1/analysis1-3-20","analysis1/analysis1-3-21",
      "analysis1/analysis1-3-22","analysis1/analysis1-3-23","analysis1/analysis1-3-24","analysis1/analysis1-3-25",
      "analysis1/analysis1-3-37","analysis1/analysis1-3-38","analysis1/analysis1-3-39","analysis1/analysis1-3-41",
      "analysis1/analysis1-3-42","concept:analysis1/analysis1-3-8:left","concept:analysis1/analysis1-3-8:right"
    ]],
    [continuity,[
      "analysis1/analysis1-3-11","analysis1/analysis1-3-12","analysis1/analysis1-3-13","analysis1/analysis1-3-14",
      "analysis1/analysis1-3-15","analysis1/analysis1-3-16","analysis1/analysis1-3-17","analysis1/analysis1-3-18",
      "analysis1/analysis1-3-19","analysis1/analysis1-3-26","analysis1/analysis1-3-27","analysis1/analysis1-3-28",
      "analysis1/analysis1-3-29","analysis1/analysis1-3-30","analysis1/analysis1-3-31","analysis1/analysis1-3-32",
      "analysis1/analysis1-3-33","analysis1/analysis1-3-34","analysis1/analysis1-3-35","analysis1/analysis1-3-36",
      "analysis1/analysis1-3-40","analysis1/analysis1-3-43","analysis1/analysis1-3-44","analysis1/analysis1-3-45"
    ]],
    [metric,[
      "analysis2/u11-1-euclidean","analysis2/u11-1-inner-product","analysis2/d11-1-1","analysis2/u11-1-norm",
      "analysis2/t11-1-1","analysis2/d11-1-2","analysis2/d11-1-3","analysis2/t11-1-2","analysis2/d11-1-4",
      "analysis2/u11-1-interior","analysis2/u11-1-interior-set","analysis2/u11-1-exterior-point",
      "analysis2/u11-1-boundary-point","analysis2/u11-1-boundary","analysis2/u11-1-isolated","analysis2/u11-1-cluster",
      "analysis2/t11-1-3","analysis2/d11-1-5","analysis2/u11-1-closure","analysis2/u11-1-rectangle",
      "analysis2/u11-1-open-ball","analysis2/u11-1-closed-rectangle","analysis2/u11-1-closed-ball",
      "analysis2/t11-1-4","analysis2/t11-1-5","analysis2/t11-1-6","analysis2/t11-1-6p","analysis2/u11-1-diameter",
      "analysis2/t11-1-7","analysis2/c11-1-1","analysis2/d11-1-6","analysis2/t11-1-8","analysis2/d11-1-7",
      "analysis2/t11-1-9","analysis2/t11-1-10"
    ]],
    [multivariable,[
      "analysis2/d11-2-1","analysis2/d11-2-2","analysis2/d11-2-3","analysis2/t11-2-1","analysis2/d11-2-4",
      "analysis2/d11-2-5","analysis2/d11-2-2p","analysis2/d11-2-4p","analysis2/t11-2-2","analysis2/t11-2-3",
      "analysis2/d11-3-1","analysis2/t11-3-1","analysis2/t11-3-2","analysis2/t11-3-3","analysis2/d11-3-2",
      "analysis2/t11-3-4","analysis2/d11-3-3","analysis2/d11-3-4","analysis2/t11-3-5","analysis2/c11-3-1",
      "analysis2/t11-3-6"
    ]],
    [sets,["analysis2/l11-1-1"]],
    [analytic,["analysis1/analysis1-1-35"]],
    [triangle,["h2/cosine-rule","h2/sine-rule","h2/trig-area","h2/circumradius-area-identity","h2/cosine-angle-classification"]],
    ["ch:abstract:4",["abstract/abstract-def-3-1","linear/lin-d-3-1-1","linear/lin-t-3-1-1"]],
    [ring,["linear/lin-d-132-298"]],
    [measure,["p6a/water-use-estimate","p6b/choose-measurement-formula"]],
    [ratio,["p6a/compare-sport-rates","p6a/steady-flow-volume"]],
    [combinatorics,["p6a/schedule-pairs","p6a/round-robin-pair-count"]],
    [descriptive,["p6a/water-use-chart","p6b/pie-chart","p6b/select-a-statistical-graph",
      "p6b/percent-statistical-meaning","p6b/data-decision-sampling-bias"]],
    [equations,["p6b/equation","p6b/properties-of-equalities"]],
    [conditional,["hx3/multiplication-probability","hx3/total-probability","hx3/bayes-formula"]],
    [probability,["probability/event-independence","hx4/markov-chain-recurrence","hx4/random-walk-gambler",
      "hx4/expectation-decision-making","hx4/binomial-mode-analysis","hx4/expectation-indicator-sum"]],
    [series,["hx4/geometric-tail-bound"]],
    ["h2/plane-vector",["hx4/vector-equal-sum-line","hx4/vector-mercedes-centers"]],
    [analytic,["hx4/polar-coordinates-curves","hx4/parametric-equations-geometry"]],
    [complex,["hx4/complex-euler-rotation","hx4/roots-of-unity-bridge"]],
    [integral,["hx4/riemann-sum-definite-integral","hx4/fundamental-theorem-calculus-bridge"]],
    [sequence,["hx4/linear-recurrence-characteristic","hx4/fractional-recurrence-fixed-point"]],
    [linear,["optimization/norm","optimization/frobenius-inner-product","hx4/matrix-2x2-linear-transform",
      "hx4/determinant-2x2-area","hx4/cauchy-schwarz-inequality","hx4/titu-andreescu-inequality"]],
    [multivariable,[
      "optimization/gradient","optimization/hessian","optimization/taylor-optimization",
      "optimization/gateaux-derivative","optimization/automatic-differentiation"
    ]],
    [optimization,["optimization/lipschitz-gradient","optimization/descent-lemma"]],
    [convex,[
      "optimization/extended-real-function","optimization/proper-function","optimization/sublevel-set","optimization/epigraph",
      "optimization/closed-function","optimization/lower-semicontinuity","optimization/closed-lsc-equivalence","optimization/affine-set",
      "optimization/convex-set","optimization/affine-hull","optimization/convex-hull","optimization/halfspace",
      "optimization/semidefinite-cone","optimization/convex-cone","optimization/convex-intersection","optimization/affine-image-convex",
      "optimization/supporting-hyperplane","optimization/separating-hyperplane","optimization/strict-hyperplane-separation",
      "optimization/convex-function","optimization/existence-supporting-hyperplane","optimization/strong-convexity",
      "optimization/strong-convex-gap","optimization/convex-line-restriction","optimization/supporting-tangent",
      "optimization/monotone-gradient","optimization/convex-hessian","optimization/convex-preserving-pointwise-max",
      "optimization/convex-epigraph-equivalence","optimization/convexity-preserving-operations","optimization/convex-interior-continuity",
      "optimization/convex-conjugate","optimization/fenchel-young","optimization/biconjugate","optimization/fenchel-moreau-biconjugate",
      "optimization/subgradient","optimization/subgradient-existence","optimization/subdifferential-shape",
      "optimization/subgradient-monotonicity","optimization/closed-subgradient-graph","optimization/directional-derivative",
      "optimization/directional-subgradient-support","optimization/boundary-directional-support","optimization/subgradient-sum-rule",
      "optimization/active-max-subgradient","optimization/supremum-subgradients","optimization/partial-min-subgradient",
      "optimization/convex-subgradient-chain"
    ]]
  ];

  const crossMemberships=[
    [functional,metric],[functional,"functional/metric-open"],[ring,"number/prime-element"],
    [combinatorics,"abstract/abstract-def-1-31"],[numerical,"h1/bisection-method"],
    [series,"functional/hilbert-fourier-series"],[linear,"h2/plane-vector"],[linear,"hx1/space-vector"],
    [circle,"p6b/bicycle-gear-ratio"],[sequence,"hx4/geometric-tail-bound"],
    [ode,"functional/dirichlet-energy-identity"],[dynamics,"ode-text/undamped-energy-conservation"],
    [differential,"dynamics/scalar-equilibrium-derivative-test"],[graph,"operations/critical-path-duration"]
  ];
  const links=[
    ["h1/subset","h1/proper-subset","prerequisite_of","真子集的定义要求先满足子集关系，再要求两个集合不相等。",true],
    ["functional/metric-open","b:geometry:topological-open","generalizes",
      "在度量空间中，满足开球判据的集合组成度量诱导的拓扑。一般拓扑空间直接以拓扑给定开集。",true]
  ];

  // The overview draws only these large branches as a background skeleton.
  const overview=[
    sets,number,topology,group,functional,abstract,linear,limits,differential,integral,complex,probability,statistics,
    combinatorics,graph,logic,ode,dynamics,numerical,optimization,operations
  ];
  window.AtlasUniverseSubjects={newTopics,sharedResearch,topicLabels,anchors,chapters,lessonGroups,crossMemberships,links,overview};
})();

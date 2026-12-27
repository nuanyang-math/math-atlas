(() => {
  "use strict";
  const {el, topic, info} = AtlasBooks;
  const model = AtlasUniverseModel.create();
  const {treeEdge, relationRank} = AtlasUniverseLayout;
  const graph = AtlasUniverseLayout.create(model, window.AtlasSkyCatalog);
  const normalize = AtlasUniverseModel.normalize;
  const $ = id => document.getElementById("universe-" + id);
  const compact = matchMedia("(max-width: 960px)");
  const branchPageSize = 12;

  const STAGE_RANK = {primary: 0, junior: 1, senior: 2, university: 3, graduate_research: 4};
  const DOMAIN_RESEARCH = {
    algebra: ["r:R02", "从具体运算抽象为群、环、域与现代代数结构"],
    analysis: ["r:R05", "从函数与极限走向实分析、复分析与测度论"],
    geometry: ["r:R08", "从平面与空间图形走向曲率、流形与现代几何分析"],
    stochastic: ["r:R12", "从日常随机现象走向随机过程与概率极限理论"],
    discrete: ["r:R11", "从计数与图形关系走向组合结构与图论前沿"],
    logic: ["r:R01", "从日常推理规则走向形式系统与数理逻辑基础"],
    applied: ["r:R10", "从变化规律建模走向动力系统与微分方程"],
    computing: ["r:R14", "从近似计算走向数值分析与科学计算"],
    physics: ["r:R18", "用几何与分析语言刻画现代数学物理结构"],
    interdisciplinary: ["r:R19", "在人工智能、金融与生命科学中交叉应用"]
  };

  const CURATED_ARCS = [
    {
      title: "数字的扩张：从分数单位到现代数论",
      stops: [
        ["p5b/unit-whole-and-fraction-unit", "把一个整体平均切分，第一次精准表达「不到 1」的量。"],
        ["j7a/rational-numbers", "纳入正负数与整数之比，四则运算在有理数里实现封闭。"],
        ["j7b/square-root", "发现 √2 无法写成分数，有理数轴上仍存在无数缺口。"],
        ["h2/complex-number", "引入虚数单位 i，负数开平方与代数方程求根得以贯通。"],
        ["analysis1/analysis1-2-4", "大学用「确界存在定理」严格封住实数轴的每一个缝隙。"],
        ["r:R03", "走向前沿数论：素数分布、代数数域与现代算术几何。"]
      ]
    },
    {
      title: "从勾股定理到弯曲宇宙",
      stops: [
        ["j8b/pythagorean-theorem", "直角三角形三边面积的等式关系：a² + b² = c²。"],
        ["hx1/coordinate-distance", "把直角放进坐标系，勾股定理成为计算两点距离的尺度。"],
        ["hx1/space-vector", "升维到三维空间，用向量坐标与夹角统一刻画长度与垂直。"],
        ["linear/lin-d-3-3-1", "抽离具体几何箭头，进入任意维度的「线性空间」。"],
        ["functional/hilbert", "在无穷维函数空间中，勾股定理化身为希尔伯特空间的正交分解。"],
        ["r:R08", "进入现代几何分析与广义相对论，在弯曲流形上定义距离与曲率。"]
      ]
    },
    {
      title: "微积分的两把钥匙：变化率与累积",
      stops: [
        ["j8b/linear-function", "直线斜率第一次把「变化快慢」变成可计算的量。"],
        ["hx2/average-rate-of-change", "曲线坡度处处不同，先用两点连线的平均变化率逼近。"],
        ["hx2/derivative-at-point", "让间隔趋近于零，诞生刻画瞬时变化率的「导数」。"],
        ["analysis1/analysis1-3-1", "大学用严谨的 ε–δ 函数极限，为微积分打下严密地基。"],
        ["analysis1/analysis1-7-1", "与微分互逆的定积分：把无限细碎的变化累积为整体面积。"],
        ["r:R05", "走向实分析与复分析，探索更一般空间上的测度与积分。"]
      ]
    },
    {
      title: "从轴对称到群论",
      stops: [
        ["p3b/axis-symmetry", "小学折纸重合的直觉：图形里藏着不变的对称轴。"],
        ["j8a/reflection-symmetry", "初中将对折表述为严格的平面点到点反射变换。"],
        ["j9a/rotation", "将反射与旋转合在一起，研究保持距离不变的平面变换。"],
        ["abstract/abstract-def-1-9", "大学抽取所有可逆操作的共同规则，建立现代代数核心「群」。"],
        ["abstract/abstract-def-1-31", "群作用将抽象代数与几何对称重新合二为一。"],
        ["r:R02", "进入现代抽象代数与表示论，研究更高维度的结构对称。"]
      ]
    },
    {
      title: "实数完备性：从确界到赋范空间",
      stops: [
        ["analysis1/analysis1-2-4", "确界存在定理：非空有上界的实数集必有最小上界。"],
        ["analysis1/analysis1-2-26", "闭区间套定理：不断折半收缩的闭区间必夹住唯一实数。"],
        ["analysis1/analysis1-2-32", "柯西列：不知道极限值，也能靠尾部彼此贴近判断收敛。"],
        ["analysis1/analysis1-3-1", "函数极限：把离散序列的趋近推广到连续函数邻域。"],
        ["functional/normed-space", "赋范空间：为抽象向量与函数赋予长度，将收敛推广到无穷维。"],
        ["r:R06", "走向泛函分析与调和分析，支撑现代偏微分方程与量子力学。"]
      ]
    },
    {
      title: "面积与积分：从拉窗帘割补到定积分",
      stops: [
        ["p5a/parallel-area-shearing", "小学五年级：沿平行线拉动顶点，在变形中发现等底等高的面积不变量。"],
        ["p6a/pi-wheel-and-circle-slicing", "小学六年级：将圆切分为百余片扇形交错拼接，首次以直觉触碰微积分极限。"],
        ["j9b/inverse-proportion-k-area", "初中九年级：把面积守恒放进坐标系，双曲线上任意一点对应的矩形面积恒为 |k|。"],
        ["hx4/riemann-sum-definite-integral", "高中衔接：用无数窄矩形的黎曼和极限，把曲边梯形面积严格化。"],
        ["hx4/fundamental-theorem-calculus-bridge", "高中衔接：微积分基本定理揭示微分与积分互逆，用原函数差值替代无穷求和。"],
        ["analysis1/analysis1-7-1", "本科数分：以严格可积判据建立完整的黎曼定积分理论。"],
        ["r:R05", "走向现代实分析与勒贝格测度论，把面积推广到更一般空间。"]
      ]
    },
    {
      title: "分物与数论：从位值打包、同余到费马小定理",
      stops: [
        ["p4a/place-value-blocks", "小学四年级：满十打包与二进制切分，看清数位背后统一的进制法则。"],
        ["p5b/prime-and-composite", "小学五年级：认识质数与合数，找到构成一切整数的原子积木。"],
        ["px/fundamental-theorem-arithmetic-preview", "小学拓展：算术基本定理初体验，任意自然数的质因数分解唯一。"],
        ["px/congruence-remainder-same-difference", "小学拓展：从周期余数规律抽象出“同余”与“差能整除”。"],
        ["hx4/strong-mathematical-induction", "高中衔接：用强数学归纳法为整数唯一分解提供严密逻辑底座。"],
        ["number/congruence", "本科数论：建立模 n 剩余类环，把余数计算升维为代数结构。"],
        ["number/fermat-little", "本科数论：费马小定理与欧拉定理支撑现代公钥密码体系。"],
        ["r:R03", "进入现代数论：素数分布、代数数论与算术几何前沿。"]
      ]
    },
    {
      title: "距离与优化：从将军饮马、隐圆到凸优化",
      stops: [
        ["j7a/absolute-value-distance-min", "初中七年级：数轴上的绝对值距离和，在中位数处落入折线谷底。"],
        ["jx/general-horse-shortest-path", "初中模型：将军饮马用轴对称把折线拉直，直击几何最短路径本质。"],
        ["jx/fixed-chord-fixed-angle-circle", "初中模型：定弦定角锁定隐藏圆弧轨迹，用一箭穿心速算动点最值。"],
        ["hx1/conic-unified-eccentricity", "高中选必一：由点到焦点与准线距离之比 e 统一圆、椭圆、抛物线与双曲线。"],
        ["hx4/convex-jensen-inequality", "高中衔接：凸函数与琴生不等式用几何凸性统一均值放缩与极值估计。"],
        ["optimization/convex-function", "本科优化：凸分析保证局部最优即全局最优，是大规模算法的核心。"],
        ["r:R15", "进入数学规划与现代最优化，驱动机器学习与运筹调度。"]
      ]
    },
    {
      title: "变换与对称群：从展开图、手拉手旋转到群作用",
      stops: [
        ["p5b/cube-eleven-nets", "小学五年级：在正方体 11 种展开图与三维折叠中感知空间旋转对称。"],
        ["jx/hand-in-hand-rotation", "初中模型：手拉手共顶点旋转，直接将几何证明转化为保距刚体变换。"],
        ["hx4/complex-euler-rotation", "高中衔接：欧拉公式把平面旋转与缩放统一写为复数乘法。"],
        ["hx4/matrix-2x2-linear-transform", "高中衔接：二阶矩阵用两列基向量像完整编码平面线性变换与复合。"],
        ["abstract/abstract-def-1-9", "本科抽代：抽取可逆变换的结合律、单位元与逆元公理，定义现代“群”。"],
        ["abstract/abstract-def-1-31", "本科抽代：群作用让代数结构重新作用于几何对象，统一对称性分类。"],
        ["r:R02", "进入抽象代数与表示论，探索高维对称与物理守恒律。"]
      ]
    },
    {
      title: "函数变化与极值：从无穷割方、二次最值到泰勒逼近",
      stops: [
        ["px/odd-squares-and-infinite-halving", "小学拓展：递归二分单位正方形，用图形亲眼看见无穷级数逼近 1。"],
        ["j9a/quadratic-abc-and-roots", "初中九年级：在抛物线对称轴与闭区间端点的相对位置中掌握分类讨论。"],
        ["h1/unit-circle-sine-wave", "高中必修一：单位圆投影生成正余弦波形，理清相位平移与周期伸缩。"],
        ["hx2/stationary-point-non-extremum", "高中选必二：用 x³ 与 |x| 反例彻底分清驻点、不可导点与真正极值点。"],
        ["hx4/tangent-line-bounds", "高中压轴：借助凸凹性切线放缩，用一次多项式全局控制指数与对数。"],
        ["hx4/taylor-polynomial-bridge", "高中衔接：从一次切线升级为逐阶匹配高阶导数的泰勒多项式逼近。"],
        ["analysis1/analysis1-5-38", "本科数分：带精确余项估计的泰勒定理，成为函数局部展开的万能钥匙。"],
        ["r:R05", "进入实分析、复分析与渐近分析的广阔前沿。"]
      ]
    },
    {
      title: "直觉与随机世界：破除赌徒谬误到高尔顿板与中心极限",
      stops: [
        ["p5a/gambler-fallacy-independent-trials", "小学五年级：独立硬币没有记忆，用试验彻底破除“连出正面下次必反面”。"],
        ["j9a/frequency-estimates-probability", "初中九年级：数千次随机模拟中频率波动收窄，见证大数趋稳直觉。"],
        ["hx3/bayes-base-rate-intuition", "高中选必三：贝叶斯更新揭示为何罕见病高准确率检测阳性仍可能假阳性居多。"],
        ["hx3/binomial-to-normal-galton", "高中选必三：高尔顿板下落小球层层随机偏转，自然堆出正态钟形曲线。"],
        ["hx4/markov-chain-recurrence", "高中压轴：用全概率状态转移递推刻画随机系统并求长期稳态分布。"],
        ["probability/central-limit", "本科概率：中心极限定理严格解释自然界钟形分布普遍出现的深层原因。"],
        ["r:R12", "进入随机过程与现代概率论，连接统计物理、金融工程与随机算法。"]
      ]
    }
  ];

  const TOURS = [
    {
      id: "numbers",
      name: "① 数系扩张史",
      subtitle: "小学至大学 · 数字如何一步步扩张",
      stops: CURATED_ARCS[0].stops
    },
    {
      id: "pythagoras",
      name: "② 勾股到弯曲宇宙",
      subtitle: "初中至前沿 · 从直角三角尺到流形曲率",
      stops: CURATED_ARCS[1].stops
    },
    {
      id: "calculus",
      name: "③ 微积分两把钥匙",
      subtitle: "初中至大学 · 从直线斜率到导数与定积分",
      stops: CURATED_ARCS[2].stops
    },
    {
      id: "completeness",
      name: "④ 实数完备性",
      subtitle: "本科数分核心 · 为什么实数轴没有缝隙",
      stops: CURATED_ARCS[4].stops
    },
    {
      id: "continents",
      name: "⑤ 数学十大陆",
      subtitle: "全景巡礼 · 现代数学的核心星域",
      stops: [
        ["d:algebra", "数与代数：从四则运算到群、环、域与线性空间结构。"],
        ["d:geometry", "几何与拓扑：从平面图形出发，走向高维流形与拓扑不变量。"],
        ["d:analysis", "数学分析：围绕无限、极限、微积分与函数空间的精密体系。"],
        ["d:stochastic", "概率与统计：在不确定性中捕捉大数规律与统计推断。"],
        ["d:discrete", "离散与组合：计数原理、图论网络与算法结构的底座。"],
        ["d:logic", "数学逻辑与基础：命题、量词、集合论与形式推导。"],
        ["d:applied", "应用数学：用微分方程、动力系统与最优化刻画现实世界。"],
        ["d:computing", "计算数学：把抽象理论化为高精度、可执行的数值算法。"]
      ]
    },
    {
      id: "primary-to-uni",
      name: "⑥ 小学到大学：一块蛋糕切出的微积分与数论",
      subtitle: "小学直通大学 · 从打包积木、拉窗帘割补到积分与数论",
      stops: [
        ["p4a/place-value-blocks", "从小学满十打包的位值积木出发，看见十进制与二进制背后的统一结构。"],
        ["p5a/parallel-area-shearing", "沿平行线拉动三角形顶点，在动态变形中抓住“等底等高面积不变”。"],
        ["p6a/pi-wheel-and-circle-slicing", "把圆切成上百个扇形交错拼成长方形，这是小学阶段第一次触摸微积分极限。"],
        ["px/odd-squares-and-infinite-halving", "把一块单位正方形不断对半切分，亲眼看见无穷相加逼近整体 1。"],
        ["px/fundamental-theorem-arithmetic-preview", "再看整数世界：每个自然数都能唯一拆成质数积木，通往现代数论大门。"],
        ["analysis1/analysis1-7-1", "抵达本科数学分析：昔日切圆与割方的直觉，升华为严谨的定积分理论。"],
        ["r:R03", "远眺前沿数论与分析星域，每一粒小学概念种子都在高阶数学中长成大树。"]
      ]
    },
    {
      id: "junior-geometry",
      name: "⑦ 初中几何破圈：从将军饮马、隐圆到现代变换群",
      subtitle: "初中几何专线 · 破局 SSA、最值模型到线性变换与群作用",
      stops: [
        ["j8a/ssa-counterexample", "先破迷思：为什么 SSA 无法唯一确定三角形？圆规双交点一眼看清反例。"],
        ["jx/general-horse-shortest-path", "将军饮马：用一次轴对称反射把折线拉直，以几何变换秒杀最短路径。"],
        ["jx/hand-in-hand-rotation", "手拉手模型：共顶点旋转保持长度与夹角不变，让复杂全等瞬间清晰。"],
        ["jx/fixed-chord-fixed-angle-circle", "定弦定角隐圆：动点在约束下暗藏圆弧轨迹，一箭穿心直取最值。"],
        ["hx4/matrix-2x2-linear-transform", "跃升高中与大学衔接：所有平面旋转与反射，都能写进一个 2×2 矩阵。"],
        ["abstract/abstract-def-1-31", "抵达抽象代数：将保距变换的复合结构抽象为“群作用”，统领几何对称。"],
        ["r:R02", "远眺现代抽象代数与表示论星域，初中辅助线背后正是宏大的对称群理论。"]
      ]
    },
    {
      id: "senior-mastery",
      name: "⑧ 高中压轴通览：函数、圆锥曲线与导数的星图密码",
      subtitle: "高中压轴专线 · 三角波形、动态截面、离心率、导数与高尔顿板",
      stops: [
        ["h1/unit-circle-sine-wave", "必修一核心：单位圆旋转投影出正余弦波形，彻底理清伸缩与相位平移顺序。"],
        ["h2/polyhedron-cross-section", "必修二核心：在三维正方体上动态切出三角形、梯形、五边形与正六边形截面。"],
        ["hx1/conic-unified-eccentricity", "选必一核心：一根离心率滑块贯通圆、椭圆、抛物线与双曲线的统一定义。"],
        ["hx2/stationary-point-non-extremum", "选必二核心：辨析驻点未必是极值点的反例，再借切线放缩降维打击超越不等式。"],
        ["hx2/recurrence-cobweb-fixed-point", "选必二核心：用蛛网图与不动点一眼看穿递推数列的收敛、振荡与发散命运。"],
        ["hx3/binomial-to-normal-galton", "选必三核心：高尔顿板小球落下堆成正态钟形曲线，把概率直觉锚定到极限分布。"],
        ["hx4/taylor-polynomial-bridge", "压轴与大学衔接：泰勒多项式把所有导数切线放缩统一纳入高阶局部逼近体系。"]
      ]
    }
  ];

  const PATH_PRESETS = [
    ["勾股 → 希尔伯特空间", "j8b/pythagorean-theorem", "functional/hilbert"],
    ["拉窗帘面积 → 定积分", "p5a/parallel-area-shearing", "analysis1/analysis1-7-1"],
    ["将军饮马 → 凸函数", "jx/general-horse-shortest-path", "optimization/convex-function"],
    ["手拉手旋转 → 群作用", "jx/hand-in-hand-rotation", "abstract/abstract-def-1-31"],
    ["高尔顿板 → 中心极限", "hx3/binomial-to-normal-galton", "probability/central-limit"],
    ["空间向量 → 谱理论", "hx1/space-vector", "x:spectral-theory"]
  ];

  const button = (text, onclick, cls = "hud-mini-btn") => Object.assign(el("button", text, cls), {type: "button", onclick});
  const link = (text, href, cls = "") => Object.assign(el("a", text, cls), {href});
  const plainName = name => String(name || "").replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, "公式");

  const fields = {stage: $("stage"), domain: $("domain"), type: $("type"), attribute: $("attribute"), relation: $("relation")};
  let active = "math", anchor = "math", mode = "overview", page = 0, pathFocus = null, previewRoot = null, depth = 1;
  let navVersion = 0, inspectVersion = 0, roleVersion = 0;
  let resultRows = [], resultCount = 12, searchVersion = 0;
  let activeGrade = null;
  let activeEvolution = null;
  let activeTour = null;
  let toastTimer = 0;

  const expanded = new Set(), treeLimits = new Map(), treeBusy = new Set();
  const panelMembers = new Map(), panelLimits = new Map(), panelBusy = new Set();
  const focusPins = new Set();
  const url = new URL(location.href);

  // Populate filters & unified legend
  function options(select, values) { for (const [key, text] of values) select.add(new Option(text, key)); }
  options(fields.stage, Object.entries(model.stages));
  options(fields.domain, model.domains.map(([key, name]) => [key, name]));
  options(fields.type, Object.entries(model.types).filter(([key]) => !["universe", "domain", "stage", "chapter"].includes(key)));
  options(fields.attribute, ["纯数学", "应用数学", "计算数学", "跨学科研究"].map(x => [x, x]));
  options(fields.relation, Object.entries(model.relationTypes).map(([key, [label]]) => [key, label]));

  for (const [key, name] of Object.entries(model.stages)) {
    const item = el("li", name);
    item.dataset.stage = key;
    item.prepend(el("span", null, "universe-key-shape"));
    $("stage-key").append(item);
  }

  // Populate 学段/年级 selector
  function buildGradeSelector() {
    const select = $("grade");
    const groups = [
      ["primary", "小学（1–6 年级与思维拓展）"],
      ["junior", "初中（7–9 年级与中考模型）"],
      ["senior", "高中（必修、选必与压轴衔接）"],
      ["university", "大学核心课程"]
    ];
    for (const [lvl, groupLabel] of groups) {
      const optgroup = document.createElement("optgroup");
      optgroup.label = groupLabel;
      if (lvl === "university") {
        const uniBooks = [
          ["analysis1", "数学分析（上）"], ["analysis2", "数学分析（下）"],
          ["linear", "高等代数学"], ["abstract", "抽象代数"],
          ["functional", "泛函分析"], ["complex", "复变函数"],
          ["ode", "常微分方程"], ["probability", "概率论"],
          ["number", "初等数论"], ["graph", "图论"], ["logic", "数理逻辑"]
        ];
        for (const [id, label] of uniBooks) {
          if (info[id]) optgroup.append(new Option(label, id));
        }
      } else {
        for (const [bookId, meta] of Object.entries(info)) {
          if (meta.level === lvl) {
            const prefix = lvl === "primary" ? "小学 · " : lvl === "junior" ? "初中 · " : "高中 · ";
            const cleanName = meta.name.replace(/^(小学|初中|高中)/, "");
            optgroup.append(new Option(prefix + cleanName, bookId));
          }
        }
      }
      if (optgroup.children.length) select.append(optgroup);
    }
  }
  buildGradeSelector();

  // Populate Collapsible Tour Menu
  const tourMenuEl = $("tour-menu");
  const tourMenuBtn = $("tour-menu-btn");
  const tourList = $("tours");
  TOURS.forEach((tour, idx) => {
    const item = el("button", null, "tour-menu-item");
    item.type = "button";
    item.setAttribute("role", "menuitem");
    item.dataset.tourIndex = String(idx);
    item.setAttribute("aria-pressed", "false");
    item.append(el("strong", tour.name), el("small", tour.subtitle));
    item.onclick = () => {
      setTourMenu(false);
      startTour(idx);
    };
    tourList.append(item);
  });

  function setTourMenu(open) {
    tourMenuEl.hidden = !open;
    tourMenuBtn.setAttribute("aria-expanded", String(open));
  }
  tourMenuBtn.onclick = () => setTourMenu(tourMenuEl.hidden);

  // Populate Path Planner Presets
  const presetsBox = $("path-presets");
  for (const [label, fromId, toId] of PATH_PRESETS) {
    presetsBox.append(button(label, () => runPresetPath(fromId, toId), "hud-mini-btn"));
  }

  function status(text) { $("status").textContent = text; }
  function report(error, message) { console.error(error); status(message); }
  function saveStar(button, title, params) {
    const href = "universe.html?" + new URLSearchParams(params);
    AtlasStudyState.bindSave(button, {id:href, type:"path", title, href});
  }

  function showToast(text) {
    const box = $("toast");
    box.replaceChildren(el("span", text));
    box.append(button("关闭", () => { box.hidden = true; }));
    box.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { box.hidden = true; }, 5500);
  }

  function filters() {
    const result = {research: $("research").checked};
    for (const [key, field] of Object.entries(fields)) result[key] = field.value;
    return result;
  }

  function updateUrl() {
    const next = new URL(location.href);
    next.searchParams.delete("route");
    next.searchParams.delete("evolution");
    if (active === "math") next.searchParams.delete("node");
    else next.searchParams.set("node", active);
    if (mode === "overview") {
      next.searchParams.delete("view");
      if (active === "math") next.searchParams.delete("q");
    } else next.searchParams.set("view", mode);
    if (activeGrade) next.searchParams.set("grade", activeGrade.bookKey);
    else next.searchParams.delete("grade");
    if (next.href !== location.href) history.replaceState(history.state, "", next.href);
  }

  const renderer = AtlasUniverseCanvas.mount($("canvas"), null, null, {
    select: id => select(id, true, true),
    focus: id => openNode(id),
    exitFocus,
    stageName: key => model.stages[key],
    domainName: key => model.domains.find(([id]) => id === key)?.[1],
    isMember: (group, node) => group.nodeType === "domain"
      ? node.domain === group.domain || node.otherDomains?.includes(group.domain)
      : model.branchMembers.get(group.id)?.includes(node.id) || model.ancestry(node.id).includes(group) || model.subjectPath(node.id).includes(group)
  });

  const stageName = node => (node.educationStages || [node.educationStage]).map(key => model.stages[key]).filter(Boolean).join(" / ");
  const shortStage = node => model.stages[node?.educationStage] || (node?.nodeType === "domain" ? "星域" : "数学");
  const subjectLabel = node => node.subjectLabel || node.name;
  const inStage = (node, stage) => !stage || !node.educationStage || node.educationStage === stage || node.educationStages?.includes(stage) ||
    model.hasSubjectStage(node.id, stage) || (stage === "graduate_research" && $("research").checked && node.researchContexts?.length);
  const domainName = node => model.domains.find(([key]) => key === node.domain)?.[1];
  const structural = node => ["universe", "domain", "stage", "chapter", "subdomain", "research_field"].includes(node.nodeType);
  const shape = node => {
    const mark = el("span", null, "universe-key-shape");
    mark.dataset.stage = node.educationStage || "";
    mark.setAttribute("aria-hidden", "true");
    return mark;
  };

  // Drawers (closed by default)
  function setLeftDrawer(open) {
    $("left-drawer").hidden = !open;
    $("tree-toggle").setAttribute("aria-expanded", String(open));
    if (open && compact.matches) setInspector(false);
  }
  function setInspector(open, tab = null) {
    $("inspector").hidden = !open;
    if (open && tab) switchInspectorTab(tab);
    $("path-toggle").setAttribute("aria-expanded", String(!$("inspector").hidden && !$("path-pane").hidden));
    if (open && compact.matches) setLeftDrawer(false);
  }
  function switchInspectorTab(tab) {
    const isPath = tab === "path";
    $("tab-detail").setAttribute("aria-selected", String(!isPath));
    $("tab-path").setAttribute("aria-selected", String(isPath));
    $("detail-pane").hidden = isPath;
    $("path-pane").hidden = !isPath;
    $("path-toggle").setAttribute("aria-expanded", String(!$("inspector").hidden && isPath));
  }
  $("tree-toggle").onclick = () => setLeftDrawer($("left-drawer").hidden);
  $("left-close").onclick = () => setLeftDrawer(false);
  $("drawer-close").onclick = () => setInspector(false);
  $("tab-detail").onclick = () => switchInspectorTab("detail");
  $("tab-path").onclick = () => switchInspectorTab("path");
  $("path-toggle").onclick = () => {
    const currentlyPath = !$("inspector").hidden && !$("path-pane").hidden;
    setInspector(!currentlyPath, "path");
    if (!currentlyPath && !compact.matches) $("from").focus({preventScroll: true});
  };
  $("legend-toggle").onclick = () => {
    const open = $("legend-pop").hidden;
    $("legend-pop").hidden = !open;
    $("legend-toggle").setAttribute("aria-expanded", String(open));
  };
  $("legend-close").onclick = () => {
    $("legend-pop").hidden = true;
    $("legend-toggle").setAttribute("aria-expanded", "false");
  };

  // Tree Rendering
  function childrenVisible(id) {
    const f = filters();
    return model.children(id).filter(node => {
      if (!f.research && model.isResearch(node)) return false;
      if (node.nodeType === "domain") return !f.domain || f.domain === node.domain;
      if (!inStage(node, f.stage)) return false;
      if (!structural(node)) return model.predicate(node, {...f, domain: null});
      return true;
    });
  }
  function renderTree() {
    const focus = document.activeElement?.dataset.treeKey;
    function list(id, ancestors = new Set()) {
      const ul = el("ul"), children = childrenVisible(id), shown = treeLimits.get(id) || 14;
      const lineage = new Set([...ancestors, id]);
      for (const node of children.slice(0, shown)) {
        const row = el("li"), line = el("div", null, "universe-tree-line");
        const mayExpand = !lineage.has(node.id) && model.knownChildren(node);
        const open = mayExpand && expanded.has(node.id);
        row.dataset.node = node.id;
        if (mayExpand) {
          const toggle = button(open ? "−" : "+", () => toggleTree(node.id), "universe-tree-toggle");
          toggle.setAttribute("aria-label", (open ? "折叠" : "展开") + node.name);
          toggle.setAttribute("aria-expanded", String(open));
          toggle.dataset.treeKey = "toggle-" + node.id;
          line.append(toggle);
        } else line.append(el("span", null, "universe-tree-pad"));
        const pick = button(node.name, () => { if (compact.matches) setLeftDrawer(false); openNode(node.id); }, "universe-tree-pick");
        pick.dataset.treeKey = "pick-" + node.id;
        if (node.id === active) pick.setAttribute("aria-current", "location");
        pick.prepend(shape(node));
        line.append(pick);
        row.append(line);
        if (open) row.append(treeBusy.has(node.id) ? el("p", "正在读取…", "universe-tree-message") : list(node.id, lineage));
        ul.append(row);
      }
      if (shown < children.length) {
        const row = el("li");
        const more = button("更多 " + (children.length - shown), () => {
          treeLimits.set(id, shown + 14); renderTree();
        }, "hud-mini-btn universe-tree-more");
        more.dataset.treeKey = "more-" + id;
        row.append(more);
        ul.append(row);
      }
      return ul;
    }
    $("tree").replaceChildren(list("math"));
    if (focus) $("tree").querySelector('[data-tree-key="' + CSS.escape(focus) + '"]')?.focus({preventScroll: true});
  }
  async function toggleTree(id) {
    if (expanded.has(id)) { expanded.delete(id); renderTree(); return; }
    expanded.add(id); treeBusy.add(id); renderTree();
    try { await model.expand(id); }
    catch (error) { expanded.delete(id); report(error, "暂时读不到该分支。"); }
    finally { treeBusy.delete(id); renderTree(); }
  }
  function showAncestry(id) {
    for (const chain of [model.ancestry(id), model.subjectPath(id)]) {
      for (let index = 0; index < chain.length - 1; index++) {
        const parent = chain[index];
        if (parent.id !== "math") expanded.add(parent.id);
        const ix = childrenVisible(parent.id).indexOf(chain[index + 1]);
        if (ix >= 14) treeLimits.set(parent.id, Math.max(treeLimits.get(parent.id) || 14, ix + 1));
      }
    }
  }

  function relationsWithCitations(id) {
    const base = model.relations(id);
    const extra = AtlasUniverseDetail.citationsFor?.(id, model.canonical) || [];
    if (!extra.length) return base;
    const seen = new Set(base.map(edge => edge.id));
    const merged = [...base];
    for (const edge of extra) {
      if (!seen.has(edge.id)) { seen.add(edge.id); merged.push(edge); }
    }
    return merged;
  }

  function localEdges(root) {
    const f = filters(), show = node => model.predicate(node, f);
    function direct(id) {
      const node = model.nodes.get(id), records = [...relationsWithCitations(id)], taxonomy = model.relationTypes[f.relation]?.[1] === "taxonomy";
      const parent = model.nodes.get(node.primaryParentId);
      if (taxonomy && node.particle && parent?.particle) records.push(treeEdge(parent.id, id));
      const unique = new Map();
      for (const edge of records) {
        if ((edge.family === "taxonomy" && !taxonomy) || (f.relation && f.relation !== edge.relationType)) continue;
        const neighbor = model.other(edge, id);
        if (!show(model.nodes.get(neighbor))) continue;
        const previous = unique.get(neighbor);
        if (!previous || relationRank[edge.family] > relationRank[previous.family]) unique.set(neighbor, edge);
      }
      return [...unique.values()].sort((a, b) => relationRank[b.family] - relationRank[a.family] ||
        (b.relationType === "cited_in") - (a.relationType === "cited_in") || (b.count || 1) - (a.count || 1));
    }
    const first = direct(root.id);
    const cap = compact.matches ? 9 : 16, chosen = [], used = new Set([root.id]), edges = [];
    page = Math.min(page, Math.max(0, Math.ceil(first.length / cap) - 1));
    for (const record of first.slice(page * cap, (page + 1) * cap)) {
      const id = model.other(record, root.id);
      if (used.has(id)) continue;
      chosen.push(model.nodes.get(id)); used.add(id); edges.push(record);
    }
    chosen.forEach(node => graph.reveal(node, root.id));
    if (depth > 1) for (const node of chosen) {
      let count = 0;
      for (const record of direct(node.id)) {
        if (count === 4) break;
        const id = model.other(record, node.id);
        if (used.has(id)) continue;
        graph.reveal(model.nodes.get(id), node.id); count++;
        used.add(id); edges.push(record);
      }
    }
    return {pins: [...used], edges, total: first.length, shown: chosen.length, cap};
  }

  function renderMap(reset = false) {
    const current = model.nodes.get(mode === "branch" ? active : anchor) || model.nodes.get("math");
    const f = filters(), pins = [...focusPins];
    let links = [];
    const mapTitle = $("map-title"), caption = $("map-context"), ctxBar = $("context-bar");
    $("map-pager").hidden = true;

    let showBar = false;
    if (activeEvolution && !activeTour) {
      pins.push(...activeEvolution.ids);
      links = activeEvolution.steps;
      mapTitle.textContent = "未来进化链";
      caption.textContent = activeEvolution.title + " · " + activeEvolution.ids.length + " 阶";
      showBar = true;
    } else if (activeEvolution && activeTour) {
      pins.push(...activeEvolution.ids);
      links = activeEvolution.steps;
      showBar = false;
    } else if (activeGrade) {
      pins.push(...activeGrade.pins);
      links = activeGrade.overlay;
      mapTitle.textContent = activeGrade.label;
      caption.textContent = `核心 ${activeGrade.counts.semester} · 前置 ${activeGrade.counts.prereq} · 延伸 ${activeGrade.counts.future}`;
      showBar = true;
    } else if (pathFocus) {
      pins.push(...pathFocus.ids);
      links = pathFocus.steps;
      mapTitle.textContent = "知识路径";
      caption.textContent = pathFocus.title;
      showBar = true;
    } else if (mode === "overview") {
      mapTitle.textContent = "数学全景";
      caption.textContent = f.domain ? "已按领域筛选" : "";
      showBar = Boolean(f.domain || f.stage || f.relation || f.type);
    } else if (mode === "local") {
      const {pins: neighbors, edges, total, shown, cap} = localEdges(current);
      pins.push(...neighbors); links = edges;
      mapTitle.textContent = current.name;
      caption.textContent = total ? "局部关联 · " + shown + " 项" : "暂无直接关联";
      $("map-pager").hidden = total <= cap;
      $("prev").disabled = page === 0; $("next").disabled = (page + 1) * cap >= total;
      showBar = true;
    }

    const allow = (node, domain) => {
      if (activeEvolution?.ids.includes(node.id)) return true;
      if (activeGrade?.roleMap.has(node.id)) return true;
      if (!f.research && model.isResearch(node)) return false;
      if (node.id === "math" || node.id === active) return true;
      if (node.nodeType === "domain") return !f.domain || node.domain === f.domain;
      if (f.domain && domain !== f.domain && node.domain !== f.domain && !node.otherDomains?.includes(f.domain)) return false;
      const stage = model.hasSubjectStage(node.id, f.stage) ? null : f.stage;
      return model.predicate(node, {...f, stage, domain: null});
    };

    const branchRoot = !pathFocus && !activeEvolution && !activeGrade && active !== "math" ? active : null;
    const previewBranches = mode === "branch" && previewRoot === branchRoot;
    const branchLimit = panelLimits.get(active) || branchPageSize;
    const scene = graph.scene({
      pins, overlay: links, relations: activeEvolution || activeGrade ? "" : f.relation,
      branchRoot, branchLimit, previewBranches, allow,
      allowContext: node => f.research || !model.isResearch(node) || Boolean(activeEvolution?.ids.includes(node.id))
    });

    scene.pathAnchor = activeEvolution ? activeEvolution.ids[0] : pathFocus?.ids[0];
    scene.roleMap = activeGrade?.roleMap || null;
    scene.roleVersion = roleVersion;
    scene.evolutionSet = activeEvolution ? new Set(activeEvolution.ids) : null;
    scene.evolutionKey = activeEvolution ? activeEvolution.ids.join(">") : "";

    ctxBar.hidden = !showBar;
    $("surface").dataset.stars = scene.positions.filter(item => item.shown && item.node.particle).length;
    $("surface").dataset.connections = scene.edges.length;
    renderer.render(scene, active, reset);
  }

  // =========================================================================
  // Feature 1: 学段/年级聚焦
  // =========================================================================
  async function applyGrade(bookKey) {
    stopTour(false);
    $("results").hidden = true;
    suggest.hidden = true;
    activeEvolution = null;
    $("evolution-box").hidden = true;
    pathFocus = null;
    if (!bookKey) {
      activeGrade = null;
      roleVersion++;
      $("research").checked = true;
      fields.stage.value = "";
      mode = "overview"; active = "math"; anchor = "math";
      renderMap(true); renderTree(); updateUrl();
      return;
    }
    const meta = info[bookKey];
    if (!meta) return;
    const level = meta.level || "university";
    const isK12 = level !== "university";
    $("research").checked = !isK12;
    fields.stage.value = "";
    fields.domain.value = "";
    fields.relation.value = "";
    status("正在加载 " + meta.name + "…");

    try {
      await model.loadStage(level);
      const prefix = bookKey + "/";
      const chPrefix = "ch:" + bookKey + ":";
      const semesterNodes = [];
      for (const node of model.nodes.values()) {
        if (node.id.startsWith(prefix) || node.id.startsWith(chPrefix)) semesterNodes.push(node);
      }
      if (!semesterNodes.length) {
        showToast("正在整理 " + meta.name + " 的节点，请先在同步课程中浏览。");
        return;
      }
      const roleMap = new Map();
      const overlay = [];
      const semesterLessonIds = [];
      const myRank = STAGE_RANK[level] ?? 1;

      for (const node of semesterNodes) {
        graph.reveal(node, node.primaryParentId);
        roleMap.set(node.id, "semester");
        if (node.id.startsWith(prefix)) semesterLessonIds.push(node.id);
      }

      const prereqIds = new Set(), futureIds = new Set();
      for (const id of semesterLessonIds.slice(0, 48)) {
        for (const edge of model.relations(id)) {
          const otherId = model.other(edge, id);
          if (roleMap.has(otherId)) {
            if (edge.family !== "taxonomy") overlay.push({...edge, detail: true});
            continue;
          }
          const otherNode = model.nodes.get(otherId);
          if (!otherNode || (isK12 && model.isResearch(otherNode))) continue;
          const oRank = STAGE_RANK[otherNode.educationStage];
          if (oRank === undefined) continue;
          if ((edge.target === id && (edge.relationType === "prerequisite_of" || edge.relationType === "extends")) || oRank < myRank) {
            if (prereqIds.size < 16) {
              prereqIds.add(otherId); roleMap.set(otherId, "prereq");
              graph.reveal(otherNode, id); overlay.push({...edge, detail: true});
            }
          } else if (oRank > myRank || (edge.source === id && ["extends", "generalizes", "prerequisite_of"].includes(edge.relationType))) {
            if (futureIds.size < 16) {
              futureIds.add(otherId); roleMap.set(otherId, "future");
              graph.reveal(otherNode, id); overlay.push({...edge, detail: true});
            }
          }
        }
      }

      if (window.AtlasStudyNetwork?.edges) {
        for (const e of AtlasStudyNetwork.edges) {
          const fromId = model.canonical(e.from), toId = model.canonical(e.to);
          if (roleMap.get(fromId) === "semester" && !roleMap.has(toId) && model.nodes.has(toId) && futureIds.size < 20) {
            const target = model.nodes.get(toId);
            if (!isK12 || !model.isResearch(target)) {
              futureIds.add(toId); roleMap.set(toId, "future"); graph.reveal(target, fromId);
              overlay.push({id: "grade-net:" + fromId + "->" + toId, source: fromId, target: toId, label: e.kind, family: "general", direction: "one", detail: true});
            }
          } else if (roleMap.get(toId) === "semester" && !roleMap.has(fromId) && model.nodes.has(fromId) && prereqIds.size < 20) {
            const src = model.nodes.get(fromId);
            prereqIds.add(fromId); roleMap.set(fromId, "prereq"); graph.reveal(src, toId);
            overlay.push({id: "grade-net:" + fromId + "->" + toId, source: fromId, target: toId, label: e.kind, family: "logic", direction: "one", detail: true});
          }
        }
      }

      const labelPrefix = level === "primary" ? "小学 · " : level === "junior" ? "初中 · " : level === "senior" ? "高中 · " : "";
      const cleanMetaName = meta.name.replace(/^(小学|初中|高中)/, "");
      activeGrade = {
        bookKey,
        label: labelPrefix + cleanMetaName,
        roleMap,
        pins: [...roleMap.keys()],
        overlay,
        counts: {semester: semesterLessonIds.length || semesterNodes.length, prereq: prereqIds.size, future: futureIds.size}
      };
      roleVersion++;
      mode = "overview";
      active = semesterLessonIds[0] || semesterNodes[0].id;
      anchor = active;
      renderMap(false);
      renderTree();
      renderer.fitNodes(semesterLessonIds.length ? semesterLessonIds : [...roleMap.keys()]);
      updateUrl();
      status("已聚焦到 " + activeGrade.label);
    } catch (error) {
      report(error, "学期数据加载失败，请重试。");
    }
  }
  $("grade").onchange = () => applyGrade($("grade").value);

  // =========================================================================
  // Feature 2: 未来进化链
  // =========================================================================
  async function resolveEvolutionChain(startId) {
    startId = model.canonical(startId);
    const startNode = model.nodes.get(startId);
    if (!startNode) return null;

    $("research").checked = true;
    await model.loadResearch();

    for (const arc of CURATED_ARCS) {
      const idx = arc.stops.findIndex(([id]) => model.canonical(id) === startId);
      if (idx >= 0 && idx < arc.stops.length - 1) {
        const slice = arc.stops.slice(idx);
        const ids = [], notes = [];
        for (const [id, note] of slice) {
          const prepared = await model.prepare(id);
          if (prepared) { ids.push(prepared.id); notes.push(note); }
        }
        if (ids.length >= 2) return {title: arc.title, ids, notes, originId: startId};
      }
    }

    if (window.AtlasStudyNetwork?.trails) {
      for (const trail of AtlasStudyNetwork.trails) {
        const canonicalIds = trail.ids.map(r => model.canonical(r));
        const idx = canonicalIds.indexOf(startId);
        if (idx >= 0 && idx < canonicalIds.length - 1) {
          const ids = [], notes = [];
          for (let i = idx; i < canonicalIds.length; i++) {
            const prepared = await model.prepare(canonicalIds[i]);
            if (!prepared) continue;
            ids.push(prepared.id);
            const edge = i > idx ? AtlasStudyNetwork.edges.find(e => model.canonical(e.from) === canonicalIds[i - 1] && model.canonical(e.to) === canonicalIds[i]) : null;
            notes.push(i === idx ? "当前出发点：" + prepared.name : (edge?.why || "沿「" + trail.title + "」向上演进。"));
          }
          const last = model.nodes.get(ids.at(-1));
          const bridge = last && !model.isResearch(last) ? DOMAIN_RESEARCH[last.domain] : null;
          if (bridge) {
            const rNode = await model.prepare(bridge[0]);
            if (rNode && !ids.includes(rNode.id)) { ids.push(rNode.id); notes.push(bridge[1]); }
          }
          if (ids.length >= 2) return {title: "沿「" + trail.title + "」演进", ids, notes, originId: startId};
        }
      }
    }

    await model.prepareRelations(startId, 2, true);
    const ids = [startId];
    const notes = ["当前起点：" + startNode.name + "（" + shortStage(startNode) + "）"];
    const visited = new Set([startId]);
    let curId = startId;
    let curRank = STAGE_RANK[startNode.educationStage] ?? 0;

    for (let step = 0; step < 4; step++) {
      const rels = model.relations(curId);
      let best = null, bestScore = -Infinity;
      for (const edge of rels) {
        if (edge.family === "taxonomy" || edge.relationType === "co_cited_with") continue;
        const nextId = model.other(edge, curId);
        if (visited.has(nextId)) continue;
        const nextNode = model.nodes.get(nextId);
        if (!nextNode || !nextNode.particle) continue;
        const nRank = STAGE_RANK[nextNode.educationStage] ?? curRank;
        const isForwardDir = edge.source === curId || edge.direction === "both";
        let score = (nRank - curRank) * 28 + (isForwardDir ? 12 : -4);
        if (["extends", "generalizes", "prerequisite_of", "research_foundation", "research_extension"].includes(edge.relationType)) score += 16;
        if (edge.relationType === "shares_idea_with" || edge.relationType === "uses_method_from") score += 8;
        if (nRank < curRank) score -= 45;
        if (score > bestScore && score > 0) {
          bestScore = score;
          best = {node: nextNode, edge, rank: nRank};
        }
      }
      if (!best) break;
      const prepared = await model.prepare(best.node.id);
      if (!prepared) break;
      ids.push(prepared.id); visited.add(prepared.id);
      notes.push(best.edge.descriptions?.[0] || best.edge.description || ("通过「" + best.edge.label + "」进一步拓展。"));
      curId = prepared.id;
      curRank = Math.max(curRank, best.rank);
      if (curRank >= 4) break;
      await model.prepareRelations(curId, 1, true);
    }

    const tailNode = model.nodes.get(ids.at(-1));
    if (tailNode && !model.isResearch(tailNode)) {
      const sPath = model.subjectPath(startId);
      for (const sNode of sPath) {
        if (!visited.has(sNode.id) && sNode.id !== "math" && sNode.nodeType !== "domain" && ids.length < 4) {
          const p = await model.prepare(sNode.id);
          if (p) { ids.push(p.id); visited.add(p.id); notes.push("汇入「" + p.name + "」核心知识主干。"); }
        }
      }
      const bridge = DOMAIN_RESEARCH[tailNode.domain || startNode.domain || "analysis"];
      if (bridge) {
        const rNode = await model.prepare(bridge[0]);
        if (rNode && !visited.has(rNode.id)) { ids.push(rNode.id); notes.push(bridge[1]); }
      }
    }

    if (ids.length < 2) return null;
    const endName = model.nodes.get(ids.at(-1))?.name || "前沿数学";
    return {title: startNode.name + " → " + endName, ids, notes, originId: startId};
  }

  function makeChainEdges(ids, label = "进化跃迁") {
    const steps = [];
    for (let i = 0; i < ids.length - 1; i++) {
      const a = ids[i], b = ids[i + 1];
      const existing = model.relations(a).find(e => (e.source === a && e.target === b) || (e.source === b && e.target === a));
      steps.push(existing
        ? {...existing, source: a, target: b, direction: "one", detail: true, evolution: true}
        : {id: "evo:" + a + "->" + b, source: a, target: b, label, family: "general", direction: "one", detail: true, evolution: true});
    }
    return steps;
  }

  function renderEvolutionBox(evo) {
    const box = $("evolution-box");
    if (!evo) { box.hidden = true; box.replaceChildren(); return; }
    const head = el("div", null, "evo-head");
    head.append(el("h3", "未来进化链 · " + evo.ids.length + " 阶"), button("关闭", () => clearEvolution()));
    const sub = el("p", evo.title, "evo-sub");
    const list = el("ol", null, "evo-timeline");
    evo.ids.forEach((id, i) => {
      const node = model.nodes.get(id);
      if (!node) return;
      const li = el("li");
      const top = el("div", null, "evo-step-top");
      top.append(
        button(node.name, () => { active = id; renderer.highlight(id); renderer.focus(id, 2.75); }, "universe-inline-button"),
        el("span", shortStage(node), "evo-stage-tag")
      );
      li.append(top, el("p", evo.notes[i] || "", "evo-step-note"));
      list.append(li);
    });
    const footer = el("div", null, "evo-footer");
    const originNode = model.nodes.get(evo.originId);
    if (originNode?.lessonHref) {
      footer.append(link("进入课页", originNode.lessonHref, "drawer-secondary-btn"));
    }
    const saveBtn = el("button", "保存此星路", "drawer-secondary-btn");
    saveBtn.type = "button";
    saveStar(saveBtn, evo.title, {evolution:evo.originId});
    footer.append(saveBtn);
    box.replaceChildren(head, sub, list, footer);
    box.hidden = false;
  }

  async function launchEvolution(nodeId) {
    stopTour(false);
    $("results").hidden = true;
    suggest.hidden = true;
    activeGrade = null;
    $("grade").value = "";
    status("正在追踪未来进化星路…");
    const resolved = await resolveEvolutionChain(nodeId);
    if (!resolved) {
      showToast("该节点已位于前沿研究域，试试从基础概念查看进化链。");
      return;
    }
    for (let i = 0; i < resolved.ids.length; i++) {
      const n = model.nodes.get(resolved.ids[i]);
      if (n) graph.reveal(n, resolved.ids[i - 1] || n.primaryParentId);
    }
    activeEvolution = {
      ...resolved,
      steps: makeChainEdges(resolved.ids, "进化跃迁")
    };
    active = resolved.ids[0];
    anchor = active;
    mode = "local";
    setInspector(true, "detail");
    renderEvolutionBox(activeEvolution);
    renderMap(false);
    renderer.fitNodes(resolved.ids);
    status("已点亮未来进化星路：" + resolved.title);
  }

  function clearEvolution() {
    activeEvolution = null;
    $("evolution-box").hidden = true;
    renderMap(false);
  }

  // =========================================================================
  // Feature 3: 5 条 1 分钟漫游剧本
  // =========================================================================
  function updateTourItems() {
    for (const item of tourList.querySelectorAll(".tour-menu-item")) {
      const isThis = activeTour && Number(item.dataset.tourIndex) === activeTour.tourIndex;
      item.setAttribute("aria-pressed", String(Boolean(isThis)));
    }
  }

  async function showTourStep(idx) {
    if (!activeTour) return;
    const {tour, ids, notes} = activeTour;
    activeTour.index = (idx + ids.length) % ids.length;
    const curId = ids[activeTour.index];
    const node = model.nodes.get(curId);
    if (!node) return;

    active = curId; anchor = curId;
    $("tour-step").textContent = (activeTour.index + 1) + " / " + ids.length;
    $("tour-title").textContent = tour.name + " · " + node.name;
    $("tour-caption").textContent = notes[activeTour.index] || node.descriptionShort || "";
    const lessonBtn = $("tour-lesson");
    if (node.lessonHref) {
      lessonBtn.href = node.lessonHref;
      lessonBtn.hidden = false;
    } else {
      lessonBtn.hidden = true;
    }
    $("tour-play").textContent = activeTour.playing ? "暂停" : "继续";
    renderer.highlight(curId);
    renderer.focus(curId, node.nodeType === "domain" ? 1.85 : 2.65);

    clearTimeout(activeTour.timer);
    if (activeTour.playing) {
      activeTour.timer = setTimeout(() => {
        if (!activeTour || !activeTour.playing) return;
        if (activeTour.index < ids.length - 1) showTourStep(activeTour.index + 1);
        else {
          activeTour.playing = false;
          $("tour-play").textContent = "重播";
          renderer.fitNodes(ids);
        }
      }, 6200);
    }
  }

  async function startTour(tourIndex) {
    if (activeTour && activeTour.tourIndex === tourIndex) { stopTour(true); return; }
    stopTour(false);
    $("results").hidden = true;
    suggest.hidden = true;
    activeGrade = null;
    $("grade").value = "";
    pathFocus = null;
    setInspector(false);
    const tour = TOURS[tourIndex];
    status("正在开启漫游：" + tour.name);

    $("research").checked = true;
    await model.loadResearch();

    const ids = [], notes = [];
    for (const [rawId, text] of tour.stops) {
      const prepared = await model.prepare(rawId);
      if (prepared) {
        ids.push(prepared.id); notes.push(text);
        graph.reveal(prepared, ids.at(-2) || prepared.primaryParentId);
      }
    }
    if (!ids.length) return;

    activeEvolution = {
      title: tour.subtitle,
      ids, notes,
      steps: makeChainEdges(ids, "漫游脉络"),
      originId: ids[0]
    };
    activeTour = {tourIndex, tour, ids, notes, index: 0, playing: true, timer: 0};
    $("tour-card").hidden = false;
    updateTourItems();
    renderMap(false);
    showTourStep(0);
  }

  function stopTour(resetView = false) {
    if (activeTour) { clearTimeout(activeTour.timer); activeTour = null; }
    $("tour-card").hidden = true;
    updateTourItems();
    if (resetView) {
      activeEvolution = null;
      $("evolution-box").hidden = true;
      mode = "overview"; active = "math"; anchor = "math";
      renderMap(true);
    }
  }

  $("tour-prev").onclick = () => { if (activeTour) showTourStep(activeTour.index - 1); };
  $("tour-next").onclick = () => { if (activeTour) showTourStep(activeTour.index + 1); };
  $("tour-play").onclick = () => {
    if (!activeTour) return;
    if (!activeTour.playing && activeTour.index === activeTour.ids.length - 1) {
      activeTour.playing = true; showTourStep(0);
    } else {
      activeTour.playing = !activeTour.playing;
      $("tour-play").textContent = activeTour.playing ? "暂停" : "继续";
      if (activeTour.playing) showTourStep(activeTour.index);
      else clearTimeout(activeTour.timer);
    }
  };
  $("tour-exit").onclick = () => stopTour(true);

  // =========================================================================
  // Gallery-Minimalist Right Inspector Detail Panel
  // =========================================================================
  function detailRelations(node) {
    const f = filters(), items = relationsWithCitations(node.id).filter(edge =>
      (!f.relation || edge.relationType === f.relation) && model.predicate(model.nodes.get(model.other(edge, node.id)), f) &&
      (model.isResearch(node) || !model.isResearch(model.nodes.get(model.other(edge, node.id)))));
    const subjectParent = model.subjectPath(node.id).at(-2)?.id;
    const classification = (model.knowledge(node.id)?.parentIds || []).map(id => model.nodes.get(id))
      .filter(parent => parent && parent.id !== "math" && parent.id !== node.primaryParentId && parent.id !== subjectParent &&
        (f.research || !model.isResearch(parent)));
    if (!items.length && !classification.length) return null;
    const groups = new Map();
    for (const record of items) {
      const target = model.nodes.get(model.other(record, node.id));
      const group = record.family === "research" ? "研究衔接" : record.family === "inter" ? "跨领域联系" :
        record.family === "citation" ? "原文引用" : record.family === "support" ? "示例与反例" :
        record.relationType === "prerequisite_of" ? (record.target === node.id ? "先修知识" : "后续知识") :
        record.family === "general" ? "推广与特例" : target?.nodeType === "theorem" ? "关联定理" : "相关概念";
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(record);
    }
    const block = el("div", null, "universe-detail-relations");
    if (classification.length) {
      const parents = el("details"), list = el("ul");
      for (const parent of classification) {
        const item = el("li");
        item.append(button(parent.name, () => navigate(parent.id, "branch"), "universe-inline-button"));
        list.append(item);
      }
      parents.append(el("summary", "其他所属分支 · " + classification.length), list);
      block.append(parents);
    }
    for (const group of ["先修知识", "后续知识", "关联定理", "推广与特例", "研究衔接", "跨领域联系", "相关概念", "原文引用", "示例与反例"]) {
      const relations = groups.get(group); if (!relations) continue;
      const list = el("ul");
      for (const record of relations) {
        const target = model.nodes.get(model.other(record, node.id)), item = el("li");
        const dir = record.direction === "both" ? "↔" : record.source === node.id ? "→" : "←";
        item.append(button(target.name, () => navigate(target.id, "local"), "universe-inline-button"),
          el("small", dir + " " + record.label), ...record.descriptions.map(d => el("p", d)));
        for (const [route, label, anchorId, text] of record.witnesses || []) {
          const [book, id] = route.split("/"), evidence = el("div", null, "universe-edge-evidence");
          const titleText = model.nodes.get(model.canonical(route))?.name || "知识原文";
          evidence.append(link(titleText + " · " + label, topic(book, {id}) + "#" + anchorId), el("p", text));
          item.append(evidence);
        }
        list.append(item);
      }
      const detail = el("details");
      detail.open = relations.length <= 3;
      detail.append(el("summary", group + " · " + relations.length), list);
      block.append(detail);
    }
    return block;
  }

  function allowedBranches(nodes) {
    const f = filters();
    return nodes.filter(node => (f.research || !model.isResearch(node)) &&
      inStage(node, f.stage) && (!f.type || structural(node) || f.type === node.nodeType));
  }
  async function switchBranch(node, child = null, collapse = false) {
    const key = child?.id || node.id;
    if (panelBusy.has(key)) return;
    panelBusy.add(key);
    try {
      if (collapse) graph.detach(node.id, child?.id, focusPins);
      else {
        const full = panelMembers.get(node.id) || await model.branches(node.id);
        if (child) {
          const next = await model.branches(child.id);
          panelMembers.set(child.id, next);
          graph.attach(node.id, [child]); graph.attach(child.id, allowedBranches(next));
        } else graph.attach(node.id, allowedBranches(full));
      }
      if (active === node.id) {
        mode = "branch"; anchor = node.id; pathFocus = null; previewRoot = null; page = 0; updateUrl();
      }
      renderMap();
    } catch (error) { report(error, "暂时无法读取分支。"); }
    finally { panelBusy.delete(key); if (active === node.id) renderDetail(node); }
  }
  function branchPanel(node) {
    if (node.id === "math") return null;
    const full = panelMembers.get(node.id) || [], children = allowedBranches(full);
    if (!children.length) return null;
    const section = el("section", null, "universe-branch-panel"), list = el("ul"), actions = el("div", null, "universe-branch-actions");
    const count = panelLimits.get(node.id) || branchPageSize, open = graph.children(node.id);
    section.append(el("h3", "下级分支"), list);
    for (const child of children.slice(0, count)) {
      const row = el("li"), loaded = panelMembers.get(child.id);
      const hasChildren = loaded ? allowedBranches(loaded).length > 0 : model.knownChildren(child);
      const shown = open.has(child.id) && (!hasChildren || graph.children(child.id).size > 0);
      const nameBtn = button(child.name, () => { graph.attach(node.id, [child]); navigate(child.id, "branch"); }, "universe-inline-button");
      const ctrl = button(shown ? "折叠" : hasChildren ? "展开" : "显示", () => switchBranch(node, child, shown));
      row.append(nameBtn, ctrl); list.append(row);
    }
    if (count < children.length) actions.append(button("更多分支", () => { panelLimits.set(node.id, count + branchPageSize); renderMap(); renderDetail(node); }));
    actions.append(button("全部展开", () => switchBranch(node)));
    if (open.size) actions.append(button("全部折叠", () => switchBranch(node, null, true)));
    section.append(actions);
    return section;
  }

  function subjectNavigation(node) {
    const path = model.subjectPath(node.id);
    if (!path.length) return null;
    const nav = el("nav", null, "universe-subject-path");
    nav.setAttribute("aria-label", "学科主线");
    nav.append(el("span", "主线", "universe-subject-label"));
    for (const [index, step] of path.slice(path.length > 2 ? 1 : 0).entries()) {
      if (index) nav.append(el("span", "→", "universe-subject-separator"));
      if (step.id === node.id) nav.append(el("strong", subjectLabel(node)));
      else nav.append(button(subjectLabel(step), () => { fields.relation.value = ""; navigate(step.id, "branch"); }, "universe-inline-button"));
    }
    return nav;
  }

  function renderDetail(node, loading = false) {
    if (!node) return;
    const aside = $("detail");
    aside.dataset.knowledgeId = node.id;
    const intro = el("div", null, "universe-detail-intro");

    if (node.id !== "math") {
      const breadcrumb = el("nav", null, "universe-crumb");
      model.ancestry(node.id).slice(1, -1).forEach(parent =>
        breadcrumb.append(button(parent.name, () => navigate(parent.id, "branch"), "universe-inline-button")));
      if (breadcrumb.children.length) intro.append(breadcrumb);
    }
    const h2 = el("h2", node.name); h2.id = "universe-detail-title";
    intro.append(h2);
    if (node.nameEn) intro.append(el("p", node.nameEn, "universe-english"));

    // Single quiet metadata subtitle line (replaces multi-colored badge soup)
    const metaParts = [
      stageName(node),
      node.courseName !== domainName(node) ? node.courseName : "",
      domainName(node),
      node.entryKind || model.types[node.nodeType]
    ].filter(Boolean);
    if (metaParts.length) intro.append(el("p", metaParts.join(" · "), "universe-meta-line"));

    // Primary minimalist CTA: 查看未来进化链 (no yellow button, no emoji)
    if (node.id !== "math" && !model.isResearch(node)) {
      const evoBtn = button("查看未来进化链 →", () => launchEvolution(node.id), "drawer-primary-btn");
      intro.append(evoBtn);
    }

    // Secondary clean action row: 进入课页 + 保存此星路 / 收藏
    if (node.id !== "math") {
      const row = el("div", null, "universe-action-row");
      if (node.lessonHref) row.append(link("进入课页", node.lessonHref, "drawer-secondary-btn"));
      else if (node.catalogHref) row.append(link("查看目录", node.catalogHref, "drawer-secondary-btn"));

      const saveBtn = el("button", "收藏节点", "drawer-secondary-btn");
      saveBtn.type = "button";
      saveStar(saveBtn, node.name, {node:node.id, view:"local"});
      row.append(saveBtn);
      intro.append(row);
    }

    if (model.isResearch(node)) {
      const banner = el("div", null, "universe-research-state");
      banner.append(el("span", "前沿数学研究星域 · 脉络导航"));
      intro.append(banner);
    }

    const subject = subjectNavigation(node);
    if (subject) intro.append(subject);

    const reading = AtlasUniverseDetail.content(model.knowledge(node.id), loading);
    const description = model.describes(node);
    if (description && !reading && !node.lessonRoute) intro.append(el("p", description, "universe-description"));

    aside.replaceChildren(intro, ...(reading ? [reading] : []));
    if (!reading && node.lessonRoute) {
      aside.append(el("p", loading ? "正在加载正文…" : "点击上方「进入课页」学习完整内容。", "universe-description"));
    }
    const branches = branchPanel(node);
    if (branches) aside.append(branches);
    if (node.id !== "math") {
      const endpoints = el("div", null, "universe-path-endpoints");
      endpoints.append(
        button("局部关系", () => navigate(node.id, "local")),
        button("设为起点", () => setEndpoint("from", node)),
        button("设为终点", () => setEndpoint("to", node))
      );
      aside.append(endpoints);
    }
    if (!loading) {
      const edges = detailRelations(node);
      if (edges) aside.append(edges);
    }
  }

  async function prepareInspector(node, version) {
    try {
      if (node.id !== "math") {
        await model.prepareKnowledge(node.id);
        const [children] = await Promise.all([
          model.knownChildren(node) ? model.branches(node.id) : [],
          model.prepareRelations(node.id, 1, filters().research),
          AtlasUniverseDetail.loadCitations?.()
        ]);
        panelMembers.set(node.id, children);
      }
      if (version === inspectVersion && active === node.id) { renderDetail(node); renderMap(); renderTree(); }
    } catch (error) {
      if (version === inspectVersion && active === node.id) renderDetail(node);
      report(error, "部分关联暂未读到。");
    }
  }

  function currentNode(node, save, openDrawer = false) {
    const version = ++inspectVersion;
    active = node.id;
    showAncestry(node.id);
    renderTree();
    renderer.highlight(node.id);
    const mayHaveLinks = node.id !== "math";
    renderDetail(node, mayHaveLinks);
    if (openDrawer && node.id !== "math") setInspector(true, "detail");
    if (mayHaveLinks) prepareInspector(node, version);
    if (save) updateUrl();
  }

  async function select(id, save = true, openDrawer = true) {
    const version = ++navVersion;
    $("results").hidden = true;
    suggest.hidden = true;
    setTourMenu(false);
    try {
      const node = await model.prepare(id);
      if (node && version === navVersion) {
        previewRoot = mode === "branch" ? node.id : null;
        currentNode(node, save, openDrawer);
        const subject = focusTrail(node.id);
        if (subject.length && !activeGrade && !activeEvolution) {
          renderMap();
          renderer.fitNodes(subject);
        } else {
          renderer.focus(node.id);
        }
      }
    } catch (error) { if (version === navVersion) report(error, "暂时无法读取这个知识点。"); }
  }

  function focusTrail(id) {
    return pathFocus || activeEvolution || activeGrade || fields.relation.value ? [] : model.subjectPath(id).map(node => node.id);
  }

  async function navigate(id, destination, save = true) {
    const version = ++navVersion;
    status(destination === "overview" ? "" : "正在定位节点…");
    try {
      const known = model.nodes.get(model.canonical(id));
      if (/^(r:|rt:|x:)/.test(id) && (!known || model.isResearch(known))) {
        $("research").checked = true;
        await model.loadResearch();
      }
      const node = await model.prepare(id);
      if (version !== navVersion || !node) return;
      if (destination === "local") await Promise.all([model.prepareRelations(node.id, 1, filters().research), AtlasUniverseDetail.loadCitations?.()]);
      if (version !== navVersion) return;
      if (!inStage(node, fields.stage.value)) fields.stage.value = "";
      mode = destination; anchor = mode === "overview" ? "math" : node.id; page = 0; depth = 1;
      pathFocus = null;
      previewRoot = mode === "branch" ? node.id : null;
      focusPins.clear();
      if (!graph.has(node.id, [])) focusPins.add(node.id);
      graph.reveal(node, node.primaryParentId);
      currentNode(node, false, destination !== "overview");
      renderMap(destination === "overview");
      if (destination !== "overview") {
        const subject = focusTrail(node.id);
        if (subject.length) renderer.fitNodes(subject);
        else renderer.focus(node.id);
      }
      if (save) updateUrl();
      status("");
    } catch (error) { if (version === navVersion) report(error, "这个节点暂未打开。"); }
  }

  function openNode(id) { return navigate(id, "branch"); }

  function exitFocus() {
    stopTour(false);
    activeEvolution = null;
    $("evolution-box").hidden = true;
    activeGrade = null;
    $("grade").value = "";
    roleVersion++;
    setInspector(false);
    navigate("math", "overview");
  }

  $("context-clear").onclick = exitFocus;
  $("prev").onclick = () => { page--; renderMap(); };
  $("next").onclick = () => { page++; renderMap(); };
  $("fit").onclick = exitFocus;
  $("zoom-in").onclick = () => renderer.zoom(1.25);
  $("zoom-out").onclick = () => renderer.zoom(0.8);
  $("performance").onchange = () => renderer.performance($("performance").checked);

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (!$("suggest").hidden) { $("suggest").hidden = true; return; }
    if (!tourMenuEl.hidden) { setTourMenu(false); return; }
    if (!$("legend-pop").hidden) { $("legend-pop").hidden = true; $("legend-toggle").setAttribute("aria-expanded", "false"); return; }
    if (!$("results").hidden) { $("results").hidden = true; return; }
    if (!$("inspector").hidden) { setInspector(false); return; }
    if (!$("left-drawer").hidden) { setLeftDrawer(false); return; }
  });

  // =========================================================================
  // Live Instant Search Autocomplete + Full Search Sheet
  // =========================================================================
  const query = $("query");
  const adjustSearch = () => {
    query.placeholder = compact.matches ? "搜知识点" : "搜索知识点，如 勾股定理、导数";
  };
  adjustSearch();
  compact.addEventListener("change", adjustSearch);
  query.addEventListener("focus", () => {
    if (compact.matches) setInspector(false);
  });
  // Fit the work area above the virtual keyboard without fighting pinch zoom.
  const viewport = window.visualViewport;
  const fitKeyboard = () => {
    const style = $("main").style;
    if (compact.matches && viewport.scale === 1 && viewport.height < innerHeight - 80) {
      style.setProperty("--sky-visible-h", viewport.height + "px");
    } else style.removeProperty("--sky-visible-h");
  };
  viewport?.addEventListener("resize", fitKeyboard);
  const suggest = $("suggest");
  let suggestTimer = 0;

  query.addEventListener("input", () => {
    clearTimeout(suggestTimer);
    const text = query.value.trim();
    if (!text) { suggest.hidden = true; suggest.replaceChildren(); return; }
    suggestTimer = setTimeout(() => {
      const hits = model.search(text, filters()).slice(0, 8);
      if (!hits.length) { suggest.hidden = true; return; }
      suggest.replaceChildren(...hits.map(node => {
        const li = el("li");
        const b = el("button");
        b.type = "button";
        b.append(
          el("strong", node.name),
          el("small", [shortStage(node), domainName(node), node.nameEn].filter(Boolean).join(" · "))
        );
        b.onclick = () => {
          suggest.hidden = true;
          query.blur();
          openNode(node.id);
        };
        li.append(b);
        return li;
      }));
      suggest.hidden = false;
    }, 140);
  });

  document.addEventListener("click", event => {
    if (!$("search").contains(event.target)) suggest.hidden = true;
    if (!tourMenuEl.parentElement.contains(event.target)) setTourMenu(false);
  });

  function renderResults() {
    const results = $("matches");
    results.replaceChildren(...resultRows.slice(0, resultCount).map(node => {
      const item = el("li");
      if (node.id === active) item.classList.add("is-current");
      const pick = button(node.name, async () => {
        $("results").hidden = true;
        await openNode(node.id);
      }, "universe-result");
      const domain = model.domains.find(([id]) => id === node.domain)?.[1];
      item.append(pick, el("small", [domain, stageName(node), model.types[node.nodeType]].filter(Boolean).join(" · ")));
      return item;
    }));
    $("more-results").hidden = resultCount >= resultRows.length;
  }

  async function search() {
    suggest.hidden = true;
    const version = ++searchVersion, text = query.value.trim(), f = filters();
    $("results").hidden = false; resultRows = []; renderResults();
    $("search-status").textContent = "正在检索…";
    try {
      await model.prepareSearch(f);
      if (version !== searchVersion) return;
      resultRows = model.search(text, f); resultCount = 12; renderResults(); renderTree();
      $("search-status").textContent = resultRows.length
        ? "找到 " + resultRows.length + " 项，点击定位。"
        : "未找到匹配节点，可换关键词重试。";
      if (resultRows.length === 1 && text) {
        $("results").hidden = true;
        await openNode(resultRows[0].id);
      }
    } catch (error) {
      if (version !== searchVersion) return;
      $("search-status").textContent = "检索未完成，请稍后重试。";
      report(error, "搜索未完成。");
    }
  }
  $("search").addEventListener("submit", event => {
    event.preventDefault();
    clearTimeout(suggestTimer);
    if (compact.matches) query.blur();
    search();
  });
  $("results-close").onclick = () => { searchVersion++; $("results").hidden = true; };
  $("more-results").onclick = () => { resultCount += 12; renderResults(); };

  function changeFilters() {
    const f = filters();
    if (f.stage === "graduate_research" && !$("research").checked) $("research").checked = true;
    if (f.relation === "cited_in" || f.relation === "co_cited_with") {
      AtlasUniverseDetail.loadCitations?.().then(loaded => {
        if (loaded && (fields.relation.value === "cited_in" || fields.relation.value === "co_cited_with")) {
          renderMap();
          renderDetail(model.nodes.get(active));
        }
      });
    }
    activeGrade = null; $("grade").value = ""; roleVersion++;
    if (!filters().research && model.isResearch(model.nodes.get(active))) {
      navigate("d:" + model.nodes.get(active).domain, "branch");
    } else {
      pathFocus = null; page = 0; renderMap(); renderTree(); renderDetail(model.nodes.get(active));
    }
    if (!$("results").hidden) search();
  }
  for (const field of Object.values(fields)) field.onchange = changeFilters;
  $("research").onchange = () => {
    if (!$("research").checked && fields.stage.value === "graduate_research") fields.stage.value = "";
    changeFilters();
  };
  $("filter-reset").onclick = () => {
    for (const field of Object.values(fields)) field.value = "";
    $("research").checked = true;
    activeGrade = null; $("grade").value = ""; roleVersion++;
    changeFilters();
  };

  // =========================================================================
  // Path Planner
  // =========================================================================
  let pathSuggestions = new Map();
  function setEndpoint(key, node) {
    const input = $(key);
    input.value = node.name;
    input.dataset.node = node.id;
    setInspector(true, "path");
    input.focus({preventScroll: true});
  }
  for (const key of ["from", "to"]) $(key).addEventListener("input", () => {
    const control = $(key); delete control.dataset.node;
    const matches = model.search(control.value, {}).slice(0, 16);
    pathSuggestions = new Map(matches.map(node => [node.name + " · " + (node.courseName || model.types[node.nodeType]) + " · " + node.id, node.id]));
    $("path-options").replaceChildren(...[...pathSuggestions.keys()].map(lbl => el("option", lbl)));
  });
  async function endpoint(key) {
    const input = $(key), method = input.dataset.node || pathSuggestions.get(input.value) || input.value.trim();
    if (!method) return null;
    if (/^(d:|r:|rt:|x:|course:|ch:|g:)|\//.test(method)) {
      const node = await model.prepare(method);
      if (node) return node.id;
    }
    const matches = model.search(method, {});
    const exact = matches.filter(node => [node.name, node.nameEn, ...node.aliases].some(lbl => normalize(lbl) === normalize(method)));
    return exact.length === 1 ? exact[0].id : matches.length === 1 ? matches[0].id : null;
  }

  async function runPresetPath(fromId, toId, savedRoute) {
    $("research").checked = true;
    await model.loadResearch();
    const [a, b] = await Promise.all([model.prepare(fromId), model.prepare(toId)]);
    if (!a || !b) return;
    $("from").value = a.name; $("from").dataset.node = a.id;
    $("to").value = b.name; $("to").dataset.node = b.id;
    await findPaths(savedRoute);
  }

  $("path-form").addEventListener("submit", async event => {
    event.preventDefault();
    await findPaths();
  });

  async function findPaths(savedRoute) {
    const output = $("path-results"), message = $("path-status");
    output.replaceChildren(); message.textContent = "正在规划路径…";
    try {
      await model.prepareSearch({});
      const [from, to] = await Promise.all([endpoint("from"), endpoint("to")]);
      if (!from || !to) { message.textContent = "请选择两个明确节点。"; return; }
      if (from === to) { message.textContent = "起点和终点不能相同。"; return; }
      let found = model.paths(from, to);
      if (!found.length) {
        for (const arc of CURATED_ARCS) {
          const ids = arc.stops.map(([id]) => model.canonical(id));
          const i = ids.indexOf(from), j = ids.indexOf(to);
          if (i >= 0 && j > i) {
            const slice = ids.slice(i, j + 1);
            for (const id of slice) await model.prepare(id);
            found = [{
              ids: slice,
              title: arc.title,
              steps: makeChainEdges(slice, "跨学段演进"),
              research: slice.some(id => model.isResearch(model.nodes.get(id)))
            }];
            break;
          }
        }
      }
      if (!found.length) {
        message.textContent = "两点间暂未记录直达路径，可点击单节点查看「未来进化链」。";
        return;
      }
      message.textContent = "找到 " + found.length + " 条可解释路径：";
      // Only restore a path computed by the current model, never infer edges from the URL.
      let matched = false;
      for (const path of found) {
        const article = el("article"), list = el("ol");
        for (const [i, id] of path.ids.entries()) {
          const item = el("li");
          const node = model.nodes.get(id);
          item.append(button(node?.name || id, () => navigate(id, "local"), "universe-inline-button"));
          if (i && path.steps[i - 1]) {
            item.append(el("small", (path.steps[i - 1].label || "衔接") + (path.steps[i - 1].description ? " · " + path.steps[i - 1].description : "")));
          }
          list.append(item);
        }
        const actions = el("div", null, "path-card-actions");
        const applyBtn = button("点亮到星图", () => {
          stopTour(false); activeGrade = null; $("grade").value = "";
          activeEvolution = {
            title: path.title,
            ids: path.ids,
            notes: path.ids.map((id, i) => i === 0 ? "路径起点" : (path.steps[i - 1]?.description || path.steps[i - 1]?.label || "")),
            steps: path.steps.map(s => ({...s, detail: true, evolution: true})),
            originId: path.ids[0]
          };
          pathFocus = path; mode = "local"; anchor = path.ids[0]; active = anchor;
          for (const [idx, id] of path.ids.entries()) graph.reveal(model.nodes.get(id), path.ids[idx - 1]);
          renderMap(); renderer.fitNodes(path.ids); updateUrl();
        }, "hud-mini-btn hud-mini-link");
        const saveBtn = el("button", "保存此星路", "hud-mini-btn");
        saveBtn.type = "button";
        saveStar(saveBtn, path.title, {route:JSON.stringify(path.ids)});
        actions.append(applyBtn, saveBtn);
        article.append(el("h3", path.research ? "研究衔接路径" : "跨学段学习路径"), el("p", path.title), list, actions);
        output.append(article);
        if (savedRoute && JSON.stringify(path.ids) === savedRoute) {
          applyBtn.click();
          matched = true;
        }
      }
      if (savedRoute && !matched) message.textContent = "所存路线已变化，请从当前结果中重新选择。";
    } catch (error) {
      message.textContent = "暂时无法读取路径数据，请重试。";
      report(error, "路径查询未完成。");
    }
  }

  // =========================================================================
  // Theme Switch (Deep Ultramarine default / Cotton Paper light)
  // =========================================================================
  function setTheme(dark) {
    document.body.dataset.theme = dark ? "dark" : "light";
    $("theme").textContent = dark ? "浅色" : "深色";
    $("theme").setAttribute("aria-pressed", String(dark));
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = dark ? "#0E2356" : "#F1F7F0";
    renderer.updateTheme();
  }
  $("theme").onclick = () => setTheme(document.body.dataset.theme !== "dark");

  // =========================================================================
  // One-Click PNG Export
  // =========================================================================
  function triggerExportCard() {
    let title = "数学星图 · 全景";
    let subtitle;
    const badges = [];
    if (activeEvolution) {
      title = activeEvolution.title;
      subtitle = "跨学段未来进化星路 · " + activeEvolution.ids.length + " 阶";
      badges.push("未来进化链", activeEvolution.ids.length + " 阶");
    } else if (activeGrade) {
      title = activeGrade.label;
      subtitle = `核心 ${activeGrade.counts.semester} 项 · 前置 ${activeGrade.counts.prereq} · 延伸 ${activeGrade.counts.future}`;
      badges.push(activeGrade.label);
    } else if (active !== "math" && model.nodes.has(active)) {
      const n = model.nodes.get(active);
      title = n.name;
      subtitle = [stageName(n), domainName(n), n.nameEn].filter(Boolean).join(" · ") || subtitle;
      if (shortStage(n)) badges.push(shortStage(n));
      if (domainName(n)) badges.push(domainName(n));
    } else {
      badges.push("10 大数学星域", "全学段");
    }
    try {
      renderer.exportCard({title, subtitle, badges});
      showToast("已导出星图名片 PNG");
    } catch (error) {
      report(error, "名片导出失败，请稍后重试。");
    }
  }
  $("export-card").onclick = triggerExportCard;

  // =========================================================================
  // Bootstrap
  // =========================================================================
  setTheme(true);
  currentNode(model.nodes.get("math"), false, false);
  renderMap(true);

  model.loadResearch().then(async () => {
    graph.seedResearch();
    renderMap(false);
    const requestedGrade = url.searchParams.get("grade");
    const requestedStage = url.searchParams.get("stage");
    const requestedNode = url.searchParams.get("node");
    const requestedView = url.searchParams.get("view");
    const requestedTour = url.searchParams.get("tour");
    const evolution = url.searchParams.get("evolution");
    const route = url.searchParams.get("route");
    if (route) {
      let ids;
      try { ids = JSON.parse(route); } catch {}
      if (Array.isArray(ids) && ids.length >= 2 && ids.every(id => typeof id === "string")) {
        setInspector(true, "path");
        await runPresetPath(ids[0], ids.at(-1), route);
      } else showToast("无法识别这条路线。");
    } else if (evolution) {
      if (await model.prepare(evolution)) await launchEvolution(evolution);
      else showToast("未找到这条星路。");
    } else if (requestedGrade && info[requestedGrade]) {
      $("grade").value = requestedGrade;
      applyGrade(requestedGrade);
    } else if (requestedTour !== null && TOURS[Number(requestedTour)]) {
      startTour(Number(requestedTour));
    } else if (requestedNode) {
      navigate(requestedNode, ["overview", "branch", "local"].includes(requestedView) ? requestedView : requestedNode.startsWith("d:") ? "branch" : "local", false);
    } else if (requestedStage && Object.hasOwn(model.stages, requestedStage)) {
      fields.stage.value = requestedStage;
      changeFilters();
    }
    if (url.searchParams.has("q")) { query.value = url.searchParams.get("q"); search(); }
  }).catch(error => report(error, "研究方向暂时无法载入。"));
})();

(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R05 = {
    galaxy: "R05",
    entries: {
      "实分析与复分析": {
        en: "Real and Complex Analysis",
        msc: "28-XX / 30-XX / 32-XX",
        summary: "实分析通过测度、Lebesgue 积分与函数空间为现代概率、PDE 和泛函分析奠基；复分析与多复变则以解析刚性、拟共形映射和复动力系统揭示低维几何与数论的深层结构。",
        coreObjects: ["测度论与 Lebesgue 积分", "单复变与多复变全纯几何", "复动力系统与 Mandelbrot 集", "调和/次调和势理论与拟共形映射"],
        undergradBridge: "由《数学分析》黎曼积分、一致收敛与《复变函数》柯西积分公式、留数定理直接向上衔接测度论与高维全纯分析。",
        keyPapers: [
          { title: "Real Analysis: Modern Techniques and Their Applications", authors: "Gerald B. Folland", year: 1999, note: "研究生实分析与测度论最精炼标准教材" },
          { title: "Complex Analysis (3rd ed.)", authors: "Lars V. Ahlfors", year: 1979, note: "几何与解析并重的单复变永恒经典" }
        ],
        externalLinks: [
          { label: "arXiv math.CA (Classical Analysis)", url: "https://arxiv.org/list/math.CA/recent" },
          { label: "arXiv math.CV (Complex Variables)", url: "https://arxiv.org/list/math.CV/recent" }
        ],
        openProblems: ["复动力系统中的 Mandelbrot 集局部连通性猜想（MLC）", "多复变中的 Jacobian 猜想与无界域 Bergman 核精细渐近"]
      },
      "高级实分析": {
        en: "Real Analysis",
        msc: "28-XX / 26-XX",
        summary: "以 σ-代数、Lebesgue 测度、控制收敛与 Radon–Nikodym 导数突破经典黎曼积分的局限，进而研究 Lp 空间、Sobolev 空间与函数精细微分性质。",
        coreObjects: ["Lebesgue 测度与积分三大收敛定理", "Fubini–Tonelli 与 Radon–Nikodym 定理", "Lebesgue 微分定理与有界变差函数", "Lp、BMO 与 Sobolev 函数空间"],
        undergradBridge: "以数学分析中的确界原理、黎曼函数间断点与一致收敛逐项积分为痛点入口，体悟测度论如何彻底打通极限与积分交换。",
        keyPapers: [
          { title: "Real Analysis: Measure Theory, Integration, and Hilbert Spaces", authors: "Elias M. Stein, Rami Shakarchi", year: 2005, note: "普林斯顿分析讲义第三卷，结构明快、直通现代调和分析" }
        ],
        externalLinks: [
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" },
          { label: "arXiv math.FA", url: "https://arxiv.org/list/math.FA/recent" }
        ],
        openProblems: ["高维 Kakeya 集与 Besicovitch 集 Hausdorff 维数猜想（实分析与调和分析交界核心）"]
      },
      "复分析": {
        en: "Complex Analysis",
        msc: "30-XX",
        summary: "探讨复平面与黎曼曲面上的全纯与亚纯函数，涵盖解析延拓、Nevanlinna 值分布、黎曼映射与单复变有理函数迭代的复动力系统。",
        coreObjects: ["Cauchy 积分理论与解析延拓", "Picard 定理与 Nevanlinna 值分布", "Fatou 集、Julia 集与重整化", "黎曼曲面与单值化定理"],
        undergradBridge: "以本科柯西–黎曼方程、柯西积分公式、刘维尔定理与 Laurent 级数为基础，深入单值化与复迭代动力学。",
        keyPapers: [
          { title: "Dynamics in One Complex Variable (3rd ed.)", authors: "John Milnor", year: 2006, note: "复动力系统最优雅清晰的入门专著" }
        ],
        externalLinks: [
          { label: "arXiv math.CV", url: "https://arxiv.org/list/math.CV/recent" },
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["Mandelbrot 集局部连通性（MLC 猜想）与二次多项式双曲性稠密猜想"]
      },
      "多复变与复空间": {
        en: "Several Complex Variables and Complex Spaces",
        msc: "32-XX",
        summary: "高维复空间 Cⁿ 中的全纯函数呈现出与单复变截然不同的全局刚性（如 Hartogs 延拓现象与拟凸性），并借助 Hörmander ∂̄ L² 估计与多重次调和函数连接复代数几何。",
        coreObjects: ["Hartogs 延拓与全纯域（拟凸性）", "Hörmander ∂̄-算子 L² 存在定理", "Ohsawa–Takegoshi L² 延拓定理", "复解析空间与 Stein 流形"],
        undergradBridge: "对比一维柯西–黎曼方程与高维超定方程组 ∂̄u = f，理解为何 n ≥ 2 时孤立奇点自动可去。",
        keyPapers: [
          { title: "An Introduction to Complex Analysis in Several Variables", authors: "Lars Hörmander", year: 1990, note: "以 PDE L² 方法革新多复变研究的经典名著" }
        ],
        externalLinks: [
          { label: "arXiv math.CV", url: "https://arxiv.org/list/math.CV/recent" }
        ],
        openProblems: ["高维无界或弱拟凸域上 ∂̄-Neumann 问题的正则性与 Bergman 核边界奇点分类"]
      },
      "势理论": {
        en: "Potential Theory",
        msc: "31-XX",
        summary: "围绕调和函数、次调和函数、容度（Capacity）、Green 函数与平衡测度研究椭圆方程解的边界行为，并与布朗运动及随机矩阵平衡测度紧密交织。",
        coreObjects: ["调和与次调和函数极值原理", "Perron 方法与 Wiener 边界正则性判据", "牛顿/对数势与能量最小化平衡测度", "复多势理论与 Monge–Ampère 算子"],
        undergradBridge: "从复变中的调和函数均值性质、最大模原理和物理中的静电场 Green 函数出发。",
        keyPapers: [
          { title: "Potential Theory in the Complex Plane", authors: "Thomas Ransford", year: 1995, note: "精炼透彻的平面势理论研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv math.CV", url: "https://arxiv.org/list/math.CV/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["高维非线性与非局部（分数阶 Laplace）势理论的精细边界容度刻画"]
      },
      "几何函数论": {
        en: "Geometric Function Theory",
        msc: "30C",
        summary: "研究共形映射、单叶函数与拟共形映射的畸变、面积与系数界，是 Teichmüller 空间理论、低维双曲几何与随机 SLE 曲线的核心解析工具。",
        coreObjects: ["黎曼映射与边界 Carathéodory 对应", "Bieberbach 猜想（de Branges 定理）与 Koebe 1/4 定理", "Beltrami 方程与拟共形形变", "Loewner 演化方程与极值长度"],
        undergradBridge: "以复变保角映射、Schwarz 引理与分式线性变换为起点，进一步放松保角条件至有界畸变的拟共形映射。",
        keyPapers: [
          { title: "Lectures on Quasiconformal Mappings (2nd ed.)", authors: "Lars V. Ahlfors", year: 2006, note: "拟共形映射与 Teichmüller 空间短小精悍的经典" }
        ],
        externalLinks: [
          { label: "arXiv math.CV", url: "https://arxiv.org/list/math.CV/recent" }
        ],
        openProblems: ["平面拟共形映射的精确 Lp 可积指数与 Iwaniec 拟正则映射畸变猜想"]
      },
      "测度论": {
        en: "Measure Theory",
        msc: "28A",
        summary: "通过 σ-代数与可数可加集函数为一般空间上的子集赋予严格大小，是 Lebesgue 积分、现代公理化概率论（Kolmogorov）与遍历理论的共同地基。",
        coreObjects: ["Carathéodory 外测度扩张定理", "Borel 与 Lebesgue 可测集", "符号测度与 Radon–Nikodym 分解", "Hausdorff 分形测度与乘积测度"],
        undergradBridge: "直接衔接《数学分析》实数完备性与黎曼可积准则，解决“有理数指示函数为何不可黎曼积分”的根源问题。",
        keyPapers: [
          { title: "Measure Theory", authors: "Paul R. Halmos", year: 1950, note: "测度论经典奠基教材" }
        ],
        externalLinks: [
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" },
          { label: "Lean 4 Mathlib · MeasureTheory", url: "https://leanprover-community.github.io/mathlib4_docs/Mathlib/MeasureTheory.html" }
        ],
        openProblems: ["非加倍度量空间与无穷维路径空间上的精细测度微分与正则性理论"]
      },
      "Lebesgue 积分": {
        en: "Lebesgue Integration",
        msc: "28A25",
        summary: "按函数值域水平层划分并结合测度求和定义积分，带来单调收敛、Fatou 引理与控制收敛三大极限交换利器，使 Lp 空间成为完备 Banach 空间。",
        coreObjects: ["简单函数逼近与可测函数积分", "单调收敛与控制收敛定理（DCT）", "Fubini–Tonelli 累次积分交换", "Lp 空间完备性（Riesz–Fischer 定理）"],
        undergradBridge: "对比《数学分析》定积分与一致收敛逐项积分，理解“控制函数 + 几乎处处收敛”为何远胜一致收敛条件。",
        keyPapers: [
          { title: "Real and Complex Analysis (3rd ed.)", authors: "Walter Rudin", year: 1987, note: "“Big Rudin”，将实分析与复分析融为一体的经典名著" }
        ],
        externalLinks: [
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" }
        ],
        openProblems: ["非光滑度量测度空间（RCD 空间）上微积分基本定理与散度定理的最弱正则条件"]
      },
      "复动力系统": {
        en: "Complex Dynamics",
        msc: "37F",
        summary: "研究全纯映射（多项式、有理函数及超越整函数）在黎曼球面与 Cⁿ 上的迭代演化，产生 Julia 集、Mandelbrot 集、拟共形手术与重整化理论等深刻几何结构。",
        coreObjects: ["Fatou 集与 Julia 集二分法", "Sullivan 非游荡域定理", "Yoccoz 拼图与重整化理论", "高维 Hénon 映射与多复变动力学"],
        undergradBridge: "只需掌握单复变全纯映射、正规族（Montel 定理）与牛顿迭代法，即可进入 Julia 集与 Mandelbrot 集研究。",
        keyPapers: [
          { title: "Quasiconformal Homeomorphisms and Dynamics I", authors: "Dennis Sullivan", year: 1985, note: "将拟共形映射引入复动力系统并证明无游荡域定理的经典论文" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["Mandelbrot 集局部连通性猜想（MLC）与有理映射参数空间中双曲映射稠密性"]
      },
      "拟共形映射": {
        en: "Quasiconformal Mappings",
        msc: "30C62",
        summary: "把无穷小圆映为离心率一致有界的无穷小椭圆的同胚，通过可测黎曼映射定理提供极强的柔性形变工具，贯通 Teichmüller 理论、复动力学与双曲三维流形刚性。",
        coreObjects: ["复伸张系数与 Beltrami 微分方程", "Ahlfors–Bers 可测黎曼映射定理", "拟对称边界同胚与 Teichmüller 度量", "高维 Mostow 刚性中的拟共形边界映射"],
        undergradBridge: "由共形映射（伸张系数 μ=0）自然放松到 ||μ||_∞ < 1 的椭圆 PDE 求解问题。",
        keyPapers: [
          { title: "Elliptic Partial Differential Equations and Quasiconformal Mappings in the Plane", authors: "K. Astala, T. Iwaniec, G. Martin", year: 2009, note: "平面拟共形映射与椭圆 PDE 现代权威巨著" }
        ],
        externalLinks: [
          { label: "arXiv math.CV", url: "https://arxiv.org/list/math.CV/recent" }
        ],
        openProblems: ["高维（n ≥ 3）拟正则映射与有限畸变映射的精细分支集结构理论"]
      }
    },
    meta: {
      "实变量函数理论": ["Theory of Functions of a Real Variable", "26A", "研究实函数的可微性、有界变差、绝对连续性与微积分基本定理的精确边界。"],
      "函数空间": ["Function Spaces", "46E", "系统研究 Lp、Hardy、BMO、Besov、Triebel–Lizorkin 与 Sobolev 空间的嵌入与插值。"],
      "点态收敛": ["Pointwise Convergence", "28A20", "研究函数列逐点收敛与几乎处处收敛、Egorov 定理及傅里叶级数 Carleson 收敛定理。"],
      "一致收敛": ["Uniform Convergence", "40A30", "刻画函数列在上确界范数下的一致逼近及 Arzelà–Ascoli 紧性判据。"],
      "几乎处处收敛": ["Almost Everywhere Convergence", "28A20", "允许在零测集上失效的收敛概念，与依测度收敛和 Lp 收敛共同构成现代分析基石。"],
      "微分理论": ["Differentiation Theory", "28A15", "探讨 Lebesgue 微分定理、Rademacher 几乎处处可微定理与度量空间上的微商。"],
      "实分析中的奇异现象": ["Singular Phenomena in Real Analysis", "26A27", "构造处处连续处处不可微函数、奇异测度与 Cantor–Lebesgue 阶梯以检验定理边界。"],
      "单复变函数论": ["One Complex Variable", "30-XX", "研究复平面与黎曼曲面上的全纯/亚纯函数、解析延拓、共形映射与值分布。"],
      "多复变函数论": ["Several Complex Variables", "32A", "探讨高维复空间 Cⁿ 中的全纯延拓、拟凸域、Bergman 核与 ∂̄ 方程。"],
      "解析延拓": ["Analytic Continuation", "30B40", "借助幂级数链、单值性定理与黎曼曲面将局部全纯函数延拓至最大自然定义域。"],
      "亚纯函数": ["Meromorphic Functions", "30D30", "除孤立极点外处处全纯的函数，研究 Mittag-Leffler 展开与黎曼球面上的有理刻画。"],
      "Nevanlinna 理论": ["Nevanlinna Theory", "30D35", "通过特征函数与亏量关系定量推广 Picard 定理，并与丢番图逼近形成 Vojta 深层类比。"],
      "复几何函数论": ["Complex Geometric Function Theory", "30C", "研究全纯映射下的双曲度量收缩、区域几何形状与极值问题。"],
      "多复变量的全纯函数": ["Holomorphic Functions of Several Variables", "32A10", "满足多变量 Cauchy–Riemann 方程组的函数，展现 Hartogs 延拓等高维刚性现象。"],
      "复解析空间": ["Complex Analytic Spaces", "32C15", "允许奇点的局部全纯方程零点空间，是复流形与代数概形的解析桥梁。"],
      "复流形": ["Complex Manifolds", "32Q", "具有全纯转移函数的光滑流形，承载 Dolbeault 上同调与 Kähler 几何结构。"],
      "复几何": ["Complex Geometry", "32Q", "综合多复变分析、微分几何与代数几何研究复流形的度量、向量丛与曲率。"],
      "复分析中的偏微分方法": ["PDE Methods in Complex Analysis", "32W", "以 ∂̄-方程、∂̄-Neumann 问题与复 Monge–Ampère 方程解决多复变整体存在性问题。"],
      "Green 函数": ["Green's Functions", "31A05", "Laplace 或椭圆算子的基本解，用于通过边界积分表示边值问题解与刻画区域几何。"],
      "势能理论": ["Classical Potential Theory", "31B", "以牛顿核、能量积分与容度刻画高维空间中平衡分布与静电/引力势场。"],
      "椭圆方程中的势理论": ["Nonlinear Potential Theory for Elliptic PDEs", "31C45", "将调和势、容度与 Wolff 势推广至 p-Laplace 等非线性椭圆方程正则性分析。"],
      "共形映射": ["Conformal Mappings", "30C20", "保持角度与定向的双全纯映射，在流体二维势流、格点统计物理与黎曼曲面中核心应用。"],
      "几何函数理论": ["Geometric Function Theory", "30C", "研究单叶、多叶及星形/凸形全纯映射的系数估计与几何覆盖定理。"],
      "几何不等式": ["Geometric Inequalities in Complex Analysis", "30C75", "利用极值长度、对称化与模不变量建立共形半径、面积与容度的精确尖锐界。"],
      "支配收敛": ["Dominated Convergence", "28A25", "由可积控制函数保证几乎处处收敛函数列的积分与极限可交换的核心定理。"]
    }
  };
})();

Object.assign(window.AtlasResearchShards.R05.entries, {
  "一致收敛": {
    "en": "Uniform Convergence",
    "msc": "40A30",
    "summary": "在固定度量与定义域上，用最大误差追踪函数列，研究极限何时保持连续性以及函数族何时有一致收敛子列。",
    "coreObjects": [
      "上确界范数",
      "一致柯西条件",
      "等度连续函数族"
    ],
    "undergradBridge": "从数分中逐点与一致的量词次序入手，随后比较一致收敛与依测度收敛的误差指标。",
    "keyPapers": [
      {
        "title": "Real Analysis: Measure Theory, Integration, and Hilbert Spaces",
        "authors": "Elias M. Stein、Rami Shakarchi",
        "year": 2005,
        "url": "https://press.princeton.edu/books/ebook/9781400835560/real-analysis",
        "note": "结合函数空间的范数语言与紧性要求。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "闭区间上给定一族分段线性函数，斜率统一有界且都经过同一点，这怎样帮助抽取一致收敛子列？"
    ]
  },
  "几乎处处收敛": {
    "en": "Almost Everywhere Convergence",
    "msc": "28A20",
    "summary": "测度零的例外集外允许逐点收敛。需区分所有项共用一个零集，以及误差超过阈值的集合随时间变化两种描述。",
    "coreObjects": [
      "零测集",
      "尾并与下极限",
      "Egorov 定理",
      "依测度趋同"
    ],
    "undergradBridge": "从测度从上连续出发，构造移动坏集合；在有限测度时用 Egorov 定理把小例外集剩余部分升级为一致趋近。",
    "keyPapers": [
      {
        "title": "Measure and Integration",
        "authors": "Jeff Viaclovsky",
        "year": 2003,
        "url": "https://ocw.mit.edu/courses/18-125-measure-and-integration-fall-2003/pages/lecture-notes/",
        "note": "从几乎处处、依测度和积分控制的三种量词次序比较。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "实轴上单位区间不断右移时，为何每一点最终稳定，却无法通过去掉有限测度集合得到一致趋近零？"
    ]
  },
  "微分理论": {
    "en": "Differentiation Theory",
    "msc": "26A24",
    "summary": "研究实函数的局部可微性以及导数恢复整体函数所需的假设。分布导数允许将尖点与跳跃的差异编码。",
    "coreObjects": [
      "差商",
      "Lebesgue 点",
      "绝对连续性",
      "分布导数"
    ],
    "undergradBridge": "从微积分基本定理转到绝对连续函数，用 Cantor 函数检验有界变差和绝对连续的区别。",
    "keyPapers": [
      {
        "title": "Real Analysis: Measure Theory, Integration, and Hilbert Spaces",
        "authors": "Elias M. Stein、Rami Shakarchi",
        "year": 2005,
        "url": "https://press.princeton.edu/books/ebook/9781400835560/real-analysis",
        "note": "查看 Euclidean differentiation 一节，再比较经典导数与平均误差。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "分别把折线、阶跃和 Cantor 函数的导数理解成函数或测度，三个例子各有哪些成分？"
    ]
  },
  "函数空间": {
    "en": "Function Spaces",
    "msc": "46E30",
    "summary": "把函数作为空间中的点，依据研究目标选择范数或拓扑，从而研究稠密性、完备性、对偶与算子。",
    "coreObjects": [
      "Lᵖ 等价类",
      "正交投影",
      "函数空间范数",
      "稠密子集"
    ],
    "undergradBridge": "先用黎曼积分的平方平均误差理解 L²，再用零测等价类和 Riesz–Fischer 补全范数结构。",
    "keyPapers": [
      {
        "title": "Real Analysis: Measure Theory, Integration, and Hilbert Spaces",
        "authors": "Elias M. Stein、Rami Shakarchi",
        "year": 2005,
        "url": "https://press.princeton.edu/books/ebook/9781400835560/real-analysis",
        "note": "由测度与积分过渡至 Hilbert 空间。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "只在一个点改变函数值，哪些范数会改变？这如何解释连续函数空间与 L² 的元素不同？"
    ]
  },
  "实分析中的奇异现象": {
    "en": "Singular Phenomena in Real Analysis",
    "msc": "26A30",
    "summary": "比较不同正则性之间的临界例子。零测集、稠密集和不连续集是彼此独立的性质，反例能定位正确假设。",
    "coreObjects": [
      "Cantor 型集合",
      "奇异分布函数",
      "移动尖峰",
      "无处连续"
    ],
    "undergradBridge": "先算 Cantor 集的测度，再研究它支持的非原子概率测度；区分测度的绝对连续与函数绝对连续。",
    "keyPapers": [
      {
        "title": "Real Analysis: Measure Theory, Integration, and Hilbert Spaces",
        "authors": "Elias M. Stein、Rami Shakarchi",
        "year": 2005,
        "url": "https://press.princeton.edu/books/ebook/9781400835560/real-analysis",
        "note": "比较 Lebesgue 测度与由分布函数导出的不同测度。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "能否让概率分布集中在零长度的集合上，同时令每个单点的概率都为零？思考 Cantor 分布。"
    ]
  },
  "Green 函数": {
    "en": "Green’s Functions",
    "msc": "31A10",
    "summary": "在指定边界条件下求椭圆算子的逆核。自由空间基本解描述集中源的响应，附加调和校正后可满足边界。",
    "coreObjects": [
      "基本解",
      "调和校正",
      "镜像法",
      "Dirichlet 边界"
    ],
    "undergradBridge": "先从 Poisson 方程的变号约定推导基本解，再以半空间镜像检验边界抵消。",
    "keyPapers": [
      {
        "title": "Introduction to Partial Differential Equations",
        "authors": "Jared Speck",
        "year": 2011,
        "url": "https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/pages/lecture-notes/",
        "note": "对照 Laplace 算子的基本解和有边界的表示公式。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "上半平面把点源映到边界另一侧时，零 Dirichlet 和零 Neumann 分别应当配同号还是异号的镜像？"
    ]
  }
});


// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R05.seminars = [
  ["实变量函数理论","高级实分析","变差","绝对连续","几乎处处导数能否恢复每个连续单调函数？"],
  ["点态收敛","高级实分析","逐点极限","一致误差","幂函数列在单位闭区间的误差集中在哪里？"],
  ["单复变函数论","复分析","全纯函数","积分核","边界积分为何能决定盘内各阶导数？"],
  ["多复变函数论","复分析","多圆盘","Hartogs 现象","为什么孤立奇点与一元情形不同？"],
  ["解析延拓","复分析","函数芽","单值性","绕原点一周后对数函数芽怎样变化？"],
  ["亚纯函数","复分析","极点","主部","怎样消去有限个指定极点的主要部？"],
  ["Nevanlinna 理论","复分析","计数函数","邻近函数","函数接近一个值与实际取到它如何分别计量？"],
  ["复几何函数论","复分析","单叶函数","畸变","固定原点的归一化怎样限制像域大小？"],
  ["多复变量的全纯函数","多复变与复空间","多重指标","幂级数","交换展开变量的顺序需要哪些收敛条件？"],
  ["复解析空间","多复变与复空间","解析集","结构层","函数芽怎样区分同一零集上的不同重数结构？"],
  ["复流形","多复变与复空间","复坐标卡","全纯转移","共轭变换为什么通常不保持复结构？"],
  ["复几何","多复变与复空间","全纯丛","曲率形式","局部度量如何给出全局上同调类？"],
  ["复分析中的偏微分方法","多复变与复空间","非齐次 Cauchy–Riemann 方程","积分解","局部可解与整体可解之间有何障碍？"],
  ["势能理论","势理论","对数势","容量","均匀圆周电荷在圆内部的势如何变化？"],
  ["椭圆方程中的势理论","势理论","Green 核","调和测度","边界数据对内点的影响怎样随位置变化？"],
  ["共形映射","几何函数论","保角性","局部尺度","导数为零时角度为什么可能改变？"],
  ["几何函数理论","几何函数论","单叶映射","系数估计","归一化后第二个系数怎样记录几何偏斜？"],
  ["几何不等式","几何函数论","模长","极值长度","矩形长宽比如何控制连接对边的曲线族？"],
  ["支配收敛","Lebesgue 积分","可积控制函数","逐点极限","不断向原点收缩的尖峰为何可能没有共同可积上界？"]
];

(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R03 = {
    galaxy: "R03",
    entries: {
      "数论": {
        en: "Number Theory",
        msc: "11-XX",
        summary: "研究整数、素数、丢番图方程与算术对称性，当代数论已全面汇入 Langlands 纲领、p 进几何（Perfectoid/凝聚数学）、有界素数间隔与算术统计的宏大交响。",
        coreObjects: ["Riemann ζ 函数与一般 L 函数", "代数数域与 Galois 表示", "模形式、自守表示与 Langlands 对应", "椭圆曲线、p 进几何与有理点"],
        undergradBridge: "由《初等数论》的整除、同余、二次互反律、连分数与素数计数界出发，分别进入解析数论（复分析）、代数数论（抽象代数）与算术几何。",
        keyPapers: [
          { title: "Analytic Number Theory", authors: "Henryk Iwaniec, Emmanuel Kowalski", year: 2004, note: "解析数论、筛法与 L 函数现代权威专著" },
          { title: "Algebraic Number Theory", authors: "Jürgen Neukirch", year: 1999, note: "从数域整数环到类域论与 Arakelov 观点的经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.NT (Number Theory)", url: "https://arxiv.org/list/math.NT/recent" },
          { label: "LMFDB (L-函数与模形式数据库)", url: "https://www.lmfdb.org/" },
          { label: "Clay Millennium · Riemann & BSD", url: "https://www.claymath.org/millennium-problems/" }
        ],
        openProblems: ["黎曼猜想（Riemann Hypothesis）与广义黎曼猜想（GRH）", "Birch–Swinnerton-Dyer（BSD）猜想", "Langlands 函子性猜想与几何化局部/整体 Langlands"]
      },
      "初等与解析数论": {
        en: "Elementary and Analytic Number Theory",
        msc: "11N / 11M",
        summary: "借助复分析、调和分析、筛法与指数和估计研究素数分布、加性方程解数以及 L 函数零点统计规律。",
        coreObjects: ["素数定理与零点自由区域", "Selberg/Maynard 筛法", "Dirichlet 与自守 L 函数", "Hardy–Littlewood 圆法与指数和"],
        undergradBridge: "从切比雪夫素数界、欧拉乘积与复变留数定理起步，学习 Perron 公式与 Dirichlet 级数解析延拓。",
        keyPapers: [
          { title: "Multiplicative Number Theory I: Classical Theory", authors: "Hugh L. Montgomery, Robert C. Vaughan", year: 2006, note: "解析数论精炼严谨的研究生教材" },
          { title: "Small Gaps Between Primes", authors: "James Maynard", year: 2015, note: "改进有界素数间隔并获菲尔兹奖的里程碑论文（Annals）" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["孪生素数猜想与哥德巴赫猜想", "Lindelöf 猜想及 L 函数子凸性（Subconvexity）最优指数"]
      },
      "代数数论": {
        en: "Algebraic Number Theory",
        msc: "11R / 11S",
        summary: "把整数环推广至代数数域与局部域，通过理想类群、单位群、分歧理论、类域论和 Galois 表示刻画数域扩张的算术法则。",
        coreObjects: ["Dedekind 整环与理想类群", "Dirichlet 单位定理与局部域", "局部与整体类域论（Artin 互反律）", "Iwasawa 理论与 p 进 L 函数"],
        undergradBridge: "由唯一分解整环、高斯整数环 Z[i]、二次互反律与中国剩余定理过渡到域扩张、Galois 群与赋值理论。",
        keyPapers: [
          { title: "Local Fields", authors: "Jean-Pierre Serre", year: 1979, note: "GTM 67，局部域、分歧群与局部类域论不朽名著" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" },
          { label: "LMFDB · Number Fields", url: "https://www.lmfdb.org/NumberField/" }
        ],
        openProblems: ["非阿贝尔数域扩张的显式类域论（Hilbert 第十二问题推广）", "Vandiver 猜想与一般数域类群 Cohen–Lenstra 启发式分布证明"]
      },
      "丢番图几何与丢番图方程": {
        en: "Diophantine Geometry and Equations",
        msc: "11D / 11G",
        summary: "用代数簇的亏格、高度函数与 Arakelov 几何控制多项式方程的有理点与整点集，标志性成果包括 Faltings（Mordell）定理、Wiles 费马大定理与 Chabauty–Kim 非阿贝尔方法。",
        coreObjects: ["Weil 与 Néron–Tate 高度函数", "Mordell–Weil 定理与 Faltings 定理", "局部-整体原则与 Brauer–Manin 障碍", "算术动力系统与高度极小性"],
        undergradBridge: "从一次不定方程、佩尔方程、三元二次型判据与连分数逼近进入椭圆曲线群律与射影高度。",
        keyPapers: [
          { title: "Diophantine Geometry: An Introduction", authors: "Marc Hindry, Joseph H. Silverman", year: 2000, note: "GTM 201，全面覆盖 Mordell–Weil、Roth 与 Faltings 定理" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["abc 猜想（Masser–Oesterlé）的公认无争议证明", "有效 Faltings 定理（给出一般高亏格曲线有理点高度的显式可计算上界）"]
      },
      "加性与组合数论": {
        en: "Additive and Combinatorial Number Theory",
        msc: "11B / 11P",
        summary: "研究整数集在加法与乘法结构之间的张力（和集、乘加现象、等差数列），融合傅里叶分析、遍历论与多项式方法（如 Green–Tao 定理、多项式 Freiman–Ruzsa 猜想解决）。",
        coreObjects: ["Freiman–Ruzsa 逆和集定理", "Szemerédi 定理与 Gowers 一致性范数", "Green–Tao 素数等差数列定理", "Erdős–Szemerédi 乘加问题"],
        undergradBridge: "从整数拆分、同余类、鸽巢原理与有限群傅里叶变换出发，进入和集基数不等式与圆法。",
        keyPapers: [
          { title: "Additive Combinatorics", authors: "Terence Tao, Van H. Vu", year: 2006, note: "现代加性组合学权威教材" },
          { title: "On a Conjecture of Marton", authors: "W. T. Gowers, B. Green, F. Manners, T. Tao", year: 2023, note: "突破性证明有限特征多项式 Freiman–Ruzsa（PFR）猜想并在 Lean 4 同步形式化" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" },
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["Erdős 关于倒数和发散集必含任意长等差数列的猜想", "整数集乘加问题最优指数 max(|A+A|, |A·A|) ≫ |A|^(2-ε)"]
      },
      "超越数论": {
        en: "Transcendental Number Theory",
        msc: "11J",
        summary: "判定自然常数与特殊函数值的无理性、超越性与代数独立性，借助 Baker 对数线性形式、子空间定理与周期（Periods）理论连接丢番图方程与动机几何。",
        coreObjects: ["Lindemann–Weierstrass 与 Gelfond–Schneider 定理", "Baker 对数线性形式下界", "Schmidt 子空间定理", "Kontsevich–Zagier 周期理论"],
        undergradBridge: "由 e 与 π 的无理性/超越性证明及连分数逼近起步，学习辅助多项式构造与 Siegel 引理。",
        keyPapers: [
          { title: "Transcendental Number Theory", authors: "Alan Baker", year: 1975, note: "菲尔兹奖得主经典专著" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["Schanuel 猜想（涵盖 e+π、e·π、e^π 等的代数独立性）", "欧拉常数 γ 的无理性与奇数 ζ(5), ζ(7) 的无理性"]
      },
      "模形式与自守形式": {
        en: "Modular and Automorphic Forms",
        msc: "11F",
        summary: "上半平面或约化群对称空间上的高度对称解析/代数对象，其 Fourier 系数编码着深层算术信息，是证明费马大定理与构建 Langlands 纲领的核心桥梁。",
        coreObjects: ["Hecke 算子与新形式（Newforms）", "阿代尔群上的自守表示", "模曲线与 Shimura 簇", "模性提升定理与 Langlands 对应"],
        undergradBridge: "从复变全纯函数、SL(2,Z) 群作用与傅里叶展开出发，先掌握权 k 全纯模形式与 Eisenstein 级数。",
        keyPapers: [
          { title: "A First Course in Modular Forms", authors: "Fred Diamond, Jerry Shurman", year: 2005, note: "GTM 228，从经典模形式直达模性定理的极佳入门" }
        ],
        externalLinks: [
          { label: "LMFDB · Modular Forms", url: "https://www.lmfdb.org/ModularForm/" },
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["一般数域上非正则权 Galois 表示的 Fontaine–Mazur 与模性提升猜想", "Ramanujan–Petersson 广义界猜想"]
      },
      "算术几何": {
        en: "Arithmetic Geometry",
        msc: "14G",
        summary: "以概形、étale 上同调、p 进几何与 Arakelov 理论研究定义在整数环或有限域上的代数簇，汇集了当今纯数学最具活力的核心工具链。",
        coreObjects: ["椭圆曲线与阿贝尔簇", "étale 上同调与 Weil 猜想", "Perfectoid 空间与 Fargues–Fontaine 曲线", "Motives 与算术统计"],
        undergradBridge: "在具备抽象代数、复变函数与初等数论基础后，依次补齐交换代数、概形基础与椭圆曲线算术。",
        keyPapers: [
          { title: "The Arithmetic of Elliptic Curves (2nd ed.)", authors: "Joseph H. Silverman", year: 2009, note: "GTM 106，算术几何最广受欢迎的入口经典" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "Stacks Project", url: "https://stacks.math.columbia.edu/" }
        ],
        openProblems: ["Birch–Swinnerton-Dyer（BSD）猜想（尤其解析秩 ≥ 2 情形）", "Tate 猜想与一般光滑射影簇上代数圈的动机标准猜想"]
      },
      "Langlands 纲领": {
        en: "Langlands Program",
        msc: "11R39 / 22E55",
        summary: "现代数论与表示论的大一统蓝图，预言数域 Galois 群的算术表示与约化群的自守表示之间存在深刻对偶，并通过 L 函数与迹公式贯通数论、代数几何与数学物理。",
        coreObjects: ["局部与整体 Langlands 对应", "Langlands 对偶群与 L-参数", "Arthur–Selberg 迹公式与基本引理", "Fargues–Scholze 几何化局部 Langlands"],
        undergradBridge: "沿“二次互反律 → 类域论（GL₁ 的 Langlands）→ 椭圆曲线模性定理（GL₂ 的 Langlands）→ 一般约化群”逐级进入。",
        keyPapers: [
          { title: "Problems in the Theory of Automorphic Forms", authors: "Robert P. Langlands", year: 1970, note: "提出朗兰兹函子性纲领的奠基文献" },
          { title: "Geometrization of the Local Langlands Correspondence", authors: "Laurent Fargues, Peter Scholze", year: 2021, note: "以 Fargues–Fontaine 曲线推进局部 Langlands 几何化的划时代工作" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" },
          { label: "arXiv math.RT", url: "https://arxiv.org/list/math.RT/recent" }
        ],
        openProblems: ["一般约化群的整体 Langlands 函子性猜想与 Artin L 函数全纯性", "相对 Langlands 纲领（Ben-Zvi–Sakellaridis–Venkatesh 周期对偶）"]
      },
      "几何 Langlands 纲领": {
        en: "Geometric Langlands Program",
        msc: "14D24 / 22E57",
        summary: "把数论中的自守形式与 Galois 表示对偶转译到代数曲线 C 上，建立 G-丛模叠 Bun_G 上的 D-模范畴与对偶群局部系统模叠上的凝聚层范畴之间的等价（2024 年 Gaitsgory–Raskin 等九人团队给出无分歧情形完整证明）。",
        coreObjects: ["G-丛模叠 Bun_G 与 Hecke 特征层", "Whittaker 系数与导出代数几何", "Hitchin 纤维化与 S-对偶（Kapustin–Witten）", "局部分歧与量子几何 Langlands"],
        undergradBridge: "需先掌握代数曲线、向量丛模空间、导出范畴与 D-模基础，可从 Frenkel 面向研究生的几何 Langlands 导论切入。",
        keyPapers: [
          { title: "Proof of the Geometric Langlands Conjecture I–V", authors: "D. Gaitsgory, S. Raskin, D. Arinkin, D. Beraldo, L. Chen, J. Faergeman, K. Lin, N. Rozenblyum", year: 2024, note: "历时三十余年完成无分歧几何 Langlands 猜想证明的里程碑系列论文" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "nLab · Geometric Langlands", url: "https://ncatlab.org/nlab/show/geometric+Langlands+correspondence" }
        ],
        openProblems: ["带野性分歧（Wild Ramification）与有限特征域上的几何 Langlands 对应", "局部几何 Langlands 猜想与量子形变情形"]
      },
      "Perfectoid 空间": {
        en: "Perfectoid Spaces",
        msc: "14G45",
        summary: "由 Peter Scholze 于 2012 年创立的 p 进解析几何新基石，通过“倾斜等价（Tilting Equivalence）”在特征 0 混合特征空间与特征 p 等特征空间之间架起几何通道，直接催生了重量-单值化猜想突破、直和因子猜想解决与棱柱上同调。",
        coreObjects: ["Perfectoid 域与 Perfectoid 环", "倾斜函子 X ↦ X♭", "Huber 赋值空间（Adic Spaces）", "菱形（Diamonds）与 v-层"],
        undergradBridge: "由 p 进数 Q_p、有限域 Frobenius 自同态、局部环完备化与概形基础出发，学习 Huber 赋值空间。",
        keyPapers: [
          { title: "Perfectoid Spaces", authors: "Peter Scholze", year: 2012, note: "Publications Mathématiques de l'IHÉS 菲尔兹奖奠基论文" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["基于 Perfectoid 与棱柱上同调（Prismatic Cohomology）的重量-单值化猜想完全解决"]
      },
      "凝聚数学": {
        en: "Condensed Mathematics",
        msc: "18F20 / 46M20",
        summary: "由 Dustin Clausen 与 Peter Scholze 提出的新基础框架，用紧致 Hausdorff 空间范畴上的层（凝聚集合/凝聚阿贝尔群）替换传统拓扑空间，一举修复拓扑阿贝尔群不构成阿贝尔范畴的痼疾，并统一实/复/p 进解析几何。",
        coreObjects: ["凝聚集合与极端不连通集", "固态（Solid）模与液态（Liquid）向量空间", "解析环（Analytic Rings）", "六函子形式体系"],
        undergradBridge: "从点集拓扑的紧致性、泛函分析的拓扑向量空间与同调代数中的阿贝尔范畴正合性痛点切入。",
        keyPapers: [
          { title: "Lectures on Condensed Mathematics", authors: "Dustin Clausen, Peter Scholze", year: 2019, note: "凝聚数学核心讲义，其关键液态张量定理已由 Lean 团队形式化验证" }
        ],
        externalLinks: [
          { label: "nLab · Condensed Mathematics", url: "https://ncatlab.org/nlab/show/condensed+mathematics" },
          { label: "Lean Liquid Tensor Experiment", url: "https://leanprover-community.github.io/blog/posts/lte-final/" }
        ],
        openProblems: ["在凝聚/解析栈框架下将复解析几何、Arakelov 几何与 p 进几何彻底纳入同一六函子体系"]
      },
      "p 进 Hodge 理论": {
        en: "p-adic Hodge Theory",
        msc: "14F30",
        summary: "在 p 进局部域背景下建立 étale 上同调与 de Rham / 晶体上同调之间的比较同构，近年来因棱柱上同调（Prismatic Cohomology）的诞生实现了前所未有的概念大统一。",
        coreObjects: ["Fontaine 周期环（B_dR, B_cris, B_st）", "晶态与半稳定 Galois 表示", "棱柱上同调（Bhatt–Scholze）", "Hodge–Tate 分解"],
        undergradBridge: "以局部域、Galois 表示与复代数几何中的经典 Hodge 分解作为对照起点。",
        keyPapers: [
          { title: "Prisms and Prismatic Cohomology", authors: "Bhargav Bhatt, Peter Scholze", year: 2022, note: "Annals of Mathematics，统一几乎全部 p 进上同调理论的里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["非阿贝尔 p 进 Hodge 理论（p 进 Simpson 对应）的全局化与算术应用"]
      },
      "Fargues–Fontaine 曲线": {
        en: "Fargues–Fontaine Curve",
        msc: "14G45 / 11S37",
        summary: "对应于特征 p Perfectoid 域的“一维完整算术曲线”，神奇地把 p 进 Hodge 理论化为曲线上的向量丛分类，并通过丛模叠 Bun_G 成为几何化局部 Langlands 的核心载体。",
        coreObjects: ["无界/概形版 Fargues–Fontaine 曲线", "曲线上向量丛的 Harder–Narasimhan 分类", "p 进 shtukas 与局部 Shimura 簇", "Bun_G 上的 l-进层"],
        undergradBridge: "类比复射影直线 P¹ 上的 Grothendieck 向量丛分解定理，理解其在 p 进域上的深刻算术对应。",
        keyPapers: [
          { title: "Courbes et fibrés vectoriels en théorie de Hodge p-adique", authors: "Laurent Fargues, Jean-Marc Fontaine", year: 2018, note: "Astérisque 406，Fargues–Fontaine 曲线奠基专著" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["Fargues–Scholze 局部 Langlands 参数与经典 Harris–Taylor/Kaletha 构造在所有约化群上的完全一致性验证"]
      },
      "Motives 理论": {
        en: "Theory of Motives",
        msc: "14F42",
        summary: "Grothendieck 构想的“万有上同调理论”，试图把代数簇的 Betti、de Rham、étale 与晶体上同调全部统一为同一底层动机对象的不同实现，经 Voevodsky 导出动机范畴成为连接代数 K 理论与数论的核心桥梁。",
        coreObjects: ["纯动机与混合动机", "Voevodsky 动机上同调与 A¹-同伦", "Grothendieck 标准猜想", "Beilinson–Bloch–Kato 特殊值猜想"],
        undergradBridge: "先了解代数拓扑的奇异上同调与代数几何中的 Chow 环，再体会不同系数上同调为何总呈现相同的 Betti 数与权重。",
        keyPapers: [
          { title: "Cycles, Transfers, and Motivic Homology Theories", authors: "V. Voevodsky, A. Suslin, E. M. Friedlander", year: 2000, note: "导出动机上同调经典专著" }
        ],
        externalLinks: [
          { label: "nLab · Motive", url: "https://ncatlab.org/nlab/show/motive" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["Grothendieck 标准猜想与混合动机阿贝尔范畴的存在性（动机 t-结构构造）"]
      },
      "Berkovich 解析空间": {
        en: "Berkovich Analytic Spaces",
        msc: "14G22",
        summary: "通过非阿基米德赋范环上的乘性半范数谱，给原本完全不连通的 p 进几何空间赋予局部道路连通、局部紧的良好拓扑，成为热带几何骨架与非阿基米德动力系统的天然舞台。",
        coreObjects: ["Berkovich 谱与乘性半范数", "骨架（Skeleton）与热带化收缩", "非阿基米德势理论与动力学", "与 Huber 赋值空间的比较"],
        undergradBridge: "由 p 进绝对值与 Banach 代数的 Gelfand 极大理想谱概念过渡而来。",
        keyPapers: [
          { title: "Spectral Theory and Analytic Geometry over Non-Archimedean Fields", authors: "Vladimir G. Berkovich", year: 1990, note: "Berkovich 空间奠基专著" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["非阿基米德 Monge–Ampère 方程在一般高维 Calabi–Yau 退化上的正则性与 SYZ 镜像构造"]
      },
      "Riemann ζ 函数": {
        en: "Riemann Zeta Function",
        msc: "11M06",
        summary: "由欧拉乘积把自然数求和与全体素数相连、经黎曼解析延拓至整个复平面并满足函数方程的数论皇冠对象，其非平凡零点在临界线 Re(s)=1/2 上的分布精确定量地支配素数定理误差项。",
        coreObjects: ["欧拉乘积与解析延拓函数方程", "显式公式（素数计数 ↔ 零点振荡波）", "零点密度估计与临界线比例（Conrey/Pratt–Robles–Zaharescu–Zeindler）", "Montgomery–Odlyzko 零点间距与 GUE 随机矩阵关联"],
        undergradBridge: "由调和级数发散、p-级数收敛与复变亚纯函数留数积分直接进入解析数论最核心殿堂。",
        keyPapers: [
          { title: "The Theory of the Riemann Zeta-Function (2nd ed.)", authors: "E. C. Titchmarsh, D. R. Heath-Brown", year: 1986, note: "黎曼 ζ 函数理论百科式永恒经典" }
        ],
        externalLinks: [
          { label: "Clay Millennium · Riemann Hypothesis", url: "https://www.claymath.org/millennium-problems/riemann-hypothesis/" },
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["黎曼猜想（所有非平凡零点均位于临界线 Re(s) = 1/2 上）与简单零点猜想"]
      },
      "椭圆曲线": {
        en: "Elliptic Curves",
        msc: "11G05",
        summary: "亏格为 1 的带基点光滑三次平面曲线，其有理点集凭借弦切几何构成有限生成阿贝尔群（Mordell–Weil 定理），是连接模形式（费马大定理证明）、BSD 猜想与现代椭圆曲线密码（ECC）的超级枢纽。",
        coreObjects: ["Weierstrass 方程与弦切阿贝尔群律", "Mordell–Weil 有限生成定理与 Tate–Shafarevich 群", "Hasse–Weil L 函数与模性定理（Wiles / Breuil–Conrad–Diamond–Taylor）", "双线性配对与椭圆曲线密码学"],
        undergradBridge: "只需平面解析几何三次曲线交点与抽象代数群律即可直观构造椭圆曲线有理点加法。",
        keyPapers: [
          { title: "The Arithmetic of Elliptic Curves (2nd ed.)", authors: "Joseph H. Silverman", year: 2009, note: "GTM 106，椭圆曲线算术全球标准教材" }
        ],
        externalLinks: [
          { label: "LMFDB · Elliptic Curves", url: "https://www.lmfdb.org/EllipticCurve/Q/" },
          { label: "Clay Millennium · BSD Conjecture", url: "https://www.claymath.org/millennium-problems/birch-and-swinnerton-dyer-conjecture/" }
        ],
        openProblems: ["Birch–Swinnerton-Dyer（BSD）猜想与有理数域上椭圆曲线代数秩是否有界（Park–Poonen–Voight–Wood 启发式猜想）"]
      },
      "类域论": {
        en: "Class Field Theory",
        msc: "11R37",
        summary: "20 世纪前半叶代数数论的巅峰成就，以数域内部理想类群或伊代尔类群的商群精确分类其全部阿贝尔 Galois 扩张，并给出涵盖高斯二次互反律的普遍 Artin 互反律（即 GL₁ 情形的 Langlands 纲领）。",
        coreObjects: ["Artin 互反映射与局部-整体相容性", "Hilbert 类域与射线类域", "伊代尔（Idèles）与 Chevalley 拓扑表述", "Kronecker–Weber 定理与复乘（CM）显式构造"],
        undergradBridge: "由高斯二次互反律、分圆域 Q(ζ_n) 的 Galois 群与代数数域理想类群过渡而来。",
        keyPapers: [
          { title: "Class Field Theory", authors: "Emil Artin, John Tate", year: 1967, note: "以群上同调优雅构建类域论的经典名著" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["Hilbert 第十二问题：为一般数域（超越有理域与虚二次域）显式给出生成全部阿贝尔扩张的解析特殊值（Dasgupta–Kakde 近期全实域突破延续）"]
      },
      "模形式": {
        en: "Modular Forms",
        msc: "11F11",
        summary: "上半平面上在同余子群作用下呈现精确自守对称的全纯函数，其有限维空间结构与 Hecke 特征值串联了整数分拆、二次型表示数、椭圆曲线模性、8/24 维球堆积与魔群月光。",
        coreObjects: ["Eisenstein 级数、判别式 Δ 与尖点形式", "Hecke 算子与 Euler 乘积 L 函数", "模性提升（R=T 定理，Wiles–Taylor）", "p 进模形式、弱全纯模形式与模拟模形式"],
        undergradBridge: "从复变全纯函数、傅里叶 q-展开与矩阵群 SL(2,Z) 莫比乌斯变换起步。",
        keyPapers: [
          { title: "A First Course in Modular Forms", authors: "Fred Diamond, Jerry Shurman", year: 2005, note: "GTM 228，模形式标准研究生导论" }
        ],
        externalLinks: [
          { label: "LMFDB · Modular Forms", url: "https://www.lmfdb.org/ModularForm/" }
        ],
        openProblems: ["Maass 波形（非全纯拉普拉斯特征形式）的 Selberg 特征值 1/4 猜想与算术对应"]
      },
      "Shimura 簇": {
        en: "Shimura Varieties",
        msc: "11G18",
        summary: "模曲线与 Siegel 模空间向一般约化群的高维算术几何推广，其上同调同时承载 Galois 群与 Hecke 代数的相容作用，是实现高维整体 Langlands 对应与构造算术特殊圈（Kudla 纲领）的核心几何实验室。",
        coreObjects: ["Hermitian 对称域与算术商空间", "典范模型（Deligne/Milne）与积分模型", "几何 Satake 与 Igusa 栈", "Kudla–Rapoport 算术相交与 Gan–Gross–Prasad 猜想"],
        undergradBridge: "以模曲线（参数化椭圆曲线）与 Siegel 上半空间（参数化阿贝尔簇）作为低维原型理解高维推广。",
        keyPapers: [
          { title: "Introduction to Shimura Varieties", authors: "James S. Milne", year: 2005, note: "Clay Math Proceedings，极清晰的 Shimura 簇现代讲义" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["非阿贝尔型（例外群）Shimura 簇的良好积分模型构造与 Kottwitz–Rapoport 算术上同调计数公式"]
      },
      "算术统计": {
        en: "Arithmetic Statistics",
        msc: "11R45 / 11G",
        summary: "由 Manjul Bhargava 菲尔兹奖工作掀起热潮的当代数论新范式：不再孤立研究单个方程，而是用数的几何与不变式轨道参数化，精确统计数域密度、类群分布（Cohen–Lenstra）与椭圆曲线平均秩（Bhargava–Shankar）。",
        coreObjects: ["Bhargava 高阶复合律与四次/五次数域计数", "Cohen–Lenstra–Martinet 类群分布启发式", "椭圆曲线平均 Selmer 阶与正比例秩 0/秩 1（Bhargava–Shankar）", "Malle 猜想（固定 Galois 群数域渐近计数）"],
        undergradBridge: "由高斯二元二次型复合、格子点计数（数的几何）与概率分布矩方法切入。",
        keyPapers: [
          { title: "Binary Quartic Forms Having Bounded Invariants, and the Boundedness of the Average Rank of Elliptic Curves", authors: "Manjul Bhargava, Arul Shankar", year: 2015, note: "Annals，证明椭圆曲线平均秩有界的菲尔兹奖代表作" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["Malle 猜想对一般传递置换群的证明，以及椭圆曲线平均秩精确等于 1/2（50% 秩 0、50% 秩 1）的黄金标准猜想"]
      }
    },
    meta: {
      "素数分布": ["Distribution of Prime Numbers", "11N05", "研究素数计数函数 π(x) 的渐近行为、误差项与零点密度估计。"],
      "素数定理及推广": ["Prime Number Theorem and Generalizations", "11N05", "刻画素数及数域素理想、算术级数中素数的渐近密度规律。"],
      "筛法": ["Sieve Methods", "11N35", "通过组合容斥与权重优化在整数序列中筛出素数或殆素数，核心工具包括大筛与 Selberg 筛。"],
      "解析数论": ["Analytic Number Theory", "11M / 11N", "用复积分、傅里叶分析与 L 函数工具研究乘法与加性数论问题。"],
      "Dirichlet L 函数": ["Dirichlet L-Functions", "11M06", "由模特征标扭转生成的 Dirichlet 级数，支配等差数列中的素数分布。"],
      "Riemann ζ 函数": ["Riemann Zeta Function", "11M06", "数论最核心的解析对象，其非平凡零点位置直接编码素数分布的精细波动。"],
      "L 函数": ["L-Functions", "11M41", "连接解析数论、自守表示与算术簇上同调的广义欧拉乘积函数族。"],
      "指数和": ["Exponential Sums", "11L", "估计振荡三角和与特征标和的相消界（如 Weyl、Kloosterman 与 Deligne 界）。"],
      "素数间隔": ["Prime Gaps", "11N05", "研究相邻素数间极小间隔（有界间隔）与极大间隔（Cramér 猜想）的渐近行为。"],
      "解析丢番图问题": ["Analytic Diophantine Problems", "11P55", "运用 Hardy–Littlewood 圆法求解华林问题、哥德巴赫问题等加性整数方程。"],
      "代数数域": ["Algebraic Number Fields", "11R04", "有理数域 Q 的有限次代数扩张，是代数数论的基本舞台。"],
      "整数环": ["Ring of Integers", "11R04", "代数数域中全体代数整数构成的 Dedekind 整环，刻画素理想唯一分解。"],
      "理想类群": ["Ideal Class Group", "11R29", "度量数域整数环偏离主理想整环（唯一分解）程度的有限交换群。"],
      "单位群": ["Unit Group", "11R27", "数域整数环中可逆元组成的乘法群，其秩由 Dirichlet 单位定理确定。"],
      "类域论": ["Class Field Theory", "11R37", "以数域内部理想类群或伊代尔类群完全分类其全部阿贝尔扩张的辉煌理论。"],
      "局部域": ["Local Fields", "11S", "关于离散赋值完备的局部紧域（如 Q_p 与 F_q((t))），支撑局部-整体分析。"],
      "p 进数论": ["p-adic Number Theory", "11S80", "研究 p 进分析、p 进 L 函数与同余模形式等非阿基米德算术工具。"],
      "Galois 理论": ["Galois Theory", "12F10", "以域扩张的自同构群刻画多项式方程根的对称性与算术分歧结构。"],
      "Galois 表示": ["Galois Representations", "11F80", "绝对 Galois 群到矩阵群的连续同态，连接代数簇上同调与自守形式。"],
      "Iwasawa 理论": ["Iwasawa Theory", "11R23", "在无限 p 进分圆塔上研究理想类群与 Selmer 群的渐近增长规律及主猜想。"],
      "丢番图方程": ["Diophantine Equations", "11D", "寻求整系数多项式方程的全部整数解或有理数解。"],
      "有理点": ["Rational Points", "11G30", "研究代数簇在数域上坐标点的有限性、分布密度与局部-整体障碍。"],
      "整点": ["Integral Points", "11D45", "研究仿射代数簇在整数环上的解集（如 Siegel 整点有限性定理）。"],
      "有理逼近": ["Rational Approximation", "11J68", "度量实数或代数数被分数 p/q 逼近的极限精度（如 Dirichlet 与 Roth 定理）。"],
      "丢番图逼近": ["Diophantine Approximation", "11J", "以分数或代数数逼近无理数与流形上的点，联系度量数论与动力系统。"],
      "高度理论": ["Height Theory", "11G50", "用算术复杂度度量有理点与代数簇大小，构成 Faltings 与 Arakelov 几何支柱。"],
      "丢番图几何": ["Diophantine Geometry", "11G", "以几何不变量（亏格、曲率与高维双有理类型）控制算术方程解集结构。"],
      "算术动力系统": ["Arithmetic Dynamics", "37P", "研究有理映射在数域或 p 进域上迭代时的周期点、前周期点与高度演化。"],
      "加性数论": ["Additive Number Theory", "11P", "探讨整数表示为素数、k 次幂或特定序列之和的可表性与表示次数。"],
      "加性组合学": ["Additive Combinatorics", "11B30", "结合傅里叶分析、图论与遍历论研究有限集在群加法下的结构规律。"],
      "加法结构": ["Additive Structure", "11B30", "识别集合中的近似子群、广义等差数列与低加性能量配置。"],
      "乘加问题": ["Sum-Product Problem", "11B30", "刻画环中任意有限子集不能同时具有极小和集与极小积集的根本现象。"],
      "加法基": ["Additive Bases", "11B13", "研究能通过有限次自加覆盖全体充分大整数的稀疏子集（如拉格朗日四平方和）。"],
      "和集问题": ["Sumset Problems", "11B13", "估计 A+B 大小的下界（Cauchy–Davenport）及小和集的结构逆定理。"],
      "数论组合学": ["Combinatorial Number Theory", "11B", "用组合计数与 Ramsey 思想解决整数划分、覆盖系与零和问题。"],
      "超越数": ["Transcendental Numbers", "11J81", "非任何非零整系数多项式根的复数，探讨其构造、分类与测度性质。"],
      "超越数理论": ["Transcendental Number Theory", "11J81", "判定特殊常数、指数/对数与椭圆函数值的超越性及丢番图测度。"],
      "代数独立性": ["Algebraic Independence", "11J85", "判定多个复数之间不存在非平凡整系数多项式关系（如 Nesterenko 定理）。"],
      "超越次数": ["Transcendence Degree", "12F20", "域扩张中极大代数无关生成集的基数，对应代数簇的几何维数。"],
      "线性形式对数": ["Linear Forms in Logarithms", "11J86", "Baker 理论给出的代数数对数非零线性组合显式下界，能有效求解 Thue 方程。"],
      "模形式": ["Modular Forms", "11F11", "满足模群变换律的全纯函数，承载 Hecke 特征值与深层算术计数。"],
      "自守形式": ["Automorphic Forms", "11F70", "模形式向高阶约化李群与阿代尔群上的广义推广。"],
      "自守表示": ["Automorphic Representations", "11F70", "阿代尔约化群在 L² 自守函数空间中出现的不可约表示，是朗兰兹对应一端。"],
      "模曲线": ["Modular Curves", "11G18", "参数化带水平结构椭圆曲线的代数曲线，连接模形式几何与有理挠点分类。"],
      "Shimura 簇": ["Shimura Varieties", "11G18", "模曲线向高维约化群的推广，是构造高维 Galois 表示的核心几何舞台。"],
      "算术曲线": ["Arithmetic Curves", "14G40", "以 Spec(O_K) 视作一维算术曲线，在 Arakelov 几何中引入无穷远素点度量。"],
      "算术曲面": ["Arithmetic Surfaces", "14G40", "整数环上的相对曲线（二维概形），其相交理论支撑 Faltings 算术黎曼-罗赫定理。"],
      "算术簇": ["Arithmetic Varieties", "14G", "定义在数域或整数环上的高维代数簇，研究其积分模型与上同调不变量。"],
      "椭圆曲线": ["Elliptic Curves", "11G05", "亏格为 1 的带基点光滑射影曲线，兼具阿贝尔群结构与密码/数论核心地位。"],
      "阿贝尔簇": ["Abelian Varieties", "14K", "椭圆曲线的高维推广（射影代数群），在雅可比簇与 Shimura 簇中无处不在。"],
      "p 进几何": ["p-adic Geometry", "14G22", "在 p 进完备域上建立刚性解析空间、Berkovich 空间与 Perfectoid 几何体系。"],
      "算术统计": ["Arithmetic Statistics", "11R45", "以平均与分布视角统计数域类群、椭圆曲线秩与丢番图方程解的典型行为（Bhargava 纲领）。"],
      "有界素数间隔": ["Bounded Gaps Between Primes", "11N05", "张益唐、Maynard 与 Polymath8 证明存在无穷多对相差不超过 246 的相邻素数。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R03.seminars = [
  ["素数分布","初等与解析数论","计数函数","对数积分","如何比较相对误差与绝对误差？"],
  ["素数定理及推广","初等与解析数论","算术级数","互素剩余类","为何主项要按互素类数分摊？"],
  ["筛法","初等与解析数论","筛余集合","局部密度","筛到平方根为何足以检验素性？"],
  ["解析数论","初等与解析数论","狄利克雷级数","复积分","怎样把系数的部分和表示为复积分？"],
  ["Dirichlet L 函数","初等与解析数论","特征标","欧拉积","特征标正交性怎样分离不同同余类？"],
  ["L 函数","初等与解析数论","函数方程","非平凡零点","函数方程如何约束零点的对称性？"],
  ["指数和","初等与解析数论","加性特征","消去估计","完整剩余系上的线性相位何时完全抵消？"],
  ["素数间隔","初等与解析数论","连续素数","平均间隔","平均间隔的增长能否控制最小间隔？"],
  ["解析丢番图问题","初等与解析数论","圆法","主弧","有理数附近的相位为何带来主要贡献？"],
  ["代数数域","代数数论","数域嵌入","判别式","实嵌入的个数如何随二次数域变化？"],
  ["整数环","代数数论","代数整数","整基","为何二次数域的整基有时含半整数系数？"],
  ["理想类群","代数数论","分式理想","主理想类","类群平凡如何恢复元素的唯一分解？"],
  ["单位群","代数数论","实嵌入","对数格","范数为单位为何给对数坐标一个线性约束？"],
  ["局部域","代数数论","离散赋值","剩余域","局部域的单位球怎样按剩余类分解？"],
  ["p 进数论","代数数论","完备化","Hensel 提升","简单模根如何逐位提升？"],
  ["Galois 理论","代数数论","自同构群","固定域","正规性如何改变中间域的对称性？"],
  ["Galois 表示","代数数论","绝对 Galois 群","Frobenius 元","未分歧素点如何给出矩阵共轭类？"],
  ["Iwasawa 理论","代数数论","圆分塔","类群增长","逐层范数映射怎样组织类群的逆极限？"],
  ["丢番图方程","丢番图几何与丢番图方程","同余障碍","整数解","模小整数无解能排除哪些整点？"],
  ["有理点","丢番图几何与丢番图方程","割线参数化","有理曲线","从圆上一个有理点怎样遍历其余有理点？"],
  ["整点","丢番图几何与丢番图方程","整模型","局部限制","坐标变换为何可能破坏整性？"],
  ["有理逼近","丢番图几何与丢番图方程","连分数","渐近分数","分母增长与误差衰减如何关联？"],
  ["丢番图逼近","丢番图几何与丢番图方程","逼近指数","代数数","极好有理逼近怎样成为超越性的证据？"],
  ["高度理论","丢番图几何与丢番图方程","射影高度","互素坐标","为何先去除齐次坐标的公因子？"],
  ["丢番图几何","丢番图几何与丢番图方程","曲线亏格","有理点集","改变基域如何影响有理点的存在性？"],
  ["算术动力系统","丢番图几何与丢番图方程","有理映射","典范高度","迭代怎样放大高度并区分预周期点？"],
  ["加性数论","加性与组合数论","表示函数","卷积","怎样用指示函数卷积计数有序和？"],
  ["加法结构","加性与组合数论","广义等差数列","加法能量","重复差值如何反映隐藏结构？"],
  ["乘加问题","加性与组合数论","和集","积集","等差数列与等比数列分别偏向哪种增长？"],
  ["加法基","加性与组合数论","有限阶基","表示长度","允许重复元素怎样影响表示能力？"],
  ["和集问题","加性与组合数论","倍增常数","平移","为何平移不改变倍增常数？"],
  ["数论组合学","加性与组合数论","密度","等差子列","局部高密度能否代替整体密度假设？"],
  ["超越数","超越数论","可数性","Liouville 数","存在性论证如何变成一个可写出的例子？"],
  ["超越数理论","超越数论","辅助多项式","零点估计","高重零点如何限制函数值的代数关系？"],
  ["代数独立性","超越数论","多项式关系","独立集","各自超越的两个数何时仍代数相关？"],
  ["超越次数","超越数论","超越基","域塔","逐次添代数元为何不增加超越次数？"],
  ["线性形式对数","超越数论","代数数的对数","线性形式","非零下界如何约束指数方程的整数解？"],
  ["自守形式","模形式与自守形式","商空间","变换律","模形式的变换律怎样写成群作用？"],
  ["自守表示","模形式与自守形式","局部因子","限制张量积","未分歧处的向量怎样固定局部数据？"],
  ["模曲线","模形式与自守形式","椭圆曲线","水平结构","指定挠点如何细化模问题？"],
  ["算术曲线","算术几何","整数环谱","闭点","素理想范数怎样类比有限域曲线的点数？"],
  ["算术曲面","算术几何","特殊纤维","交数","纤维退化时分支交点如何出现？"],
  ["算术簇","算术几何","局部点","整体点","逐个完备化有解为何仍需检验整体障碍？"],
  ["阿贝尔簇","算术几何","群簇","同源","有限核映射怎样联系两个群簇？"],
  ["p 进几何","算术几何","非阿基米德范数","刚性空间","开球同时闭为何使朴素粘合遇到困难？"],
  ["有界素数间隔","初等与解析数论","容许元组","筛权","有界间隔和固定间隔的量词顺序有何差别？"]
];

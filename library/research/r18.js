(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R18 = {
    galaxy: "R18",
    entries: {
      "数学物理": {
        en: "Mathematical Physics",
        msc: "81-XX / 82-XX / 83-XX",
        summary: "用微分几何、算子谱、概率统计物理与高阶代数构建经典力学、量子力学、广义相对论、量子场论与弦论的严格数学结构，反过来极大催生了规范场拓扑、镜像对称与可积系统等纯数学革命。",
        coreObjects: ["广义相对论黑洞稳定性与时空几何", "量子力学自伴谱理论与多体张量网络", "规范场论、TQFT 与因子化代数", "格点统计物理相变与完全可积系统"],
        undergradBridge: "以《泛函分析》自伴算子、《数学分析》斯托克斯公式、《高等代数》不定二次型与《概率论》配分函数为基础切入。",
        keyPapers: [
          { title: "Quantum Theory for Mathematicians", authors: "Brian C. Hall", year: 2013, note: "GTM 267，极其严谨清晰的量子力学与泛函分析教材" },
          { title: "General Relativity", authors: "Robert M. Wald", year: 1984, note: "广义相对论微分几何与全局时空结构经典权威" }
        ],
        externalLinks: [
          { label: "arXiv math-ph (Mathematical Physics)", url: "https://arxiv.org/list/math-ph/recent" },
          { label: "Clay Millennium · Yang–Mills", url: "https://www.claymath.org/millennium-problems/yang-mills-and-mass-gap/" }
        ],
        openProblems: ["四维非阿贝尔量子 Yang–Mills 场论的严格数学构造与质量间隙（Mass Gap，千禧年难题）", "广义相对论中快速旋转 Kerr 黑洞的非线性稳定性与强宇宙监督猜想"]
      },
      "经典数学物理": {
        en: "Classical Mathematical Physics",
        msc: "70-XX / 74-XX / 76-XX",
        summary: "从拉格朗日变分与辛几何 Hamilton 力学出发，严格化连续介质力学、非线性弹性力学、电动力学与理想/粘性流体力学方程的几何结构与适定性。",
        coreObjects: ["Noether 对称性与守恒律定理", "辛约化（Marsden–Weinstein）与几何力学", "非线性弹性力学多凸变分理论（Ball）", "欧拉流体与磁流体（MHD）几何表述（Arnold）"],
        undergradBridge: "由振子能量守恒、变分 Euler–Lagrange 方程与矢量微积分散度/旋度出发。",
        keyPapers: [
          { title: "Foundations of Mechanics (2nd ed.)", authors: "Ralph Abraham, Jerrold E. Marsden", year: 1978, note: "几何经典力学与辛约化权威巨著" }
        ],
        externalLinks: [
          { label: "arXiv math-ph", url: "https://arxiv.org/list/math-ph/recent" }
        ],
        openProblems: ["三维非线性超弹性动力学方程大变形下的全局弱解存在性与空化奇点正则性"]
      },
      "量子理论数学基础": {
        en: "Mathematical Foundations of Quantum Theory",
        msc: "81Q / 81P",
        summary: "围绕无界自伴算子谱测度、Stone 酉演化群、多体量子力学物质稳定性（Lieb–Thirring 不等式）、量子散射理论以及量子多体纠缠面积律建立严格分析基础。",
        coreObjects: ["von Neumann 自伴扩张与 Stone 群定理", "多体 Schrödinger 算子与 Lieb–Thirring 不等式", "多体量子散射与绝热定理", "量子多体能隙问题与张量网络面积律"],
        undergradBridge: "直接承接《泛函分析》Hilbert 空间伴随算子、谱分解与连续谱概念。",
        keyPapers: [
          { title: "The Stability of Matter in Quantum Mechanics", authors: "Elliott H. Lieb, Robert Seiringer", year: 2010, note: "以泛函不等式严格证明宏观物质稳定性的不朽专著" }
        ],
        externalLinks: [
          { label: "arXiv math-ph", url: "https://arxiv.org/list/math-ph/recent" }
        ],
        openProblems: ["二维及以上维数有能隙局域量子多体系统的纠缠熵面积律（Area Law）严格证明"]
      },
      "数学相对论": {
        en: "Mathematical Relativity",
        msc: "83C",
        summary: "用 Lorentz 微分几何与拟线性双曲 PDE 研究 Einstein 场方程初值问题、正质量定理、黑洞视界形成（Christodoulou）、弱/强宇宙监督猜想以及慢速旋转 Kerr 黑洞非线性稳定性（Klainerman–Szeftel 2022–2023 重大里程碑）。",
        coreObjects: ["Einstein 真空场方程双曲初值表述（Choquet-Bruhat）", "Penrose–Hawking 奇点定理与俘获面形成（Christodoulou）", "Schoen–Yau 与 Witten 正质量定理", "Schwarzschild / Kerr 黑洞非线性稳定性（Dafermos–Holzegel–Rodnianski–Taylor / Klainerman–Szeftel）"],
        undergradBridge: "以不定号二次型（Minkowski 度量）、黎曼几何曲率张量与波动方程能量估计为基础。",
        keyPapers: [
          { title: "The Global Nonlinear Stability of the Minkowski Space", authors: "Demetrios Christodoulou, Sergiu Klainerman", year: 1993, note: "数学广义相对论历史性里程碑专著" }
        ],
        externalLinks: [
          { label: "arXiv gr-qc (General Relativity)", url: "https://arxiv.org/list/gr-qc/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["全角动量参数范围（|a| < M）Kerr 黑洞非线性稳定性与 Penrose 弱/强宇宙监督猜想"]
      },
      "统计物理数学": {
        en: "Mathematical Statistical Physics",
        msc: "82B / 82C",
        summary: "在热力学极限 N → ∞ 下研究 Gibbs 测度、自发对称破缺、临界相变普适性、重整化群与量子自旋链，近期在四维 Ising 平凡性、KPZ 普适类与张量网络严格表示方面突破频传。",
        coreObjects: ["DLR Gibbs 测度与相变存在性（Peierls 论证）", "Onsager 二维 Ising 精确解与共形场论极限", "连续自旋 O(N) 模型与 BKT 拓扑相变", "量子自旋系统、张量网络与 KPZ 非平衡标度"],
        undergradBridge: "从离散概率配分函数、马尔可夫随机场与大偏差自由能起步。",
        keyPapers: [
          { title: "Marginal Triviality of the Scaling Limits of Critical 4D Ising and φ⁴₄ Models", authors: "Michael Aizenman, Hugo Duminil-Copin", year: 2021, note: "Annals，证明临界四维 Ising 与 φ⁴₄ 标度极限为高斯自由场的里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv math-ph", url: "https://arxiv.org/list/math-ph/recent" },
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["三维经典 Ising 模型临界指数的严格解析计算与三维量子 Heisenberg 铁磁相变严格证明"]
      },
      "量子场论的数学结构": {
        en: "Mathematical Quantum Field Theory",
        msc: "81T",
        summary: "沿着 Wightman/Osterwalder–Schrader 公理、构造性欧氏场论、Atiyah–Segal 拓扑量子场论（TQFT）、顶点算子代数（CFT）以及 Costello–Gwilliam 因子化代数多路径推进量子场论严格数学化。",
        coreObjects: ["纤维丛规范联络与 Yang–Mills 作用量", "Atiyah–Segal–Lurie 扩展拓扑量子场论（TQFT）", "二维共形场论（CFT）与顶点算子代数（VOA）", "因子化代数、BV 形式体系与微扰重整化"],
        undergradBridge: "需先打通微分形式、纤维丛联络、复分析/Virasoro 代数与高斯自由场测度基础。",
        keyPapers: [
          { title: "Renormalization and Effective Field Theory", authors: "Kevin Costello", year: 2011, note: "AMS，用严格数学语言重塑有效量子场论与重整化群的现代代表作" }
        ],
        externalLinks: [
          { label: "arXiv math-ph", url: "https://arxiv.org/list/math-ph/recent" },
          { label: "nLab · Quantum Field Theory", url: "https://ncatlab.org/nlab/show/quantum+field+theory" }
        ],
        openProblems: ["四维非阿贝尔量子 Yang–Mills 场论的存在性与质量间隙（千禧年七大难题之一）"]
      },
      "可积系统": {
        en: "Integrable Systems",
        msc: "37K / 81R12",
        summary: "研究具有无穷多个守恒律与精确求解结构的非线性微分方程和量子多体模型，借由 Lax 对、逆散射变换（Riemann–Hilbert 问题）、Yang–Baxter 方程与 Bethe 拟设联通表示论、随机矩阵与代数几何。",
        coreObjects: ["Lax 对与零曲率表示（KdV、NLS、Toda 格）", "逆散射变换与 Deift–Zhou 非线性最速下降法", "Yang–Baxter 方程、量子群与 Bethe 拟设", "Hitchin 可积系统与 Painlevé 超越方程"],
        undergradBridge: "由矩阵相似不变量（等谱形变 dL/dt = [B, L]）、特征值守恒与傅里叶散射起步。",
        keyPapers: [
          { title: "Introduction to Classical Integrable Systems", authors: "Olivier Babelon, Denis Bernard, Michel Talon", year: 2003, note: "经典可积系统、Lax 对与 r-矩阵权威教材" }
        ],
        externalLinks: [
          { label: "arXiv nlin.SI (Exactly Solvable & Integrable Systems)", url: "https://arxiv.org/list/nlin.SI/recent" }
        ],
        openProblems: ["多维（2+1 及以上）非线性可积 PDE 孤立子稳定性与非微扰量子可积系统完整谱分类"]
      },
      "数学弦理论相关方向": {
        en: "Mathematical Aspects of String Theory",
        msc: "81T30 / 14J33",
        summary: "提炼超弦与 M-理论中极具穿透力的数学对偶（镜像对称、S-对偶/几何 Langlands、AdS/CFT 全息纠缠与月光猜想），成为近四十年来激发纯数学重大突破的最丰沛灵感源泉之一。",
        coreObjects: ["Calabi–Yau 紧化与镜像对称", "D-膜、导出范畴与 Donaldson–Thomas 计数", "广义月光（Moonshine）与模拟模形式（Mock Modular Forms）", "全息对偶（AdS/CFT）与量子纠错码几何"],
        undergradBridge: "从复曲面/Calabi–Yau 几何、模形式与辛拓扑切入，把握物理对偶如何预言意想不到的数学同构。",
        keyPapers: [
          { title: "Mirror Symmetry", authors: "K. Hori, S. Katz, A. Klemm, R. Pandharipande, R. Thomas, C. Vafa, R. Vakil, E. Zaslow", year: 2003, note: "Clay Math Monographs，物理学家与数学家合著的镜像对称巨著" }
        ],
        externalLinks: [
          { label: "arXiv hep-th", url: "https://arxiv.org/list/hep-th/recent" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["全息纠缠熵（Ryu–Takayanagi 公式）背后离散量子几何与算子代数（von Neumann III₁ 因子）的严格数学桥梁"]
      },
      "张量网络数学": {
        en: "Mathematics of Tensor Networks",
        msc: "81P45 / 15A69",
        summary: "用带图连接的低秩张量缩并（矩阵乘积态 MPS、投影纠缠对态 PEPS、MERA）克服量子多体系统指数维 Hilbert 空间灾变，并深度贯通凝聚态拓扑序分类、多线性代数几何与量子机器学习。",
        coreObjects: ["矩阵乘积态（MPS）与密度矩阵重整化群（DMRG）", "二维 PEPS、纠缠面积律与矩阵乘积算子（MPO）", "对称保护拓扑序（SPT）与融合张量范畴", "张量列（Tensor Train）分解与高维数值 PDE 求解"],
        undergradBridge: "从线性代数奇异值分解（SVD）与施密特（Schmidt）双体纠缠分解直接起步，上手极为顺畅。",
        keyPapers: [
          { title: "Matrix Product States and Projected Entangled Pair States: Concepts, Symmetries, Theorems", authors: "J. Ignacio Cirac, David Pérez-García, Norbert Schuch, Frank Verstraete", year: 2021, note: "Rev. Mod. Phys.，张量网络数学理论最权威现代综述" }
        ],
        externalLinks: [
          { label: "arXiv quant-ph", url: "https://arxiv.org/list/quant-ph/recent" },
          { label: "arXiv math-ph", url: "https://arxiv.org/list/math-ph/recent" }
        ],
        openProblems: ["二维 PEPS 张量网络母哈密顿量能隙（Spectral Gap）的一般判定性及其高维拓扑相分类完备性"]
      },
      "因子化代数与微扰重整化": {
        en: "Factorization Algebras and Perturbative Renormalization",
        msc: "81T70 / 18N70",
        summary: "由 Kevin Costello 与 Owen Gwilliam 发展的现代数学量子场论公理体系：把时空每个开集上的局部可观测量组织为满足胶合公理的因子化代数，并借 Batalin–Vilkovisky（BV）导出微分分级结构严格完成微扰重整化与反常计算。",
        coreObjects: ["前因子化代数与局部-整体胶合公理", "Batalin–Vilkovisky（BV）导出量子化", "热核截断与有效作用量重整化群流", "算子乘积展开（OPE）与手征/顶点代数涌现"],
        undergradBridge: "先理解层论（从局部数据拼整体）、同调代数（dg-代数）与拉格朗日变分临界点即可抓住其几何框架。",
        keyPapers: [
          { title: "Factorization Algebras in Quantum Field Theory Vol. 1 & 2", authors: "Kevin Costello, Owen Gwilliam", year: 2017, note: "剑桥大学出版社，因子化代数与数学 QFT 权威两卷本" }
        ],
        externalLinks: [
          { label: "nLab · Factorization Algebra", url: "https://ncatlab.org/nlab/show/factorization+algebra" },
          { label: "arXiv math-ph", url: "https://arxiv.org/list/math-ph/recent" }
        ],
        openProblems: ["将因子化代数与微扰有效场论无缝衔接至非微扰构造性四维规范场理论"]
      },
      "数学物理与几何": {
        en: "Geometry in Mathematical Physics",
        msc: "53Z05 / 81T",
        summary: "聚焦纤维丛规范联络、旋量几何、扭量理论（Penrose Twistor）与导出移位辛几何，展现基本物理相互作用与现代微分/代数几何之间的深层同构。",
        coreObjects: ["主纤维丛联络曲率与 Yang–Mills 规范场", "Dirac 算子、旋量丛与 Atiyah–Singer 指标", "Penrose 扭量空间与散射振幅正几何（Amplituhedron）", "泊松几何、几何量子化与形变量子化（Kontsevich）"],
        undergradBridge: "由麦克斯韦方程组的外微分 2-形式表述 dF = 0, d*F = J 直观体会“物理场即几何曲率”。",
        keyPapers: [
          { title: "Geometry, Topology and Physics (2nd ed.)", authors: "Mikio Nakahara", year: 2003, note: "联系微分几何、拓扑与规范场物理的极佳跨学科教材" }
        ],
        externalLinks: [
          { label: "arXiv math-ph", url: "https://arxiv.org/list/math-ph/recent" }
        ],
        openProblems: ["散射振幅正几何（Amplituhedron 与正 Grassmannian）在非超对称真实物理场论中的完整几何机制"]
      },
      "规范理论": {
        en: "Gauge Theory",
        msc: "53C07 / 81T13",
        summary: "以主纤维丛上的联络（规范势）和曲率（规范场强）统一描述自然界基本相互作用（Maxwell、Yang–Mills 方程），并在纯数学中通过 Donaldson 瞬子模空间与 Seiberg–Witten 方程掀起了四维光滑流形革命。",
        coreObjects: ["主丛联络、协变导数与 Yang–Mills 作用量", "自对偶瞬子（ASD）与 ADHM 构造", "Uhlenbeck 紧性定理与 Donaldson 四维不变量", "高维 Hermitian–Yang–Mills 与 G₂/Spin(7) 瞬子"],
        undergradBridge: "由矢量微积分旋度/斯托克斯公式与复矩阵群 SU(n) 局部基变换出发，体悟“联络即平行移动法则”。",
        keyPapers: [
          { title: "The Geometry of Four-Manifolds", authors: "S. K. Donaldson, P. B. Kronheimer", year: 1990, note: "规范场论与四维拓扑不朽权威巨著" }
        ],
        externalLinks: [
          { label: "Clay Millennium · Yang–Mills", url: "https://www.claymath.org/millennium-problems/yang-mills-and-mass-gap/" },
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["四维量子 Yang–Mills 理论的严格构造与质量间隙存在性，以及高维特殊和乐流形（G₂/CY4）规范不变量紧化"]
      },
      "拓扑量子场论": {
        en: "Topological Quantum Field Theory (TQFT)",
        msc: "57R56 / 81T45",
        summary: "Atiyah 与 Segal 公理化的一类不依赖时空度量的量子场论，数学上表达为从配边（Cobordism）范畴到向量空间或高阶范畴的对称幺半函子，经由 Baez–Dolan 与 Lurie 配边假设（Cobordism Hypothesis）与高阶范畴论融为一体。",
        coreObjects: ["Atiyah–Segal 配边对称幺半函子公理", "二维 TQFT 与交换 Frobenius 代数等价", "三维 Chern–Simons / Witten–Reshetikhin–Turaev 理论", "扩展 TQFT 与 Lurie 配边假设（完全对偶对象）"],
        undergradBridge: "从二维曲面裤子分解（对应代数乘法与余乘法）出发，直观感受拓扑粘合即线性算子复合。",
        keyPapers: [
          { title: "On the Classification of Topological Field Theories", authors: "Jacob Lurie", year: 2009, note: "以 (∞,n)-范畴给出扩展 TQFT 配边假设纲领性证明的经典长文" }
        ],
        externalLinks: [
          { label: "nLab · Topological Quantum Field Theory", url: "https://ncatlab.org/nlab/show/topological+quantum+field+theory" },
          { label: "arXiv math.QA", url: "https://arxiv.org/list/math.QA/recent" }
        ],
        openProblems: ["非半单/对数三维与四维扩展 TQFT 的严格构造及其与四维光滑流形 Khovanov/Floer 不变量的融合"]
      },
      "黑洞几何": {
        en: "Geometry of Black Holes",
        msc: "83C57",
        summary: "在 Lorentz 时空几何与 Einstein 真空方程框架下研究事件视界、俘获面、Schwarzschild/Kerr 精确解唯一性（无毛定理）、黑洞视界稳定性（Aretakis 极端黑洞不稳定性）与 Penrose 不等式。",
        coreObjects: ["Schwarzschild 与旋转 Kerr 度量精确解", "无毛定理（唯一性猜想）与黑洞力学四定律", "Christodoulou 动力学俘获面形成定理", "Kerr 黑洞非线性稳定性（Klainerman–Szeftel）与强宇宙监督"],
        undergradBridge: "以球对称静态时空度规与零测地线光锥倾斜出发，理解事件视界作为因果边界的纯几何本质。",
        keyPapers: [
          { title: "Kerr Stability for Small Angular Momentum", authors: "Sergiu Klainerman, Jérémie Szeftel", year: 2023, note: "数学广义相对论历史性突破，证明慢速旋转 Kerr 黑洞在完整非线性真空扰动下的稳定性" }
        ],
        externalLinks: [
          { label: "arXiv gr-qc", url: "https://arxiv.org/list/gr-qc/recent" }
        ],
        openProblems: ["一般光滑黑洞唯一性定理（去除解析性假设的稳态真空无毛定理）与全角动量 Kerr 稳定性"]
      }
    },
    meta: {
      "Lagrange 力学": ["Lagrangian Mechanics", "70H03", "由最小作用量变分原理导出切丛上的 Euler–Lagrange 动力学方程与对称守恒律。"],
      "连续介质力学": ["Continuum Mechanics", "74A", "以变形梯度张量、应力张量与守恒定律统一描述固体弹性、塑性与流体变形。"],
      "流体数学": ["Mathematical Fluid Dynamics", "76-XX", "研究理想与粘性流体涡量几何、水波、磁流体与可压缩激波的严格数学理论。"],
      "弹性力学": ["Mathematical Elasticity", "74B", "研究线性和非线性弹性体平衡变分、屈曲失稳、断裂力学与均匀化有效模量。"],
      "量子力学数学基础": ["Mathematical Foundations of Quantum Mechanics", "81P", "以 Hilbert 空间态矢量、自伴算子谱测度与正算子值测量公理化量子理论。"],
      "Hilbert 空间理论": ["Hilbert Space Theory in Physics", "46C / 81Q", "为量子叠加态、动量-位置正则对易关系与 Fock 空间提供完备内积框架。"],
      "自伴算子": ["Self-Adjoint Operators", "47B25", "保证量子可观测量具有实特征谱并经由 Stone 定理生成唯一幺正时间演化群。"],
      "量子测量数学": ["Mathematics of Quantum Measurement", "81P15", "以 POVM 正算子值测度、量子仪器与退相干动力学精确刻画广义测量过程。"],
      "Lorentz 几何": ["Lorentzian Geometry", "53C50", "具 (-,+,+,+) 符号差度量的伪黎曼流形几何，研究类时/类光因果结构与零测地线。"],
      "广义相对论数学": ["Mathematical General Relativity", "83C", "用微分几何与双曲/椭圆 PDE 研究引力波、黑洞视界与时空奇点整体演化。"],
      "Einstein 方程": ["Einstein Field Equations", "83C05", "将时空 Ricci 曲率张量与物质能量-动量张量耦合的拟线性几何偏微分方程组。"],
      "黑洞几何": ["Geometry of Black Holes", "83C57", "研究事件视界、俘获面、Schwarzschild/Kerr 精确解唯一性定理与黑洞热力学定律。"],
      "时空几何": ["Spacetime Geometry", "83C75", "探讨整体双曲性、Cauchy 超曲面、Penrose 共形紧化与奇点因果边界结构。"],
      "格点模型": ["Lattice Models", "82B20", "定义在规则格点上的自旋与顶点统计物理模型（Ising、Potts、六顶点与二聚体模型）。"],
      "Ising 模型": ["Ising Model", "82B20", "最经典的铁磁自旋相变模型，其二维精确解与高维临界标度行为贯穿整个统计物理。"],
      "相变理论": ["Theory of Phase Transitions", "82B26", "研究自由能非解析点、有序-无序对称破缺、临界指数普适性与重整化群不动点。"],
      "统计力学极限": ["Thermodynamic Limits", "82B", "严格证明粒子数与体积按恒定密度趋于无穷时自由能密度与关联函数的极限存在性。"],
      "随机系统": ["Disordered and Random Systems", "82B44", "研究自旋玻璃、随机势安德森局部化与随机环境介质中的淬火/退火平均行为。"],
      "规范理论": ["Gauge Theory", "53C07 / 81T13", "以主纤维丛联络与局域对称群不变性描述电磁、弱与强相互作用及四维流形不变量。"],
      "几何量子化": ["Geometric Quantization", "53D50", "从经典相空间辛流形配前量子线丛与极化结构系统构造对应量子 Hilbert 空间与算子。"],
      "拓扑量子场论": ["Topological Quantum Field Theory (TQFT)", "57R56 / 81T45", "将配边范畴映入向量空间或高阶范畴的对称幺半函子，产出纽结与三维流形量子不变量。"],
      "共形场论": ["Conformal Field Theory (CFT)", "81T40", "在共形变换下不变的量子场论，二维情形受无限维 Virasoro 代数控制并联系 SLE 与顶算子代数。"],
      "数学场论": ["Constructive and Algebraic QFT", "81T05", "以 Haag–Kastler 局部可观测量网与欧氏泛函积分严格构造相互作用量子场模型。"],
      "完全可积系统": ["Completely Integrable Systems", "37J35", "在有限维或无穷维相空间中拥有完备对合守恒量族并可化归为线性角变量演化的系统。"],
      "可积偏微分方程": ["Integrable PDEs", "37K10", "拥有无穷多守恒律、双哈密顿结构与多孤立子解的 KdV、Sine–Gordon 与 KP 方程族。"],
      "逆散射变换": ["Inverse Scattering Transform", "37K15", "作为非线性傅里叶变换，将可积 PDE 初值问题线性化为辅助谱问题的散射数据演化。"],
      "量子可积模型": ["Quantum Integrable Models", "81R12", "借助 Yang–Baxter 方程、转移矩阵与代数 Bethe 拟设精确对角化的一维量子自旋链。"],
      "弦理论的数学结构": ["Mathematical Structures of String Theory", "81T30", "围绕世界面共形几何、紧化 Calabi–Yau/G₂ 流形与对偶群提炼的纯数学前沿结构。"],
      "几何与物理的深层联系": ["Deep Connections Between Geometry and Physics", "81T / 53Z", "涵盖规范-引力对偶、非阿贝尔 Hodge 理论与 S-对偶等物理与几何双向启迪主线。"],
      "二维 Ising 模型": ["Two-dimensional Ising Model", "82B20", "Onsager 给出无外场精确自由能解，Smirnov 证明其临界界面严格共形不变并收敛至 SLE₃。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R18.seminars = [
  ["Lagrange 力学","经典数学物理","作用量","广义坐标","循环坐标为何给出守恒动量？"],
  ["连续介质力学","经典数学物理","形变梯度","守恒律","从物质坐标转到空间坐标时体积怎样变化？"],
  ["流体数学","经典数学物理","涡量","速度场","散度与旋度之外还需要哪些边界信息？"],
  ["弹性力学","经典数学物理","应变","应力","无穷小刚体转动为什么不贡献线性应变？"],
  ["量子力学数学基础","量子理论数学基础","态向量","可观测量","整体相位为何不改变测量分布？"],
  ["Hilbert 空间理论","量子理论数学基础","正交基","完备性","为何有限投影的极限能恢复整个向量？"],
  ["自伴算子","量子理论数学基础","定义域","谱测度","无界算子的对称性为何不足以推出自伴性？"],
  ["量子测量数学","量子理论数学基础","投影测量","概率规则","正交投影之和为一怎样保证概率归一？"],
  ["Lorentz 几何","数学相对论","光锥","因果曲线","零长度的非零方向如何刻画传播边界？"],
  ["广义相对论数学","数学相对论","曲率","测地偏离","邻近自由落体的相对加速度记录哪种曲率？"],
  ["Einstein 方程","数学相对论","度量张量","约束方程","初始几何数据为何不能任意指定？"],
  ["时空几何","数学相对论","时间定向","整体双曲性","局部光锥如何影响全局因果结构？"],
  ["格点模型","统计物理数学","局部相互作用","边界条件","有限区域边界的选择为何能影响无限体积极限？"],
  ["Ising 模型","统计物理数学","自旋","配分函数","零外场下整体翻转怎样约束有限系统的磁化期望？"],
  ["相变理论","统计物理数学","序参量","临界指数","连续相变附近相关长度如何变化？"],
  ["统计力学极限","统计物理数学","体积归一","自由能","边界与体积之比为何影响极限是否存在？"],
  ["随机系统","统计物理数学","无序参数","系综平均","先取对数和先平均在何种情形下不同？"],
  ["几何量子化","量子场论的数学结构","预量子线丛","极化","为何相空间上的全部函数不能直接作为量子态？"],
  ["共形场论","量子场论的数学结构","共形对称","关联函数","尺度变换怎样限制二点函数？"],
  ["数学场论","量子场论的数学结构","场配置","泛函积分","有限维离散化后哪些估计应与网格无关？"],
  ["完全可积系统","可积系统","对合积分","作用角坐标","独立守恒量何时使轨道落在环面上？"],
  ["可积偏微分方程","可积系统","Lax 对","等谱流","交换子演化为何保持谱不变？"],
  ["逆散射变换","可积系统","散射数据","孤子","离散谱与连续谱分别编码什么传播成分？"],
  ["量子可积模型","可积系统","转移矩阵","交换族","如何由对易算子族获得多个守恒量？"],
  ["弦理论的数学结构","数学弦理论相关方向","世界面","模空间","重新参数化为何要求对几何结构取商？"],
  ["几何与物理的深层联系","数学弦理论相关方向","对称性","守恒量","连续对称如何关联局部守恒律？"],
  ["二维 Ising 模型","统计物理数学","高低温展开","对偶性","方格与对偶格如何交换闭合回路和畴壁？"]
];

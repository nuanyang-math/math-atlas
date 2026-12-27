(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R01 = {
    galaxy: "R01",
    entries: {
      "数学逻辑与数学基础": {
        en: "Mathematical Logic and Foundations",
        msc: "03-XX",
        summary: "以形式语言、公理体系、证明结构与模型语义研究数学推理本身的边界，并通过高阶范畴论、类型论与交互式定理证明（Lean 4/Mathlib）重塑当代数学的形式化基础设施。",
        coreObjects: ["ZFC 公理集合论与大基数", "一阶模型论与稳定分类", "依赖类型论与 Curry–Howard 对应", "∞-范畴与同伦类型论"],
        undergradBridge: "从《数理逻辑》的命题/谓词演算、完全性定理、Gödel 不完备性定理与图灵机出发，分别通向集合论强迫法、模型论分类、证明论与形式化数学。",
        keyPapers: [
          { title: "A Course in Mathematical Logic", authors: "Yu. I. Manin", year: 2010, note: "从形式系统到强迫法与量子计算的经典现代导论" },
          { title: "Homotopy Type Theory: Univalent Foundations of Mathematics", authors: "The Univalent Foundations Program", year: 2013, note: "以同伦等价重构数学基础的里程碑专著" }
        ],
        externalLinks: [
          { label: "arXiv math.LO (Logic)", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "nLab · Logic & Foundations", url: "https://ncatlab.org/nlab/show/logic" },
          { label: "Lean 4 Mathlib 文档", url: "https://leanprover-community.github.io/mathlib4_docs/" }
        ],
        openProblems: ["连续统假设（CH）与终极内模型（Ultimate-L）纲领的判别", "大型现代数学证明（如费马大定理）在 Lean 4 中的全量形式化"]
      },
      "集合论": {
        en: "Set Theory",
        msc: "03E",
        summary: "研究无穷基数、超限序数、可定义实数集与公理体系的相对相容性，借助强迫法、大基数与内模型理论刻画数学宇宙的可能结构。",
        coreObjects: ["ZFC 与独立性证明", "强迫法（Forcing）", "大基数层级", "描述集合论与决定性公理"],
        undergradBridge: "从本科集合运算、康托尔对角线法与选择公理过渡到超限归纳、序数算术及独立性模型构造。",
        keyPapers: [
          { title: "Set Theory (3rd Millennium Edition)", authors: "Thomas Jech", year: 2003, note: "现代集合论百科全书式标准教材" },
          { title: "Set Theory: An Introduction to Independence Proofs", authors: "Kenneth Kunen", year: 2011, note: "强迫法与独立性证明经典入门" }
        ],
        externalLinks: [
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "nLab · Set Theory", url: "https://ncatlab.org/nlab/show/set+theory" }
        ],
        openProblems: ["Woodin 的 Ultimate-L 猜想与广义连续统假设的规范公理选择", "奇异基数假设（SCH）与 pcf 理论中的精细基数算术上界"]
      },
      "模型论": {
        en: "Model Theory",
        msc: "03C",
        summary: "把形式理论的句法性质转化为数学结构的几何与代数性质，近年来通过 o-极小性与稳定理论在丢番图几何（Pila–Wilkie 定理）与算术几何中产生深远突破。",
        coreObjects: ["紧致性与量词消去", "Shelah 稳定性与 NIP 理论", "o-极小结构", "Hrushovski 几何模型论"],
        undergradBridge: "从一阶完全性定理与可数模型存在性（Löwenheim–Skolem）出发，学习超滤子、超积与类型空间。",
        keyPapers: [
          { title: "Model Theory: An Introduction", authors: "David Marker", year: 2002, note: "GTM 217，代数与逻辑并重的现代模型论入门" },
          { title: "Tame Topology and o-minimal Structures", authors: "Lou van den Dries", year: 1998, note: "o-极小驯顺几何标准教材" }
        ],
        externalLinks: [
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "nLab · Model Theory", url: "https://ncatlab.org/nlab/show/model+theory" }
        ],
        openProblems: [" Zilber 指数域猜想（伪指数域与复指数域的同构判定）", "无界秩 NIP 结构的精细几何分类与算术应用"]
      },
      "证明论": {
        en: "Proof Theory",
        msc: "03F",
        summary: "把数学证明本身作为有限或超限组合对象来分析，涵盖切消定理、序数分析、构造性类型论以及面向计算机核验的形式化证明工程。",
        coreObjects: ["矢列演算与切消定理", "Gentzen 序数分析", "直觉主义与构造性逻辑", "依赖类型论与证明助手"],
        undergradBridge: "从自然演绎、演绎定理、Peano 公理与 Gödel 第二不完备性定理进入结构证明论和 Curry–Howard 对应。",
        keyPapers: [
          { title: "Basic Proof Theory", authors: "A. S. Troelstra, H. Schwichtenberg", year: 2000, note: "结构证明论与切消分析标准参考" },
          { title: "Proofs and Types", authors: "Jean-Yves Girard", year: 1989, note: "线性逻辑、System F 与类型论经典著作" }
        ],
        externalLinks: [
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "Lean 4 Mathlib", url: "https://leanprover-community.github.io/mathlib4_docs/" }
        ],
        openProblems: ["二阶算术高阶子系统（如 Π¹₂-CA₀）的显式序数分析", "证明复杂性中 Frege/扩展 Frege 系统超多项式下界（关联 NP vs coNP）"]
      },
      "可计算性理论": {
        en: "Computability Theory",
        msc: "03D",
        summary: "研究算法可判定性与相对可计算性的精细层级结构，探讨图灵度偏序、算法随机性（Martin-Löf 随机）以及经典数学定理的可计算内容。",
        coreObjects: ["图灵机与部分递归函数", "图灵度与跳跃算子", "优先方法（Priority Method）", "Kolmogorov 复杂度与算法随机性"],
        undergradBridge: "以递归函数、停机问题不可判定与 Gödel 编码为基础，转向算术/解析分层与相对可计算归约。",
        keyPapers: [
          { title: "Turing Computability: Theory and Applications", authors: "Robert I. Soare", year: 2016, note: "图灵度与可计算枚举集权威专著" },
          { title: "Algorithmic Randomness and Complexity", authors: "Rodney G. Downey, Denis R. Hirschfeldt", year: 2010, note: "算法随机性与可计算分析的现代综述" }
        ],
        externalLinks: [
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "arXiv cs.LO", url: "https://arxiv.org/list/cs.LO/recent" }
        ],
        openProblems: ["图灵度结构自同构群的平凡性（刚性猜想）", "高阶随机性与遍历论/测度论定理有效版本的精确等价刻画"]
      },
      "范畴论与数学基础": {
        en: "Category Theory and Foundations",
        msc: "18-XX",
        summary: "以对象间的态射、泛性质、伴随函子与高阶同伦结构统摄现代数学，已从代数拓扑工具演变为代数几何、数学物理与类型论的通用基础语言。",
        coreObjects: ["伴随函子与极限/余极限", "Yoneda 引理与单子", "Topos 与内逻辑", "∞-范畴与同伦类型论"],
        undergradBridge: "将《高等代数》《抽象代数》中的直积、商群、张量积与自由对象抽象为泛性质，进而掌握函子与自然变换。",
        keyPapers: [
          { title: "Category Theory in Context", authors: "Emily Riehl", year: 2016, note: "面向现代数学研究生的极佳范畴论入门" },
          { title: "Higher Topos Theory", authors: "Jacob Lurie", year: 2009, note: "∞-范畴与高阶 Topos 理论奠基巨著" }
        ],
        externalLinks: [
          { label: "nLab · Category Theory", url: "https://ncatlab.org/nlab/show/category+theory" },
          { label: "arXiv math.CT", url: "https://arxiv.org/list/math.CT/recent" }
        ],
        openProblems: ["模型无关的综合 ∞-范畴理论（如 Riehl–Verity ∞-宇宙）的完全形式化", "高阶 Topos 内逻辑在导出几何中的统一语义刻画"]
      },
      "数学哲学与基础问题": {
        en: "Philosophy and Foundations of Mathematics",
        msc: "00A30",
        summary: "围绕数学对象的本体论地位、公理选择准则、结构主义视角以及逆向数学中的公理强度校准，反思形式证明与人类理解的关系。",
        coreObjects: ["逆向数学五大系统（RCA₀ 至 Π¹₁-CA₀）", "数学结构主义", "新公理评估标准", "计算机辅助证明的认识论"],
        undergradBridge: "结合不完备性定理、选择公理等价命题与非欧几何公理独立性，探讨“数学真理”与“形式可证”的张力。",
        keyPapers: [
          { title: "Subsystems of Second Order Arithmetic", authors: "Stephen G. Simpson", year: 2009, note: "逆向数学标准权威著作" },
          { title: "Philosophy of Mathematics: Structure and Ontology", authors: "Stewart Shapiro", year: 1997, note: "数学结构主义代表作" }
        ],
        externalLinks: [
          { label: "Stanford Encyclopedia · Philosophy of Mathematics", url: "https://plato.stanford.edu/entries/philosophy-mathematics/" },
          { label: "arXiv math.HO", url: "https://arxiv.org/list/math.HO/recent" }
        ],
        openProblems: ["如何为独立于 ZFC 的核心命题建立跨学派共识的“新基础公理”", "AI 辅助形式化证明对人类数学解释力与同行评审范式的重构"]
      },
      "Lean 4 与 Mathlib 生态": {
        en: "Lean 4 and Mathlib Ecosystem",
        msc: "03B35 / 68V20",
        summary: "以带宇宙层级的依赖类型论（归纳构造演算变体）为小内核，Lean 4 与全球协作的 Mathlib 数学库已形式化数十万条定理，完成 Liquid Tensor Experiment、PFR 猜想等前沿验证，并成为 AI 定理证明的核心基准。",
        coreObjects: ["依赖类型与命题即类型（Prop）", "类型类（Typeclass）层级与 Mathlib 架构", "元编程与策略（Tactics）自动化", "前沿论文协同 Blueprint 工作流"],
        undergradBridge: "具备离散数学、强归纳法与抽象代数基础后，可通过《Mathematics in Lean》直接在浏览器或本地验证从极限到概形的严格证明。",
        keyPapers: [
          { title: "The Lean 4 Theorem Prover and Programming Language", authors: "Leonardo de Moura, Sebastian Ullrich", year: 2021, note: "Lean 4 架构与元编程设计论文" },
          { title: "The Lean Mathematical Library", authors: "The mathlib Community", year: 2020, note: "Mathlib 单一统一数学库工程范式论文" }
        ],
        externalLinks: [
          { label: "Mathlib 4 在线文档", url: "https://leanprover-community.github.io/mathlib4_docs/" },
          { label: "Lean Community 官网", url: "https://leanprover-community.github.io/" },
          { label: "arXiv cs.LO", url: "https://arxiv.org/list/cs.LO/recent" }
        ],
        openProblems: ["费马大定理（Kevin Buzzard 领导项目）等超大规模现代数论证明的全流程形式化", "大语言模型与符号证明器深度融合实现研究级引理的自动发现与检索"]
      },
      "∞-范畴理论": {
        en: "Infinity-Category Theory",
        msc: "18N60",
        summary: "把态射间的严格等式放宽为高阶同伦等价（(∞,1)-范畴），借助 Joyal 拟范畴与单纯集消除同调代数和拓扑中的繁琐严格化障碍，已成为导出代数几何、稳定同伦论与现代数学物理的标准语言。",
        coreObjects: ["拟范畴（Quasi-categories）与 Kan 复形", "∞-极限、伴随与 Kan 扩张", "稳定 ∞-范畴与 t-结构", "对称幺半 ∞-范畴与代数结构"],
        undergradBridge: "先掌握普通范畴论的伴随/极限与代数拓扑中的基本群、CW 复形及导出函子，再过渡到单纯集与同伦极限。",
        keyPapers: [
          { title: "Higher Topos Theory", authors: "Jacob Lurie", year: 2009, note: "拟范畴与高阶 Topos 权威参考" },
          { title: "Elements of ∞-Category Theory", authors: "Emily Riehl, Dominic Verity", year: 2022, note: "模型无关的 ∞-范畴现代导论" }
        ],
        externalLinks: [
          { label: "Kerodon (Lurie 在线教材)", url: "https://kerodon.net/" },
          { label: "nLab · (∞,1)-category", url: "https://ncatlab.org/nlab/show/(infinity,1)-category" },
          { label: "arXiv math.CT", url: "https://arxiv.org/list/math.CT/recent" }
        ],
        openProblems: ["(∞,n)-范畴（n ≥ 2）的实用计算工具与扩展拓扑量子场论（Cobordism Hypothesis）完整证明细节", "∞-范畴基础在交互式证明助手中的原生高效形式化"]
      },
      "同伦类型论": {
        en: "Homotopy Type Theory",
        msc: "03B38 / 55U35",
        summary: "在 Martin-Löf 依赖类型论中把类型解释为空间、等式证明解释为路径，并引入 Voevodsky 单价公理（等价即相等），实现“综合同伦论”与结构不变的形式化数学基础。",
        coreObjects: ["恒等类型与路径归纳", "Voevodsky 单价公理（Univalence）", "高阶归纳类型（HITs）", "立方类型论（Cubical Type Theory）"],
        undergradBridge: "从依赖类型论、函数空间和基本群概念进入，体会“无需点集拓扑即可在类型论内部计算球面同伦群”。",
        keyPapers: [
          { title: "Homotopy Type Theory: Univalent Foundations of Mathematics", authors: "Univalent Foundations Program", year: 2013, note: "HoTT 开源圣经（HoTT Book）" },
          { title: "Cubical Type Theory: A Constructive Interpretation of the Univalence Axiom", authors: "C. Cohen, T. Coquand, S. Huber, A. Mörtberg", year: 2018, note: "赋予单价公理可计算性的立方类型论突破" }
        ],
        externalLinks: [
          { label: "nLab · Homotopy Type Theory", url: "https://ncatlab.org/nlab/show/homotopy+type+theory" },
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" }
        ],
        openProblems: ["在 HoTT 中建立无严格等式辅助的完整单纯类型论（Simplicial Type Theory）与半单纯类型构造", "单价基础在一般高阶 Topos 语义中的完备相干解释"]
      },
      "强迫法": {
        en: "Forcing",
        msc: "03E40",
        summary: "由 Paul Cohen 创立的集合论模型扩张技术，通过向基模型添加通有滤子构造满足目标组合或基数性质的新 ZFC 模型，是证明连续统假设等独立性结果的核心引擎。",
        coreObjects: ["偏序集与通有滤子（Generic Filter）", "迭代强迫（Iterated Forcing）", "恰当强迫公理（PFA）与马丁极大公理（MM）", "布尔值模型"],
        undergradBridge: "先熟悉偏序集、滤子/超滤子与 ZFC 相对相容性概念，再理解力迫关系如何定义在基模型内部。",
        keyPapers: [
          { title: "The Independence of the Continuum Hypothesis", authors: "Paul J. Cohen", year: 1963, note: "开创强迫法并获菲尔兹奖的奠基论文" },
          { title: "Proper and Improper Forcing", authors: "Saharon Shelah", year: 1998, note: "现代迭代强迫理论的系统专著" }
        ],
        externalLinks: [
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "nLab · Forcing", url: "https://ncatlab.org/nlab/show/forcing" }
        ],
        openProblems: ["强迫公理（如 MM++）与大基数内模型理论之间的相容边界与统一图景"]
      },
      "大基数理论": {
        en: "Large Cardinals",
        msc: "03E55",
        summary: "研究不可达、可测、超紧、Woodin 等超越 ZFC 可证存在性的强无穷公理层级，它以惊人的线性相容强度标尺校准整个现代数学基础理论。",
        coreObjects: ["不可达与马洛基数", "可测基数与初等嵌入", "Woodin 基数与射影决定性", "超紧与巨大基数"],
        undergradBridge: "从基数算术、共尾度与超滤子概念起步，理解初等嵌入的临界点如何生成大基数层级。",
        keyPapers: [
          { title: "The Higher Infinite: Large Cardinals in Set Theory from Their Beginnings", authors: "Akihiro Kanamori", year: 2009, note: "大基数理论权威经典专著" }
        ],
        externalLinks: [
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "nLab · Large Cardinal", url: "https://ncatlab.org/nlab/show/large+cardinal" }
        ],
        openProblems: ["是否存在超越超紧基数的典范内模型（Inner Model Problem at Supercompact Level）"]
      },
      "o-极小结构": {
        en: "o-Minimal Structures",
        msc: "03C64",
        summary: "把实数轴上仅能定义有限个区间与点的“驯顺拓扑”公理化，实现 Grothendieck 的温和几何构想，成为证明 André–Oort 猜想与 Hodge 轨迹代数性的决定性工具。",
        coreObjects: ["单元分解定理（Cell Decomposition）", "实指数域 R_exp 与受限解析函数 R_an", "Pila–Wilkie 有理点计数定理", "可定义解析几何"],
        undergradBridge: "从实代数集（Tarski–Seidenberg 量词消去）与半代数几何出发，过渡到一般可定义集族的维数与三角剖分。",
        keyPapers: [
          { title: "The Rational Points of a Definable Set", authors: "Jonathan Pila, Alex J. Wilkie", year: 2006, note: "以 o-极小计数开启丢番图几何革命的里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["Pila–Wilkie 定理中的多对数（polylogarithmic）界改进猜想（Wilkie 猜想）"]
      },
      "Topos 理论": {
        en: "Topos Theory",
        msc: "18B25",
        summary: "由 Grothendieck 为 étale 上同调创立的“广义拓扑空间”概念，既作为代数几何的层范畴，又构成直觉主义高阶逻辑的广义集合宇宙。",
        coreObjects: ["Grothendieck 拓扑与层范畴", "初等 Topos 与子对象分类子", "几何态射与点", "Mitchell–Bénabou 内语言"],
        undergradBridge: "从拓扑空间上的连续函数层与集合范畴的笛卡尔闭性出发，理解层化函子与逻辑量词的伴随刻画。",
        keyPapers: [
          { title: "Sheaves in Geometry and Logic", authors: "Saunders Mac Lane, Ieke Moerdijk", year: 1992, note: "兼顾几何与逻辑视角的 Topos 经典导论" }
        ],
        externalLinks: [
          { label: "nLab · Topos", url: "https://ncatlab.org/nlab/show/topos" },
          { label: "Stacks Project · Sites and Sheaves", url: "https://stacks.math.columbia.edu/tag/00VH" }
        ],
        openProblems: ["Caramello 桥梁理论下不同数学理论共享同一分类 Topos 的系统对偶发掘"]
      }
    },
    meta: {
      "公理化集合论": ["Axiomatic Set Theory", "03E30", "以 ZFC、NBG 等形式公理系统刻画集合宇宙并检验各公理的独立性。"],
      "描述集合论": ["Descriptive Set Theory", "03E15", "研究波兰空间中的 Borel、解析与射影可定义集及等价关系复杂度。"],
      "基数算术": ["Cardinal Arithmetic", "03E10", "分析无穷基数的幂运算规律与 Shelah pcf 理论给出的组合约束。"],
      "集合论组合学": ["Combinatorial Set Theory", "03E05", "探讨无穷图划分、树、俱乐部与静止集等超限组合原理。"],
      "内模型理论": ["Inner Model Theory", "03E45", "构造类似 Gödel L 的典范可构模型以精确定位大基数的最小实现。"],
      "决定性公理": ["Axiom of Determinacy", "03E60", "通过无穷双人博弈必有必胜策略来统一描述集合论的正则性与大基数。"],
      "稳定性理论": ["Stability Theory", "03C45", "借助 Morley 秩与分叉独立性将一阶完全理论划分为可分类与野性谱系。"],
      "分类理论": ["Classification Theory", "03C45", "研究一阶理论在不同基数上非同构模型个数的谱函数与结构定理。"],
      "有限模型论": ["Finite Model Theory", "03C13", "限定于有限结构研究一阶/高阶逻辑表达力，直接关联描述复杂性与数据库查询。"],
      "模型完备性": ["Model Completeness", "03C35", "刻画嵌入即初等嵌入的理论（如代数闭域与实闭域）及其量词消去性质。"],
      "模型论代数": ["Model-Theoretic Algebra", "03C60", "运用稳定性、赋值域与微分域模型论研究群、环与域的代数结构。"],
      "模型论几何": ["Geometric Model Theory", "03C45", "借助可定义群、Zariski 几何与伪有限结构求解代数与算术几何问题。"],
      "算术模型论": ["Models of Arithmetic", "03C62", "研究 Peano 算术的非标准模型结构、自同构群与初等端扩张。"],
      "经典证明论": ["Classical Proof Theory", "03F03", "研究矢列演算、自然演绎、正规化与切消定理等形式证明结构变换。"],
      "序数分析": ["Ordinal Analysis", "03F15", "以递归序数精确度量形式算术与集合论子系统的证明论强度。"],
      "证明复杂性": ["Proof Complexity", "03F20", "比较不同命题证明系统的最短证明长度下界，直接面向 NP vs coNP 核心问题。"],
      "直觉主义逻辑": ["Intuitionistic Logic", "03B20", "舍弃排中律的构造性推理体系，以 BHK 解释与 Heyting 代数为语义。"],
      "构造性数学": ["Constructive Mathematics", "03F60", "要求存在性证明必须给出显式构造算法，在类型论与可计算分析中焕发活力。"],
      "类型论": ["Type Theory", "03B15", "以类型约束项的构造以规避悖论，构成函数式编程与现代定理证明器底座。"],
      "依赖类型理论": ["Dependent Type Theory", "03B38", "允许类型依赖于值，将数学命题统一编码为类型并支撑 Lean/Coq/Agda 内核。"],
      "递归论": ["Recursion Theory", "03D25", "研究递归函数、可计算枚举集及其归约结构的经典可计算性核心分支。"],
      "图灵可计算性": ["Turing Computability", "03D10", "围绕图灵机、Church–Turing 论题与带神谕计算刻画有效算法的边界。"],
      "计算度理论": ["Degree Theory", "03D28", "分析图灵度、m-度与算术分层构成的偏序代数结构及其不可解性。"],
      "算法随机性": ["Algorithmic Randomness", "03D32", "通过可计算检验、鞅与不可压缩性严格定义单个无穷二进制序列的随机性。"],
      "计算不可约性": ["Computational Irreducibility", "03D10", "刻画某些演化过程无法通过解析捷径跳过逐步模拟而预测其长期状态的现象。"],
      "可计算结构理论": ["Computable Structure Theory", "03C57", "研究可数代数结构的可计算表示、范畴性与有效同构的复杂度。"],
      "范畴论": ["Category Theory", "18A05", "通过对象、态射、函子、自然变换与伴随关系提炼跨学科统一结构。"],
      "高阶范畴论": ["Higher Category Theory", "18N05", "在态射之间继续引入高阶 2-态射乃至 n-态射，刻画相干等价与几何分层。"],
      "范畴逻辑": ["Categorical Logic", "03G30", "把逻辑理论视为带结构的范畴、把模型视为保结构函子，打通逻辑与几何。"],
      "范畴化数学": ["Categorification", "18N99", "把集合与数提升为范畴与函子、把恒等式提升为自然同构（如 Khovanov 同调）。"],
      "范畴论在几何与代数中的应用": ["Applications of Category Theory in Geometry and Algebra", "18F99", "运用层、导出函子、叠与单子组织现代代数几何、表示论与拓扑工具链。"],
      "数学存在性问题": ["Mathematical Existence", "00A30", "探讨抽象数学对象究竟是被发现的柏拉图实体还是心智与形式规则的构造。"],
      "数学真理与证明": ["Mathematical Truth and Proof", "00A30", "围绕 Gödel 定理与形式化实践分析语义真值与可推导性之间的根本差异。"],
      "数学结构主义": ["Mathematical Structuralism", "00A30", "主张数学研究的是同构不变的关系模式而非孤立个体的内在属性。"],
      "公理体系": ["Axiomatic Systems", "03A05", "研究形式公理集的相容性、独立性、完备性与范畴性准则。"],
      "逆向数学": ["Reverse Mathematics", "03B30", "从经典数学定理反推证明它所需的最小集合存在公理集。"],
      "不可达基数": ["Inaccessible Cardinals", "03E55", "作为正则强极限基数，提供 ZFC 集合论的自然传递模型阶梯起点。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R01.seminars = [
  ["公理化集合论","集合论","分离公理","替换公理","从集合取子集和收集函数值，哪一步需要替换？"],
  ["描述集合论","集合论","波兰空间","解析集","闭集的连续投影为什么可能离开 Borel 层级？"],
  ["基数算术","集合论","共尾数","幂集","奇异基数处，对角论证能给幂集大小哪些下界？"],
  ["集合论组合学","集合论","划分关系","齐性集","可数 Ramsey 论证在哪一步难以直接推广到不可数情形？"],
  ["内模型理论","集合论","可构造层级","绝对性","只允许可定义子集时，哪些实数会进入下一层？"],
  ["决定性公理","集合论","无穷博弈","必胜策略","开胜集如何把无限博弈的获胜转成有限见证？"],
  ["稳定性理论","模型论","类型空间","序性质","可定义线性序如何制造大量不同的类型？"],
  ["分类理论","模型论","同构谱","饱和模型","固定基数后，哪些不变量仍能区分模型？"],
  ["有限模型论","模型论","有限结构","量词秩","怎样用有限轮博弈区分两条不同长度的路径？"],
  ["模型完备性","模型论","初等嵌入","存在公式","子模型中哪些方程的可解性必须向下保持？"],
  ["模型论代数","模型论","代数闭域","量词消去","消去一个变量怎样改变多项式方程组的描述？"],
  ["模型论几何","模型论","预几何","代数闭包","交换公理如何保证基数目不依赖选基？"],
  ["算术模型论","模型论","非标准模型","紧致性","为何每个有限约束都可满足就能造出大于所有标准数的元？"],
  ["经典证明论","证明论","相继式","切消","删去中间引理如何影响证明树的大小？"],
  ["序数分析","证明论","良序","超限归纳","归约步骤如何对应严格下降的序数度量？"],
  ["证明复杂性","证明论","归结宽度","证明长度","限制每行允许的文字数怎样影响反驳规模？"],
  ["直觉主义逻辑","证明论","Kripke 框架","强迫关系","怎样用两个世界说明排中律并非普遍有效？"],
  ["构造性数学","证明论","构造性存在","见证提取","存在证明在哪一步给出可计算的对象？"],
  ["类型论","证明论","类型判断","归约","函数应用如何同时对应证明中的蕴涵消去？"],
  ["依赖类型理论","证明论","依赖积","依赖和","向量长度能否直接写进函数输入类型？"],
  ["递归论","可计算性理论","部分递归函数","有效枚举","通用求值函数为何不能同时处处有定义且枚举所有全函数？"],
  ["图灵可计算性","可计算性理论","图灵机","停机集","假定停机判定器存在，怎样让它处理自身编码？"],
  ["计算度理论","可计算性理论","图灵归约","跳跃算子","增加停机集合预言机能决定哪些新问题？"],
  ["算法随机性","可计算性理论","前缀复杂度","有效零测集","有限前缀的可压缩性如何与随机性检验相联系？"],
  ["计算不可约性","可计算性理论","局部更新","预测复杂度","给定自动机与时间尺度，怎样比较逐步模拟和直接预测？"],
  ["可计算结构理论","可计算性理论","可计算呈示","可计算同构","两个可计算副本抽象同构能否保证存在可计算同构？"],
  ["范畴论","范畴论与数学基础","自然变换","泛性质","为何两个积对象之间存在唯一保持投影的同构？"],
  ["高阶范畴论","范畴论与数学基础","二态射","相干性","复合只在同构意义下结合时要补哪些相容图？"],
  ["范畴逻辑","范畴论与数学基础","子对象","内部语言","拉回怎样模拟逻辑公式中的变量代换？"],
  ["范畴化数学","范畴论与数学基础","去范畴化","直和","怎样让向量空间直和对应自然数加法？"],
  ["范畴论在几何与代数中的应用","范畴论与数学基础","伴随函子","层","限制映射如何把局部代数数据拼为整体？"],
  ["数学存在性问题","数学哲学与基础问题","存在量词","本体承诺","同一存在命题在形式主义与实在论下如何解释？"],
  ["数学真理与证明","数学哲学与基础问题","可证性","模型真值","标准自然数中为真与某公理系统可证有何差别？"],
  ["数学结构主义","数学哲学与基础问题","同构不变量","结构位置","哪些关于自然数的命题不依赖其集合编码？"],
  ["公理体系","数学哲学与基础问题","独立性","相对相容性","怎样用两个模型检验一条公理是否独立？"],
  ["逆向数学","数学哲学与基础问题","弱基系统","反向蕴涵","从定理反推公理时为何必须固定基础系统？"],
  ["不可达基数","大基数理论","正则基数","强极限","构造秩初段模型时两条条件分别控制哪种闭性？"]
];

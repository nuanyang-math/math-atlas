(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R11 = {
    galaxy: "R11",
    entries: {
      "组合数学与离散数学": {
        en: "Combinatorics and Discrete Mathematics",
        msc: "05-XX",
        summary: "研究有限与离散结构的计数、极值阈值、代数对称、随机相变与加性规律；当代突破频出（拟阵 Hodge 理论获菲尔兹奖、Ramsey 指数界 88 年来首次实质改进、多项式 Freiman–Ruzsa 猜想解决与高维扩展图）。",
        coreObjects: ["图论、谱扩展图与极值图论", "概率方法与随机图阈值", "代数组合与拟阵 Hodge 理论", "Ramsey 理论、加性组合与离散几何"],
        undergradBridge: "由《组合数学》生成函数、容斥、Burnside 引理与《图论》匹配、平面图与 Ramsey 下界直接进入现代极值与概率组合。",
        keyPapers: [
          { title: "The Probabilistic Method (4th ed.)", authors: "Noga Alon, Joel H. Spencer", year: 2016, note: "现代概率组合学不朽圣经" },
          { title: "Enumerative Combinatorics Vol. 1 & 2", authors: "Richard P. Stanley", year: 2012, note: "枚举与代数组合学权威双卷本" }
        ],
        externalLinks: [
          { label: "arXiv math.CO (Combinatorics)", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["对角 Ramsey 数 R(k,k) 的精确指数底数常数（2023 Campos–Griffiths–Morris–Sahasrabudhe 改进至 (4-ε)^k 之后）", "Hadwiger 图着色猜想与 Rota 基猜想"]
      },
      "图论": {
        en: "Graph Theory",
        msc: "05C",
        summary: "研究顶点与边组成的离散网络结构，核心前沿包括图极限（Graphons）与 Szemerédi 正则性引理、Robertson–Seymour 图子式（Graph Minors）理论、拉马努金扩展图与超图极值。",
        coreObjects: ["Szemerédi 正则性引理与图极限", "Robertson–Seymour 图子式结构定理", "谱图论与拉马努金扩展图", "超图匹配与图着色猜想"],
        undergradBridge: "从平面图欧拉公式、Kuratowski 定理、Kőnig 匹配覆盖定理与五色定理迈向现代结构与极值图论。",
        keyPapers: [
          { title: "Graph Theory (5th ed.)", authors: "Reinhard Diestel", year: 2017, note: "GTM 173，严谨精炼的现代图论首选研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["Hadwiger 猜想（无 K_t 子式的图是否可 (t-1)-着色）与 Erdős–Hajnal 诱发子图猜想"]
      },
      "枚举组合学": {
        en: "Enumerative Combinatorics",
        msc: "05A",
        summary: "通过普通/指数生成函数、组合种（Joyal Species）、奇点解析组合学与双射构造，精确统计并渐近估计置换、分拆、树、平面地图与网格路径。",
        coreObjects: ["生成函数与解析组合学奇点分析", "组合种（Combinatorial Species）", "偏序集 Möbius 反演与格路径", "置换模式避让（Stanley–Wilf 猜想）"],
        undergradBridge: "由本科生成函数卷积、整数分拆、Catalan 数与 Stirling 数递推起步。",
        keyPapers: [
          { title: "Analytic Combinatorics", authors: "Philippe Flajolet, Robert Sedgewick", year: 2009, note: "以复分析奇点精确求解渐近计数的现代权威巨著" }
        ],
        externalLinks: [
          { label: "OEIS (在线整数数列百科全书)", url: "https://oeis.org/" },
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["一般避免特定模式置换数的精确渐近增长常数与高维平面分拆统一双射"]
      },
      "极值组合学": {
        en: "Extremal Combinatorics",
        msc: "05D",
        summary: "回答“在不出现某禁用子结构（团、算术级数、向日葵）的前提下，离散系统最多能有多大”，容器方法（Hypergraph Containers）与标志代数正在重塑该领域。",
        coreObjects: ["Turán 与 Erdős–Stone 图极值定理", "Ramsey 理论与 Van der Waerden 定理", "超图容器法（Balogh–Morris–Samotij / Saxton–Thomason）", "Erdős–Rado 向日葵引理（Alweiss–Lovett–Wu–Zhang 突破）"],
        undergradBridge: "以鸽巢原理、Mantel 无三角形图极值与二色 Ramsey 递推界为基础切入。",
        keyPapers: [
          { title: "Graph Theory and Additive Combinatorics", authors: "Yufei Zhao", year: 2023, note: "MIT 研究生讲义出版版，生动串联极值图论与加性组合" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["三均匀超图四顶点全边（K_4^(3)）的 Turán 密度猜想（Turán 悬赏问题，猜测为 5/9）", "Erdős 向日葵猜想的最优底数界 (C r)^k"]
      },
      "代数组合学": {
        en: "Algebraic Combinatorics",
        msc: "05E",
        summary: "把对称函数、Young 表、Schubert 多项式、Coxeter 群、团代数以及代数几何中的 Hodge 理论注入组合对象，诞生了 June Huh 菲尔兹奖级的拟阵组合 Hodge 理论。",
        coreObjects: ["Schur 对称函数与 Macdonald 多项式", "Kazhdan–Lusztig 多项式与 Schubert 微积分", "组合 Hodge 理论（Lorentzian 多项式）", "结合方案与代数图论"],
        undergradBridge: "将《高等代数》初等对称多项式与《组合数学》Burnside 引理升级到 Young 表和对称群表示。",
        keyPapers: [
          { title: "Hodge Theory for Combinatorial Geometries", authors: "Karim Adiprasito, June Huh, Eric Katz", year: 2018, note: "Annals，攻克 Heron–Rota–Welsh 对数凹猜想并助 Huh 获菲尔兹奖" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["Schubert 系数与 Kronecker 系数的正组合计数法则（寻找类似 Littlewood–Richardson 的规则）"]
      },
      "概率组合学": {
        en: "Probabilistic Combinatorics",
        msc: "05D40 / 05C80",
        summary: "用随机化构造证明确定性组合对象的存在性（Erdős 概率方法），并研究随机图、随机超图与随机正则结构中的急剧阈值相变（2022 Park–Pham 证明 Kahn–Kalai 期望阈值猜想）。",
        coreObjects: ["一阶/二阶矩法与 Lovász 局部引理", "Erdős–Rényi 随机图相变与巨连通分支", "Talagrand 与 Azuma 集中不等式", "Kahn–Kalai 阈值猜想（Park–Pham 定理）"],
        undergradBridge: "由图论中对角 Ramsey 数的随机染色下界与基础概率期望线性性、马尔可夫不等式直接起步。",
        keyPapers: [
          { title: "A Proof of the Kahn–Kalai Conjecture", authors: "Jinyoung Park, Huy Tuan Pham", year: 2024, note: "Annals，以惊人简短的证明彻底解决随机组合阈值核心猜想" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" },
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["一般单调图性质尖锐阈值窗口宽度的精确普适刻画（Friedgut 纲领延续）"]
      },
      "其他离散方向": {
        en: "Other Topics in Discrete Mathematics",
        msc: "05B / 52C",
        summary: "涵盖拟阵（Matroid）抽象线性无关理论、组合区组设计（Keevash 存在定理）、球堆积（Viazovska 8/24 维突破）以及离散几何入射问题。",
        coreObjects: ["拟阵理论与 Tutte 多项式", "区组设计与斯坦纳系统存在性（Keevash）", "离散几何、入射界与球面堆积（Viazovska）", "组合优化与多面体方法"],
        undergradBridge: "从向量线性无关与图生成树（图拟阵）、有限域正交拉丁方出发，感受抽象组合结构的统一力量。",
        keyPapers: [
          { title: "The Sphere Packing Problem in Dimension 8", authors: "Maryna S. Viazovska", year: 2017, note: "Annals，借助模形式与魔法函数解决 8 维球堆积并获菲尔兹奖" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["高维欧氏空间渐近球堆积密度指数改进与拟阵表示域分类的 Rota 猜想完整发表"]
      },
      "扩展图与高维扩展图": {
        en: "Expander Graphs and High-Dimensional Expanders",
        msc: "05C48 / 68R10",
        summary: "稀疏却高度连通的图与单纯复形（高维扩展图 HDX），由邻接矩阵第二特征值谱隙定量控制，近年来直接驱动了渐近最优局部可测试码（LTC）与好量子 LDPC 纠错码的历史性突破。",
        coreObjects: ["Cheeger 离散不等式与 Ramanujan 最佳谱隙图", "Zig-Zag 积与交错多项式（MSS 双边 Ramanujan 图）", "高维扩展图（HDX）与局部到整体谱传播", "好量子 LDPC 码（Panteleev–Kalachev / Dinur 等）"],
        undergradBridge: "由图连通性、邻接/拉普拉斯矩阵特征值与马尔可夫链快速混合时间出发。",
        keyPapers: [
          { title: "Expander Graphs and Their Applications", authors: "Shlomo Hoory, Nathan Linial, Avi Wigderson", year: 2006, note: "Bull. AMS，扩展图最经典全景综述" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" },
          { label: "arXiv cs.CC", url: "https://arxiv.org/list/cs.CC/recent" }
        ],
        openProblems: ["超越 Bruhat–Tits 建筑的纯组合显式构造有界度高维扩展图（HDX）及其在唯一博弈猜想中的应用"]
      },
      "拟阵的 Hodge 理论": {
        en: "Hodge Theory of Matroids",
        msc: "05B35 / 14T",
        summary: "打破代数簇必须可实现的壁垒，在任意抽象拟阵的组合 Chow 环上直接证明 Poincaré 对偶、硬 Lefschetz 定理与 Hodge–Riemann 双线性关系，并用 Lorentzian 多项式一举攻克多项半世纪组合对数凹猜想。",
        coreObjects: ["拟阵 Chow 环与 Bergman 扇", "Kähler 包（Poincaré、硬 Lefschetz 与 Hodge–Riemann）", "Lorentzian 多项式（Brändén–Huh）", "Kazhdan–Lusztig 拟阵奇异上同调与 Mason 猜想"],
        undergradBridge: "从图生成树计数、特征多项式（色多项式）与实二次型惯性指数出发。",
        keyPapers: [
          { title: "Lorentzian Polynomials", authors: "Petter Brändén, June Huh", year: 2020, note: "Annals，以简洁优雅的解析-组合工具统一离散凸性与拟阵对数凹性" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["非对称拟阵（如定向拟阵）与更一般多面体扇上的完整奇异组合 Hodge 理论"]
      },
      "组合种": {
        en: "Combinatorial Species",
        msc: "05A15 / 18B",
        summary: "André Joyal 创立的范畴化枚举框架，把组合结构视作从有限集与双射范畴到有限集范畴的函子，把生成函数的加、乘、复合与微分提升为自然同构级别的组合操作。",
        coreObjects: ["种函子与指数生成函数（EGF）", "循环指标级数与 Pólya–Burnside 统一", "种的加法、乘法、复合与求导运算", "微分方程的组合种解（树与函数图）"],
        undergradBridge: "从指数生成函数乘法对应“把带标号集合拆成两部分分别装结构”的组合意义直接进入。",
        keyPapers: [
          { title: "Combinatorial Species and Tree-like Structures", authors: "F. Bergeron, G. Labelle, P. Leroux", year: 1998, note: "组合种理论权威标准教材" }
        ],
        externalLinks: [
          { label: "nLab · Combinatorial Species", url: "https://ncatlab.org/nlab/show/species" }
        ],
        openProblems: ["高阶同伦种与操作代数（Operads）在量子场论重整化与代数拓扑中的精细结构对应"]
      },
      "Ramsey 理论": {
        en: "Ramsey Theory",
        msc: "05D10",
        summary: "探讨“完全无序是不可能的”之深层组合规律：无论怎样有限染色，足够大的图、整数集或几何空间必然显现单色团、等差数列或正则构型；2023 年对角 Ramsey 指数底数自 1935 年 Erdős–Szekeres 以来首次获实质突破。",
        coreObjects: ["对角与非对角图 Ramsey 数界", "Campos–Griffiths–Morris–Sahasrabudhe (4-ε)^k 指数改进（2023）", "Van der Waerden、Hales–Jewett 与 Hindman 算术 Ramsey 定理", "超图 Ramsey 塔函数增长与图 Ramsey 大小（Size Ramsey）"],
        undergradBridge: "直接衔接站内《图论》对角 Ramsey 数存在性与 Erdős 概率下界，体会组合上界与随机下界间横亘近百年的巨大缝隙。",
        keyPapers: [
          { title: "An Exponential Improvement for Diagonal Ramsey", authors: "M. Campos, S. Griffiths, R. Morris, J. Sahasrabudhe", year: 2023, note: "突破 88 年 4^k 指数底数壁垒的轰动性组合论文" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["确定 lim_{k→∞} R(k,k)^{1/k} 的精确极限值（目前位于 √2 ≈ 1.414 与 3.993 之间）及显式确定性构造突破下界"]
      },
      "Matroid 理论": {
        en: "Matroid Theory",
        msc: "05B35",
        summary: "Hassler Whitney 把矩阵列线性无关与图无圈生成树抽象为同一公理系统（拟阵），串联了贪心最优算法、Tutte 多项式、射影几何可表示性以及当代轰动数学界的拟阵组合 Hodge 理论。",
        coreObjects: ["基交换公理、秩函数与拟阵对偶", "Tutte 多项式与删除-收缩不变量", "拟阵交（Edmonds 定理）与多拟阵次模优化", "可表示拟阵、禁用子式（Rota 猜想）与组合 Hodge 环"],
        undergradBridge: "由线性无关极大组与图论最小生成树 Kruskal 贪心算法的惊人同构直接切入。",
        keyPapers: [
          { title: "Matroid Theory (2nd ed.)", authors: "James Oxley", year: 2011, note: "拟阵理论全球标准权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["Rota 基猜想（n 个不相交基能否重排为 n 个横截基）与多项式时间近似计数一般拟阵基个数"]
      },
      "加性组合学": {
        en: "Additive Combinatorics",
        msc: "11B30 / 05D",
        summary: "在群的加法与乘法结构张力之间研究和集增长、等差数列（Szemerédi/Green–Tao）、Gowers 一致性范数与逆定理（2023 年 Gowers–Green–Manners–Tao 攻克多项式 Freiman–Ruzsa 猜想并同步在 Lean 4 形式化），深度联结调和分析、遍历论与理论计算机。",
        coreObjects: ["Freiman–Ruzsa 逆和集定理与 PFR 猜想解决（2023）", "Gowers 高阶一致性范数与幂零流形逆定理", "Szemerédi 定理与 Kelley–Meka 三项等差数列指数突破（2023）", "Erdős–Szemerédi 乘加（Sum-Product）估计"],
        undergradBridge: "由有限阿贝尔群离散傅里叶变换、加性能量与鸽巢原理即可推导出首条非平凡和集与三项等差数列上界。",
        keyPapers: [
          { title: "Additive Combinatorics", authors: "Terence Tao, Van H. Vu", year: 2006, note: "加性组合学领域奠基性标准教材" },
          { title: "Strong Bounds for 3-Progressions", authors: "Zander Kelley, Raghu Meka", year: 2023, note: "突破 70 年障碍大幅提升 Roth 无三项等差数列子集上界的里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" },
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" }
        ],
        openProblems: ["四项及更长等差数列（Szemerédi 密度界）与整数环乘加问题最优指数 max(|A+A|,|A·A|) ≫ |A|^{2-ε}"]
      }
    },
    meta: {
      "极值图论": ["Extremal Graph Theory", "05C35", "研究不含给定禁用子图的最大边数（Turán 问题）及密集图的正则性分解结构。"],
      "随机图": ["Random Graphs", "05C80", "研究 Erdős–Rényi、随机正则与几何随机图的连通阈值、团数与相变临界窗口。"],
      "代数图论": ["Algebraic Graph Theory", "05C50", "借助邻接矩阵、自同构群与 Cayley 图代数工具刻画图的对称与正则性质。"],
      "谱图论": ["Spectral Graph Theory", "05C50", "通过图拉普拉斯矩阵与邻接矩阵特征值分析图割、扩散速率、聚类与扩展性。"],
      "超图理论": ["Hypergraph Theory", "05C65", "允许边连接任意多个顶点的图推广，面临超图正则性、匹配与 Turán 密度等核心挑战。"],
      "图着色": ["Graph Coloring", "05C15", "研究顶点着色、边着色、列表着色、色数界及四色定理与 Hadwiger 猜想。"],
      "网络结构": ["Network Structure", "05C82", "分析真实大规模图中的社群模块度、小世界路径长度、无标度幂律与核心-边缘结构。"],
      "图上的算法": ["Graph Algorithms", "05C85", "设计最短路、最大流、匹配、图同构（Babai 拟多项式算法）与动态图高效算法。"],
      "生成函数": ["Generating Functions", "05A15", "把离散序列编码为形式幂级数或解析函数，用代数与复分析工具提取通项和渐近公式。"],
      "组合恒等式": ["Combinatorial Identities", "05A19", "利用双射、q-模拟、WZ 机械证明法与超几何级数建立并验证离散求和恒等式。"],
      "置换组合学": ["Permutation Combinatorics", "05A05", "研究置换统计量（逆序数、下降数）、模式避让、RSK 对应与对称群组合结构。"],
      "枚举结构": ["Enumerative Structures", "05A", "系统计数树、三角剖分、平面地图、杨表与带约束格路径等经典组合族。"],
      "Ramsey 理论": ["Ramsey Theory", "05D10", "揭示“足够大的无序系统必然包含高度有序单色子结构”的组合普遍定律。"],
      "极值集合系统": ["Extremal Set Theory", "05D05", "围绕 Sperner 反链定理、Erdős–Ko–Rado 相交族与向日葵引理估计集族规模极限。"],
      "禁用子结构": ["Forbidden Substructures", "05D", "刻画排除特定子图、诱发子图或矩阵模式后剩余组合族的渐近密度与结构分解。"],
      "稀疏结构": ["Sparse Combinatorial Structures", "05C", "研究有界平均度、有界树宽与无处稠密（Nowhere Dense）图类的结构与算法性质。"],
      "对称函数": ["Symmetric Functions", "05E05", "对称多项式环中的 Schur、Hall–Littlewood 与 Macdonald 基，连接表示论与几何。"],
      "组合表示论": ["Combinatorial Representation Theory", "05E10", "用杨表、晶体图与组合双射刻画对称群、一般线性群与 Hecke 代数的表示分解。"],
      "代数结构与组合对象": ["Algebraic Structures and Combinatorial Objects", "05E", "借助偏序集、多面体、Coxeter 复形与 Hopf 代数统一表达组合运算规律。"],
      "随机结构": ["Random Combinatorial Structures", "05D40", "研究随机置换、随机树、随机平面地图与随机满足性（k-SAT）的极限形状与相变。"],
      "随机过程中的组合问题": ["Combinatorics in Stochastic Processes", "60C05", "分析随机游走局部时、渗流簇、合并过程与随机排序中的组合计数与概率耦合。"],
      "概率方法": ["Probabilistic Method", "05D40", "通过构造恰当概率空间证明满足极值或非对称组合性质的对象必定以正概率存在。"],
      "Sum-product 问题": ["Sum-Product Problem", "11B30", "研究有限集合在加法和乘法下同时保持小规模的根本障碍及其在有限域/实数上的界。"],
      "算术结构": ["Arithmetic Structure", "11B", "刻画整数或有限群子集中等差数列、多项式构型与广义 Bohr 集的出现密度。"],
      "加性能量": ["Additive Energy", "11B30", "计数四元组 a+b=c+d 的个数，作为连接集合加法结构与傅里叶 L⁴ 范数的核心桥梁。"],
      "加性数论的组合方法": ["Combinatorial Methods in Additive Number Theory", "11B", "以 Balog–Szemerédi–Gowers 定理、多项式方法与熵不等式解决经典加性数论难题。"],
      "Matroid 理论": ["Matroid Theory", "05B35", "同时抽象线性代数向量无关性与图论无圈边集的公理结构，是贪心算法与组合 Hodge 核心。"],
      "设计理论": ["Design Theory", "05B05", "研究平衡不完全区组设计、正交拉丁方与有限几何结构在实验设计和编码中的应用。"],
      "编码组合学": ["Combinatorial Coding Theory", "94B", "围绕 Hamming 界、球堆积界、覆盖半径与组合设计的极值纠错码构造。"],
      "离散几何": ["Discrete Geometry", "52C", "研究点线入射（Szemerédi–Trotter）、凸多面体、球堆积与 Helly/Radon 组合几何定理。"],
      "组合优化": ["Combinatorial Optimization", "90C27", "在离散可行集上利用多面体面描述、次模函数与拟阵交求解最小代价最优解。"],
      "组合算法": ["Combinatorial Algorithms", "05C85", "面向流、匹配、着色、采样与计数问题设计精确与近似多项式时间离散算法。"],
      "计算离散几何": ["Computational Discrete Geometry", "52B55", "研究高维凸包、Voronoi 图、超平面排列与多面体体积计算的算法复杂度。"],
      "着色数的上界": ["Upper Bounds for Chromatic Number", "05C15", "涵盖 Brooks 定理、Johansson 无三角形图界与概率染色法对图色数的渐近精细约束。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R11.seminars = [
  ["极值图论","图论","禁用子图","极值边数","禁止三角形时为何应比较平衡二部图？"],
  ["随机图","图论","独立边","阈值","孤立点消失和连通性出现有何关系？"],
  ["代数图论","图论","自同构群","轨道","顶点传递与边传递能否相互推出？"],
  ["谱图论","图论","拉普拉斯矩阵","谱隙","零特征值的重数如何计数连通分支？"],
  ["超图理论","图论","超边","匹配","允许一条边含三个点后哪些二部图结论会失效？"],
  ["图着色","图论","独立集","色数","最大独立集怎样给出色数下界？"],
  ["网络结构","图论","社团","聚类系数","局部三角形丰富能否推出全局连通？"],
  ["图上的算法","图论","最短路","松弛操作","负权边为何可能破坏贪心的永久标号？"],
  ["生成函数","枚举组合学","普通生成函数","卷积","独立拼接两类对象如何转成乘积？"],
  ["组合恒等式","枚举组合学","双计数","双射","怎样分别按特殊元素和子集大小计数？"],
  ["置换组合学","枚举组合学","循环分解","逆序数","两种表示如何给出相同置换符号？"],
  ["枚举结构","枚举组合学","标号结构","指数生成函数","无序组装为何要除以排列数？"],
  ["极值集合系统","极值组合学","反链","极大链","每条极大链至多经过几个反链成员？"],
  ["禁用子结构","极值组合学","禁用配置","饱和性","加任意边都会违规是否就意味着边数最大？"],
  ["稀疏结构","极值组合学","局部度数","退化度","平均度小为何不排除局部稠密子图？"],
  ["对称函数","代数组合学","幂和","基本对称函数","两组基之间如何用牛顿公式转换？"],
  ["组合表示论","代数组合学","杨表","对称群","标准杨表的数目怎样联系不可约表示的维数？"],
  ["代数结构与组合对象","代数组合学","群作用","轨道计数","固定点平均如何消除重复计数？"],
  ["随机结构","概率组合学","指示变量","二阶矩","期望很大时为何还要控制方差？"],
  ["随机过程中的组合问题","概率组合学","随机游走","返回路径","反射原理怎样计数不越界路径？"],
  ["概率方法","概率组合学","一阶矩","局部引理","坏事件稀疏依赖时如何改进并集界？"],
  ["Sum-product 问题","加性组合学","和集","积集","几何级数为何对乘积封闭程度更高？"],
  ["算术结构","加性组合学","等差数列","密度增量","如何在较短的等差数列中寻找比整体更高的密度？"],
  ["加性能量","加性组合学","和的重数","四元组","柯西不等式为何将小和集与高能量联系起来？"],
  ["加性数论的组合方法","加性组合学","零和子列","剩余类","怎样利用部分和重合找到连续零和段？"],
  ["设计理论","其他离散方向","区组设计","重复数","双计数怎样限制点数和区组大小？"],
  ["编码组合学","其他离散方向","汉明球","码距","互不相交的球如何给出码字数上界？"],
  ["离散几何","其他离散方向","点线关联","凸包","共线退化对计数上界有何影响？"],
  ["组合优化","其他离散方向","匹配","对偶覆盖","二部图中怎样用最小点覆盖验证最大匹配？"],
  ["组合算法","其他离散方向","回溯","剪枝","如何证明提前截断不会遗漏可行对象？"],
  ["计算离散几何","其他离散方向","平面扫描","方向谓词","共线和同横坐标事件需要怎样排序？"],
  ["着色数的上界","图论","贪心次序","最大度","为何最多需要最大度加一种颜色？"]
];

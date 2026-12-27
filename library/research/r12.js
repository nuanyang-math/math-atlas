(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R12 = {
    galaxy: "R12",
    entries: {
      "概率论与随机过程": {
        en: "Probability and Stochastic Processes",
        msc: "60-XX",
        summary: "在 Kolmogorov 测度公理体系上研究大数律、中心极限、大偏差、马尔可夫与鞅过程、随机分析、随机矩阵谱普适性、SLE 共形随机几何与自由概率，深度驱动统计物理、金融工程与生成式 AI。",
        coreObjects: ["测度论概率、鞅与大偏差原理", "Itô 随机微积分与粗路径", "随机矩阵理论与自由概率", "渗流、粒子系统、SLE 与 KPZ 普适类"],
        undergradBridge: "由《概率论》大数定律、中心极限定理与离散马尔可夫链出发，补足测度论条件期望与布朗运动构造。",
        keyPapers: [
          { title: "Probability: Theory and Examples (5th ed.)", authors: "Rick Durrett", year: 2019, note: "全球最广泛使用的测度论概率研究生教材" },
          { title: "Continuous Martingales and Brownian Motion", authors: "Daniel Revuz, Marc Yor", year: 1999, note: "随机分析与布朗运动百科全书级经典" }
        ],
        externalLinks: [
          { label: "arXiv math.PR (Probability)", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["三维渗流临界点处不存在无穷簇的严格数学证明", "三维伊辛模型临界指数的共形不变性与严格标度极限构造"]
      },
      "概率理论": {
        en: "Probability Theory",
        msc: "60A / 60F",
        summary: "研究随机变量序列的极限定理（强弱大数律、Lindeberg–Feller CLT）、非渐近集中不等式（Talagrand/Sub-Gaussian）与罕见事件指数速率函数（Varadhan–Donsker 大偏差理论）。",
        coreObjects: ["测度论条件期望与独立性", "稳定分布、中心极限定理与 Stein 方法", "Varadhan–Freidlin–Wentzell 大偏差原理", "高维集中不等式与等周概率界"],
        undergradBridge: "由本科弱大数律、中心极限定理与正态标准化出发，过渡到测度论条件期望和特征函数证明。",
        keyPapers: [
          { title: "Large Deviations Techniques and Applications (2nd ed.)", authors: "Amir Dembo, Ofer Zeitouni", year: 2010, note: "大偏差理论标准权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["一般非线性相依高维随机系统（如随机图子图计数）的大偏差速率变分公式完全刻画"]
      },
      "随机过程": {
        en: "Stochastic Processes",
        msc: "60G / 60J",
        summary: "刻画随时间演化的随机轨迹：涵盖离散与连续时间 Markov 过程、Doob 鞅理论、Brownian 运动、带跳跃的 Lévy 过程以及分支随机游走与混合时间截止现象（Cutoff）。",
        coreObjects: ["Doob 停时与鞅收敛定理", "Markov 链混合时间与 Cutoff 现象", "Brownian 运动轨道精细性质与局部时", "Lévy–Khintchine 跳跃分解与分支过程"],
        undergradBridge: "以本科离散马尔可夫链与 Chapman–Kolmogorov 方程为起点，进入连续时间生成元与停时鞅分析。",
        keyPapers: [
          { title: "Markov Chains and Mixing Times (2nd ed.)", authors: "David A. Levin, Yuval Peres", year: 2017, note: "极其直观且直达现代前沿的马尔可夫链混合时间教材" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["Peres 提出的马尔可夫链混合时间 Cutoff 现象乘积条件普遍充分性的精确边界"]
      },
      "随机分析": {
        en: "Stochastic Analysis",
        msc: "60H",
        summary: "围绕 Itô 随机积分、Girsanov 测度变换、Feynman–Kac 公式、Malliavin 无穷维微积分与 Lyons 粗路径理论，在随机轨道空间上建立严格的微分几何与方程求解体系。",
        coreObjects: ["Itô 公式与半鞅随机积分", "随机微分方程（SDE）强弱解与传播混沌", "Girsanov 变换与倒向 SDE（BSDE）", "Malliavin 变分微积分与粗路径"],
        undergradBridge: "理解布朗运动二次变差 dB_t² = dt 为何迫使经典链式法则多出二阶导数修正项，是踏入随机分析的第一道门槛。",
        keyPapers: [
          { title: "Stochastic Differential Equations (6th ed.)", authors: "Bernt Øksendal", year: 2003, note: "最广受欢迎的随机分析与 SDE 入门经典" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["奇异漂移项（超临界分布漂移）SDE 弱解与强解的正则化噪声唯一性边界"]
      },
      "随机矩阵理论": {
        en: "Random Matrix Theory",
        msc: "60B20 / 15B52",
        summary: "研究大维随机矩阵特征值的宏观极限谱（Wigner 半圆律、Marchenko–Pastur 律）与微观局部能级排斥普适性（Sine 核、Tracy–Widom 边缘分布），横跨高维统计、量子混沌、KPZ 生长与黎曼 ζ 零点统计。",
        coreObjects: ["Wigner 半圆律与 Marchenko–Pastur 协方差谱", "Dyson 布朗运动与局部谱普适性（Erdős–Yau / Tao–Vu）", "Tracy–Widom 边缘最大特征值分布", "非埃尔米特圆律与特征向量去局部化"],
        undergradBridge: "由线性代数特征值、对称矩阵谱分解与样本协方差出发，用 Stieltjes 变换和矩方法即可推导出半圆律。",
        keyPapers: [
          { title: "Topics in Random Matrix Theory", authors: "Terence Tao", year: 2012, note: "AMS GSM 132，现代随机矩阵普适性极佳研究生教材" },
          { title: "A Dynamical Approach to Random Matrix Theory", authors: "László Erdős, Horng-Tzer Yau", year: 2017, note: "局部律与 Dyson 布朗运动三步法权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["带状随机矩阵（Random Band Matrices）在三维及以上维数的局部化-去局部化相变阈值严格证明"]
      },
      "随机组合结构": {
        en: "Random Combinatorial Structures",
        msc: "60C05 / 60K35",
        summary: "聚焦格点渗流临界相变（Smirnov 证明六角格共形不变性）、随机图/树与随机平面地图向布朗球面（Brownian Map）的尺度极限收敛。",
        coreObjects: ["Bernoulli 键/点渗流与临界指数", "随机树与 Aldous 连续随机树（CRT）", "随机平面地图与布朗球面（Le Gall / Miermont）", "自回避随机游走（SAW）连接常数"],
        undergradBridge: "以独立事件、分支过程灭绝概率和图连通分支为基础，感受无穷格点上的相变突变。",
        keyPapers: [
          { title: "Percolation (2nd ed.)", authors: "Geoffrey Grimmett", year: 1999, note: "渗流理论标准权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["三维 Z³ 格点渗流在临界概率 p_c 处无限簇存在性（普遍猜想 θ(p_c)=0，逾 60 年未解）"]
      },
      "相互作用粒子系统": {
        en: "Interacting Particle Systems",
        msc: "60K35 / 82C22",
        summary: "研究无穷格点上局部耦合演化的随机粒子模型（排斥过程 ASEP/TASEP、接触过程、Glauber 动力学），探讨流体动力学宏观 PDE 极限、亚稳态与 KPZ 非平衡涨落。",
        coreObjects: ["简单排斥过程（SEP/ASEP）与流体动力学极限", "接触过程与随机 Ising Glauber 动力学", "大偏差宏观涨落理论（MFT）", "自旋玻璃（Parisi 公式与 Talagrand 证明）"],
        undergradBridge: "从多状态离散马尔可夫链与可逆细致平衡条件出发，扩展到无穷维乘积空间上的局部跳转规则。",
        keyPapers: [
          { title: "Interacting Particle Systems", authors: "Thomas M. Liggett", year: 1985, note: "相互作用粒子系统奠基经典专著" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["一般非对称多组分相互作用粒子系统的非平衡定态大偏差泛函显式结构"]
      },
      "随机几何": {
        en: "Stochastic Geometry",
        msc: "60D05 / 60J67",
        summary: "既涵盖经典泊松点过程、随机镶嵌与行列式点过程（DPP），也在当代爆发为以 SLE、高斯自由场（GFF）与 Liouville 量子引力（LQG）为核心的二维随机共形几何大统一。",
        coreObjects: ["泊松点过程与行列式点过程（DPP）", "Schramm–Loewner 演化（SLE_κ）", "二维高斯自由场（GFF）与 Liouville 量子引力（LQG）", "随机曲面（布朗球面）与共形粘合"],
        undergradBridge: "从泊松分布、二维布朗运动与共形映射出发，领略“随机几何曲面的测度与共形结构耦合”。",
        keyPapers: [
          { title: "Liouville Quantum Gravity and KPZ", authors: "Bertrand Duplantier, Scott Sheffield", year: 2011, note: "Inventiones，建立 LQG 与随机平面几何核心桥梁的里程碑" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["二维自回避随机游走（SAW）尺度极限严格收敛至 SLE_{8/3} 猜想"]
      },
      "自由概率": {
        en: "Free Probability",
        msc: "46L54",
        summary: "Dan Voiculescu 为研究自由群 von Neumann 因子创立的非交换概率论，将经典张量独立性替换为自由积独立性，奇妙地揭示大维独立随机矩阵的渐近行为精确服从自由卷积与 Wigner 半圆律。",
        coreObjects: ["非交换概率空间与自由独立性", "R-变换、S-变换与自由卷积", "自由中心极限定理（半圆律）与非交叉划分", "自由熵与独立随机矩阵渐近自由性"],
        undergradBridge: "对比经典随机变量和的傅里叶对数特征函数（累积量）与矩阵和的 R-变换（非交叉累积量）即可迅速领悟核心思想。",
        keyPapers: [
          { title: "Lectures on the Combinatorics of Free Probability", authors: "Alexandru Nica, Roland Speicher", year: 2006, note: "以非交叉划分清晰诠释自由概率的极佳教材" }
        ],
        externalLinks: [
          { label: "arXiv math.OA", url: "https://arxiv.org/list/math.OA/recent" },
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["自由概率工具（如强渐近自由性）能否最终攻克自由群因子同构问题 L(F₂) ≅ L(F₃)"]
      },
      "SLE 与共形不变随机曲线": {
        en: "Schramm–Loewner Evolution (SLE)",
        msc: "60J67",
        summary: "Oded Schramm 用一维布朗运动 √κ B_t 驱动古典 Loewner 共形映射微分方程，创造出单参数族共形不变随机分形曲线 SLE_κ，精确刻画临界渗流（κ=6）、伊辛界面（κ=3）、回路擦除游走（κ=2）与高斯自由场等高线（κ=4）。",
        coreObjects: ["Loewner 驱动方程与单参数 κ 相变（简单曲线/自触/空间填充）", "Beffara Hausdorff 维数公式 dim = min(1+κ/8, 2)", "共形环系综（CLE）与想象几何（Imaginary Geometry）", "与二维统计物理格点模型的共形尺度极限对应"],
        undergradBridge: "结合单复变上半平面共形映射与一维布朗运动即可写下 SLE 演化方程。",
        keyPapers: [
          { title: "Scaling Limits of Loop-Erased Random Walks and Uniform Spanning Trees", authors: "Oded Schramm", year: 2000, note: "创立 SLE 理论并奠定当代二维随机共形几何基石的经典论文" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["三维随机共形不变几何（超越二维复分析与 Loewner 方程框架）的普适数学理论构建"]
      },
      "概率与统计物理": {
        en: "Probability and Statistical Physics",
        msc: "82B / 60K35",
        summary: "以严格概率工具研究 Ising、Potts、自旋玻璃、渗流与随机聚合物等大量相互作用微观单元的宏观相变、临界指数与普适性（如 Duminil-Copin 菲尔兹奖系列突破）。",
        coreObjects: ["Ising 与随机簇（FK-Potts）模型相变", "四维 Ising 模型平凡性（Aizenman–Duminil-Copin 2021）", "Sherrington–Kirkpatrick 自旋玻璃与 Parisi 超度量性", "临界指数与重整化群严格化"],
        undergradBridge: "由离散概率配分函数、马尔可夫随机场与中心极限定理（高温区 vs 临界点长程关联）出发。",
        keyPapers: [
          { title: "Statistical Mechanics of Lattice Systems: A Concrete Mathematical Introduction", authors: "Sacha Friedli, Yvan Velenik", year: 2017, note: "免费公开、极度友好的数学统计物理现代教材" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" },
          { label: "arXiv math-ph", url: "https://arxiv.org/list/math-ph/recent" }
        ],
        openProblems: ["三维量子与经典海森堡（O(3)）铁磁模型在低温下的长程有序与自发对称破缺严格证明"]
      },
      "Brownian 运动": {
        en: "Brownian Motion",
        msc: "60J65",
        summary: "连续时间、平稳独立正态增量且轨道几乎必然连续但处处不可微的原型随机过程，作为简单随机游走的 Donsker 普适尺度极限，成为随机分析、热核势理论、共形 SLE 与金融定价的绝对中心。",
        coreObjects: ["Wiener 测度构造与 Donsker 不变原理", "强 Markov 性、反射原理与 Lévy 局部时", "平面布朗运动共形不变性与调和测度", "分数布朗运动与高维相交/分形维数"],
        undergradBridge: "以正态分布、中心极限定理与一维简单对称随机游走缩放极限直接起步。",
        keyPapers: [
          { title: "Brownian Motion", authors: "Peter Mörters, Yuval Peres", year: 2010, note: "以几何与分形视角精妙阐释布朗运动的绝佳现代教材" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["高维随机环境中布朗运动与一般无序介质扩散的精细反常标度与局部时极值分布"]
      },
      "渗流理论": {
        en: "Percolation Theory",
        msc: "60K35",
        summary: "以最简单的独立开/闭随机格点模型展现出令人惊叹的急剧相变与临界普适性：二维三角格临界渗流已借 Smirnov 证明严格共形不变并收敛至 SLE₆，而三维临界点行为仍是概率论头号悬案之一。",
        coreObjects: ["临界概率 p_c、相变尖锐性（Duminil-Copin–Tassion）", "二维六角/三角格共形不变性（Smirnov 菲尔兹奖）与 SLE₆", "Cardy 穿越公式与临界簇分形维数", "第一通过渗流（FPP）与长程/连续渗流"],
        undergradBridge: "仅需独立伯努利试验与平面图对偶即可亲手感受二维正方形格点 p_c = 1/2 的对称之美。",
        keyPapers: [
          { title: "Critical Percolation in the Plane: Conformal Invariance, Cardy's Formula, Scaling Limits", authors: "Stanislav Smirnov", year: 2001, note: "C. R. Acad. Sci.，奠定二维临界渗流共形不变性的菲尔兹奖代表作" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["三维 Z³ 键/点渗流临界点无无限簇（θ(p_c) = 0）以及二维正方形格点临界渗流共形不变性证明"]
      }
    },
    meta: {
      "随机矩阵": ["Random Matrices", "60B20", "元素取自随机分布的大维矩阵，研究其经验特征值谱极限、边缘涨落与特征向量去局部化。"],
      "随机矩阵与统计物理": ["Random Matrices and Statistical Physics", "82B44 / 60B20", "揭示随机矩阵能级排斥与库仑对数气体、量子混沌能谱及 KPZ 生长界面涨落的深层同构。"],
      "测度论概率": ["Measure-Theoretic Probability", "60A10", "以概率三元组 (Ω, F, P)、可测随机变量与 Radon–Nikodym 条件期望奠定现代概率公理基础。"],
      "极限定理": ["Limit Theorems", "60F", "研究大数律、中心极限定理、重对数律与稳定分布吸引域等渐近收敛规律。"],
      "大偏差理论": ["Large Deviations", "60F10", "以速率函数精确量化随机系统偏离典型行为的指数级小概率事件及最可能路径。"],
      "随机变量收敛": ["Convergence of Random Variables", "60F", "区分几乎必然、依概率、Lp 与弱（依分布）四种收敛层级及 Skorokhod 表示定理。"],
      "概率不等式": ["Probability Inequalities", "60E15", "涵盖 Hoeffding、Bernstein、McDiarmid、Talagrand 集中不等式与对数 Sobolev 不等式。"],
      "Markov 过程": ["Markov Processes", "60J", "满足无后效性的离散与连续时间随机过程，通过半群生成元与算子理论研究长期分布。"],
      "Markov 链": ["Markov Chains", "60J10", "离散状态或一般状态空间上的转移核演化，研究不可约性、常返性、平稳测度与混合时间。"],
      "Brownian 运动": ["Brownian Motion", "60J65", "具有独立正态增量与几乎必然连续（处处不可微）轨道的核心连续时间随机过程。"],
      "Lévy 过程": ["Lévy Processes", "60G51", "具有平稳独立增量的右连左极过程，由漂移、布朗部分与泊松跳跃三元组完全刻画。"],
      "Martingale 理论": ["Martingale Theory", "60G42", "公平博弈的数学抽象，通过 Doob 停时定理、极大不等式与收敛定理贯通分析与金融。"],
      "更新过程": ["Renewal Processes", "60K05", "事件间隔独立同分布的计数过程，广泛应用于可靠性工程、排队论与渐近更新定理。"],
      "随机游走": ["Random Walks", "60G50", "格点或群上的独立步长累加过程，研究 Pólya 常返性、局部极限与覆盖时间。"],
      "分支过程": ["Branching Processes", "60J80", "刻画种群繁衍、核链式反应与流行病传播的随机树模型及其临界灭绝定律。"],
      "随机积分": ["Stochastic Integration", "60H05", "以 L² 等距与半鞅分解突破有界变差限制，定义关于布朗运动与一般鞅的随机积分。"],
      "Itô 微积分": ["Itô Calculus", "60H05", "包含二阶二次变差修正项的随机微分运算法则，支撑现代随机分析与金融衍生品定价。"],
      "随机微分方程": ["Stochastic Differential Equations (SDEs)", "60H10", "带布朗或跳跃噪声驱动的微分方程，研究解的存在唯一性、Fokker–Planck 密度与遍历性。"],
      "随机控制": ["Stochastic Control", "93E20", "在随机微分方程动力学下优化期望收益，导出二阶非线性 Hamilton–Jacobi–Bellman 方程。"],
      "特征值分布": ["Eigenvalue Distributions of Random Matrices", "60B20", "刻画随机矩阵整体经验谱极限与极端特征值（Tracy–Widom）及特征向量统计规律。"],
      "随机谱理论": ["Random Spectral Theory", "60B20", "结合随机矩阵、随机图谱与随机 Schrödinger 算子研究无序系统的能级与局部化现象。"],
      "渗流理论": ["Percolation Theory", "60K35", "研究随机多孔介质或格点子图中无穷连通簇突然涌现的临界阈值与相变标度律。"],
      "随机网络": ["Random Networks", "60C05", "以配置模型、优先连接与几何随机图模拟真实复杂网络的度分布、路径与鲁棒性。"],
      "随机离散结构": ["Random Discrete Structures", "60C05", "研究随机杨表、随机置换最长递增子序列（Baik–Deift–Johansson）与随机树极限。"],
      "排斥过程": ["Exclusion Processes", "60K35", "粒子在格点上随机跳跃但互斥占位的模型（SEP/ASEP），是 KPZ 普适类最经典可积原型。"],
      "粒子系统": ["Particle Systems", "60K35", "大规模相互作用微观粒子的马尔可夫动力学及其宏观扩散/双曲流体极限方程推导。"],
      "接触过程": ["Contact Process", "60K35", "模拟感染传播与恢复竞争的格点粒子系统，呈现吸收态相变与临界感染率。"],
      "随机 Ising 模型": ["Random Ising Model", "82B44", "带随机耦合（自旋玻璃）或随机外场的伊辛磁体模型，研究无序诱导的相变与玻璃相。"],
      "粒子系统的流体极限": ["Hydrodynamic Limits of Particle Systems", "60K35", "以相对熵与局部平衡法从微观随机跳跃粒子严格导出宏观偏微分方程。"],
      "随机空间结构": ["Random Spatial Structures", "60D05", "研究随机马赛克（Voronoi/Delaunay 镶嵌）、随机多面体凸包与覆盖过程几何统计。"],
      "随机点过程": ["Point Processes", "60G55", "空间中随机分布的点配置模型（泊松、Cox、Gibbs 与行列式点过程），连接统计物理与信号处理。"],
      "随机几何对象": ["Random Geometric Objects", "60D05", "研究高维随机截面、随机节点集、随机多项式零点分布与积分几何运动学公式。"],
      "随机曲面": ["Random Surfaces", "60D05", "覆盖随机高度界面、离散高斯自由场与二维量子引力中的随机度量球面。"],
      "自由卷积": ["Free Convolution", "46L54", "两个自由独立非交换随机变量之和或乘积的谱分布运算，对应大维随机矩阵加/乘谱。"],
      "自由随机变量": ["Free Random Variables", "46L54", "服从自由独立公理的非交换代数元，其矩由非交叉划分上的自由累积量完全决定。"],
      "自由随机矩阵": ["Free Random Matrices", "46L54", "独立酉不变或 Wigner 随机矩阵在大维极限下呈现渐近自由性，可用自由概率精确算谱。"],
      "平稳分布与混合时间": ["Stationarity and Mixing Times", "60J10", "衡量有限马尔可夫链在总变差距离下收敛至平稳分布所需步数及其谱隙/电导界。"]
    }
  };
})();

Object.assign(window.AtlasResearchShards.R12.entries, {
  "测度论概率": {
    "en": "Measure-Theoretic Probability",
    "msc": "60A05",
    "summary": "把概率事件视作 σ 代数中的集合。随机变量是可测映射，概率分布是测度推前，期望由积分定义。",
    "coreObjects": [
      "概率空间",
      "σ 代数",
      "测度推前",
      "条件期望"
    ],
    "undergradBridge": "从有限概率表推广到指示事件的积分，直至用 Radon–Nikodym 密度构造条件期望。",
    "keyPapers": [
      {
        "title": "Advanced Stochastic Processes",
        "authors": "David Gamarnik",
        "year": 2013,
        "url": "https://ocw.mit.edu/courses/15-070j-advanced-stochastic-processes-fall-2013/pages/lecture-notes/",
        "note": "课程给出了概率测度、条件期望和信息流之间的联系。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "在三块划分上计算一个连续变量的条件期望，每块上的积分守恒具体怎样核对？"
    ]
  },
  "随机变量收敛": {
    "en": "Convergence of Random Variables",
    "msc": "60B10",
    "summary": "随机变量列可按几乎处处、概率、Lᵖ 或分布收敛；每种模式保留的量及需要的控制不同。",
    "coreObjects": [
      "依概率",
      "几乎必然",
      "依分布",
      "一致可积"
    ],
    "undergradBridge": "从集合尾并看几乎处处收敛，把概率收敛与测度收敛放进同一个框架。",
    "keyPapers": [
      {
        "title": "Advanced Stochastic Processes",
        "authors": "David Gamarnik",
        "year": 2013,
        "url": "https://ocw.mit.edu/courses/15-070j-advanced-stochastic-processes-fall-2013/pages/lecture-notes/",
        "note": "以课程的概率论预备讲义与鞅收敛资料为入口。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "如何构造依概率趋零但期望恒一的非负随机变量？指出期望极限交换缺了什么控制。"
    ]
  },
  "Markov 链": {
    "en": "Markov Chains",
    "msc": "60J10",
    "summary": "马尔可夫链的记忆由当前状态完整编码。研究离散转移、返回时间、平稳与收敛速率时，不可约和非周期分别承担不同作用。",
    "coreObjects": [
      "转移矩阵",
      "正常返",
      "平稳分布",
      "周期与混合"
    ],
    "undergradBridge": "从两状态矩阵计算平稳向量，用确定交替链发现平稳与逐步收敛的区别。",
    "keyPapers": [
      {
        "title": "Discrete Stochastic Processes",
        "authors": "Robert G. Gallager",
        "year": 2011,
        "url": "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/download/",
        "note": "课程从有限状态转移矩阵讲到不可数时间指标的过程。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "两态切换链加上概率 ε 的自环后，初始分布的振荡如何衰减？用第二特征值求速率。"
    ]
  },
  "Markov 过程": {
    "en": "Markov Processes",
    "msc": "60J25",
    "summary": "研究任意时刻的转移半群与无穷小生成元，构造路径的存在性并区分过程的时齐和马尔可夫性质。",
    "coreObjects": [
      "转移半群",
      "生成元",
      "Kolmogorov 方程",
      "非爆炸"
    ],
    "undergradBridge": "从有限状态生成元的矩阵指数起步，再看计数无限空间需加哪些总跳时条件。",
    "keyPapers": [
      {
        "title": "Discrete Stochastic Processes",
        "authors": "Robert G. Gallager",
        "year": 2011,
        "url": "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/download/",
        "note": "课程的可数状态连续时间 Markov 过程部分。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "对两态相互跳转，将 «P'(0)=Q» 与普通两状态连续模型相对照，每个行和为零意味着什么？"
    ]
  },
  "Martingale 理论": {
    "en": "Martingale Theory",
    "msc": "60G44",
    "summary": "鞅由过去信息下的条件均值定义。停止、最大值不等式与收敛定理用于把局部公平性移到随机时刻及无限时限。",
    "coreObjects": [
      "信息流",
      "停时",
      "条件期望",
      "一致可积"
    ],
    "undergradBridge": "从独立零均值增量构造鞅，用停止时间几乎必有限的反例检验停止定理界限。",
    "keyPapers": [
      {
        "title": "Advanced Stochastic Processes",
        "authors": "David Gamarnik",
        "year": 2013,
        "url": "https://ocw.mit.edu/courses/15-070j-advanced-stochastic-processes-fall-2013/pages/lecture-notes/",
        "note": "讲义将鞅、停时定理和收敛集中讨论。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "对称游动首次到达 1 时的停止位置是 1，为什么每个截断停时的期望却仍是 0？"
    ]
  },
  "更新过程": {
    "en": "Renewal Processes",
    "msc": "60K05",
    "summary": "以独立同分布间隔连接计数过程与部分和。长期更新频率由平均间隔控制，剩余寿命和总体更新密度还需单独分析。",
    "coreObjects": [
      "间隔与累计时刻",
      "更新函数",
      "剩余寿命",
      "更新定理"
    ],
    "undergradBridge": "先计算等距更新计数，再比较指数间隔的无记忆与非指数间隔的年龄效应。",
    "keyPapers": [
      {
        "title": "Discrete Stochastic Processes",
        "authors": "Robert G. Gallager",
        "year": 2011,
        "url": "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/download/",
        "note": "课程包含更新过程与更新回报的分析。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "同一个平均间隔用常数或指数分布实现，从随机时刻观察的剩余等待是否同分布？"
    ]
  },
  "随机游走": {
    "en": "Random Walks",
    "msc": "60G50",
    "summary": "离散时间的独立步长累加是典型 Markov 模型。返回、首次到达分布和连续极限分别用不同工具。",
    "coreObjects": [
      "独立增量",
      "首次击中",
      "可选停时",
      "尺度变换"
    ],
    "undergradBridge": "从二点跳步的部分和出发，比较停在有界区间与单侧无限区间的边界差异。",
    "keyPapers": [
      {
        "title": "Discrete Stochastic Processes",
        "authors": "Robert G. Gallager",
        "year": 2011,
        "url": "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/download/",
        "note": "从离散过程的离散时间游动、鞅与大偏差章节入门。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "对同一个对称游动，将目标设在 1 或设在两个有界端点，可选停时为何给出不同结论？"
    ]
  }
});


// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R12.seminars = [
  ["极限定理","概率理论","标准化","弱收敛","均值和波动分别应按何种尺度处理？"],
  ["大偏差理论","概率理论","速率函数","指数倾斜","罕见事件怎样在倾斜分布下变得典型？"],
  ["概率不等式","概率理论","指数矩","尾界","提高矩条件能将多项式尾界改进到什么程度？"],
  ["Lévy 过程","随机过程","独立平稳增量","跳测度","如何从增量分布识别过程的跳跃部分？"],
  ["分支过程","随机过程","后代分布","灭绝概率","母函数最小非负不动点为何控制灭绝？"],
  ["随机积分","随机分析","可预测过程","等距","为何随机积分先对左端点阶梯过程定义？"],
  ["Itô 微积分","随机分析","二次变差","修正项","平方函数的随机微分为何多出时间项？"],
  ["随机微分方程","随机分析","漂移","扩散系数","路径唯一性和分布唯一性有何区别？"],
  ["随机控制","随机分析","适应控制","值函数","无法预知未来时怎样表达最优决策？"],
  ["随机矩阵","随机矩阵理论","矩阵系综","归一化迹","迹矩怎样连接元素分布和谱？"],
  ["特征值分布","随机矩阵理论","经验谱测度","半圆律","为什么特征值常按矩阵阶数平方根归一？"],
  ["随机谱理论","随机矩阵理论","谱边缘","特征值间隙","整体谱收敛能否确定最大特征值？"],
  ["随机矩阵与统计物理","随机矩阵理论","对数气体","排斥作用","特征值联合密度为何压制相邻重合？"],
  ["随机网络","随机组合结构","优先连接","度分布","偏向高连接节点怎样改变尾部？"],
  ["随机离散结构","随机组合结构","随机树","局部极限","固定深度邻域怎样随规模增大而稳定？"],
  ["排斥过程","相互作用粒子系统","占据变量","粒子流","禁止重复占位如何改变局部流量？"],
  ["粒子系统","相互作用粒子系统","局部跳率","生成元","局部更新如何决定观测函数的期望导数？"],
  ["接触过程","相互作用粒子系统","吸收态","生存概率","有限系统和无限格点上的长期行为有何区别？"],
  ["随机 Ising 模型","相互作用粒子系统","自旋翻转","细致平衡","哪些局部速率能保持给定 Gibbs 分布？"],
  ["粒子系统的流体极限","相互作用粒子系统","经验密度","尺度极限","为何扩散尺度下时间要加速空间倍数的平方？"],
  ["随机空间结构","随机几何","随机镶嵌","典型单元","均匀选位置会怎样偏向大单元？"],
  ["随机点过程","随机几何","强度测度","计数变量","相同平均强度是否保证相同点间相关？"],
  ["随机几何对象","随机几何","随机凸包","极点","采样分布如何改变边界极点数？"],
  ["随机曲面","随机几何","随机平面图","距离缩放","顶点数与典型图距离为何需要不同尺度？"],
  ["自由卷积","自由概率","谱分布","自由加法","自由和的矩怎样区别于独立和？"],
  ["自由随机变量","自由概率","非交换代数","中心化矩","交错中心化乘积为何成为检验对象？"],
  ["自由随机矩阵","自由概率","渐近自由","归一化迹","独立矩阵在什么对称性假设下有自由极限？"],
  ["平稳分布与混合时间","Markov 链","总变差距离","周期性","有唯一平稳分布是否就保证有限混合时间？"]
];

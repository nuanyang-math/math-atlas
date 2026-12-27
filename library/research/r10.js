(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R10 = {
    galaxy: "R10",
    entries: {
      "动力系统与遍历理论": {
        en: "Dynamical Systems and Ergodic Theory",
        msc: "37-XX",
        summary: "研究离散迭代、连续微分流与偏微分演化系统的长期渐近轨道、双曲混沌、KAM 准周期稳定与不变测度统计规律，近年在齐性空间动力学（Mirzakhani/Eskin–Mirzakhani）与数论/组合应用中成就斐然。",
        coreObjects: ["双曲动力系统与 SRB 不变测度", "遍历定理、混合性与测度/拓扑熵", "Hamilton 系统与 KAM 理论", "齐性流动力学、混沌分岔与无限维吸引子"],
        undergradBridge: "由《常微分方程》稳定性与《动力系统》相图、分岔、庞加莱截面和李雅普诺夫指数直接进入现代双曲与遍历理论。",
        keyPapers: [
          { title: "Introduction to the Modern Theory of Dynamical Systems", authors: "Anatole Katok, Boris Hasselblatt", year: 1995, note: "现代动力系统百科全书级经典专著" },
          { title: "Ergodic Theory with a View Towards Number Theory", authors: "Manfred Einsiedler, Thomas Ward", year: 2011, note: "GTM 259，清晰连接遍历论与数论丢番图逼近" }
        ],
        externalLinks: [
          { label: "arXiv math.DS (Dynamical Systems)", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["齐性动力学中的 Littlewood 丢番图逼近猜想与 Furstenberg ×2, ×3 不变测度刚性猜想", "光滑保守系统中的 Arnold 扩散普适性与标准映射正测度混沌猜想"]
      },
      "光滑动力系统": {
        en: "Smooth Dynamical Systems",
        msc: "37C / 37D",
        summary: "在光滑流形上研究微分同胚与向量场的全局轨道结构，沿着 Smale 一致双曲（公理 A）、部分双曲、Pesin 非一致双曲与 Palis 有限吸引子纲领分类典型动力学行为。",
        coreObjects: ["Anosov 系统与 Smale 马蹄", "稳定/不稳定流形与结构稳定性", "Pesin 非一致双曲与 SRB 物理测度", "部分双曲与 Avila 全局重整化理论"],
        undergradBridge: "从 Hartman–Grobman 线性化、平衡点鞍结与庞加莱首次返回映射出发。",
        keyPapers: [
          { title: "Dynamics Beyond Uniform Hyperbolicity", authors: "C. Bonatti, L. J. Díaz, M. Viana", year: 2005, note: "超越一致双曲性的现代光滑动力学权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["Palis 稠密猜想（光滑动力系统在典型情形下是否仅有有限个物理吸引子）与标准映射正李雅普诺夫指数集正测度猜想"]
      },
      "遍历理论": {
        en: "Ergodic Theory",
        msc: "37A",
        summary: "用测度论视角研究保测变换的时间平均与空间平均等价性、熵不变量分类（Ornstein 同构定理）、多重遍历与加性组合（Furstenberg 对偶）以及齐性群作用刚性（Ratner 定理）。",
        coreObjects: ["Birkhoff 与 von Neumann 遍历定理", "Kolmogorov–Sinai 测度熵与 Ornstein 同构", "Furstenberg 多重回复与 Szemerédi 定理", "Ratner 幂幺流轨道闭包与测度分类定理"],
        undergradBridge: "以测度论、L² 希尔伯特空间投影和圆周无理旋转的等分布现象作为直观入门。",
        keyPapers: [
          { title: "An Introduction to Ergodic Theory", authors: "Peter Walters", year: 1982, note: "GTM 79，简明清晰的遍历论经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["Furstenberg ×2, ×3 猜想（同时保持 ×2 和 ×3 的圆周非原子遍历测度是否必为勒贝格测度）"]
      },
      "Hamilton 动力系统": {
        en: "Hamiltonian Dynamical Systems",
        msc: "37J",
        summary: "研究辛流形上保能量和保相体积的保守系统，聚焦完全可积系统的作用-角变量、KAM 不变环面持久性、Aubry–Mather 理论与高维 Arnold 扩散不稳定性。",
        coreObjects: ["Liouville–Arnold 可积环面", "KAM（Kolmogorov–Arnold–Moser）扰动理论", "Aubry–Mather 最小作用量集与弱 KAM（Fathi）", "Arnold 扩散与天体力学三体问题"],
        undergradBridge: "由保守振子能量守恒、拉格朗日/哈密顿正则方程与辛形式进入。",
        keyPapers: [
          { title: "Mathematical Methods of Classical Mechanics (2nd ed.)", authors: "V. I. Arnold", year: 1989, note: "GTM 60，哈密顿力学与辛几何不可替代的杰作" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" },
          { label: "arXiv math.SG", url: "https://arxiv.org/list/math.SG/recent" }
        ],
        openProblems: ["一般近可积哈密顿系统中 Arnold 扩散的拓扑通用性（Genericity）与扩散时间最优速率"]
      },
      "混沌与分岔": {
        en: "Chaos and Bifurcations",
        msc: "37G / 37D45",
        summary: "刻画参数变化引发的系统定性相图突变（鞍结、叉形、Hopf、倍周期级联与同宿切分岔），以及对初值高度敏感的奇异吸引子（Lorenz、Hénon 吸引子）的严格几何证明。",
        coreObjects: ["中心流形约化与规范形（Normal Forms）", "余维一与高余维局部/全局分岔", "Lorenz 几何吸引子（Tucker 计算机辅助证明）", "Feigenbaum 倍周期重整化普适性"],
        undergradBridge: "直接衔接本科《动力系统》中的鞍结分岔、Hopf 分岔、Logistic 映射与李雅普诺夫指数。",
        keyPapers: [
          { title: "Elements of Applied Bifurcation Theory (4th ed.)", authors: "Yuri A. Kuznetsov", year: 2023, note: "分岔理论与数值延拓经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["平面多项式向量场极限环最大个数问题（Hilbert 第十六问题后半部分）"]
      },
      "符号动力系统": {
        en: "Symbolic Dynamics",
        msc: "37B10",
        summary: "通过 Markov 分割把连续流形上的混沌轨道编码为有限字母表上的双向无穷符号串及其移位映射，将几何动力系统与形式语言、信息编码和热力学形式体系打通。",
        coreObjects: ["有限型子移位（SFT）与转移矩阵", "Markov 分割与 Bowen 符号编码", "Ruelle 转移算子与热力学平衡态", "高维多维子移位（Wang 瓷砖与不可判定性）"],
        undergradBridge: "只需掌握矩阵特征值（Perron–Frobenius 定理）、有向图路径计数与 Smale 马蹄二进制编码即可上手。",
        keyPapers: [
          { title: "An Introduction to Symbolic Dynamics and Coding (2nd ed.)", authors: "Douglas Lind, Brian Marcus", year: 2021, note: "符号动力学与信息编码最易读经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["有限型子移位强移位等价（SSE）与移位等价（SE）的可判定算法问题（Williams 猜想后续）"]
      },
      "随机动力系统": {
        en: "Random Dynamical Systems",
        msc: "37H",
        summary: "研究受随机噪声或遍历随机环境驱动的 cocycle 演化，涵盖随机吸引子、Oseledec 随机李雅普诺夫谱、随机同步与噪声诱导分岔现象。",
        coreObjects: ["随机余循环（Cocycle）与斜积流", "随机拉回吸引子（Pullback Attractor）", "随机矩阵乘积 Furstenberg–Oseledec 理论", "噪声稳定化与随机同步"],
        undergradBridge: "结合离散/连续动力系统与随机微分方程（SDE）或独立随机矩阵乘积出发。",
        keyPapers: [
          { title: "Random Dynamical Systems", authors: "Ludwig Arnold", year: 1998, note: "随机动力系统基础权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" },
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["非线性随机动力系统中非退化与退化噪声下李雅普诺夫指数正性（随机混沌）的普适判定准则"]
      },
      "PDE 动力系统": {
        en: "Dynamics of Partial Differential Equations",
        msc: "37L / 35B41",
        summary: "把耗散与哈密顿偏微分方程视为无穷维 Banach/Hilbert 空间上的半流，研究有限维全局吸引子、惯性流形、无限维 KAM 环面以及流体/色散方程的长期统计行为。",
        coreObjects: ["耗散 PDE 有限分形维全局吸引子", "惯性流形（Inertial Manifolds）", "哈密顿 PDE 的无限维 KAM 理论与拟周期解", "色散 PDE 能量级联与弱湍流增长"],
        undergradBridge: "由热方程/阻尼波方程的能量耗散衰减与有限维吸引子概念自然延拓到 Sobolev 相空间。",
        keyPapers: [
          { title: "Infinite-Dimensional Dynamical Systems in Mechanics and Physics (2nd ed.)", authors: "Roger Temam", year: 1997, note: "耗散 PDE 全局吸引子经典权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["无外力耗散的周期区域非线性色散 PDE 中高阶 Sobolev 范数是否存在无界增长（能量正向级联）"]
      },
      "KAM 理论": {
        en: "KAM Theory",
        msc: "37J40",
        summary: "Kolmogorov–Arnold–Moser 理论攻克天体力学小分母发散难题，证明近可积哈密顿系统中具有丢番图频率的大多数不变环面在小微扰下持久存活，并已延拓到非线性波与 Schrödinger 等无穷维 PDE。",
        coreObjects: ["小分母问题与丢番图非共振条件", "超二次收敛牛顿迭代（Nash–Moser）", "扭转映射与不变圆周（Moser 扭转定理）", "无限维 PDE 拟周期解与 Kuksin–Wayne–Bourgain 理论"],
        undergradBridge: "由谐振子频率比的有理/无理丢番图性质与牛顿迭代二次收敛思想切入。",
        keyPapers: [
          { title: "A Lecture on the Classical KAM Theorem", authors: "Jürgen Pöschel", year: 2001, note: "极清晰易懂的经典 KAM 定理证明导读" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["三维及以上空间维数拟线性哈密顿 PDE（如全水波方程）拟周期行波解的 KAM 存在性"]
      }
    },
    meta: {
      "离散动力系统": ["Discrete Dynamical Systems", "37E", "研究流形或度量空间上映射迭代 fⁿ(x) 的周期点、吸引子与庞加莱返回动力学。"],
      "连续动力系统": ["Continuous Dynamical Systems", "37C10", "研究常微分方程生成的单参数流 φ_t 的平衡点、极限环、ω-极限集与结构稳定。"],
      "微分方程动力系统": ["Differential Equation Dynamical Systems", "34C", "从定性几何观点研究非自治、奇异摄动与高维非线性微分方程的全局轨道拓扑。"],
      "双曲动力系统": ["Hyperbolic Dynamical Systems", "37D", "切空间沿轨道分解为指数收缩与指数扩张子空间的系统，展现强烈混合与结构稳定。"],
      "稳定与不稳定流形": ["Stable and Unstable Manifolds", "37D10", "在双曲不动点或周期轨附近指数趋近或远离轨道的局部/全局不变光滑子流形。"],
      "测度保持变换": ["Measure-Preserving Transformations", "37A05", "保持概率测度不变的动力学系统，是遍历理论与统计物理平衡态建模的抽象原型。"],
      "遍历性": ["Ergodicity", "37A05", "不变集只能具有零测度或全测度的不可约条件，保证几乎所有轨道的时间平均等于空间平均。"],
      "混合性": ["Mixing", "37A25", "刻画相空间任意两区域在动力学演化下渐近独立化的强弱混合谱系与关联衰减率。"],
      "熵理论": ["Entropy Theory", "37A35", "用 Kolmogorov–Sinai 测度熵与拓扑熵定量刻画系统轨道指数分叉产生信息的速率。"],
      "遍历定理": ["Ergodic Theorems", "37A30", "涵盖 Birkhoff 逐点、von Neumann 均值与 Kingman 次可加遍历定理等长期平均收敛律。"],
      "多重遍历理论": ["Multiple Ergodic Theory", "37A15", "研究多时间步关联平均的收敛性，与加性组合中的 Szemerédi 定理和幂零流形密切绑定。"],
      "Hamilton 方程": ["Hamilton's Equations", "37J05", "由哈密顿函数生成的保辛正则方程组，支配无耗散经典力学与几何光学。"],
      "可积系统": ["Integrable Systems", "37J35", "拥有足够多彼此对合的独立守恒量、可在作用-角坐标下完全求解的动力系统。"],
      "辛动力系统": ["Symplectic Dynamical Systems", "37J", "运用生成函数、辛容度与 Floer 同调研究辛同胚周期轨与不变拉格朗日子流形。"],
      "周期轨道": ["Periodic Orbits", "37C27", "研究连续流与离散映射的闭合轨道存在性、稳定性、增长率（素闭轨定理）与分支。"],
      "混沌理论": ["Chaos Theory", "37D45", "研究确定性非线性系统中初值敏感依赖、拓扑传递性与稠密周期轨引发的不可预测行为。"],
      "分岔理论": ["Bifurcation Theory", "37G", "分类参数跨越临界值时系统平衡点、周期轨与混沌吸引子发生拓扑结构突变的方式。"],
      "稳定性": ["Stability in Dynamical Systems", "37C75", "涵盖 Lyapunov 稳定、渐近稳定、轨道稳定与微扰下的结构稳定性分析。"],
      "奇异吸引子": ["Strange Attractors", "37D45", "具有分形几何结构与正李雅普诺夫指数的混沌吸引子（如 Lorenz 与 Hénon 吸引子）。"],
      "非线性振荡": ["Nonlinear Oscillations", "34C15", "研究 van der Pol、Duffing 振子、弛豫振荡、锁频（Arnold 舌）与振子网络同步。"],
      "子移位系统": ["Subshifts", "37B10", "全移位空间中闭且移位不变的子集，构成符号动力系统的基本研究对象。"],
      "有限型系统": ["Subshifts of Finite Type", "37B10", "由有限禁用词表刻画的子移位，精确编码双曲系统的 Markov 转移结构。"],
      "符号编码": ["Symbolic Coding", "37B10", "利用相空间划分把连续轨道无损或有限对一地映射为无穷符号序列以便组合分析。"],
      "熵与复杂性": ["Entropy and Complexity", "37B40", "通过子词复杂度函数与拓扑熵刻画低复杂度（Sturmian）到高混沌系统的精细过渡。"],
      "随机迭代系统": ["Random Iterated Function Systems", "37H12", "按概率随机选取映射反复迭代产生的平稳分布、分形测度与收缩同步理论。"],
      "随机吸引子": ["Random Attractors", "37H05", "随随机样本路径演化但对拉回时间一致吸引所有有界集的紧致随机不变集。"],
      "随机稳定性": ["Stochastic Stability", "37H15", "检验动力系统的物理不变测度在引入微小随机扰动并令噪声趋零时是否保持稳定。"],
      "随机环境中的演化": ["Evolution in Random Environments", "37H", "研究介质或外部驱动本身随时间/空间随机变化时的遍历平均与大偏差规律。"],
      "无限维动力系统": ["Infinite-Dimensional Dynamical Systems", "37L", "以偏微分方程与时滞微分方程在函数空间中生成的半群动力系统为研究对象。"],
      "全局吸引子": ["Global Attractors", "37L30", "紧致不变且一致吸引相空间任意有界集的最小集合，捕获耗散 PDE 的全部长期动力学。"],
      "耗散系统": ["Dissipative Systems", "37L", "存在吸收集与能量耗散机制的系统，其无穷维演化长期被压缩至低维吸引子。"],
      "流体方程动力学": ["Fluid Dynamics as Dynamical Systems", "35Q30 / 37L", "从不变流形、分岔级联与稳定统计测度视角解析流体失稳与向湍流的转捩过程。"],
      "Anosov 系统": ["Anosov Systems", "37D20", "整个紧流形上处处具一致双曲切丛分解的系统（如猫映射与负曲率测地流），具有结构稳定性。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R10.seminars = [
  ["离散动力系统","光滑动力系统","迭代映射","周期点","二周期点为何是二次迭代的不动点？"],
  ["连续动力系统","光滑动力系统","流","截面","怎样把连续轨道化为截面上的离散返回？"],
  ["微分方程动力系统","光滑动力系统","向量场","平衡点","线性化有纯虚特征值时还缺哪些信息？"],
  ["双曲动力系统","光滑动力系统","不变分裂","指数估计","鞍点附近的收缩与扩张如何并存？"],
  ["稳定与不稳定流形","光滑动力系统","切空间","局部流形","稳定流形在平衡点与哪个特征子空间相切？"],
  ["测度保持变换","遍历理论","不变测度","原像","倍增映射并非单射为何仍保持圆周测度？"],
  ["遍历性","遍历理论","不变集","不变函数","如何从不变函数构造不变水平集？"],
  ["混合性","遍历理论","相关衰减","弱混合","无理旋转为何遍历却不混合？"],
  ["熵理论","遍历理论","有限分割","信息率","观察轨道更长时每步新增信息怎样计算？"],
  ["遍历定理","遍历理论","时间平均","空间平均","缺少遍历性时极限怎样依赖初始分量？"],
  ["多重遍历理论","遍历理论","多重平均","特征因子","沿等差时刻取样会保留哪些周期结构？"],
  ["Hamilton 方程","Hamilton 动力系统","正则坐标","相空间","位置与动量的方程为何符号相反？"],
  ["辛动力系统","Hamilton 动力系统","保辛映射","面积","二维保辛为何等价于保定向面积？"],
  ["周期轨道","Hamilton 动力系统","返回映射","乘子","周期轨道稳定性怎样从截面导数读取？"],
  ["混沌理论","混沌与分岔","敏感依赖","拓扑混合","局部指数扩张与全局混合有何差别？"],
  ["分岔理论","混沌与分岔","鞍结分岔","参数","固定点个数在哪个参数值发生突变？"],
  ["稳定性","混沌与分岔","Lyapunov 函数","吸引性","保持邻近和最终趋近有何不同？"],
  ["奇异吸引子","混沌与分岔","分形维数","不变集","如何从截面结构寻找非整数维数的证据？"],
  ["非线性振荡","混沌与分岔","极限环","阻尼","振幅依赖的阻尼怎样选择稳定振幅？"],
  ["子移位系统","符号动力系统","移位","禁字","禁止相邻两个一后可出现哪些周期词？"],
  ["有限型系统","符号动力系统","转移矩阵","谱半径","长度为 n 的合法词数如何从矩阵幂读出？"],
  ["符号编码","符号动力系统","Markov 分割","行程","哪些边界轨道可能对应多个编码？"],
  ["熵与复杂性","符号动力系统","词复杂度","拓扑熵","多项式增长的词数为什么给出零熵？"],
  ["随机迭代系统","随机动力系统","随机映射","收缩率","平均对数收缩如何影响同噪声下的轨道距离？"],
  ["随机吸引子","随机动力系统","拉回极限","随机紧集","固定终点向过去追溯为何不同于向前演化？"],
  ["随机稳定性","随机动力系统","小噪声","平稳分布","噪声趋零时极限会选取哪类不变测度？"],
  ["随机环境中的演化","随机动力系统","环境过程","轨道偏移","固定环境和对环境平均得到的统计量怎样比较？"],
  ["无限维动力系统","PDE 动力系统","半群","函数空间","抛物方程的平滑效应如何帮助建立紧性？"],
  ["全局吸引子","PDE 动力系统","吸收集","渐近紧性","有界吸收为何在无穷维还不足够？"],
  ["耗散系统","PDE 动力系统","能量不等式","耗散率","固定外力下怎样得到长期有界估计？"],
  ["流体方程动力学","PDE 动力系统","速度场","涡量","二维流体为何适合通过涡量控制长期行为？"],
  ["Anosov 系统","光滑动力系统","环面自同构","一致双曲性","整数矩阵的特征值如何决定稳定方向？"]
];

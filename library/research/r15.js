(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R15 = {
    galaxy: "R15",
    entries: {
      "优化理论与运筹学": {
        en: "Optimization and Operations Research",
        msc: "90-XX / 49-XX",
        summary: "研究在连续、离散、随机与博弈约束下极值决策的数学结构与算法复杂性，覆盖凸与非凸一阶加速、算子分裂、整数规划、分布式与双层优化、最优传输、平均场博弈及大规模运筹调度。",
        coreObjects: ["凸优化、对偶理论与内点法", "非光滑/非凸优化与加速一阶法", "整数/组合优化与多面体割平面", "最优传输、分布鲁棒优化与平均场博弈"],
        undergradBridge: "由《最优化》凸集/共轭对偶/FISTA/ADMM 与《运筹学》单纯形法、动态规划和网络流直接对接现代大规模优化前沿。",
        keyPapers: [
          { title: "Convex Optimization", authors: "Stephen Boyd, Lieven Vandenberghe", year: 2004, note: "免费公开、影响最广的现代凸优化教材" },
          { title: "Lectures on Convex Optimization (2nd ed.)", authors: "Yurii Nesterov", year: 2018, note: "一阶优化复杂性下界与加速算法大师专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC (Optimization and Control)", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["多项式（强多项式）时间求解一般线性规划（Smale 第九问题）", "高维非凸非凹极小极大（Minimax）博弈优化的全局均衡求解复杂性边界"]
      },
      "凸优化": {
        en: "Convex Optimization",
        msc: "90C25",
        summary: "以凸性确保局部最优即全局最优，依托 Fenchel–Rockafellar 对偶、自和谐障碍内点法（Nesterov–Nemirovski）与 Nesterov 加速一阶/近端分裂算法，成为信号处理、控制与机器学习的坚固基石。",
        coreObjects: ["Fenchel 共轭与 Slater 强对偶", "半定规划（SDP）与锥规划内点法", "Nesterov 加速、镜像下降与 Frank–Wolfe 法", "近端算子、Douglas–Rachford 与 ADMM 分裂"],
        undergradBridge: "无缝承接站内《最优化》全书的凸函数、次梯度、Slater 强对偶与 FISTA 加速收敛界。",
        keyPapers: [
          { title: "Introductory Lectures on Convex Optimization", authors: "Yurii Nesterov", year: 2004, note: "确立黑箱预言机复杂性下界与加速理论的经典" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["超大规模半定规划（SDP）打破矩阵存储瓶颈的近线性时间高精度算法理论"]
      },
      "非线性优化": {
        en: "Nonlinear Optimization",
        msc: "90C30",
        summary: "面向一般光滑、非光滑与非凸目标函数，研究一阶/二阶临界点收敛速率、严格鞍点逃逸、隐式正则化以及非凸低秩矩阵恢复中的“无伪局部极小”良性几何景观。",
        coreObjects: ["拟牛顿（BFGS/L-BFGS）与信赖域法", "逃逸鞍点与立方正则化牛顿法（Nesterov–Polyak）", "非光滑 Clarke 次微分与弱凸函数优化", "非凸良性景观（低秩感知、相位恢复、深度学习）"],
        undergradBridge: "从《最优化》BFGS 超线性收敛、约束二阶曲率条件与增广拉格朗日法过渡到非凸全局地形分析。",
        keyPapers: [
          { title: "Numerical Optimization (2nd ed.)", authors: "Jorge Nocedal, Stephen J. Wright", year: 2006, note: "非线性连续优化算法权威教科书" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["非光滑非凸优化（如带 ReLU 激活与复合约束的深度模型）寻找 Goldstein 平稳点的最优预言机复杂度"]
      },
      "整数与组合优化": {
        en: "Integer and Combinatorial Optimization",
        msc: "90C10 / 90C27",
        summary: "结合多面体凸包刻画、全幺模性、割平面（Gomory/Chvátal）、分支定界与半定松弛（Goemans–Williamson），求解离散决策、路径规划与资源调度中的 NP 难问题。",
        coreObjects: ["整数多面体、全幺模矩阵与割平面理论", "分支定界（Branch-and-Bound）与列生成（Branch-and-Price）", "次模函数极小化与拟阵交优化", "SOS/Lasserre 层次松弛与学习增强求解器"],
        undergradBridge: "由《运筹学》单纯形法、Gomory 分数割、最大流最小割与松弛界判据进入多面体组合学。",
        keyPapers: [
          { title: "Integer Programming", authors: "Michele Conforti, Gérard Cornuéjols, Giacomo Zambelli", year: 2014, note: "GTM 271，现代整数规划多面体理论权威教材" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["Hirsch 猜想的多项式版本（单纯形法主元规则在一般多面体直径上的多项式上界）"]
      },
      "随机与鲁棒优化": {
        en: "Stochastic and Robust Optimization",
        msc: "90C15 / 90C17",
        summary: "在参数存在随机波动、不确定集合或真实分布未知时做稳健决策，特别是融合最优传输的 Wasserstein 分布鲁棒优化（DRO）已成为金融风控、能源调度与鲁棒机器学习的核心利器。",
        coreObjects: ["随机近似（SGD / Variance Reduction: SVRG, SARAH）", "多阶段随机规划与机会约束优化", "Ben-Tal–Nemirovski 鲁棒凸对等", "Wasserstein 与 f-散度分布鲁棒优化（DRO）"],
        undergradBridge: "以梯度下降收敛界、对偶理论与期望/条件风险价值（CVaR）为基础切入。",
        keyPapers: [
          { title: "Distributionally Robust Optimization with Wasserstein Metric", authors: "Peyman Mohajerin Esfahani, Daniel Kuhn", year: 2018, note: "Math. Programming，确立 Wasserstein DRO 有限样本与凸重构框架的经典论文" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["多阶段动态非凸分布鲁棒优化的可计算对偶重构与非渐近样本复杂度理论"]
      },
      "多目标优化": {
        en: "Multiobjective Optimization",
        msc: "90C29",
        summary: "在多个相互冲突的目标函数间刻画 Pareto 最优前沿，发展标量化理论、向量变分不等式与多任务机器学习中的梯度冲突协调算法（MGDA）。",
        coreObjects: ["Pareto 最优性与有效前沿几何", "标量化方法与非凸权重覆盖", "多梯度下降算法（MGDA）与多任务学习", "进化多目标优化与交互偏好决策"],
        undergradBridge: "由凸集分离超平面与拉格朗日加权组合出发，理解为何非凸前沿无法仅靠线性加权遍历。",
        keyPapers: [
          { title: "Multicriteria Optimization (2nd ed.)", authors: "Matthias Ehrgott", year: 2005, note: "多目标优化经典数学专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["大规模高维非凸多任务与大语言模型多目标对齐（RLHF）中 Pareto 前沿的高效可证明遍历"]
      },
      "最优控制与变分优化": {
        en: "Optimal Control and Variational Optimization",
        msc: "49-XX",
        summary: "在微分方程或偏微分方程演化约束下寻找最优策略，核心支柱包括 Pontryagin 极大值原理、动态规划与 Crandall–Lions 粘性解、变分不等式以及大规模群体决策的平均场博弈。",
        coreObjects: ["Pontryagin 极大值原理（PMP）", "Hamilton–Jacobi–Bellman 方程与粘性解", "变分不等式与互补问题", "PDE 约束优化与平均场博弈"],
        undergradBridge: "由《运筹学》Bellman 动态规划最优性原理与《常微分方程》状态轨迹直接推广至连续时间。",
        keyPapers: [
          { title: "Optimal Control Theory: An Introduction", authors: "Donald E. Kirk / Daniel Liberzon", year: 2012, note: "变分法、极大值原理与 HJB 方程清晰入门" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["带状态约束与非光滑动力学的非凸高维 HJB 方程打破维度灾难的严格数值与学习求解理论"]
      },
      "其他优化方向": {
        en: "Other Topics in Optimization",
        msc: "90C",
        summary: "涵盖当代人工智能与大规模系统催生的核心新范式：嵌套双层优化（超参数/元学习/RLHF）、去中心化分布式优化、计算最优传输（Sinkhorn）以及算法预言机复杂度下界。",
        coreObjects: ["双层优化（Bilevel Optimization）与超梯度", "去中心化与联邦分布式优化", "熵正则化最优传输（Sinkhorn 算法）", "一阶/高阶优化信息论复杂性下界"],
        undergradBridge: "在熟悉一阶梯度、隐函数求导与 ADMM 分裂的基础上，即可直击当前机器学习优化顶会最活跃课题。",
        keyPapers: [
          { title: "Computational Optimal Transport", authors: "Gabriel Peyré, Marco Cuturi", year: 2019, note: "连接经典最优传输与 Sinkhorn 现代计算算法的权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["一般非凸-非凸双层优化与联邦异步通信受限优化的紧致复杂度上下界匹配"]
      },
      "运筹学": {
        en: "Operations Research",
        msc: "90B",
        summary: "以数学建模与算法驱动物流、供应链、云计算调度、共享出行与市场机制设计，整合排队网络流体/扩散逼近、在线资源分配（收益管理）与算法博弈论。",
        coreObjects: ["排队网络与重交通扩散逼近", "在线资源分配、收益管理与强化学习", "供应链库存优化与鲁棒网络流", "机制设计、匹配市场与算法博弈论"],
        undergradBridge: "由《运筹学》线性规划、最大流、库存模型与矩阵对策直接进入随机动态运筹与市场设计。",
        keyPapers: [
          { title: "Stochastic Networks: Theory and Applications", authors: "Frank Kelly, Elena Yudovina", year: 2014, note: "随机网络、排队流控与比例公平资源分配经典" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" },
          { label: "arXiv cs.GT (Game Theory)", url: "https://arxiv.org/list/cs.GT/recent" }
        ],
        openProblems: ["带延迟信息、战略参与者与非平稳需求的在线双边匹配与供应链动态定价最优遗憾界"]
      },
      "最优传输": {
        en: "Optimal Transport",
        msc: "49Q22 / 90C",
        summary: "从 1781 年 Monge 搬土问题到 Kantorovich 线性规划松弛、Brenier 凸势映射、Otto 概率空间黎曼微积分与 Lott–Sturm–Villani 合成 Ricci 曲率，如今成为贯通 PDE、几何分析、概率与生成式 AI（流匹配）的超级枢纽。",
        coreObjects: ["Monge–Kantorovich 对偶与 Brenier 极分解定理", "Wasserstein 距离与 McCann 位移插值", "Monge–Ampère 方程正则性（Caffarelli / Figalli）", "熵正则化 Sinkhorn 算法与重心计算"],
        undergradBridge: "由《运筹学》运输问题与线性规划强对偶起步，经由 Fenchel 共轭过渡到连续密度传输与凸势梯度映射。",
        keyPapers: [
          { title: "Optimal Transport: Old and New", authors: "Cédric Villani", year: 2009, note: "菲尔兹奖得主撰写的千页最优传输圣经" },
          { title: "The Monge–Ampère Equation and Its Applications", authors: "Alessio Figalli", year: 2017, note: "另一位因最优传输正则性获菲尔兹奖的经典专著" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["一般非二次代价函数下的高维多边缘最优传输（Multi-Marginal OT）结构与自由边界正则性"]
      },
      "平均场博弈": {
        en: "Mean Field Games",
        msc: "49N80 / 91A16",
        summary: "由 Lasry–Lions 与 Huang–Malhamé–Caines 独立创立，用耦合的倒向 Hamilton–Jacobi–Bellman 方程与前向 Fokker–Planck 密度演化方程刻画海量匿名理性智能体（群体交通、金融做市、多智能体 RL）的纳什均衡极限。",
        coreObjects: ["HJB–Fokker–Planck 正倒向耦合 PDE 系统", "Lasry–Lions 单调性条件与唯一性", "主方程（Master Equation，Cardaliaguet–Delarue–Lasry–Lions）", "N-人随机微分博弈向平均场极限收敛"],
        undergradBridge: "结合最优控制 HJB 方程、纳什均衡概念与随机过程 Fokker–Planck 密度演化即可理解其核心耦合机制。",
        keyPapers: [
          { title: "The Master Equation and the Convergence Problem in Mean Field Games", authors: "P. Cardaliaguet, F. Delarue, J.-M. Lasry, P.-L. Lions", year: 2019, note: "Annals of Math. Studies，严格证明 N-人博弈收敛到主方程的里程碑专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["非单调多均衡平均场博弈（含公共噪声与图子 Graphon 异质交互）的主方程整体适定性与均衡选择准则"]
      },
      "优化与控制": {
        en: "Optimization and Control",
        msc: "49-XX / 93-XX",
        summary: "把静态数学规划与动态系统反馈决策合二为一，代表性交汇领域包括模型预测控制（MPC）、平方和（SOS）Lyapunov 认证、微分动态规划与面向机器人的轨迹优化。",
        coreObjects: ["模型预测控制（MPC）与滚动时域优化", "线性矩阵不等式（LMI）与半定规划控制综合", "在线凸优化（OCO）与动态遗憾控制", "强化学习中的策略梯度与全局收敛理论"],
        undergradBridge: "由线性二次调节器（LQR）、凸二次规划与动态规划贝尔曼方程直接切入。",
        keyPapers: [
          { title: "Reinforcement Learning and Optimal Control", authors: "Dimitri P. Bertsekas", year: 2019, note: "贯通经典动态规划、MPC 与现代强化学习的权威教材" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["非凸非线性动力学下结合学习模型预测控制（Learning-based MPC）的有限样本安全与稳定保证"]
      },
      "分布鲁棒优化": {
        en: "Distributionally Robust Optimization (DRO)",
        msc: "90C15",
        summary: "在真实数据生成分布未知时，围绕经验分布构造 Wasserstein 球或 φ-散度模糊集，对集合内最坏概率分布极小化期望损失，天然统一正则化统计学习（如 Lasso/岭回归对偶等价）与抗分布偏移稳健决策。",
        coreObjects: ["Wasserstein 与 φ-散度分布模糊集", "强对偶重构为有限维凸规划", "DRO 与范数正则化/对抗训练的精确数学等价", "有限样本外置信保证与动态多阶段 DRO"],
        undergradBridge: "结合凸优化对偶理论、最优传输 Wasserstein 距离与经验风险极小化即可导出核心对偶公式。",
        keyPapers: [
          { title: "Distributionally Robust Optimization with Wasserstein Metric", authors: "Peyman Mohajerin Esfahani, Daniel Kuhn", year: 2018, note: "Math. Programming，Wasserstein DRO 奠基性代表作" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["面向高维非凸深度学习与部分可观测动态决策的可扩展分布鲁棒优化对偶算法与紧致泛化界"]
      },
      "内点法": {
        en: "Interior-Point Methods",
        msc: "90C51",
        summary: "Karmarkar 突破与 Nesterov–Nemirovski 自和谐障碍理论开创了现代多项式时间凸优化纪元：通过沿中心路径求解牛顿步穿越可行域内部，统一高效求解线性规划、二阶锥与半定规划，并在近年结合动态数据结构推动近线性时间最大流与线性规划算法革命。",
        coreObjects: ["对数障碍函数与中心路径（Central Path）", "Nesterov–Nemirovski 自和谐（Self-Concordant）障碍理论", "原-对偶路径跟踪与 Mehrotra 预测-校正法", "基于 Lee–Sidford 权重障碍的近线性时间流与 LP 算法"],
        undergradBridge: "衔接《最优化》对数障碍函数、KKT 条件与牛顿迭代局部二次收敛。",
        keyPapers: [
          { title: "Interior-Point Polynomial Algorithms in Convex Programming", authors: "Yurii Nesterov, Arkadii Nemirovskii", year: 1994, note: "SIAM，建立一般锥凸规划多项式可解理论的划时代专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["是否存在独立于输入比特长度的强多项式时间线性规划内点/几何算法（Smale 第九问题）"]
      }
    },
    meta: {
      "凸规划": ["Convex Programming", "90C25", "研究线性规划、二阶锥规划与半定规划等标准锥凸优化的统一建模与高效求解。"],
      "对偶理论": ["Duality Theory", "90C46", "借助拉格朗日与 Fenchel 共轭把原问题转化为对偶界估计，支撑灵敏度分析与最优性证书。"],
      "内点法": ["Interior-Point Methods", "90C51", "沿对数障碍中心路径用牛顿步穿越可行域内部，实现凸规划的多项式时间高精度求解。"],
      "一阶优化方法": ["First-Order Optimization Methods", "90C06", "仅依赖函数值与梯度/次梯度的大规模优化算法（梯度下降、加速法、镜像与坐标下降）。"],
      "无约束优化": ["Unconstrained Optimization", "90C30", "研究线搜索、信赖域、共轭梯度与拟牛顿法在无约束光滑目标上的全局与超线性收敛。"],
      "约束优化": ["Constrained Optimization", "90C30", "围绕 KKT 条件、序列二次规划（SQP）、罚函数与增广拉格朗日法处理等式与不等式约束。"],
      "非凸优化": ["Nonconvex Optimization", "90C26", "突破凸性假设分析逃逸鞍点、局部到全局几何景观与深度学习训练动力学。"],
      "光滑优化": ["Smooth Optimization", "90C30", "利用 Lipschitz 梯度或 Hessian 光滑性设计高阶加速与拟牛顿快速收敛算法。"],
      "非光滑优化": ["Nonsmooth Optimization", "90C30", "针对含绝对值、极大值或稀疏惩罚的不可微目标发展次梯度、束方法与近端分裂算法。"],
      "全局优化": ["Global Optimization", "90C26", "通过分支定界、多项式平方和（Lasserre）松弛与随机启发寻找多峰非凸函数的全局极小。"],
      "混合整数规划": ["Mixed-Integer Programming (MIP)", "90C11", "同时含连续与离散整数决策变量的规划，依托现代分支割平面求解器驱动工业级调度。"],
      "图优化": ["Graph Optimization", "90C35", "面向最短路、最小生成树、匹配、最大流、最小割与旅行商问题（TSP）的离散算法。"],
      "分支定界方法": ["Branch-and-Bound", "90C57", "通过递归分割可行域并用凸松弛上下界剪枝来精确求解大规模整数与全局非凸规划。"],
      "随机规划": ["Stochastic Programming", "90C15", "在概率情景树与两阶段补偿框架下优化不确定环境中的期望成本或风险度量。"],
      "鲁棒优化": ["Robust Optimization", "90C17", "要求决策在给定不确定集合的所有最坏情形下均保持可行并优化最坏目标值。"],
      "分布鲁棒优化": ["Distributionally Robust Optimization (DRO)", "90C15", "针对真实概率分布落在模糊集（如 Wasserstein 球）内的最坏分布进行极小极大稳健优化。"],
      "随机近似": ["Stochastic Approximation", "62L20", "从 Robbins–Monro 递归到现代 SGD、Adam 与方差缩减随机梯度算法收敛理论。"],
      "风险优化": ["Risk-Averse Optimization", "90C15", "以条件风险价值（CVaR）等一致性风险度量替代简单期望以严控极端尾部损失。"],
      "Pareto 最优": ["Pareto Optimality", "90C29", "多目标决策中无法在不恶化至少一个其他目标的前提下改进任何单一目标的有效解。"],
      "多目标规划": ["Multiobjective Programming", "90C29", "刻画多目标可行域有效前沿的几何结构、标量化定理与交互式权衡求解算法。"],
      "多准则决策": ["Multicriteria Decision Making", "90B50", "综合序数偏好、效用函数与群决策一致性准则在多维冲突指标下做透明决策。"],
      "最优控制": ["Optimal Control", "49J15", "在微分动力学方程约束下选择控制输入以极小化路径与终端代价泛函。"],
      "动态规划": ["Dynamic Programming", "90C39", "利用 Bellman 最优性原理把多阶段序贯决策分解为值函数递归求解。"],
      "Hamilton–Jacobi 理论": ["Hamilton–Jacobi Theory", "49L25", "刻画最优值函数满足的一阶非线性 PDE 及其不可微处的粘性解唯一性理论。"],
      "变分不等式": ["Variational Inequalities", "49J40", "统一凸优化、交通均衡、力学接触与博弈纳什均衡的广义一阶单调算子包含框架。"],
      "双层优化": ["Bilevel Optimization", "90C46", "上层决策受下层最优化问题解集约束的嵌套规划，广泛用于超参数调优与博弈领导者设计。"],
      "分布式优化": ["Distributed Optimization", "90C06", "在无中心协调的多节点通信网络上通过一致性共识与局部梯度协同求解全局优化问题。"],
      "网络优化": ["Network Optimization", "90C35", "研究多商品流、广义流、网络设计与通信路由中的大规模结构化规划算法。"],
      "优化算法复杂性": ["Complexity of Optimization Algorithms", "90C60", "通过抗性预言机下界确定一阶/高阶算法达到 ε-精度所需的理论最少迭代次数。"],
      "排队论": ["Queueing Theory", "60K25", "分析到达与服务随机过程导致的等待时间、队长分布及多服务器网络稳定与流体极限。"],
      "调度理论": ["Scheduling Theory", "90B35", "在机器、工期与优先级约束下研究完工时间与延迟极小化的组合复杂度与近似算法。"],
      "库存优化": ["Inventory Optimization", "90B05", "在随机需求与提前期下分析 (s,S) 订货策略、报童模型与多级供应链库存协同。"],
      "供应链优化": ["Supply Chain Optimization", "90B06", "统筹选址、路径、库存与风险韧性的端到端大规模网络设计及随机鲁棒协调。"],
      "网络流": ["Network Flows", "90B10", "围绕最大流、最小费用流与多商品流建立组合对偶与近线性时间求解算法（Chen 等 2022 突破）。"],
      "博弈论": ["Game Theory", "91A", "研究多理性主体策略交互下的纳什均衡、演化博弈、重复博弈与无政府代价（PoA）。"],
      "决策理论": ["Decision Theory", "91B06", "在风险与不确定环境下基于期望效用公理、信息价值与稳健准则规范理性选择。"],
      "组合运筹学": ["Combinatorial Operations Research", "90C27", "把整数规划、近似算法与启发式元方法应用于航空排班、物流路径与电力机组组合。"],
      "凸规划的强对偶": ["Strong Duality in Convex Programming", "90C46", "在 Slater 严格可行性等约束规范下原最优值严格等于对偶最优值，为算法提供零间隙停机证书。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R15.seminars = [
  ["凸规划","凸优化","凸可行域","凸目标","线段论证为何排除了非全局局部最优？"],
  ["对偶理论","凸优化","拉格朗日函数","对偶间隙","任何对偶可行点为何给出原问题下界？"],
  ["一阶优化方法","凸优化","梯度步","下降引理","梯度 Lipschitz 常数怎样限制步长？"],
  ["无约束优化","非线性优化","驻点","Hessian 矩阵","二阶半正定为何还不足以判定极小？"],
  ["约束优化","非线性优化","可行方向","乘子","约束资格条件失效时乘子法为何可能漏解？"],
  ["非凸优化","非线性优化","鞍点","局部极值","一阶信息能否分辨两者？"],
  ["光滑优化","非线性优化","线搜索","充分下降","为何只要求目标值下降仍可能停在非驻点？"],
  ["非光滑优化","非线性优化","次梯度","近端算子","绝对值惩罚为何会把小系数压到零？"],
  ["全局优化","非线性优化","凸松弛","上下界","怎样量化当前最优解距全局最优还有多远？"],
  ["混合整数规划","整数与组合优化","整数变量","线性松弛","松弛最优解何时直接证明整数最优性？"],
  ["图优化","整数与组合优化","生成树","割性质","最轻跨割边何时必在每棵最小生成树中？"],
  ["分支定界方法","整数与组合优化","节点下界","可行上界","何时可以安全停止搜索一个分支？"],
  ["随机规划","随机与鲁棒优化","两阶段决策","补救成本","先观察再决策如何改变期望最优值？"],
  ["鲁棒优化","随机与鲁棒优化","不确定集","最坏情形","扩大集合如何改变可行域？"],
  ["随机近似","随机与鲁棒优化","噪声梯度","递减步长","步长和与平方和分别控制什么？"],
  ["风险优化","随机与鲁棒优化","分位数","尾部均值","同一分位数能否对应不同的尾部损失？"],
  ["Pareto 最优","多目标优化","支配关系","有效前沿","为什么两个可行解可能无法相互排序？"],
  ["多目标规划","多目标优化","权重法","非凸前沿","线性加权为何可能遗漏有效点？"],
  ["多准则决策","多目标优化","偏好关系","尺度","量纲变化为何影响综合排序？"],
  ["最优控制","最优控制与变分优化","状态轨线","协态变量","终端约束怎样改变横截条件？"],
  ["动态规划","最优控制与变分优化","阶段成本","价值函数","最优路径的后缀为何仍然最优？"],
  ["Hamilton–Jacobi 理论","最优控制与变分优化","黏性解","特征线","特征线交叉后如何解释不可微的价值函数？"],
  ["变分不等式","最优控制与变分优化","变分不等式","投影","投影不动点如何表达可行方向上的非负条件？"],
  ["双层优化","其他优化方向","响应映射","下层多解","乐观与悲观模型如何改变上层目标？"],
  ["分布式优化","其他优化方向","一致性约束","局部目标","通信图不连通时会发生什么？"],
  ["网络优化","其他优化方向","流量守恒","节点势","节点对偶变量怎样解释边的约化成本？"],
  ["优化算法复杂性","其他优化方向","一阶预言机","精度","目标值误差与梯度范数停止准则有何差别？"],
  ["排队论","运筹学","到达率","服务率","接近满负荷时平均排队长度为何急剧增长？"],
  ["调度理论","运筹学","完工时间","交换论证","单机上相邻任务交换如何影响总完成时间？"],
  ["库存优化","运筹学","订货成本","持有成本","增加批量会让哪部分成本上升？"],
  ["供应链优化","运筹学","网络容量","需求波动","共享库存何时能分摊需求波动？"],
  ["网络流","运筹学","残量网络","最小割","找不到增广路时如何构造最优性证书？"],
  ["博弈论","运筹学","最佳响应","Nash 均衡","纯策略均衡不存在时混合策略怎样改变问题？"],
  ["决策理论","运筹学","期望效用","风险态度","同一期望值的方案为何可能排序不同？"],
  ["组合运筹学","运筹学","指派问题","全幺模性","何时可以用连续松弛直接求整数解？"],
  ["凸规划的强对偶","凸优化","Slater 条件","相对内部","严格可行性为何要相对于仿射约束来理解？"]
];

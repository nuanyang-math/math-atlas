(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R16 = {
    galaxy: "R16",
    entries: {
      "控制理论与系统科学": {
        en: "Control Theory and Systems Science",
        msc: "93-XX",
        summary: "研究如何通过观测与反馈输入稳定、引导并优化确定性、随机性及无穷维动态系统，当代前沿正向安全关键控制障碍函数（CBF）、数据驱动学习控制与网络化多智能体协同演进。",
        coreObjects: ["能控性、能观性与状态空间实现", "Lyapunov 稳定性与 H∞ 鲁棒控制", "Kalman 滤波与非线性随机滤波", "控制障碍函数（CBF）、PDE 控制与数据驱动控制"],
        undergradBridge: "由《高等代数》特征值/矩阵指数、《常微分方程》稳定性与《概率论》条件期望直接进入状态空间控制与最优滤波。",
        keyPapers: [
          { title: "Mathematical Control Theory: Deterministic Finite Dimensional Systems", authors: "Eduardo D. Sontag", year: 1998, note: "数学控制论最经典严谨的研究生教材" },
          { title: "Nonlinear Systems (3rd ed.)", authors: "Hassan K. Khalil", year: 2002, note: "非线性系统 Lyapunov 稳定性与反馈控制权威教材" }
        ],
        externalLinks: [
          { label: "arXiv math.OC (Optimization and Control)", url: "https://arxiv.org/list/math.OC/recent" },
          { label: "arXiv eess.SY (Systems and Control)", url: "https://arxiv.org/list/eess.SY/recent" }
        ],
        openProblems: ["带未知非线性动力学与实时安全约束的端到端学习控制系统有限样本安全认证", "非线性偏微分方程边界控制（如可压缩流体与软体机器人）的全局镇定构造理论"]
      },
      "线性控制": {
        en: "Linear Control",
        msc: "93C05",
        summary: "以线性时不变（LTI）状态空间方程 x' = Ax + Bu 为中心，建立 Kalman 能控/能观秩判据、极点配置、LQR 代数 Riccati 方程与系统实现理论，并延伸为数据驱动 Willems 基本引理控制。",
        coreObjects: ["Kalman 能控性与能观性分解", "线性二次调节器（LQR）与 Riccati 方程", "频域传递矩阵与状态空间最小实现", "Willems 基本引理与非参数数据驱动控制"],
        undergradBridge: "只需掌握矩阵特征值、秩、正定矩阵与线性常微分方程即可完整掌握线性系统控制核心定理。",
        keyPapers: [
          { title: "Linear System Theory and Design (4th ed.)", authors: "Chi-Tsong Chen", year: 2013, note: "线性控制状态空间与传递函数经典教科书" }
        ],
        externalLinks: [
          { label: "arXiv eess.SY", url: "https://arxiv.org/list/eess.SY/recent" }
        ],
        openProblems: ["超高维结构化线性系统在稀疏通信与有限观测样本下的最优次线性遗憾自适应 LQR 控制"]
      },
      "非线性控制": {
        en: "Nonlinear Control",
        msc: "93C10",
        summary: "结合微分几何李括号（可控性 Lie 代数秩条件）、控制 Lyapunov 函数（CLF）、控制障碍函数（CBF）与反馈线性化，解决机器人、无人机与非完整机械臂的精确镇定与避障控制。",
        coreObjects: ["Chow–Rashevskii 定理与几何非线性可控性", "控制 Lyapunov 函数（CLF）与输入-状态稳定（ISS）", "控制障碍函数（CBF）与安全滤波二次规划", "反馈线性化与反步法（Backstepping）"],
        undergradBridge: "从常微分方程 Lyapunov 稳定、相图与向量场李导数出发，过渡到几何非线性控制。",
        keyPapers: [
          { title: "Nonlinear Control Systems (3rd ed.)", authors: "Alberto Isidori", year: 1995, note: "微分几何非线性控制奠基专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["高维非线性混合系统自动合成兼顾可行性与严格安全性的控制障碍函数（CBF）"]
      },
      "鲁棒控制": {
        en: "Robust Control",
        msc: "93B36",
        summary: "针对模型未建模动态、参数摄动与外部最坏干扰，通过 H∞ 范数小增益定理、结构化奇异值 μ 综合、线性矩阵不等式（LMI）与系统级综合（SLS）保障闭环最坏情形稳定与性能。",
        coreObjects: ["H∞ 环路成形与小增益定理", "结构化奇异值 μ 分析与积分二次约束（IQC）", "半定规划 LMI 鲁棒综合", "系统级综合（SLS，Doyle 等）与大规模分布式鲁棒控制"],
        undergradBridge: "由复变 Hardy 空间 H∞ 范数、矩阵奇异值与半定规划基础进入。",
        keyPapers: [
          { title: "Robust and Optimal Control", authors: "Kemin Zhou, John C. Doyle, Keith Glover", year: 1996, note: "H∞ 鲁棒控制领域不朽权威著作" }
        ],
        externalLinks: [
          { label: "arXiv eess.SY", url: "https://arxiv.org/list/eess.SY/recent" }
        ],
        openProblems: ["含深度神经网络控制器或感知闭环系统的紧致非线性 IQC 鲁棒稳定性认证"]
      },
      "最优与随机控制": {
        en: "Optimal and Stochastic Control",
        msc: "93E20 / 49N",
        summary: "在随机微分方程与不完全观测下结合分离原理（LQG）、随机最大值原理（彭实戈 BSDE 框架）、风险敏感控制与连续时间强化学习，实现不确定环境下的最优序贯决策。",
        coreObjects: ["LQG 控制与估计-控制分离原理", "彭实戈倒向随机微分方程（BSDE）与随机最大值原理", "马尔可夫决策过程（MDP）与强化学习收敛理论", "风险敏感与熵正则化随机控制"],
        undergradBridge: "衔接动态规划 Bellman 方程、Itô 微分公式与线性高斯 Kalman 滤波。",
        keyPapers: [
          { title: "Stochastic Controls: Hamiltonian Systems and HJB Equations", authors: "Jiongmin Yong, Xun Yu Zhou", year: 1999, note: "随机最优控制与 BSDE 理论权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["部分可观测连续状态空间随机控制（POMDP）与非平稳环境探索-利用的最优有限样本理论"]
      },
      "混合与分布式系统": {
        en: "Hybrid and Distributed Systems",
        msc: "93A16 / 93C30",
        summary: "研究连续物理演化与离散逻辑切换交织的混合信息物理系统（CPS），以及无人机集群、智能电网与车联网在受限通信拓扑下的图拉普拉斯一致性协同控制。",
        coreObjects: ["混合自动机、驻留时间与多 Lyapunov 稳定", "多智能体一致性（Consensus）与图拉普拉斯谱", "事件触发控制与网络化丢包/时延鲁棒性", "去中心化控制不可解性（Witsenhausen 反例）与二次不变性"],
        undergradBridge: "结合图论连通性/谱隙与线性系统特征值稳定性即可迅速上手多智能体一致性协议分析。",
        keyPapers: [
          { title: "Hybrid Dynamical Systems: Modeling, Stability, and Robustness", authors: "Rafal Goebel, Ricardo G. Sanfelice, Andrew R. Teel", year: 2012, note: "现代混合动力系统数学基础标准著作" }
        ],
        externalLinks: [
          { label: "arXiv eess.SY", url: "https://arxiv.org/list/eess.SY/recent" }
        ],
        openProblems: ["一般非二次不变信息结构下的去中心化随机最优控制全局可解性刻画"]
      },
      "估计与系统辨识": {
        en: "Estimation and System Identification",
        msc: "93E11 / 93B30",
        summary: "从含噪输入输出观测中实时估计隐藏状态（Kalman 滤波、粒子滤波、集合卡尔曼数据同化）并辨识系统动力学参数与非渐近误差界。",
        coreObjects: ["离散/连续 Kalman–Bucy 最优滤波", "非线性粒子滤波（SMC）与集合卡尔曼滤波（EnKF）", "子空间系统辨识与非渐近有限样本辨识界", "稀疏动力学发现（SINDy）与神经状态空间辨识"],
        undergradBridge: "由高斯条件期望、最小二乘回归与时间序列自回归模型起步。",
        keyPapers: [
          { title: "System Identification: Theory for the User (2nd ed.)", authors: "Lennart Ljung", year: 1999, note: "系统辨识领域最经典权威教材" }
        ],
        externalLinks: [
          { label: "arXiv eess.SY", url: "https://arxiv.org/list/eess.SY/recent" }
        ],
        openProblems: ["超高维混沌系统（如全球数值天气预报）非线性数据同化的无维数灾难长期精度保证"]
      },
      "无限维系统": {
        en: "Infinite-dimensional Systems",
        msc: "93C20",
        summary: "利用 Banach/Hilbert 空间强连续算子半群（C₀-半群）与边界反步法（Krstic PDE Backstepping）研究受热、波动、流体或量子 Schrödinger 偏微分方程支配的分布参数系统能控性与镇定。",
        coreObjects: ["C₀-半群、无穷小生成元与可容许控制/观测算子", "波动方程精确能控性与几何控制条件（Bardos–Lebeau–Rauch）", "热方程零能控性与 Carleman 估计", "PDE 边界反步法（Backstepping）与量子控制"],
        undergradBridge: "结合泛函分析无界算子、特征值边值问题与有限维能控性概念进入。",
        keyPapers: [
          { title: "Control and Nonlinearity", authors: "Jean-Michel Coron", year: 2007, note: "AMS，非线性常微与偏微系统能控性权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["多维耦合非线性双曲/流体 PDE（含激波与边界层）的精确边界能控性与反馈镇定"]
      }
    },
    meta: {
      "状态空间理论": ["State-Space Theory", "93B", "以一阶微分/差分方程组刻画多输入多输出系统内部状态演化、实现与极点配置。"],
      "可控性": ["Controllability", "93B05", "判定是否存在容许控制输入在有限时间内将系统从任意初态驱动至目标终态。"],
      "可观测性": ["Observability", "93B07", "判定能否仅凭有限时间内的外部输出测量唯一反推出系统全部内部初始状态。"],
      "线性系统稳定性": ["Stability of Linear Systems", "93D", "由系统矩阵特征值位置（Hurwitz/Schur 准则）与 Lyapunov 矩阵方程刻画内部与 BIBO 稳定。"],
      "非线性系统": ["Nonlinear Systems", "93C10", "分析具饱和、摩擦、几何非完整或双线性耦合的真实动态系统行为与控制规律。"],
      "Lyapunov 方法": ["Lyapunov Methods", "93D05", "通过构造正定递减能量函数无需显式积分即可认证非线性闭环系统稳定性与吸引域。"],
      "反馈线性化": ["Feedback Linearization", "93B18", "利用非线性坐标变换与状态反馈精确抵消系统非线性项以转化为可控线性链。"],
      "稳定性分析": ["Stability Analysis in Control", "93D", "涵盖渐近稳定、指数稳定、输入-状态稳定（ISS）与无源性（Passivity）分析框架。"],
      "H∞ 控制": ["H-Infinity Control", "93B36", "通过极小化从外部扰动到误差输出的 L² 诱导增益（H∞ 范数）保障最坏情况抗干扰性能。"],
      "不确定系统": ["Uncertain Systems", "93C41", "对含参数区间摄动、多胞不确定性或未建模高频动态的系统进行建模与分析。"],
      "鲁棒稳定性": ["Robust Stability", "93D09", "确保不确定集合内的全部可能被控对象在单一控制器下均保持闭环稳定（如 Kharitonov 定理）。"],
      "鲁棒优化控制": ["Robust Optimal Control", "93B36", "在博弈式最坏扰动与约束下通过微分对策或鲁棒 MPC 兼顾最优性能与安全裕度。"],
      "随机最优控制": ["Stochastic Optimal Control", "93E20", "在布朗或泊松随机干扰下借随机 HJB 方程与 BSDE 求取闭环反馈最优策略。"],
      "混合动力系统": ["Hybrid Dynamical Systems", "93C30", "同时包含连续微分演化（流集）与瞬时离散跳变（跳集）的统一数学控制模型。"],
      "多智能体系统": ["Multi-Agent Systems", "93A16", "研究由局部感知与通信耦合的自主个体群体实现一致性、编队、聚集与分布式决策。"],
      "网络化控制": ["Networked Control Systems", "93B70", "分析传感与执行信号经共享数字信道传输时量化误差、丢包与时延对闭环稳定的制约。"],
      "分布式控制": ["Distributed Control", "93A14", "无全局中心节点，各子系统仅依据局部及邻居信息协同完成大系统镇定与优化。"],
      "协同控制": ["Cooperative Control", "93A16", "面向多无人机、卫星编队与微电网的分布式一致跟踪、覆盖与负载均衡协议设计。"],
      "状态估计": ["State Estimation", "93E10", "在过程噪声与量测噪声干扰下递归重构动态系统实时隐状态的最优滤波与平滑器。"],
      "Kalman 滤波": ["Kalman Filtering", "93E11", "线性高斯状态空间系统下的递推最小均方误差最优状态估计器，现代导航与控制支柱。"],
      "非线性滤波": ["Nonlinear Filtering", "93E11", "面向非线性观测/演化的扩展/无迹卡尔曼滤波、Kushner–Stratonovich 方程与粒子滤波。"],
      "系统辨识": ["System Identification", "93B30", "依据实验输入输出数据建立动态系统参数或非参数数学模型并量化建模误差。"],
      "参数估计": ["Parameter Estimation in Systems", "93E12", "通过递推最小二乘、预测误差法与极大似然在线辨识动态系统未知物理常数。"],
      "PDE 控制": ["Control of PDEs", "93C20", "通过边界激励或内部执行器对热传导、弹性梁振动、波传播与流体方程实施能控与镇定。"],
      "分布参数系统": ["Distributed Parameter Systems", "93C20", "状态取值于无穷维函数空间且同时依赖时间与空间坐标的工程与物理控制系统。"],
      "无限维稳定性": ["Stability of Infinite-Dimensional Systems", "93D20", "研究 C₀-半群指数稳定、多项式稳定（Gearhart–Prüss 定理）及输入-状态稳定判据。"],
      "离散 Kalman 滤波": ["Discrete Kalman Filtering", "93E11", "以“先验时间预测 + 卡尔曼增益量测更新”两步闭环递归更新状态均值与协方差矩阵。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R16.seminars = [
  ["状态空间理论","线性控制","状态向量","输出映射","不同状态坐标为何能有相同输入输出行为？"],
  ["可控性","线性控制","可达子空间","秩判据","怎样由矩阵列空间识别不可达方向？"],
  ["可观测性","线性控制","观测矩阵","不可辨识状态","哪些初始差异会产生完全相同的输出？"],
  ["线性系统稳定性","线性控制","谱半径","特征根","离散与连续时间的稳定区域为何不同？"],
  ["非线性系统","非线性控制","平衡点","相平面","同一线性化如何对应不同局部行为？"],
  ["Lyapunov 方法","非线性控制","正定函数","轨道导数","导数仅半负定时还要排查哪些不变集？"],
  ["反馈线性化","非线性控制","相对阶","零动态","输入输出线性化后内部动态是否稳定？"],
  ["稳定性分析","非线性控制","吸引域","不变集","局部收敛与全局收敛的证据有何区别？"],
  ["H∞ 控制","鲁棒控制","诱导范数","能量增益","为何考察全部平方可积输入的最大放大率？"],
  ["不确定系统","鲁棒控制","参数区间","模型族","逐个模型稳定能否保证任意切换稳定？"],
  ["鲁棒稳定性","鲁棒控制","小增益条件","扰动范数","怎样用闭环增益估计可容许误差？"],
  ["鲁棒优化控制","鲁棒控制","最坏代价","可行性","鲁棒性要求增强时最优代价如何变化？"],
  ["随机最优控制","最优与随机控制","条件期望","动态规划","噪声尚未揭示时怎样写下一步的价值？"],
  ["混合动力系统","混合与分布式系统","连续流","离散跳变","有限时间内为何可能出现无限次切换？"],
  ["多智能体系统","混合与分布式系统","图拉普拉斯","一致性","第二小特征值怎样影响一致速度？"],
  ["网络化控制","混合与分布式系统","采样延迟","数据丢失","多久没有新观测会使预测误差上升？"],
  ["分布式控制","混合与分布式系统","邻域信息","局部反馈","仅有相邻差值可以恢复绝对状态吗？"],
  ["协同控制","混合与分布式系统","编队约束","相对位置","距离相同为何仍可能存在不同构型？"],
  ["状态估计","估计与系统辨识","观测误差","估计协方差","估计的不确定度如何随新信息变化？"],
  ["Kalman 滤波","估计与系统辨识","最小方差","创新项","为何要减去观测预测值再校正？"],
  ["非线性滤波","估计与系统辨识","条件分布","粒子近似","分布出现多个峰时均值会丢失什么？"],
  ["系统辨识","估计与系统辨识","输入激励","可辨识性","恒定输入为何可能区分不了两个模型？"],
  ["参数估计","估计与系统辨识","最小二乘","信息矩阵","回归向量相关性如何放大估计误差？"],
  ["PDE 控制","无限维系统","边界输入","可达性","有限传播速度如何限制到达时间？"],
  ["分布参数系统","无限维系统","演化半群","空间分布","截断高频模态会忽略什么动态？"],
  ["无限维稳定性","无限维系统","强稳定性","指数稳定性","每条轨线衰减能否保证统一指数上界？"],
  ["离散 Kalman 滤波","估计与系统辨识","预测协方差","增益矩阵","测量噪声增大时滤波器怎样调整权重？"]
];

(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R14 = {
    galaxy: "R14",
    entries: {
      "数值分析与科学计算": {
        en: "Numerical Analysis and Scientific Computing",
        msc: "65-XX",
        summary: "在有限浮点精度与算力约束下设计连续与离散数学模型的高效稳定算法，涵盖随机数值线性代数、有限元外微积分、保结构几何积分、不确定性量化以及 AI 驱动的神经算子与科学机器学习（SciML）。",
        coreObjects: ["数值线性代数与随机矩阵草图", "有限元/谱方法与多重网格", "保结构几何数值积分（辛算法）", "神经算子、不确定性量化与反演成像"],
        undergradBridge: "由《数值分析》插值误差、正交多项式求积、病态条件数、Householder 反射与高斯–塞德尔迭代直接通向大规模科学计算。",
        keyPapers: [
          { title: "Numerical Linear Algebra", authors: "Lloyd N. Trefethen, David Bau III", year: 1997, note: "公认最优雅清晰的数值线性代数研究生教材" },
          { title: "Finite Element Exterior Calculus", authors: "Douglas N. Arnold", year: 2018, note: "以微分形式与同调复形统一现代稳定有限元设计的里程碑专著" }
        ],
        externalLinks: [
          { label: "arXiv math.NA (Numerical Analysis)", url: "https://arxiv.org/list/math.NA/recent" },
          { label: "SIAM Activity Groups", url: "https://www.siam.org/get-involved/activity-groups/" }
        ],
        openProblems: ["大规模高维非光滑 PDE 神经算子求解器的可证明后验误差估计与物理守恒保证", "低精度（FP8/FP16）混合精度张量与矩阵算法在超大规模 GPU 集群上的向后稳定性理论"]
      },
      "数值线性代数": {
        en: "Numerical Linear Algebra",
        msc: "65F",
        summary: "整个科学计算与机器学习的算力心脏，研究矩阵分解、Krylov 子空间迭代（CG/GMRES）、预处理技术以及通过随机投影草图（Randomized NLA）处理十亿维稀疏/低秩矩阵。",
        coreObjects: ["QR/SVD/Cholesky 分解与向后误差稳定性", "共轭梯度（CG）、GMRES 与代数多重网格预处理", "大规模特征值（Lanczos/Arnoldi）与伪谱", "随机数值线性代数（Halko–Martinsson–Tropp）"],
        undergradBridge: "从《高等代数》矩阵分解与《数值分析》条件数、Householder 反射与 Bauer–Fike 扰动界起步。",
        keyPapers: [
          { title: "Matrix Computations (4th ed.)", authors: "Gene H. Golub, Charles F. Van Loan", year: 2013, note: "矩阵计算百科全书级永恒圣经" },
          { title: "Finding Structure with Randomness", authors: "N. Halko, P. G. Martinsson, J. A. Tropp", year: 2011, note: "SIAM Review，开创随机数值线性代数浪潮的高引经典" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["一般非对称高度不定大规模线性系统的最优理论预处理理论与通信回避并行极限"]
      },
      "数值逼近": {
        en: "Numerical Approximation",
        msc: "65D",
        summary: "构造多项式、样条、径向基函数（RBF）、有理函数（AAA 算法）与高维稀疏网格/张量列（Tensor Train）高效近似复杂函数与算子。",
        coreObjects: ["切比雪夫谱逼近与重心插值", "有理逼近（AAA 算法处理奇点）", "径向基函数与高维稀疏网格", "低秩张量列（TT）函数逼近"],
        undergradBridge: "由拉格朗日插值龙格现象、切比雪夫节点误差界与高斯求积直接进入现代函数逼近软件算法。",
        keyPapers: [
          { title: "The AAA Algorithm for Rational Approximation", authors: "Yuji Nakatsukasa, Olivier Sète, Lloyd N. Trefethen", year: 2018, note: "SISC，革新现代数值有理逼近与奇点处理的简洁强大算法" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["高维非光滑与奇异函数类在自适应张量网络与深度网络上的无维数灾难构造算法"]
      },
      "数值常微分方程": {
        en: "Numerical Ordinary Differential Equations",
        msc: "65L",
        summary: "研究刚性微分方程、微分代数方程（DAE）以及能在天文级长时间积分中精确保持能量、辛结构、李群流形与守恒律的几何数值积分方法（冯康辛算法学派）。",
        coreObjects: ["Runge–Kutta 与 BDF 刚性 A-稳定方法", "辛几何数值积分（Feng Kang / Hairer–Lubich–Wanner）", "指数积分器与分裂法", "随机微分方程（SDE）强弱高阶数值格式"],
        undergradBridge: "由欧拉法/龙格–库塔截断误差与刚性线性方程稳定性区域进入几何保结构离散。",
        keyPapers: [
          { title: "Geometric Numerical Integration (2nd ed.)", authors: "Ernst Hairer, Christian Lubich, Gerhard Wanner", year: 2006, note: "保结构辛与李群数值积分权威巨著" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["高维刚性随机哈密顿与耗散-守恒混合系统的长时间保测度高阶数值格式"]
      },
      "数值偏微分方程": {
        en: "Numerical Partial Differential Equations",
        msc: "65M / 65N",
        summary: "通过有限差分、有限元（FEM/DG）、有限体积（FVM）、谱方法、自适应网格细化与多重网格把连续偏微分方程转化为可证明收敛且计算最优的大规模离散系统。",
        coreObjects: ["Lax 等价定理与有限元 Céa 引理", "间断 Galerkin（DG）与高分辨率激波捕捉（WENO）", "有限元外微积分（FEEC）与混合有限元", "自适应网格（AFEM）与几何/代数多重网格"],
        undergradBridge: "衔接 PDE 弱形式（格林恒等式）、分段样条逼近误差与高斯–塞德尔松弛迭代。",
        keyPapers: [
          { title: "The Mathematical Theory of Finite Element Methods (3rd ed.)", authors: "Susanne C. Brenner, L. Ridgway Scott", year: 2008, note: "有限元严格数学理论标准教材" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["高频 Helmholtz 与 Maxwell 波动方程在波数 k→∞ 时免除污染误差的 O(N) 级稳健求解器"]
      },
      "计算几何": {
        en: "Computational Geometry",
        msc: "68U05 / 65D18",
        summary: "研究几何对象的离散表示、鲁棒算法与计算拓扑：涵盖凸包、Delaunay 三角剖分/Voronoi 图、离散微分几何（网格曲率与测地线）以及点云曲面重建与持续同调。",
        coreObjects: ["Delaunay 三角剖分与 Voronoi 对偶", "离散微分几何（余切拉普拉斯与离散外微积分）", "点云曲面重建与等几何网格生成", "持续同调与计算拓扑算法"],
        undergradBridge: "由解析几何、凸包、平面图三角剖分与基本算法数据结构起步。",
        keyPapers: [
          { title: "Computational Geometry: Algorithms and Applications (3rd ed.)", authors: "M. de Berg, O. Cheong, M. van Kreveld, M. Overmars", year: 2008, note: "计算几何全球最经典入门教材" }
        ],
        externalLinks: [
          { label: "arXiv cs.CG", url: "https://arxiv.org/list/cs.CG/recent" }
        ],
        openProblems: ["带复杂拓扑与尖锐特征的三维体六面体（Hexahedral）高质量全自动网格生成理论"]
      },
      "逆问题与成像": {
        en: "Inverse Problems and Imaging",
        msc: "65J20 / 68U10",
        summary: "把 CT/MRI 医学断层成像、天文黑洞干涉成像、地震波全波形反演等严重不适定反演问题转化为带物理前向算子与稀疏/变分/深度生成先验的正则化计算问题。",
        coreObjects: ["Radon 变换与断层重建", "Tikhonov、全变差（TV）与稀疏正则化", "即插即用（Plug-and-Play）与扩散先验贝叶斯反演", "全波形反演（FWI）与伴随状态法"],
        undergradBridge: "从病态矩阵奇异值截断与傅里叶中心切片定理出发。",
        keyPapers: [
          { title: "Data-Driven Models for Inverse Problems", authors: "Simon Arridge, Peter Maass, Ozan Öktem, Carola-Bibiane Schönlieb", year: 2019, note: "Acta Numerica，经典正则化与深度学习逆问题融合权威综述" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["深度生成式反演重建中防止“幻觉伪影”的严格数学稳定性与不确定性认证"]
      },
      "科学计算": {
        en: "Scientific Computing",
        msc: "65Y / 68W",
        summary: "面向气候模拟、流体湍流、材料多尺度与计算生物等前沿科学工程挑战，深度融合高性能异构并行算法、多尺度耦合、Koopman 算子与物理驱动神经算子（SciML）。",
        coreObjects: ["大规模并行与通信回避算法", "多尺度耦合与异质多尺度模拟", "神经算子（FNO/DeepONet）与 PINN 科学机器学习", "数据同化与 Koopman 模态分解"],
        undergradBridge: "结合数值线代、数值 PDE 与现代并行计算/自动微分工具进入。",
        keyPapers: [
          { title: "Neural Operator: Learning Maps Between Function Spaces with Applications to PDEs", authors: "N. Kovachki, Z. Li, B. Liu, K. Azizzadenesheli, K. Bhattacharya, A. Stuart, A. Anandkumar", year: 2023, note: "JMLR，确立函数空间神经算子理论框架的代表论文" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" },
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" }
        ],
        openProblems: ["多尺度混沌物理系统（如气候与湍流）混合“经典高精度求解器 + 神经算子”长期统计保真理论"]
      },
      "不确定性量化": {
        en: "Uncertainty Quantification",
        msc: "65C / 60H35",
        summary: "定量追踪复杂物理/工程模型中参数不确定性、观测噪声与模型误差向输出预测的传播，综合多层蒙特卡洛（MLMC）、多项式混沌展开（PCE）、高斯过程代理模型与贝叶斯反演。",
        coreObjects: ["多层蒙特卡洛（MLMC，Giles）与拟蒙特卡洛", "多项式混沌展开（PCE）与随机 Galerkin 法", "高斯过程代理模型与 Sobol 全局敏感性分析", "无穷维贝叶斯反演（Stuart 框架）"],
        undergradBridge: "融合正交多项式逼近、蒙特卡洛积分误差 O(N^{-1/2}) 与贝叶斯条件更新进入。",
        keyPapers: [
          { title: "Inverse Problems: A Bayesian Perspective", authors: "Andrew M. Stuart", year: 2010, note: "Acta Numerica，函数空间贝叶斯不确定性量化奠基综述" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" },
          { label: "arXiv stat.ME", url: "https://arxiv.org/list/stat.ME/recent" }
        ],
        openProblems: ["超高维随机参数输入与强非线性/不连续响应模型下的自适应多保真度 UQ 误差认证"]
      },
      "神经算子与物理信息求解": {
        en: "Neural Operators and Physics-Informed Solvers",
        msc: "65M99 / 68T07",
        summary: "科学机器学习（SciML）核心前沿：物理信息神经网络（PINN）将 PDE 残差嵌入损失函数求解正反问题，而傅里叶神经算子（FNO）与 DeepONet 直接学习无穷维函数空间间的解算子，实现跨网格分辨率零样本泛化。",
        coreObjects: ["物理信息神经网络（PINN）与变分残差（Deep Ritz）", "傅里叶神经算子（FNO）与图神经算子", "DeepONet 万有算子逼近定理", "神经求解器误差界与物理守恒层设计"],
        undergradBridge: "由自动微分、快速傅里叶变换（FFT）与偏微分方程弱形式/变分能量原理直接入手。",
        keyPapers: [
          { title: "Fourier Neural Operator for Parametric Partial Differential Equations", authors: "Zongyi Li, Nikola Kovachki, Kamyar Azizzadenesheli, Burigede Liu, Kaushik Bhattacharya, Andrew Stuart, Anima Anandkumar", year: 2021, note: "ICLR，提出频域高效参数化积分核的 FNO 里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" },
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" }
        ],
        openProblems: ["克服 PINN 频谱偏置与病态优化地形的理论保障，以及神经算子在激波/混沌系统上的严格误差证书"]
      },
      "Koopman 算子计算": {
        en: "Computational Koopman Operator Theory",
        msc: "37M / 65P",
        summary: "将有限维强非线性动力系统无损提升为可观测量函数空间上的无穷维线性 Koopman 算子，通过动态模态分解（DMD/EDMD）与残差谱算法（ResDMD）直接从数据提取特征函数、连续谱与预测控制律。",
        coreObjects: ["Koopman 组合算子与线性提升", "动态模态分解（DMD）与扩展 DMD（EDMD）", "残差 DMD（ResDMD，Colbrook–Townsend）消除伪谱", "连续谱逼近与 Koopman 模型预测控制（MPC）"],
        undergradBridge: "结合动力系统相流、Hilbert 空间算子谱与最小二乘矩阵 SVD 即可完整实现 DMD 算法。",
        keyPapers: [
          { title: "Rigorous Data-Driven Computation of Spectral Properties of Koopman Operators for Dynamical Systems", authors: "Matthew J. Colbrook, Alex Townsend", year: 2024, note: "CPAM，解决经典 EDMD 谱污染并严格逼近 Koopman 连续谱的突破论文" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" },
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" }
        ],
        openProblems: ["高维混沌与偏微分方程系统中自动发现低维不变 Koopman 特征函数子空间的严格收敛理论"]
      },
      "计算拓扑": {
        en: "Computational Topology",
        msc: "55-08 / 57Q",
        summary: "将代数与几何拓扑不变量（同调、上同调、持续同调、纽结判定与曲面简化）转化为高效数据结构与矩阵约简算法，服务三维几何处理、机器人路径规划与高维数据分析。",
        coreObjects: ["单纯/胞腔复形边界矩阵约简算法", "持续同调与离散 Morse 理论", "三维流形与纽结识别算法复杂度", "Reeb 图与 Mapper 数据骨架"],
        undergradBridge: "由图遍历、高斯消元法与欧拉示性数直接起步。",
        keyPapers: [
          { title: "Computational Topology: An Introduction", authors: "Herbert Edelsbrunner, John L. Harer", year: 2010, note: "计算拓扑领域标准经典教材" }
        ],
        externalLinks: [
          { label: "arXiv cs.CG", url: "https://arxiv.org/list/cs.CG/recent" },
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" }
        ],
        openProblems: ["三维流形同胚判定与一般纽结平凡性判定的多项式时间算法是否存在（目前在 NP ∩ coNP）"]
      },
      "随机数值线性代数": {
        en: "Randomized Numerical Linear Algebra",
        msc: "65F99",
        summary: "用高斯投影、子采样快速傅里叶变换（SRFT）与杠杆分数随机草图把超大规模矩阵 SVD、最小二乘与核近似从 O(mn²) 降至近输入稀疏度时间，同时提供极高概率的精确谱范数误差界。",
        coreObjects: ["Johnson–Lindenstrauss 随机嵌入与子空间嵌入", "随机化奇异值分解（Randomized SVD / Halko–Martinsson–Tropp）", "Blendenpik / LSRN 随机预处理最小二乘", "随机迹估计（Hutch++）与 Nyström 核矩阵逼近"],
        undergradBridge: "由矩阵 SVD、QR 分解与高维高斯随机向量正交近似直觉出发，只需数行代码即可体验百倍加速。",
        keyPapers: [
          { title: "Randomized Numerical Linear Algebra: Foundations and Algorithms", authors: "Per-Gunnar Martinsson, Joel A. Tropp", year: 2020, note: "Acta Numerica，随机数值线性代数最权威当代全景综述" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["在超大规模稀疏、流式与低精度张量加速器上建立最优通信开销的自适应随机草图预处理理论"]
      },
      "有限元法": {
        en: "Finite Element Methods (FEM)",
        msc: "65N30",
        summary: "依托偏微分方程变分弱形式与剖分网格上的分段多项式基函数，结合 Céa 最佳逼近引理、混合元 inf-sup 稳定条件与有限元外微积分（FEEC），成为工程仿真与现代数值 PDE 的工业标准。",
        coreObjects: ["变分弱形式、Galerkin 正交性与 Céa 引理", "混合有限元与 Ladyzhenskaya–Babuška–Brezzi（inf-sup）条件", "有限元外微积分（Arnold–Falk–Winther）与保散度元", "自适应网格细化（AFEM）与间断 Galerkin（DG）方法"],
        undergradBridge: "由分部积分弱形式、分段线性样条插值误差与稀疏刚度矩阵求解器进入。",
        keyPapers: [
          { title: "The Mathematical Theory of Finite Element Methods (3rd ed.)", authors: "Susanne C. Brenner, L. Ridgway Scott", year: 2008, note: "有限元严格数学理论标准权威教材" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["面向极端大变形多物理场耦合与超高频波散射的无锁死、自动保结构高阶自适应有限元统一框架"]
      }
    },
    meta: {
      "多尺度计算": ["Multiscale Computation", "65M / 74Q", "通过异质多尺度法（HMM）、多尺度有限元与降阶基桥接微观精细模拟与宏观连续计算。"],
      "计算生物学": ["Computational Biology", "92-08", "融合算法图论、分子动力学、贝叶斯推断与几何深度学习解析基因组、蛋白质结构与单细胞数据。"],
      "迭代法": ["Iterative Methods", "65F10", "以静止分裂（Jacobi/SOR）与 Krylov 子空间方法（CG/GMRES）高效求解大规模稀疏线性系统。"],
      "特征值计算": ["Numerical Eigenvalue Computation", "65F15", "通过 QR 迭代、分治法与 Lanczos/Arnoldi 投影计算大规模矩阵谱与奇异值。"],
      "大规模矩阵": ["Large-Scale Matrix Computations", "65F", "面向十亿级稀疏、分层低秩（H-矩阵）与结构化矩阵设计内存和通信最优算法。"],
      "稀疏矩阵": ["Sparse Matrix Algorithms", "65F50", "结合图嵌套剖分排序、不完全分解（ILU）与直接/迭代混合求解利用零元结构。"],
      "矩阵分解": ["Matrix Factorizations", "65F", "涵盖 LU、Cholesky、QR、Schur、SVD 与 CUR 等数值稳定分解及其更新算法。"],
      "随机数值线性代数": ["Randomized Numerical Linear Algebra", "65F99", "运用随机草图与杠杆分数采样以近输入稀疏度时间加速低秩近似、最小二乘与预处理。"],
      "样条逼近": ["Spline Approximation", "65D07", "利用 B-样条与张量积样条实现局部支集高精度插值、拟合与等几何分析（IGA）。"],
      "谱逼近": ["Spectral Approximation", "65N35", "用正交多项式或傅里叶基展开光滑函数，获得随阶数指数级下降的谱精度误差。"],
      "误差分析": ["Error Analysis", "65G", "区分截断误差与浮点舍入误差，以 Wilkinson 向后误差分析评估数值算法稳健性。"],
      "自适应逼近": ["Adaptive Approximation", "65D", "依据局部后验误差指示子自动在奇点或剧烈变化处加密节点或提升阶次。"],
      "Runge–Kutta 方法": ["Runge–Kutta Methods", "65L06", "显式与隐式多级单步 ODE 积分格式，其 Butcher 表与阶条件构成数值常微核心。"],
      "多步法": ["Linear Multistep Methods", "65L06", "利用历史多步状态（Adams/BDF 格式）以极少右端项求值达到高阶精度与刚性稳定。"],
      "刚性方程数值方法": ["Numerical Methods for Stiff ODEs", "65L04", "面向多时间尺度剧烈分离系统设计 A-稳定/L-稳定隐式格式以摆脱步长严苛限制。"],
      "数值稳定性": ["Numerical Stability", "65L20", "保证离散格式在步长推进中不放大舍入或初值扰动的零稳定性与绝对稳定性理论。"],
      "保结构数值方法": ["Structure-Preserving Numerical Methods", "65P10", "在离散时间步中严格保持连续系统的辛形式、能量、动量、正性或李群流形约束。"],
      "有限差分法": ["Finite Difference Methods", "65M06", "以网格节点差商替代偏导数并由 CFL 条件与 von Neumann 谱分析保障收敛稳定。"],
      "有限元法": ["Finite Element Methods (FEM)", "65N30", "基于 PDE 变分弱形式在剖分网格上构造分片多项式空间，自然适应复杂几何边界。"],
      "有限体积法": ["Finite Volume Methods", "65M08", "在控制单元上离散通量守恒积分形式，天生满足质量/动量守恒并擅于捕捉流体激波。"],
      "谱方法": ["Spectral Methods", "65M70", "以全局正交基或伪谱配点法求解规则区域上的光滑 PDE，精度远超低阶差分/有限元。"],
      "无网格方法": ["Meshfree Methods", "65N35", "基于散乱点云、径向基函数或光滑粒子流体力学（SPH）求解大变形与移动边界 PDE。"],
      "自适应网格": ["Adaptive Mesh Refinement (AMR)", "65N50", "借助残差后验误差估计子闭环执行“求解-估计-标记-细化”，实现最优收敛复杂度。"],
      "多重网格方法": ["Multigrid Methods", "65N55", "用粗细网格层级分别消除低频与高频误差分量，实现椭圆型 PDE 的 O(N) 最优求解。"],
      "几何算法": ["Geometric Algorithms", "68U05", "研究平面扫描、空间剖分、最近邻搜索与精确几何谓词等稳健离散几何算法。"],
      "曲面重建": ["Surface Reconstruction", "65D18", "通过泊松重建、移动最小二乘与神经隐式场从含噪三维点云恢复水密光滑曲面。"],
      "网格生成": ["Mesh Generation", "65N50", "生成满足角度与长宽比质量保证的三角形、四面体与六面体计算仿真网格。"],
      "几何优化": ["Geometry Processing and Optimization", "65D18", "面向曲面参数化、形状匹配、曲率流光顺与拓扑保真形变的离散几何变分优化。"],
      "图像重建": ["Image Reconstruction", "65R32", "由投影、傅里叶欠采样或衍射幅值观测重建高分辨率医学、天文与工业图像。"],
      "断层成像": ["Tomographic Imaging", "65R32", "以 Radon 逆变换与迭代重建算法支撑 X 射线 CT、PET 与冷冻电镜三维结构解析。"],
      "正则化理论": ["Regularization Theory", "65J20", "平衡数据保真项与先验惩罚项以克服不适定反问题噪声放大的收敛率与参数选择理论。"],
      "高性能计算": ["High-Performance Computing (HPC)", "65Y05", "围绕大规模分布式集群、GPU 加速器与异构存储层次优化科学计算吞吐与扩展性。"],
      "并行算法": ["Parallel Numerical Algorithms", "65Y05", "研究区域分解法、时间并行（Parareal）与低同步通信回避线性代数并行算法。"],
      "大规模模拟": ["Large-Scale Simulation", "65Y", "面向航空航天、聚变等离子体与全地球系统开展亿级自由度高保真数值仿真。"],
      "计算物理": ["Computational Physics", "65Z05", "涵盖分子动力学、密度泛函理论（DFT）、蒙特卡洛与格点规范场等物理计算方法。"],
      "随机数值方法": ["Stochastic Numerical Methods", "65C", "针对随机微分方程、随机 PDE 与高维积分发展蒙特卡洛、拟蒙特卡洛与随机配置格式。"],
      "随机采样": ["Stochastic Sampling Algorithms", "65C05", "研究重要性采样、拒绝采样、Langevin 扩散与输运映射等高维复杂分布抽样算法。"],
      "代理模型": ["Surrogate Modeling", "65D", "用高斯过程、降阶基（ROM）或神经网络构建昂贵高精度仿真的快速近似替代模型。"],
      "敏感性分析": ["Sensitivity Analysis", "65C", "通过全局 Sobol 方差分解与伴随梯度定量识别对模型输出影响最大的关键输入参数。"],
      "不确定性传播": ["Uncertainty Propagation", "65C", "计算随机输入参数穿过复杂非线性数值求解器后输出响应的概率分布与尾部风险。"],
      "后验误差估计": ["A Posteriori Error Estimation", "65N15", "利用已求得的有限元离散解局部残差界定真实误差，指导自适应网格最优加密。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R14.seminars = [
  ["迭代法","数值线性代数","残差","预条件","残差小为何未必意味着解误差小？"],
  ["特征值计算","数值线性代数","幂迭代","谱间隙","两个最大模特征值接近时收敛怎样变慢？"],
  ["大规模矩阵","数值线性代数","Krylov 子空间","矩阵向量积","不能存储全矩阵时仍能求哪些谱信息？"],
  ["稀疏矩阵","数值线性代数","稀疏模式","填充","重新排列未知量如何减少消元产生的非零元？"],
  ["矩阵分解","数值线性代数","正交分解","后向误差","正交变换为何有利于保持二范数？"],
  ["样条逼近","数值逼近","节点加密","连续阶","增加一个节点能提供几个新的自由度？"],
  ["谱逼近","数值逼近","正交展开","截断","系数衰减速度如何反映光滑性？"],
  ["误差分析","数值逼近","舍入误差","截断误差","差分步长为何不能无限减小？"],
  ["自适应逼近","数值逼近","局部误差","细分","如何让节点自动集中到低正则区域？"],
  ["Runge–Kutta 方法","数值常微分方程","内部级","阶条件","增加内部级数是否必然提高精度？"],
  ["多步法","数值常微分方程","特征多项式","根条件","重复单位根为何破坏零稳定性？"],
  ["刚性方程数值方法","数值常微分方程","隐式步进","稳定域","快速衰减分量为何限制显式步长？"],
  ["数值稳定性","数值常微分方程","放大因子","步长","试验方程怎样揭示误差放大？"],
  ["保结构数值方法","数值常微分方程","辛积分","长期误差","保辛是否等于逐步精确保能？"],
  ["有限差分法","数值偏微分方程","差分模板","截断项","中心差分怎样消去奇次误差？"],
  ["有限体积法","数值偏微分方程","界面通量","单元守恒","相邻单元共享通量怎样保证全局守恒？"],
  ["谱方法","数值偏微分方程","谱系数","混叠","非线性乘积为何可能产生虚假的低频分量？"],
  ["无网格方法","数值偏微分方程","径向基","形状参数","基函数变平会如何影响条件数？"],
  ["自适应网格","数值偏微分方程","局部加密","误差指示子","怎样防止只在光滑区浪费网格？"],
  ["多重网格方法","数值偏微分方程","平滑器","粗网格校正","两步各自主要消除哪些频率的误差？"],
  ["几何算法","计算几何","凸包","方向测试","三点共线时怎样保留需要的边界点？"],
  ["曲面重建","计算几何","点云","法向估计","邻域尺度如何影响尖锐边缘的恢复？"],
  ["网格生成","计算几何","Delaunay 剖分","网格质量","空圆条件如何约束最小角？"],
  ["几何优化","计算几何","距离函数","可行区域","最优位置为何常由几个活动约束决定？"],
  ["图像重建","逆问题与成像","成像算子","噪声放大","小奇异值为何令直接反演失稳？"],
  ["断层成像","逆问题与成像","Radon 变换","中心切片","角度不足怎样对应频域中的缺口？"],
  ["正则化理论","逆问题与成像","惩罚函数","正则参数","怎样随噪声下降减小正则偏差？"],
  ["高性能计算","科学计算","算术强度","内存带宽","相同浮点运算量何时耗时差异很大？"],
  ["并行算法","科学计算","通信代价","加速比","串行部分如何限制增加处理器的收益？"],
  ["大规模模拟","科学计算","离散误差","网格收敛性","怎样用三组网格估计观测阶？"],
  ["多尺度计算","科学计算","均匀化","尺度分离","何时可以用有效系数代替细观振荡？"],
  ["计算物理","科学计算","离散守恒律","数值耗散","如何区分物理衰减与算法衰减？"],
  ["计算生物学","科学计算","状态变量","参数不确定性","可测输出不足时哪些参数组合仍可识别？"],
  ["随机数值方法","不确定性量化","随机估计量","均方误差","无偏估计为何也可能不实用？"],
  ["随机采样","不确定性量化","独立样本","重要性权重","权重集中到少数点会如何影响方差？"],
  ["代理模型","不确定性量化","响应面","交叉验证","怎样识别训练区域以外的外推风险？"],
  ["敏感性分析","不确定性量化","方差分解","交互项","单参数影响小能否排除强交互？"],
  ["不确定性传播","不确定性量化","输入相关性","输出分布","忽略相关性为何可能低估输出方差？"],
  ["后验误差估计","有限元法","单元残差","边通量跳跃","为何只有单元内部残差还不足以判断误差？"]
];

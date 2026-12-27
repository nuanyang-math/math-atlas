(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R13 = {
    galaxy: "R13",
    entries: {
      "数理统计与统计学习": {
        en: "Mathematical Statistics and Statistical Learning",
        msc: "62-XX",
        summary: "研究从有限带噪观测中进行参数/非参数估计、假设检验、高维稀疏推断、因果识别与机器学习泛化界，当代前沿聚焦分布无关共形预测、深度学习良性过拟合、差分隐私与鲁棒高维统计。",
        coreObjects: ["极小极大决策与高维稀疏统计", "因果推断与双稳健机器学习", "非参数核方法与统计学习泛化理论", "共形预测、神经正切核与差分隐私"],
        undergradBridge: "由《数理统计》充分统计量、Cramér–Rao 不等式、奈曼–皮尔逊引理与 Glivenko–Cantelli 一致收敛出发，迈向高维非渐近浓度分析。",
        keyPapers: [
          { title: "High-Dimensional Statistics: A Non-Asymptotic Viewpoint", authors: "Martin J. Wainwright", year: 2019, note: "高维非渐近统计、集中不等式与极小极大下界权威教材" },
          { title: "All of Statistics / Asymptotic Statistics", authors: "A. W. van der Vaart", year: 1998, note: "渐近统计与经验过程理论经典名著" }
        ],
        externalLinks: [
          { label: "arXiv math.ST (Statistics Theory)", url: "https://arxiv.org/list/math.ST/recent" },
          { label: "arXiv stat.ML (Machine Learning)", url: "https://arxiv.org/list/stat.ML/recent" }
        ],
        openProblems: ["高维计算-统计鸿沟（Statistical-Computational Gaps，如稀疏 PCA 与植入团的低阶多项式硬度边界）", "深层过参数化神经网络在非高斯真实数据上的统一特征学习泛化理论"]
      },
      "数理统计": {
        en: "Mathematical Statistics",
        msc: "62A / 62C / 62F",
        summary: "以概率决策理论、Le Cam 局部渐近正态性（LAN）、半参数效率界与充分性原则刻画最优估计与检验的根本信息极限。",
        coreObjects: ["充分完全统计量与 Rao–Blackwell/Lehmann–Scheffé", "Le Cam 渐近等价与 LAN 理论", "半参数有效影响函数（Efficient Influence Function）", "Wald 统计决策与极小极大风险"],
        undergradBridge: "直接衔接本科《数理统计》MLE、Fisher 信息量与 UMVUE，进一步用经验过程工具处理无穷维扰动参数。",
        keyPapers: [
          { title: "Testing Statistical Hypotheses (4th ed.)", authors: "E. L. Lehmann, Joseph P. Romano", year: 2022, note: "统计假设检验与决策理论不朽权威" }
        ],
        externalLinks: [
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" }
        ],
        openProblems: ["高维半参数推断中正则化偏差校正与有效置信区间的统一有限样本理论"]
      },
      "贝叶斯统计": {
        en: "Bayesian Statistics",
        msc: "62F15 / 62G",
        summary: "把未知参数或函数视为随机对象并按贝叶斯法则更新后验分布，当代研究涵盖贝叶斯非参数（Dirichlet/高斯过程先验）后验收缩速率、变分推断理论与大规模 Langevin/HMC 采样。",
        coreObjects: ["Bernstein–von Mises 渐近正态定理", "Dirichlet 过程与高斯过程非参数先验", "后验收缩速率（Ghosal–Ghosh–van der Vaart）", "MCMC / HMC 与变分推断（VI）统计保证"],
        undergradBridge: "由高中与本科贝叶斯公式和共轭先验出发，结合马尔可夫链平稳分布（MCMC）进入高维后验计算与收敛分析。",
        keyPapers: [
          { title: "Fundamentals of Nonparametric Bayesian Inference", authors: "Subhashis Ghosal, Aad van der Vaart", year: 2017, note: "贝叶斯非参数收缩理论标准权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" },
          { label: "arXiv stat.ME", url: "https://arxiv.org/list/stat.ME/recent" }
        ],
        openProblems: ["深度贝叶斯网络与非对数凹高维多峰后验分布的可证明多项式时间采样与变分校准"]
      },
      "非参数统计": {
        en: "Nonparametric Statistics",
        msc: "62G",
        summary: "摆脱有限维参数假设，在 Hölder、Sobolev 或再生核希尔伯特空间（RKHS）中估计未知密度、回归函数与函数型曲线，追求自适应极小极大最优收敛率。",
        coreObjects: ["核密度与局部多项式回归", "再生核希尔伯特空间（RKHS）与正则化", "小波阈值自适应估计（Donoho–Johnstone）", "函数型数据分析（FDA）与流形回归"],
        undergradBridge: "由直方图、经验分布函数与样条/傅里叶展开起步，理解“偏差-方差权衡”如何决定非参数最优带宽。",
        keyPapers: [
          { title: "Introduction to Nonparametric Estimation", authors: "Alexandre B. Tsybakov", year: 2009, note: "非参数估计与极小极大下界精炼经典" }
        ],
        externalLinks: [
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" }
        ],
        openProblems: ["高维流形或组合隐结构数据下自动克服维度灾难的自适应非参数推断方法"]
      },
      "高维统计": {
        en: "High-dimensional Statistics",
        msc: "62H / 62J",
        summary: "针对特征维度 p 与样本量 n 同阶甚至 p ≫ n 的现代数据场景，利用稀疏性（Lasso）、低秩性（矩阵补全）、随机矩阵谱去噪与高维去偏推断重构经典统计理论。",
        coreObjects: ["Lasso、受限特征值条件与稀疏恢复", "低秩矩阵补全与核范数凸松弛", "大维协方差收缩与随机矩阵尖峰模型", "高维去偏推断与 Knockoffs 假发现率控制"],
        undergradBridge: "从多元线性回归 XᵀX 奇异失效痛点切入，学习 L1 凸正则化与次高斯集中不等式。",
        keyPapers: [
          { title: "High-Dimensional Statistics: A Non-Asymptotic Viewpoint", authors: "Martin J. Wainwright", year: 2019, note: "高维统计领域现代圣经" }
        ],
        externalLinks: [
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" }
        ],
        openProblems: ["计算受限（多项式时间算法）下高维稀疏张量 PCA 与社区发现的精确信噪比相变界"]
      },
      "鲁棒统计": {
        en: "Robust Statistics",
        msc: "62F35",
        summary: "在存在对抗性数据污染（Huber ε-污染模型）、重尾噪声或测试分布偏移时保持可靠估计；近十年高维鲁棒均值/协方差估计实现了维度无关误差的多项式时间算法革命。",
        coreObjects: ["影响函数、崩溃点与 Huber M-估计", "高维鲁棒均值与协方差滤波算法（Diakonikolas 等）", "重尾分布的中位数均值（Median-of-Means）估计", "分布偏移适应与不变风险极小化"],
        undergradBridge: "从样本均值对单个异常值崩溃而样本中位数保持稳健的直觉出发，推广至高维空间中的迭代谱过滤。",
        keyPapers: [
          { title: "Algorithmic High-Dimensional Robust Statistics", authors: "Ilias Diakonikolas, Daniel M. Kane", year: 2023, note: "高维算法鲁棒统计突破性系统专著" }
        ],
        externalLinks: [
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" },
          { label: "arXiv cs.DS", url: "https://arxiv.org/list/cs.DS/recent" }
        ],
        openProblems: ["在对抗污染比例接近 1/2 时，兼顾近线性时间复杂度与信息论最优误差的通用高维回归与聚类算法"]
      },
      "时间序列与空间统计": {
        en: "Time Series and Spatial Statistics",
        msc: "62M",
        summary: "研究具有时间相依性（ARMA、GARCH、状态空间、高维 VAR）与空间相关性（高斯随机场、Kriging、点过程）的非独立观测数据的谱分析、预测与推断。",
        coreObjects: ["平稳过程谱密度与 Whittle 似然", "高维向量自回归（VAR）与状态空间平滑", "高斯随机场、Matérn 协方差与 Kriging 插值", "时空点过程与动态网络演化推断"],
        undergradBridge: "从自协方差函数、傅里叶功率谱与线性最小二乘预测出发，放松独立同分布假设。",
        keyPapers: [
          { title: "Time Series: Theory and Methods (2nd ed.)", authors: "Peter J. Brockwell, Richard A. Davis", year: 1991, note: "时间序列数理理论经典标准教材" }
        ],
        externalLinks: [
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" }
        ],
        openProblems: ["非平稳高维多变量时间序列与时空场在变点与长记忆耦合下的有限样本置信推断"]
      },
      "因果推断": {
        en: "Causal Inference",
        msc: "62D20",
        summary: "超越相关统计预测，借助 Neyman–Rubin 潜在结果框架与 Pearl 结构因果图（do-演算）回答干预与反事实问题，当代前沿深度融合双重/去偏机器学习（DML）与工具变量非参数识别。",
        coreObjects: ["潜在结果、倾向得分与双重稳健估计", "有向无环图（DAG）、d-分离与 do-演算", "双重/去偏机器学习（Chernozhukov 等 DML）", "工具变量、合成控制法与因果发现算法"],
        undergradBridge: "由条件概率、辛普森悖论与随机对照试验（RCT）起步，清晰区分观测条件分布 P(Y|X) 与干预分布 P(Y|do(X))。",
        keyPapers: [
          { title: "Causal Inference for Statistics, Social, and Biomedical Sciences", authors: "Guido W. Imbens, Donald B. Rubin", year: 2015, note: "潜在结果框架权威教材（Imbens 获诺贝尔经济学奖）" },
          { title: "Causality (2nd ed.)", authors: "Judea Pearl", year: 2009, note: "结构因果模型与图模型奠基专著（图灵奖得主）" }
        ],
        externalLinks: [
          { label: "arXiv stat.ME", url: "https://arxiv.org/list/stat.ME/recent" },
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" }
        ],
        openProblems: ["高维潜变量混杂、网络干扰（Interference）与连续时间动态策略下的非参数因果识别与有效推断"]
      },
      "生存分析与医学统计": {
        en: "Survival Analysis and Medical Statistics",
        msc: "62N",
        summary: "面向临床试验与生物医学中的右删失、竞争风险与纵向随访数据，构建 Kaplan–Meier 估计、Cox 比例风险半参数模型、计数过程鞅理论与自适应临床试验设计。",
        coreObjects: ["删失数据与 Kaplan–Meier 乘积极限估计", "Cox 比例风险模型与偏似然理论", "计数过程鞅方法（Andersen–Gill）", "竞争风险、联合纵向模型与组序贯临床试验"],
        undergradBridge: "结合条件概率风险率函数、泊松/计数过程与半参数极大似然进入。",
        keyPapers: [
          { title: "Counting Processes and Survival Analysis", authors: "Thomas R. Fleming, David P. Harrington", year: 1991, note: "以鞅理论严格化生存分析的经典专著" }
        ],
        externalLinks: [
          { label: "arXiv stat.AP", url: "https://arxiv.org/list/stat.AP/recent" }
        ],
        openProblems: ["高维多组学生物标志物驱动的个体化自适应精准临床试验的严格 I 类错误与因果效应推断"]
      },
      "现代统计学习": {
        en: "Statistical Learning",
        msc: "62R / 68Q32",
        summary: "研究预测模型在有限样本下的泛化机理，突破经典 VC 维偏差-方差 U 型曲线，重点攻关双下降（Double Descent）、良性过拟合、神经正切核（NTK）、特征学习与分布无关共形预测。",
        coreObjects: ["经验风险极小化、VC 维与 Rademacher 复杂度", "双下降与插值估计量的良性过拟合（Bartlett 等）", "神经正切核（NTK）与均值场特征学习", "共形预测（Conformal Prediction）与分布无关不确定性量化"],
        undergradBridge: "由 Glivenko–Cantelli 定理、岭回归与交叉验证进入，用集中不等式控制经验风险与总体风险的偏差。",
        keyPapers: [
          { title: "Foundations of Machine Learning (2nd ed.)", authors: "M. Mohri, A. Rostamizadeh, A. Talwalkar", year: 2018, note: "统计学习理论与泛化界经典研究生教材" },
          { title: "Benign Overfitting in Linear Regression", authors: "P. L. Bartlett, P. M. Long, G. Lugosi, A. Tsigler", year: 2020, note: "PNAS，揭示过参数化插值模型为何仍具优良泛化的里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv stat.ML", url: "https://arxiv.org/list/stat.ML/recent" },
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" }
        ],
        openProblems: ["深层非线性网络超越惰性核机制的完整特征学习泛化理论与分布外泛化定量界"]
      },
      "其他统计方向": {
        en: "Other Topics in Statistics",
        msc: "62L / 62J15",
        summary: "涵盖序贯在线检验（e-值与随时有效推断）、大规模多重检验假发现率控制（Benjamini–Hochberg / Knockoffs）、差分隐私统计与缺失数据理论。",
        coreObjects: ["e-值（e-values）与随时有效序贯推断（Ramdas 等）", "Benjamini–Hochberg FDR 控制与经验贝叶斯", "差分隐私（DP）极小极大统计界", "缺失数据机制（MAR/MNAR）与多重填补"],
        undergradBridge: "由假设检验 p 值与多重比较 Bonferroni 校正痛点切入，学习更强大的 FDR 与鞅序贯检验框架。",
        keyPapers: [
          { title: "Game-Theoretic Statistics and Safe Anytime-Valid Inference", authors: "Aaditya Ramdas, Peter Grünwald, Vladimir Vovk, Glenn Shafer", year: 2023, note: "Statistical Science，系统构建基于鞅与 e-值的随时有效检验新范式" }
        ],
        externalLinks: [
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" }
        ],
        openProblems: ["高维相关检验与自适应数据复用（Adaptive Data Analysis）下的最优错误率与隐私效用权衡"]
      },
      "神经正切核与特征学习": {
        en: "Neural Tangent Kernel and Feature Learning",
        msc: "68T07 / 62G",
        summary: "揭示宽神经网络在标准 NTK 参数化下退化为固定核回归（惰性训练），而经由最大更新参数化（μP）与均值场尺度化则进入真正演化表征的特征学习（Feature Learning）阶段，是理解深度学习理论的核心分水岭。",
        coreObjects: ["Jacot 等神经正切核（NTK）无限宽极限", "均值场极限与 Wasserstein 梯度流（Mei–Montanari–Nguyen）", "最大更新参数化（μP，Yang–Hu）与超参数跨尺度迁移", "鞍点到鞍点分层特征学习动力学"],
        undergradBridge: "由多元函数一阶泰勒展开（关于权重线性化）与核岭回归直接推导出 NTK 核矩阵。",
        keyPapers: [
          { title: "Neural Tangent Kernel: Convergence and Generalization in Neural Networks", authors: "Arthur Jacot, Franck Gabriel, Clément Hongler", year: 2018, note: "NeurIPS 奠基论文" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" },
          { label: "arXiv stat.ML", url: "https://arxiv.org/list/stat.ML/recent" }
        ],
        openProblems: ["刻画深层架构在多步特征学习中自动发掘低维层次结构（如组合函数与推理规则）的精确样本复杂度"]
      },
      "共形预测": {
        en: "Conformal Prediction",
        msc: "62G15",
        summary: "Vovk–Gammerman–Shafer 创立并在近年迎来大爆发的分布无关不确定性量化框架：仅依赖数据可交换性，即可把任意黑箱机器学习或大语言模型输出包装为具有严格有限样本覆盖概率的预测集。",
        coreObjects: ["非一致性分数（Nonconformity Score）与可交换性", "分裂共形预测（Split Conformal）与全共形预测", "加权共形预测（应对协变量偏移，Barber–Candès–Ramdas–Tibshirani）", "共形风险控制（Conformal Risk Control）"],
        undergradBridge: "仅需次序统计量分位数与随机排列对称性（可交换性）即可严格证明 1-α 覆盖保证，门槛极低且威力巨大。",
        keyPapers: [
          { title: "Conformal Prediction: A Gentle Introduction", authors: "Anastasios N. Angelopoulos, Stephen Bates", year: 2023, note: "清晰易懂、代码与理论并重的现代共形预测入门专著" }
        ],
        externalLinks: [
          { label: "arXiv stat.ME", url: "https://arxiv.org/list/stat.ME/recent" },
          { label: "arXiv stat.ML", url: "https://arxiv.org/list/stat.ML/recent" }
        ],
        openProblems: ["非可交换动态时间序列与条件覆盖（Conditional Coverage）在有限样本下的最优近似保证"]
      },
      "差分隐私统计": {
        en: "Differential Privacy in Statistics",
        msc: "62F35 / 68P27",
        summary: "通过向统计量或梯度注入经校准的随机噪声（Laplace/高斯机制），保证单条个体记录的增删几乎不改变输出分布，研究隐私预算 (ε,δ) 约束下的信息论极小极大估计成本。",
        coreObjects: ["(ε,δ)-差分隐私与 Rényi / 高斯差分隐私", "敏感度校准、隐私组合定理与隐私放大", "私有极小极大下界（私有 Le Cam/Fano/Assouad 法）", "DP-SGD 与私有合成数据生成"],
        undergradBridge: "由全变差/KL 散度、假设检验功效折衷曲线与拉普拉斯分布出发即可理解隐私-精度权衡。",
        keyPapers: [
          { title: "The Algorithmic Foundations of Differential Privacy", authors: "Cynthia Dwork, Aaron Roth", year: 2014, note: "差分隐私领域奠基教材" }
        ],
        externalLinks: [
          { label: "arXiv cs.CR", url: "https://arxiv.org/list/cs.CR/recent" },
          { label: "arXiv math.ST", url: "https://arxiv.org/list/math.ST/recent" }
        ],
        openProblems: ["在强隐私约束下对高维重尾、图网络与非参数模型实现最优精度-计算-隐私三元平衡"]
      },
      "深度学习理论": {
        en: "Theory of Deep Learning",
        msc: "68T07 / 62R",
        summary: "围绕深度神经网络的四大核心谜团建立定量数学理论：深层复合表达优势、高度非凸地形下 SGD 为何收敛到全局极小、隐式正则化偏置（最大间隔/低秩）以及过参数化下的特征学习与双下降泛化。",
        coreObjects: ["深度分离表达定理（Telgarsky / Barron 空间）", "梯度下降隐式偏置（Soudry 等最大间隔收敛）", "NTK 惰性机制与 μP/均值场特征学习相变", "双下降、顿悟现象（Grokking）与神经缩放律"],
        undergradBridge: "串联微积分链式法则（反向传播）、非凸优化梯度流、高维概率集中与核方法。",
        keyPapers: [
          { title: "The Implicit Bias of Gradient Descent on Separable Data", authors: "D. Soudry, E. Hoffer, M. S. Nacson, S. Gunasekar, N. Srebro", year: 2018, note: "JMLR，揭示无显式正则化时梯度下降自动收敛向最大间隔分类器的经典论文" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" },
          { label: "arXiv stat.ML", url: "https://arxiv.org/list/stat.ML/recent" }
        ],
        openProblems: ["为多层非线性残差网络与注意力架构建立超越理想高斯输入的统一端到端特征学习与泛化理论"]
      }
    },
    meta: {
      "随机矩阵与统计": ["Random Matrices in Statistics", "62H10 / 60B20", "运用 Marchenko–Pastur 律、尖峰协方差相变（BBP 阈值）与 Stieltjes 变换分析高维样本协方差与 PCA。"],
      "参数统计": ["Parametric Statistics", "62F", "在有限维分布族假设下研究点估计、极大似然、充分统计量与置信区间最优性。"],
      "渐近统计": ["Asymptotic Statistics", "62E20", "分析样本量趋于无穷时估计量与检验统计量的一阶/高阶极限分布与局部渐近效率。"],
      "统计决策理论": ["Statistical Decision Theory", "62C", "以损失函数、风险函数、容许性（Stein 收缩现象）与极小极大准则统摄全部推断问题。"],
      "统计检验理论": ["Hypothesis Testing Theory", "62F03", "研究一致最优势检验、广义似然比检验、排列检验与非参数检验功效分析。"],
      "贝叶斯推断": ["Bayesian Inference", "62F15", "结合先验分布与数据似然计算后验分布，统一参数估计、可信区间与模型选择。"],
      "贝叶斯模型": ["Bayesian Modeling", "62F15", "面向复杂分层与潜变量数据结构构建生成式概率图模型并进行后验预测检验。"],
      "层次贝叶斯": ["Hierarchical Bayesian Models", "62C12", "通过多层超先验在多组观测之间实现信息借用与经验贝叶斯收缩估计。"],
      "贝叶斯计算": ["Bayesian Computation", "62-08", "研究 MCMC、Hamiltonian Monte Carlo、顺序蒙特卡洛、拉普拉斯近似与变分推断算法。"],
      "贝叶斯非参数方法": ["Bayesian Nonparametrics", "62G", "在无穷维函数或分布空间上赋予 Dirichlet/高斯过程先验并建立后验一致性保证。"],
      "核方法": ["Kernel Methods", "62G08", "利用正定核与表示定理把非线性学习问题嵌入再生核希尔伯特空间中的线性凸优化。"],
      "非参数回归": ["Nonparametric Regression", "62G08", "在不限定回归函数具体解析式的前提下通过核平滑、样条与树集成估计条件期望。"],
      "函数型数据分析": ["Functional Data Analysis", "62R10", "把每次观测视为连续曲线或曲面样本，研究函数主成分分析与函数回归理论。"],
      "非参数估计": ["Nonparametric Estimation", "62G05", "研究未知概率密度、分布函数、危险率与泛函的自适应极小极大最优估计。"],
      "稀疏统计": ["Sparse Statistics", "62J07", "利用信号仅在少量坐标非零的结构先验，以远少于维度的样本量实现精确恢复与变量选择。"],
      "高维回归": ["High-Dimensional Regression", "62J05", "研究维度超过样本量时的 Lasso、弹性网、SCAD 惩罚回归及高维置信区间构造。"],
      "协方差估计": ["Covariance Estimation", "62H12", "针对高维样本协方差奇异失真问题发展线性/非线性收缩、阈值化与因子模型估计。"],
      "高维渐近理论": ["High-Dimensional Asymptotics", "62E20", "在维数 p 与样本量 n 同步趋于无穷（p/n → γ）的比例渐近机制下精确刻画风险相变。"],
      "稳健估计": ["Robust Estimation", "62F35", "设计对离群点、模型错配与重尾分布具有高崩溃点与有界影响函数的估计量。"],
      "异常值分析": ["Outlier Analysis", "62G35", "在单变量与高维数据中自动检测、隔离并消除异常观测对推断结果的污染。"],
      "鲁棒检验": ["Robust Hypothesis Testing", "62F35", "研究在局部邻域分布扰动（Huber 容度）下仍保持一类错误受控的极小极大最优检验。"],
      "分布偏移下的统计推断": ["Inference under Distribution Shift", "62G", "应对训练与测试分布不一致（协变量偏移、标签偏移）时的加权校正与不确定性量化。"],
      "时间序列": ["Time Series Analysis", "62M10", "研究时域自回归模型、频域谱估计、状态空间滤波与非平稳协整分析。"],
      "随机场": ["Random Fields", "60G60", "多维空间或流形上指标化的随机变量族，支撑空间统计、脑成像与地球物理建模。"],
      "空间统计": ["Spatial Statistics", "62M30", "研究地质统计学 Kriging、格点马尔可夫随机场与空间点模式聚集性统计推断。"],
      "时空数据": ["Spatiotemporal Data Analysis", "62M", "融合时间演化动力学与空间相关结构的气象、环境与流行病预测及不确定性评估。"],
      "动态网络统计": ["Dynamic Network Statistics", "62R", "研究随时间演化的随机块模型（SBM）、潜空间网络及其社群变点检测。"],
      "潜在结果框架": ["Potential Outcomes Framework", "62D20", "以每个个体在不同处理下的反事实结果定义因果效应并建立随机化与匹配推断。"],
      "因果图模型": ["Causal Graphical Models", "62D20", "用有向无环图编码变量间的直接因果机理并通过后门/前门准则判定可识别性。"],
      "结构因果模型": ["Structural Causal Models (SCM)", "62D20", "通过结构方程系统统一观测分布、干预操作（do）与个体级反事实推理三个层级。"],
      "实验设计": ["Experimental Design", "62K", "围绕随机化、区组化、因子设计与多臂老虎机自适应试验高效获取因果证据。"],
      "观察性研究因果推断": ["Observational Causal Inference", "62D20", "在无法随机试验时利用倾向得分、双重差分（DID）、断点回归与工具变量控制混杂。"],
      "生存模型": ["Survival Models", "62N02", "面向事件发生时间与删失观测的加速失效时间、比例风险与非参数风险率模型。"],
      "竞争风险": ["Competing Risks", "62N01", "当多种互斥终结事件同时存在时正确估计各原因的累积发生率函数（CIF）。"],
      "纵向数据": ["Longitudinal Data Analysis", "62J12", "对同一受试群体的重复追踪观测建立混合效应模型、广义估计方程（GEE）与轨迹分析。"],
      "医学试验统计": ["Biostatistics and Clinical Trials", "62P10", "涵盖样本量计算、中期分析、适应性临床设计与生物等效性监管统计方法。"],
      "统计学习理论": ["Statistical Learning Theory", "68Q32", "通过一致收敛、稳定性与信息论边界刻画机器学习算法的样本复杂度与泛化误差。"],
      "泛化理论": ["Generalization Theory", "62R / 68Q32", "解释模型在未见测试数据上的预测误差如何受架构、优化隐式偏置与数据几何支配。"],
      "正则化": ["Regularization", "62J07", "通过显式范数惩罚或早停/随机梯度隐式偏置控制假设空间复杂度以防止过拟合。"],
      "集成学习的统计理论": ["Statistical Theory of Ensemble Learning", "62G", "分析 Bagging、随机森林与 Boosting 的方差缩减、间隔最大化与一致收敛机制。"],
      "深度学习理论": ["Theory of Deep Learning", "68T07", "从表达能力、非凸优化地形、隐式偏置与特征学习四大支柱构建深度神经网络数学基础。"],
      "分布无关推断": ["Distribution-Free Inference", "62G15", "不依赖参数或光滑性假设而在有限样本下提供严格统计覆盖或错误率保证的推断方法。"],
      "序贯分析": ["Sequential Analysis", "62L", "样本量依观测结果动态停时的序贯概率比检验、随时有效置信序列与变点快速检测。"],
      "多重检验": ["Multiple Hypothesis Testing", "62J15", "面对成千上万并行假设时控制族错误率（FWER）或假发现率（FDR）并提升检出功效。"],
      "隐私保护统计": ["Privacy-Preserving Statistics", "62F35", "在保护数据个体隐私的差分隐私或联邦学习约束下设计最优统计估计与检验。"],
      "缺失数据理论": ["Missing Data Theory", "62D10", "按完全随机、随机与非随机缺失分类研究似然推断、逆概率加权与多重填补理论。"],
      "统计计算": ["Statistical Computing", "62-08", "研发 EM 算法、蒙特卡洛抽样、自助法（Bootstrap）与可扩展高维优化计算引擎。"],
      "高维协方差的收缩估计": ["Shrinkage Estimation of Covariance", "62H12", "Ledoit–Wolf 线性及非线性谱收缩方法，以最优偏差-方差折衷改善高维样本协方差条件数。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R13.seminars = [
  ["参数统计","数理统计","似然","可辨识性","不同参数给出相同分布时还能估计什么？"],
  ["渐近统计","数理统计","渐近正态性","有效信息","样本量翻倍如何改变标准误的主阶？"],
  ["统计决策理论","数理统计","风险函数","损失","损失从平方换成绝对值会改变哪个最优中心？"],
  ["统计检验理论","数理统计","拒绝域","功效函数","缩小一类错误概率时功效可能怎样变化？"],
  ["贝叶斯推断","贝叶斯统计","先验","后验","在二项模型中如何解释先验等效样本量？"],
  ["贝叶斯模型","贝叶斯统计","生成模型","后验预测","预测区间如何反映参数不确定性？"],
  ["层次贝叶斯","贝叶斯统计","部分汇聚","超参数","小样本组为何通常向总体均值收缩更多？"],
  ["贝叶斯计算","贝叶斯统计","马尔可夫链","有效样本量","强自相关为什么降低估计精度？"],
  ["贝叶斯非参数方法","贝叶斯统计","随机测度","聚类","浓度参数怎样影响新组出现的概率？"],
  ["核方法","非参数统计","核密度","带宽","带宽趋零太快如何放大方差？"],
  ["非参数回归","非参数统计","局部线性拟合","边界偏差","为何区间端点需要不同的权重？"],
  ["函数型数据分析","非参数统计","协方差算子","主成分函数","采样网格不同如何比较整条曲线？"],
  ["非参数估计","非参数统计","平滑度","极小极大风险","函数类变宽为什么会降低可估精度？"],
  ["稀疏统计","高维统计","稀疏支集","变量选择","预测准确能否保证正确选出全部变量？"],
  ["高维回归","高维统计","设计矩阵","正则项","变量数超过样本数为何仍可能有唯一拟合值？"],
  ["协方差估计","高维统计","样本协方差","收缩","小样本时怎样保证估计矩阵可逆？"],
  ["随机矩阵与统计","高维统计","尖峰模型","谱边缘","总体特征值何时能从噪声谱中分离？"],
  ["高维渐近理论","高维统计","维数比","相变","维数随样本同步增长时固定维近似为何失效？"],
  ["稳健估计","鲁棒统计","影响函数","崩溃点","极端观测对均值和中位数影响有何区别？"],
  ["异常值分析","鲁棒统计","杠杆值","残差","高杠杆点为什么也可能只有很小残差？"],
  ["鲁棒检验","鲁棒统计","秩统计量","置换分布","秩检验对哪些单调变换保持不变？"],
  ["分布偏移下的统计推断","鲁棒统计","重要性加权","支持集","训练分布缺少目标区域时为何难以重加权？"],
  ["时间序列","时间序列与空间统计","自相关","谱密度","周期结构在时域和频域各留下什么特征？"],
  ["随机场","时间序列与空间统计","协方差核","平稳性","任给对称函数为什么未必是合法协方差？"],
  ["空间统计","时间序列与空间统计","变差函数","空间插值","方向相关性怎样改变近邻的权重？"],
  ["时空数据","时间序列与空间统计","时间滞后","空间距离","可分离协方差对传播现象有何限制？"],
  ["动态网络统计","时间序列与空间统计","边的持续性","动态社团","如何区分延续关系和共同趋势？"],
  ["潜在结果框架","因果推断","反事实","平均效应","为何同一个体不能同时提供两种潜在结果？"],
  ["因果图模型","因果推断","有向无环图","后门路径","控制碰撞点如何引入原本不存在的关联？"],
  ["结构因果模型","因果推断","结构方程","干预","把变量设为固定值为何不同于条件化？"],
  ["实验设计","因果推断","随机化","区组","按协变量分组怎样改变估计方差？"],
  ["观察性研究因果推断","因果推断","倾向评分","重叠条件","缺乏共同支持时哪些因果量不能直接比较？"],
  ["生存模型","生存分析与医学统计","删失","风险集","右删失个体在何时离开风险集？"],
  ["竞争风险","生存分析与医学统计","原因别风险","累积发生率","另一类事件增多为何影响目标事件的发生概率？"],
  ["纵向数据","生存分析与医学统计","随机效应","组内相关","重复测量为何不能直接视作独立样本？"],
  ["医学试验统计","生存分析与医学统计","分配方案","估计目标","分析按分配组和按完成组时估计对象有何不同？"],
  ["统计学习理论","现代统计学习","经验风险","假设类","零训练误差为何不能保证低总体风险？"],
  ["泛化理论","现代统计学习","复杂度","一致偏差","假设类扩大如何影响一致收敛界？"],
  ["正则化","现代统计学习","惩罚参数","偏差方差","岭回归怎样压缩小奇异值方向的波动？"],
  ["集成学习的统计理论","现代统计学习","基学习器","误差相关","成员高度相关时平均为何难以降低方差？"],
  ["分布无关推断","现代统计学习","可交换性","保形预测","边际覆盖与逐点条件覆盖有什么区别？"],
  ["序贯分析","其他统计方向","停止规则","似然比","重复查看固定样本检验为何影响总体错误率？"],
  ["多重检验","其他统计方向","错误发现率","家族错误率","两种控制目标如何对应不同风险？"],
  ["隐私保护统计","其他统计方向","差分隐私","敏感度","为何限制单个样本贡献能降低所需噪声？"],
  ["缺失数据理论","其他统计方向","缺失机制","观测似然","完全个案分析在哪些机制下会改变目标总体？"],
  ["统计计算","其他统计方向","蒙特卡洛误差","数值精度","怎样把模拟误差和抽样误差分开报告？"],
  ["高维协方差的收缩估计","高维统计","目标矩阵","收缩强度","向单位阵收缩时最小特征值如何变化？"]
];

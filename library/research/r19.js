(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R19 = {
    galaxy: "R19",
    entries: {
      "跨学科应用数学": {
        en: "Interdisciplinary Applied Mathematics",
        msc: "92-XX / 91-XX / 68T",
        summary: "面向人工智能、生命医学、地球气候、先进材料、金融经济与复杂社会网络，将几何、概率、偏微分方程与优化转化为可解释的数学理论与高可靠算法，当代焦点集中于生成式 AI（扩散/流匹配）、几何深度学习、大语言模型数学机制与科学发现 AI。",
        coreObjects: ["几何深度学习与扩散/流匹配生成模型", "Transformer 机制与缩放律理论", "数学生物、医学与气候地球系统模型", "压缩感知、金融随机微积分与复杂网络"],
        undergradBridge: "整合微积分/动力系统、线性代数 SVD、概率论与最优化，从具体跨学科建模问题提炼普适数学原理。",
        keyPapers: [
          { title: "Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges", authors: "M. M. Bronstein, J. Bruna, T. Cohen, P. Veličković", year: 2021, note: "以群论与几何对称性（Erlangen 纲领）统一现代深度学习架构的奠基长文" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG (Machine Learning)", url: "https://arxiv.org/list/cs.LG/recent" },
          { label: "arXiv q-bio (Quantitative Biology)", url: "https://arxiv.org/list/q-bio/recent" },
          { label: "arXiv q-fin (Quantitative Finance)", url: "https://arxiv.org/list/q-fin/recent" }
        ],
        openProblems: ["大语言模型涌现推理能力与上下文学习（In-Context Learning）的统一数学机理", "多尺度生物系统（从蛋白质折叠动力学到细胞调控网络）与气候临界点（Tipping Points）的定量可预测理论"]
      },
      "跨领域研究主题": {
        en: "Interdisciplinary Research",
        msc: "00A06",
        summary: "汇集 25 个横跨多个核心数学星系的超级枢纽主题（如最优传输、随机矩阵、几何分析、算术几何、量子信息与机器学习数学），展示同一数学思想在不同领域的统一威力。",
        coreObjects: ["最优传输与随机矩阵跨界枢纽", "几何分析、谱理论与非交换几何", "算术几何与几何表示论", "机器学习、不确定性量化与计算拓扑"],
        undergradBridge: "沿着任意一条跨学段进化星路进入此处，即可看到基础定理如何在高阶研究中交汇共振。",
        keyPapers: [
          { title: "The Princeton Companion to Mathematics", authors: "Timothy Gowers (ed.)", year: 2008, note: "鸟瞰整个现代数学版图与跨领域联系的巅峰工具书" }
        ],
        externalLinks: [
          { label: "arXiv Mathematics", url: "https://arxiv.org/archive/math" },
          { label: "MSC2020 数学主题分类", url: "https://msc2020.org/" }
        ],
        openProblems: ["在纯数学高阶结构（范畴、几何、谱）与现代大规模计算/AI 系统之间建立更深层的双向反馈通道"]
      },
      "数学生物学": {
        en: "Mathematical Biology",
        msc: "92-XX",
        summary: "用非线性动力系统、反应扩散斑图（Turing 机制）、随机化学反应网络、演化博弈与单细胞流形/最优传输建模解码从分子调控、神经脉冲到生态演化的生命数学法则。",
        coreObjects: ["Turing 反应扩散形态发生与种群动力学", "传染病房室与网络传播阈值（R₀）", "单细胞轨迹推断中的最优传输与随机动力学", "计算神经科学脉冲网络与群体编码"],
        undergradBridge: "由常微分方程相平面分析、极限环、Markov 过程与统计推断起步。",
        keyPapers: [
          { title: "Mathematical Biology I & II (3rd ed.)", authors: "James D. Murray", year: 2002, note: "数学生物学、斑图形成与生态模型百科级经典" }
        ],
        externalLinks: [
          { label: "arXiv q-bio", url: "https://arxiv.org/list/q-bio/recent" }
        ],
        openProblems: ["从高维噪声单细胞多组学观测中唯一反演发育分化的非线性基因调控网络动力学"]
      },
      "数学医学": {
        en: "Mathematical Medicine",
        msc: "92C50",
        summary: "围绕医学影像重建（CT/MRI/超声）、肿瘤生长自由边界 PDE、个性化药物动力学与精准临床试验统计，直接服务现代定量诊疗与数字孪生器官。",
        coreObjects: ["压缩感知 MRI 与断层成像数学重建", "肿瘤血管生成与浸润生长自由边界 PDE", "心血管血流力学与心脏电生理多尺度模拟", "精准医学纵向生物标志物与生存分析"],
        undergradBridge: "结合偏微分方程、逆问题正则化与生物统计学进入。",
        keyPapers: [
          { title: "Mathematical Modeling of Tumor Growth", authors: "Vittorio Cristini, John Lowengrub", year: 2010, note: "肿瘤多尺度连续与混合数学建模代表作" }
        ],
        externalLinks: [
          { label: "arXiv q-bio.TO", url: "https://arxiv.org/list/q-bio.TO/recent" }
        ],
        openProblems: ["面向个体患者耐药演化与免疫微环境交互的闭环自适应精准给药最优控制模型"]
      },
      "数学地球科学": {
        en: "Mathematical Geoscience",
        msc: "86-XX",
        summary: "研究大气与海洋地球物理流体方程（原始方程、准地转流）、全球气候多稳态临界突变、地震波反演成像以及结合集合数据同化与 AI 气象大模型的可预报性边界。",
        coreObjects: ["大气-海洋原始方程（Cao–Titi 整体适定性）", "气候临界点（Tipping Points）与非自治分岔", "全球数据同化（4D-Var / EnKF）与可预报性极限", "地震全波形反演与地质空间统计"],
        undergradBridge: "由旋转参考系下的流体力学、偏微分方程与集合卡尔曼滤波切入。",
        keyPapers: [
          { title: "Atmospheric and Oceanic Fluid Dynamics (2nd ed.)", authors: "Geoffrey K. Vallis", year: 2017, note: "地球物理流体动力学权威经典教材" }
        ],
        externalLinks: [
          { label: "arXiv physics.ao-ph", url: "https://arxiv.org/list/physics.ao-ph/recent" }
        ],
        openProblems: ["长期气候模拟中次网格云微物理与湍流参数化的严格多尺度随机闭包理论与极端天气概率预测"]
      },
      "数学材料科学": {
        en: "Mathematics of Materials",
        msc: "74-XX / 82D",
        summary: "运用变分 Γ-收敛、相场方程（Allen–Cahn / Cahn–Hilliard）、晶体位错与拓扑绝缘体谱理论，连接原子量子尺度与宏观力学/光电功能材料设计。",
        coreObjects: ["Allen–Cahn 与 Cahn–Hilliard 相场微观演化", "多尺度均匀化与马氏体相变拟凸变分理论", "二维莫尔超晶格（魔角石墨烯）平带数学谱理论", "晶体缺陷、位错动力学与断裂变分模型"],
        undergradBridge: "由变分法、固体弹性方程与周期晶格布洛赫（Bloch）谱分解进入。",
        keyPapers: [
          { title: "Microstructure of Martensite", authors: "Kaushik Bhattacharya", year: 2003, note: "变分法与拟凸性解释形状记忆合金微观结构的典范之作" }
        ],
        externalLinks: [
          { label: "arXiv cond-mat.mtrl-sci", url: "https://arxiv.org/list/cond-mat.mtrl-sci/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["强关联莫尔量子材料平带超导机制的严格数学分析与多相非均匀材料脆性断裂动态裂纹分叉理论"]
      },
      "数学金融": {
        en: "Mathematical Finance",
        msc: "91G",
        summary: "以无套利等价鞅测度（资产定价基本定理）、随机/粗糙波动率（Rough Volatility）、高频做市平均场博弈、倒向 SDE 风险度量与模型无关鲁棒最优传输定价为核心。",
        coreObjects: ["无套利与等价鞅测度（Delbaen–Schachermayer 定理）", "Black–Scholes、随机与粗糙波动率模型", "一致性风险度量与倒向随机微分方程（BSDE）", "鞅最优传输（MOT）模型无关定价与高频做市"],
        undergradBridge: "以马尔可夫二叉树定价、布朗运动 Itô 公式与风险中性期望直接切入。",
        keyPapers: [
          { title: "Stochastic Calculus for Finance II: Continuous-Time Models", authors: "Steven E. Shreve", year: 2004, note: "金融随机微积分最经典研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv q-fin.MF (Mathematical Finance)", url: "https://arxiv.org/list/q-fin.MF/recent" }
        ],
        openProblems: ["含交易摩擦、市场冲击、粗糙波动率与多主体内生流动性踩踏的系统性金融风险数学建模"]
      },
      "数学经济学": {
        en: "Mathematical Economics",
        msc: "91B",
        summary: "借助不动点定理（Arrow–Debreu 一般均衡）、凸分析、机制设计与算法博弈论（Myerson 最优拍卖、稳定匹配、合约理论）以及异质主体宏观平均场模型刻画市场配置与激励相容机制。",
        coreObjects: ["Arrow–Debreu 一般均衡与 Kakutani 不动点", "Myerson 最优拍卖与 VCG 激励相容机制设计", "双边稳定匹配市场（Gale–Shapley / Roth）", "异质主体宏观经济（HACT）平均场 PDE 模型"],
        undergradBridge: "从混合策略博弈、线性规划对偶与不动点定理进入机制设计与一般均衡理论。",
        keyPapers: [
          { title: "Microeconomic Theory", authors: "Andreu Mas-Colell, Michael D. Whinston, Jerry R. Green", year: 1995, note: "数理微观经济学与机制设计权威教材" }
        ],
        externalLinks: [
          { label: "arXiv econ.TH (Theoretical Economics)", url: "https://arxiv.org/list/econ.TH/recent" },
          { label: "arXiv cs.GT", url: "https://arxiv.org/list/cs.GT/recent" }
        ],
        openProblems: ["多物品组合拍卖（Multi-Item Optimal Mechanism Design）在一般相关估值下的简洁最优机制刻画"]
      },
      "数据科学与机器学习": {
        en: "Data Science and Machine Learning",
        msc: "68T07 / 62R",
        summary: "围绕高维数据几何流形结构、非凸优化隐式偏置、几何等变网络、扩散与流匹配生成建模以及大语言模型 Transformer 缩放律构建当代人工智能的严格数学根基。",
        coreObjects: ["深度网络表达力、优化隐式偏置与特征学习", "几何深度学习、图神经网络与等变对称性", "扩散模型（Score SDE）与流匹配（Flow Matching）", "Transformer 注意力动力学与神经缩放律"],
        undergradBridge: "融合线性代数 SVD、自动微分、凸/随机梯度优化、概率论与群论对称性四条主线。",
        keyPapers: [
          { title: "Score-Based Generative Modeling through Stochastic Differential Equations", authors: "Y. Song, J. Sohl-Dickstein, D. P. Kingma, A. Kumar, S. Ermon, B. Poole", year: 2021, note: "ICLR 杰出论文，以时间反演 SDE 统一扩散与分数生成模型" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" },
          { label: "arXiv stat.ML", url: "https://arxiv.org/list/stat.ML/recent" }
        ],
        openProblems: ["统一解释 Transformer 架构的缩放律幂指数、顿悟现象（Grokking）与组合泛化推理能力"]
      },
      "图像与信号数学": {
        en: "Mathematics of Images and Signals",
        msc: "94A12 / 68U10",
        summary: "研究信号的采样重构、稀疏表示、压缩感知（Candès–Romberg–Tao / Donoho）、变分/偏微分图像去噪分割以及物理与生成先验融合的计算成像。",
        coreObjects: ["Shannon–Nyquist 采样与压缩感知（RIP 条件）", "稀疏字典、小波框架与全变差（ROF）变分去噪", "相位恢复与盲反卷积非凸优化", "计算成像与扩散先验高分辨重建"],
        undergradBridge: "从快速傅里叶变换（FFT）、奇异值分解与 L1 基追踪凸优化直接切入。",
        keyPapers: [
          { title: "A Mathematical Introduction to Compressive Sensing", authors: "Simon Foucart, Holger Rauhut", year: 2013, note: "压缩感知与稀疏恢复最完整权威数学专著" }
        ],
        externalLinks: [
          { label: "arXiv eess.SP (Signal Processing)", url: "https://arxiv.org/list/eess.SP/recent" },
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["确定性结构化测量矩阵（免除随机高斯假设）达到最优压缩感知采样界的显式构造"]
      },
      "网络科学": {
        en: "Network Science",
        msc: "05C82 / 91D30",
        summary: "用图论、超图、随机块模型、谱聚类与非线性同步/传播动力学研究社交、交通、脑连接与信息网络中的涌现规律与控制干预。",
        coreObjects: ["复杂网络拓扑统计与高阶超图/单纯复形交互", "社群检测（随机块模型信息论阈值）与谱聚类", "网络传播（SIR/SIS 阈值）与舆论极化动力学", "振子网络 Kuramoto 同步与级联失效韧性"],
        undergradBridge: "由图论连通性、矩阵特征值谱隙与常微分方程稳定性直接切入。",
        keyPapers: [
          { title: "Networks (2nd ed.)", authors: "Mark Newman", year: 2018, note: "复杂网络数学建模与算法最全面教材" }
        ],
        externalLinks: [
          { label: "arXiv physics.soc-ph", url: "https://arxiv.org/list/physics.soc-ph/recent" },
          { label: "arXiv cs.SI", url: "https://arxiv.org/list/cs.SI/recent" }
        ],
        openProblems: ["高阶多体交互（超图/单纯复形）非平衡动态网络中的相变普适类与早期预警信号"]
      },
      "数学语言学": {
        en: "Mathematical Linguistics",
        msc: "68Q45 / 91F20",
        summary: "从 Chomsky 形式文法层级、蒙太古范畴语义与分布词向量几何，跃升至大语言模型（LLM）形式语言识别能力（RASP/电路复杂性）、词嵌入语义线性表示与概率自回归生成理论。",
        coreObjects: ["Chomsky 形式语言层级与自动机理论", "Lambek 范畴文法与组合语义学", "Transformer 作为形式语言识别器的电路复杂性（TC⁰ 界）", "信息论语言统计规律（Zipf 定律与熵率）"],
        undergradBridge: "由形式逻辑、有限自动机、图论语法树与信息熵起步。",
        keyPapers: [
          { title: "Formal Algorithms for Transformers", authors: "Mary Phuong, Marcus Hutter", year: 2022, note: "以精确数学符号体系完整刻画 Transformer 训练与推理机制" }
        ],
        externalLinks: [
          { label: "arXiv cs.CL", url: "https://arxiv.org/list/cs.CL/recent" },
          { label: "arXiv cs.FL (Formal Languages)", url: "https://arxiv.org/list/cs.FL/recent" }
        ],
        openProblems: ["思维链（Chain-of-Thought）推理如何从数学上把定深 Transformer 的表达能力从 TC⁰ 扩展至图灵完备/P 类计算"]
      },
      "几何深度学习与等变网络": {
        en: "Geometric Deep Learning and Equivariant Networks",
        msc: "68T07 / 20C",
        summary: "受 Felix Klein 爱尔兰根纲领启发，把卷积、图神经网络（GNN）、球面 CNN、分子三维 E(3)/SE(3) 等变网络与规范等变流形卷积统一为“群作用对称性与局部几何不变/等变映射”，是 AlphaFold 与 AI for Science 的数学核心。",
        coreObjects: ["群等变卷积与不可约表示（球谐函数/Clebsch–Gordan 张量积）", "图神经网络消息传递与 Weisfeiler–Leman（WL）同构表达力界", "E(3)/SE(3) 分子与蛋白质三维几何等变架构", "流形上的规范等变卷积与微分几何归纳偏置"],
        undergradBridge: "以《抽象代数》群作用/表示论、《高等代数》正交群 SO(3) 与《图论》邻接矩阵直接切入。",
        keyPapers: [
          { title: "Geometric Deep Learning: Grids, Groups, Graphs, Geodesics, and Gauges", authors: "M. M. Bronstein, J. Bruna, T. Cohen, P. Veličković", year: 2021, note: "几何深度学习统一蓝图" },
          { title: "How Powerful are Graph Neural Networks?", authors: "Keyulu Xu, Weihua Hu, Jure Leskovec, Stefanie Jegelka", year: 2019, note: "ICLR，建立消息传递 GNN 与 1-WL 图同构测试等价性的奠基论文" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" }
        ],
        openProblems: ["兼顾高阶几何/拓扑表达力（超越 1-WL）、低计算复杂度与强泛化性的通用图与流形等变架构理论"]
      },
      "扩散模型与流匹配": {
        en: "Diffusion Models and Flow Matching",
        msc: "60H10 / 68T07",
        summary: "当代生成式人工智能的数学引擎：扩散模型通过正向加噪 SDE 与 Anderson 时间反演分数匹配（Score Matching）从高斯白噪声采样复杂高维数据分布；流匹配（Flow Matching / Rectified Flow）则结合最优传输构造直线化概率流 ODE，大幅加速采样并统一了随机控制与生成建模。",
        coreObjects: ["去噪分数匹配（Denoising Score Matching）与时间反演 SDE", "概率流常微分方程（Probability Flow ODE）", "条件流匹配（Lipman 等）与矫正流（Rectified Flow，Liu 等）", "薛定谔桥（Schrödinger Bridge）与非渐近收敛多项式误差界（Chen 等）"],
        undergradBridge: "结合高斯分布卷积、Fokker–Planck 方程、Itô 随机微分方程与最优传输位移插值即可完整推导其核心方程。",
        keyPapers: [
          { title: "Flow Matching for Generative Modeling", authors: "Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, Matt Le", year: 2023, note: "ICLR，以连续归一化流与最优传输条件向量场开启流匹配新范式" },
          { title: "Sampling is as Easy as Learning the Score: Theory for Diffusion Models with Minimal Data Assumptions", authors: "Sitan Chen, Sinho Chewi, Jerry Li, Yuanzhi Li, Adil Salim, Anru R. Zhang", year: 2023, note: "ICLR，在极弱分布假设下证明扩散模型多项式收敛理论保证" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" },
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["离散状态空间（文本/DNA/图）扩散与流匹配的统一最优传输理论，以及高维流形数据上的精确记忆-泛化相变分析"]
      },
      "Transformer 与缩放律数学": {
        en: "Mathematics of Transformers and Scaling Laws",
        msc: "68T07 / 62R",
        summary: "从交互粒子动力学（自注意力即球面上的平均场交互梯度流）、逼近理论、电路复杂性与高维随机矩阵幂律谱出发，定量解析 Transformer 上下文学习（ICL）、聚类塌缩与 Chinchilla 神经缩放律的数学机理。",
        coreObjects: ["自注意力作为交互粒子系统与均值场连续极限（Geshkovski–Letrouit–Polyanskiy–Rigollet）", "上下文学习（ICL）实现隐式梯度下降与贝叶斯推断的理论机制", "神经缩放律（Kaplan / Hoffmann）与数据流形本征维数幂律理论", "位置编码、长上下文外推与低秩微调（LoRA）谱分析"],
        undergradBridge: "由矩阵内积 Softmax 权重、奇异值幂律衰减与交互粒子常微分方程出发即可读懂最新数学论文。",
        keyPapers: [
          { title: "A Mathematical Perspective on Transformers", authors: "Borjan Geshkovski, Cyril Letrouit, Yury Polyanskiy, Philippe Rigollet", year: 2023, note: "以球面交互粒子系统与亚稳态聚类深刻解析自注意力深层动力学的代表性数学综述" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" },
          { label: "arXiv stat.ML", url: "https://arxiv.org/list/stat.ML/recent" }
        ],
        openProblems: ["从数据内在层级语法与统计结构第一性原理推导出测试损失关于参数量与数据量的精确缩放律指数"]
      },
      "压缩感知": {
        en: "Compressed Sensing",
        msc: "94A12 / 65F",
        summary: "突破传统 Nyquist 采样率限制：当高维信号在某基底下稀疏时，仅需远少于信号维数的线性随机测量，借由限制等距性质（RIP）与 L1 范数凸松弛（基追踪）即可以极高概率精确重构原始信号。",
        coreObjects: ["稀疏信号模型与 ℓ₀ → ℓ₁ 凸松弛（基追踪 Basis Pursuit）", "限制等距性质（RIP）与零空间性质（NSP）", "相变阈值（Donoho–Tanner 多面体几何）", "低秩矩阵补全与生成模型先验压缩感知"],
        undergradBridge: "衔接《最优化》基追踪对偶增广法、欠定线性方程组最小 ℓ₁ 范数解与高维高斯随机矩阵集中不等式。",
        keyPapers: [
          { title: "Robust Uncertainty Principles: Exact Signal Reconstruction from Highly Incomplete Frequency Information", authors: "Emmanuel J. Candès, Justin Romberg, Terence Tao", year: 2006, note: "IEEE TIT，奠定压缩感知理论并获多项国际大奖的里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" },
          { label: "arXiv cs.IT", url: "https://arxiv.org/list/cs.IT/recent" }
        ],
        openProblems: ["以确定性结构化矩阵超越平方根瓶颈构造最优压缩感知 RIP 矩阵（涉及加性组合与数论深层难题）"]
      },
      "数学与机器学习": {
        en: "Mathematics of Machine Learning",
        msc: "68T07 / 62R",
        summary: "把统计学习泛化理论、非凸随机优化、数值线性代数草图、最优传输与几何对称性熔铸为统一的现代机器学习数学科学。",
        coreObjects: ["表达力、优化隐式偏置与泛化三重支柱", "高维比例渐近相变与随机矩阵视角", "几何等变性、最优传输与生成建模", "AI 辅助纯数学猜想发现与形式化证明"],
        undergradBridge: "由线性代数、概率统计、多元微积分与凸优化四门本科基础课直接汇聚于此。",
        keyPapers: [
          { title: "The Principles of Deep Learning Theory", authors: "Daniel A. Roberts, Sho Yaida, Boris Hanin", year: 2022, note: "用有效理论与微扰展开系统分析有限宽深度网络" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" },
          { label: "arXiv stat.ML", url: "https://arxiv.org/list/stat.ML/recent" }
        ],
        openProblems: ["建立适用于真实结构化多模态数据而非各向同性高斯假设的深度表示学习定量理论"]
      },
      "数学与复杂网络": {
        en: "Complex Networks",
        msc: "05C82",
        summary: "综合随机图、图子极限（Graphons）、超图与耦合非线性动力系统分析真实世界信息、生态与社会网络的拓扑涌现、社群结构与级联传播。",
        coreObjects: ["度分布幂律、小世界与高阶超图", "图子（Graphon）连续极限与谱社群检测", "网络流行病与信息级联临界阈值", "网络可控性与同步稳定性"],
        undergradBridge: "由图论、矩阵特征值与马尔可夫链随机游走起步。",
        keyPapers: [
          { title: "Large Networks and Graph Limits", authors: "László Lovász", year: 2012, note: "AMS，阿贝尔奖得主关于稠密图极限（Graphons）的权威巨著" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" },
          { label: "arXiv physics.soc-ph", url: "https://arxiv.org/list/physics.soc-ph/recent" }
        ],
        openProblems: ["稀疏真实网络超越稠密 Graphon 框架的统一连续极限空间与动力学收敛理论"]
      },
      "数学与计算生物学": {
        en: "Mathematical and Computational Biology",
        msc: "92-XX",
        summary: "以微分方程、随机过程、图论、拓扑数据分析与几何深度学习解析基因组进化、蛋白质结构折叠、代谢调控网络与脑神经动力学。",
        coreObjects: ["进化树系统发育与群体遗传溯祖过程（Coalescent）", "蛋白质三维结构几何等变预测与分子动力学", "单细胞最优传输与分化势能景观", "神经环路吸引子与计算脑科学"],
        undergradBridge: "由常微分方程种群模型、马尔可夫链与贝叶斯统计切入。",
        keyPapers: [
          { title: "Mathematical Physiology (2nd ed.)", authors: "James Keener, James Sneyd", year: 2009, note: "细胞与系统生理数学建模权威双卷教材" }
        ],
        externalLinks: [
          { label: "arXiv q-bio", url: "https://arxiv.org/list/q-bio/recent" }
        ],
        openProblems: ["从分子相互作用第一性原理跨尺度定量预测细胞命运决策与多器官生理耦合稳态"]
      },
      "数据驱动的数学建模": {
        en: "Data-driven Mathematical Modelling",
        msc: "65P / 68T",
        summary: "把经典物理守恒方程与现代稀疏回归（SINDy）、符号回归、神经微分方程（Neural ODE）和系统辨识融合，从含噪观测数据中自动发现简约、可解释且可外推的控制方程。",
        coreObjects: ["稀疏非线性动力学辨识（SINDy，Brunton–Proctor–Kutz）", "神经常微分方程（Neural ODE）与通用微分方程", "物理约束符号回归与守恒量自动发现", "数字孪生实时数据同化与闭环预测"],
        undergradBridge: "由最小二乘回归、L1 稀疏惩罚与常微分方程数值积分即可亲手复现经典方程发现实验。",
        keyPapers: [
          { title: "Data-Driven Science and Engineering (2nd ed.)", authors: "Steven L. Brunton, J. Nathan Kutz", year: 2022, note: "连接 SVD、稀疏辨识、Koopman 与科学机器学习的现代教材" }
        ],
        externalLinks: [
          { label: "arXiv math.DS", url: "https://arxiv.org/list/math.DS/recent" },
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" }
        ],
        openProblems: ["在强观测噪声、部分隐变量缺失与混沌发散轨迹下实现控制方程结构辨识的严格唯一性与抗噪界"]
      }
    },
    meta: {
      "数学生态学": ["Mathematical Ecology", "92D40", "研究捕食-被捕食振荡、种间竞争排斥、空间斑块迁移与生态系统临界崩溃预警。"],
      "种群动力学": ["Population Dynamics", "92D25", "用逻辑斯蒂方程、年龄结构偏微分方程与随机分支过程刻画种群规模演化与灭绝风险。"],
      "系统生物学": ["Systems Biology", "92C42", "通过生化反应网络微分方程、随机化学主方程与代谢通量分析解析细胞调控环路。"],
      "数学流行病学": ["Mathematical Epidemiology", "92D30", "围绕基本再生数 R₀、异质接触网络与最优疫苗/隔离策略建立传染病传播动力学。"],
      "计算神经科学": ["Computational Neuroscience", "92C20", "以 Hodgkin–Huxley 脉冲方程、神经场 PDE 与循环网络吸引子研究大脑信息编码机制。"],
      "生物统计建模": ["Biostatistical Modeling", "92B15", "面向高通量基因测序、队列随访与多组学关联分析发展高维统计推断模型。"],
      "医学成像": ["Medical Imaging Mathematics", "92C55", "构建 X 射线 CT、磁共振 MRI、超声与光学断层扫描的前向物理模型与快速反演重建算法。"],
      "肿瘤生长建模": ["Tumor Growth Modeling", "92C50", "用多相流、自由边界 PDE 与细胞自动机模拟肿瘤增殖、侵袭、血管生成与耐药演化。"],
      "传染病动力学": ["Infectious Disease Dynamics", "92D30", "刻画病原体跨时空传播、毒株变异竞争、群体免疫阈值与非药物干预响应曲线。"],
      "医疗数据统计": ["Medical Data Statistics", "62P10", "面向电子病历、真实世界证据（RWE）与因果药物安全监测发展稳健统计学习方法。"],
      "生理系统建模": ["Physiological Modeling", "92C30", "建立心血管流体-结构耦合、呼吸交换、内分泌反馈与电生理传导的多尺度数学模型。"],
      "气候数学模型": ["Mathematical Climate Modeling", "86A08", "研究能量平衡、海气耦合非线性动力学、随机气候共振与长期极端事件统计归因。"],
      "大气动力学": ["Atmospheric Dynamics", "86A10", "基于旋转球面 Navier–Stokes 与浅水/准地转方程研究罗斯贝波、锋面与大气环流稳定性。"],
      "海洋数学": ["Mathematical Oceanography", "86A05", "分析温盐环流、中尺度涡旋、内波色散与大洋边界流多尺度输运方程。"],
      "地球物理反演": ["Geophysical Inversion", "86A22", "由地表地震波、重力与电磁观测反演地球内部三维弹性介质速度与构造分布。"],
      "地质统计": ["Geostatistics", "86A32", "通过变异函数与 Kriging 空间插值量化矿产储量、地下水渗流与地质场不确定性。"],
      "环境数学": ["Environmental Mathematics", "86A", "面向污染物对流扩散、水文流域径流、碳循环与生态修复设计预测与优化模型。"],
      "材料微观结构": ["Material Microstructure", "74N", "研究多晶晶粒、孪晶界与复合材料相界面几何演化对宏观力学/电学性能的支配。"],
      "相场模型": ["Phase-Field Models", "74N20", "用连续序参量扩散界面 PDE 避免显式追踪复杂界面拓扑合并，广泛用于凝固与裂纹模拟。"],
      "多尺度材料建模": ["Multiscale Materials Modeling", "74Q", "把第一性原理原子势、介观位错离散模型与宏观连续弹塑性有限元无缝耦合。"],
      "弹性与塑性数学": ["Mathematics of Elasticity and Plasticity", "74C", "研究大变形超弹性存在性、屈服面变分不等式、硬化律与塑性剪切带局部化。"],
      "晶体结构数学": ["Mathematical Crystallography", "82D25", "用三维空间群、对称点群、准晶非周期镶嵌与最优球堆积研究原子周期排列规律。"],
      "材料中的偏微分方程": ["PDEs in Materials Science", "35Q74", "分析液晶 Oseen–Frank/Q-张量方程、微磁 Landau–Lifshitz 方程与薄膜屈曲 PDE。"],
      "金融随机过程": ["Financial Stochastic Processes", "91G", "以几何布朗运动、跳跃扩散、Lévy 过程与分数/粗糙波动率刻画资产价格动态轨迹。"],
      "衍生品定价数学": ["Derivatives Pricing Mathematics", "91G20", "借助无套利鞅测度、Feynman–Kac PDE 与蒙特卡洛对偶对期权及奇异衍生品定价对冲。"],
      "风险度量": ["Risk Measures", "91G70", "建立一致性与凸风险度量公理体系（VaR、期望亏空 ES）以评估极端尾部损失与资本充足。"],
      "金融时间序列": ["Financial Time Series", "91B84", "建模金融收益率的波动率聚集（GARCH）、厚尾极值、高频微观结构噪声与协整关系。"],
      "随机波动率模型": ["Stochastic Volatility Models", "91G20", "引入独立或相关随机波动率过程（Heston、SABR、粗糙 Bergomi）精准拟合隐含波动率微笑。"],
      "金融优化": ["Financial Optimization", "91G10", "围绕 Markowitz 均值-方差、分布鲁棒投资组合、交易成本控制与最优执行设计规划算法。"],
      "一般均衡理论": ["General Equilibrium Theory", "91B50", "研究多商品竞争市场中使所有市场同时出清的价格向量存在性、唯一性与福利定理。"],
      "动态经济模型": ["Dynamic Economic Models", "91B62", "用最优控制、随机动态规划与递归竞争均衡分析经济增长、商业周期与货币财政政策。"],
      "机制设计": ["Mechanism Design", "91B03", "作为逆博弈论，设计拍卖、投票与匹配规则使自利参与者说真话并达成社会最优目标。"],
      "数理经济学": ["Mathematical Economics", "91B", "以公理化偏好、凸分析、不动点与随机微积分构建严谨的现代经济理论体系。"],
      "优化与学习": ["Optimization for Machine Learning", "68T07 / 90C", "研究 SGD、动量、Adam、二阶预处理及其隐式偏置在过参数化非凸地形中的收敛规律。"],
      "高维数据分析": ["High-Dimensional Data Analysis", "62H", "面向高维观测发展随机投影降维（JL 引理）、鲁棒 PCA、张量分解与子空间聚类方法。"],
      "流形学习": ["Manifold Learning", "62R40", "假定高维数据集中于低维非线性流形附近，利用拉普拉斯特征映射与扩散映射恢复本征几何。"],
      "图学习": ["Graph Representation Learning", "68T07", "面向非欧图结构数据发展图神经网络、图核、谱图卷积与知识图谱嵌入方法。"],
      "隐私保护计算": ["Privacy-Preserving Computation", "68P27", "整合差分隐私、联邦学习、安全多方计算与全同态加密实现数据“可用不可见”。"],
      "生成模型的数学基础": ["Mathematical Foundations of Generative Models", "68T07", "围绕变分自编码器、GAN 最优传输对偶、归一化流、扩散 SDE 与流匹配建立统一分布学习理论。"],
      "数字信号处理": ["Digital Signal Processing", "94A12", "以离散傅里叶变换、滤波器组、时频分析与自适应滤波处理语音、雷达与通信信号。"],
      "稀疏表示": ["Sparse Representation", "94A12", "在过完备字典中以最少原子线性组合表达复杂信号，驱动去噪、超分辨与特征提取。"],
      "计算成像": ["Computational Imaging", "68U10", "联合光学物理硬件编码与数学反演算法突破传统衍射极限、景深与动态范围瓶颈。"],
      "数学形态学": ["Mathematical Morphology", "68U10", "基于完全格理论与膨胀/腐蚀非线性集合算子提取图像几何骨架、连通分量与纹理结构。"],
      "网络动力学": ["Network Dynamics", "37N", "研究耦合振子同步、级联故障、信息传染与自适应共演化网络中的全局相变行为。"],
      "社会网络数学": ["Mathematical Social Networks", "91D30", "通过观点动力学（DeGroot/Friedkin–Johnsen）、影响力最大化与结构洞分析建模社会交互。"],
      "网络传播模型": ["Network Spreading Models", "92D30", "刻画疾病、谣言或创新在异质度分布与高阶社群网络上的爆发阈值与最优免疫策略。"],
      "计算语言学数学基础": ["Mathematical Foundations of Computational Linguistics", "68T50", "结合概率上下文无关文法、信息论、向量空间语义与神经网络构建自然语言处理理论。"],
      "形式语言": ["Formal Languages", "68Q45", "研究正则、上下文无关、上下文有关与递归可枚举语言族及其等价自动机识别模型。"],
      "语言模型的数学理论": ["Mathematical Theory of Language Models", "68T50", "分析自回归概率建模、困惑度信息论界、上下文学习、注意力电路表达力与幻觉边界。"],
      "语义结构与逻辑": ["Semantic Structure and Logic", "03B65", "运用高阶类型逻辑、动态语义与范畴组合模型精确形式化自然语言指称与推理。"],
      "扩散映射": ["Diffusion Maps", "62R40", "借样本图上马尔可夫随机游走转移算子的特征函数构造对噪声鲁棒的低维流形嵌入坐标。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R19.seminars = [
  ["数学生态学","数学生物学","生态位","共存平衡","竞争模型中什么结构允许多个稳定状态？"],
  ["种群动力学","数学生物学","增长率","环境容量","密度依赖怎样改变增长曲线的拐点？"],
  ["系统生物学","数学生物学","反馈网络","稳态","非线性反馈的方向与平衡点数有何联系？"],
  ["数学流行病学","数学生物学","状态分组","观测偏差","同一条汇总曲线能否唯一确定全部隐变量？"],
  ["计算神经科学","数学生物学","脉冲序列","群体相关","相同平均频率如何对应不同的时间结构？"],
  ["生物统计建模","数学生物学","层次模型","随机效应","把同一对象的重复观测视作独立有何后果？"],
  ["医学成像","数学医学","前向算子","重建误差","观测噪声如何通过反演放大？"],
  ["肿瘤生长建模","数学医学","增长曲线","参数辨识","两种曲线在短观察窗内为何可能难以区分？"],
  ["传染病动力学","数学医学","非负状态","总量约束","如何验证简化分群模型中的总量守恒？"],
  ["医疗数据统计","数学医学","选择偏差","缺失数据","不同记录机制怎样改变统计样本？"],
  ["生理系统建模","数学医学","反馈系统","时间常数","不同时间尺度如何在汇总输出中叠加？"],
  ["气候数学模型","数学地球科学","能量平衡","反馈系数","怎样用平衡点斜率判断微扰是否衰减？"],
  ["大气动力学","数学地球科学","旋转坐标","尺度分析","无量纲数怎样比较惯性和旋转效应？"],
  ["海洋数学","数学地球科学","浅水方程","表面波","水深如何影响长波传播速度？"],
  ["地球物理反演","数学地球科学","多解性","观测算子","不同地下结构为什么可能给出相同表面信号？"],
  ["地质统计","数学地球科学","变差函数","克里金","邻近观测高度相关时为何不能均匀加权？"],
  ["环境数学","数学地球科学","输运方程","扩散","流速与扩散率怎样共同决定浓度分布形状？"],
  ["材料微观结构","数学材料科学","微观几何","有效系数","相同比例的两种组分为何可能有不同有效性质？"],
  ["相场模型","数学材料科学","界面能","序参量","缩小过渡层会如何改变梯度能？"],
  ["多尺度材料建模","数学材料科学","均匀化","代表体元","怎样比较微观解和平均解？"],
  ["弹性与塑性数学","数学材料科学","屈服面","路径依赖","载荷回到原值时形变为何可能不同？"],
  ["晶体结构数学","数学材料科学","晶格","对称群","怎样从基向量识别同一个格的不同表示？"],
  ["材料中的偏微分方程","数学材料科学","扩散张量","界面条件","材料交界面为何约束法向通量？"],
  ["金融随机过程","数学金融","随机游走","连续极限","离散收益怎样缩放才有非退化极限？"],
  ["衍生品定价数学","数学金融","等价鞅测度","复制组合","完备性与模型内定价唯一性怎样关联？"],
  ["风险度量","数学金融","次可加性","尾部风险","合并变量后哪些风险泛函满足次可加性？"],
  ["金融时间序列","数学金融","条件方差","波动聚集","不相关序列的平方为何仍可能相关？"],
  ["随机波动率模型","数学金融","隐状态","相关噪声","观测波动与潜在方差如何区分？"],
  ["金融优化","数学金融","均值方差模型","可行域","协方差矩阵奇异时极小解会唯一吗？"],
  ["一般均衡理论","数学经济学","超额需求","不动点","为什么价格向量常被归一到单纯形？"],
  ["动态经济模型","数学经济学","跨期约束","稳态","折现因子如何改变价值函数方程？"],
  ["机制设计","数学经济学","激励相容","分配规则","个体最优报告与真实类型何时相同？"],
  ["数理经济学","数学经济学","偏好关系","效用表示","哪些单调变换不会改变选择排序？"],
  ["优化与学习","数据科学与机器学习","训练损失","隐式偏好","同样达到零误差时算法为何选中不同解？"],
  ["高维数据分析","数据科学与机器学习","降维","距离集中","维数升高后最近点和最远点可能怎样接近？"],
  ["流形学习","数据科学与机器学习","邻域图","内蕴距离","近邻过多为何会把弯曲流形上的远点连在一起？"],
  ["图学习","数据科学与机器学习","图拉普拉斯","消息传递","多次邻域平均为何可能使节点表示趋同？"],
  ["隐私保护计算","数据科学与机器学习","随机机制","统计效用","隐私要求增强会怎样改变估计精度？"],
  ["生成模型的数学基础","数据科学与机器学习","概率推送","分布距离","潜变量维数如何限制生成分布的支集？"],
  ["数字信号处理","图像与信号数学","采样频率","混叠","哪些不同频率的正弦信号有相同采样值？"],
  ["稀疏表示","图像与信号数学","字典","稀疏系数","过完备字典中稀疏表示何时仍然唯一？"],
  ["计算成像","图像与信号数学","点扩散函数","反卷积","零频率响应会造成什么不可恢复的信息？"],
  ["数学形态学","图像与信号数学","结构元素","腐蚀膨胀","开运算为何能消除细小突出部分？"],
  ["网络动力学","网络科学","耦合强度","同步","网络谱怎样影响同步状态的局部稳定性？"],
  ["社会网络数学","网络科学","同质性","社团","如何区分选择相似朋友与相互影响？"],
  ["网络传播模型","网络科学","图上扩散","传播阈值","相同平均度的不同图为何有不同扩散速度？"],
  ["计算语言学数学基础","数学语言学","条件概率","序列分解","有限上下文如何限制对长距离依赖的表达？"],
  ["形式语言","数学语言学","正规语言","有限自动机","为何匹配任意层括号需要额外记忆？"],
  ["语言模型的数学理论","数学语言学","交叉熵","条件分布","困惑度与平均负对数似然怎样互换？"],
  ["语义结构与逻辑","数学语言学","组合语义","量词辖域","交换两个量词怎样改变句子的真假条件？"],
  ["扩散映射","数据科学与机器学习","扩散距离","马尔可夫核","扩散步数如何控制局部和全局几何的权重？"]
];

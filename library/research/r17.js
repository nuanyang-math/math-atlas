(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R17 = {
    galaxy: "R17",
    entries: {
      "理论计算机科学与信息数学": {
        en: "Theoretical Computer Science and Information Mathematics",
        msc: "68Q / 94A",
        summary: "研究计算的本质极限、高效算法、密码安全、信息压缩传输、量子计算优势以及面向形式化数学的交互式定理证明，与组合、代数、数论和概率高度互融。",
        coreObjects: ["算法设计与复杂性类（P vs NP）", "格密码、零知识证明与全同态加密", "Shannon 信息论与代数/量子纠错码", "交互式定理证明（Lean 4）与量子计算"],
        undergradBridge: "由《数理逻辑》图灵机/SAT、《图论》流与匹配、《初等数论》同余/有限域与《线性代数》酉算子直通理论计算前沿。",
        keyPapers: [
          { title: "Computational Complexity: A Modern Approach", authors: "Sanjeev Arora, Boaz Barak", year: 2009, note: "现代计算复杂性理论全球标准研究生教材" },
          { title: "Elements of Information Theory (2nd ed.)", authors: "Thomas M. Cover, Joy A. Thomas", year: 2006, note: "信息论、熵与信道容量永恒经典" }
        ],
        externalLinks: [
          { label: "arXiv cs.CC (Computational Complexity)", url: "https://arxiv.org/list/cs.CC/recent" },
          { label: "arXiv cs.DS (Data Structures & Algorithms)", url: "https://arxiv.org/list/cs.DS/recent" },
          { label: "arXiv quant-ph (Quantum Physics)", url: "https://arxiv.org/list/quant-ph/recent" },
          { label: "Clay Millennium · P vs NP", url: "https://www.claymath.org/millennium-problems/p-vs-np-problem/" }
        ],
        openProblems: ["P vs NP 问题（千禧年难题）与 BPP = P 去随机化猜想", "唯一博弈猜想（Unique Games Conjecture）与一般电路超线性下界"]
      },
      "算法理论": {
        en: "Algorithms",
        msc: "68W",
        summary: "结合连续凸优化（内点法、拉普拉斯线性系统求解器）、谱图论与随机化技术重塑经典离散算法，近期实现了近线性时间最小费用流与负权最短路等里程碑突破。",
        coreObjects: ["近线性时间图流与拉普拉斯求解器（Chen–Kyng–Liu–Peng–Probst Gutenberg–Sachdeva）", "半定规划与近似算法（PCP 定理）", "在线竞争分析与学习增强算法", "流式/次线性与分布式图算法"],
        undergradBridge: "由本科图算法、动态规划、线性规划松弛与随机期望分析直接进入现代连续-离散混合算法范式。",
        keyPapers: [
          { title: "Maximum Flow and Minimum-Cost Flow in Almost-Linear Time", authors: "L. Chen, R. Kyng, Y. P. Liu, R. Peng, M. Probst Gutenberg, S. Sachdeva", year: 2022, note: "FOCS 2022 最佳论文，实现近线性时间最大流/最小费用流的历史性突破" }
        ],
        externalLinks: [
          { label: "arXiv cs.DS", url: "https://arxiv.org/list/cs.DS/recent" }
        ],
        openProblems: ["一般图一般权匹配与所有点对最短路（APSP）是否打破传统指数瓶颈（细粒度复杂性）"]
      },
      "计算复杂性": {
        en: "Computational Complexity",
        msc: "68Q15",
        summary: "划定不同计算资源（时间、空间、随机性、交互验证、量子纠缠、电路深度）的能力层级，代表性成就包括 PCP 定理、MIP* = RE（Ji–Natarajan–Vidick–Wright–Yuen）与细粒度复杂性。",
        coreObjects: ["P、NP、PSPACE、BPP 与多项式层级", "交互式证明（IP=PSPACE、PCP 与 MIP*=RE）", "布尔与代数电路复杂性（VP vs VNP）", "通信复杂性与伪随机去随机化"],
        undergradBridge: "以图灵机、停机不可判定性与 SAT 归约证明为起点，探索相对化、自然证明与代数化三大下界障碍。",
        keyPapers: [
          { title: "MIP* = RE", authors: "Zhengfeng Ji, Anand Natarajan, Thomas Vidick, John Wright, Henry Yuen", year: 2021, note: "震撼数学与计算界，同步推翻算子代数 Connes 嵌入猜想" }
        ],
        externalLinks: [
          { label: "Complexity Zoo", url: "https://complexityzoo.net/" },
          { label: "arXiv cs.CC", url: "https://arxiv.org/list/cs.CC/recent" }
        ],
        openProblems: ["P vs NP、NC¹ vs L、以及显式多项式族是否需要超多项式代数电路（Valiant VP vs VNP 猜想）"]
      },
      "密码学": {
        en: "Cryptography",
        msc: "94A60",
        summary: "建立在格困难问题（LWE/SIS）、同源与椭圆曲线等数学假设上的现代安全科学，近年来全面跃迁至后量子格密码标准、简洁非交互零知识证明（zk-SNARK）与全同态加密（FHE）。",
        coreObjects: ["单向函数、伪随机与可证明安全归约", "抗量子格密码（LWE/RLWE 与 NIST 后量子标准）", "简洁零知识证明（zk-SNARK / STARK）", "全同态加密（FHE）与不可区分混淆（iO）"],
        undergradBridge: "由初等数论欧拉定理、离散对数、有限域多项式与中国剩余定理过渡到高维欧氏格规约（LLL）与交互证明。",
        keyPapers: [
          { title: "On Lattices, Learning with Errors, Random Linear Codes, and Cryptography", authors: "Oded Regev", year: 2005, note: "哥德尔奖奠基论文，确立 LWE 成为后量子密码与 FHE 的核心支柱" }
        ],
        externalLinks: [
          { label: "IACR ePrint Archive", url: "https://eprint.iacr.org/" },
          { label: "arXiv cs.CR (Cryptography)", url: "https://arxiv.org/list/cs.CR/recent" }
        ],
        openProblems: ["基于单一标准格假设构造简洁高效的实用不可区分混淆（iO）以及密码学基础单向函数的无条件存在性（P ≠ NP 之上）"]
      },
      "编码理论": {
        en: "Coding Theory",
        msc: "94B",
        summary: "研究在有噪信道中可靠传输与分布式存储信息的纠错码，涵盖 Reed–Solomon、代数几何 Goppa 码、逼近香农极限的 LDPC 与极化码（Polar Codes），以及局部可测试码（LTC）与好量子 LDPC 码突破。",
        coreObjects: ["线性码、最小距离与 Singleton/Gilbert–Varshamov 界", "Reed–Solomon、代数几何码与列表译码", "极化码（Arıkan）与空间耦合 LDPC 码", "渐近最优局部可测试码（Dinur 等）与量子 LDPC 码"],
        undergradBridge: "以有限域线性空间、多项式求值插值与二部图稀疏奇偶校验矩阵即可掌握核心编码原理。",
        keyPapers: [
          { title: "Channel Polarization: A Method for Constructing Capacity-Achieving Codes", authors: "Erdal Arıkan", year: 2009, note: "IEEE TIT，首次构造严格证明达到对称信道容量的极化码" }
        ],
        externalLinks: [
          { label: "arXiv cs.IT (Information Theory)", url: "https://arxiv.org/list/cs.IT/recent" }
        ],
        openProblems: ["Reed–Solomon 码在任意有限域上逼近列表译码容量（List-Decoding Capacity）的显式构造与最优字段规模"]
      },
      "信息论": {
        en: "Information Theory",
        msc: "94A",
        summary: "以 Shannon 熵、互信息、相对熵（KL 散度）与 f-散度建立数据压缩、噪声通信与统计估计的普适数学极限，并在有限块长编码、信息几何与高维统计下界中持续发力。",
        coreObjects: ["Shannon 熵、信源编码与信道容量定理", "率失真理论与网络多用户信息论", "有限块长色散理论（Polyanskiy–Poor–Verdú）", "统计信息论（Fano/Le Cam/强数据处理不等式）"],
        undergradBridge: "从 Huffman 编码、对数凸性（Jensen 不等式）与大数定律典型集直接导出香农第一/第二定理。",
        keyPapers: [
          { title: "A Mathematical Theory of Communication", authors: "Claude E. Shannon", year: 1948, note: "创立整个数字信息时代数学地基的永恒神作" }
        ],
        externalLinks: [
          { label: "arXiv cs.IT", url: "https://arxiv.org/list/cs.IT/recent" }
        ],
        openProblems: ["一般多终端高斯干扰信道与中继信道（Relay Channel）的精确单字母容量域刻画"]
      },
      "量子计算理论": {
        en: "Theory of Quantum Computation",
        msc: "81P68 / 68Q12",
        summary: "利用复 Hilbert 空间张量积中的叠加、纠缠与酉干涉设计超越经典算法极限的量子算法（Shor、Grover、QSVT），研究 BQP 复杂性、量子优势验证与容错量子纠错码。",
        coreObjects: ["量子傅里叶变换、Shor 算法与量子奇异值变换（QSVT）", "量子复杂性类（BQP、QMA、QIP=PSPACE）", "表面码（Surface Code）与渐近好量子 LDPC 码（Panteleev–Kalachev）", "量子纠缠度量与无克隆/信道容量定理"],
        undergradBridge: "由线性代数复内积、酉矩阵、张量积与特征值相位估计即可读懂核心量子线路与算法。",
        keyPapers: [
          { title: "Quantum Computation and Quantum Information (10th Anniversary ed.)", authors: "Michael A. Nielsen, Isaac L. Chuang", year: 2010, note: "量子计算与量子信息全球公认圣经" },
          { title: "Asymptotically Good Quantum and Locally Testable Classical LDPC Codes", authors: "Pavel Panteleev, Gleb Kalachev", year: 2022, note: "STOC 2022 最佳论文，破解困扰 20 年的线性码率与线性距离好量子 LDPC 码猜想" }
        ],
        externalLinks: [
          { label: "arXiv quant-ph", url: "https://arxiv.org/list/quant-ph/recent" }
        ],
        openProblems: ["量子 PCP 猜想（Quantum PCP Conjecture，关联凝聚态低能纠缠结构与 QMA 硬度）", "实用容错低开销量子纠错码的快速单发译码与逻辑门编译"]
      },
      "学习理论": {
        en: "Learning Theory",
        msc: "68Q32",
        summary: "以严格计算与样本复杂度视角刻画从数据中学习概念类的可能性与极限，涵盖 Valiant PAC 框架、在线对抗学习（Regret Minimization）、多臂老虎机、强化学习样本界与计算学习硬度。",
        coreObjects: ["PAC 学习、VC 维与 Littlestone 维（在线学习）", "在线凸优化与乘性权重更新（MWU）", "多臂老虎机（UCB/EXP3）与强化学习统计复杂度", "统计查询（SQ）与密码学归约学习下界"],
        undergradBridge: "结合概率集中不等式、凸优化镜像下降与计算复杂性归约入门。",
        keyPapers: [
          { title: "Understanding Machine Learning: From Theory to Algorithms", authors: "Shai Shalev-Shwartz, Shai Ben-David", year: 2014, note: "免费公开、极清晰严谨的学习理论研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv cs.LG", url: "https://arxiv.org/list/cs.LG/recent" },
          { label: "arXiv stat.ML", url: "https://arxiv.org/list/stat.ML/recent" }
        ],
        openProblems: ["在真实计算复杂度约束下（非仅样本复杂度）学习一般两层/深层神经网络的精确统计-计算相变边界"]
      },
      "形式化方法": {
        en: "Formal Methods",
        msc: "68Q60 / 68V",
        summary: "用数理逻辑、类型系统、模型检测、SAT/SMT 求解器与交互式定理证明器（Lean 4、Rocq/Coq、Isabelle）对软件硬件协议与前沿数学定理进行机械可核验的零漏洞证明。",
        coreObjects: ["交互式定理证明器（Lean 4、Coq/Rocq、Isabelle）", "SAT/SMT 自动求解与模型检测", "依赖类型系统、线性类型与同伦类型", "分离逻辑与程序指称/操作语义"],
        undergradBridge: "由数理逻辑自然演绎、递归结构归纳与一阶可满足性（SAT）起步。",
        keyPapers: [
          { title: "Types and Programming Languages", authors: "Benjamin C. Pierce", year: 2002, note: "类型系统与形式语义最经典教材" }
        ],
        externalLinks: [
          { label: "Lean 4 Mathlib 文档", url: "https://leanprover-community.github.io/mathlib4_docs/" },
          { label: "arXiv cs.LO", url: "https://arxiv.org/list/cs.LO/recent" }
        ],
        openProblems: ["融合神经网络搜索与形式化类型检查内核，实现开放性研究级数学命题的端到端自动形式化与发现"]
      },
      "全同态加密": {
        en: "Fully Homomorphic Encryption",
        msc: "94A60",
        summary: "Craig Gentry 2009 年借“自举（Bootstrapping）”思想攻克 30 年密码学圣杯：允许云端在完全不解密的前提下直接对密文执行任意加法与乘法电路计算，如今已演化出 BFV、BGV、CKKS 与 TFHE 格密码家族。",
        coreObjects: ["LWE / RLWE 噪声增长与重线性化", "Gentry 自举（Bootstrapping）刷新密文噪声", "近似浮点运算方案 CKKS 与布尔快速自举 TFHE", "隐私保护机器学习推理与安全外包计算"],
        undergradBridge: "具备中国剩余定理（RNS 加速）、多项式商环 Z_q[x]/(x^N+1) 与线性代数内积噪声概念即可读懂核心方案。",
        keyPapers: [
          { title: "Fully Homomorphic Encryption Using Ideal Lattices", authors: "Craig Gentry", year: 2009, note: "STOC 2009 历史性论文，首次构造出全同态加密方案" }
        ],
        externalLinks: [
          { label: "IACR ePrint Archive", url: "https://eprint.iacr.org/" },
          { label: "arXiv cs.CR", url: "https://arxiv.org/list/cs.CR/recent" }
        ],
        openProblems: ["将全同态加密自举延迟与密文膨胀率进一步压缩至接近明文计算的实用数量级"]
      },
      "交互式定理证明": {
        en: "Interactive Theorem Proving",
        msc: "68V15 / 03B35",
        summary: "以极小可信类型检查内核为核心（de Bruijn 准则），人类数学家通过高阶策略脚本与自动化引擎协同机器构建 100% 无懈可击的形式证明，已完成四色定理、奇数阶定理、开普勒猜想与 Liquid Tensor Experiment 等巨型验证。",
        coreObjects: ["de Bruijn 小内核信任原则与 LCF 架构", "Lean 4、Rocq (Coq)、Isabelle/HOL 与 Agda", "元编程策略自动化与 Hammer 外部求解器联动", "AI 神经定理证明器（AlphaProof 等）交互闭环"],
        undergradBridge: "从逻辑自然演绎与依赖类型基础切入，尝试在 Natural Number Game 中形式化自然数加法交换律。",
        keyPapers: [
          { title: "A Formal Proof of the Kepler Conjecture", authors: "Thomas Hales 等 (Flyspeck Project)", year: 2017, note: "Forum of Mathematics, Pi，彻底终结开普勒猜想审稿争议的形式化里程碑" }
        ],
        externalLinks: [
          { label: "Lean 4 Mathlib", url: "https://leanprover-community.github.io/mathlib4_docs/" },
          { label: "arXiv cs.LO", url: "https://arxiv.org/list/cs.LO/recent" }
        ],
        openProblems: ["建立跨定理证明器（Lean/Coq/Isabelle）的通用数学知识互操作标准与高效 AI 证明检索库"]
      },
      "量子信息与数学": {
        en: "Quantum Information",
        msc: "81P45 / 94A",
        summary: "以密度矩阵、完全正保迹映射（CPTP 量子信道）、von Neumann 熵与算子空间理论刻画量子纠缠、量子隐形传态、信道容量与非局域贝尔不等式。",
        coreObjects: ["密度算子与 CPTP 量子信道（Kraus/Stinespring 表示）", "纠缠见证、LOCC 与纠缠蒸馏", "von Neumann 熵、强次可加性与量子信道容量", "贝尔非局域性（Tsirelson 界）与算子代数联系"],
        undergradBridge: "由复内积空间、正半定埃尔米特矩阵（迹为 1）与张量积偏迹直接进入。",
        keyPapers: [
          { title: "Quantum Information Theory (2nd ed.)", authors: "Mark M. Wilde", year: 2017, note: "量子香农信息论系统权威教材" }
        ],
        externalLinks: [
          { label: "arXiv quant-ph", url: "https://arxiv.org/list/quant-ph/recent" }
        ],
        openProblems: ["一般有噪量子信道的单字母可计算量子容量公式与束缚纠缠态（NPT Bound Entanglement）存在性"]
      },
      "P 与 NP 问题": {
        en: "P versus NP Problem",
        msc: "68Q15",
        summary: "理论计算机科学与千禧年七大难题之首：追问一切能在多项式时间内验证候选解正确性的问题（NP），是否都能在多项式时间内直接找到解（P），直接决定现代密码学存在性、组合优化极限与数学证明自动化边界。",
        coreObjects: ["Cook–Levin 定理与 Karp 21 个 NP 完全问题", "三大已知证明障碍：相对化（BGS）、自然证明（Razborov–Rudich）与代数化", "电路下界与几何复杂性理论（GCT，Mulmuley–Sohoni）", "细粒度复杂性（SETH / ETH）与平均情况复杂性"],
        undergradBridge: "由图灵机、布尔可满足性（SAT）归约与多项式时间验证定义起步。",
        keyPapers: [
          { title: "The Status of the P versus NP Problem", authors: "Lance Fortnow", year: 2009, note: "CACM，清晰通透地阐释 P vs NP 意义与障碍的经典综述" }
        ],
        externalLinks: [
          { label: "Clay Millennium · P vs NP", url: "https://www.claymath.org/millennium-problems/p-vs-np-problem/" },
          { label: "arXiv cs.CC", url: "https://arxiv.org/list/cs.CC/recent" }
        ],
        openProblems: ["证明 P ≠ NP（或者哪怕是突破 NP ⊄ P/poly 等极弱显式超多项式电路下界）"]
      },
      "零知识证明": {
        en: "Zero-Knowledge Proofs",
        msc: "94A60 / 68Q15",
        summary: "由 Goldwasser–Micali–Rackoff 创立的图灵奖级密码奇迹：证明者可以在零泄露任何秘密见证的前提下向验证者证实任意 NP 命题为真，当代演进为简洁非交互零知识证明（zk-SNARK / zk-STARK / 多项式交互预言机证明 PIOP），重塑隐私计算与可验证计算基础设施。",
        coreObjects: ["完备性、可靠性与模拟器零知识定义", "Fiat–Shamir 启发式与非交互式证明", "多项式承诺（KZG/FRI）、Groth16、PLONK 与 zk-STARK", "折叠方案（Nova/HyperNova）与增量可验证计算（IVC）"],
        undergradBridge: "由图三着色随机置换承诺与有限域多项式 Schwartz–Zippel 恒等检测引理即可领会核心机制。",
        keyPapers: [
          { title: "The Knowledge Complexity of Interactive Proof Systems", authors: "Shafi Goldwasser, Silvio Micali, Charles Rackoff", year: 1989, note: "SIAM J. Comput.，创立零知识证明与交互式证明的图灵奖奠基论文" }
        ],
        externalLinks: [
          { label: "IACR ePrint Archive", url: "https://eprint.iacr.org/" },
          { label: "arXiv cs.CR", url: "https://arxiv.org/list/cs.CR/recent" }
        ],
        openProblems: ["基于无信任设置、抗量子假设且兼具亚毫秒验证与线性证明开销的通用简洁零知识证明理论边界"]
      },
      "格密码": {
        en: "Lattice-Based Cryptography",
        msc: "94A60 / 11H",
        summary: "建立在高维欧氏格中最短向量问题（SVP）与带误差学习（LWE/Module-LWE）最坏-平均归约困难性之上，不仅成为抵抗量子计算机 Shor 攻击的 NIST 后量子密码全球标准（ML-KEM/ML-DSA），更支撑全同态加密与属性基加密等高级原语。",
        coreObjects: ["Minkowski 数的几何、LLL 与 BKZ 格基规约", "Ajtai 最坏到平均情况归约与 Regev LWE 问题", "环/模格（RLWE/MLWE）与数论变换（NTT）加速", "NIST 后量子密钥封装（Kyber/ML-KEM）与签名（Dilithium/ML-DSA）"],
        undergradBridge: "由线性代数正交投影（Gram–Schmidt）、整数格基与高斯噪声向量内积直接起步。",
        keyPapers: [
          { title: "A Decade of Lattice Cryptography", authors: "Chris Peikert", year: 2016, note: "Foundations and Trends in TCS，格密码最权威系统综述" }
        ],
        externalLinks: [
          { label: "IACR ePrint Archive", url: "https://eprint.iacr.org/" },
          { label: "arXiv cs.CR", url: "https://arxiv.org/list/cs.CR/recent" }
        ],
        openProblems: ["精确判定理想格/模格代数结构是否存在量子亚指数攻击弱点，以及 LWE 量子求解算法的精确时间下界"]
      },
      "量子纠错码": {
        en: "Quantum Error-Correcting Codes",
        msc: "81P70",
        summary: "克服量子不可克隆定理与连续相位/比特翻转噪声，把逻辑量子比特非局部编码进高维纠缠子空间（稳定子码、Kitaev 环面/表面码、以及 2022 年突破性构造的好量子 LDPC 码），是实现可扩展容错量子计算的核心生死线。",
        coreObjects: ["Shor 9 比特码与 Gottesman 稳定子形式体系", "CSS 码与链复形同调构造（Kitaev 表面码）", "阈值定理与魔态蒸馏（Magic State Distillation）", "渐近好量子 LDPC 码（平衡积与高维扩展图构造）"],
        undergradBridge: "结合 Pauli 矩阵对易/反对易关系、有限域 F₂ 线性纠错码与一维/二维同调复形 ∂² = 0 即可读懂 CSS 与表面码。",
        keyPapers: [
          { title: "Fault-Tolerant Quantum Computation by Anyons", authors: "A. Yu. Kitaev", year: 2003, note: "Annals of Physics，开创拓扑量子纠错码与表面码范式的里程碑" }
        ],
        externalLinks: [
          { label: "arXiv quant-ph", url: "https://arxiv.org/list/quant-ph/recent" }
        ],
        openProblems: ["为高码率量子 LDPC 码设计低硬件连接度、容错逻辑门完备且亚微秒级实时的快速译码器"]
      }
    },
    meta: {
      "算法设计": ["Algorithm Design", "68W05", "研究分治、动态规划、贪心、网络流、凸松弛与代数方法以构建最优复杂度算法。"],
      "算法分析": ["Analysis of Algorithms", "68W40", "结合最坏情况、均摊分析、平滑分析（Smoothed Analysis）与细粒度下界评估算法效率。"],
      "随机算法": ["Randomized Algorithms", "68W20", "利用随机抽样、哈希与随机游走打破最坏情形壁垒，大幅简化并加速离散与数值计算。"],
      "近似算法": ["Approximation Algorithms", "68W25", "面向 NP 难组合优化问题设计具有严格最坏近似比保证的多项式时间算法。"],
      "在线算法": ["Online Algorithms", "68W27", "在未来输入未知时逐项做出不可撤销决策，以竞争比与遗憾度衡量相对离线最优的损失。"],
      "分布式算法": ["Distributed Algorithms", "68W15", "在多节点异步通信网络中研究共识（Paxos/Raft/拜占庭容错）与局部图算法轮次下界。"],
      "P 与 NP 问题": ["P versus NP Problem", "68Q15", "千禧年核心难题：凡可多项式时间验证解的问题是否必能在多项式时间内找到解。"],
      "复杂性类别": ["Complexity Classes", "68Q15", "刻画 P、NP、coNP、BPP、BQP、PPAD、PSPACE 与 #P 等计算资源层级间的包含与分离关系。"],
      "参数化复杂性": ["Parameterized Complexity", "68Q27", "围绕树宽等结构参数区分固定参数可解（FPT）与 W-层级困难问题，精细拆解 NP 难实例。"],
      "通信复杂性": ["Communication Complexity", "68Q15", "量化多方分散持有输入时计算联合函数所需的最少通信比特数，广泛导出流与电路下界。"],
      "电路复杂性": ["Circuit Complexity", "68Q15", "研究布尔电路与算术电路的规模和深度下界，是直接攻克 P ≠ NP 与 VP ≠ VNP 的主战场。"],
      "公钥密码": ["Public-Key Cryptography", "94A60", "通过陷门单向函数实现无需预共享密钥的加密、数字签名与密钥交换协议。"],
      "格密码": ["Lattice-Based Cryptography", "94A60", "基于高维格中最短向量（SVP）与 LWE 困难性构建抗量子计算攻击的新一代密码原语。"],
      "数论密码": ["Number-Theoretic Cryptography", "94A60", "以大整数分解（RSA）、有限域离散对数与椭圆曲线双线性配对为安全底座的经典密码学。"],
      "零知识证明": ["Zero-Knowledge Proofs", "94A60", "证明者在不泄露任何秘密见证的前提下向验证者令人信服地证实某计算陈述为真。"],
      "多方安全计算": ["Secure Multi-Party Computation (MPC)", "94A60", "多方通过秘密共享与混淆电路协同计算各自私有数据的函数值而不暴露原始输入。"],
      "后量子密码": ["Post-Quantum Cryptography", "94A60", "面向具备容错量子计算机的未来威胁，基于格、编码、多变量方程与哈希构造安全密码标准。"],
      "纠错码": ["Error-Correcting Codes", "94B", "通过添加受控代数或图结构冗余信息使接收端能自动检测并纠正信道传输错误。"],
      "代数码": ["Algebraic Coding Theory", "94B05", "利用有限域多项式、循环理想与代数曲线有理点构造具有优良最小距离与快速译码的码族。"],
      "低密度奇偶校验码": ["LDPC Codes", "94B05", "由稀疏二部图定义的线性纠错码，配合置信传播迭代译码可极近逼近香农信道容量。"],
      "纠删码": ["Erasure Codes", "94B", "针对数据中心节点宕机等擦除信道设计 MDS 码与局部修复码以极小冗余保障高可靠存储。"],
      "信息编码": ["Source and Channel Coding", "94A24", "涵盖无损算术/熵编码、有损矢量量化与信道联合编码理论。"],
      "Shannon 信息论": ["Shannon Information Theory", "94A15", "围绕熵、互信息与渐近均分性质（AEP）确立数据压缩与可靠通信不可逾越的数学边界。"],
      "信息熵": ["Information Entropy", "94A17", "涵盖 Shannon 熵、Rényi 熵、微分熵、KL 散度与 f-散度等不确定性核心度量体系。"],
      "率失真理论": ["Rate-Distortion Theory", "94A34", "精确给出在允许给定重建失真度 D 的条件下有损压缩信源所需的理论最小比特率 R(D)。"],
      "通信信道": ["Communication Channels", "94A40", "研究离散无记忆、高斯加性噪声、衰落与多用户干扰信道的容量刻画与编码策略。"],
      "统计信息理论": ["Statistical Information Theory", "94A17 / 62B10", "连接 Fisher 信息、互信息、相对熵与极小极大估计下界（Fano 与 Assouad 不等式）。"],
      "量子算法": ["Quantum Algorithms", "68Q12", "涵盖因数分解（Shor）、无序搜索（Grover）、哈密顿模拟与量子线性系统（HHL/QSVT）算法。"],
      "量子复杂性": ["Quantum Complexity Theory", "68Q12", "研究 BQP、QMA、QIP 与量子神谕分离，界定量子计算机相对经典计算机的本质加速边界。"],
      "量子纠错码": ["Quantum Error-Correcting Codes", "81P70", "通过稳定子码、表面码与好量子 LDPC 码对抗退相干噪声，支撑可扩展容错量子计算。"],
      "量子密码": ["Quantum Cryptography", "81P94", "基于量子不可克隆定理与纠缠特性实现信息论安全的量子密钥分发（BB84）与设备无关安全。"],
      "PAC 学习理论": ["PAC Learning Theory", "68Q32", "Valiant 提出的“概率近似正确”框架，用 VC 维精确刻画二分类概念类的可学习样本界。"],
      "在线学习理论": ["Online Learning Theory", "68Q32", "在对抗性逐轮反馈下极小化累积遗憾（Regret），连接博弈极小极大均衡与自适应优化。"],
      "算法学习理论": ["Algorithmic Learning Theory", "68Q32", "面向主动学习、成员查询、布尔函数傅里叶学习与分布检验设计高效学习算法。"],
      "泛化界": ["Generalization Bounds", "68Q32", "利用 Rademacher 复杂度、PAC-Bayes 与算法稳定性界定经验误差与真实总体误差的差距。"],
      "形式验证": ["Formal Verification", "68Q60", "通过模型检测、定理证明与抽象解释数学化地证明芯片、编译器与安全协议满足规约。"],
      "自动定理证明": ["Automated Theorem Proving (ATP)", "68V15", "依托归结、叠加演算、SAT/SMT 与启发搜索在极少人工干预下自动寻找一阶逻辑证明。"],
      "类型系统": ["Type Systems", "68N18", "以静态类型推导与多态/线性/依赖类型在编译期根除程序错误并编码数学不变量。"],
      "程序语义": ["Programming Language Semantics", "68Q55", "以操作语义、指称语义（域论）与公理语义（Hoare 逻辑）为程序行为赋予严格数学意义。"],
      "逻辑与计算": ["Logic and Computation", "03B70", "沿着 Curry–Howard–Lambek 三位一体对应贯通直觉主义逻辑、λ-演算与笛卡尔闭范畴。"],
      "码的最小距离": ["Minimum Distance of a Code", "94B05", "任意两个不同码字间的最小 Hamming 距离 d，直接决定该码最多可检测 d-1 位错、纠正 ⌊(d-1)/2⌋ 位错。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R17.seminars = [
  ["算法设计","算法理论","子问题","最优子结构","何时值得保存子问题的计算结果？"],
  ["算法分析","算法理论","递推式","摊还代价","偶发的昂贵操作能否仍有低平均代价？"],
  ["随机算法","算法理论","随机选择","期望时间","对输入平均和对算法抛币平均有何区别？"],
  ["近似算法","算法理论","近似比","松弛下界","不知道最优值时如何给出近似保证？"],
  ["在线算法","算法理论","竞争比","在线决策","何种未来信息会改变当前最优选择？"],
  ["分布式算法","算法理论","局部通信","轮数","信息每轮只走一条边时直径意味着什么？"],
  ["复杂性类别","计算复杂性","多项式归约","完备性","要证明一个问题困难时归约箭头指向何处？"],
  ["参数化复杂性","计算复杂性","参数核","固定参数可解性","指数只依赖参数时与依赖输入长度有何差别？"],
  ["通信复杂性","计算复杂性","通信协议","矩形划分","相同通信记录如何限制可能输入对？"],
  ["电路复杂性","计算复杂性","线路深度","门数","限制扇入后计算全体位的或需要多少层？"],
  ["公钥密码","密码学","单向性","正确性","为什么能正确解码并不自动推出保密性？"],
  ["数论密码","密码学","有限群","剩余类","群运算的代数结构怎样进入正确性证明？"],
  ["多方安全计算","密码学","理想功能","隐私定义","如何形式化只获知规定输出的信息边界？"],
  ["后量子密码","密码学","格问题","复杂性假设","最坏情形与平均情形困难性为何需要区分？"],
  ["纠错码","编码理论","最小距离","译码球","唯一译码能容许几位变化？"],
  ["代数码","编码理论","有限域","多项式求值","次数界如何转成码距下界？"],
  ["低密度奇偶校验码","编码理论","稀疏校验","因子图","短环怎样破坏局部消息的独立性？"],
  ["纠删码","编码理论","已知缺失坐标","重建","擦除位置已知为何比一般错误容易恢复？"],
  ["信息编码","编码理论","前缀码","平均码长","较高频符号为何常被分配较短码字？"],
  ["Shannon 信息论","信息论","信道容量","典型集","长块编码中哪些序列占据大部分概率？"],
  ["信息熵","信息论","自信息","条件熵","独立性何时使联合熵等于各边缘熵之和？"],
  ["率失真理论","信息论","失真函数","压缩率","容许更大失真怎样改变所需最小码率？"],
  ["通信信道","信息论","转移概率","互信息","信道输出何时完全不含输入信息？"],
  ["统计信息理论","信息论","相对熵","数据处理","对观测再做统计压缩会增加可区分性吗？"],
  ["量子算法","量子计算理论","叠加态","干涉","为什么读出概率无法单独显示相位？"],
  ["量子复杂性","量子计算理论","量子线路","有界错误","重复独立试验如何降低决策错误率？"],
  ["量子密码","量子计算理论","不可克隆性","非正交态","线性演化为何不能复制任意未知纯态？"],
  ["PAC 学习理论","学习理论","样本复杂度","置信度","允许误差和失败概率在保证中分别控制什么？"],
  ["在线学习理论","学习理论","遗憾界","比较类","次线性累积遗憾为何意味着平均差距消失？"],
  ["算法学习理论","学习理论","极限可识别性","假设序列","最终猜对和知道何时猜对有何区别？"],
  ["泛化界","学习理论","经验误差","复杂度惩罚","为何训练集拟合更好不一定改善上界？"],
  ["形式验证","形式化方法","状态不变量","归纳断言","仅在初态成立为何不足以证明全过程性质？"],
  ["自动定理证明","形式化方法","归结","统一","一个合适的代换怎样让两个子句可以消去？"],
  ["类型系统","形式化方法","类型保持","进展","类型正确为何不等于程序终止？"],
  ["程序语义","形式化方法","操作语义","观察等价","内部步骤不同的表达式能否有相同可观察结果？"],
  ["逻辑与计算","形式化方法","命题即类型","证明归约","消去逻辑中的中间引理对应哪类计算？"],
  ["码的最小距离","编码理论","线性码","汉明重量","线性为何让码距等于最小非零码重？"]
];

(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R07 = {
    galaxy: "R07",
    entries: {
      "偏微分方程与变分分析": {
        en: "Partial Differential Equations and Variational Analysis",
        msc: "35-XX / 49-XX",
        summary: "研究连续介质、几何演化与物理场背后的椭圆、抛物、双曲、色散、流体及随机偏微分方程，涵盖弱解正则性、爆破机制、变分极小化、Wasserstein 梯度流与 Hairer 正则结构。",
        coreObjects: ["Sobolev 空间与弱解正则性", "非线性色散与流体方程（Euler/NS）", "变分法、自由边界与几何流", "奇异随机 PDE、正则结构与反问题"],
        undergradBridge: "以《数学分析》多元微积分/格林公式、《常微分方程》皮卡存在唯一性与《泛函分析》Hilbert 空间为基础，先入 Sobolev 空间与弱形式。",
        keyPapers: [
          { title: "Partial Differential Equations (2nd ed.)", authors: "Lawrence C. Evans", year: 2010, note: "AMS GSM 19，当代 PDE 研究生最普及的标准教材" },
          { title: "Elliptic Partial Differential Equations of Second Order", authors: "David Gilbarg, Neil S. Trudinger", year: 2001, note: "椭圆正则性与 Schauder/De Giorgi 理论经典权威" }
        ],
        externalLinks: [
          { label: "arXiv math.AP (Analysis of PDEs)", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "Clay Millennium · Navier–Stokes", url: "https://www.claymath.org/millennium-problems/navier-stokes-equation/" }
        ],
        openProblems: ["三维不可压 Navier–Stokes 方程光滑解的整体存在性与有限时间爆破判定（千禧年问题）", "三维不可压 Euler 方程光滑初值在无边界区域中的有限时间奇点构造"]
      },
      "椭圆型方程": {
        en: "Elliptic Equations",
        msc: "35J",
        summary: "描述平衡态、稳态场与几何极值（如 Laplace、Monge–Ampère 与极小曲面方程），其 De Giorgi–Nash–Moser 正则性理论与自由边界正则性构成现代 PDE 的范式高峰。",
        coreObjects: ["弱解与 Lax–Milgram 存在性", "De Giorgi–Nash–Moser 内部正则性", "Krylov–Safonov 与 Evans–Krylov 完全非线性理论", "障碍问题与自由边界正则性"],
        undergradBridge: "由调和函数、格林第一恒等式与一维边值问题出发，学习分部积分定义的弱解与 Poincaré 不等式。",
        keyPapers: [
          { title: "Fully Nonlinear Elliptic Equations", authors: "Luis A. Caffarelli, Xavier Cabré", year: 1995, note: "粘性解与完全非线性椭圆正则性经典专著" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["高维障碍问题自由边界奇点集的精细分层结构与一般完全非线性椭圆方程内部正则性边界"]
      },
      "抛物型方程": {
        en: "Parabolic Equations",
        msc: "35K",
        summary: "刻画热扩散、多孔介质渗流、反应扩散与几何演化流（Ricci 流、平均曲率流）的不可逆平滑耗散过程。",
        coreObjects: ["热核与 Li–Yau 微分 Harnack 不等式", "抛物极值原理与瞬间平滑效应", "多孔介质与快速扩散方程", "抛物自由边界与 Stefan 问题"],
        undergradBridge: "从一维热传导方程分离变量与基本解出发，转向能量估计、Gronwall 不等式与抛物 Sobolev 空间。",
        keyPapers: [
          { title: "Second Order Parabolic Differential Equations", authors: "Gary M. Lieberman", year: 1996, note: "二阶线性和非线性抛物 PDE 系统参考书" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["三维及以上维数两相 Stefan 问题自由边界奇点的完整结构与瞬态爆破分类"]
      },
      "双曲型方程": {
        en: "Hyperbolic Equations",
        msc: "35L",
        summary: "刻画具有有限传播速度的波、声波、引力波与激波形成，重点研究能量估计、双曲守恒律弱熵解唯一性及奇性沿特征锥的传播。",
        coreObjects: ["有限传播速度与依赖域", "双曲守恒律、激波与 Rankine–Hugoniot 条件", "Kružkov 熵解与 Glimm 斑驳格式", "拟线性波方程与空条件（Null Condition）"],
        undergradBridge: "从一维波动方程 d'Alembert 公式与散度守恒律出发，体会为何光滑初值在有限时间内必然交错形成激波。",
        keyPapers: [
          { title: "Hyperbolic Conservation Laws in Continuum Physics (4th ed.)", authors: "Constantine M. Dafermos", year: 2016, note: "双曲守恒律与熵解理论权威巨著" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["多维双曲守恒律系统（如二维可压缩 Euler 方程）弱熵解的整体存在性与唯一性准则"]
      },
      "非线性偏微分方程": {
        en: "Nonlinear Partial Differential Equations",
        msc: "35A / 35B",
        summary: "面向非线性耦合引发的临界尺度竞争、能量集中、有限时间爆破、凸积分非唯一性（Wild Solutions）与先验正则估计的核心综合领域。",
        coreObjects: ["临界/次临界/超临界尺度不变性", "单调性公式与能量集中爆破分析", "凸积分（Nash–Kuiper / De Lellis–Székelyhidi）", "粘性解与弱解紧性方法"],
        undergradBridge: "以压缩映射不动点原理和能量方法为基础，学习如何用尺度分析判断非线性项与主部算子的强弱对抗。",
        keyPapers: [
          { title: "Nonlinear Dispersive Equations: Local and Global Analysis", authors: "Terence Tao", year: 2006, note: "生动透彻的尺度分析与非线性迭代估计名著" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["超临界非线性波动与热方程的普适爆破轮廓分类与稳定性"]
      },
      "色散方程": {
        en: "Dispersive Equations",
        msc: "35Q55 / 35Q53",
        summary: "研究不同频率波包以不同速度传播导致的色散衰减（如 NLS、KdV、水波方程），核心议题包括 Strichartz 估计、散射理论、孤立子分辨率猜想与波湍流。",
        coreObjects: ["Strichartz 时空衰减估计与 I-方法", "完全可积孤立波（KdV / 1D 立方 NLS）", "Kenig–Merle 集中紧性法与孤立子分解", "波湍流（Wave Kinetic Equation，Deng–Hani 突破）"],
        undergradBridge: "以傅里叶变换求解自由 Schrödinger 方程的色散核为起点，理解为何高维自由波振幅随时间衰减。",
        keyPapers: [
          { title: "Full Derivation of the Wave Kinetic Equation", authors: "Yu Deng, Zaher Hani", year: 2023, note: "Inventiones，从非线性 Schrödinger 方程严格导出波湍流动理学方程的重大突破" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["能量临界及一般非线性色散方程的孤立子分辨率猜想（Soliton Resolution Conjecture）完整证明"]
      },
      "流体力学数学理论": {
        en: "Mathematical Fluid Mechanics",
        msc: "76-XX / 35Q30",
        summary: "围绕 Euler、Navier–Stokes、Boussinesq 与水波方程研究涡量伸展、边界层分离、奇点形成、凸积分反常耗散与湍流统计定律。",
        coreObjects: ["Leray–Hopf 弱解与 Caffarelli–Kohn–Nirenberg 部分正则性", "Euler 方程 Onsager 猜想解决（Isett / Buckmaster–De Lellis）", "Prandtl 边界层与无粘极限", "自相似爆破（Merle–Raphaël–Rodnianski–Szeftel 等）"],
        undergradBridge: "从矢量微积分的散度、旋度与 Kelvin 环量守恒起步，进入涡度方程与 Biot–Savart 定律。",
        keyPapers: [
          { title: "Vorticity and Incompressible Flow", authors: "Andrew J. Majda, Andrea L. Bertozzi", year: 2002, note: "不可压流体数学理论最经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "Clay Millennium · Navier–Stokes", url: "https://www.claymath.org/millennium-problems/navier-stokes-equation/" }
        ],
        openProblems: ["三维不可压 Navier–Stokes 方程正则性问题与 Kolmogorov K41 湍流能谱的严格数学推导"]
      },
      "动理学方程": {
        en: "Kinetic Equations",
        msc: "35Q20 / 82C40",
        summary: "在介观相空间（位置 × 速度）中研究 Boltzmann、Landau 与 Vlasov–Poisson 方程，架通微观多体牛顿力学与宏观流体方程，近期在 Landau 阻尼与 Hilbert 第六问题（硬球气体到 Boltzmann 方程长时推导）取得历史性突破。",
        coreObjects: ["Boltzmann H-定理与熵耗散", "Vlasov–Poisson 与非线性 Landau 阻尼（Mouhot–Villani）", "流体动力学极限（Grad/Hilbert 展开）", "Landau 碰撞方程的整体正则性（Guillen–Silvestre 2023）"],
        undergradBridge: "结合统计物理相空间分布密度、守恒律与傅里叶速度混合衰减（相混合）思想进入。",
        keyPapers: [
          { title: "On Landau Damping", authors: "Clément Mouhot, Cédric Villani", year: 2011, note: "Acta Mathematica，菲尔兹奖核心成果之一" },
          { title: "Hilbert's Sixth Problem: Derivation of Fluid Equations via Boltzmann's Kinetic Theory", authors: "Yu Deng, Zaher Hani, Xiao Ma", year: 2025, note: "从确定性硬球粒子系统在长时尺度严格推导 Boltzmann 方程的重大突破" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["无截断空间非均匀 Boltzmann 方程大初值整体光滑解的存在唯一性"]
      },
      "变分法": {
        en: "Calculus of Variations",
        msc: "49-XX",
        summary: "通过极小化或寻找能量泛函的临界点求解几何、材料与物理方程，从经典 Euler–Lagrange 方程发展到直接法、拟凸性、Γ-收敛与极小-极大（Min-Max）极小曲面构造。",
        coreObjects: ["弱下半连续性与变分直接法", "山路引理与临界点理论", "Γ-收敛与材料相变多尺度模型", "Almgren–Pitts 极小极大极小曲面理论"],
        undergradBridge: "由多元函数极值、拉格朗日乘数法与泛函分析中的弱紧性出发，过渡到 Banach 空间上的泛函极值。",
        keyPapers: [
          { title: "Direct Methods in the Calculus of Variations (2nd ed.)", authors: "Bernard Dacorogna", year: 2008, note: "变分直接法与拟凸性标准专著" }
        ],
        externalLinks: [
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["Morrey 猜想（二阶及以上维度中秩一凸性是否等价于拟凸性，维数 2 仍悬而未决）"]
      },
      "随机偏微分方程": {
        en: "Stochastic Partial Differential Equations",
        msc: "60H15 / 35R60",
        summary: "研究受时空白噪声或粗糙随机场驱动的演化方程（随机热方程、KPZ、Φ⁴₃、随机 Navier–Stokes），借助正则结构与仿控分布克服“分布相乘无定义”的经典障碍。",
        coreObjects: ["Da Prato–Zabczyk 半群温和解理论", "奇异 SPDE 与重整化反项", "Hairer 正则结构（Regularity Structures）", "Gubinelli–Imkeller–Perkowski 仿控分布"],
        undergradBridge: "需先掌握 Itô 随机微分方程、热核卷积半群与 Besov/Hölder 分布空间基本概念。",
        keyPapers: [
          { title: "A Theory of Regularity Structures", authors: "Martin Hairer", year: 2014, note: "Inventiones，凭奇异 SPDE 理论荣获菲尔兹奖的划时代论文" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["三维随机 Yang–Mills 规范场测度的全局构造与规范不变性（Chandra–Chevyrev–Hairer–Shen 方向延续）"]
      },
      "几何偏微分方程": {
        en: "Geometric Partial Differential Equations",
        msc: "53E / 58J",
        summary: "用非线性偏微分方程演化黎曼度量或子流形（Ricci 流、平均曲率流、Yamabe 问题、复 Monge–Ampère 方程），是攻克庞加莱猜想与 Calabi 猜想的决定性力量。",
        coreObjects: ["Hamilton–Perelman Ricci 流与熵单调公式", "平均曲率流与奇点吹胀分类", "Yamabe 共形标量曲率问题", "Yau 复 Monge–Ampère 方程与 Kähler–Einstein 度量"],
        undergradBridge: "结合黎曼几何曲率张量与抛物/椭圆方程极值原理，从一维曲线缩短流（Gage–Hamilton–Grayson）直观切入。",
        keyPapers: [
          { title: "The Entropy Formula for the Ricci Flow and Its Geometric Applications", authors: "Grisha Perelman", year: 2002, note: "彻底解决庞加莱与几何化猜想的里程碑预印本" }
        ],
        externalLinks: [
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["四维流形上 Ricci 流奇点形成与几何手术的完整分类理论"]
      },
      "逆问题": {
        en: "Inverse Problems",
        msc: "35R30",
        summary: "由边界测量或远场散射数据反推 PDE 内部未知系数或几何障碍（如电阻抗断层成像 Calderón 问题与地震波反演），本质面临严重不适定性，需结合微局部分析与正则化稳定恢复。",
        coreObjects: ["Calderón 电阻抗反问题与复几何光学解", "反散射与层析成像（Radon 变换）", "Carleman 估计与条件稳定性", "贝叶斯反演与数据驱动正则化"],
        undergradBridge: "由病态线性方程组、奇异值截断（Tikhonov 正则化）与椭圆边值问题出发。",
        keyPapers: [
          { title: "Inverse Acoustic and Electromagnetic Scattering Theory (4th ed.)", authors: "David Colton, Rainer Kress", year: 2019, note: "反散射与不适定逆问题经典专著" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["带局部边界数据的 Calderón 逆电导率问题在高维一般区域中的全局唯一性"]
      },
      "正则结构理论": {
        en: "Theory of Regularity Structures",
        msc: "60L30",
        summary: "Martin Hairer 创立的局部展开代数框架，用由随机树（模型）索引的广义单项式取代多项式泰勒展开，配合重构定理与 BPHZ 重整化，一举赋予 KPZ、Φ⁴₃ 与随机量子化方程严格解义。",
        coreObjects: ["正则结构三元组 (A, T, G) 与模型（Model）", "Hairer 重构定理（Reconstruction Theorem）", "BPHZ 代数重整化群与 Hopf 代数", "局部次临界性条件"],
        undergradBridge: "把单变量泰勒展开“f(y) ≈ f(x) + f'(x)(y-x)”推广到“以噪声卷积对象为基底”的广义局部近似。",
        keyPapers: [
          { title: "A Theory of Regularity Structures", authors: "Martin Hairer", year: 2014, note: "正则结构奠基论文（Invent. Math.）" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["临界维数（如二维随机 Navier–Stokes / Φ⁴₄ 临界边界）超越局部次临界性的系统重整化框架"]
      },
      "粗路径理论": {
        en: "Rough Path Theory",
        msc: "60L20",
        summary: "由 Terry Lyons 创立的路径级微分方程理论，用路径的迭代积分张量（签名 Signature）补足低正则信号（如布朗运动与分数布朗运动）缺失的二阶信息，使随机微分方程变为关于驱动路径的连续确定性映射。",
        coreObjects: ["Chen 恒等式与路径签名（Path Signature）", "Lyons 扩张定理与受控粗路径（Gubinelli）", "Itô–Lyons 连续解映射", "路径签名在时间序列机器学习中的核特征"],
        undergradBridge: "从黎曼–斯蒂尔杰斯积分与 Young 积分出发，理解为何布朗运动 1/2-Hölder 正则性刚好跨过积分失效临界点。",
        keyPapers: [
          { title: "A Course on Rough Paths (2nd ed.)", authors: "Peter K. Friz, Martin Hairer", year: 2020, note: "从粗路径到正则结构最清晰的现代研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["多维流形与非欧几何上的高阶粗路径特征核理论及大规模神经网络效率优化"]
      },
      "Wasserstein 梯度流": {
        en: "Wasserstein Gradient Flows",
        msc: "49Q22 / 35K",
        summary: "在配备 2-Wasserstein 最优传输度量的概率测度空间（Otto 黎曼微积分）中，将热方程、Fokker–Planck 方程、多孔介质方程与机器学习采样（Langevin/SVGD）统一诠释为自由能泛函的梯度下降流。",
        coreObjects: ["JKO（Jordan–Kinderlehrer–Otto）隐式欧拉格式", "Otto 形式黎曼结构与位移凸性（McCann）", "Bakry–Émery 曲率-维数条件与指数收敛", "扩散生成模型与变分推断的概率流解释"],
        undergradBridge: "将欧氏空间梯度下降 x_{k+1} = argmin { f(x) + ||x - x_k||²/(2τ) } 中的欧氏距离替换为概率分布间的 Wasserstein 距离即得 JKO 格式。",
        keyPapers: [
          { title: "Gradient Flows in Metric Spaces and in the Space of Probability Measures", authors: "L. Ambrosio, N. Gigli, G. Savaré", year: 2008, note: "度量空间与概率测度空间梯度流权威圣经" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "arXiv math.OC", url: "https://arxiv.org/list/math.OC/recent" }
        ],
        openProblems: ["非位移凸能量泛函（如双层网络均值场训练与多峰采样）在 Wasserstein 空间中的定量全局收敛率"]
      },
      "爆破分析": {
        en: "Blow-up Analysis",
        msc: "35B44",
        summary: "精确定量研究非线性抛物、波动、色散与流体偏微分方程解在有限时间内梯度或范数发散到无穷大的机制、精确爆破速率、自相似轮廓与奇点稳定性。",
        coreObjects: ["I 型与 II 型爆破分类", "自相似轮廓与调制分析（Modulation Analysis）", "单调性公式与吹胀极限（Blow-up Limit）", "临界孤立子冒泡（Bubbling）与多泡动力学"],
        undergradBridge: "从最简单的常微分方程 y' = y² 有限时间爆破出发，理解偏微分方程中空间局部能量集中如何放大非线性项。",
        keyPapers: [
          { title: "On the Implosion of a Three Dimensional Compressible Fluid", authors: "F. Merle, P. Raphaël, I. Rodnianski, J. Szeftel", year: 2022, note: "Annals，证明三维可压缩 Euler 与 Navier–Stokes 方程存在光滑初值有限时间爆破的震撼成果" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["三维不可压 Euler/Navier–Stokes 方程是否允许光滑无边初值产生稳定自相似爆破"]
      },
      "KPZ 普适类": {
        en: "KPZ Universality Class",
        msc: "60K35 / 82C22",
        summary: "刻画一维随机界面生长、定向随机聚合物与非对称排斥过程（ASEP）在大尺度下涌现的普适非高斯涨落规律（时间指数 1/3、空间指数 2/3 与 Tracy–Widom 分布），并由 KPZ 不动点与定向景观完全刻画。",
        coreObjects: ["Kardar–Parisi–Zhang 奇异 SPDE", "Tracy–Widom GUE/GOE 极限分布", "KPZ 不动点与 Airy 线系综", "定向景观（Directed Landscape，Dauvergne–Ortmann–Virág）"],
        undergradBridge: "对比独立随机游走的高斯 1/2 标度与带相互作用随机生长界面的 1/3 标度异常涨落。",
        keyPapers: [
          { title: "The KPZ Fixed Point", authors: "Konstantin Matetski, Jeremy Quastel, Daniel Remenik", year: 2021, note: "Acta Mathematica，完整刻画一维 KPZ 普适类极限马尔可夫过程" }
        ],
        externalLinks: [
          { label: "arXiv math.PR", url: "https://arxiv.org/list/math.PR/recent" }
        ],
        openProblems: ["一般非可积局部随机生长模型向 KPZ 不动点收敛的普适性证明，以及二维以上 KPZ 强耦合相的数学刻画"]
      },
      "Navier–Stokes 方程": {
        en: "Navier–Stokes Equations",
        msc: "35Q30",
        summary: "描述粘性不可压与可压缩流体动量守恒与质量守恒的基本偏微分方程组：二维整体光滑适定已完备，三维 Leray 弱解能量不等式与光滑解是否会在有限时间爆破位列千禧年七大数学难题。",
        coreObjects: ["Leray–Hopf 弱解与能量不等式", "Prodi–Serrin / Escauriaza–Seregin–Šverák L^{3,∞} 临界正则准则", "Caffarelli–Kohn–Nirenberg 部分正则性（奇点一维抛物测度为零）", "Buckmaster–Vicol 非唯一弱解凸积分构造与无粘极限"],
        undergradBridge: "由矢量微积分物质导数、不可压无散度条件与热方程耗散项出发，理解非局部压力梯度与非线性对流项的对抗。",
        keyPapers: [
          { title: "Partial Regularity of Suitable Weak Solutions of the Navier–Stokes Equations", authors: "L. Caffarelli, R. Kohn, L. Nirenberg", year: 1982, note: "CPAM，三维 Navier–Stokes 奇点集维数估计的里程碑" }
        ],
        externalLinks: [
          { label: "Clay Millennium · Navier–Stokes", url: "https://www.claymath.org/millennium-problems/navier-stokes-equation/" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["三维不可压 Navier–Stokes 方程任意光滑快速衰减初值是否存在全球光滑解（千禧年难题）"]
      },
      "Ricci 流": {
        en: "Ricci Flow",
        msc: "53E20",
        summary: "Richard Hamilton 引入的黎曼度量抛物演化方程 ∂g/∂t = -2Ric(g)，像热方程抚平温度不均一样均匀化空间曲率，经 Perelman 引入 W-熵、κ-非坍缩与带手术 Ricci 流一举攻克百年庞加莱猜想与三维几何化猜想。",
        coreObjects: ["DeTurck 技巧与短时存在性", "Hamilton 曲率算子捏挤（Pinching）与球面定理（Brendle–Schoen）", "Perelman F/W-熵单调公式与 κ-非坍缩定理", "带手术 Ricci 流、Kähler–Ricci 流与高维奇点模型"],
        undergradBridge: "对比欧氏热方程与黎曼曲率张量的二阶导数主部，直观理解正曲率球面在 Ricci 流下均匀收缩而负曲率区域扩张。",
        keyPapers: [
          { title: "Three-Manifolds with Positive Ricci Curvature", authors: "Richard S. Hamilton", year: 1982, note: "JDG，创立 Ricci 流纲领的开山巨著" }
        ],
        externalLinks: [
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["四维及高维流形上 Ricci 流奇点形成模型（如非坍缩古解）分类与典范无手术奇异流延拓唯一性"]
      },
      "平均曲率流": {
        en: "Mean Curvature Flow",
        msc: "53E10",
        summary: "面积泛函的负梯度演化流 ∂X/∂t = Hν，驱使肥皂膜与嵌入超曲面以最快速率减小面积，围绕 Huisken 单调性公式、白噪/重数一猜想（Bamler–Kleiner 2023 重大突破）与广义水平集/Brakke 弱流蓬勃发展。",
        coreObjects: ["Huisken 单调性公式与自收缩子（Self-Shrinkers）", "Colding–Minicozzi 泛型奇点（仅球面与圆柱颈缩）", "Ilmanen 重数一猜想（Bamler–Kleiner 2023 证明）", "水平集流（Chen–Giga–Goto / Evans–Spruck）与 Brakke 流"],
        undergradBridge: "由二维平面曲线缩短流（任意简单闭曲线在有限时间内先变凸再收缩为圆点）直观切入。",
        keyPapers: [
          { title: "Generic Mean Curvature Flow I: Generic Singularities", authors: "Tobias H. Colding, William P. Minicozzi II", year: 2012, note: "Annals，奠定平均曲率流泛型奇点分类基石" }
        ],
        externalLinks: [
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["高余维平均曲率流奇点结构分类与四维以上泛型初值是否完全避开非柱面奇点"]
      },
      "Boltzmann 方程": {
        en: "Boltzmann Equation",
        msc: "35Q20 / 82C40",
        summary: "介观统计力学的基石方程，描述稀薄气体分子自由输运与二体弹性碰撞的相空间演化，通过 H-定理连接微观可逆牛顿力学与宏观不可逆热力学第二定律及流体力学方程。",
        coreObjects: ["Boltzmann 碰撞算子与 H-定理熵增", "DiPerna–Lions 重整化弱解", "非截断（Non-Cutoff）角奇异碰撞正则化（Gressman–Strain / AMUXY）", "从硬球微观力学向 Boltzmann 方程的严格长时推导（Hilbert 第六问题）"],
        undergradBridge: "结合相空间密度分布、能量动量碰撞守恒律与对数熵泛函凹凸性出发。",
        keyPapers: [
          { title: "A Review of Mathematical Topics in Collisional Kinetic Theory", authors: "Cédric Villani", year: 2002, note: "Boltzmann 与 Landau 碰撞动理学权威综述" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["大初值空间非均匀（非近平衡）Boltzmann 方程经典光滑解整体存在性与唯一性"]
      }
    },
    meta: {
      "椭圆方程": ["Elliptic PDEs", "35J", "主部象征正定的偏微分方程，刻画稳态扩散、弹性平衡与调和场。"],
      "椭圆正则性": ["Elliptic Regularity", "35B65", "从弱解出发逐级提升解的 Sobolev、Hölder 乃至解析光滑度的估计理论。"],
      "非线性椭圆方程": ["Nonlinear Elliptic Equations", "35J60", "涵盖 p-Laplace、Monge–Ampère 与临界指数方程的多解性与奇点分析。"],
      "非线性抛物方程": ["Nonlinear Parabolic Equations", "35K55", "研究反应扩散、Fujita 临界爆破指数与退化抛物方程的长时间渐近与奇点形成。"],
      "非线性波动方程": ["Nonlinear Wave Equations", "35L70", "分析临界/超临界幂次非线性与几何波映照的散射、空条件整体适定与有限时间爆破。"],
      "自由边界椭圆问题": ["Elliptic Free Boundary Problems", "35R35", "界面位置与方程解同时未知的障碍问题、Alt–Caffarelli 极小化与正则性理论。"],
      "热方程": ["Heat Equation", "35K05", "最基本的抛物扩散方程，其热核编码了流形几何与布朗运动转移密度。"],
      "扩散方程": ["Diffusion Equations", "35K55", "描述物质、热量或概率密度沿梯度弥散的线性与非线性演化方程。"],
      "抛物型正则性": ["Parabolic Regularity", "35K10", "建立抛物 Harnack 不等式、Schauder 估计与初始粗糙数据的瞬间光滑化。"],
      "非线性扩散方程": ["Nonlinear Diffusion Equations", "35K55", "研究多孔介质、快速扩散与退化抛物方程的有限传播速度与灭绝现象。"],
      "波动方程": ["Wave Equation", "35L05", "刻画声波、电磁波与引力波传播的双曲方程，满足能量守恒与有限传播速度。"],
      "双曲守恒律": ["Hyperbolic Conservation Laws", "35L65", "质量/动量/能量守恒导致的拟线性一阶方程组，必然产生激波间断与熵选择条件。"],
      "双曲系统": ["Hyperbolic Systems", "35L40", "具有实特征速度与完备特征向量的耦合双曲方程组及其对称双曲适定理论。"],
      "存在性与唯一性": ["Existence and Uniqueness in Nonlinear PDEs", "35A01", "以不动点、紧性、单调算子与能量方法确定初边值问题解的适定时间区间。"],
      "正则性理论": ["Regularity Theory", "35B65", "判定弱解在何时自动光滑，以及潜在奇点集的 Hausdorff 维数上界。"],
      "Schrödinger 方程": ["Schrödinger Equation", "35Q41", "量子力学波函数演化的核心色散方程，其解保持 L² 质量守恒并呈色散展宽。"],
      "KdV 方程": ["Korteweg–de Vries Equation", "35Q53", "浅水孤立波的典型可积色散方程，通过逆散射变换拥有无穷多个守恒量。"],
      "非线性 Schrödinger 方程": ["Nonlinear Schrödinger Equation (NLS)", "35Q55", "光纤与玻色-爱因斯坦凝聚核心模型，展现散射、孤立子与聚焦爆破丰富相图。"],
      "色散估计": ["Dispersive Estimates", "35B45", "定量刻画色散波随时间在 L^∞ 范数下的衰减率及 Strichartz 混合时空界。"],
      "孤立波": ["Solitary Waves", "35C08", "色散展宽与非线性聚焦精确平衡形成的稳定行波与多孤立子弹性碰撞。"],
      "非线性波": ["Nonlinear Waves", "35L70", "研究波动映照、几何波方程与爱因斯坦场方程中的非线性波相互作用。"],
      "Euler 方程": ["Euler Equations", "35Q31", "无粘性理想流体控制方程，关联涡旋动力学、Onsager 反常耗散与三维爆破难题。"],
      "Navier–Stokes 方程": ["Navier–Stokes Equations", "35Q30", "带粘性耗散的不可压与可压缩流体基本方程，三维光滑解整体性为千禧年难题。"],
      "不可压流体": ["Incompressible Fluids", "76D", "满足无散度约束 div u = 0 的流体模型，压力充当拉格朗日乘子实现非局部耦合。"],
      "可压缩流体": ["Compressible Fluids", "76N", "密度随压力演化的气体动力学模型，综合了双曲激波与粘性耗散效应。"],
      "边界层理论": ["Boundary Layer Theory", "76D10", "研究低粘性流体紧贴固壁处剧烈速度梯度过渡层（Prandtl 方程）的稳定性。"],
      "湍流数学理论": ["Mathematical Theory of Turbulence", "76F", "围绕反常能量耗散、Kolmogorov 标度律与不变统计测度建立湍流严格理论。"],
      "自由边界流体问题": ["Free Boundary Fluid Problems", "76B15", "研究水波、涡片与真空边界随流体速度演化的耦合几何 PDE 适定性。"],
      "Boltzmann 方程": ["Boltzmann Equation", "35Q20", "稀薄气体分子二体碰撞的介观动理学方程，以 H-定理揭示宏观时间箭头。"],
      "Vlasov 方程": ["Vlasov Equation", "35Q83", "无碰撞等离子体与星系动力学中的自洽平均场输运方程，呈现 Landau 阻尼现象。"],
      "动理学理论": ["Kinetic Theory", "82C40", "从微观相互作用粒子向介观相空间分布与宏观连续流体方程的多尺度桥梁。"],
      "粒子系统极限": ["Particle System Limits", "82C22", "研究 N→∞ 时微观粒子系统向 Vlasov 平均场或 Boltzmann 动理学方程的严格收敛。"],
      "变分问题": ["Variational Problems", "49J", "在函数空间上极小化积分泛函以刻画物理最小作用量与最优几何形状。"],
      "Euler–Lagrange 方程": ["Euler–Lagrange Equations", "49K05", "泛函一阶变分为零导出的一组必要偏微分方程条件。"],
      "直接变分法": ["Direct Method in the Calculus of Variations", "49J45", "利用强制性与弱下半连续性直接提取极小化序列的弱极限作为解。"],
      "极小曲面": ["Minimal Surfaces", "49Q05", "平均曲率为零的面积临界曲面，研究 Plateau 问题、Bernstein 定理与奇点结构。"],
      "Γ 收敛": ["Gamma-Convergence", "49J45", "保证一族泛函的极小元收敛到极限泛函极小元的变分收敛概念，广泛用于材料相变。"],
      "自由边界变分问题": ["Free Boundary Variational Problems", "49Q10", "由带相变项或容积约束的能量泛函极小化诱导的自由边界正则性研究。"],
      "随机热方程": ["Stochastic Heat Equation", "60H15", "受加性或乘性时空白噪声驱动的热方程，经 Cole–Hopf 变换直接对应 KPZ 方程。"],
      "随机波动方程": ["Stochastic Wave Equation", "60H15", "随机外力或随机介质驱动的双曲波演化及非线性随机波方程重整化理论。"],
      "随机流体方程": ["Stochastic Fluid Equations", "60H15", "加入随机强迫项的二维/三维 Navier–Stokes 方程的不变测度唯一性与遍历性。"],
      "奇异随机偏微分方程": ["Singular Stochastic PDEs", "60L30", "噪声粗糙到使非线性项在经典意义下发散的 SPDE，需借助正则结构或仿控重整化求解。"],
      "几何流": ["Geometric Flows", "53E", "由曲率驱动流形度量或浸入子流形演化的抛物偏微分方程（如 Ricci 流、调和映照热流）。"],
      "Ricci 流": ["Ricci Flow", "53E20", "Hamilton 提出的度量演化方程 ∂g/∂t = -2Ric，经 Perelman 完善成为三维流形分类利器。"],
      "平均曲率流": ["Mean Curvature Flow", "53E10", "面积泛函的 L² 梯度流，推动超曲面沿平均曲率法向量方向收缩并形成颈缩奇点。"],
      "极小曲面方程": ["Minimal Surface Equation", "35J93", "图形极小曲面满足的拟线性散度型椭圆 PDE，在维数 8 出现 Simons 锥奇点跃变。"],
      "几何演化方程": ["Geometric Evolution Equations", "53E", "涵盖 Yamabe 流、Kähler–Ricci 流与 Willmore 流等曲率驱动几何 PDE。"],
      "参数识别": ["Parameter Identification", "35R30", "由观测数据反演分布参数系统内部未知扩散率、波速或源项的稳定性与算法。"],
      "系数反演": ["Coefficient Inversion", "35R30", "从边界 Dirichlet-to-Neumann 映射唯一重构偏微分算子内部空间变化系数。"],
      "边界测量问题": ["Boundary Measurement Problems", "35R30", "研究仅在区域边界局部施加激励并采集响应时反问题的可辨识性与对数稳定性。"],
      "PDE 约束优化": ["PDE-Constrained Optimization", "49J20", "状态变量受偏微分方程约束的最优控制、形状优化与拓扑设计理论与伴随算法。"],
      "热核估计": ["Heat Kernel Estimates", "35K08", "高斯上下界、对角衰减与梯度估计将热扩散行为精确翻译为流形曲率与体积增长信息。"],
      "Ricci 流的奇性形成": ["Singularity Formation in Ricci Flow", "53E20", "借助 Perelman κ-非坍缩定理与吹胀极限分类 Ricci 流高曲率奇点的局部模型（如 Bryant 孤立子与颈缩）。"]
    }
  };
})();

Object.assign(window.AtlasResearchShards.R07.entries, {
  "椭圆方程": {
    "en": "Elliptic Equations",
    "msc": "35J05",
    "summary": "以实的正定主符号刻画椭圆性，常用能量或最大值原理连接边界数据、解的唯一性与正则性。",
    "coreObjects": [
      "Laplace 算子",
      "椭圆矩阵主部",
      "能量法",
      "Dirichlet 问题"
    ],
    "undergradBridge": "先判二阶主部，再用 Poisson 方程练习从点态到弱形式的转换，明确边值与源的角色。",
    "keyPapers": [
      {
        "title": "Introduction to Partial Differential Equations",
        "authors": "Jared Speck",
        "year": 2011,
        "url": "https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/pages/lecture-notes/",
        "note": "该课程从 Laplace 方程讲起，区分经典解表示与先验估计。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "系数矩阵在某处失去统一正定下界时，哪一步不能再用以控制梯度的 L² 范数？"
    ]
  },
  "热方程": {
    "en": "Heat Equation",
    "msc": "35K05",
    "summary": "抛物型扩散的原型。基本解给正时间卷积、最大值原理与平滑效应；有边界时传播由区域和边界决定。",
    "coreObjects": [
      "热核",
      "最大值原理",
      "能量耗散",
      "谱展开"
    ],
    "undergradBridge": "先比较热核的单位质量和高斯方差，再联系布朗运动增量的正态密度。",
    "keyPapers": [
      {
        "title": "Introduction to Partial Differential Equations",
        "authors": "Jared Speck",
        "year": 2011,
        "url": "https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/pages/lecture-notes/",
        "note": "比较热核解公式与极值原理的不同用途。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "同一有界阶跃初值，波动与热演化分别会保留或消去怎样的边界特征？"
    ]
  },
  "波动方程": {
    "en": "Wave Equation",
    "msc": "35L05",
    "summary": "双曲方程的基本模型。其特征速度规定信息可达区；能量通量可处理有强迫项或边界反射的问题。",
    "coreObjects": [
      "d’Alembert 公式",
      "依赖域",
      "能量通量",
      "反射边界"
    ],
    "undergradBridge": "从两支行波的代数分解推导有限传播，再通过能量法进入多维和非平凡边界。",
    "keyPapers": [
      {
        "title": "Introduction to Partial Differential Equations",
        "authors": "Jared Speck",
        "year": 2011,
        "url": "https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/pages/lecture-notes/",
        "note": "讲义将传播速度、能量和初边值问题并列讨论。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "若源项只在某个小时间窗和空间区间出现，怎样用反向特征锥判断观察点能否收到信号？"
    ]
  }
});


// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R07.seminars = [
  ["椭圆正则性","椭圆型方程","弱解","内部估计","右端更光滑时内部能增加几阶导数？"],
  ["非线性椭圆方程","椭圆型方程","比较原理","黏性解","不可微的接触点怎样用测试函数代替？"],
  ["自由边界椭圆问题","椭圆型方程","障碍函数","接触集","解脱离障碍时满足什么方程？"],
  ["扩散方程","抛物型方程","热核","尺度","时间加倍后典型扩散距离如何变？"],
  ["抛物型正则性","抛物型方程","抛物柱","时间光滑度","空间两阶为何对应时间一阶？"],
  ["非线性扩散方程","抛物型方程","多孔介质方程","支集","退化扩散怎样导致有限传播？"],
  ["双曲守恒律","双曲型方程","通量","熵条件","相同初值的弱解如何被熵条件筛选？"],
  ["双曲系统","双曲型方程","特征速度","特征场","通量雅可比的实谱为何关系到传播方向？"],
  ["非线性抛物方程","非线性偏微分方程","反应项","爆破","常数初值如何把爆破问题化成常微分方程？"],
  ["非线性波动方程","非线性偏微分方程","临界幂","能量","缩放方程时什么指数保持能量？"],
  ["存在性与唯一性","非线性偏微分方程","不动点","先验估计","局部解能否延拓取决于哪种范数控制？"],
  ["正则性理论","非线性偏微分方程","弱导数","提升估计","如何把一阶控制迭代为更高阶正则性？"],
  ["Schrödinger 方程","色散方程","自由传播子","相位","不同波数为何具有不同的群速度？"],
  ["KdV 方程","色散方程","行波","色散项","孤立波的峰值与速度怎样关联？"],
  ["非线性 Schrödinger 方程","色散方程","质量守恒","聚焦非线性","改变非线性符号会怎样改变能量下界？"],
  ["色散估计","色散方程","振荡核","时间衰减","空间维数如何进入点态衰减率？"],
  ["孤立波","色散方程","孤立子","轨道稳定性","估计形状误差为何需要允许平移？"],
  ["非线性波","色散方程","波相互作用","共振","两种波何时持续强化同一模态？"],
  ["Euler 方程","流体力学数学理论","涡量","环量","二维无黏流中的涡量如何随质点移动？"],
  ["不可压流体","流体力学数学理论","散度约束","压力","对动量方程取散度如何确定压力？"],
  ["可压缩流体","流体力学数学理论","密度","声速","线性化后密度扰动怎样传播？"],
  ["边界层理论","流体力学数学理论","无滑移边界","黏性尺度","小黏性为何仍可能产生大的近壁梯度？"],
  ["湍流数学理论","流体力学数学理论","能谱","结构函数","不同尺度的速度增量如何检验标度假设？"],
  ["自由边界流体问题","流体力学数学理论","运动界面","运动学条件","界面速度与流体速度哪部分必须相同？"],
  ["Vlasov 方程","动理学方程","分布函数","自洽场","给定位势后如何沿相空间特征线恢复密度？"],
  ["动理学理论","动理学方程","速度矩","矩封闭","取速度矩为何会不断引入高阶矩？"],
  ["粒子系统极限","动理学方程","经验测度","平均场","粒子数增大时相互作用强度应怎样缩放？"],
  ["变分问题","变分法","泛函","容许类","改变边界条件为何会改变极小值？"],
  ["Euler–Lagrange 方程","变分法","紧支变分","一阶变分","分部积分怎样将极值条件变成微分方程？"],
  ["直接变分法","变分法","强制性","弱下半连续性","怎样确保极小化序列的极限仍达下确界？"],
  ["极小曲面","变分法","平均曲率","面积变分","法向扰动下的一阶面积变化怎样决定驻点？"],
  ["Γ 收敛","变分法","下极限不等式","恢复列","仅有逐点收敛为何不能保证极小值收敛？"],
  ["自由边界变分问题","变分法","相区","边界变分","允许区域自身变化会增加什么边界条件？"],
  ["随机热方程","随机偏微分方程","随机卷积","白噪声","热核平方可积性如何限制空间维数？"],
  ["随机波动方程","随机偏微分方程","随机强迫","光锥","观察点的协方差如何依赖两个反向锥的重叠？"],
  ["随机流体方程","随机偏微分方程","随机外力","不变测度","能量注入与耗散如何在统计意义下平衡？"],
  ["奇异随机偏微分方程","随机偏微分方程","分布乘积","重整化","平滑噪声再去截断时哪种乘积会发散？"],
  ["几何流","几何偏微分方程","曲率","尺度归一","收缩圆在合适重标度后能否保持形状？"],
  ["极小曲面方程","几何偏微分方程","面积泛函","图像散度","零平均曲率如何写成散度方程？"],
  ["几何演化方程","几何偏微分方程","法向速度","重参数化","切向速度是否改变运动曲面的几何像？"],
  ["参数识别","逆问题","观测算子","可辨识性","不同参数如何给出相同的观测？"],
  ["系数反演","逆问题","导率","边界响应","哪些坐标变换会保留边界数据？"],
  ["边界测量问题","逆问题","Dirichlet 数据","Neumann 数据","只允许部分边界测量会丢掉哪些信息？"],
  ["PDE 约束优化","逆问题","伴随方程","控制梯度","怎样减少计算目标函数导数所需的正向求解？"],
  ["热核估计","热方程","高斯上界","在对角衰减","欧氏热核的时间幂次如何反映维数？"],
  ["Ricci 流的奇性形成","Ricci 流","曲率爆破","抛物缩放","选定最大曲率点后怎样归一化观察奇性？"]
];

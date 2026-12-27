(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R06 = {
    galaxy: "R06",
    entries: {
      "调和分析与泛函分析": {
        en: "Harmonic and Functional Analysis",
        msc: "42-XX / 46-XX / 47-XX",
        summary: "以频率分解、算子谱理论、无穷维函数空间几何与微局部分析构筑现代分析核心骨架，当今前沿涵盖傅里叶解耦（Decoupling）、奇异积分、非交换算子代数与微局部奇性传播。",
        coreObjects: ["Calderón–Zygmund 奇异积分与解耦理论", "Banach/Hilbert 空间与算子谱", "C* 与 von Neumann 算子代数", "伪微分算子与微局部分析"],
        undergradBridge: "由《数学分析》傅里叶级数和《泛函分析》四大基本定理、自伴算子谱半径出发，直通现代调和估计与算子代数。",
        keyPapers: [
          { title: "Harmonic Analysis: Real-Variable Methods, Orthogonality, and Oscillatory Integrals", authors: "Elias M. Stein", year: 1993, note: "现代实变调和分析最经典大师专著" },
          { title: "Functional Analysis (2nd ed.)", authors: "Walter Rudin", year: 1991, note: "局部凸空间、广义函数与 Banach 代数经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.FA (Functional Analysis)", url: "https://arxiv.org/list/math.FA/recent" },
          { label: "arXiv math.CA (Harmonic Analysis)", url: "https://arxiv.org/list/math.CA/recent" },
          { label: "arXiv math.OA (Operator Algebras)", url: "https://arxiv.org/list/math.OA/recent" }
        ],
        openProblems: ["三维及高维 Fourier 限制猜想与 Kakeya 猜想", "一般无限维 Banach 空间与算子代数中的不变子空间与自由群因子同构问题"]
      },
      "调和分析": {
        en: "Harmonic Analysis",
        msc: "42-XX",
        summary: "把函数分解为频率波包与多尺度小波，通过极大函数、奇异积分、振荡积分与 Bourgain–Demeter 解耦理论求解色散 PDE、数论 Vinogradov 均值定理与几何测度问题。",
        coreObjects: ["Hardy–Littlewood 极大函数", "Calderón–Zygmund 奇异积分算子", "Fourier 限制与 Bochner–Riesz 问题", "ℓ² 解耦定理（Bourgain–Demeter）"],
        undergradBridge: "以《数学分析》傅里叶级数、Riemann–Lebesgue 引理与 Plancherel 恒等式为起点，进入 Lp 空间上的算子有界性估计。",
        keyPapers: [
          { title: "The Proof of the l² Decoupling Conjecture", authors: "Jean Bourgain, Ciprian Demeter", year: 2015, note: "Annals of Mathematics，解决解耦猜想并顺带攻克 Vinogradov 均值定理的里程碑" }
        ],
        externalLinks: [
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" }
        ],
        openProblems: ["三维及以上维数的 Fourier 限制猜想与 Bochner–Riesz 猜想"]
      },
      "泛函分析": {
        en: "Functional Analysis",
        msc: "46-XX / 47-XX",
        summary: "研究无穷维拓扑向量空间、对偶性与线性/非线性算子，其弱紧性、Hahn–Banach 延拓与谱理论是现代偏微分方程、优化与量子力学的标准底层语言。",
        coreObjects: ["Hahn–Banach、开映射与一致有界原理", "弱拓扑、弱*紧性与自反 Banach 空间", "紧算子 Fredholm 理论与自伴算子谱分解", "局部 Banach 空间几何与等距嵌入"],
        undergradBridge: "直接衔接本科《泛函分析》度量完备性、Banach/Hilbert 空间与共鸣定理，扩展到分布理论（广义函数）与无界自伴算子。",
        keyPapers: [
          { title: "Functional Analysis, Sobolev Spaces and Partial Differential Equations", authors: "Haim Brezis", year: 2011, note: "贯通泛函分析与 PDE 的极佳研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv math.FA", url: "https://arxiv.org/list/math.FA/recent" }
        ],
        openProblems: ["复可分 Hilbert 空间上每个有界线性算子是否都存在非平凡闭不变子空间（不变子空间问题）"]
      },
      "算子代数": {
        en: "Operator Algebras",
        msc: "46L",
        summary: "研究 Hilbert 空间上有界算子的范数闭自伴子代数（C* 代数）与弱算子闭子代数（von Neumann 代数），在子因子理论、自由概率、非交换几何与量子信息（MIP*=RE 推翻 Connes 嵌入猜想）中居于核心。",
        coreObjects: ["GNS 构造与 Elliott C* 代数分类纲领", "von Neumann 因子分类（I/II/III 型）", "Jones 子因子与平面代数", "Popa 变形-刚性理论与自由群因子"],
        undergradBridge: "由 Hilbert 空间伴随算子、谱定理与矩阵代数出发，领会“把拓扑空间/测度空间非交换化”。",
        keyPapers: [
          { title: "Operator Algebras and Quantum Statistical Mechanics", authors: "Ola Bratteli, Derek W. Robinson", year: 1987, note: "算子代数与量子统计物理经典名著" }
        ],
        externalLinks: [
          { label: "arXiv math.OA", url: "https://arxiv.org/list/math.OA/recent" }
        ],
        openProblems: ["自由群因子同构问题：L(F₂) 与 L(F₃) 是否同构？"]
      },
      "逼近理论": {
        en: "Approximation Theory",
        msc: "41-XX",
        summary: "研究用多项式、有理函数、样条与深度神经网络高效逼近复杂函数类的极限收敛速率（Jackson/Bernstein 定理、Kolmogorov n-宽度与非线性稀疏逼近）。",
        coreObjects: ["Weierstrass 与 Chebyshev 最佳一致逼近", "样条函数与正交多项式展开", "有理逼近（AAA 算法）与压缩稀疏字典", "神经网络逼近速率与维度灾难突破"],
        undergradBridge: "从《数值分析》拉格朗日插值、切比雪夫节点与三次样条收敛估计直接进入函数类逼近宽度分析。",
        keyPapers: [
          { title: "Approximation Theory and Approximation Practice", authors: "Lloyd N. Trefethen", year: 2019, note: "兼顾严谨定理与 Chebfun 计算实践的绝佳现代教材" }
        ],
        externalLinks: [
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" },
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["高维 Barron/Besov 类函数在深层残差网络与 Transformer 下的尖锐非线性逼近下界"]
      },
      "特殊函数": {
        en: "Special Functions",
        msc: "33-XX",
        summary: "研究正交多项式、超几何函数、Bessel/Gamma 函数及 q-模拟与 Painlevé 超越函数，它们在可积系统、随机矩阵通用核、组合恒等式与数学物理边值问题中反复现身。",
        coreObjects: ["经典正交多项式与 Askey 分类表", "Gauss 与广义超几何函数", "Riemann–Hilbert 渐近分析法", "q-超几何函数与椭圆特殊函数"],
        undergradBridge: "从 Gamma 函数、Euler 贝塔积分、勒让德多项式三项递推与二阶常微分方程级数解起步。",
        keyPapers: [
          { title: "Special Functions", authors: "G. E. Andrews, R. Askey, R. Roy", year: 1999, note: "特殊函数与正交多项式百科式权威教材" }
        ],
        externalLinks: [
          { label: "NIST Digital Library of Mathematical Functions (DLMF)", url: "https://dlmf.nist.gov/" },
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" }
        ],
        openProblems: ["多元正交多项式与非阿贝尔 Painlevé 方程连接公式的统一渐近理论"]
      },
      "微局部分析": {
        en: "Microlocal Analysis",
        msc: "35A27 / 58J40",
        summary: "同时在空间位置与频率方向（余切丛相空间）局部分析广义函数的奇性，通过伪微分算子、Fourier 积分算子与波前集刻画双曲波奇性传播与量子-经典对应。",
        coreObjects: ["伪微分算子与主象征（Principal Symbol）", "Hörmander 波前集（Wave Front Set）", "Fourier 积分算子（FIO）", "半经典分析与量子遍历性"],
        undergradBridge: "在熟悉傅里叶变换把微分变乘法的性质与分部积分驻相法后，将常系数乘子推广为空间依赖的相空间象征。",
        keyPapers: [
          { title: "The Analysis of Linear Partial Differential Operators I–IV", authors: "Lars Hörmander", year: 1983, note: "微局部分析与线性 PDE 领域的里程碑巨著" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "arXiv math.SP", url: "https://arxiv.org/list/math.SP/recent" }
        ],
        openProblems: ["负曲率流形上高能 Laplace 特征函数的量子唯一遍历性猜想（QUE）"]
      },
      "解耦理论": {
        en: "Decoupling Theory",
        msc: "42B15",
        summary: "研究傅里叶支集位于弯曲超曲面（抛物面、圆锥、矩曲线）邻域内的函数如何通过波包分解获得几乎正交的 Lp 范数界，十年内接连攻克了数论中的 Vinogradov 均值猜想与色散 PDE 局部光滑估计。",
        coreObjects: ["波包分解与多线性 Kakeya 估计", "Bourgain–Demeter ℓ² 解耦定理", "抛物面与矩曲线解耦", "指数和均值与离散限制估计"],
        undergradBridge: "从一维 Plancherel 正交性出发，思考“当频率被限制在弯曲抛物面上时，非 L² 空间（p>2）是否仍能保持近正交性”。",
        keyPapers: [
          { title: "The Proof of the l² Decoupling Conjecture", authors: "Jean Bourgain, Ciprian Demeter", year: 2015, note: "解耦理论奠基突破" }
        ],
        externalLinks: [
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" }
        ],
        openProblems: ["小帽解耦（Small Cap Decoupling）的尖锐常数与一般高余维流形解耦分类"]
      },
      "极大函数理论": {
        en: "Maximal Function Theory",
        msc: "42B25",
        summary: "以 Hardy–Littlewood 极大算子与球面/方向极大算子控制局部平均行为，构成实分析逐点收敛、奇异积分加权不等式与 Kakeya 几何估计的核心引擎。",
        coreObjects: ["Hardy–Littlewood 极大算子与弱 (1,1) 估计", "Vitali 覆盖引理与 Calderón–Zygmund 分解", "Muckenhoupt A_p 加权理论", "Stein 球面极大算子与 Kakeya 极大算子"],
        undergradBridge: "由微积分基本定理的 Lebesgue 微分点推广出发，理解控制极大函数有界性即能一举证明几乎处处收敛。",
        keyPapers: [
          { title: "Classical and Modern Fourier Analysis", authors: "Loukas Grafakos", year: 2014, note: "GTM 249/250，极大函数与奇异积分详尽教材" }
        ],
        externalLinks: [
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" }
        ],
        openProblems: ["三维及高维 Kakeya 极大函数猜想的最优 Lp 界"]
      },
      "谱理论": {
        en: "Spectral Theory",
        msc: "47A10 / 47B",
        summary: "把有限维矩阵特征值推广为无穷维有界与无界算子的点谱、连续谱与剩余谱，并借助自伴算子谱测度定理统一量子力学、随机 Schrödinger 算子安德森局部化与散射理论。",
        coreObjects: ["预解集与谱半径公式", "无界自伴算子谱定理与 Stone 群", "离散谱、本质谱与 Weyl 定理", "随机/准周期 Schrödinger 算子（Cantor 谱）"],
        undergradBridge: "由《高等代数》特征值/自伴矩阵谱分解和《泛函分析》谱半径与连续谱直接进入无界算子域分析。",
        keyPapers: [
          { title: "Methods of Modern Mathematical Physics I–IV", authors: "Michael Reed, Barry Simon", year: 1980, note: "算子谱理论与数学物理四卷本永恒经典" }
        ],
        externalLinks: [
          { label: "arXiv math.SP (Spectral Theory)", url: "https://arxiv.org/list/math.SP/recent" }
        ],
        openProblems: ["三维及以上维数随机 Schrödinger 算子的延展态存在性（金属-绝缘体安德森相变严格证明）"]
      },
      "多尺度分析": {
        en: "Multiscale Analysis",
        msc: "42C40 / 35B27",
        summary: "结合小波多分辨分析、周期/随机均匀化（Homogenization）与重整化群思想，在不同空间与频率尺度间提取宏观有效方程与稀疏特征表达。",
        coreObjects: ["Mallat 多分辨分析与正交小波基", "周期与定量随机均匀化", "多尺度有限元与异质多尺度方法（HMM）", "散射变换与多尺度特征提取"],
        undergradBridge: "从离散傅里叶变换与两尺度小波滤波器组出发，对比全局频率与局部分辨率表示的优劣。",
        keyPapers: [
          { title: "A Wavelet Tour of Signal Processing (3rd ed.)", authors: "Stéphane Mallat", year: 2009, note: "小波与多尺度稀疏表示领域最经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "arXiv math.NA", url: "https://arxiv.org/list/math.NA/recent" }
        ],
        openProblems: ["非遍历强非均匀介质与非线性多尺度材料的定量均匀化误差最优阶"]
      },
      "调和分析与数论": {
        en: "Harmonic Analysis and Number Theory",
        msc: "42A / 11L",
        summary: "以离散圆法、指数和、高阶 Gowers 范数与傅里叶解耦在整数分布和频率振荡之间架桥，催生了 Vinogradov 均值定理与离散算子遍历定理等里程碑。",
        coreObjects: ["Weyl 指数和与等分布定理", "离散球面平均与 Bourgain 算术遍历定理", "局部域与阿代尔群上的 Tate 傅里叶分析", "解耦在丢番图计数中的应用"],
        undergradBridge: "由有限循环群上的离散傅里叶变换（字符正交性）与三角和相消估计出发。",
        keyPapers: [
          { title: "Fourier Analysis on Number Fields", authors: "Dinakar Ramakrishnan, Robert J. Valenza", year: 1999, note: "GTM 186，系统讲解局部紧群调和分析与 Tate 论文" }
        ],
        externalLinks: [
          { label: "arXiv math.NT", url: "https://arxiv.org/list/math.NT/recent" },
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" }
        ],
        openProblems: ["离散球面平均与稀疏算术序列上遍历极值算子的尖锐 Lp 范围"]
      },
      "Fourier 限制问题": {
        en: "Fourier Restriction Problem",
        msc: "42B10",
        summary: "Stein 提出的现代调和分析灯塔问题：当曲面具非零高斯曲率（如球面、抛物面）时，即使 f 仅属于 Lᵖ（p>1），其傅里叶变换竟仍能良定地限制到零测曲面上，其攻关不断催生多线性估计、多项式分割与解耦理论。",
        coreObjects: ["Stein–Tomas L² 限制定理", "双线性与 Bennett–Carbery–Tao 多线性 Kakeya/限制定理", "Guth 多项式分割法（Polynomial Partitioning）", "与 Kakeya 猜想及色散 PDE Strichartz 估计的等价链"],
        undergradBridge: "由一维 Riemann–Lebesgue 引理（L¹ 变换连续）思考“为什么对 L² 函数按单点取值无意义，但限制在弯曲球面上却有意义”。",
        keyPapers: [
          { title: "A Restriction Estimate Using Polynomial Partitioning", authors: "Larry Guth", year: 2016, note: "JAMS，以代数几何多项式分割大幅推进三维限制猜想的突破论文" }
        ],
        externalLinks: [
          { label: "arXiv math.CA", url: "https://arxiv.org/list/math.CA/recent" }
        ],
        openProblems: ["三维及高维欧氏空间抛物面与球面的完整 Fourier 限制猜想与 Kakeya 维数猜想"]
      },
      "C* 代数": {
        en: "C*-Algebras",
        msc: "46L05",
        summary: "满足 C* 恒等式 ||a*a|| = ||a||² 的完备对合 Banach 代数，经 Gelfand–Naimark 定理成为“非交换局部紧拓扑空间”，近期 Elliott 核单 C* 代数 K 理论分类纲领在广义情形取得宏伟闭环。",
        coreObjects: ["Gelfand–Naimark 与 GNS 表示定理", "核 C* 代数、顺从性与精确性", "C* 代数 K 理论、迹单纯形与 Elliott 分类定理", "Cuntz–Krieger 与图 C* 代数"],
        undergradBridge: "由紧空间连续函数环 C(X) 与矩阵共轭转置谱范数出发，把拓扑性质翻译为代数性质。",
        keyPapers: [
          { title: "C*-Algebras by Example", authors: "Kenneth R. Davidson", year: 1996, note: "例子极其丰富清晰的 C* 代数研究生经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.OA", url: "https://arxiv.org/list/math.OA/recent" }
        ],
        openProblems: ["Toms–Winter 正则性猜想剩余方向以及非核（如约化群 C* 代数）的刚性与分类结构"]
      },
      "von Neumann 代数": {
        en: "von Neumann Algebras",
        msc: "46L10",
        summary: "Hilbert 空间上对偶等价于“双换位子闭”的算子代数（即非交换测度空间），Murray–von Neumann、Connes 因子分类、Jones 子因子与 Popa 变形-刚性理论构筑了当代算子代数的宏伟殿堂。",
        coreObjects: ["Murray–von Neumann I/II₁/II_∞/III 型因子分类", "Tomita–Takesaki 模理论与 Connes III 型分类", "Jones 指标定理与子因子平面代数", "Popa 变形-刚性（Deformation/Rigidity）理论与 W*-超刚性"],
        undergradBridge: "把 L^∞(X, μ) 作为乘法算子嵌入 L²(X, μ) 的交换例子推广到非交换群 von Neumann 代数 L(G)。",
        keyPapers: [
          { title: "Classification of Injective Factors", authors: "Alain Connes", year: 1976, note: "Annals，奠定菲尔兹奖成就的算子代数里程碑" }
        ],
        externalLinks: [
          { label: "arXiv math.OA", url: "https://arxiv.org/list/math.OA/recent" }
        ],
        openProblems: ["自由群因子同构问题（L(F₂) ≅ L(F₃) 否？）与 MIP*=RE 推翻 Connes 嵌入猜想后的 II₁ 因子结构重绘"]
      }
    },
    meta: {
      "Fourier 分析": ["Fourier Analysis", "42A", "研究周期与非周期函数的傅里叶级数收敛、乘子与频率空间刻画。"],
      "Fourier 限制问题": ["Fourier Restriction Problem", "42B10", "探讨在哪些 Lp 空间中可以将函数的傅里叶变换良定地限制到弯曲超曲面上。"],
      "小波分析": ["Wavelet Analysis", "42C40", "利用伸缩和平移生成的局部化基函数实现信号与图像的时频多尺度分解。"],
      "奇异积分算子": ["Singular Integral Operators", "42B20", "研究卷积核在原点具临界奇性的主值积分算子（如 Hilbert 与 Riesz 变换）的 Lp 有界性。"],
      "Calderón–Zygmund 理论": ["Calderón–Zygmund Theory", "42B20", "以好-坏分解与弱 (1,1) 插值证明广义奇异积分在 Lp 空间有界的核心框架。"],
      "调和分析中的几何方法": ["Geometric Methods in Harmonic Analysis", "42B10", "通过 Kakeya 管、入射几何与多项式分割方法攻克振荡积分与限制估计难题。"],
      "局部凸空间": ["Locally Convex Spaces", "46A03", "由半范数族生成拓扑的向量空间（含 Fréchet 空间与测试函数空间），支撑广义函数论。"],
      "弱拓扑": ["Weak Topologies", "46A20", "由连续线性泛函诱导的粗拓扑，凭 Banach–Alaoglu 定理提供无穷维紧性替代方案。"],
      "拓扑向量空间的对偶空间": ["Continuous Dual Space", "46A20", "拓扑向量空间上全体连续线性泛函组成的空间及其双对偶自反性结构。"],
      "紧算子": ["Compact Operators", "47B07", "将有界集映入相对紧集的线性算子，具有类似有限维矩阵的离散谱与 Fredholm 择一性。"],
      "算子理论": ["Operator Theory", "47A", "研究 Banach/Hilbert 空间上线性与非线性算子的谱、泛函演算、扩张与微扰。"],
      "Banach 代数": ["Banach Algebras", "46H", "完备赋范结合代数，通过 Gelfand 变换将交换 Banach 代数实现为紧空间上的连续函数。"],
      "C* 代数": ["C*-Algebras", "46L05", "满足 ||a*a|| = ||a||² 的对合 Banach 代数，构成非交换拓扑与量子力学可观测量框架。"],
      "von Neumann 代数": ["von Neumann Algebras", "46L10", "Hilbert 空间上含单位元且关于强/弱算子拓扑闭的自伴代数，即非交换测度论。"],
      "算子空间": ["Operator Spaces", "46L07", "赋予全矩阵范数序列的 Banach 空间（量子泛函分析），研究完全有界映射。"],
      "非交换调和分析": ["Noncommutative Harmonic Analysis", "43A", "将傅里叶变换、乘子与奇异积分推广至非交换局部紧群与量子群之上。"],
      "多项式逼近": ["Polynomial Approximation", "41A10", "研究连续与光滑函数被代数/三角多项式最佳逼近的误差速率与切比雪夫交错准则。"],
      "最佳逼近": ["Best Approximation", "41A50", "在赋范空间子集中寻找距离目标元最近的投影元及其存在唯一性（Chebyshev 集）。"],
      "样条函数": ["Spline Functions", "41A15", "在节点处保持高阶光滑连接的分段多项式，兼顾高逼近精度与局部计算稳定性。"],
      "正交多项式": ["Orthogonal Polynomials", "33C45", "关于权测度正交的多项式族，满足三项递推并广泛应用于高斯求积与随机矩阵。"],
      "逼近误差理论": ["Approximation Error Theory", "41A25", "用连续模、K-泛函与 Besov 光滑度精确刻画不同逼近格式的渐近收敛阶。"],
      "逼近与数值分析的联系": ["Approximation and Numerical Analysis", "41A / 65D", "将理论逼近误差转化为稳定的插值、求积与谱微分数值算法。"],
      "超几何函数": ["Hypergeometric Functions", "33C", "由级数系数比为下标有理函数定义的一大类特殊函数，囊括初等函数与经典正交多项式。"],
      "Bessel 函数": ["Bessel Functions", "33C10", "圆柱对称波动、热传导与球面傅里叶变换中自然出现的二阶常微分方程解族。"],
      "Gamma 函数": ["Gamma Function", "33B15", "将阶乘解析延拓至复平面的亚纯函数，连接分数阶微积分、球体积与 ζ 函数函数方程。"],
      "特殊函数的渐近分析": ["Asymptotics of Special Functions", "33C / 41A60", "利用最速下降法、WKB 与 Riemann–Hilbert 方法提取大参数下精确渐近展开。"],
      "伪微分算子": ["Pseudodifferential Operators", "35S05", "把微分算子的多项式象征推广为一般相空间光滑象征，实现椭圆算子拟逆构造。"],
      "Fourier 积分算子": ["Fourier Integral Operators", "35S30", "具有非线性相位函数的振荡积分算子，用于显式传播双曲偏微分方程的波前奇性。"],
      "波前集": ["Wave Front Set", "35A18", "在余切丛中同时精确定位广义函数的奇点位置及其高频振荡方向。"],
      "微局部椭圆性": ["Microlocal Ellipticity", "35A27", "在相空间象征非零方向上局部恢复分布解的光滑性正则估计。"],
      "奇性传播": ["Propagation of Singularities", "35A27", "在实主型算子的方程中，右端光滑处解的波前集沿主符号的 Hamilton 双特征线传播。"],
      "球面上的限制估计": ["Restriction Estimates for the Sphere", "42B10", "Stein–Tomas 定理及后续多线性改进，刻画球面傅里叶限制算子的精确 Lp–Lq 映射界。"]
    }
  };
})();

Object.assign(window.AtlasResearchShards.R06.entries, {
  "Banach 空间": {
    "en": "Banach Spaces",
    "msc": "46B20",
    "summary": "在完备范数空间中研究有界、紧或闭线性算子。完备性同时支撑 Baire 型结构定理和算子级数的收敛。",
    "coreObjects": [
      "完备范数",
      "对偶空间",
      "开映射",
      "一致有界原理"
    ],
    "undergradBridge": "从矩阵作用的范数估计开始，比较有限维自动连续的事实与无穷维需单独控制的条件。",
    "keyPapers": [
      {
        "title": "Real Analysis: Measure Theory, Integration, and Hilbert Spaces",
        "authors": "Elias M. Stein、Rami Shakarchi",
        "year": 2005,
        "url": "https://press.princeton.edu/books/ebook/9781400835560/real-analysis",
        "note": "从积分函数空间的构造看到完备性如何依赖收敛定理。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "对同一个多项式列比较上确界范数与积分范数，在哪种完备空间里可以取极限？"
    ]
  },
  "Hilbert 空间": {
    "en": "Hilbert Spaces",
    "msc": "46C05",
    "summary": "完备内积空间把勾股分解扩展到函数。投影、正交展开和自伴谱为逼近或求解提供可检验的误差分解。",
    "coreObjects": [
      "完备内积",
      "正交投影",
      "Riesz 表示",
      "自伴算子"
    ],
    "undergradBridge": "从线性代数的正交基过渡到 L²。讨论无限级展开须额外证明完备性、收敛及基的稠密性。",
    "keyPapers": [
      {
        "title": "Real Analysis: Measure Theory, Integration, and Hilbert Spaces",
        "authors": "Elias M. Stein、Rami Shakarchi",
        "year": 2005,
        "url": "https://press.princeton.edu/books/ebook/9781400835560/real-analysis",
        "note": "Hilbert 空间章节将正交方法从有限维推广到无限维。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "同一个函数分别投影到一次、二次多项式空间，平方误差如何由新增正交方向来衡量？"
    ]
  },
  "Fourier 变换": {
    "en": "Fourier Transform",
    "msc": "42A38",
    "summary": "把欧氏空间上的卷积变成频率乘法，并通过 Plancherel 等式延拓到平方可积空间；点态表示和 L² 表示的适用范围不同。",
    "coreObjects": [
      "积分变换",
      "卷积",
      "Plancherel 恒等式",
      "分布变换"
    ],
    "undergradBridge": "从三角级数的离散频率出发，换到整条实线的连续频率，再用 L² 结构处理不能绝对积分的函数。",
    "keyPapers": [
      {
        "title": "Measure and Integration",
        "authors": "Jeff Viaclovsky",
        "year": 2003,
        "url": "https://ocw.mit.edu/courses/18-125-measure-and-integration-fall-2003/pages/lecture-notes/",
        "note": "讲义包含卷积及 Fourier 变换的积分框架。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "把 Gaussian 核卷积改写为频率乘法后，为什么热演化会比低频更快消去高频？"
    ]
  }
});


// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R06.seminars = [
  ["Fourier 分析","调和分析","频率","傅里叶系数","平移信号会改变哪些系数的模？"],
  ["小波分析","调和分析","母小波","消失矩","消失矩为什么能滤掉低阶趋势？"],
  ["奇异积分算子","调和分析","主值积分","消去性","对称截断怎样消去奇核的主奇性？"],
  ["Calderón–Zygmund 理论","调和分析","好坏分解","弱型估计","坏块的零均值如何控制远处贡献？"],
  ["调和分析中的几何方法","调和分析","方向极大函数","细管","近乎平行的管相交体积受什么控制？"],
  ["局部凸空间","泛函分析","半范数族","凸邻域","单个半范数分不出的点如何由一族分开？"],
  ["弱拓扑","泛函分析","连续线性泛函","弱收敛","标准正交列如何弱收敛而不按范数收敛？"],
  ["拓扑向量空间的对偶空间","泛函分析","极集","对偶配对","原空间上改变拓扑会保留哪些连续泛函？"],
  ["紧算子","泛函分析","有限秩逼近","相对紧集","正交投影截断何时能统一逼近算子？"],
  ["算子理论","泛函分析","谱","预解式","非正规矩阵的预解范数是否只由谱距离决定？"],
  ["Banach 代数","泛函分析","极大理想","特征空间","交换情形的乘性泛函怎样给出谱值？"],
  ["算子空间","算子代数","矩阵范数","完全有界映射","逐层放大怎样检测标量层看不到的差异？"],
  ["非交换调和分析","算子代数","酉表示","群卷积","如何用矩阵系数代替交换群的字符？"],
  ["多项式逼近","逼近理论","Bernstein 基","一致误差","二项分布集中如何推出连续函数的多项式逼近？"],
  ["最佳逼近","逼近理论","交错点","一致范数","误差交替取极值为何限制任何改进多项式？"],
  ["样条函数","逼近理论","节点","分段多项式","提高拼接光滑度会消耗几个自由参数？"],
  ["正交多项式","逼近理论","权函数","三项递推","乘以自变量后为什么只剩相邻次数项？"],
  ["逼近误差理论","逼近理论","连续模","收敛阶","函数的光滑性如何影响逼近速率？"],
  ["逼近与数值分析的联系","逼近理论","插值算子","Lebesgue 常数","节点位置如何放大采样误差？"],
  ["超几何函数","特殊函数","升阶乘","超几何级数","参数取负整数时级数为何可能截断？"],
  ["Bessel 函数","特殊函数","柱坐标","径向方程","圆盘对称性如何把方程化为 Bessel 方程？"],
  ["Gamma 函数","特殊函数","积分表示","递推公式","分部积分如何把阶乘延伸到正实数？"],
  ["特殊函数的渐近分析","特殊函数","驻相点","主阶","两个驻相点合并时常规渐近式为何失效？"],
  ["伪微分算子","微局部分析","符号","主部","对平面波的作用如何揭示算子符号？"],
  ["Fourier 积分算子","微局部分析","相位函数","典范关系","驻相方程怎样把输入方向对应到输出方向？"],
  ["波前集","微局部分析","截断函数","锥内衰减","同一奇点为什么可以只在部分方向上奇异？"],
  ["微局部椭圆性","微局部分析","椭圆符号","拟逆算子","余项光滑时怎样从右端恢复解的局部正则性？"],
  ["奇性传播","微局部分析","双特征线","波前集","波方程的初始奇性如何沿特征方向传播？"],
  ["球面上的限制估计","Fourier 限制问题","曲面测度","延拓算子","小球冠检验如何限制可取的指数范围？"]
];
window.AtlasResearchShards.R06.contexts={
  "rt:rt:双曲型方程:奇性传播":{
    summary:"一维常速波方程把初值沿两族特征线平移。初位移的一处折角可在稍后形成两处传播的折角。",
    coreObjects:["左右行波","特征锥","导数跳跃"],
    undergradBridge:"在 d’Alembert 公式里将初速度取零、初位移取绝对值函数，分别追踪两项的不可导点。",
    readingQuestions:["波速为二时，原点的折角在一秒后到达哪里？若同时指定非零初速度，两支是否都必然保留折角？"]
  }
};

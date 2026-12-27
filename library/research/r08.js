(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R08 = {
    galaxy: "R08",
    entries: {
      "几何学与几何分析": {
        en: "Geometry and Geometric Analysis",
        msc: "53-XX / 58-XX",
        summary: "研究流形的曲率、测地线、辛与切触结构、复 Kähler 度量、非光滑度量测度空间以及由几何偏微分方程驱动的形状演化，是纯粹数学与广义相对论、弦论交汇的高地。",
        coreObjects: ["黎曼曲率与比较几何", "辛/切触几何与 Floer 理论", "Kähler 与 Calabi–Yau 几何", "几何测度论、度量几何与几何群论"],
        undergradBridge: "由多元隐函数定理、斯托克斯公式、正定二次型与反对称双线性型起步，建立光滑流形、切丛与联络的现代语言。",
        keyPapers: [
          { title: "Riemannian Geometry", authors: "Manfredo P. do Carmo", year: 1992, note: "几何直观极佳的黎曼几何入门名著" },
          { title: "Riemannian Geometry (3rd ed.)", authors: "Peter Petersen", year: 2016, note: "GTM 171，现代比较几何与曲率分析权威教材" }
        ],
        externalLinks: [
          { label: "arXiv math.DG (Differential Geometry)", url: "https://arxiv.org/list/math.DG/recent" },
          { label: "arXiv math.SG (Symplectic Geometry)", url: "https://arxiv.org/list/math.SG/recent" },
          { label: "arXiv math.MG (Metric Geometry)", url: "https://arxiv.org/list/math.MG/recent" }
        ],
        openProblems: ["Hopf 猜想（S²×S² 上是否存在处处正截面曲率黎曼度量）", "Yau–Tian–Donaldson 猜想在一般极化流形与常标量曲率 Kähler 度量中的完整推广"]
      },
      "微分几何": {
        en: "Differential Geometry",
        msc: "53A / 53B / 53C",
        summary: "在光滑流形上引入黎曼、伪黎曼、Finsler 或子黎曼度量与联络，借测地线变分和曲率张量揭示局部弯曲与整体拓扑之间的深刻羁绊（如 Gauss–Bonnet 与球面定理）。",
        coreObjects: ["Levi-Civita 联络与黎曼曲率张量", "测地线与 Jacobi 场变分", "截面/Ricci/标量曲率与拓扑障碍", "子黎曼几何与广义相对论 Lorentz 流形"],
        undergradBridge: "以三维曲面高斯曲率、第二基本形式、多元微积分与正定二次型为踏板进入流形内蕴几何。",
        keyPapers: [
          { title: "Introduction to Smooth Manifolds (2nd ed.)", authors: "John M. Lee", year: 2012, note: "GTM 218，现代微分流形最清晰严谨的入门教材" }
        ],
        externalLinks: [
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["正截面曲率闭流形的系统分类与 Gromov 标量曲率比较几何核心猜想"]
      },
      "辛几何与切触几何": {
        en: "Symplectic and Contact Geometry",
        msc: "53D",
        summary: "分别作为偶数维力学相空间与奇数维光波前/等能面的几何语言，在 Gromov 非挤压定理与伪全纯曲线催生下发展出柔性-刚性二分法、Floer 同调与 Fukaya 范畴。",
        coreObjects: ["Darboux 定理与 Hamilton 辛同胚群", "Gromov 伪全纯曲线与非挤压定理", "切触分布、Reeb 向量场与 Weinstein 猜想", "Lagrange 子流形、Fukaya 范畴与辛容度"],
        undergradBridge: "由反对称非退化双线性型、经典力学 Hamilton 方程与外微分闭 2-形式直接进入。",
        keyPapers: [
          { title: "Introduction to Symplectic Topology (3rd ed.)", authors: "Dusa McDuff, Dietmar Salamon", year: 2017, note: "辛拓扑领域最权威标准研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv math.SG", url: "https://arxiv.org/list/math.SG/recent" }
        ],
        openProblems: ["高维闭切触流形 Reeb 轨道存在性（Weinstein 猜想在高维）与 Arnold 猜想完整同调下界"]
      },
      "复几何与 Kähler 几何": {
        en: "Complex and Kähler Geometry",
        msc: "32Q / 53C55",
        summary: "在复流形上把复结构、黎曼度量与辛形式相容地融为一体，围绕 Kähler–Einstein 度量、Yau 卡拉比猜想解决、K-稳定性与 Kähler–Ricci 流架起微分几何与代数几何的金桥。",
        coreObjects: ["Kähler 恒等式与 Hodge–Lefschetz 理论", "Calabi–Yau 流形与 Ricci 平坦度量", "Kähler–Einstein 度量与 Chen–Donaldson–Sun 证明", "Hermitian–Yang–Mills 联络与 Kobayashi–Hitchin 对应"],
        undergradBridge: "需将复流形全纯坐标、埃尔米特正定型与微分形式结合，从复射影空间 CPⁿ 的 Fubini–Study 度量入门。",
        keyPapers: [
          { title: "Complex Geometry: An Introduction", authors: "Daniel Huybrechts", year: 2005, note: "兼顾微分与代数视角的复/Kähler 几何极佳教材" }
        ],
        externalLinks: [
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["非 Kähler 复流形典范度量（如 Chern–Ricci 流与 Strominger 系统）的存在性分类"]
      },
      "几何测度论": {
        en: "Geometric Measure Theory",
        msc: "49Q15 / 28A75",
        summary: "用 Hausdorff 测度、可求长集、流（Currents）与变流形（Varifolds）把微积分和极小曲面推广到允许奇点与高余维的广义几何对象上，彻底解决了高维 Plateau 问题。",
        coreObjects: ["Hausdorff 测度与余面积公式（Coarea Formula）", "可求长集（Rectifiable Sets）与切测度", "Federer–Fleming 整电流与 Allard 变流形正则性", "周长有限集（Caccioppoli 集）与等周问题"],
        undergradBridge: "由 Lebesgue 测度、散度定理与光滑曲面面积公式出发，思考“如何在带尖点或自交的肥皂膜上做变分”。",
        keyPapers: [
          { title: "Sets of Finite Perimeter and Geometric Variational Problems", authors: "Francesco Maggi", year: 2012, note: "直观严谨且现代的几何测度论研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" },
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["高余维面积极小化整电流奇点集的精确可求长性与维数结构（Almgren 大正则定理后的精细分析）"]
      },
      "凸几何": {
        en: "Convex Geometry",
        msc: "52A",
        summary: "研究高维凸体的体积、投影、截面与测度集中现象，近年来在 Bourgain 切片问题（Klartag–Lehec 2024 最终攻克）与混合体积代数几何类比中大放异彩。",
        coreObjects: ["Brunn–Minkowski 与 Aleksandrov–Fenchel 不等式", "高维渐近几何分析与测度集中", "随机局部化（Eldan）与 KLS / Bourgain 切片猜想", "极体、Mahler 体积与 Minkowski 问题"],
        undergradBridge: "由本科《最优化》的凸集、支撑超平面与极值点起步，转向高维空间中体积集中在赤道与壳层的反直觉现象。",
        keyPapers: [
          { title: "Convex Bodies: The Brunn–Minkowski Theory (2nd ed.)", authors: "Rolf Schneider", year: 2014, note: "凸几何领域百科全书级经典专著" }
        ],
        externalLinks: [
          { label: "arXiv math.MG", url: "https://arxiv.org/list/math.MG/recent" },
          { label: "arXiv math.FA", url: "https://arxiv.org/list/math.FA/recent" }
        ],
        openProblems: ["Mahler 体积猜想（中心对称凸体与其极体体积乘积的精确下界）与 KLS 等周常数最优界"]
      },
      "度量几何": {
        en: "Metric Geometry",
        msc: "53C23 / 51F",
        summary: "脱离微分坐标，直接在一般长度度量空间上用三角形比较（Alexandrov / CAT(k) 空间）和最优传输曲率（Lott–Sturm–Villani CD/RCD 空间）研究奇异极限空间与大尺度粗几何。",
        coreObjects: ["Gromov–Hausdorff 收敛与 Cheeger–Colding 理论", "Alexandrov 曲率有下界与 CAT(k) 非正曲率空间", "RCD(K,N) 综合 Ricci 曲率度量测度空间", "Gromov 双曲空间与渐近粗几何"],
        undergradBridge: "以完备度量空间、三角不等式与欧氏/球面/双曲余弦定理的三角形比较作为直接入口。",
        keyPapers: [
          { title: "A Course in Metric Geometry", authors: "D. Burago, Yu. Burago, S. Ivanov", year: 2001, note: "AMS GSM 33，度量几何最受欢迎的导论经典" }
        ],
        externalLinks: [
          { label: "arXiv math.MG", url: "https://arxiv.org/list/math.MG/recent" }
        ],
        openProblems: ["RCD(K,N) 空间切锥唯一性与坍缩黎曼流形极限的拓扑正则性分类"]
      },
      "谱几何": {
        en: "Spectral Geometry",
        msc: "58J50",
        summary: "探讨流形上的 Laplace–Beltrami 算子特征值谱如何编码体积、曲率、闭合测地线长度与对称性（Kac“听鼓辨形”问题、Weyl 渐近律与量子混沌特征函数分布）。",
        coreObjects: ["Weyl 特征值渐近律与热核展开不变量", "Cheeger 等周常数与 Lichnerowicz 第一特征值界", "等谱非等距流形构造（Sunada 方法）", "节点集（Nodal Sets）与 Yau 节点体积猜想（Logunov 突破）"],
        undergradBridge: "从区间上二阶特征值边值问题与振动膜特征频率出发，将其推广到弯曲曲面与高维黎曼流形。",
        keyPapers: [
          { title: "Eigenvalues in Riemannian Geometry", authors: "Isaac Chavel", year: 1984, note: "谱几何与热核方法经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.SP", url: "https://arxiv.org/list/math.SP/recent" },
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["光滑流形上 Laplace 特征函数节点集体积的精确上界（Yau 猜想剩余上界部分）与量子唯一遍历性"]
      },
      "几何分析": {
        en: "Geometric Analysis",
        msc: "58J / 53C",
        summary: "以偏微分方程与变分分析工具求解核心几何与拓扑问题，代表性辉煌成就包括 Schoen–Yau 正质量定理、Perelman Ricci 流、Marques–Neves Willmore 猜想与极小曲面 Weyl 律。",
        coreObjects: ["调和映照与泡树分析", "极小曲面稳定性与 Almgren–Pitts 极小极大", "Ricci 流与标量曲率正性（正质量定理）", "Cheeger–Naber 定量分层与奇点估计"],
        undergradBridge: "同时修炼微分几何曲率计算与椭圆/抛物 PDE 能量估计，从曲面高斯–博内与测地线变分迈步。",
        keyPapers: [
          { title: "Lectures on Differential Geometry", authors: "Richard Schoen, Shing-Tung Yau", year: 1994, note: "几何分析两大宗师的经典讲义" }
        ],
        externalLinks: [
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" },
          { label: "arXiv math.AP", url: "https://arxiv.org/list/math.AP/recent" }
        ],
        openProblems: ["高维闭流形（如四维流形）上标量曲率正性障碍与广义相对论 Penrose 不等式的完整证明"]
      },
      "几何群论": {
        en: "Geometric Group Theory",
        msc: "20F65",
        summary: "由 Gromov 开创，把离散群视作带字度量的几何空间（Cayley 图），研究拟等距不变量、Gromov 双曲群、CAT(0) 立方复形（Agol 借以解决虚 Haken 猜想）与群的边界几何。",
        coreObjects: ["Cayley 图、字度量与拟等距刚性", "Gromov δ-双曲群与多项式增长定理", "CAT(0) 立方复形与特殊群（Haglund–Wise）", "映射类群与 Out(F_n) 的层级双曲几何"],
        undergradBridge: "从群生成元、群作用与图的最短路径距离出发，直觉门槛低、几何图像极为丰富。",
        keyPapers: [
          { title: "Metric Spaces of Non-Positive Curvature", authors: "Martin R. Bridson, André Haefliger", year: 1999, note: "CAT(0) 空间与几何群论权威标准著作" }
        ],
        externalLinks: [
          { label: "arXiv math.GR", url: "https://arxiv.org/list/math.GR/recent" }
        ],
        openProblems: ["每个 Gromov 双曲群是否都是剩余有限的（Residual Finiteness of Hyperbolic Groups）"]
      },
      "可求长集与变流形": {
        en: "Rectifiable Sets and Varifolds",
        msc: "49Q15 / 28A75",
        summary: "可求长集是用可数个 Lipschitz 图像覆盖除零测集外的广义曲面；变流形则在切平面 Grassmann 丛上以测度记录广义子流形（无需定向），为极小曲面存在性与 Allard 正则性提供核心载体。",
        coreObjects: ["k-可求长集与近似切空间", "整数重数变流形（Integral Varifolds）", "一阶变分与广义平均曲率", "Allard 局部正则性定理与紧性定理"],
        undergradBridge: "把光滑参数曲面的面积微元和切平面分布放松为测度论中的 Radon 测度即可领会变流形动机。",
        keyPapers: [
          { title: "Lectures on Geometric Measure Theory", authors: "Leon Simon", year: 1983, note: "变流形与 Allard 正则性最清晰经典讲义" }
        ],
        externalLinks: [
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["一般稳定整变流形在余维 ≥ 2 或多相交汇处的精确局部正则性分类"]
      },
      "切触流形": {
        en: "Contact Manifolds",
        msc: "53D10",
        summary: "携带最大不可积超平面分布（切触结构）的奇数维流形，是辛流形的奇数维孪生兄弟，呈现紧密（Tight）与过扭（Overtwisted）的戏剧性刚性-柔性二分，并与三维流形和 Legendrian 纽结紧密绑定。",
        coreObjects: ["切触 1-形式 α 与非退化条件 α∧(dα)ⁿ ≠ 0", "Reeb 向量场与闭 Reeb 轨道", "Legendrian 子流形与 Chekanov–Eliashberg DGA", "Giroux 开书分解对应与高维过扭判据（Borman–Eliashberg–Murphy）"],
        undergradBridge: "由三维空间中不可积平面场 dz - y dx = 0 出发，对比 Frobenius 可积条件体会切触几何的“处处扭转”特征。",
        keyPapers: [
          { title: "An Introduction to Contact Topology", authors: "Hansjörg Geiges", year: 2008, note: "切触几何与切触拓扑权威标准教材" }
        ],
        externalLinks: [
          { label: "arXiv math.SG", url: "https://arxiv.org/list/math.SG/recent" }
        ],
        openProblems: ["三维以上维数紧密切触结构的系统分类不变量与一般高维 Weinstein 猜想"]
      },
      "黎曼几何": {
        en: "Riemannian Geometry",
        msc: "53C20",
        summary: "在光滑流形切空间上赋予光滑变化的正定内积，由此导出 Levi-Civita 联络、测地线与黎曼曲率张量，以球面定理、Cheeger–Gromoll 分裂定理与标量曲率刚性构筑现代几何学脊梁。",
        coreObjects: ["Levi-Civita 联络与测地线指数映射", "截面曲率、Ricci 曲率与标量曲率", "Bonnet–Myers、Synge 与微分球面定理（Brendle–Schoen）", "Cheeger–Gromoll 分裂定理与坍缩理论"],
        undergradBridge: "从曲面第一基本形式、高斯绝妙定理与测地曲率出发，升维至任意维流形的内蕴张量分析。",
        keyPapers: [
          { title: "Riemannian Geometry (3rd ed.)", authors: "Peter Petersen", year: 2016, note: "GTM 171，黎曼比较几何权威教材" }
        ],
        externalLinks: [
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["Hopf 正曲率猜想（S²×S² 上是否存在正截面曲率度量）与正标量曲率度量空间连通性"]
      },
      "双曲群": {
        en: "Hyperbolic Groups",
        msc: "20F67",
        summary: "Gromov 用“测地三角形 δ-细长”公理化的负曲率离散群类（涵盖自由群、闭双曲流形基本群与小消去群），具备线性等周不等式、可解字问题与共轭问题以及丰富的 Gromov 边界动力学。",
        coreObjects: ["Gromov δ-细长三角形公理与线性 Dehn 函数", "Gromov 视觉边界 ∂G 与拟莫比乌斯群作用", "Cannon 猜想（边界为 S² 的双曲群）", "相对双曲群与层级双曲群（Behrstock–Hagen–Sisto）"],
        undergradBridge: "从树（0-双曲空间）与双曲圆盘镶嵌基本群出发，体验非欧大尺度几何如何约束离散群代数性质。",
        keyPapers: [
          { title: "Hyperbolic Groups", authors: "Mikhael Gromov", year: 1987, note: "MSRI 奠基长文，直接开创现代几何群论学科" }
        ],
        externalLinks: [
          { label: "arXiv math.GR", url: "https://arxiv.org/list/math.GR/recent" }
        ],
        openProblems: ["每个 Gromov 双曲群是否都是剩余有限的？以及 Cannon 猜想的完整解决"]
      }
    },
    meta: {
      "微分流形": ["Differentiable Manifolds", "58A", "局部同胚于欧氏空间且转移映射光滑的空间，是现代几何、拓扑与广义相对论的舞台。"],
      "黎曼几何": ["Riemannian Geometry", "53C20", "在切空间赋予光滑正定内积以定义弧长、体积、测地线与黎曼曲率张量。"],
      "伪黎曼几何": ["Pseudo-Riemannian Geometry", "53C50", "放宽度量正定性为非退化不定号对称型，以 Lorentz 几何描述广义相对论时空。"],
      "Finsler 几何": ["Finsler Geometry", "53B40", "在切空间用一般非二次 Minkowski 范数替代内积，刻画各向异性介质中的测地线。"],
      "子黎曼几何": ["Sub-Riemannian Geometry", "53C17", "仅允许沿非完整切分布方向运动的最短路径几何，广泛出现于机器人非完整控制。"],
      "测地线理论": ["Geodesic Theory", "53C22", "研究局部最短与临界长度曲线的存在性、闭测地线计数与共轭点指标理论。"],
      "曲率理论": ["Curvature Theory", "53C21", "研究截面、Ricci 与标量曲率界对流形直径、基本群与同伦类型的整体制约。"],
      "辛流形": ["Symplectic Manifolds", "53D05", "配备闭非退化 2-形式的偶数维流形，赋予经典力学相空间内在几何结构。"],
      "辛拓扑": ["Symplectic Topology", "53D", "研究辛同胚下的整体刚性不变量（辛容度、伪全纯曲线与非挤压现象）。"],
      "Hamilton 力学": ["Hamiltonian Mechanics", "70H", "在辛流形与泊松流形上以哈密顿量流刻画保守力学系统的对称性与守恒律。"],
      "切触拓扑": ["Contact Topology", "53D10", "研究切触结构的同痕分类、紧密/过扭二分法、Legendrian 纽结与切触同调。"],
      "Kähler 流形": ["Kähler Manifolds", "32Q15", "同时兼容黎曼、复与辛结构的流形，其 Hodge 理论与曲率性质尤为优美。"],
      "Calabi–Yau 流形": ["Calabi–Yau Manifolds", "32Q25", "第一 Chern 类为零的紧 Kähler 流形，存在 Ricci 平坦度量并支撑镜像对称与弦理论。"],
      "复微分几何": ["Complex Differential Geometry", "53C55", "研究复流形与全纯向量丛上的埃尔米特度量、Chern 联络、曲率与典范度量方程。"],
      "复几何分析": ["Complex Geometric Analysis", "32Q", "以复 Monge–Ampère 方程、Kähler–Ricci 流与 L² 估计求解复流形分类与模空间问题。"],
      "Hausdorff 测度": ["Hausdorff Measure", "28A78", "按任意非负实维数 s 定义的外测度，精确度量分形集与奇点集的分数维数。"],
      "周长极小化": ["Perimeter Minimization", "49Q10", "在体积或边界约束下极小化广义周长（等周问题、肥皂泡簇与相分离界面）。"],
      "几何变分问题": ["Geometric Variational Problems", "49Q", "涵盖极小曲面、常平均曲率曲面、Willmore 能量与调和映照等几何临界点问题。"],
      "凸集理论": ["Theory of Convex Sets", "52A05", "研究有限与无穷维凸集的极点、面结构、分离定理与 Radon/Helly 组合性质。"],
      "凸体": ["Convex Bodies", "52A20", "欧氏空间中的非空紧凸集，研究其体积、表面积测度、混合体积与对称化。"],
      "Brunn–Minkowski 理论": ["Brunn–Minkowski Theory", "52A40", "结合 Minkowski 加法与体积建立凹性不等式，辐射等周不等式、概率与代数几何。"],
      "凸几何分析": ["Asymptotic Geometric Analysis", "52A23", "研究高维凸体与 Banach 空间单位球的渐近体积分布、切片常数与随机投影。"],
      "凸优化中的几何方法": ["Geometric Methods in Convex Optimization", "52A41", "利用椭球法、重心法、自和谐障碍与极体几何设计多项式时间优化算法。"],
      "度量空间几何": ["Geometry of Metric Spaces", "51F", "脱离光滑坐标在一般度量空间上研究测地线、Lipschitz 嵌入与拟共形几何。"],
      "Gromov–Hausdorff 收敛": ["Gromov–Hausdorff Convergence", "53C23", "衡量抽象紧度量空间之间形状差异的距离，允许黎曼流形序列收敛到奇异空间。"],
      "CAT 空间": ["CAT(k) Spaces", "53C23", "通过测地三角形比常曲率模型更瘦来公理化非正/有上界曲率的广义度量空间。"],
      "比较几何": ["Comparison Geometry", "53C20", "利用 Rauch、Toponogov 与 Bishop–Gromov 比较定理将曲率界转化为体积和拓扑控制。"],
      "双曲几何": ["Hyperbolic Geometry", "51M10", "常负曲率空间几何，在低维流形几何化、复分析与几何群论中居于核心。"],
      "粗几何": ["Coarse Geometry", "51F30", "忽略有限尺度细节而只关注度量空间无穷远处的渐近大尺度结构与渐近维数。"],
      "Laplace 算子谱": ["Spectrum of the Laplacian", "58J50", "研究闭流形与区域上 Laplace–Beltrami 算子特征值与特征函数的几何依赖规律。"],
      "特征值估计": ["Eigenvalue Estimates in Geometry", "58J50", "建立第一与高阶特征值的曲率上下界（Lichnerowicz、Cheeger、Li–Yau 估计）。"],
      "几何与谱之间的联系": ["Geometry and Spectrum", "58J50", "通过热迹、波迹与 Selberg 迹公式在算子特征值谱与闭合测地线长度谱间建立字典。"],
      "谱不变量": ["Spectral Invariants", "58J52", "涵盖 Ray–Singer 解析挠率、η-不变量与行列式等由算子谱构造的整体拓扑/几何量。"],
      "量子混沌中的谱问题": ["Spectral Problems in Quantum Chaos", "81Q50", "研究经典测地流呈混沌的负曲率流形上高能特征函数的等分布与能级间距随机矩阵统计。"],
      "曲率估计": ["Curvature Estimates", "53C21", "在极小曲面与几何流演化中建立曲率一致先验界以排除局部坍缩和失控奇点。"],
      "几何 PDE": ["Geometric PDEs", "58J", "流形上由几何不变量构成的非线性偏微分方程及其整体存在性与紧性理论。"],
      "全局几何分析": ["Global Geometric Analysis", "58-XX", "综合指标定理、非线性分析与流形拓扑研究紧与完备非紧流形上的整体结构。"],
      "Cayley 图": ["Cayley Graphs", "20F65", "由群生成元集构造的带边标记图，把抽象群运算转化为图上最短路径几何。"],
      "双曲群": ["Hyperbolic Groups", "20F67", "Cayley 图测地三角形一致细长的有限生成群，具有线性等周不等式与良好算法性质。"],
      "几何群结构": ["Geometric Structure of Groups", "20F65", "研究群的端、JSJ 分解、增长函数与无穷远边界的拓扑动力学性质。"],
      "群与空间之间的关系": ["Groups and Spaces", "20F65", "围绕 Švarc–Milnor 引理与等距真不连续作用在离散群与几何空间间互译性质。"],
      "Ricci 流的奇性形成": ["Singularity Formation in Ricci Flow", "53E20", "借助 Perelman κ-非坍缩定理与吹胀极限分类 Ricci 流高曲率奇点的局部模型（如 Bryants 孤立子与颈缩）。"]
    }
  };
})();

Object.assign(window.AtlasResearchShards.R08.entries, {
  "微分流形": {
    "en": "Differentiable Manifolds",
    "msc": "58A05",
    "summary": "用相容的局部坐标描述不靠全局欧氏坐标覆盖的几何对象，随后建立切丛、联络及微分形式。",
    "coreObjects": [
      "图册",
      "坐标变换",
      "切空间",
      "光滑映射"
    ],
    "undergradBridge": "先从曲面的两张球面坐标图检查变换的 Jacobian，再把切空间的定义与环境空间独立开。",
    "keyPapers": [
      {
        "title": "Differential Geometry of Curves and Surfaces",
        "authors": "Manfredo P. do Carmo",
        "year": 1976,
        "url": "https://store.doverpublications.com/products/9780486806990",
        "note": "从正则曲面的开片和坐标变换走向抽象流形。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "经纬度在极点退化，怎样用两个极射投影图分辨这只是坐标退化还是球面的奇点？"
    ]
  },
  "测地线理论": {
    "en": "Geodesic Theory",
    "msc": "53C22",
    "summary": "研究给定点、方向的测地演化及其长度最优性。正则局部最短行为与全局多条极小路之间由切割点等概念衔接。",
    "coreObjects": [
      "测地方程",
      "指数映射",
      "切割点",
      "共轭点"
    ],
    "undergradBridge": "从曲面上加速度切分量求零来识别测地线，再比较球面上的短弧与对跖点。",
    "keyPapers": [
      {
        "title": "Differential Geometry of Curves and Surfaces",
        "authors": "Manfredo P. do Carmo",
        "year": 1976,
        "url": "https://store.doverpublications.com/products/9780486806990",
        "note": "从曲面的内在方程进入局部与整体距离问题。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "大圆越过半圈仍满足测地方程，在哪一个点前后最短性的结论会变？"
    ]
  },
  "曲率理论": {
    "en": "Curvature Theory",
    "msc": "53C21",
    "summary": "比较度量的微分信息与拓扑的整体量。曲面只有一个截面，因而高斯曲率具有最直接的二维图像。",
    "coreObjects": [
      "形算子",
      "内在高斯曲率",
      "截面曲率",
      "Gauss–Bonnet"
    ],
    "undergradBridge": "从平面与圆柱的局部等距出发，分辨外在主曲率和内在高斯曲率。",
    "keyPapers": [
      {
        "title": "Differential Geometry of Curves and Surfaces",
        "authors": "Manfredo P. do Carmo",
        "year": 1976,
        "url": "https://store.doverpublications.com/products/9780486806990",
        "note": "第一、第二基本形式对照内在和外在几何。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "怎样构造两个主曲率不同、却有相同内在度量的曲面片？比较后说明哪些量仍相同。"
    ]
  }
});


// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R08.seminars = [
  ["伪黎曼几何","微分几何","度量符号","零向量锥","非零切向量长度为零会破坏哪条距离直觉？"],
  ["Finsler 几何","微分几何","方向范数","测地线","来回两条最短路的长度为何可能不同？"],
  ["子黎曼几何","微分几何","水平分布","李括号","受限方向怎样通过交换子产生新位移？"],
  ["辛流形","辛几何与切触几何","闭二形式","非退化性","奇维空间上为何不存在辛形式？"],
  ["辛拓扑","辛几何与切触几何","辛容量","非挤压","保持体积是否足以保证能塞入细圆柱？"],
  ["Hamilton 力学","辛几何与切触几何","Hamilton 向量场","能量","二形式的反对称性如何给出能量守恒？"],
  ["切触拓扑","辛几何与切触几何","切触结构","Legendrian 曲线","平面分布如何阻止局部积分曲面的存在？"],
  ["Kähler 流形","复几何与 Kähler 几何","复结构","基本二形式","闭性对局部势函数意味着什么？"],
  ["Calabi–Yau 流形","复几何与 Kähler 几何","典范丛","Ricci 平坦度量","第一陈类消失和预先指定度量的曲率消失有何区别？"],
  ["复微分几何","复几何与 Kähler 几何","Hermitian 度量","Chern 联络","保持度量与全纯结构如何约束联络？"],
  ["复几何分析","复几何与 Kähler 几何","复 Monge–Ampère 方程","势函数","改变势函数的常数项是否改变度量？"],
  ["Hausdorff 测度","几何测度论","直径覆盖","临界维数","中间三分 Cantor 集的维数如何从自相似得到？"],
  ["周长极小化","几何测度论","有限周长集","等周不等式","固定体积时球为何是自然候选？"],
  ["几何变分问题","几何测度论","第一变分","稳定性","驻点与局部极小为何还差二阶检验？"],
  ["凸集理论","凸几何","支撑超平面","分离","怎样从投影点构造分离超平面？"],
  ["凸体","凸几何","支撑函数","Minkowski 和","集合求和为什么变成函数相加？"],
  ["Brunn–Minkowski 理论","凸几何","体积幂","同位伸缩","为何要对体积开维数次方？"],
  ["凸几何分析","凸几何","极体","体积积","线性变换对凸体及其极体的体积怎样相抵？"],
  ["凸优化中的几何方法","凸几何","正常锥","投影","最优性条件如何描述允许的下降方向？"],
  ["度量空间几何","度量几何","道路长度","内蕴距离","弦长与弧长如何体现两种度量差异？"],
  ["Gromov–Hausdorff 收敛","度量几何","对应关系","畸变","半径不断缩小的圆为何趋于一点？"],
  ["CAT 空间","度量几何","比较三角形","上曲率界","非正曲率如何限制两点间测地线的条数？"],
  ["比较几何","度量几何","Jacobi 场","曲率界","相邻测地线何时比欧氏情形更快分离？"],
  ["双曲几何","度量几何","双曲平面","理想边界","圆盘模型边界为何在无穷远？"],
  ["粗几何","度量几何","拟等距","大尺度","整数格与欧氏空间怎样忽略小尺度差别？"],
  ["Laplace 算子谱","谱几何","本征函数","边界条件","区间上更换边界条件会怎样改变零特征值？"],
  ["特征值估计","谱几何","Rayleigh 商","试探函数","试探函数怎样给出首特征值的上界？"],
  ["几何与谱之间的联系","谱几何","热迹","体积","短时间热迹的主项如何反映几何体积？"],
  ["谱不变量","谱几何","等谱空间","热系数","哪些几何量必然在等谱下保持？"],
  ["量子混沌中的谱问题","谱几何","高频极限","量子遍历","密度一子列的结论为何不能推出全列结论？"],
  ["曲率估计","几何分析","曲率张量","局部尺度","把度量放大后截面曲率如何变化？"],
  ["几何 PDE","几何分析","调和映射","能量泛函","目标空间的曲率怎样进入变分方程？"],
  ["全局几何分析","几何分析","指标","拓扑障碍","核与余核的维数差为何比单独维数稳定？"],
  ["Cayley 图","几何群论","生成集","字距离","更换有限生成集后哪些距离关系仍受控制？"],
  ["几何群结构","几何群论","群增长","拟等距","球内元素数如何区分格群和自由群？"],
  ["群与空间之间的关系","几何群论","适当作用","余紧性","何时可以借空间的距离研究作用群？"]
];

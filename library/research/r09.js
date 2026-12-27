(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R09 = {
    galaxy: "R09",
    entries: {
      "拓扑学": {
        en: "Topology",
        msc: "54-XX / 55-XX / 57-XX",
        summary: "研究连续变形下不变的空间结构与代数不变量，从点集拓扑与经典同调/同伦论，延伸到色度/动机同伦论、三维与四维低维流形、Floer 规范场同调以及面向数据科学的持续同调（TDA）。",
        coreObjects: ["同伦论、同调论与谱序列", "三维/四维流形与手术理论", "色度与动机稳定同伦论", "Floer 同调与拓扑数据分析（TDA）"],
        undergradBridge: "由《数学分析》紧致性/连通性、《泛函分析》度量空间连续映射与《复变函数》若尔当曲线/绕数进入拓扑空间与基本群。",
        keyPapers: [
          { title: "Algebraic Topology", authors: "Allen Hatcher", year: 2002, note: "免费公开、几何直觉极佳的代数拓扑全球首选教材" },
          { title: "Topology (2nd ed.)", authors: "James R. Munkres", year: 2000, note: "点集拓扑与基本群入门经典" }
        ],
        externalLinks: [
          { label: "arXiv math.AT (Algebraic Topology)", url: "https://arxiv.org/list/math.AT/recent" },
          { label: "arXiv math.GT (Geometric Topology)", url: "https://arxiv.org/list/math.GT/recent" },
          { label: "arXiv math.GN (General Topology)", url: "https://arxiv.org/list/math.GN/recent" }
        ],
        openProblems: ["四维光滑庞加莱猜想（S⁴ 上是否存在异种光滑结构）", "三维双曲流形体积猜想（Kashaev–Murakami–Murakami）与球面高阶稳定同伦群计算"]
      },
      "一般拓扑": {
        en: "General Topology",
        msc: "54-XX",
        summary: "以开集公理脱离距离概念刻画连续性、紧致性、连通性、分离公理与函数空间拓扑，为泛函分析、代数几何 Zariski 拓扑与凝聚数学提供基础词汇。",
        coreObjects: ["开集、邻域与滤子/网收敛", "Tychonoff 乘积紧性定理与 Stone–Čech 紧化", "Urysohn 度量化与分离公理层级", "紧致开拓扑与波兰空间"],
        undergradBridge: "把《数学分析》闭区间紧性（有限覆盖定理）和度量空间开球公理抽象为开集族的三条公理。",
        keyPapers: [
          { title: "General Topology", authors: "Ryszard Engelking", year: 1989, note: "一般拓扑学权威参考专著" }
        ],
        externalLinks: [
          { label: "arXiv math.GN", url: "https://arxiv.org/list/math.GN/recent" },
          { label: "pi-Base (拓扑反例数据库)", url: "https://topology.pi-base.org/" }
        ],
        openProblems: ["集合论独立性交界处的正规 Moore 空间延展与一般紧空间基数不变量结构"]
      },
      "代数拓扑": {
        en: "Algebraic Topology",
        msc: "55-XX",
        summary: "把拓扑空间和连续映射函子性地转化为群、环、谱与模型/∞-范畴不变量，核心前沿聚焦球面稳定同伦群、色度同伦论、等变同伦（Hill–Hopkins–Ravenel Kervaire 突破）与动机同伦论。",
        coreObjects: ["基本群、同伦群与奇异同调/上同调", "Serre 与 Adams 谱序列", "特征类（Stiefel–Whitney、Chern、Pontryagin）", "稳定同伦论、色度层与动机同伦"],
        undergradBridge: "以《抽象代数》群/阿贝尔群、图论欧拉公式与复变函数单连通性为踏板，从基本群与覆盖空间切入。",
        keyPapers: [
          { title: "A Concise Course in Algebraic Topology", authors: "J. Peter May", year: 1999, note: "结构高度凝练的现代代数拓扑研究生教材" },
          { title: "On the Nonexistence of Elements of Kervaire Invariant One", authors: "M. A. Hill, M. J. Hopkins, D. C. Ravenel", year: 2016, note: "Annals，以等变稳定同伦论解决 50 年难题的里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" },
          { label: "nLab · Algebraic Topology", url: "https://ncatlab.org/nlab/show/algebraic+topology" }
        ],
        openProblems: ["球面高阶稳定同伦群的望远镜猜想（2023 Burklund–Hahn–Levy–Schlank 反证后新格局）与 126 维 Kervaire 不变量存在性"]
      },
      "微分拓扑": {
        en: "Differential Topology",
        msc: "57R",
        summary: "研究光滑流形在微分同胚意义下的分类、横截相交、Morse 把手分解、配边与 Browder–Novikov–Sullivan–Wall 手术理论，揭示同一拓扑流形上惊人的异种光滑结构（Milnor 怪球）。",
        coreObjects: ["Sard 定理与 Thom 横截性", "Morse 理论与把手体分解", "h-配边定理（Smale）与高维庞加莱猜想", "手术理论（Surgery Theory）与怪球分类"],
        undergradBridge: "从多元微积分临界点 Hessian 矩阵（Morse 引理）与正则值原像（隐函数定理）直观起步。",
        keyPapers: [
          { title: "Topology from the Differentiable Viewpoint", authors: "John W. Milnor", year: 1965, note: "60 页讲透微分拓扑精髓的永恒瑰宝" }
        ],
        externalLinks: [
          { label: "arXiv math.GT", url: "https://arxiv.org/list/math.GT/recent" }
        ],
        openProblems: ["光滑流形微分同胚群 BDiff(M) 的有理同伦与高维怪球光滑结构的几何显式实现"]
      },
      "低维拓扑": {
        en: "Low-dimensional Topology",
        msc: "57K",
        summary: "三维与四维流形呈现出独步其他维度的奇妙现象：三维由 Thurston–Perelman 几何化定理与双曲几何统领，而四维则是光滑结构与拓扑结构剧烈分叉（如 R⁴ 存在不可数个怪异光滑结构）的神秘地带。",
        coreObjects: ["三维流形 Heegaard 分解、Dehn 手术与几何化", "纽结不变量（Jones 多项式、Khovanov 同调）", "四维流形 Donaldson/Seiberg–Witten 规范不变量", "曲面映射类群与 Teichmüller 动力学"],
        undergradBridge: "由平面图嵌入、纽结投影 Reidemeister 移动与曲面欧拉示性数分类轻松切入。",
        keyPapers: [
          { title: "4-Manifolds and Kirby Calculus", authors: "Robert E. Gompf, András I. Stipsicz", year: 1999, note: "AMS GSM 20，四维流形与把手演算权威教材" }
        ],
        externalLinks: [
          { label: "arXiv math.GT", url: "https://arxiv.org/list/math.GT/recent" }
        ],
        openProblems: ["四维光滑庞加莱猜想（是否存在怪异 S⁴）与光滑切片-带状猜想（Slice-Ribbon Conjecture）"]
      },
      "几何拓扑": {
        en: "Geometric Topology",
        msc: "57M / 57N",
        summary: "用几何结构（双曲、欧氏、球面与粗几何）理解流形与多面体复形的拓扑分类，并向计算拓扑与高维数据形状分析（TDA）持续拓展。",
        coreObjects: ["Thurston 八种三维几何与虚纤维化定理（Agol）", "三维双曲体积与 Mostow 刚性", "流形三角剖分与分段线性（PL）拓扑", "持续同调与拓扑数据分析"],
        undergradBridge: "从多面体剖分、曲面的双曲镶嵌（Poincaré 圆盘）与几何群作用进入。",
        keyPapers: [
          { title: "Three-Dimensional Geometry and Topology", authors: "William P. Thurston", year: 1997, note: "彻底重塑低维几何拓扑的大师著作" }
        ],
        externalLinks: [
          { label: "arXiv math.GT", url: "https://arxiv.org/list/math.GT/recent" }
        ],
        openProblems: ["双曲三维流形量子不变量与双曲体积之间的 Kashaev–Murakami 体积猜想"]
      },
      "Floer 理论": {
        en: "Floer Theory",
        msc: "53D40 / 57R58",
        summary: "Andreas Floer 把有限维 Morse 同调推广到无穷维环路空间与联络空间，衍生出辛 Floer、拉格朗日 Floer、Heegaard Floer（Ozsváth–Szabó）与瞬子/单极子 Floer 同调，成为低维拓扑与辛几何的超级引擎。",
        coreObjects: ["Morse–Floer 梯度流轨线模空间", "拉格朗日相交 Floer 同调与 Fukaya A_∞-范畴", "Heegaard Floer 同调与纽结亏格检测", "Seiberg–Witten 与瞬子规范场 Floer 同调"],
        undergradBridge: "先掌握有限维流形上梯度流与 Morse 复形，再理解为何在无穷维需要引入伪全纯带或规范场方程做紧凑化。",
        keyPapers: [
          { title: "Holomorphic Disks and Topological Invariants for Closed Three-Manifolds", authors: "Peter Ozsváth, Zoltán Szabó", year: 2004, note: "Annals，开创 Heegaard Floer 同调理论的奠基论文" }
        ],
        externalLinks: [
          { label: "arXiv math.SG", url: "https://arxiv.org/list/math.SG/recent" },
          { label: "arXiv math.GT", url: "https://arxiv.org/list/math.GT/recent" }
        ],
        openProblems: ["不同 Floer 同调（Heegaard、Seiberg–Witten、ECH 与瞬子 Floer）的精细同构与 L-空间猜想（左序化/紧切叶状等价）"]
      },
      "色度同伦论": {
        en: "Chromatic Homotopy Theory",
        msc: "55P42 / 55N22",
        summary: "把稳定同伦范畴按素数 p 和高度 n 进行“光谱分解”（类似棱镜分光），揭示球面稳定同伦群的周期现象（v_n-周期性）竟由一维形式群的模叠与 Lubin–Tate 形变空间精密支配。",
        coreObjects: ["复配边 MU 与 Quillen 形式群定理", "Morava K-理论 K(n) 与 Morava E-理论", "厚子范畴定理与色度收敛", "反证望远镜猜想（Burklund–Hahn–Levy–Schlank 2023）"],
        undergradBridge: "需先了解复 K 理论（高度 1 的 Bott 周期性）与形式群律基础，体会高阶周期性如何逐层展开。",
        keyPapers: [
          { title: "Nilpotence and Periodicity in Stable Homotopy Theory", authors: "Douglas C. Ravenel", year: 1992, note: "色度同伦论奠基专著（Orange Book）" }
        ],
        externalLinks: [
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" },
          { label: "nLab · Chromatic Homotopy Theory", url: "https://ncatlab.org/nlab/show/chromatic+homotopy+theory" }
        ],
        openProblems: ["高色度高度下（n ≥ 2）K(n)-局部球谱同伦群与代数 K 理论赤色移位（Redshift）机制的系统计算"]
      },
      "动机同伦论": {
        en: "Motivic Homotopy Theory",
        msc: "14F42 / 55P99",
        summary: "Morel 与 Voevodsky 用仿射直线 A¹ 取代拓扑单位区间 [0,1]，把全套代数拓扑同伦工具引入代数簇与概形，直接助推 Voevodsky 证明 Milnor 猜想与 Bloch–Kato 猜想，并反向照亮经典球面同伦群计算。",
        coreObjects: ["A¹-同伦等价与 Nisnevich 层", "动机球面 S^{p,q} 与双分次稳定同伦群", "动机 Steenrod 代数与细胞动机", "C-动机同伦与经典 Adams–Novikov 谱序列对偶"],
        undergradBridge: "结合代数拓扑同伦等价概念与概形理论中的仿射直线，理解为何代数世界存在两种不同的“圆周”（S¹ 与 G_m）。",
        keyPapers: [
          { title: "A¹-Homotopy Theory of Schemes", authors: "Fabien Morel, Vladimir Voevodsky", year: 1999, note: "IHÉS 奠基论文" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" }
        ],
        openProblems: ["一般基域（特别是有限域与整数环 Spec Z）上稳定动机球谱同伦群的完整结构"]
      },
      "拓扑数据分析与持续同调": {
        en: "Topological Data Analysis and Persistent Homology",
        msc: "55N31 / 62R40",
        summary: "将高维点云、网络与物理场构造为多尺度单纯复形滤过（Vietoris–Rips / Alpha 复形），通过持续同调追踪拓扑空洞（连通分支、环、腔）的诞生与消亡，并以稳定持久图/条形码对接统计学习与生物医药/材料分析。",
        coreObjects: ["Vietoris–Rips 与 Čech 滤过复形", "持久模分解与持久条形码（Barcode）", "瓶颈距离（Bottleneck）稳定性定理", "多参数持续同调与拓扑机器学习特征"],
        undergradBridge: "仅需线性代数矩阵约简（域 F₂ 上的边界矩阵消元）与基本图论三角剖分即可亲手实现持续同调算法。",
        keyPapers: [
          { title: "Computational Topology: An Introduction", authors: "Herbert Edelsbrunner, John L. Harer", year: 2010, note: "持续同调与计算拓扑最经典教科书" },
          { title: "Topology and Data", authors: "Gunnar Carlsson", year: 2009, note: "Bull. AMS，奠定 TDA 学科蓝图的著名综述" }
        ],
        externalLinks: [
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" },
          { label: "arXiv cs.CG (Computational Geometry)", url: "https://arxiv.org/list/cs.CG/recent" }
        ],
        openProblems: ["多参数持续同调（Multiparameter Persistence）兼具代数表达力、稳定性与多项式可计算性的实用不变量体系"]
      },
      "代数拓扑与几何": {
        en: "Algebraic Topology and Geometry",
        msc: "55-XX / 53C",
        summary: "围绕特征类、Atiyah–Singer 指标定理、等变上同调与同伦几何，将局部曲率积分直接绑定为全局拓扑整数不变量。",
        coreObjects: ["Chern–Weil 理论（曲率表特征类）", "Atiyah–Singer 椭圆算子指标定理", "等变上同调与 Atiyah–Bott 局部化", "有理同伦论与 Kähler 流形形式性"],
        undergradBridge: "从曲面 Gauss–Bonnet 定理（高斯曲率总积分 = 2πχ）体悟“局部几何决定整体拓扑”的核心奇迹。",
        keyPapers: [
          { title: "Differential Forms in Algebraic Topology", authors: "Raoul Bott, Loring W. Tu", year: 1982, note: "GTM 82，以微分形式无缝贯通几何与代数拓扑的杰作" }
        ],
        externalLinks: [
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" },
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["带有非负截面曲率流形上 Bott 猜想（有理椭圆性）与高维正曲率拓扑障碍"]
      },
      "稳定同伦论": {
        en: "Stable Homotopy Theory",
        msc: "55P42",
        summary: "依据 Freudenthal 悬垂定理把空间稳定化为谱（Spectra），在稳定 ∞-范畴中以 Adams/Adams–Novikov 谱序列、色度分层与等变/动机方法攻克球面同伦群、配边与高维光滑流形分类。",
        coreObjects: ["谱（Spectra）与稳定同伦范畴", "球面稳定同伦群 π_k^s 与 Adams 谱序列", "复配边 MU、K 理论与拓扑模形式 TMF", "等变与动机稳定同伦计算"],
        undergradBridge: "从球面同伦群 π_{n+k}(Sⁿ) 在 n > k+1 后趋于稳定的神奇现象切入。",
        keyPapers: [
          { title: "Complex Cobordism and Stable Homotopy Groups of Spheres", authors: "Douglas C. Ravenel", year: 1986, note: "稳定同伦群计算经典权威（Green Book）" }
        ],
        externalLinks: [
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" }
        ],
        openProblems: ["126 维 Kervaire 不变量一元素存在性（唯一尚未解决的维度）及球面稳定同伦群高维结构"]
      },
      "四维流形": {
        en: "Four-Manifolds",
        msc: "57K40",
        summary: "流形拓扑中最具戏剧性的独特维度：Freedman 用 Casson 把手完成单连通拓扑四维流形完整分类，而 Donaldson 与 Seiberg–Witten 规范不变量揭示出 R⁴ 存在不可数个异种光滑结构与海量光滑障碍。",
        coreObjects: ["相交形式（Intersection Form）与 Freedman 拓扑分类", "Donaldson 对角化定理与 Seiberg–Witten 规范不变量", "Kirby 把手演算、Cork 扭转与异种光滑结构", "四维光滑庞加莱猜想与 Trisections 分解"],
        undergradBridge: "由二维曲面分类、整数对称双线性型与把手体粘合直观进入四维拓扑奇妙世界。",
        keyPapers: [
          { title: "The Topology of Four-Dimensional Manifolds", authors: "Michael H. Freedman", year: 1982, note: "JDG，攻克四维拓扑庞加莱猜想并获菲尔兹奖的划时代论文" }
        ],
        externalLinks: [
          { label: "arXiv math.GT", url: "https://arxiv.org/list/math.GT/recent" }
        ],
        openProblems: ["四维光滑庞加莱猜想（S⁴ 是否具有唯一光滑结构）与 11/8 猜想（自旋闭光滑四维流形 Betti 数下界）"]
      },
      "Heegaard Floer 同调": {
        en: "Heegaard Floer Homology",
        msc: "57K18",
        summary: "Ozsváth 与 Szabó 基于三维流形 Heegaard 分解在高次对称积中计数伪全纯圆盘创立的强力不变量，能精确探测三维流形纤维化、纽结 Seifert 亏格与切片亏格，且具备组合网格图可计算版本。",
        coreObjects: ["Heegaard 图与 Sym^g(Σ) 中的全纯圆盘模空间", "纽结 Floer 同调（HFK）与组合网格同调（Grid Homology）", "带边界 Floer 同调（Bordered HF）与浸入曲线诠释", "对合 Heegaard Floer（Hendricks–Manolescu）与同调配边群"],
        undergradBridge: "由三维流形柄体分解、曲面闭曲线交点数与链复形边界算子即可理解组合网格同调计算。",
        keyPapers: [
          { title: "Grid Homology for Knots and Links", authors: "Peter S. Ozsváth, András I. Stipsicz, Zoltán Szabó", year: 2015, note: "以纯组合网格方式无需解析几何即可入门纽结 Floer 同调的极佳教材" }
        ],
        externalLinks: [
          { label: "arXiv math.GT", url: "https://arxiv.org/list/math.GT/recent" }
        ],
        openProblems: ["L-空间猜想（三维流形为 Heegaard Floer L-空间是否等价于基本群不可左序化及无紧切叶状）"]
      }
    },
    meta: {
      "点集拓扑": ["Point-Set Topology", "54A", "研究拓扑空间的开集、闭包、内部、基、子空间、乘积与商构造基础。"],
      "紧致性": ["Compactness", "54D30", "任何开覆盖皆有有限子覆盖的核心有限性条件，保证极值存在与一致连续。"],
      "连通性": ["Connectedness", "54D05", "刻画空间不能拆分为两个非空不相交开集的性质及其道路连通、局部连通变体。"],
      "分离公理": ["Separation Axioms", "54D10", "T0 至 T4（Hausdorff、正则、正规）公理层级，保证点与闭集可用开集或连续函数分离。"],
      "连续映射": ["Continuous Maps", "54C05", "开集原像为开集的保结构映射，是拓扑空间范畴中的态射。"],
      "商拓扑": ["Quotient Topology", "54B15", "通过粘合等价点构造环面、射影空间与 CW 复形等复杂空间的万有拓扑。"],
      "函数空间拓扑": ["Function Space Topologies", "54C35", "探讨逐点收敛、紧致开与一致收敛拓扑及指数律在同伦论中的应用。"],
      "同伦论": ["Homotopy Theory", "55P", "在连续形变（同伦）意义下研究空间、纤维化、模型范畴与高阶同伦群。"],
      "同调论": ["Homology Theory", "55N10", "把空间不同维度的“洞”代数化为可计算的阿贝尔群并满足切除与 Mayer–Vietoris 长正合列。"],
      "上同调论": ["Cohomology Theory", "55N10", "同调的对偶理论，额外配备杯积环结构与 Steenrod 运算以更精细地区分空间。"],
      "基本群": ["Fundamental Group", "55Q05", "由基点闭路同伦类构成的群，精确分类道路连通空间的覆盖空间。"],
      "覆盖空间": ["Covering Spaces", "55R", "局部同胚于底空间若干拷贝的纤维丛，与基本群子群之间存在完整的 Galois 对应。"],
      "谱序列": ["Spectral Sequences", "55T", "通过逐页微分逼近复杂纤维化或双复形同调/同伦群的强大代数计算机器。"],
      "特征类": ["Characteristic Classes", "57R20", "度量向量丛偏离平凡丛程度的上同调类（Stiefel–Whitney、Euler、Chern 与 Pontryagin 类）。"],
      "稳定同伦论": ["Stable Homotopy Theory", "55P42", "在高维悬垂极限下研究谱（Spectra）与广义上同调理论（配边、K 理论、TMF）。"],
      "光滑流形": ["Smooth Manifolds", "57R", "配备极大光滑图册的拓扑流形，研究其浸入、嵌入、微分同胚群与光滑结构存在性。"],
      "横截性理论": ["Transversality Theory", "57R", "保证一般位置下子流形相交仍为光滑子流形并定义相交数与配边不变量。"],
      "Morse 理论": ["Morse Theory", "57R70", "通过光滑函数非退化临界点的指标重构流形的胞腔/把手分解与同调群。"],
      "手术理论": ["Surgery Theory", "57R65", "挖去 Sᵖ×D^q 粘回 D^{p+1}×S^{q-1} 以在给定同伦型内系统分类高维流形（维数 ≥ 5）。"],
      "示性类": ["Characteristic Classes of Manifolds", "57R20", "切丛的特征类，决定流形的定向性、旋量结构与配边等价类（Thom 定理）。"],
      "流形分类": ["Classification of Manifolds", "57R65", "依维数分别以曲面亏格、三维几何化、四维规范不变量与高维手术完成流形分类。"],
      "三维流形": ["Three-Manifolds", "57K30", "经由 Thurston 几何化与 Perelman 证明按八种几何块完成分解的低维核心对象。"],
      "四维流形": ["Four-Manifolds", "57K40", "Freedman 拓扑分类与 Donaldson/Seiberg–Witten 光滑不变量激烈碰撞的前沿维度。"],
      "纽结与链环理论": ["Knot and Link Theory", "57K10", "研究圆周在三维空间中的嵌入等价类及其量子、同调与双曲补空间不变量。"],
      "映射类群": ["Mapping Class Groups", "57K20", "曲面自同胚按同痕分类构成的群，连接 Teichmüller 空间、曲线复形与三维流形分解。"],
      "双曲三维流形": ["Hyperbolic Three-Manifolds", "57K32", "三维流形最丰富的一类，满足 Mostow 刚性（基本群唯一决定双曲度量与体积）。"],
      "Dehn 手术": ["Dehn Surgery", "57K31", "沿三维流形中纽结管状邻域挖补构造全部闭可定向三维流形的经典操作。"],
      "Heegaard 分解": ["Heegaard Splittings", "57K30", "把闭三维流形沿闭曲面分解为两个把手体的粘合，直接诱发 Heegaard Floer 同调。"],
      "几何化理论": ["Geometrization Theory", "57K35", "任何闭三维流形沿不可压缩球面与环面切割后每块均承载八种标准局部齐性几何之一。"],
      "低维几何拓扑": ["Low-Dimensional Geometric Topology", "57K", "综合双曲几何、叶状结构、切触几何与组合群论研究二维至四维空间。"],
      "粗拓扑": ["Coarse Topology", "51F30", "研究非紧度量空间无穷远粗上同调与渐近维数，服务 Novikov 与 Baum–Connes 猜想。"],
      "群与流形的拓扑联系": ["Groups and Manifolds", "57M", "围绕基本群、非球面空间 K(π,1) 与 Borel 刚性猜想沟通代数群论与流形分类。"],
      "Morse–Floer 理论": ["Morse–Floer Theory", "57R58", "以梯度流轨迹计数构造链复形并作为有限维与无穷维 Floer 同调的共同原型。"],
      "Heegaard Floer 同调": ["Heegaard Floer Homology", "57K18", "利用曲面高次对称积上的全纯圆盘计数定义的可计算三维流形与纽结强大不变量。"],
      "辛 Floer 同调": ["Symplectic Floer Homology", "53D40", "计算哈密顿周期轨与拉格朗日交点，证明 Arnold 猜想并催生同调镜像对称。"],
      "Seiberg–Witten 理论": ["Seiberg–Witten Theory", "57K41", "利用四维旋量-联络非线性 PDE 模空间构造极其犀利的四维光滑流形与辛流形不变量。"],
      "规范场论与拓扑": ["Gauge Theory and Topology", "57K41", "以 Yang–Mills 瞬子与 Seiberg–Witten 方程等物理场解空间彻底革新四维拓扑。"],
      "覆盖与基本群": ["Coverings and the Fundamental Group", "55Q05", "路径提升与甲板变换建立基空间覆盖空间格与基本群子群格之间的精确对偶。"]
    }
  };
})();

Object.assign(window.AtlasResearchShards.R09.entries, {
  "点集拓扑": {
    "en": "Point-Set Topology",
    "msc": "54-01",
    "summary": "用开集记录连续性并区分只依赖拓扑的性质。常见问题是性质能否沿乘积、商、子空间与连续映射保存。",
    "coreObjects": [
      "开集公理",
      "拓扑基",
      "子空间",
      "同胚"
    ],
    "undergradBridge": "从实线开区间与度量球构造开集，继而把基的论证应用于非度量型拓扑。",
    "keyPapers": [
      {
        "title": "Point-Set Topology",
        "authors": "Allen Hatcher",
        "year": null,
        "url": "https://pi.math.cornell.edu/~hatcher/Top/TopNotes.pdf",
        "note": "第一章给出空间、基、连续映射和积空间。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "在同一个两点集合上列出不同拓扑，找出恒等映射连续的方向，如何用同一个例子区分开集多少？"
    ]
  },
  "紧致性": {
    "en": "Compactness",
    "msc": "54D30",
    "summary": "紧致性保证开覆盖可压缩成有限个覆盖成员，并在度量情形对应序列可抽取收敛子列。Hausdorff 性决定紧集是否闭。",
    "coreObjects": [
      "开覆盖",
      "有限交性质",
      "全有界",
      "乘积拓扑"
    ],
    "undergradBridge": "比较实线上闭区间套、Heine–Borel 与度量空间序列紧的证明，再用盒拓扑比较乘积紧致。",
    "keyPapers": [
      {
        "title": "Point-Set Topology",
        "authors": "Allen Hatcher",
        "year": null,
        "url": "https://pi.math.cornell.edu/~hatcher/Top/TopNotes.pdf",
        "note": "紧致性章节讨论无限乘积与 Lebesgue 数。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "为什么由二值离散空间组成的可数积在乘积拓扑紧，而在盒拓扑离散且不紧？"
    ]
  },
  "连通性": {
    "en": "Connectedness",
    "msc": "54D05",
    "summary": "以开分离研究空间不能分开的性质。道路连通常更强，局部道路连通决定两类分支的匹配。",
    "coreObjects": [
      "开闭集",
      "道路分支",
      "局部道路连通",
      "割点"
    ],
    "undergradBridge": "从介值定理的逆像证明开始，再比较区间、圆和正弦曲线闭包的连通行为。",
    "keyPapers": [
      {
        "title": "Point-Set Topology",
        "authors": "Allen Hatcher",
        "year": null,
        "url": "https://pi.math.cornell.edu/~hatcher/Top/TopNotes.pdf",
        "note": "连通性章节同时讨论道路分支与割点。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "从一字形与 8 字形各删除一个点，在什么位置会将空间分裂？用它构造一个同胚障碍。"
    ]
  },
  "分离公理": {
    "en": "Separation Axioms",
    "msc": "54D10",
    "summary": "用邻域逐级分离点、闭集和两闭集。正规性将分离关系变成连续函数，并为延拓定理提供条件。",
    "coreObjects": [
      "T₁",
      "Hausdorff 性",
      "正则与正规",
      "连续函数分离"
    ],
    "undergradBridge": "先构造度量中两个闭集的距离函数，再比较一般正规空间的 Urysohn 构造。",
    "keyPapers": [
      {
        "title": "Point-Set Topology",
        "authors": "Allen Hatcher",
        "year": null,
        "url": "https://pi.math.cornell.edu/~hatcher/Top/TopNotes.pdf",
        "note": "Hausdorff 与正规空间章节给出条件和例子。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "给无限集合装上余有限拓扑，核查为何所有单点闭却没有能分开的两点邻域。"
    ]
  },
  "商拓扑": {
    "en": "Quotient Topology",
    "msc": "54B15",
    "summary": "商拓扑将指定等价类压成点，通过投影的逆像定义开的判据。构造空间时要额外核实其分离性及粘合处局部模型。",
    "coreObjects": [
      "等价类",
      "饱和集",
      "商映射",
      "端点与边界识别"
    ],
    "undergradBridge": "从区间端点贴成圆，再改变方形对边识别方向构造环面或 Klein 瓶。",
    "keyPapers": [
      {
        "title": "Point-Set Topology",
        "authors": "Allen Hatcher",
        "year": null,
        "url": "https://pi.math.cornell.edu/~hatcher/Top/TopNotes.pdf",
        "note": "第四章讨论商拓扑与用它构造的曲面。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "区间两端粘合所得圆上，一个跨贴合点的小开弧的逆像为什么是区间两端的并？"
    ]
  },
  "同伦论": {
    "en": "Homotopy Theory",
    "msc": "55P05",
    "summary": "把映射的连续形变作为等价。在带基点与相对版本中，基点和边界条件决定哪些形变允许。",
    "coreObjects": [
      "同伦",
      "相对同伦",
      "同伦等价",
      "高阶同伦群"
    ],
    "undergradBridge": "从闭路的定端点同伦与圆的绕数出发，再用高维球作为测试空间。",
    "keyPapers": [
      {
        "title": "Algebraic Topology",
        "authors": "Allen Hatcher",
        "year": 2002,
        "url": "https://pi.math.cornell.edu/~hatcher/AT/ATchapters.html",
        "note": "第 0 章讨论形变收缩，第 1 章给环路不变量的具体计算。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "圆环与穿孔平面都形变收缩到一个圆，怎样写出收缩公式以及固定圆点的条件？"
    ]
  },
  "同调论": {
    "en": "Homology Theory",
    "msc": "55N10",
    "summary": "将空间的有向链变为链复形，用循环模边界计数不能由高一维链填掉的循环。计算要求选用同调理论与系数环。",
    "coreObjects": [
      "边界算子",
      "循环与边界",
      "同调群",
      "长正合列"
    ],
    "undergradBridge": "从三条边的循环开始，检验加上二维填充后同调类如何消失。",
    "keyPapers": [
      {
        "title": "Algebraic Topology",
        "authors": "Allen Hatcher",
        "year": 2002,
        "url": "https://pi.math.cornell.edu/~hatcher/AT/ATchapters.html",
        "note": "第 2 章从单纯同调过渡到奇异同调与长正合列。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "给三角形边框再加一个悬挂边与一个新顶点，怎样用链的秩判断一维同调是否改变？"
    ]
  },
  "覆盖空间": {
    "en": "Covering Spaces",
    "msc": "57M10",
    "summary": "用连续覆盖在局部复制基空间，研究道路提升、正则覆盖、覆盖变换以及基本群对子群的分类。",
    "coreObjects": [
      "均匀覆盖邻域",
      "道路提升",
      "覆盖变换",
      "通用覆盖"
    ],
    "undergradBridge": "先分析复数指数映射的纤维与单位圆的绕数，再用基本群子群解释不同层数。",
    "keyPapers": [
      {
        "title": "Algebraic Topology",
        "authors": "Allen Hatcher",
        "year": 2002,
        "url": "https://pi.math.cornell.edu/~hatcher/AT/ATchapters.html",
        "note": "第 1.3 节覆盖空间给出提升和分类。"
      }
    ],
    "externalLinks": [
      {
        "label": "MathSciNet · MSC2020",
        "url": "https://mathscinet.ams.org/mathscinet/msc/msc2020.html"
      }
    ],
    "readingQuestions": [
      "从单位圆的三重覆盖出发，基底环路绕几次才会提升成同起点的环路？"
    ]
  }
});


// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R09.seminars = [
  ["连续映射","一般拓扑","原像","开集","在非第一可数空间为何要谨慎使用序列？"],
  ["函数空间拓扑","一般拓扑","紧开拓扑","求值映射","定义域的局部紧性有何作用？"],
  ["上同调论","代数拓扑","上链","杯积","加法群相同的空间如何用乘法区分？"],
  ["基本群","代数拓扑","环路","定端同伦","如何用提升终点区分圆周上的不同圈数？"],
  ["谱序列","代数拓扑","过滤","微分","每一页上取同调会保留哪些信息？"],
  ["特征类","代数拓扑","向量丛","上同调类","特征类如何阻碍整体非零截面？"],
  ["光滑流形","微分拓扑","图册","坐标变换","切向量分量在换图时如何变换？"],
  ["横截性理论","微分拓扑","横截交","余维","怎样据余维预测交集的维数？"],
  ["Morse 理论","微分拓扑","临界点指标","柄分解","跨过非退化临界值时子水平集如何变化？"],
  ["手术理论","微分拓扑","嵌入球面","法丛","选择不同标架为何会改变粘合结果？"],
  ["示性类","微分拓扑","Stiefel–Whitney 类","定向","第一类如何检测可定向性？"],
  ["流形分类","微分拓扑","同胚","微分同胚","光滑分类为何可能细于拓扑分类？"],
  ["三维流形","低维拓扑","素分解","基本群","连通和操作怎样反映在基本群上？"],
  ["纽结与链环理论","低维拓扑","纽结补空间","链接数","链接数为零是否保证链环可分离？"],
  ["映射类群","低维拓扑","Dehn 扭转","曲线交数","沿简单闭曲线扭转如何改变相交图样？"],
  ["双曲三维流形","低维拓扑","双曲体积","有限覆盖","取有限覆盖后总体积如何改变？"],
  ["Dehn 手术","低维拓扑","斜率","实心环面","不同斜率的填充如何改变第一同调？"],
  ["Heegaard 分解","低维拓扑","柄体","分割曲面","稳定化一次怎样改变分解亏格？"],
  ["几何化理论","几何拓扑","不可压环面","几何分块","切开环面如何隔离不同几何模型？"],
  ["低维几何拓扑","几何拓扑","曲面分类","欧拉示性数","仅知道欧拉示性数足以区分定向性吗？"],
  ["粗拓扑","几何拓扑","粗映射","无穷远端","移去越来越大的有界集能探测哪些整体特征？"],
  ["群与流形的拓扑联系","几何拓扑","基本群","万有覆盖","覆盖变换怎样恢复基底的基本群？"],
  ["Morse–Floer 理论","Floer 理论","梯度轨线","链复形","一维模空间的边界如何解释微分平方为零？"],
  ["辛 Floer 同调","Floer 理论","周期轨道","伪全纯柱面","作用量差如何控制连接轨道的能量？"],
  ["Seiberg–Witten 理论","Floer 理论","旋量","模空间","规范等价为何需要在计数前取商？"],
  ["规范场论与拓扑","Floer 理论","联络","曲率","规范变换下怎样提取坐标无关的数量？"],
  ["覆盖与基本群","代数拓扑","覆盖提升","子群指数","为什么连通覆盖的层数等于对应子群的指数？"]
];

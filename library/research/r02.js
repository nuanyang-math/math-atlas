(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R02 = {
    galaxy: "R02",
    entries: {
      "抽象代数与代数结构": {
        en: "Abstract Algebra and Algebraic Structures",
        msc: "16-XX / 20-XX",
        summary: "研究群、环、模、Lie 代数及其线性与几何表示，当代前沿向几何表示论、同调代数/稳定 ∞-范畴、团代数与量子代数深度演进。",
        coreObjects: ["有限单群与几何群论", "交换与非交换环模结构", "半单 Lie 群与量子群", "导出范畴、代数 K 理论与团代数"],
        undergradBridge: "以《高等代数》线性变换/标准型与《抽象代数》群环域为基础，向模论、张量积、同调代数与表示论跃升。",
        keyPapers: [
          { title: "Algebra (Revised 3rd Edition)", authors: "Serge Lang", year: 2002, note: "GTM 211，研究生抽象代数全景权威教材" },
          { title: "An Introduction to Homological Algebra", authors: "Charles A. Weibel", year: 1994, note: "导出函子、谱序列与群/Lie 代数上同调经典" }
        ],
        externalLinks: [
          { label: "arXiv math.RT (Representation Theory)", url: "https://arxiv.org/list/math.RT/recent" },
          { label: "arXiv math.RA (Rings and Algebras)", url: "https://arxiv.org/list/math.RA/recent" },
          { label: "arXiv math.GR (Group Theory)", url: "https://arxiv.org/list/math.GR/recent" }
        ],
        openProblems: ["特征 p 下约化代数群不可约表示特征标的显式计算（Lusztig/Riche–Williamson 方向）", "有限群块论中的 Broué 阿贝尔亏群猜想"]
      },
      "群论": {
        en: "Group Theory",
        msc: "20-XX",
        summary: "从有限单群分类与 p-群结构，延伸到无穷离散群的渐近几何、代数群和 Lie 群对称性，是描述整个数学与物理对称性的统一语言。",
        coreObjects: ["有限单群与 Sylow 结构", "几何与组合群论", "线性代数群与 Lie 群", "群上同调与扩张理论"],
        undergradBridge: "由拉格朗日定理、正规子群、商群、同构定理与群作用出发，进入 Sylow 定理、可解群与自由群呈现。",
        keyPapers: [
          { title: "Finite Group Theory", authors: "I. Martin Isaacs", year: 2008, note: "有限群结构与局部群论标准研究生教材" },
          { title: "The Classification of the Finite Simple Groups", authors: "D. Gorenstein, R. Lyons, R. Solomon", year: 1994, note: "有限单群分类第二代重构系列" }
        ],
        externalLinks: [
          { label: "arXiv math.GR", url: "https://arxiv.org/list/math.GR/recent" },
          { label: "nLab · Group", url: "https://ncatlab.org/nlab/show/group" }
        ],
        openProblems: ["有限单群分类定理的完全模块化简化与形式化", "Burnside 群及离散群的 sofic 性（是否每个群都是 sofic 群）"]
      },
      "环论与模论": {
        en: "Ring and Module Theory",
        msc: "13-XX / 16-XX",
        summary: "交换环论为概形与奇点理论提供局部坐标代数，非交换环与模范畴则构成表示论、代数 K 理论与非交换几何的代数骨架。",
        coreObjects: ["Noether 环、局部环与完备化", "投射、内射与平坦模", "维数理论与 Cohen–Macaulay 环", "Morita 等价与非交换环结构"],
        undergradBridge: "从环同态、素理想/极大理想、局部化与唯一分解整环出发，学习模的张量积与正合列。",
        keyPapers: [
          { title: "Commutative Algebra with a View Toward Algebraic Geometry", authors: "David Eisenbud", year: 1995, note: "GTM 150，几何直观极强的交换代数标准教材" },
          { title: "A First Course in Noncommutative Rings", authors: "T. Y. Lam", year: 2001, note: "GTM 131，非交换环论经典读本" }
        ],
        externalLinks: [
          { label: "arXiv math.AC (Commutative Algebra)", url: "https://arxiv.org/list/math.AC/recent" },
          { label: "Stacks Project · Commutative Algebra", url: "https://stacks.math.columbia.edu/tag/000Z" }
        ],
        openProblems: ["混合特征局部环上的同调猜想延续（在 Yves André 借助 Perfectoid 证明直和因子猜想之后的新问题）", "雅可比猜想（多元多项式自同构可逆判据）"]
      },
      "Lie 理论": {
        en: "Lie Theory",
        msc: "17B / 22E",
        summary: "研究连续对称群（Lie 群）及其无穷小切空间（Lie 代数），通过根系、Weyl 群与最高权理论完成半单结构的完整分类，并延伸至 Kac–Moody 代数与量子群。",
        coreObjects: ["指数映射与 Lie 对应", "Killing 型与半单分类（Dynkin 图）", "最高权表示与 Weyl 特征标公式", "仿射 Kac–Moody 代数与量子群"],
        undergradBridge: "由正交群、酉群、反对称矩阵与矩阵指数出发，理解矩阵群切空间上的交换子括号运算。",
        keyPapers: [
          { title: "Introduction to Lie Algebras and Representation Theory", authors: "James E. Humphreys", year: 1972, note: "GTM 9，半单 Lie 代数分类经典教材" },
          { title: "Infinite-Dimensional Lie Algebras", authors: "Victor G. Kac", year: 1990, note: "Kac–Moody 代数与仿射根系权威专著" }
        ],
        externalLinks: [
          { label: "arXiv math.RT", url: "https://arxiv.org/list/math.RT/recent" },
          { label: "arXiv math.QA (Quantum Algebra)", url: "https://arxiv.org/list/math.QA/recent" }
        ],
        openProblems: ["一般对称化双曲型 Kac–Moody 代数根重数的闭式规律", "约化 Lie 群酉对偶（Unitary Dual）的显式完整分类"]
      },
      "表示论": {
        en: "Representation Theory",
        msc: "20C / 22E46",
        summary: "通过线性空间上的对称作用解码抽象群、代数与量子群的内部结构；当代前沿融合了反常层、范畴化、团代数与几何 Langlands 对偶。",
        coreObjects: ["特征标理论与正交关系", "诱导表示与 Frobenius 互反", "Kazhdan–Lusztig 理论与几何表示论", "Quiver 表示、团代数与范畴化"],
        undergradBridge: "将《高等代数》的直和分解、不变子空间与若尔当标准型与《抽象代数》群作用结合，从有限群特征标表起步。",
        keyPapers: [
          { title: "Representation Theory: A First Course", authors: "William Fulton, Joe Harris", year: 1991, note: "GTM 129，例子丰沛的有限群与 Lie 群表示论名著" },
          { title: "Representation Theory and Complex Geometry", authors: "Neil Chriss, Victor Ginzburg", year: 1997, note: "几何表示论奠基教材" }
        ],
        externalLinks: [
          { label: "arXiv math.RT", url: "https://arxiv.org/list/math.RT/recent" },
          { label: "nLab · Representation Theory", url: "https://ncatlab.org/nlab/show/representation+theory" }
        ],
        openProblems: ["一般约化群的模表示（特征 p）特征标公式与 p-典范基计算", "对称群 Kronecker 系数与 plethysm 系数的组合正性解释"]
      },
      "同调代数": {
        en: "Homological Algebra",
        msc: "18G",
        summary: "利用链复形、导出函子（Ext/Tor）、谱序列、导出范畴与稳定 ∞-范畴精确度量代数和几何中“正合性失效”的障碍。",
        coreObjects: ["投射/内射分解与 Ext、Tor", "Grothendieck 谱序列", "三角范畴与导出范畴 D(A)", "稳定 ∞-范畴与高阶同调"],
        undergradBridge: "从群/环同构定理、正合列与线性空间对偶函子起步，掌握蛇引理、五引理与长正合序列。",
        keyPapers: [
          { title: "An Introduction to Homological Algebra", authors: "Charles A. Weibel", year: 1994, note: "同调代数标准教材" },
          { title: "Methods of Homological Algebra", authors: "S. I. Gelfand, Yu. I. Manin", year: 2003, note: "导出范畴与反常层视角经典著作" }
        ],
        externalLinks: [
          { label: "Stacks Project · Homological Algebra", url: "https://stacks.math.columbia.edu/tag/010W" },
          { label: "arXiv math.KT", url: "https://arxiv.org/list/math.KT/recent" }
        ],
        openProblems: ["导出范畴等价下代数簇双有理不变量（如 Bondal–Orlov / Kuznetsov 猜想）的精细刻画"]
      },
      "非交换代数": {
        en: "Noncommutative Algebra",
        msc: "16-XX / 46L",
        summary: "打破乘法交换律后研究结合代数、量子包络代数、算子代数以及非交换几何中的广义坐标环，与数学物理和量子信息紧密互动。",
        coreObjects: ["Wedderburn–Artin 分解与 Brauer 群", "Hopf 代数与量子群", "非交换射影几何（Artin–Schelter 正则代数）", "谱三元组与非交换概率"],
        undergradBridge: "从矩阵环、四元数代数与非交换群环出发，学习单环、半单环与张量代数构造。",
        keyPapers: [
          { title: "Noncommutative Geometry", authors: "Alain Connes", year: 1994, note: "以算子代数与 K-同调重塑几何学的奠基专著" }
        ],
        externalLinks: [
          { label: "arXiv math.RA", url: "https://arxiv.org/list/math.RA/recent" },
          { label: "arXiv math.OA", url: "https://arxiv.org/list/math.OA/recent" }
        ],
        openProblems: ["非交换射影平面之外高维 Artin–Schelter 正则代数的完整分类"]
      },
      "K 理论与代数结构": {
        en: "K-theory and Algebraic Structures",
        msc: "19-XX",
        summary: "把向量丛或投射模的直和群化为 Grothendieck 群 K₀ 并推广至 Quillen/Waldhausen 高阶 K 群，串联代数几何、算术数论、算子代数与拓扑指标定理。",
        coreObjects: ["K₀、Whitehead 群 K₁ 与 Milnor K 理论", "Quillen Q-构造与高阶代数 K 理论", "拓扑 K 理论与 Bott 周期性", "迹方法（TC/THH）与动机滤过"],
        undergradBridge: "从线性空间的维数不变量、自由模与稳定等价概念出发，理解行列式如何进入 K₁ 群。",
        keyPapers: [
          { title: "The K-book: An Introduction to Algebraic K-Theory", authors: "Charles A. Weibel", year: 2013, note: "代数 K 理论系统教材" }
        ],
        externalLinks: [
          { label: "arXiv math.KT", url: "https://arxiv.org/list/math.KT/recent" },
          { label: "nLab · K-theory", url: "https://ncatlab.org/nlab/show/K-theory" }
        ],
        openProblems: ["Beilinson–Lichtenbaum 之后的特殊值猜想（Tamagawa 数猜想）与环谱 K 理论计算"]
      },
      "泛代数": {
        en: "Universal Algebra",
        msc: "08-XX",
        summary: "抽离具体运算名称研究一般代数簇（Varieties）、同余格、自由代数与克隆理论，在约束满足问题（CSP）复杂性分类与逻辑代数中发挥关键作用。",
        coreObjects: ["Birkhoff HSP 定理", "同余格与模格/分配格", "布尔代数与 Stone 对偶", "克隆（Clone）与多态性（CSP）"],
        undergradBridge: "将群、环、格的同态定理与商结构抽象为同余关系与等式簇理论。",
        keyPapers: [
          { title: "A Course in Universal Algebra", authors: "Stanley Burris, H. P. Sankappanavar", year: 1981, note: "免费公开的泛代数标准教科书" }
        ],
        externalLinks: [
          { label: "arXiv math.LO", url: "https://arxiv.org/list/math.LO/recent" },
          { label: "nLab · Universal Algebra", url: "https://ncatlab.org/nlab/show/universal+algebra" }
        ],
        openProblems: ["无限域约束满足问题（Infinite-domain CSP）的泛代数复杂性二分法猜想"]
      },
      "特征标理论": {
        en: "Character Theory",
        msc: "20C15",
        summary: "以线性表示的迹（特征标）作为群上的类函数，将矩阵表示的分解转化为内积空间的正交展开，是证明 Burnside pᵃqᵇ 定理、Feit–Thompson 奇数阶定理的核心武器。",
        coreObjects: ["不可约特征标与正交关系", "特征标表与正规子群识别", "Brauer 模特征标与块理论", "Deligne–Lusztig 虚特征标"],
        undergradBridge: "具备线性代数矩阵迹、酉内积与有限群共轭类概念后，可直接动手计算对称群 S₃、S₄ 的特征标表。",
        keyPapers: [
          { title: "Character Theory of Finite Groups", authors: "I. Martin Isaacs", year: 1976, note: "有限群特征标理论最经典教材" }
        ],
        externalLinks: [
          { label: "arXiv math.RT", url: "https://arxiv.org/list/math.RT/recent" },
          { label: "arXiv math.GR", url: "https://arxiv.org/list/math.GR/recent" }
        ],
        openProblems: ["McKay 猜想的推广（Alperin 权猜想与 Brauer 高度零猜想的块论统一）"]
      },
      "团代数": {
        en: "Cluster Algebras",
        msc: "13F60",
        summary: "由 Fomin 与 Zelevinsky 为研究全正性与典范基创立的交换代数结构，通过组合变异（Mutation）递归生成团变量，惊人地联结了箭图表示、双曲曲面 Teichmüller 空间、可积系统与散射振幅。",
        coreObjects: ["种子（Seed）与箭图/矩阵变异", "Laurent 现象与正性定理", "有限型团代数的 Dynkin 分类", "团范畴与散射图"],
        undergradBridge: "从行列式 Plücker 关系、Gr(2,n) 坐标环与有向箭图出发，直接体验变异操作保持 Laurent 多项式结构。",
        keyPapers: [
          { title: "Cluster Algebras I: Foundations", authors: "Sergey Fomin, Andrei Zelevinsky", year: 2002, note: "创立团代数领域的奠基论文（JAMS）" },
          { title: "Canonical Bases for Cluster Algebras", authors: "M. Gross, P. Hacking, S. Keel, M. Kontsevich", year: 2018, note: "以散射图彻底证明团代数正性猜想的突破论文" }
        ],
        externalLinks: [
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" },
          { label: "arXiv math.RT", url: "https://arxiv.org/list/math.RT/recent" }
        ],
        openProblems: ["一般非对称化与量子团代数的典范基显式构造及其在四维规范场振幅中的应用"]
      },
      "稳定 ∞-范畴": {
        en: "Stable Infinity-Categories",
        msc: "18N60 / 55P42",
        summary: "在 ∞-范畴层面要求拉回方框与推出方框等价（即悬垂函子可逆），以无损高阶同伦相干的方式取代经典三角范畴，成为导出代数几何、谱代数几何与现代同调代数的统一舞台。",
        coreObjects: ["纤维序列与余纤维序列", "谱（Spectra）的稳定 ∞-范畴", "t-结构与对称幺半结构", "高阶 Morita 理论与非交换动机"],
        undergradBridge: "在理解链复形同伦等价、导出范畴 D(R) 与映射锥之后，体悟为何三角范畴的锥不具函子性而稳定 ∞-范畴自然修复这一缺陷。",
        keyPapers: [
          { title: "Higher Algebra", authors: "Jacob Lurie", year: 2017, note: "稳定 ∞-范畴与高阶代数系统专著" }
        ],
        externalLinks: [
          { label: "nLab · Stable (∞,1)-category", url: "https://ncatlab.org/nlab/show/stable+(infinity,1)-category" },
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" }
        ],
        openProblems: ["稳定 ∞-范畴局部化与色度过滤在代数 K 理论赤色移位（Redshift）中的结构规律"]
      },
      "几何表示论": {
        en: "Geometric Representation Theory",
        msc: "22E47 / 14F08",
        summary: "利用旗流形、Springer 纤维、D-模与反常层（Perverse Sheaves）等代数几何对象实现代数结构的表示，在证明 Kazhdan–Lusztig 猜想与推进几何 Langlands 纲领中立下奇功。",
        coreObjects: ["Beilinson–Bernstein 局部化与 D-模", "反常层与分解定理", "几何 Satake 等价", "Springer 对应与 Hecke 范畴"],
        undergradBridge: "将射影空间/旗流形、Lie 代数表示与层上同调结合，理解几何空间的上同调如何自然承载代数群作用。",
        keyPapers: [
          { title: "Geometric Representation Theory and Extended Affine Lie Algebras", authors: "D. Gaitsgory 等", year: 2024, note: "当代几何表示论与几何 Langlands 核心脉络" }
        ],
        externalLinks: [
          { label: "arXiv math.RT", url: "https://arxiv.org/list/math.RT/recent" },
          { label: "nLab · Geometric Representation Theory", url: "https://ncatlab.org/nlab/show/geometric+representation+theory" }
        ],
        openProblems: ["模系数（特征 p）几何 Satake 与局部几何 Langlands 的完整等价构造"]
      },
      "非交换几何": {
        en: "Noncommutative Geometry",
        msc: "58B34",
        summary: "循着 Gelfand–Naimark 对偶把空间替换为非交换 C* 代数与谱三元组 (A, H, D)，使奇异商空间、叶状空间与量子时空得以进行微分、积分与指标计算。",
        coreObjects: ["Gelfand 对偶与非交换环面", "循环同调与 Chern 特征标", "谱三元组（Spectral Triples）与 Dirac 算子", "Baum–Connes 猜想"],
        undergradBridge: "由紧空间连续函数环 C(X)、Hilbert 空间自伴算子与微分几何 Dirac 算子出发，领会“从代数重构度量”。",
        keyPapers: [
          { title: "Noncommutative Geometry", authors: "Alain Connes", year: 1994, note: "非交换几何奠基著作" }
        ],
        externalLinks: [
          { label: "arXiv math.OA", url: "https://arxiv.org/list/math.OA/recent" },
          { label: "nLab · Noncommutative Geometry", url: "https://ncatlab.org/nlab/show/noncommutative+geometry" }
        ],
        openProblems: ["一般离散群（尤其含 Kazhdan 性质 (T) 或扩张子结构）的 Baum–Connes 组装映射猜想"]
      },
      "量子群": {
        en: "Quantum Groups",
        msc: "17B37",
        summary: "由 Drinfeld 与 Jimbo 为求解量子 Yang–Baxter 方程创立的半单包络代数 q-形变 Hopf 代数，通过 R-矩阵与典范基深刻连接三维拓扑量子不变量（Jones/Witten–Reshetikhin–Turaev）、可积自旋链与几何表示论。",
        coreObjects: ["量子包络代数 U_q(g) 与通用 R-矩阵", "Kashiwara 晶体基与 Lusztig 典范基", "辫子张量范畴与纽结量子不变量", "单位根处的小量子群与仿射量子群"],
        undergradBridge: "由半单 Lie 代数 sl₂ 的生成元关系出发，把交换子关系中的整数变为 q-整数 [n]_q 即可直接触碰量子群。",
        keyPapers: [
          { title: "Quantum Groups", authors: "Vladimir G. Drinfeld", year: 1986, note: "ICM 1986 菲尔兹奖奠基报告，正式提出量子群与拟三角 Hopf 代数框架" }
        ],
        externalLinks: [
          { label: "arXiv math.QA", url: "https://arxiv.org/list/math.QA/recent" }
        ],
        openProblems: ["仿射与椭圆量子群表示范畴与三维规范场/代数几何模空间之间的完整几何实现对应"]
      },
      "导出范畴": {
        en: "Derived Categories",
        msc: "18G80 / 14F08",
        summary: "Verdier 按 Grothendieck 构想将阿贝尔范畴的链复形按拟同构局部化得到的范畴，现已成为代数几何（凝聚层导出范畴 D^b Coh）、表示论与同调镜像对称的核心不变量与计算语言。",
        coreObjects: ["拟同构局部化与导出函子 RHom / ⊗^L", "半正交分解（Bondal–Orlov / Kuznetsov）", "Fourier–Mukai 变换与导出等价", "dg-增强与稳定 ∞-范畴提升"],
        undergradBridge: "从同调代数中的投射分解和长正合序列起步，理解“保留整个复形而非只取同调群”为何能挽回大量几何信息。",
        keyPapers: [
          { title: "Fourier–Mukai Transforms in Algebraic Geometry", authors: "Daniel Huybrechts", year: 2006, note: "导出范畴与代数几何导出等价权威教材" }
        ],
        externalLinks: [
          { label: "Stacks Project · Derived Categories", url: "https://stacks.math.columbia.edu/tag/05QI" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["双有理等价与导出等价之间的 D-等价猜想（Bondal–Orlov / Kawamata）与有理性导出障碍"]
      },
      "代数 K 理论": {
        en: "Algebraic K-Theory",
        msc: "19D",
        summary: "将有限生成投射模的同构类群化为 K₀，并经 Quillen 高阶 K 群与拓扑循环同调（TC，Nikolaus–Scholze）联结代数数论 ζ 函数特殊值、算术几何棱柱上同调与高维流形手术障碍。",
        coreObjects: ["Grothendieck 群 K₀、K₁ 与 Milnor K 理论", "Quillen 局部化与去环化序列", "Voevodsky 范数剩余同构（Bloch–Kato 猜想解决）", "拓扑霍赫希尔德/循环同调（THH/TC）迹方法"],
        undergradBridge: "从向量空间维数、矩阵行列式与群环 Whitehead 挠率出发，迈向谱同伦构造。",
        keyPapers: [
          { title: "On Topological Cyclic Homology", authors: "Thomas Nikolaus, Peter Scholze", year: 2018, note: "Acta Mathematica，彻底简化并革新当代高阶代数 K 理论计算工具的里程碑论文" }
        ],
        externalLinks: [
          { label: "arXiv math.KT", url: "https://arxiv.org/list/math.KT/recent" }
        ],
        openProblems: ["整数环 Z 的高阶代数 K 群 K_n(Z) 挠部分与 Kummer–Vandiver 猜想的完整确定"]
      }
    },
    meta: {
      "有限群论": ["Finite Group Theory", "20D", "研究有限群的 Sylow 子群、局部结构、单群分类及置换群作用。"],
      "无限群论": ["Infinite Group Theory", "20E", "探讨无限生成或有限呈现群的增长性、可解性、剩余有限性与自同构。"],
      "几何群论": ["Geometric Group Theory", "20F65", "通过 Cayley 图、拟等距与双曲群作用从大尺度几何视角研究离散群。"],
      "组合群论": ["Combinatorial Group Theory", "20F05", "围绕生成元与关系呈现、字问题、共轭问题及小消去理论研究群。"],
      "代数群": ["Algebraic Groups", "20G", "同时具有代数簇与群结构的对象（如 GL_n、SL_n），构成约化群分类与数论核心。"],
      "Lie 群": ["Lie Groups", "22E", "光滑流形上的群结构，统一描述连续几何对称与物理学中的规范群。"],
      "交换群": ["Abelian Groups", "20K", "研究挠子群、可除群与无穷秩无挠交换群的同调分类结构。"],
      "局部紧群": ["Locally Compact Groups", "22D", "带有 Haar 测度的拓扑群，支撑调和分析、酉表示与局部域数论。"],
      "赋值群": ["Valuation Groups", "13A18", "有序交换群作为环上赋值的值群，用于研究局部域、奇点与刚性几何。"],
      "形式群": ["Formal Groups", "14L05", "以形式幂级数定义群律，在椭圆曲线算术与代数拓扑复配边理论中至关重要。"],
      "交换环论": ["Commutative Ring Theory", "13A", "研究素理想谱、局部化、完备化与维数理论，直接服务代数几何。"],
      "非交换环论": ["Noncommutative Ring Theory", "16D", "分析不满足乘法交换律的环的根、单性、斜域与模范畴等价。"],
      "模论": ["Module Theory", "16D10", "把域上的向量空间推广到环上，研究自由、投射、内射与平坦模结构。"],
      "Artin 环": ["Artinian Rings", "16P20", "满足理想降链条件的环，可借助 Wedderburn–Artin 与 Krull–Schmidt 精细分解。"],
      "Noether 环": ["Noetherian Rings", "13E05", "满足理想升链条件的环，保证多项式环与局部几何对象的有限生成性。"],
      "局部环": ["Local Rings", "13H", "具有唯一极大理想的交换环，精确编码代数簇在单个点附近的无穷小邻域。"],
      "整环": ["Integral Domains", "13G05", "无零因子的交换环，研究唯一分解（UFD）、主理想整环（PID）与 Dedekind 整环。"],
      "环表示": ["Representations of Rings", "16G", "把结合环或代数映入矩阵/自同态环，利用 Auslander–Reiten 理论分析模范畴。"],
      "环的同调性质": ["Homological Properties of Rings", "13D / 16E", "以整体维数、深度、正则性与 Gorenstein 性质刻画环的代数奇点。"],
      "Lie 代数": ["Lie Algebras", "17B", "带反对称且满足 Jacobi 恒等式括号运算的向量空间，即 Lie 群的无穷小线性化。"],
      "半单 Lie 代数": ["Semisimple Lie Algebras", "17B20", "无非零可解理想的 Lie 代数，由根系与 Dynkin 图完全分类。"],
      "根系与权理论": ["Root Systems and Weight Theory", "17B22", "以有限反射群和格点多面体组合地编码半单 Lie 代数及其表示结构。"],
      "量子群": ["Quantum Groups", "17B37", "半单包络代数或函数代数的非交换非余交换 Hopf 形变，联系纽结不变量与可积模型。"],
      "无限维 Lie 代数": ["Infinite-Dimensional Lie Algebras", "17B65", "涵盖 Virasoro、环路代数与向量场代数，广泛现身于共形场论与可积 PDE。"],
      "Kac–Moody 代数": ["Kac–Moody Algebras", "17B67", "由广义 Cartan 矩阵生成的无限维 Lie 代数，其中仿射型直接联系模形式与弦论。"],
      "有限群表示论": ["Representation Theory of Finite Groups", "20C", "研究有限群在复数域与特征 p 域上的矩阵表示、特征标与模块结构。"],
      "Lie 群表示论": ["Representation Theory of Lie Groups", "22E46", "刻画紧致与非紧约化 Lie 群在 Hilbert 空间上的酉表示与调和分析。"],
      "Lie 代数表示论": ["Representation Theory of Lie Algebras", "17B10", "研究最高权模、Verma 模、范畴 O 与无限维表示的特征标公式。"],
      "代数群表示论": ["Representation Theory of Algebraic Groups", "20G05", "研究约化代数群在任意特征域上的有理表示、倾斜模与 Steinberg 张量积。"],
      "量子群表示论": ["Representation Theory of Quantum Groups", "17B37", "研究量子群的晶体基、典范基与单位根处的模表示行为。"],
      "Quiver 表示论": ["Quiver Representations", "16G20", "研究有向图（箭图）上的向量空间赋值与 Gabriel 定理、Hall 代数及团范畴。"],
      "特征 p 表示论": ["Modular Representation Theory", "20C20", "当域特征整除群阶时 Maschke 定理失效，催生块论、亏群与 p-典范基研究。"],
      "同调代数基础": ["Foundations of Homological Algebra", "18G05", "围绕阿贝尔范畴、链复形、同调群、蛇引理与长正合列建立基本计算规则。"],
      "导出函子": ["Derived Functors", "18G10", "通过投射或内射分解把半正合函子延拓为度量非正合障碍的上同调函子族。"],
      "Ext 与 Tor": ["Ext and Tor Functors", "18G15", "分别作为 Hom 与张量积的导出函子，分类模扩张并刻画平坦性与相交重数。"],
      "导出范畴": ["Derived Categories", "18G80", "对链复形范畴按拟同构局部化而得，将同调等价的对象与函子统一于单一框架。"],
      "三角范畴": ["Triangulated Categories", "18G80", "用平移函子与区分三角形公理化导出范畴与稳定同伦范畴的公共代数结构。"],
      "稳定范畴": ["Stable Categories", "18G80", "对投射对象取商后形成的范畴（如 Frobenius 范畴的稳定范畴），刻画模表示形变。"],
      "导出代数几何中的同调方法": ["Homological Methods in Derived Algebraic Geometry", "14A30", "借助导出张量积、余切复形与 dg-范畴处理非横截相交与奇异模空间。"],
      "非交换环": ["Noncommutative Rings", "16-XX", "研究除环、斜多项式环、矩阵环与结合代数的结构分解定理。"],
      "量子代数": ["Quantum Algebra", "17B37", "涵盖量子群、辫子范畴、Yangian 与变形量子化的代数结构群落。"],
      "算子代数的代数结构": ["Algebraic Structures of Operator Algebras", "46L", "研究 C* 代数与 von Neumann 代数的投影格、理想与 K 理论不变量。"],
      "非交换概率": ["Noncommutative Probability", "46L53", "以非交换代数配状态取代经典概率空间，包含量子概率与自由概率。"],
      "代数 K 理论": ["Algebraic K-Theory", "19D", "通过环上投射模与精确范畴构造高阶不变量，连接数论特殊值与代数圈。"],
      "拓扑 K 理论": ["Topological K-Theory", "19L", "研究紧致空间上实/复向量丛的稳定等价类及其在 Atiyah–Singer 指标定理中的应用。"],
      "高阶 K 理论": ["Higher K-Theory", "19D", "借助 Quillen 构造、Waldhausen S-构造与谱方法定义并计算 K_n (n ≥ 2)。"],
      "代数结构分类": ["Classification of Algebraic Structures", "16G", "运用不变量、形变上同调与模空间对给定类别的代数对象建立分类体系。"],
      "格论": ["Lattice Theory", "06B", "研究任意两元具上下确界的偏序集及其在射影几何、子群格与逻辑中的应用。"],
      "布尔代数": ["Boolean Algebras", "06E", "以补分配格抽象命题逻辑与集合运算，并通过 Stone 对偶联系零维紧空间。"],
      "万有代数": ["Universal Algebra", "08A", "研究一般运算族的等式公理体系、自由代数与簇论。"],
      "代数结构的公理化": ["Axiomatization of Algebraic Structures", "08B", "探讨由等式或拟等式刻画的代数类及其 Birkhoff 封闭性质。"],
      "同余理论": ["Congruence Theory", "08A30", "通过保持全部运算的等价关系（同余）及其格结构统一刻画商代数。"],
      "特征标正交性": ["Character Orthogonality", "20C15", "有限群不可约特征标在类函数空间中构成标准正交基，直接决定表示重数分解。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R02.seminars = [
  ["有限群论","群论","共轭类","Sylow 子群","怎样用类方程与子群计数限制群的结构？"],
  ["无限群论","群论","有限生成","挠元","有限生成和每个元素有限阶能否共同迫使群有限？"],
  ["组合群论","群论","自由群","群表示式","给生成元添一条关系时哪些约化词会等价？"],
  ["代数群","群论","矩阵群","正则映射","怎样把可逆性条件改写成多项式方程？"],
  ["Lie 群","群论","单参数子群","指数映射","群乘法的无穷小信息如何给出李括号？"],
  ["交换群","群论","挠子群","直和分解","怎样用各素数对应的分量区分同阶有限交换群？"],
  ["局部紧群","群论","Haar 测度","模函数","左平移不变何时同时意味着右平移不变？"],
  ["赋值群","群论","有序群","值群","赋值域的乘法如何转化为值群上的加法？"],
  ["形式群","群论","形式群律","幂级数","在单位元附近用幂级数表达结合律会限制哪些系数？"],
  ["交换环论","环论与模论","素谱","局部化","把乘法集中的元素变成单位后哪些素理想保留？"],
  ["非交换环论","环论与模论","单边理想","中心","矩阵环中如何找出左理想却非右理想的集合？"],
  ["模论","环论与模论","子模","商模","从线性空间换成模时补空间为什么可能不存在？"],
  ["Artin 环","环论与模论","降链条件","根基","怎样从理想链稳定性读出有限长度现象？"],
  ["Noether 环","环论与模论","升链条件","有限生成","如何用逐次添生成元证明两个条件等价？"],
  ["局部环","环论与模论","极大理想","剩余域","为何非单位元恰好组成唯一极大理想？"],
  ["整环","环论与模论","分式域","消去律","若存在零因子，构造分式域会在哪一步失败？"],
  ["环表示","环论与模论","模作用","环同态","给出环作用和给出到自同态环的同态怎样互译？"],
  ["环的同调性质","环论与模论","投射维数","消解","哪些短正合列的分裂能缩短投射消解？"],
  ["Lie 代数","Lie 理论","李括号","Jacobi 恒等式","交换子满足 Jacobi 恒等式时各乘积如何抵消？"],
  ["半单 Lie 代数","Lie 理论","Killing 型","根分解","在复半单情形，根向量如何反映伴随表示的权？"],
  ["根系与权理论","Lie 理论","Cartan 子代数","最高权","简单根方向的升降操作怎样改变权？"],
  ["无限维 Lie 代数","Lie 理论","环路代数","中心扩张","增加中心元会如何修改模态的交换关系？"],
  ["Kac–Moody 代数","Lie 理论","广义 Cartan 矩阵","实根与虚根","仿射情形中零长度根怎样出现？"],
  ["有限群表示论","表示论","不可约表示","群代数","平均投影何时能构造不变补空间？"],
  ["Lie 群表示论","表示论","酉表示","矩阵系数","紧群上的积分如何提供不变内积？"],
  ["Lie 代数表示论","表示论","最高权模","包络代数","给出最高权向量后如何产生其余权空间？"],
  ["代数群表示论","表示论","有理表示","代数环面","限制到环面如何得到权的分解？"],
  ["量子群表示论","表示论","量子包络代数","张量积","余乘法的非对称性怎样影响交换两个张量因子？"],
  ["Quiver 表示论","表示论","箭图","路径代数","怎样由箭上的线性映射得到路径代数的模？"],
  ["特征 p 表示论","表示论","模表示","群阶","特征整除群阶时平均投影为何不能直接使用？"],
  ["同调代数基础","同调代数","链复形","同调群","边界包含在闭链中依赖哪条复合关系？"],
  ["导出函子","同调代数","内射消解","正合性","左正合函子失去的满射信息怎样由一阶导出函子记录？"],
  ["Ext 与 Tor","同调代数","扩张类","张量积","怎样通过一个短自由消解分别计算 Ext 与 Tor？"],
  ["三角范畴","同调代数","移位函子","映射锥","链映射的锥如何连接两个复形的同调？"],
  ["稳定范畴","同调代数","稳定同态","投射对象","把经投射模分解的映射视为零会消去哪类对象？"],
  ["导出代数几何中的同调方法","同调代数","余切复形","高阶交","非横截相交多出的同调记录什么重数信息？"],
  ["非交换环","非交换代数","中心化子","矩阵单位","如何逐个测试一个矩阵是否与全环交换？"],
  ["量子代数","非交换代数","变形参数","量子平面","改变两个生成元的交换比例会改变哪些中心单项式？"],
  ["算子代数的代数结构","非交换代数","对合","投影","怎样用部分等距元比较两个投影？"],
  ["非交换概率","非交换代数","非交换矩","自由独立","乘积因子换序后混合矩是否仍然相同？"],
  ["拓扑 K 理论","K 理论与代数结构","向量丛","Grothendieck 群","加入平凡丛为何可能消除原有非同构性？"],
  ["高阶 K 理论","K 理论与代数结构","精确范畴","K 群","短正合列在零阶群中给出哪些关系？"],
  ["代数结构分类","K 理论与代数结构","同构不变量","分类函子","怎样判断一组不变量能否区分所有同构类？"],
  ["格论","泛代数","交与并","分配性","如何从子空间格构造分配律失效的例子？"],
  ["布尔代数","泛代数","补元","超滤子","如何用超滤子把代数元素映成集合？"],
  ["万有代数","泛代数","运算签名","恒等式","一个恒等式在直积和同态像下为何保持？"],
  ["代数结构的公理化","泛代数","等式公理","代数簇","消去律为什么难用无条件等式直接表达？"],
  ["同余理论","泛代数","相容等价关系","商代数","关系与各个运算相容为何能保证商运算良定义？"],
  ["特征标正交性","表示论","类函数内积","不可约特征标","怎样由特征标的内积读出不可约因子的重数？"]
];

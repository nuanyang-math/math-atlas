(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R04 = {
    galaxy: "R04",
    entries: {
      "代数几何": {
        en: "Algebraic Geometry",
        msc: "14-XX",
        summary: "研究多项式方程组定义的几何空间及其概形、层上同调、双有理分类与模空间，当代前沿涵盖导出与谱代数几何、Bridgeland 稳定性、热带几何及同调镜像对称。",
        coreObjects: ["概形与层上同调", "极小模型纲领（MMP）", "曲线与向量丛模空间", "导出代数几何、Hodge 模与镜像对称"],
        undergradBridge: "从《抽象代数》的交换环/理想/局部化与《复变函数》的黎曼球面出发，经由经典代数簇过渡到 Grothendieck 概形语言。",
        keyPapers: [
          { title: "Algebraic Geometry", authors: "Robin Hartshorne", year: 1977, note: "GTM 52，现代概形代数几何经典圣经" },
          { title: "The Rising Sea: Foundations of Algebraic Geometry", authors: "Ravi Vakil", year: 2024, note: "以现代范畴与练习驱动的详尽研究生教材" }
        ],
        externalLinks: [
          { label: "Stacks Project", url: "https://stacks.math.columbia.edu/" },
          { label: "arXiv math.AG (Algebraic Geometry)", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["Hodge 猜想（千禧年七大难题之一）", "高维极大模型纲领中的丰度猜想（Abundance Conjecture）", "正特征域上的高维奇点消解（维数 ≥ 4）"]
      },
      "代数簇": {
        en: "Algebraic Varieties",
        msc: "14A10 / 14J",
        summary: "研究定义在域上的经典多项式零点集，按维数从代数曲线（黎曼曲面）、Enriques–Kodaira 代数曲面分类推进至高维 Fano 与 Calabi–Yau 簇。",
        coreObjects: ["Hilbert 零点定理与 Zariski 拓扑", "代数曲线与 Riemann–Roch 定理", "代数曲面分类与奇点理论", "高维 Fano 与 Calabi–Yau 簇"],
        undergradBridge: "由圆锥曲线、多项式环理想与黎曼球面起步，理解射影空间如何消除无穷远例外点并统一 Bézout 定理。",
        keyPapers: [
          { title: "Basic Algebraic Geometry 1 & 2", authors: "Igor R. Shafarevich", year: 2013, note: "从几何直觉自然过渡到概形的经典入门" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "Stacks Project · Varieties", url: "https://stacks.math.columbia.edu/tag/020D" }
        ],
        openProblems: ["四维射影空间中一般三次超曲面的有理性判定（Rationality of Cubic Fourfolds）"]
      },
      "概形理论": {
        en: "Scheme Theory",
        msc: "14A15",
        summary: "Grothendieck 用交换环素谱 Spec(A) 与局部环化空间重构代数几何，自然容纳幂零元（无穷小形变）、非闭域与整数环上的算术几何。",
        coreObjects: ["仿射概形 Spec(A) 与结构层", "凝聚层与 Čech/导出层上同调", "平坦态射、光滑态射与基变换", "代数叠（Deligne–Mumford / Artin Stacks）"],
        undergradBridge: "先掌握交换环素理想、局部化与模的张量积，再将环同态对偶地解读为空间之间的态射。",
        keyPapers: [
          { title: "The Geometry of Schemes", authors: "David Eisenbud, Joe Harris", year: 2000, note: "GTM 197，以几何例子诠释幂零元与函子点视角" }
        ],
        externalLinks: [
          { label: "Stacks Project · Schemes", url: "https://stacks.math.columbia.edu/tag/01II" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["在正特征与混合特征中发展可与复几何匹敌的局部奇点与上同调消没工具"]
      },
      "双有理几何": {
        en: "Birational Geometry",
        msc: "14E",
        summary: "在同构于有理函数域的意义下分类高维代数簇，极小模型纲领（Mori–Birkar–Cascini–Hacon–McKernan）把任意簇通过翻转与缩并归约至 Fano、Calabi–Yau 或典范极小模型。",
        coreObjects: ["爆破（Blow-up）与 Hironaka 奇点消解", "极小模型纲领（MMP）与翻转（Flips）", "K-稳定性与 Fano 簇有界性（BAB 猜想解决）", "有理性障碍与稳定有理性"],
        undergradBridge: "从域扩张（有理函数域）、克雷莫纳变换与平面曲线奇点爆破起步。",
        keyPapers: [
          { title: "Birational Geometry of Algebraic Varieties", authors: "János Kollár, Shigefumi Mori", year: 1998, note: "极小模型纲领最经典权威教材" },
          { title: "Singularities of Linear Systems and Boundedness of Fano Varieties", authors: "Caucher Birkar", year: 2021, note: "证明 BAB 猜想并获菲尔兹奖的突破论文（Annals）" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["高维丰度猜想（Abundance Conjecture）与翻转终止猜想（Termination of Flips）", "任意维数正特征域上的 Hironaka 型奇点消解"]
      },
      "模空间理论": {
        en: "Moduli Spaces",
        msc: "14D20 / 14H10",
        summary: "把一类几何对象（如亏格 g 曲线、向量丛、凝聚层）的全体同构类组装成新的代数空间或叠，并通过形变理论、GIT 商与 Bridgeland 稳定性刻画其双有理与上同调结构。",
        coreObjects: ["Deligne–Mumford 稳定曲线模空间 M̄_{g,n}", "Mumford 几何不变量理论（GIT）", "K-模空间与 Bridgeland 稳定性条件", "形变理论与障碍空间"],
        undergradBridge: "由交比（四个点的模空间）、椭圆曲线 j-不变量与 Grassmannian 线性子空间模空间作为具体原型入门。",
        keyPapers: [
          { title: "Moduli of Curves", authors: "Joe Harris, Ian Morrison", year: 1998, note: "GTM 187，曲线模空间几何导论" }
        ],
        externalLinks: [
          { label: "Stacks Project · Algebraic Stacks", url: "https://stacks.math.columbia.edu/tag/026N" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["高亏格曲线模空间 M_g 的双有理类型（尤其 g = 17..21 区间）与完整 tautological 环关系"]
      },
      "Hodge 理论": {
        en: "Hodge Theory",
        msc: "14C30 / 32G20",
        summary: "利用 Kähler 度量上的调和形式把复代数簇的上同调正交分解为 (p,q) 分量，并借混合 Hodge 结构、周期映射与 Saito Hodge 模深入刻画奇异簇和族退化。",
        coreObjects: ["Hodge 分解与硬 Lefschetz 定理", "Deligne 混合 Hodge 结构", "Griffiths 周期映射与变分 Hodge 结构", "Saito 混合 Hodge 模"],
        undergradBridge: "需串联复流形、微分形式 de Rham 上同调与椭圆算子 Laplace 调和理论。",
        keyPapers: [
          { title: "Hodge Theory and Complex Algebraic Geometry I & II", authors: "Claire Voisin", year: 2002, note: "当代 Hodge 理论最权威研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "Clay Millennium · Hodge Conjecture", url: "https://www.claymath.org/millennium-problems/hodge-conjecture/" }
        ],
        openProblems: ["Hodge 猜想：任意光滑射影复代数簇上的有理 (p,p) Hodge 类均为代数圈类的有理线性组合"]
      },
      "枚举代数几何": {
        en: "Enumerative Algebraic Geometry",
        msc: "14N",
        summary: "把“满足几何条件的曲线/曲面有多少条”这一古典问题提升为模空间上的相交理论、Gromov–Witten 不变量、Donaldson–Thomas 理论与量子上同调。",
        coreObjects: ["Chow 环与 Fulton 相交理论", "Schubert 微积分与 Grassmannian", "稳定映射与 Gromov–Witten 不变量", "Donaldson–Thomas / Pandharipande–Thomas 对应"],
        undergradBridge: "从平面两条曲线交点数（Bézout 定理）与三维空间中与四条直线相交的直线数（Schubert 计数）入门。",
        keyPapers: [
          { title: "3264 and All That: A Second Course in Algebraic Geometry", authors: "David Eisenbud, Joe Harris", year: 2016, note: "以现代相交理论生动演绎古典与前沿枚举问题" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["一般 Calabi–Yau 三维簇的 GW/DT 对应完整证明与高亏格 B-模型递归结构"]
      },
      "热带几何": {
        en: "Tropical Geometry",
        msc: "14T",
        summary: "把经典加法和乘法替换为 (min, +) 半环，把复杂代数簇退化为分段线性多面体复形（热带簇），在枚举几何（Mikhalkin 对应定理）、Berkovich 骨架与拟阵 Hodge 理论中大放异彩。",
        coreObjects: ["热带半环与牛顿多面体对偶", "平衡多面体复形与热带相交理论", "Mikhalkin 曲线计数对应定理", "热带化与 Berkovich 解析骨架"],
        undergradBridge: "以凸包、多面体对偶、多项式估值（Puiseux 级数）和平面图即可快速上手并产出直观几何图像。",
        keyPapers: [
          { title: "Introduction to Tropical Geometry", authors: "Diane Maclagan, Bernd Sturmfels", year: 2015, note: "AMS GSM 161，热带几何标准研究生教材" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "arXiv math.CO", url: "https://arxiv.org/list/math.CO/recent" }
        ],
        openProblems: ["高维热带相交环的完整实现性准则（哪些抽象热带簇可提升为经典代数簇）"]
      },
      "导出代数几何": {
        en: "Derived Algebraic Geometry",
        msc: "14A30",
        summary: "以单纯交换环、dg-代数乃至 E_∞-环谱取代普通交换环作为局部坐标，自然记录非横截相交与隐藏障碍信息，彻底革新虚拟基本类、形变理论与几何 Langlands 工具链。",
        coreObjects: ["导出概形与导出 Artin 叠", "余切复形与移位辛结构（PTVV）", "导出相交与虚拟基本类", "谱代数几何（Spectral Algebraic Geometry）"],
        undergradBridge: "在熟悉概形、Tor 函子与 ∞-范畴之后，理解“Tor_i 消失失败恰恰是导出交点的几何记忆”。",
        keyPapers: [
          { title: "Spectral Algebraic Geometry", authors: "Jacob Lurie", year: 2018, note: "谱代数几何与导出几何系统巨著" },
          { title: "Derived Algebraic Geometry", authors: "Bertrand Toën", year: 2014, note: "EMS Surveys，极佳的导出代数几何全景综述" }
        ],
        externalLinks: [
          { label: "nLab · Derived Algebraic Geometry", url: "https://ncatlab.org/nlab/show/derived+algebraic+geometry" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["移位辛/泊松导出几何在四维规范场理论与高维枚举不变量中的系统量化"]
      },
      "镜像对称": {
        en: "Mirror Symmetry",
        msc: "14J33 / 53D37",
        summary: "源于弦理论对偶，揭示成对 Calabi–Yau（及 Fano）流形之间深邃的“辛几何（A-模型）↔ 复代数几何（B-模型）”等价，由 Kontsevich 同调镜像对称与 SYZ 特殊拉格朗日纤维化引领前沿。",
        coreObjects: ["同调镜像对称（Fukaya 范畴 ≃ D^b Coh）", "SYZ 猜想与特殊拉格朗日环面纤维化", "Gross–Siebert 退化重构纲领", "Calabi–Yau 周期与 Picard–Fuchs 方程"],
        undergradBridge: "需同步理解复代数几何的凝聚层导出范畴与辛几何的拉格朗日子流形及伪全纯曲线。",
        keyPapers: [
          { title: "Homological Algebra of Mirror Symmetry", authors: "Maxim Kontsevich", year: 1994, note: "ICM 1994 报告，提出同调镜像对称纲领" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "arXiv math.SG", url: "https://arxiv.org/list/math.SG/recent" }
        ],
        openProblems: ["一般高维 Calabi–Yau 流形上 SYZ 特殊拉格朗日纤维化的严格几何构造", "任意 Fano 与一般型流形的同调镜像对称系统化"]
      },
      "Hodge 模": {
        en: "Hodge Modules",
        msc: "14D07 / 32S35",
        summary: "由 Morihiko Saito 建立的混合 Hodge 结构相对化与奇异推广理论，以带滤过的正则全纯 D-模配反常层结构统一分解定理、消失圈与高维双有理奇点不变量。",
        coreObjects: ["滤过正则全纯 D-模", "极化 Hodge 模的严格分解定理", "奇点最小指数与 Hodge 理想", "与反常层的 Riemann–Hilbert 对应"],
        undergradBridge: "由局部系统、Gauss–Manin 联络与经典 Hodge 分解过渡至奇异纤维与 D-模语言。",
        keyPapers: [
          { title: "Mixed Hodge Modules", authors: "Morihiko Saito", year: 1990, note: "创立混合 Hodge 模理论的奠基文献" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["高余维奇点的 Hodge 理想显式刻画及其在双有理奇点分类中的深度应用"]
      },
      "相交理论": {
        en: "Intersection Theory",
        msc: "14C17",
        summary: "研究代数簇中子簇相交的重数、有理等价（Chow 环）、Chern 类与 Grothendieck–Riemann–Roch 公式，通过形变到法锥方法无需一般位置移动即可定义相交乘积。",
        coreObjects: ["Chow 环与有理等价", "形变到法锥（Deformation to the Normal Cone）", "Chern 类与 Segre 类", "Grothendieck–Riemann–Roch 定理"],
        undergradBridge: "由射影平面 Bézout 定理与线性代数行列式公式进入，体会代数簇相交数作为拓扑杯积的算术精细化。",
        keyPapers: [
          { title: "Intersection Theory (2nd ed.)", authors: "William Fulton", year: 1998, note: "相交理论标准权威巨著" }
        ],
        externalLinks: [
          { label: "Stacks Project · Chow Groups", url: "https://stacks.math.columbia.edu/tag/02P3" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["一般光滑射影簇上 Chow 群（零圈群）的 Bloch–Beilinson 滤过猜想"]
      },
      "Bridgeland 稳定性条件": {
        en: "Bridgeland Stability Conditions",
        msc: "14F08",
        summary: "受弦论 D-膜启发，在三角范畴/导出范畴上引入中心荷与切片公理，其全体构成复流形 Stab(D)，已彻底改造三维簇双有理几何、穿墙现象与 Donaldson–Thomas 计数。",
        coreObjects: ["中心荷与 Harder–Narasimhan 过滤", "稳定性流形 Stab(D) 与壁垒穿越（Wall-crossing）", "Bayer–Macrì 模空间双有理映射", "三维簇（如 P³、三次四维簇）稳定性存在性"],
        undergradBridge: "从曲线上向量丛的斜率稳定性（Mumford μ-稳定性）与导出范畴 t-结构出发。",
        keyPapers: [
          { title: "Stability Conditions on Triangulated Categories", authors: "Tom Bridgeland", year: 2007, note: "Annals of Mathematics 奠基论文" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["一般 Calabi–Yau 三维簇（特别是五次三维超曲面）上 Bridgeland 稳定性条件的严格存在性证明"]
      },
      "谱代数几何": {
        en: "Spectral Algebraic Geometry",
        msc: "14A30 / 55P43",
        summary: "把代数几何的底座从交换环进一步推向稳定同伦论中的交换环谱（E_∞-环），天然承载拓扑模形式（TMF）、椭圆上同调与色度同伦论中的算术几何现象。",
        coreObjects: ["E_∞-环谱与谱概形", "拓扑模形式（TMF）的导出模叠", "谱形变理论与 Lurie 表示定理", "色度层与定向椭圆曲线"],
        undergradBridge: "需以导出代数几何与稳定同伦论（谱的 smash 积）为双重前提。",
        keyPapers: [
          { title: "Spectral Algebraic Geometry", authors: "Jacob Lurie", year: 2018, note: "谱代数几何奠基文献" }
        ],
        externalLinks: [
          { label: "nLab · Spectral Algebraic Geometry", url: "https://ncatlab.org/nlab/show/spectral+algebraic+geometry" },
          { label: "arXiv math.AT", url: "https://arxiv.org/list/math.AT/recent" }
        ],
        openProblems: ["高色度高度（n ≥ 3）的谱算术几何对象与广义拓扑自守形式构造"]
      },
      "计算代数几何": {
        en: "Computational Algebraic Geometry",
        msc: "14Q / 13P",
        summary: "围绕 Gröbner 基、结式、同伦延拓数值代数几何与圆柱代数分解，为多元多项式方程求解、机器人运动学、编码与系统生物学提供符号与数值算法。",
        coreObjects: ["Buchberger 算法与 Gröbner 基", "F4/F5 高效算法与消元理想", "数值同伦延拓与见证集", "实代数几何与半定松弛（SOS）"],
        undergradBridge: "从多元多项式除法、线性方程组高斯消元与一元多项式欧几里得算法出发即可迅速掌握 Gröbner 基思想。",
        keyPapers: [
          { title: "Ideals, Varieties, and Algorithms (4th ed.)", authors: "D. Cox, J. Little, D. O'Shea", year: 2015, note: "本科即可上手的计算代数几何经典入门" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "arXiv cs.SC (Symbolic Computation)", url: "https://arxiv.org/list/cs.SC/recent" }
        ],
        openProblems: ["大规模稀疏多项式系统与高维实代数簇拓扑计算的多项式平均复杂度突破"]
      },
      "概形": {
        en: "Schemes",
        msc: "14A15",
        summary: "以交换环素谱 Spec(A) 为局部原子拼合而成的局部环化空间，统一了经典复代数簇、含重根/切向量的无穷小幂零结构以及定义在整数环 Spec Z 上的算术几何对象。",
        coreObjects: ["素谱 Spec(A) 与 Zariski 拓扑结构层", "函子点视角（Yoneda 嵌入）", "分离性、恰当性与纤维积基变换", "凝聚层与 Serre 仿射性判据"],
        undergradBridge: "由交换环的极大理想、素理想与局部化出发，先在 Spec Z 与 Spec k[x,y] 上建立具体几何图像。",
        keyPapers: [
          { title: "The Geometry of Schemes", authors: "David Eisenbud, Joe Harris", year: 2000, note: "GTM 197，深入浅出诠释概形直觉" }
        ],
        externalLinks: [
          { label: "Stacks Project · Schemes", url: "https://stacks.math.columbia.edu/tag/01II" }
        ],
        openProblems: ["超越交换环的广义概形框架（如 F₁-几何、凝聚解析概形与谱概形）在算术中的系统应用"]
      },
      "极小模型纲领": {
        en: "Minimal Model Program (MMP)",
        msc: "14E30",
        summary: "把经典二维代数曲面的 Castelnuovo 极小化推广到任意高维，通过 Mori 极值射线收缩与余维 2 的翻转（Flip）将任何代数簇归约为典范模型、Calabi–Yau 或 Mori 纤维空间。",
        coreObjects: ["典范除子 K_X、对数终端奇点（klt/lc）", "锥定理（Cone Theorem）与收缩定理", "翻转存在性（BCHM 定理）与终止问题", "Fano 簇 K-稳定性与有界性（Birkar）"],
        undergradBridge: "由二次曲面爆破与 Castelnuovo (-1)-曲线收缩作为二维原型理解高维翻转的必要性。",
        keyPapers: [
          { title: "Existence of Minimal Models for Varieties of Log General Type", authors: "C. Birkar, P. Cascini, C. D. Hacon, J. McKernan", year: 2010, note: "JAMS，证明高维一般型极小模型存在性与典范环有限生成（BCHM）" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["翻转终止猜想（Termination of Flips，维数 ≥ 4）与丰度猜想（Abundance Conjecture）"]
      },
      "同调镜像对称": {
        en: "Homological Mirror Symmetry",
        msc: "14J33 / 53D37",
        summary: "Kontsevich 提出的深刻范畴化镜像对偶：一对镜像流形 (X, X̌) 中一方的辛几何拉格朗日 Fukaya A_∞-范畴精确等价于另一方的复代数几何凝聚层有界导出范畴 D^b Coh。",
        coreObjects: ["Fukaya A_∞-范畴与伪全纯多边形计数", "凝聚层有界导出范畴与奇点范畴（Landau–Ginzburg 模型）", "环面簇、K3 曲面与四次曲面（Seidel）HMS 证明", "缠绕 Fukaya 范畴与 Weinstein 扇流形"],
        undergradBridge: "需同时打通代数几何导出范畴与辛拓扑拉格朗日子流形相交 Floer 理论，从椭圆曲线（二维环面）具体验证入手。",
        keyPapers: [
          { title: "Homological Mirror Symmetry for the Quartic Surface", authors: "Paul Seidel", year: 2015, note: "AMS Memoirs，高维 Calabi–Yau 同调镜像对称奠基范例" }
        ],
        externalLinks: [
          { label: "arXiv math.SG", url: "https://arxiv.org/list/math.SG/recent" },
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" }
        ],
        openProblems: ["基于 Gross–Siebert 退化与非阿基米德分析建立一般高维 Calabi–Yau 簇的函子性同调镜像对称证明"]
      },
      "Calabi–Yau 几何": {
        en: "Calabi–Yau Geometry",
        msc: "14J32 / 32Q25",
        summary: "研究具有平凡典范丛与 Ricci 平坦 Kähler 度量（丘成桐定理）的紧复流形及其模空间退化、特殊拉格朗日子流形、Gromov–Witten 曲线计数与弦理论紧化几何。",
        coreObjects: ["Yau 复 Monge–Ampère 定理与 SU(n) 和乐群", "Calabi–Yau 三维簇有界性与复结构模空间", "Strominger–Yau–Zaslow 环面纤维化与大复结构极限", "非紧 Asymptotically Conical / G₂ 特殊和乐几何"],
        undergradBridge: "以椭圆曲线（一维 CY）与 K3 曲面（二维 CY）作为入门范本，延伸至五次三维超曲面。",
        keyPapers: [
          { title: "On the Ricci Curvature of a Compact Kähler Manifold and the Complex Monge–Ampère Equation, I", authors: "Shing-Tung Yau", year: 1978, note: "CPAM，证明卡拉比猜想并获菲尔兹奖的永恒里程碑" }
        ],
        externalLinks: [
          { label: "arXiv math.AG", url: "https://arxiv.org/list/math.AG/recent" },
          { label: "arXiv math.DG", url: "https://arxiv.org/list/math.DG/recent" }
        ],
        openProblems: ["光滑射影 Calabi–Yau 三维簇是否仅有有限多种拓扑类型（Reid 猜想与有限族有界性）"]
      }
    },
    meta: {
      "仿射代数簇": ["Affine Algebraic Varieties", "14A10", "仿射空间中多项式理想零点集，与约化有限生成代数一一对应。"],
      "射影代数簇": ["Projective Algebraic Varieties", "14A10", "射影空间中齐次多项式零点集，具有紧致（恰当）性与完备相交规律。"],
      "代数簇的奇点": ["Singularities of Algebraic Varieties", "14B05", "研究非光滑点的局部结构、极小模型奇点类（klt/lc）与奇点消解。"],
      "代数簇的分类": ["Classification of Algebraic Varieties", "14J", "按 Kodaira 维数与典范丛正性把代数簇归入 Fano、Calabi–Yau 与一般型谱系。"],
      "代数曲线": ["Algebraic Curves", "14H", "一维代数簇，覆盖紧黎曼曲面、雅可比簇与曲线模空间核心理论。"],
      "代数曲面": ["Algebraic Surfaces", "14J25", "二维代数簇，由 Enriques–Kodaira 分类定理与 Castelnuovo 收缩准则精细刻画。"],
      "高维代数簇": ["Higher-Dimensional Algebraic Varieties", "14J30", "三维及更高维代数簇的几何结构、极小模型翻转与有理性问题。"],
      "概形": ["Schemes", "14A15", "局部同构于交换环素谱的局部环化空间，构成现代代数几何统一语言。"],
      "层": ["Sheaves", "14F05", "在开集上记录局部数据并满足粘合公理的函子，是连接局部与整体的桥梁。"],
      "层上同调": ["Sheaf Cohomology", "14F06", "整体截面函子的右导出函子，度量局部解拼合为整体解的拓扑与代数障碍。"],
      "态射": ["Morphisms of Schemes", "14A15", "局部环化空间之间的映射，按有限、恰当、光滑、étale 等性质分类。"],
      "基变换": ["Base Change", "14A15", "利用纤维积把几何对象迁移到新基概形或特征域上比较其性质不变性。"],
      "平坦性": ["Flatness", "14B25", "刻画代数簇族纤维维数、Euler 示性数与希尔伯特多项式连续演化的核心代数条件。"],
      "交换代数与概形": ["Commutative Algebra and Schemes", "14A05", "交换环理想、维数、深度与正规性在仿射概形上的精确几何字典。"],
      "双有理变换": ["Birational Transformations", "14E05", "在稠密开集上为同构的有理映射（如爆破、翻转与 Cremona 变换）。"],
      "极小模型纲领": ["Minimal Model Program (MMP)", "14E30", "通过极值射线收缩与翻转寻找每个双有理等价类中的最简典范代表。"],
      "代数簇的双有理分类": ["Birational Classification of Varieties", "14E05", "利用多重亏格、典范环有限生成性与有理连通性划分高维簇族。"],
      "奇点消解": ["Resolution of Singularities", "14E15", "通过有限次光滑中心爆破把奇异簇双有理地转化为光滑代数簇。"],
      "双有理不变量": ["Birational Invariants", "14E08", "在双有理等价下保持不变的几何量（如 Kodaira 维数、无分歧 Brauer 群）。"],
      "模空间": ["Moduli Spaces", "14D20", "其点一一对应某类代数几何对象等价类的细模或粗模参数空间。"],
      "稳定曲线": ["Stable Curves", "14H10", "仅具节点奇点且自同构群有限的射影曲线，为曲线模空间提供紧化边界。"],
      "向量丛模空间": ["Moduli Spaces of Vector Bundles", "14D20", "参数化斜率半稳定向量丛与 Higgs 丛的空间，联系非阿贝尔 Hodge 理论。"],
      "形变理论": ["Deformation Theory", "14D15", "由切空间 H¹ 与障碍空间 H² 控制的无穷小族展开及 dg-Lie 代数编码。"],
      "GIT 商": ["GIT Quotients", "14L24", "Mumford 几何不变量理论对约化群作用的稳定/半稳定轨迹构造射影商空间。"],
      "稳定性条件": ["Stability Conditions", "14D20", "从斜率、Gieseker、K-稳定性到导出范畴 Bridgeland 稳定性的统一滤过准则。"],
      "Hodge 分解": ["Hodge Decomposition", "14C30", "紧 Kähler 流形复上同调的 (p,q) 型典范直和分解及复共轭对称。"],
      "混合 Hodge 结构": ["Mixed Hodge Structures", "14C30", "Deligne 赋予奇异或非紧代数簇上同调的权重滤过与 Hodge 滤过双重结构。"],
      "变分 Hodge 结构": ["Variation of Hodge Structure", "14D07", "刻画代数簇族在参数空间上 Hodge 滤过随参数全纯演化的 Griffiths 横截性。"],
      "周期映射": ["Period Maps", "14D07", "将簇族的基空间映入周期域以用 Hodge 结构区分不同复结构（Torelli 问题）。"],
      "Gromov–Witten 理论": ["Gromov–Witten Theory", "14N35", "在稳定映射模空间上对虚拟基本类积分以统计代数簇中的有理与高亏格曲线。"],
      "枚举几何": ["Enumerative Geometry", "14N10", "计算满足给定相切或经过条件的几何构型精确个数。"],
      "Schubert 微积分": ["Schubert Calculus", "14N15", "在 Grassmannian 与旗流形上同调环中通过 Littlewood–Richardson 规则做相交运算。"],
      "量子上同调": ["Quantum Cohomology", "14N35", "用三点 Gromov–Witten 不变量形变经典杯积所得到的结合交换环。"],
      "热带代数": ["Tropical Algebra", "14T10", "在 (R ∪ {∞}, min, +) 半环上研究多项式、矩阵秩与线性系统。"],
      "热带簇": ["Tropical Varieties", "14T15", "由非阿基米德估值图像定义的带权平衡多面体复形。"],
      "热带相交理论": ["Tropical Intersection Theory", "14T20", "在热带簇与扇上以稳定相交定义组合相交积，呼应经典 Chow 环计算。"],
      "热带与经典几何之间的关系": ["Tropical-Classical Correspondence", "14T90", "围绕 Kapranov 定理、Mikhalkin 对应与 Berkovich 骨架连接组合与代数几何。"],
      "导出概形": ["Derived Schemes", "14A30", "结构层取值为单纯交换环或交换 dg-代数的局部环化空间。"],
      "高阶结构": ["Higher Structures in Algebraic Geometry", "14A30", "涵盖高阶叠、移位辛结构与 ∞-层在模空间与数学物理中的组织方式。"],
      "导出相交理论": ["Derived Intersection Theory", "14A30", "用导出纤维积直接保留非横截相交的高阶 Tor 信息与虚拟结构层。"],
      "同调镜像对称": ["Homological Mirror Symmetry", "14J33", "预言镜像对中一方的 Fukaya 辛范畴与另一方的凝聚层导出范畴三角等价。"],
      "SYZ 猜想": ["SYZ Conjecture", "14J33", "Strominger–Yau–Zaslow 提出镜像对偶几何上表现为对偶特殊拉格朗日环面纤维化。"],
      "辛几何与代数几何的联系": ["Symplectic-Algebraic Correspondence", "53D37", "围绕镜像对称、量子上同调与 Gromov–Witten 理论沟通辛拓扑与复代数几何。"],
      "Calabi–Yau 几何": ["Calabi–Yau Geometry", "14J32", "具有平凡典范丛与 Ricci 平坦 Kähler 度量的流形几何，是镜像对称与弦紧化核心。"],
      "仿射概形的局部化": ["Localization of Affine Schemes", "14A15", "环按单个元素或乘闭子集局部化精确对应仿射概形的主开子集与点邻域。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R04.seminars = [
  ["仿射代数簇","代数簇","零点集","坐标环","根理想怎样消除方程的重复幂？"],
  ["射影代数簇","代数簇","齐次理想","仿射片","齐次条件为何使零点与代表元无关？"],
  ["代数簇的奇点","代数簇","切空间","Jacobi 矩阵","节点与尖点如何由切锥区分？"],
  ["代数簇的分类","代数簇","模量","同构不变量","维数相同的簇如何继续区分？"],
  ["代数曲线","代数簇","正规化","亏格","分离节点的两支会怎样改变亏格？"],
  ["代数曲面","代数簇","除子","交叉配对","吹起一点后例外曲线的自交如何计算？"],
  ["高维代数簇","代数簇","典范丛","正性","典范映射能压缩哪些曲线？"],
  ["层","概形理论","芽","粘合条件","相容局部截面何时给唯一全局截面？"],
  ["层上同调","概形理论","上链","上闭链","局部提升的差如何度量整体提升障碍？"],
  ["态射","概形理论","正则函数","拉回","态射方向为何与坐标环同态相反？"],
  ["基变换","概形理论","纤维积","张量积","仿射情形下如何计算域扩张后的方程？"],
  ["平坦性","概形理论","平坦模","纤维族","张量后单射失效能揭示什么退化？"],
  ["交换代数与概形","概形理论","局部环","素谱","点附近性质如何译成环的局部化？"],
  ["双有理变换","双有理几何","函数域","稠密开集","有理逆在哪些点可能无定义？"],
  ["代数簇的双有理分类","双有理几何","极小模型","例外除子","哪些修改保留同一函数域？"],
  ["奇点消解","双有理几何","吹起","严格变换","一次吹起如何分离平面节点处的切向？"],
  ["双有理不变量","双有理几何","多重亏格","典范截面","如何用双有理不变量排除有理性？"],
  ["模空间","模空间理论","参数族","等价对象","非平凡自同构为何妨碍精细模空间？"],
  ["稳定曲线","模空间理论","节点曲线","有限自同构","有理分支至少需要几个特殊点才稳定？"],
  ["向量丛模空间","模空间理论","斜率","子丛","直和分解如何影响稳定性？"],
  ["形变理论","模空间理论","切向量","障碍类","一阶形变何时能延拓到二阶？"],
  ["GIT 商","模空间理论","不变式","闭轨道","不变多项式能否区分闭包相交的轨道？"],
  ["稳定性条件","模空间理论","中心荷","半稳定对象","越过稳定性墙时哪些对象可能分裂？"],
  ["Hodge 分解","Hodge 理论","调和形式","双次数","复共轭怎样联系不同双次数？"],
  ["混合 Hodge 结构","Hodge 理论","权过滤","Hodge 过滤","挖去若干点后开曲线多出哪些权？"],
  ["变分 Hodge 结构","Hodge 理论","局部系统","横截性","纤维变化如何限制过滤的导数？"],
  ["周期映射","Hodge 理论","周期积分","标记","改变同调基如何改变周期坐标？"],
  ["Gromov–Witten 理论","枚举代数几何","稳定映射","虚维数","点约束如何消耗模空间维数？"],
  ["枚举几何","枚举代数几何","关联条件","重数","切触退化时为何要按重数计数？"],
  ["Schubert 微积分","枚举代数几何","旗标","舒伯特胞腔","交维条件如何决定胞腔余维？"],
  ["量子上同调","枚举代数几何","三点不变量","量子积","零次数项如何回到通常杯积？"],
  ["热带代数","热带几何","最小加法","分段线性函数","两个线性项取小如何产生折角？"],
  ["热带簇","热带几何","赋值","平衡条件","热带直线的三条射线如何平衡？"],
  ["热带相交理论","热带几何","稳定相交","格指数","微扰重叠边后如何计相交重数？"],
  ["热带与经典几何之间的关系","热带几何","初始理想","退化","赋值如何将乘法关系化为线性关系？"],
  ["导出概形","导出代数几何","导出张量积","同伦层","非平坦基变换会保留哪些高阶信息？"],
  ["高阶结构","导出代数几何","同伦极限","相干性","交换到同伦为何还要指定更高相容性？"],
  ["导出相交理论","导出代数几何","自交","Tor 群","一条直线与自身相交如何产生一次同调？"],
  ["SYZ 猜想","镜像对称","环面纤维化","对偶环面","奇异纤维为什么妨碍逐纤维对偶化？"],
  ["辛几何与代数几何的联系","镜像对称","拉格朗日子流形","凝聚层","交点计数如何与态射空间维数比较？"],
  ["仿射概形的局部化","概形","主开集","局部化环","为何在主开集上可以把对应函数当作分母？"]
];

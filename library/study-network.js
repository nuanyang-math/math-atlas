(() => {
  "use strict";
  const nodes=new Map(),edges=[],trails=[];
  function path(title,summary,steps) {
    const ids=[];
    let previous;
    for(const [route,title,subject,kind,why] of steps) {
      if(!nodes.has(route))nodes.set(route,{route,title,subject});
      if(previous&&!edges.some(edge=>edge.from===previous&&edge.to===route&&edge.kind===kind))
        edges.push({from:previous,to:route,kind,why});
      ids.push(route);previous=route;
    }
    trails.push({title,summary,ids});
  }
  path("数系扩张","当已有数不能表示所需的运算结果时，研究怎样扩充数系。",[
    ["p5b/fraction-as-division","分数与除法","number"],
    ["j7a/rational-numbers","有理数","number","收纳原有对象","所有整数和可表示成整数比的数都属于有理数。"],
    ["j7b/square-root","平方根","number","研究新对象","有理数的平方根可能无理。"],
    ["h2/complex-number","复数","algebra","扩张","在实数的基础上加入虚数单位，负实数也可以在扩张后的数系中开平方。"]
  ]);
  path("对称与变换","从折叠重合到研究一组变换怎样复合。",[
    ["p3b/axis-symmetry","轴对称","geometry"],
    ["j8a/reflection-symmetry","轴对称图形与反射","geometry","形式化","把折叠对应写成平面上的点到点反射。"],
    ["j9a/rotation","旋转","geometry","相似思想","反射和旋转都是保持距离的平面变换。"],
    ["abstract/abstract-def-1-31","群作用","algebra","结构解释","一个图形的全部对称变换可组成群，群可以作用在图形的点上。"],
    ["abstract/abstract-def-1-9","群","algebra","定义依赖","定义群作用需要事先给定一个群。"]
  ]);
  path("无限与极限","从无穷展开与数列转向正式的趋近条件。",[
    ["p4a/base-ten-counting","十进制计数","number"],
    ["j7b/square-root","平方根","number","联系","平方根可以用逐位十进制近似研究。"],
    ["hx2/sequence","数列","analysis","数学建模","用数列组织逐次得到的近似值。"],
    ["analysis1/analysis1-2-12","数列极限","analysis","形式化","用尾部与目标之间的误差刻画趋近。"],
    ["analysis1/analysis1-3-1","函数极限","analysis","相似思想","把趋近对象从离散下标换成定义域中靠近某点的输入。"]
  ]);
  path("变化与微分","用跨一段距离的变化率构造一点处的变化率。",[
    ["p6b/direct-proportion","正比例关系","algebra"],
    ["j8b/linear-function","一次函数","algebra","一般化","正比例函数的图像过原点；一次函数还允许改变纵截距。"],
    ["hx2/average-rate-of-change","平均变化率","analysis","前置","一次函数斜率提供了跨区间变化率的直接范例。"],
    ["hx2/derivative-at-point","一点处的导数","analysis","定义使用","导数是平均变化率在有向间隔趋于零时的有限极限。"],
    ["hx2/tangent-by-derivative","用导数求切线","geometry","数学应用","函数在一点可导时，导数给出切线的斜率。"]
  ]);
  path("累积与积分","从拼成整块面积到分割、累加并取极限。",[
    ["p3b/area","面积","geometry"],
    ["hx2/partial-sums","数列的前若干项和","analysis","数学建模","有限求和可以记录逐步累积的总量。"],
    ["analysis1/analysis1-7-1","定积分","analysis","联系","在区间分割上构造有限的加权和，再研究分割变细后的极限。"]
  ]);
  path("空间与维度","坐标、向量、长度和距离是互相关联的层次。",[
    ["j7b/coordinate-system","平面直角坐标系","geometry"],
    ["hx1/space-vector","空间向量","geometry","扩展","给定空间直角坐标系后，可用三个分量表示向量。"],
    ["linear/lin-d-3-3-1","向量空间","algebra","一般化","从坐标向量抽取加法和数乘所满足的公理。"],
    ["functional/normed-space","赋范空间","analysis","增添结构","向量空间再给定一个范数，可定义其向量的长度。"],
    ["functional/metric-continuity","度量空间中的连续性","topology","数学应用","范数可诱导度量；因此可用度量定义连续性。"]
  ]);
  path("随机与确定性","同一试验单次不确定，重复后可以研究稳定的频率。",[
    ["p5a/certain-impossible-possible","确定事件和可能事件","probability"],
    ["h2/sample-space","样本空间","probability","形式化","先列出所有可能结果，再把事件作为其中的子集。"],
    ["probability/discrete-probability","离散概率","probability","增添结构","给可数结果分配归一化的非负概率。"],
    ["probability/weak-law","弱大数定律","probability","定理应用","对独立同分布的伯努利试验，样本频率依概率收敛到成功概率。"]
  ]);
  path("等价与分类","什么规则能把对象分成互不相交的类？",[
    ["p2a/classification","分类","discrete"],
    ["logic/equivalence-relation","等价关系","logic","形式化","分类可产生关系，处于同一类的对象彼此等价。"],
    ["linear/lin-p-4-3-1","相似是等价关系","algebra","数学应用","方阵相似给出一个具体等价关系。"]
  ]);
  path("抽象与结构","辨认一类运算的共同规则，再研究保留这些规则的对象。",[
    ["j7a/rational-numbers","有理数","number"],
    ["abstract/abstract-def-1-1","幺半群","algebra","抽取结构","例如有理数在加法下满足结合律且有单位元，可作为幺半群的例子。"],
    ["abstract/abstract-def-1-9","群","algebra","增添结构","幺半群中每个元素均可逆时得到群。"],
    ["abstract/abstract-def-1-10","阿贝尔群","algebra","增添结构","要求群运算再满足交换律。"]
  ]);
  path("局部与整体","从小邻域检查性质，并明确何时可以推广到整个区间。",[
    ["j9a/quadratic-function","二次函数","analysis"],
    ["hx2/derivative-at-point","一点处的导数","analysis","数学应用","考察二次函数在某一点附近的变化率。"],
    ["analysis1/analysis1-3-1","函数极限","analysis","定义依赖","导数借助局部去心邻域的函数极限定义。"],
    ["functional/metric-continuity","度量空间中的连续性","topology","相似思想","用输出与输入的距离组织一个点附近的误差控制。"]
  ]);
  path("离散与连续","比较取样得到的序列和连续变量附近的函数值。",[
    ["hx2/sequence","数列","analysis"],
    ["analysis1/analysis1-2-12","数列极限","analysis","定义使用","晚于某个自然数下标的项需要同时满足误差约束。"],
    ["analysis1/analysis1-3-1","函数极限","analysis","相似思想","允许靠近中心的输入来自更一般的定义域。"]
  ]);
  path("逼近与误差","控制区间或距离，让近似的误差有可检验的界。",[
    ["j7a/absolute-value","绝对值","number"],
    ["numerical/absolute-error","绝对误差","numerical","数学应用","用近似值与真值的差的绝对值衡量误差。"],
    ["h1/bisection-method","用二分法求方程近似解","numerical","数学应用","区间长度可控制用区间中点近似根时的误差。"],
    ["numerical/bisection","二分法","numerical","形式化","把逐次对分写成数值算法并给出误差界。"]
  ]);
  path("不变量","改变表达或位置时，找出保持不变的数学量。",[
    ["p5b/unit-whole-and-fraction-unit","单位一与分数单位","number"],
    ["p5b/equivalent-fraction-property","分数的基本性质","number","定理应用","同时放大分子和分母，分数的值保持不变。"],
    ["j7b/translation","平移","geometry","相似思想","改变位置时，图形的距离与角度保持不变。"],
    ["linear/lin-d-4-3-1","矩阵相似","algebra","相似思想","改变线性变换的表示基时，特征多项式不变。"],
    ["linear/lin-d-6-1-2","特征值与特征向量","algebra","定理应用","相似矩阵有相同特征值，相应的特征向量由基的变换联系。"]
  ]);
  path("存在性与唯一性","先说明对象能找到，再判断是否可能得到多个。",[
    ["j8b/pythagorean-theorem","勾股定理","geometry"],
    ["hx1/coordinate-distance","坐标距离","geometry","数学应用","用直角三角形求距离；长度取非负平方根。"],
    ["analysis1/analysis1-3-1","函数极限","analysis","相似思想","函数极限的定义涉及能否为每个误差找到一个合适的半径。"],
    ["analysis1/analysis1-3-2","函数极限的唯一性","analysis","定理应用","可用三角不等式证明已经存在的极限只能有一个值。"]
  ]);
  path("公理化与形式化","规定允许的对象和规则，再沿规则推出命题。",[
    ["hx2/mathematical-induction","数学归纳法","logic"],
    ["logic/peano-axioms","Peano 自然数公理","logic","基础解释","归纳公理把自然数中的归纳推理写成结构公理。"],
    ["logic/derivation","形式推导","logic","相似思想","形式系统把允许的证明步骤写为确定的推理规则。"]
  ]);
  path("面积与积分","从平行线拉窗帘割补、化圆为方切片走向黎曼和与定积分。",[
    ["p5a/parallel-area-shearing","图形割补与拉窗帘等积变形","geometry"],
    ["p6a/pi-wheel-and-circle-slicing","圆周率滚轮与化圆为方极限切片","geometry","延伸","将无限细分与拼合用于曲边图形，在小学阶段首次触及极限思想。"],
    ["j9b/inverse-proportion-k-area","反比例函数 k 面积不变性","analysis","相似思想","把等积守恒放入坐标系，双曲线上任意一点对应的矩形面积保持不变。"],
    ["hx4/riemann-sum-definite-integral","黎曼和与定积分的面积直觉","analysis","形式化","把曲边梯形切成无数窄矩形并取极限，为一般面积建立严格定义。"],
    ["hx4/fundamental-theorem-calculus-bridge","微积分基本定理与牛顿–莱布尼茨桥","analysis","定理应用","用原函数差值取代无穷求和，打通微分与积分。"],
    ["analysis1/analysis1-7-1","定积分","analysis","一般化","在大学数学分析中以达布和与可积准则建立完整的黎曼积分体系。"]
  ]);
  path("分物与数论","从十进制与二进制打包、分解质因数走向同余与费马小定理。",[
    ["p4a/place-value-blocks","位值积木与多进制打包","number"],
    ["p5b/prime-and-composite","质数与合数","number","前置","把整数的乘法分解推进到不可再分的素数积木。"],
    ["px/fundamental-theorem-arithmetic-preview","算术基本定理初体验","number","一般化","每个大于 1 的自然数都能唯一写成质数之积，奠定整除结构。"],
    ["px/congruence-remainder-same-difference","同余初探：余数相同与差能整除","number","联系","从除法余数规律中提炼出模算术与同余类。"],
    ["hx4/strong-mathematical-induction","强数学归纳法与递归结构证明","logic","数学应用","用强归纳法严格证明任意整数都可分解为素数之积。"],
    ["number/congruence","同余","number","形式化","把小学余数周期规律写成模 n 剩余类的严格代数关系。"],
    ["number/fermat-little","费马小定理","number","定理应用","利用素数模下的剩余系对称性得到现代密码学核心定理。"]
  ]);
  path("距离与优化","从数轴绝对值折线、将军饮马最短路走向圆锥曲线与凸优化。",[
    ["j7a/absolute-value-distance-min","绝对值几何距离和最值","algebra"],
    ["jx/general-horse-shortest-path","将军饮马：单轴对称折线最值","geometry","相似思想","通过镜面反射把折线距离拉直为两点间直线段，求出几何最短路径。"],
    ["jx/fixed-chord-fixed-angle-circle","定弦定角与隐圆弧轨迹","geometry","数学应用","用隐藏圆轨迹刻画动点可行域，并用“一箭穿心”定位最值。"],
    ["hx1/conic-unified-eccentricity","圆锥曲线统一定义与离心率演化","geometry","一般化","以到定点与定直线距离之比统一圆、椭圆、抛物线与双曲线。"],
    ["hx4/convex-jensen-inequality","凸函数与琴生不等式直觉","optimization","抽象提升","从几何凸弧与弦的位置关系提炼出全局下界控制工具。"],
    ["optimization/convex-function","凸函数","optimization","形式化","在现代最优化中，凸性保证了局部最优即是全局最优。"]
  ]);
  path("变换与对称群","从三维正方体展开、旋转手拉手、复数与矩阵走向群作用。",[
    ["p5b/cube-eleven-nets","正方体 11 种展开图与相对面","geometry"],
    ["jx/hand-in-hand-rotation","手拉手模型：共顶点旋转全等","geometry","相似思想","用绕定点的保距旋转变换直接构造全等三角形与不变夹角。"],
    ["hx4/complex-euler-rotation","复数欧拉公式与平面旋转","algebra","形式化","用复数乘法与欧拉公式将平面伸缩与旋转写成简洁代数运算。"],
    ["hx4/matrix-2x2-linear-transform","二阶矩阵与平面线性变换","algebra","一般化","用矩阵列向量编码一切旋转、反射、错切与伸缩变换及其复合。"],
    ["abstract/abstract-def-1-9","群","algebra","抽取结构","抽离所有可逆对称变换共同满足的结合律、单位元与逆元公理。"],
    ["abstract/abstract-def-1-31","群作用","algebra","结构解释","将抽象群重新作用回几何空间，统一刻画一切高维对称性。"]
  ]);
  path("函数变化与极值","从无穷割方直觉、二次函数最值、驻点反例走向泰勒局部逼近。",[
    ["px/odd-squares-and-infinite-halving","奇数平方与无穷割方极限直觉","analysis"],
    ["j9a/quadratic-abc-and-roots","二次函数系数与闭区间最值","analysis","前置","在抛物线对称轴与定义域端点的博弈中首次系统分析函数最值。"],
    ["h1/unit-circle-sine-wave","单位圆与正余弦波形生成","analysis","扩展","把圆周旋转投影为周期函数波形，理解振幅、频率与相位平移。"],
    ["hx2/stationary-point-non-extremum","驻点未必是极值点反例辨析","analysis","形式化","辨析导数为零与左右变号的差别，突破单靠方程判极值的误区。"],
    ["hx4/tangent-line-bounds","常见切线放缩不等式","analysis","数学应用","用凸凹函数切线给出超越函数的全局一次多项式控制界。"],
    ["hx4/taylor-polynomial-bridge","泰勒多项式与局部逼近直觉","analysis","一般化","由一次切线升级为逐阶匹配高阶导数的多项式逼近。"],
    ["analysis1/analysis1-5-38","泰勒公式","analysis","形式化","在数学分析中给出带精确余项估计的泰勒定理。"]
  ]);
  path("直觉与随机世界","从破除赌徒谬误、频率趋稳、贝叶斯更新走向高尔顿板与中心极限。",[
    ["p5a/gambler-fallacy-independent-trials","独立重复事件与破除赌徒谬误","probability"],
    ["j9a/frequency-estimates-probability","频率估计概率与大数趋稳","probability","延伸","在大量重复试验中看到频率波动逐渐收窄并逼近理论概率。"],
    ["hx3/bayes-base-rate-intuition","贝叶斯更新与基础概率误区","probability","深化","结合先验基础概率与新证据更新后验判断，破除直觉基率谬误。"],
    ["hx3/binomial-to-normal-galton","二项分布逼近正态与高尔顿板","probability","数学建模","无数次独立微小偏转叠加出钟形正态曲线，直观呈现极限规律。"],
    ["hx4/markov-chain-recurrence","状态转移概率递推与稳态分析","probability","延伸","用全概率递推描述系统演化并求解长期平稳分布。"],
    ["probability/central-limit","中心极限定理","probability","一般化","严格证明独立同分布随机变量之和经标准化后普遍收敛于正态分布。"]
  ]);
  for(const [from,to,kind,why] of [
    ["j8b/pythagorean-theorem","j8b/pythagorean-converse","逆命题","把平方和等式作为条件，可反推相应角是直角。"],
    ["j8b/pythagorean-theorem","hx1/coordinate-distance","数学应用","在平面或空间中用直角分解计算向量长度。"],
    ["analysis1/analysis1-3-1","hx2/derivative-at-point","定义使用","差商趋近时使用函数极限。"],
    ["abstract/abstract-def-1-9","logic/equivalence-relation","数学应用","群作用的轨道关系是等价关系。"]
  ]) {
    const entry=AtlasStudyData.byRoute[to];
    if(!nodes.has(to))nodes.set(to,{route:to,title:entry?.title||"勾股定理的逆定理",subject:entry?.key==="relation"?"logic":"geometry"});
    if(!edges.some(edge=>edge.from===from&&edge.to===to&&edge.kind===kind))edges.push({from,to,kind,why});
  }
  for(const [from,to,why] of [
    ["logic/countable-set","real-analysis/sigma-algebra","可数并是 σ 代数区别于普通集合代数的闭包操作。"],
    ["real-analysis/sigma-algebra","real-analysis/caratheodory-extension","外测度的可测性判据要证明可测集合族构成 σ 代数。"],
    ["real-analysis/simple-approximation","real-analysis/monotone-convergence","用非负简单函数从下逼近待积分函数。"],
    ["real-analysis/monotone-convergence","real-analysis/fatou-lemma","对尾部逐点下确界的递增序列应用单调收敛。"],
    ["real-analysis/fatou-lemma","real-analysis/dominated-convergence","对主导函数加减函数列应用 Fatou 引理，控制积分的上下极限。"],
    ["real-analysis/product-measure","real-analysis/tonelli-theorem","对乘积测度定义非负积分，随后从可测矩形延伸到一般可测函数。"],
    ["real-analysis/tonelli-theorem","real-analysis/fubini-theorem","先处理绝对值及正负部分，再抵消得到有符号函数的换序。"],
    ["real-analysis/minkowski-integral","real-analysis/riesz-fischer-completeness","用三角不等式控制柯西子列的可求和差量。"],
    ["functional/metric","topology/topology-axioms","将度量球生成的开集抽象为开集体系。"],
    ["topology/topology-axioms","topology/basis-topology","拓扑基用较小的一族集合生成给定的开集体系。"],
    ["topology/compact-open-cover","topology/compact-bijection-homeo","将紧致性传给连续像，再用 Hausdorff 条件判闭。"],
    ["topology/normal-urysohn","topology/tietze-extension","用连续函数逐步分离闭集，构造用于延拓的逼近级数。"],
    ["topology/path-lifting","topology/circle-fundamental-group","将环路提升后的端点差作为整数绕数。"],
    ["topology/fundamental-group","topology/van-kampen-two-open","把开覆盖上的基本群和包含映射组合成整个空间的基本群。"],
    ["topology/boundary-squared-zero","topology/simplicial-homology","通过二重边界为零，使边界子群能在闭链群中取商。"],
    ["diff-geom/frenet-frame","diff-geom/frenet-serret","先固定正交移动标架，再追踪每个标架向量的微分。"],
    ["diff-geom/first-fundamental-form","diff-geom/theorema-egregium","高斯曲率的内在表达只使用第一基本形式及其导数。"],
    ["diff-geom/geodesic-curvature","diff-geom/gauss-bonnet-boundary","边界对总曲率的贡献由测地曲率与转角给出。"],
    ["topology/second-countable","diff-geom/smooth-manifold","光滑流形的拓扑总体要求包括第二可数。"],
    ["pde/characteristic-curves","pde/wave-characteristic-coordinates","一维波方程的两个特征方向把时间和空间变成独立的行波坐标。"],
    ["pde/dalembert-formula","pde/wave-finite-speed","解公式只采样有限初始区间，确定一维波的依赖域。"],
    ["pde/heat-maximum-principle","pde/heat-dirichlet-uniqueness","把最大值原理分别用于两个解的差和差的相反数。"],
    ["pde/weak-derivative","pde/sobolev-space","Sobolev 空间用属于同一可积类别的弱导数度量正则性。"],
    ["pde/poincare-inequality","pde/lax-milgram-weak-poisson","齐次边界上用梯度控制整个函数的范数，得到强制性。"],
    ["real-analysis/pushforward-measure","stochastic/finite-dimensional-laws","联合分布是概率测度经有限组坐标随机变量的推前。"],
    ["stochastic/stationary-distribution","stochastic/finite-chain-ergodic","先识别候选平稳律，再核查从一般初始律收敛所需的条件。"],
    ["stochastic/stopping-time","stochastic/optional-stopping-bounded","停时的适应性允许在条件期望中控制是否继续。"],
    ["stochastic/brownian-motion","stochastic/brownian-quadratic-variation","用独立 Gaussian 增量的二阶与四阶矩计算二次和。"],
    ["stochastic/simple-ito-integral","stochastic/ito-isometry","先用简单适应过程证明等距，再按平方均值延拓。"],
    ["stochastic/brownian-quadratic-variation","stochastic/ito-formula-brownian","由二次变差保留 Taylor 展开的二阶修正项。"]
  ])edges.push({from,to,kind:"前置",why});
  window.AtlasStudyNetwork={nodes,edges,trails};
})();

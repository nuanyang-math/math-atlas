AtlasLessonSupplements.registerProofs("complex", String.raw`
@@ cauchy-riemann¦同一个复导数从实方向与纯虚方向算必须一致。
写 f=u+iv。¦分别令增量 h 与 ih。¦比较实部和虚部，并用实可微性证明反向。
构造¦复可微给沿实轴极限 «u_x+i v_x»，沿虚轴极限 «v_y-i u_y»。
关键推导¦比较得到 «u_x=v_y,u_y=-v_x»。若实可微且满足关系，则实微分矩阵作用为同一复数乘法。
结论¦线性主部等于 «(u_x+i v_x)\Delta z»，除以 Δz 后余项趋零，得复导数。
@@ harmonic-conjugate-exists¦把共轭方程转成闭一形式的势函数。
要求 «v_x=-u_y,v_y=u_x»。¦闭合条件恰是 Laplace 方程。¦单连通性保证路径无关。
构造¦设 «\omega=-u_y dx+u_x dy»。调和性给 «d\omega=(u_{xx}+u_{yy})dx\wedge dy=0»。
关键推导¦在单连通平面域，闭一形式的沿路积分与路径无关，定义 v 为从基点到目标的积分。
结论¦求偏导得到柯西–黎曼关系，v 为所求共轭。两解差的梯度为零，故差常数。
@@ cauchy-smooth¦沿正定向边界拆开实虚部，再用 Green 公式。¦complex/cauchy-riemann=柯西–黎曼方程
展开 «(u+iv)(dx+i\,dy)»。¦分别对两个实一形式应用 Green。¦柯西–黎曼使面积项消失。
构造¦实部是 «u\,dx-v\,dy»，虚部是 «v\,dx+u\,dy»。
关键推导¦Green 后实部为 «\iint(-v_x-u_y)»，虚部为 «\iint(u_x-v_y)»。
结论¦由 Cauchy–Riemann 两项均为零，故总积分为零。
@@ cauchy-goursat¦用四分三角形追踪异常积分，并在共同点使用一次复微分。
把原三角形分成四个。¦保留积分模至少为原来四分之一的那块。¦长度和周长同时减半，如何抵消 «4^n»？
构造¦对积非零的三角形递归选子三角形，得到嵌套闭三角形 «T_n»，周长和直径按 «2^{-n}» 缩小且 «|I_n|\ge4^{-n}|I_0|»。
关键推导¦公共点 z₀ 处 «f(z)=f(z_0)+f'(z_0)(z-z_0)+o(|z-z_0|)»；常数及一次项闭积分为零。
结论¦故 «|I_n|\le o(1)\operatorname{diam}(T_n)\operatorname{length}(\partial T_n)=o(4^{-n})»，推出 I₀=0。子三角形抵消并配合单连通域的变形，得到相应闭曲线结论。
@@ cauchy-integral-formula¦挖出含目标点的小圆，令小圆上的函数值趋于 f(z)。¦complex/cauchy-goursat=柯西积分定理
在穿孔区域应用 Cauchy。¦参数化小圆 «z+re^{it}»。¦圆上连续性怎么提供统一误差？
构造¦对 «f(\zeta)/(\zeta-z)» 在曲线内挖去半径 r 的小圆，Cauchy 定理令外积等于正向小圆积分。
关键推导¦参数化后小圆积分为 «i\int_0^{2\pi}f(z+re^{it})dt»。
结论¦r→0 时 integrand 一致趋 f(z)，等式得到 «2\pi i f(z)»。
@@ cauchy-higher-derivatives¦在曲线内侧与曲线保持正距离，使对参数求导能交换。¦complex/cauchy-integral-formula=柯西积分公式
固定 z 所在的小闭圆。¦用分母与曲线的距离下界。¦计算核的 n 阶导数。
构造¦Cauchy 公式将 f 写成固定曲线上的核积分。
关键推导¦当 z 在一块内部紧集，距离曲线有正下界，核差商一致趋导数，可在积分号下迭代求导。
结论¦核 «(\zeta-z)^{-1}» 的 n 阶 z 导数为 «n!(\zeta-z)^{-n-1}»，代入即得。
@@ cauchy-estimates¦对半径 r 圆周上的 Cauchy 导数公式逐项估计。¦complex/cauchy-higher-derivatives=高阶 Cauchy 公式
分母在轮廓上的模固定。¦曲线长度是 2πr。¦合并幂次。
构造¦令 M 为 «|f|» 在 «|\zeta-z_0|=r» 上的最大值。
关键推导¦公式给 «|f^{(n)}(z_0)|\le (n!/2\pi)(2\pi r)M/r^{n+1}»。
结论¦化简为 «n! M/r^n»。
@@ liouville¦整函数可在任意大半径使用同一个 M 的估计。¦complex/cauchy-estimates=柯西估计
对任意 z 取圆。¦只需估计一阶导数。¦半径趋向无穷。
构造¦若 «|f|\le M» 在全复平面成立，对固定 z 取任意半径 R。
关键推导¦Cauchy 估计给 «|f'(z)|\le M/R»。
结论¦R→∞ 得 «f'(z)=0»，连通性推出 f 恒定。
@@ complex-taylor¦把 Cauchy 核写成对内点一致收敛的几何级数。¦complex/cauchy-higher-derivatives=高阶 Cauchy 公式
选半径 r 使目标点在圆内。¦在 «|z-a|/r<1» 下展开核。¦识别系数。
构造¦在围绕 a 的圆 |ζ−a|=r 上代核展开 «1/(\zeta-z)=\sum_{n\ge0}(z-a)^n/(\zeta-a)^{n+1}»。
关键推导¦对 z 在较小闭圆内一致收敛，可逐项积分。
结论¦Cauchy 导数公式给系数 «f^{(n)}(a)/n!»。
@@ isolated-zeros¦从 Taylor 级数把首个非零幂次提出来。¦complex/complex-taylor=全纯函数的 Taylor 展开
在零点展开全纯函数。¦把最小非零项指数记作 m。¦因子 g 在中心非零说明什么？
构造¦若在该域非恒零，局部 Taylor 系数不可能全部为零（否则零集内点沿连通域推广）。
关键推导¦写 «f(z)=(z-a)^m g(z)» 且 «g(a)\ne0»。
结论¦由连续性，附近 g 无零点，因此 a 是孤立零点。
@@ identity-theorem¦用差函数的零点聚集或用全部导数连续做开闭推理。¦complex/complex-taylor=全纯函数的 Taylor 展开
考虑 h=f−g。¦在聚点处若有首个非零系数会怎样？¦把局部为零推广到连通域。
构造¦零点在域内有聚点 a；若 h 在 a 的 Taylor 展开有首个非零项，则 a 是孤立零点，矛盾。
关键推导¦故 h 在 a 附近为零。定义 S 为局部恒零点的集合，S 开；若其点列趋向域内 b，各阶导数在 b 仍为零，故 S 也闭。
结论¦由连通性 S 为全域，f=g。
@@ maximum-modulus¦小圆的平均把局部最大转成「边界值相位一致」。¦complex/cauchy-integral-formula=Cauchy 均值;complex/identity-theorem=唯一性定理
以最大点为中心画小圆。¦均值公式和三角界何时取等？¦令半径在邻域里变化。
构造¦设 «|f(a)|=M» 是局部最大。若 M=0 则邻域恒零；否则乘相位使 f(a)=M。
关键推导¦Cauchy 均值给平均实部为 M，而小圆上实部≤|f|≤M；连续性迫使实部处处等于 M。
结论¦于是圆周上 «f=M»，小半径任取使邻域恒等，继而在连通域恒等。
@@ maximum-modulus-boundary¦紧性保证某处取到全局最大，再排除内部。¦complex/maximum-modulus=最大模原理
闭区域紧。¦若在内部取到最大，能用什么？¦恒函数的情况也核对。
构造¦全纯且连续至有界闭区域的 f 使 «|f|» 在闭区域取最大。
关键推导¦若最大在内部，由最大模原理 f 在连通域恒定。
结论¦恒函数在边界取同一值；非恒函数的最大必位于边界。
@@ rouche¦沿边界做无零同伦，辐角变化整数保持。
把 f+g 接到 f。¦沿边界用 «|g|<|f|»。¦用辐角原理读出零点个数。
构造¦对 «s\in[0,1]» 令 «F_s=f+sg»；严格界保证边界上所有 «F_s» 均不为零。
关键推导¦其沿边界绕零次数随 s 连续且取整数，因此恒定。
结论¦由辐角原理，该数是内部零点总重数；s=0 与 s=1 给结论。
@@ complex-open-mapping¦围绕一点选择小圆，利用有根的稳定性让邻点都被取到。¦complex/rouche=儒歇定理;complex/isolated-zeros=零点孤立性
函数非常值保证零点孤立。¦找一个边界最小模 m>0。¦将常量扰动小于 m。
构造¦令 «g(z)=f(z)-f(a)»，在以 a 为心的小圆盘中无其他零点且边界无零。
关键推导¦记 «m=\min_\partial|g|>0»。对 «|w-f(a)|<m»，g 与 «f-w» 在边界满足 Rouché 条件。
结论¦「f−w」盘内有根，因此 f(a) 附近一个整圆盘是像的一部分。
@@ fundamental-algebra-complex¦若多项式无根，其倒数会成为有界整函数。¦complex/liouville=刘维尔定理
最高次项控制远处大小。¦紧盘内倒数连续。¦使用 Liouville。
构造¦设非恒多项式 p 无零点，则 1/p 整全纯。
关键推导¦p 的最高次项给 «|p(z)|\to\infty»，故 1/p 在外部有界；紧盘上由连续也有界。
结论¦Liouville 得 1/p 恒定，与 p 非恒矛盾。
@@ laurent-expansion¦在圆环内外各选一条围住目标点的圆，用两种方向展开核。¦complex/cauchy-multiple-boundaries=多边界 Cauchy
写外圈与内圈的 Cauchy 表示。¦外圈展开为正幂，内圈展开为负幂。¦验证系数与选圆无关。
构造¦在 r₁<|z−a|<r₂ 时，圆环 Cauchy 给外圈积分减内圈积分。
关键推导¦对外圈按 «(z-a)/(\zeta-a)» 展开，对内圈按其倒数展开。两级数在更小闭环上一致收敛。
结论¦逐项积分得 «c_n=(2\pi i)^{-1}\int f(\zeta)(\zeta-a)^{-n-1}d\zeta»，圈径变更由 Cauchy 不改值。
@@ residue-simple-pole¦乘一个一次因子后恢复全纯函数，常数项正是所求。¦complex/laurent-expansion=洛朗展开
将 f 写成 «(z-a)^{-1}g(z)»。¦g 在 a 处的 Taylor 常数项是什么？¦对照 Laurent 指数。
构造¦一阶极点定义给 «g(z)=(z-a)f(z)» 在 a 可全纯延拓并非零。
关键推导¦用 «g(z)=g(a)+O(z-a)»。
结论¦除回 «z-a» 得 Laurent 的 «(z-a)^{-1}» 系数为 g(a)，即所述极限。
@@ residue-higher-pole¦从极点阶数 m 回到全纯展开的第 m−1 项。¦complex/complex-taylor=全纯 Taylor 展开
乘上 «(z-a)^m»。¦找除回后指数为 −1 的那一项。¦用导数写该系数。
构造¦令 «g=(z-a)^m f»，g 在 a 全纯。
关键推导¦其 Taylor 第 k 项除回系数幂次为 k−m；取 k=m−1。
结论¦残数为 «g^{(m-1)}(a)/(m-1)!»。
@@ residue-quotient¦分母简单零点留下一阶因子，余下的分母极限为导数。¦complex/residue-simple-pole=一阶极点残数公式
把 g 写成 «(z-a)h(z)»。¦为什么 h(a)=g′(a)？¦调用简单极点的残数公式。
构造¦若 «g(a)=0,g'(a)\ne0»，则 «g(z)=(z-a)h(z)»，h 全纯且 h(a)=g′(a)。
关键推导¦因此 «(z-a)f(z)/g(z)=f(z)/h(z)»，极限为 «f(a)/g'(a)»。
结论¦它就是残数；若 f(a)=0，商可去，结果也为零。
@@ residue-theorem¦剪去孤立奇点的小圆后，剩余区域可用 Cauchy。¦complex/laurent-expansion=洛朗展开
小圆取正定向时在原区域边界中如何计号？¦在每圈用 Laurent 逐项积分。¦哪一个 Laurent 项不为零？
构造¦从曲线内删去包围每个奇点的不交小圆盘。
关键推导¦Cauchy 使外边界积分等于各小圆的正向积分之和。
结论¦各圈只保留 −1 次项，给 «2\pi i» 乘残数和；带绕数形式用相应的循环积分版本。
@@ riemann-mapping¦在归一化单叶映射族里最大化基点导数，再用平方根扰动排除遗漏值。¦complex/hurwitz=Hurwitz 零点稳定定理;complex/cauchy-estimates=Cauchy 估计
怎样用遗漏点的平方根得到至少一个入盘单叶映射？¦正常族的极限为何仍单叶且非常值？¦若漏掉盘内一点，怎样造导数更大的映射？
构造¦在复平面中取单连通真子域，选域外一点 «a»，在域内为 «z-a» 取解析平方根。其像与负像互不交，故遗漏一整小圆；对该圆心取倒数、缩放和盘自同构，得到非空的入盘单叶族且固定基点为 0。
关键推导¦用 Cauchy 估计得导数有界，用 Montel 取趋极大的子列。局部一致极限仍固定基点、有非零导数，且由 Hurwitz 保持单叶。
结论¦若极限 f 漏掉 «b\ne0»，以盘自同构把 b 送零后取平方根，再归一基点。所得单叶入盘映射导数模乘 «(1+|b|)/(2\sqrt{|b|})>1»，矛盾，故满盘。
`);

AtlasLessonSupplements.registerProofs("complex", String.raw`
@@ ml-inequality¦沿路径求和时先取模再估计弦长。
写积分和¦使用三角不等式¦比较路径长度
起点¦路径积分和为 «\sum_j f(\zeta_j)(z_j-z_{j-1})»。
推导¦其模不超过 «M\sum_j|z_j-z_{j-1}|\le ML»。
结论¦沿分割取极限，不等式仍成立。
@@ contour-deformation¦环形域的两条正向边界方向相反。¦complex/cauchy-multiple-boundaries=多边界区域的柯西积分定理
标明内外圈¦使用多边界定理¦调整内圈方向
起点¦将外圈逆时针、内圈顺时针定向，所围区域在行进方向左侧。
推导¦由多边界柯西定理，两个积分的和为零。
结论¦反向内圈使积分变号，得到两条逆时针围线积分相同。
@@ closed-loop-primitive¦用闭路比较两条路径，再在末端添短线段。¦complex/ml-inequality=复曲线积分的长度估计
连接反向路径¦计算差商¦用连续性估计误差
起点¦两条同端路径首尾反向相接构成闭路，故积分相同，记从基点到 «z» 的积分为 «F(z)»。
推导¦取充分小 «h\ne0»，沿线段算 «(F(z+h)-F(z))/h=\int_0^1 f(z+th)\,dt»。
结论¦与 «f(z)» 的差至多为线段上振幅，趋零，故 «F'=f»。
@@ complex-ftc¦将原函数增量沿分割求和。
作弧长参数化¦使用复合求导¦对参数积分
起点¦以弧长参数化可求长路径 «\gamma:[0,L]\to D»，它绝对连续。
推导¦«F» 在路径附近局部光滑，故复合绝对连续，几乎处处导数为 «f(\gamma(t))\gamma'(t)»。
结论¦积分得 «F(\gamma(L))-F(\gamma(0))=F(b)-F(a)»。
@@ holomorphic-infinite-differentiable¦小圆上的积分核在内部可反复求导。¦complex/cauchy-integral-formula=柯西积分公式
选择内含闭盘¦给分母统一下界¦逐次微分
起点¦围绕内点取半径 «r» 的闭盘包含在域内，使用柯西积分公式。
推导¦在半径 «r/2» 的同心盘内，积分分母模至少为 «r/2»，各阶核导数均有统一界。
结论¦故可在积分号下任意次求导，内点任意即得。
@@ morera¦三角形积分消失足以在小盘上造原函数。¦complex/holomorphic-infinite-differentiable=全纯函数处处有任意阶复导数
取凸圆盘¦比较三条线段¦对原函数再求导
起点¦取域内小圆盘，令 «F(z)» 为从盘心到 «z» 的线段积分。
推导¦由三角形边界积分为零，«F(z+h)-F(z)» 就是从 «z» 到 «z+h» 的积分，连续性给 «F'=f»。
结论¦全纯函数的导数全纯，故 «f» 在每个小盘全纯。
@@ complex-m-test¦用同一数值级数的尾和压住所有点。¦complex/complex-uniform-cauchy=复函数项级数的一致柯西准则
控制绝对值¦考察任意尾段¦使用一致柯西准则
起点¦逐点由 «\sum|f_k(z)|\le\sum M_k» 得绝对收敛。
推导¦任意尾段和的模不超过 «\sum_{k>n}M_k»。
结论¦此界与 «z» 无关且趋零，故一致收敛。
@@ complex-uniform-integration¦积分误差至多等于路径长度乘一致误差。¦complex/ml-inequality=复曲线积分的长度估计
取部分和¦应用长度估计¦使用有限线性
起点¦设部分和 «S_n» 在曲线上一致趋于 «S»，则 «S» 连续。
推导¦«|\int_\gamma(S_n-S)\,dz|\le L\sup_\gamma|S_n-S|\to0»。
结论¦对每个有限和应用积分线性，再令项数趋于无穷即得。
@@ weierstrass-holomorphic¦通过小圆把一致极限传给导数。¦complex/cauchy-integral-formula=柯西积分公式;complex/cauchy-estimates=柯西导数估计
先给极限作积分表示¦再看差函数¦用有限覆盖
起点¦对域内任一闭圆盘，在边界利用一致收敛传递柯西积分公式，极限 «f» 在盘内全纯。
推导¦给定紧集 «K»，取 «r>0» 使其闭 «r» 邻域 «K_r» 仍紧含于域。
结论¦对 «f_n-f» 用柯西估计，«\sup_K |f_n^{(k)}-f^{(k)}|\le k!r^{-k}\sup_{K_r}|f_n-f|\to0»。对部分和应用即得级数版本。
@@ factoring-zero¦取泰勒级数中第一个非零项。¦complex/complex-taylor=全纯函数的泰勒展开
写局部级数¦提取公因子¦反向相乘
起点¦若零点阶数为 «m»，泰勒系数 «c_0,\dots,c_{m-1}» 为零且 «c_m\ne0»。
推导¦提出 «(z-a)^m» 后余级数收敛于同一盘，定义全纯 «g» 且 «g(a)=c_m»。
结论¦反之把 «g» 的泰勒级数乘回，首个非零项的次数为 «m»。
@@ argument-principle¦对数导数的留数精确记录重数。¦complex/residue-theorem=残数定理;complex/factoring-zero=零点阶数的局部因式刻画
先排除边界零点¦局部分解¦对像曲线作代换
起点¦设正向简单围线及内部全纯且边界无零点，内零点由紧性及孤立性只有有限个。
推导¦在 «m» 阶零点附近 «f'/f=m/(z-a)+g'/g»，后项全纯。
结论¦由留数定理 «\sum m=(2\pi i)^{-1}\int_\gamma f'/f\,dz=(2\pi i)^{-1}\int_{f\circ\gamma}dw/w»。
@@ univalent-nonzero-deriv¦重零点受到微扰后会分裂成多个原像。¦complex/rouche=儒歇定理;complex/factoring-zero=零点阶数的局部因式刻画
考察函数值之差¦避开其他临界点¦用儒歇计数
起点¦若 «f'(a)=0»，则 «f-f(a)» 在 «a» 有 «m\ge2» 阶零点。取小闭盘排除其余零点和临界点。
推导¦当 «0<|w-f(a)|<\min_{\partial B}|f-f(a)|»，儒歇定理给出盘内 «f-w» 有 «m» 个计重零点。
结论¦这些点均非临界点，故互异，与单叶性矛盾。
@@ schwarz-lemma¦除去原点的一次因子后使用最大模原理。¦complex/maximum-modulus=最大模原理
延拓商函数¦在半径 r 上估计¦讨论内部等号
起点¦令 «g=f/z» 并取 «g(0)=f'(0)»，泰勒展开保证全纯。
推导¦在 «|z|\le r<1» 有 «|g|\le1/r»。令 «r\uparrow1» 得 «|g|\le1»。
结论¦若在内点取模一则 «g» 为模一常数，即 «f» 为旋转，反之显然。
@@ disk-automorphism¦先把零点移到原点，再对双向映射用施瓦尔茨引理。¦complex/schwarz-lemma=施瓦尔茨引理
找零点¦检查标准分式¦用逆映射取等
起点¦令 «a=f^{-1}(0)»，«\phi_a(z)=(z-a)/(1-\bar a z)»。两模平方差 «|1-\bar a z|^2-|z-a|^2=(1-|a|^2)(1-|z|^2)»，逆为 «\phi_{-a}»。
推导¦«g=f\circ\phi_a^{-1}» 与逆都固定零点，引理给 «|g(z)|\le|z|\le|g(z)|»。
结论¦等号迫使 «g» 为旋转。旋转复合上述分式显然也是自同构。
@@ riemann-removable¦在缩小的圆周上估计洛朗负次系数。¦complex/laurent-expansion=全纯函数在圆环中的洛朗展开
先看必要性¦写负次系数¦令半径趋零
起点¦可去时连续延拓在小闭盘有界。
推导¦反之若去心盘内 «|f|\le M»，洛朗系数公式给 «|c_{-k}|\le Mr^k»，其中 «k\ge1»。
结论¦取 «r\downarrow0» 得全部负次系数为零，余下幂级数给出全纯延拓。
@@ pole-reciprocal¦取倒数会交换零点与极点。¦complex/factoring-zero=零点阶数的局部因式刻画
提出整数次幂¦取倒数¦倒过来再算
起点¦若 «f=(z-a)^{-m}g»，«g» 全纯且 «g(a)\ne0»，则附近 «1/g» 全纯。
推导¦故 «1/f=(z-a)^m/g» 可延拓且有 «m» 阶零点。
结论¦反之对延拓后的倒数按零点阶数分解，再取倒数，得同阶极点。
@@ casorati¦若像避开一个开球，平移后的倒数便有界。¦complex/riemann-removable=黎曼可去奇点定理;complex/pole-reciprocal=极点与倒数的零点
假设像不稠密¦构造有界全纯函数¦按延拓值分类
起点¦若像避开 «B(w,r)»，则 «g=1/(f-w)» 有界，可在奇点延拓。
推导¦若延拓值非零则 «f» 可去，若为零则 «f» 有极点，均与本性矛盾。
结论¦在半径趋零的去心盘中逐次逼近任意有限值。又因每盘内无界，也可选模趋无穷的像。
@@ entire-regular-infinity¦把无穷远的局部界与紧盘内的界拼在一起。¦complex/liouville=刘维尔定理
取倒数坐标¦估计大圆以外¦使用刘维尔
起点¦«f(1/w)» 在零附近全纯延拓，故在某小闭盘有界。
推导¦因此 «f» 在大圆外有界，内闭盘又由连续性有界。
结论¦有界整函数必为常数。
@@ meromorphic-sphere-rational¦减去球面上全部主要部。¦complex/entire-regular-infinity=在无穷远全纯的整函数是常数
用紧性数极点¦处理有限极点¦处理无穷远
起点¦球面紧且极点无聚点，故只有有限多个极点。
推导¦减去各有限极点的洛朗主要部之和，余下整函数在无穷远仍亚纯。
结论¦再减去无穷远主要部对应的多项式，余项为常数，故原函数为有理函数。
@@ sphere-automorphism¦双射迫使有理映射次数为一。¦complex/meromorphic-sphere-rational=球面亚纯函数是有理函数
识别唯一极点¦取互素表示¦考察一般值的原像
起点¦自同构视为球面亚纯函数，故为互素商 «P/Q»。
推导¦避开无穷远的像及有限个临界值后，«P-wQ» 的次数是两次数的最大值，且根均简单。
结论¦双射迫使次数为一，故为非退化分式线性变换。反向由分式逆可知。
@@ harmonic-mean-value¦把调和函数看作小盘上全纯函数的实部。¦complex/cauchy-integral-formula=柯西积分公式
扩大小盘一点¦取调和共轭¦对柯西公式取实部
起点¦在稍大的同心开盘上，«-u_y\,dx+u_x\,dy» 闭且盘单连通，故可积得共轭 «v»。
推导¦对全纯 «F=u+iv» 用柯西公式，圆周参数化给 «F(a)=(2\pi)^{-1}\int_0^{2\pi}F(a+re^{it})\,dt»。
结论¦两侧取实部即得。
@@ harmonic-maximum-principle¦平均值达到上界迫使圆周上处处达到。¦complex/harmonic-mean-value=调和函数的圆周平均值公式
固定最大点¦使用任意小圆¦利用连通性
起点¦若内点取最大值，任意小圆上的函数值都不超过该值而平均等于它。
推导¦由连续性圆周处处等于最大值。遍历半径，最大点集为开集。
结论¦它又非空且相对闭，连通性迫使全域恒定。对 «-u» 同理。
@@ disc-dirichlet-uniqueness¦用 Poisson 核构造解，以内缩圆和控制收敛证明唯一。¦complex/poisson-kernel-properties=Poisson 核的正性、归一化与调和性;complex/poisson-boundary-convergence=Poisson 积分取得连续点的边界值
利用正性归一¦检查连续边点¦考察两解之差
起点¦对有界逐段连续边值取 Poisson 积分，核的性质给调和、有界并在每个连续点取得边值。
推导¦若两解之差为 «v»，在每个内缩圆上对 «v» 用 Poisson 公式，固定内部一点。
结论¦半径趋于原半径时，核对该点一致有界，边界值几乎处处趋零。由控制收敛得该点 «v=0»。
`);

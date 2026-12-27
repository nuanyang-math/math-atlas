AtlasLessonSupplements.registerProofs("functional", String.raw`
@@ banach-fixed¦迭代的误差按几何级数衰减，完备性保证极限仍在空间内。¦functional/limit-cauchy=收敛与柯西列
比较相邻迭代的距离。¦对距离作望远镜求和并令截断次数趋于无穷。¦用收缩性把迭代极限传进映射。
构造¦任取 «x_0»，令 «x_{n+1}=Tx_n»。固定收缩常数 «0\le q<1»，反复用收缩不等式得到 «d(x_{n+1},x_n)\le q^nd(x_1,x_0)»。
关键推导¦当 «m>n» 时，三角不等式给出 «d(x_m,x_n)\le\sum_{k=n}^{m-1}q^kd(x_1,x_0)\le q^nd(x_1,x_0)/(1-q)»。上界与 «m» 无关且随 «n» 趋零，故迭代列是柯西列。完备性给出空间内的极限 «x_*»，再令 «m\to\infty» 即得误差界。
结论¦收缩性保证 «T» 连续，故 «Tx_*=\lim_n Tx_n=x_*»。若 «Ty=y»，则 «d(x_*,y)\le qd(x_*,y)» 迫使 «y=x_*»。去掉完备性就可能失败，例如 «T(x)=x/2» 把 «(0,1]» 映入自身，但唯一可能的不动点 «0» 不在其中。
@@ contraction-power¦某一迭代幂的不动点能由交换关系降回原映射。¦functional/banach-fixed=压缩映射原理
先找 «T^m» 的不动点。¦把 «T» 作用到不动点等式。¦比较 «T^m» 的两个不动点。
构造¦由收缩映射定理令 «T^mx_*=x_*» 且唯一。
关键推导¦因为 «T^m(Tx_*)=T(T^mx_*)=Tx_*»，«Tx_*» 也被 «T^m» 固定。
结论¦唯一性推出 «Tx_*=x_*»；任何 «T» 的不动点自然被 «T^m» 固定。
@@ limit-cauchy¦同一极限可作为两项之间的中转点。
给两项各分配一半误差。¦对任意 «m,n» 都使用同一个尾界。¦柯西条件只涉及数列项之间的距离。
构造¦若 «x_n\to x»，任意 «\varepsilon>0» 取 «N» 使 «n\ge N» 时 «d(x_n,x)<\varepsilon/2»。
关键推导¦对 «m,n\ge N» 有 «d(x_n,x_m)\le d(x_n,x)+d(x,x_m)<\varepsilon»。
结论¦«N» 与 «m,n» 无关，正是柯西条件。反向需要空间完备。
@@ cauchy-subsequence¦用同样在尾部的子列项连接任意项与极限。
分别让两段距离都小于半个误差。¦固定一个充分靠后的子列项。¦再对任意充分大的原序列下标用三角不等式。
构造¦任取 «\varepsilon>0»，取柯西尾部 «N»，间距小于 «\varepsilon/2»。
关键推导¦选 «n_k\ge N» 同时 «d(x_{n_k},x)<\varepsilon/2»。
结论¦任意 «n\ge N» 有 «d(x_n,x)\le d(x_n,x_{n_k})+d(x_{n_k},x)<\varepsilon»。
@@ cauchy-bounded¦柯西尾部落在半径固定的一个球里。
令柯西误差等于一。¦用尾部的第一项作球心。¦另取有限前缀的最大距离。
构造¦取 «N» 使 «m,n\ge N» 时 «d(x_n,x_m)<1»。
关键推导¦固定 «m=N»，尾部距 «x_N» 小于一。
结论¦取 «R=1+\max_{1\le n\le N}d(x_n,x_N)»，所有项都在 «B(x_N,R)»。
@@ finite-norm-equivalence¦坐标上界给连续性，欧氏单位球紧致性给严格正的下界。
把向量写成固定基的线性组合。¦用反三角不等式推出在坐标范数下连续。¦在欧氏单位球上取最小值。
构造¦任意范数 «p» 满足 «p(\sum_i x_i e_i)\le(\sum_i p(e_i)^2)^{1/2}\lVert x\rVert_2»。
关键推导¦故 «|p(x)-p(y)|\le p(x-y)» 使 «p» 欧氏连续，紧致单位球上的正函数 «p» 有正的最小值 «m»。
结论¦由齐次性有 «m\lVert x\rVert_2\le p(x)\le M\lVert x\rVert_2»，两个任意范数遂可通过欧氏范数比较。
@@ infinite-ball¦由 Riesz 引理可逐步选出两两有固定距离的单位向量。
有限维子空间闭且为真子空间。¦用前面所选向量的张成空间作障碍。¦比较任何两个所选向量。
构造¦取 «x_1» 为单位向量；已选 «x_1,\ldots,x_n» 时，有限维闭子空间 «M_n» 为真。
关键推导¦Riesz 引理给单位向量 «x_{n+1}»，使 «\operatorname{dist}(x_{n+1},M_n)>1/2»。
结论¦对每对 «j<k»，«x_j\in M_{k-1}»，故序列无柯西子列，闭单位球不紧。
@@ cs-hilbert¦内积非负性用于正交余项，即得到平方范数分解。
取 «y\ne0» 并寻找 «x-\lambda y» 与 «y» 正交。¦从 «\langle x-\lambda y,y\rangle=0» 计算系数，采用第一变量线性的约定。¦把非负的余项范数移到另一边。
构造¦置 «\lambda=\langle x,y\rangle/\lVert y\rVert^2»，则 «x-\lambda y\perp y»。
关键推导¦«\lVert x\rVert^2=\lVert x-\lambda y\rVert^2+|\langle x,y\rangle|^2/\lVert y\rVert^2»。
结论¦乘以 «\lVert y\rVert^2» 开方即得。等号恰在余项为零时，«y=0» 的情形单独立即成立。
@@ finite-projection¦投影从正交分解得到，任意改变子空间分量只会增加距离平方。
先对有限维子空间取标准正交基。¦计算余项和每个基向量的内积。¦对任意候选点用勾股分解。
构造¦若 «M=\operatorname{span}(e_1,\dots,e_m)»，令 «p=\sum_j\langle x,e_j\rangle e_j»，第一变量取线性约定。
关键推导¦«x-p» 与 «M» 正交，所以对 «z\in M» 有 «\lVert x-z\rVert^2=\lVert x-p\rVert^2+\lVert p-z\rVert^2»。
结论¦唯一最小在 «z=p»，并且这一刻画与标准正交基的选择无关。
@@ dual-completeness¦算子范数柯西列的逐点极限有统一线性界，且尾界可穿过极限。
固定一个向量看标量柯西列。¦用算子范数柯西性给整列统一上界。¦对单位球上的任意向量使用同一尾部估计。
构造¦设 «(f_n)» 在 «X^*» 中柯西，令 «f(x)=\lim f_n(x)»，标量域完备且 «|f_n(x)-f_m(x)|\le\lVert f_n-f_m\rVert\lVert x\rVert»。
关键推导¦逐点取极限给线性；«\sup_n\lVert f_n\rVert<\infty» 给连续性。
结论¦固定尾部的 «n» 让 «m\to\infty»，再对单位球取上确界，得 «\lVert f_n-f\rVert\to0»；«X» 无须完备。
@@ uniform-boundedness¦把逐点界写成闭集可数覆盖，再用 Baire 定理找到一个球。
用每个正整数制定公共上界区间。¦在一个具有内点的闭集里比较两个相近点。¦把小球的统一界按比例扩展至单位球。
构造¦令 «E_n=\{x:\sup_\alpha\lVert T_\alpha x\rVert\le n\}»；它们闭且并为 Banach 空间 «X»。
关键推导¦Baire 定理给 «B(x_0,r)\subset E_N»，故 «\lVert h\rVert<r» 时 «\lVert T_\alpha h\rVert\le 2N»。
结论¦取 «h=rx/2» 比较任意 «\lVert x\rVert\le1»，得 «\sup_\alpha\lVert T_\alpha\rVert\le4N/r»。
@@ ub-functionals¦标量泛函族是一致有界原理的特例。¦functional/uniform-boundedness=一致有界原理
核对定义域完备及每个泛函连续。¦把逐点标量上界写成算子族假设。¦对算子范数结论逐个应用到任意向量。
构造¦取 «Y=\mathbb R» 或 «\mathbb C»，令 «T_\alpha=f_\alpha»。
关键推导¦逐点 «\sup_\alpha |f_\alpha(x)|<\infty»，所以一致有界定理给 «M=\sup_\alpha\lVert f_\alpha\rVert<\infty»。
结论¦因此所有 «\alpha,x» 同时满足 «|f_\alpha(x)|\le M\lVert x\rVert»。
@@ banach-open-mapping¦Baire 定理先给像的闭包中有小球，再逐次逼近实际的原像。¦¦functional/bounded-inverse=有界逆定理;functional/closed-graph-theorem=闭图像定理
满射使 «Y» 被单位球整数倍的像的闭包覆盖。¦把闭包中的有内点集合相减并重新定标。¦把每一步残差缩小一半，令原像修正量可求和。
构造¦若 «T:X\to Y» 连续满射，Baire 给 «\overline{T(nB_X)}» 有内点；相减后得 «B_Y(0,r)\subset\overline{T(B_X)}»（适当缩放 «r>0»）。
关键推导¦对 «\lVert y\rVert< r/2» 选 «\lVert x_1\rVert<1/2» 令残差小于 «r/4»，再用按半倍定标的同一闭包含关系。
结论¦继续得 «\lVert x_j\rVert<2^{-j}» 且 «Tx=y» 对 «x=\sum_jx_j» 成立，故 «T(B_X)» 含原点邻域。线性与平移推出开映射。
@@ closed-graph-theorem¦在闭图像组成的 Banach 空间上应用开映射定理。¦functional/banach-open-mapping=开映射定理¦functional/banach-open-mapping=巴拿赫开映射定理;functional/bounded-inverse=有界逆定理
给积空间用两范数之和。¦考虑图像到定义域的第一投影。¦用逆投影连续控制第二分量。
构造¦若 «G(T)\subset X\times Y» 闭，赋范 «\lVert(x,y)\rVert=\lVert x\rVert+\lVert y\rVert»，则 «G(T)» 为 Banach 空间。
关键推导¦第一投影 «P:G(T)\to X» 连续双射；开映射定理给 «P^{-1}» 连续。
结论¦«T=Q\circ P^{-1}»，其中第二投影 «Q» 连续，从而 «T» 有界。
@@ hahn-banach¦实情形在每一步选允许的斜率，极大延拓必须覆盖全空间；复情形转化为实部。
试写下在 «M+\mathbb R v» 上的新泛函。¦分别考察参数为正和负时的界。¦用次线性保证上下界不交叉。
构造¦实空间若 «g\le p»，对 «v\notin M»，延拓 «g(x+tv)=g(x)+tc» 要求 «\sup_{x\in M}(g(x)-p(x-v))\le c\le\inf_{y\in M}(p(y+v)-g(y))»。
关键推导¦«g(x)+g(y)\le p(x+y)\le p(x-v)+p(y+v)» 保证区间非空；链取并且保持控制，用 Zorn 引理得到最大延拓，所以定义域为全空间。
结论¦取 «p=\lVert g\rVert\lVert\cdot\rVert» 得等范数；复情形延拓实部 «h» 后用 «F(x)=h(x)-ih(ix)»，旋相使 «|F(x)|=\operatorname{Re} F(e^{-i\arg F(x)}x)» 来控制范数。
@@ riesz-representation¦连续泛函的核闭且至多差一个维度，用核的正交方向表示泛函。¦functional/cs-hilbert=柯西–施瓦茨不等式
泛函为零时取代表向量零。¦对非零泛函在核正交补找单位向量。¦按 «x=x_0+\alpha u» 展开。
构造¦设内积第一变量线性，令 «M=\ker f»。取归一化 «u\in M^\perp» 且 «f(u)\ne0»，例如把某个核外向量投影至正交补。
关键推导¦任意 «x-\frac{f(x)}{f(u)}u\in M»，故 «\langle x,u\rangle=f(x)/f(u)»。
结论¦令 «v=\overline{f(u)}u» 得 «f(x)=\langle x,v\rangle»；柯西–施瓦茨与取 «x=v/\lVert v\rVert» 给等范数，代表向量之差与所有向量正交故唯一。
@@ finite-reflexive¦有限维时典范嵌入的单射性和两端维数相同已足够。
用对偶基计算两端维数。¦从给定非零向量选一个不消去它的坐标泛函。¦比较有限维单射线性映射的秩与目标维数。
构造¦有限维空间所有线性泛函连续，故 «\dim X^{**}=\dim X^*=\dim X»。
关键推导¦令 «Jx(f)=f(x)»。若 «x\ne0»，某坐标泛函 «f» 给 «f(x)\ne0»，故 «J» 单射。
结论¦有限维秩–零化度公式给 «J» 满射，因此 «X» 自反。
@@ bounded-spectrum¦足够大的参数把逆算子化成收敛的 Neumann 级数。
将 «\lambda I-T» 提出标量 «\lambda»。¦检查 «T/\lambda» 的范数。¦对有限部分和乘 «I-T/\lambda» 再取极限。
构造¦若 «|\lambda|>\lVert T\rVert»，写 «S=T/\lambda»，有 «\lVert S\rVert<1»。
关键推导¦算子空间完备，故 «R=\sum_{k\ge0} S^k» 收敛；部分和验证 «R(I-S)=(I-S)R=I»。
结论¦«(\lambda I-T)^{-1}=\lambda^{-1}R»，排除该点属于谱，且 «\lVert(\lambda I-T)^{-1}\rVert\le (|\lambda|-\lVert T\rVert)^{-1}»。
@@ resolvent-open¦可逆算子小扰动仍可逆。¦functional/bounded-spectrum=谱的有界性
从已知逆的点 «\lambda_0» 作因式分解。¦限制参数变化使扰动范数小于一。¦用 Neumann 级数相乘得到邻域内的逆。
构造¦设 «R_0=(\lambda_0 I-T)^{-1}»，则 «\lambda I-T=(\lambda_0 I-T)(I+(\lambda-\lambda_0)R_0)»。
关键推导¦当 «|\lambda-\lambda_0|\lVert R_0\rVert<1»，第二因子由范数收敛的等比级数可逆。
结论¦故预解集开；同一级数还给 «(\lambda I-T)^{-1}» 对 «\lambda» 的局部解析性。
@@ spectrum-nonempty¦若复谱为空，每个预解式的标量投影为整函数且在无穷远趋于零。¦functional/resolvent-open=预解集为开集
固定非零向量 «x» 与任意泛函 «f»。¦用大参数的 Neumann 估计和紧圆盘连续性。¦由 Liouville 定理与对偶分离导出矛盾。
构造¦反设复谱空，任取 «x,f»，«g(\lambda)=f((\lambda I-T)^{-1}x)» 处处解析。
关键推导¦圆盘内连续有界，圆盘外 «|g(\lambda)|\le \lVert f\rVert\lVert x\rVert/(|\lambda|-\lVert T\rVert)»，故由 Liouville 得 «g\equiv0»。
结论¦由 Hahn–Banach 分离向量，预解算子在非零空间中必须把所有向量送到零，这不可能是逆。
@@ selfadjoint-real-spectrum¦虚部给严格下界，伴随算子的零核推出值域稠密。
对 «T-\lambda I» 考察 «\langle(T-\lambda I)x,x\rangle» 的虚部。¦有界下界在完备空间上推出值域闭。¦取值域的正交补，利用伴随和共轭参数。
构造¦设 «T=T^*»、«\operatorname{Im}\lambda\ne0»，由内积不等式得 «\lVert(T-\lambda I)x\rVert\ge|\operatorname{Im}\lambda|\lVert x\rVert»。
关键推导¦这给单射、闭值域和像上有界逆；正交补等于 «\ker(T-\bar\lambda I)»，同样下界使之为零。
结论¦值域闭且稠密，故满射并有有界逆。于是非实 «\lambda» 不在谱中。
@@ finite-rank-compact¦像位于有限维空间，有限维有界集合的闭包紧。
算子须有界。¦任意有界序列的像仍有界。¦在像空间用有限维范数等价。
构造¦令 «T:X\to Y» 有界且 «M=T(X)» 有限维。
关键推导¦若 «(x_n)» 有界，则 «(Tx_n)» 是有限维空间 «M» 上的有界序列。
结论¦Bolzano–Weierstrass 性质给收敛子列，故 «T» 紧。
@@ compact-identity¦恒等映射的紧性等价于闭单位球的紧性。¦functional/infinite-ball=无限维闭球的可分离点
像就是原来的集合。¦建立无限维单位球不能紧的事实。¦有限维单位球可用坐标比较。
构造¦若 «I» 紧，闭单位球的闭包即单位球自身，故单位球紧。
关键推导¦在无限维情形 Riesz 引理可构造两两距离大于 «1/2» 的单位向量，阻碍紧性。
结论¦反向有限维用 Heine–Borel，所以恒等映射紧恰好当空间有限维。
@@ compact-zero-spectrum¦若可逆，紧算子与有界逆的复合会使恒等算子紧。¦functional/compact-identity=恒等算子的紧性
反设零点在预解集。¦取闭单位球的任意序列。¦先经紧算子取收敛子列，再经有界逆。
构造¦假设无限维 Banach 空间上的紧算子 «T» 有有界逆。
关键推导¦任意有界序列 «(x_n)» 有子列使 «Tx_{n_k}» 收敛；由 «T^{-1}» 连续，«x_{n_k}» 亦收敛。
结论¦这使 «I» 紧，与无限维性矛盾，故 «0\in\sigma(T)»。
@@ compact-finite-eigenspace¦特征空间上算子等于非零标量乘恒等。¦functional/compact-identity=恒等算子的紧性
核 «\ker(T-\lambda I)» 闭。¦紧性限制到该子空间仍成立。¦用非零标量缩放找出恒等映射。
构造¦设 «\lambda\ne0» 且 «E=\ker(T-\lambda I)»。因算子有界，«E» 闭。
关键推导¦«T|_E=\lambda I_E» 且任意有界序列的收敛像子列极限仍在 «E» 内。
结论¦因此 «I_E» 紧，故 «E» 有限维。
`);

AtlasLessonSupplements.registerProofs("functional", String.raw`
@@ closed-complete¦以环境空间的极限检验子集能否留住柯西列。¦functional/limit-cauchy=收敛列必为柯西列
先在大空间取极限¦利用闭性¦反向取逼近序列
起点¦闭子集中的柯西列在完备环境中有极限，闭性使极限属于子集。
推导¦反之取完备子空间闭包中的点，选子空间中距离它小于 «1/n» 的点形成序列。
结论¦此列柯西故在子空间有极限，由唯一性原点也属于子空间。
@@ nested-balls¦递降闭球的直径给出柯西估计。¦functional/closed-complete=完备空间的闭子空间完备
选各球心¦固定外层球¦比较两个公共点
起点¦当 «m,k\ge n»，两球心均在第 «n» 球内，距离至多 «2r_n»。
推导¦球心列柯西故收敛，每个闭球都容纳整段尾列，因而含极限。
结论¦任意两公共点距离至多 «2r_n\to0»，故唯一。
@@ young-product¦在两个幂之间用加权算术几何平均。
选共轭权重¦检查幂的乘积¦检查等号
起点¦«1/p+1/q=1»，两权重均正。
推导¦加权平均不等式给 «a^p/p+b^q/q\ge(a^p)^{1/p}(b^q)^{1/q}=ab»。
结论¦取等恰当两个底数 «a^p,b^q» 相等，含同为零的情形。
@@ holder-integral¦归一化后逐点用杨氏不等式。¦functional/young-product=杨氏乘积不等式
先除范数¦再逐点估计¦恢复尺度
起点¦范数为零时积几乎处处为零。正且有限时取 «u=|f|/\|f\|_p,v=|g|/\|g\|_q»。
推导¦对 «1<p,q<\infty» 积分得 «\int uv\le\int (u^p/p+v^q/q)=1»。
结论¦乘回两个范数即得。端点 «p=1» 或 «q=1» 直接提出另一函数的本性上界。
@@ minkowski-integral¦把和的幂拆出一次因子。¦functional/holder-integral=赫尔德积分不等式
先验证可积¦选共轭指数¦约去公共幂
起点¦令 «h=f+g»。由 «|h|^p\le 2^{p-1}(|f|^p+|g|^p)» 知可积。
推导¦在 «1<p<\infty» 时，赫尔德给 «\int |h|^p\le(\|f\|_p+\|g\|_p)\|h\|_p^{p-1}»。
结论¦非零时约去公共幂，零时显然。指数一或无穷直接用逐点三角不等式。
@@ finite-measure-nesting¦把常数函数当作第二因子。¦functional/holder-integral=赫尔德积分不等式
分解被积函数¦选 q/p 次幂¦开 p 次方
起点¦当 «p<q<\infty»，把 «|f|^p» 乘以常数一。
推导¦用指数 «q/p,q/(q-p)» 得 «\int_E|f|^p\le\|f\|_q^p m(E)^{1-p/q}»。
结论¦开方即得。对本性有界函数直接用 «\int_E |f|^s\le m(E)\|f\|_\infty^s»，覆盖无穷端点。
@@ riesz-lemma¦从子空间外取点，减去近似最近点再归一。
利用闭性得到正距离¦不必达到下确界¦缩放差向量
起点¦取 «y\notin M»，有 «d=d(y,M)>0»。
推导¦由 «a<1» 可取 «z\in M» 使 «\|y-z\|<d/a»。
结论¦«x=(y-z)/\|y-z\|» 为单位向量，且 «d(x,M)=d/\|y-z\|>a»。
@@ best-approx¦利用中点仍在集合内控制极小化序列。¦functional/parallelogram=平行四边形恒等式
选择逼近下确界的点¦平行四边形恒等式¦排除两个最近点
起点¦取 «x_n\in C» 使 «\|x-x_n\|\to d=d(x,C)»，各中点到 «x» 距离至少为 «d»。
推导¦故 «\|x_n-x_m\|^2\le2\|x_n-x\|^2+2\|x_m-x\|^2-4d^2\to0»。
结论¦完备性和闭性给出 «C» 中极限，由连续性达到距离。代入任意两最近点，右边为零，故唯一。
@@ orthogonal-decomposition¦最佳逼近的残差正交于所有可移动方向。¦functional/best-approx=闭凸集的最佳逼近定理
取最近点¦沿子空间直线变分¦检查交集
起点¦取 «x» 在 «M» 中最近点 «p»。
推导¦任取 «v\in M»，«\|x-p-tv\|^2» 在实数 «t=0» 最小，得 «\operatorname{Re}\langle x-p,v\rangle=0»。复情形再用 «iv»。
结论¦所以 «x=p+(x-p)» 是所需分解。交中向量自正交，必为零，故唯一。
@@ double-perp-closed¦分解双重正交补中的向量。¦functional/orthogonal-decomposition=正交分解定理
先看自然包含¦投影到原空间¦计算剩余分量
起点¦由正交的对称性，«M\subseteq M^{\perp\perp}»。
推导¦任取 «x\in M^{\perp\perp}»，分解 «x=m+v»，其中 «v\in M^\perp»。
结论¦«0=\langle x,v\rangle=\|v\|^2»，故 «x=m\in M»。
@@ bessel¦先控制有限投影的范数，再对单调部分和取极限。¦functional/finite-projection=有限标准正交系的最佳逼近
取前 n 个方向¦写勾股分解¦让 n 增长
起点¦记前 «n» 个向量张成空间上的正交投影为 «p_n»。
推导¦«\sum_{k=1}^n|\langle x,e_k\rangle|^2=\|p_n x\|^2=\|x\|^2-\|x-p_nx\|^2»。
结论¦左侧非降且不超过 «\|x\|^2»，取极限即得。
@@ orthogonal-series¦把向量级数与实数级数的尾部相比较。¦functional/pythagoras-fa=内积空间的勾股恒等式
考察两个部分和¦利用正交¦使用完备性
起点¦记部分和 «S_n=\sum_{k\le n}a_ke_k»。
推导¦由正交性 «\|S_n-S_m\|^2=\sum_{k=m+1}^n|a_k|^2»。
结论¦两侧同时满足柯西条件，由希尔伯特空间和实数的完备性即得等价。
@@ bounded-iff-continuous¦把原点附近的局部控制缩放到所有向量。
只看原点¦缩放非零向量¦反向使用差向量
起点¦若连续，取 «\delta>0» 使 «\|u\|<\delta» 时 «\|Tu\|<1»。
推导¦对非零 «x» 用 «u=\delta x/(2\|x\|)»，得 «\|Tx\|\le2\|x\|/\delta»。
结论¦反之 «\|Tx-Ty\|\le\|T\|\|x-y\|» 直接给连续性。
@@ operator-space-complete¦先逐点构造极限，再保留统一的柯西界。¦functional/bounded-iff-continuous=线性算子的有界性与连续性等价
固定输入¦在值域中取极限¦最后取上确界
起点¦若算子列柯西，则 «\|(T_n-T_m)x\|\le\|T_n-T_m\|\|x\|»，故 «Tx=\lim_n T_nx» 存在。
推导¦极限保持线性，且 «\|Tx\|\le(\sup_n\|T_n\|)\|x\|»，上界有限。
结论¦给定 «\varepsilon>0»，在统一柯西界中令 «m\to\infty»，得尾部 «\|(T_n-T)x\|\le\varepsilon\|x\|»，即范数收敛。
@@ baire-category¦在任意非空开集内构造半径递减的闭球套。¦functional/nested-balls=闭球套定理
利用第一个稠密开集¦每次缩到前球内部¦应用闭球套定理
起点¦给定非空开集 «U» 及稠密开集 «G_n»，在 «U\cap G_1» 内取正半径小于一的闭球。
推导¦在上一个球的内部与 «G_n» 的交中取半径小于 «1/n» 的闭球，稠密性保证可行。
结论¦闭球套的公共点在 «U\cap\bigcap_nG_n»。对无处稠密集闭包的补集应用此式即知全空间非第一纲。
@@ bounded-inverse¦开映射恰好给出逆映射的连续性。¦functional/banach-open-mapping=巴拿赫开映射定理;functional/bounded-iff-continuous=线性算子的有界性与连续¦functional/banach-open-mapping=巴拿赫开映射定理;functional/closed-graph-theorem=闭图像定理性等价
使用满射性¦从逆像看开集¦再用线性
起点¦有界线性双射 «T» 在两巴拿赫空间间由开映射定理知是开映射。
推导¦对每个开集 «U»，«(T^{-1})^{-1}(U)=T(U)» 开，故逆连续。
结论¦逆亦线性，由连续与有界等价知其有界。
@@ norming-functional¦在一条直线上先实现等号。¦functional/hahn-banach=哈恩–巴拿赫保范延拓定理
限制到张成直线¦计算范数¦使用保范延拓
起点¦定义 «g(tx_0)=t\|x_0\|»，由 «x_0\ne0» 知良定义且线性。
推导¦«|g(tx_0)|=\|tx_0\|»，故 «\|g\|=1»。
结论¦保范延拓为 «f» 后仍有 «f(x_0)=\|x_0\|»。
@@ weak-bounded¦把向量看作对偶空间上的求值泛函。¦functional/uniform-boundedness=巴拿赫–斯坦豪斯一致有界原理;functional/norming-functional=实现指定向量范数的泛函
构造求值算子¦逐点有界¦用保范泛函求范数
起点¦令 «J_n(f)=f(x_n)»，定义域为完备的 «X^*»。
推导¦弱收敛意味着每个 «J_n(f)» 随 «n» 收敛，一致有界原理给 «\sup_n\|J_n\|<\infty»。
结论¦由定义及实现范数的泛函有 «\|J_n\|=\|x_n\|»，含零元，故结论成立。
@@ neumann-series¦在算子范数中求几何级数。¦functional/operator-space-complete=有界线性算子空间的完备性
先估算每项¦计算有限和乘积¦取范数极限
起点¦在巴拿赫空间上 «\|T^k\|\le\|T\|^k»，由完备性得和算子 «S»。
推导¦部分和满足 «(I-T)S_n=S_n(I-T)=I-T^{n+1}»。
结论¦末项范数趋零，故 «S» 是双侧逆。
@@ compact-norm-closed¦用有限网把紧性从近似算子传到极限。¦functional/compact-sequence=紧算子的点列判据
只需检查单位球¦用近似像的有限网¦利用值域完备性
起点¦紧算子的线性组合仍紧，因两个紧闭包的积在连续线性组合下像紧。
推导¦若 «T_n\to T»，取 «\|T_n-T\|<\varepsilon/2»。«T_n» 的单位球像有有限 «\varepsilon/2» 网。
结论¦同一网覆盖 «T» 的单位球像至误差 «\varepsilon»。全有界且值域完备，闭包紧。
`);

AtlasLessonSupplements.registerProofs("functional", String.raw`
@@ compact-full-spectrum¦紧算子把有界序列压成有收敛子列的序列。若像空间不断缩小、广义特征空间不断扩大或大特征值过多，都能选到一列向量，使它们的像彼此隔开。¦functional/riesz-lemma=里斯引理;functional/compact-finite-eigenspace=非零特征空间有限维;functional/compact-zero-spectrum=无限维紧算子的零谱点;functional/selfadjoint-eigenvalues=自伴随算子的实特征值与正交性
固定非零谱参数，假设它不是特征值。若算子没有下界，把像趋于零的单位向量写成两项之差。¦若像是闭真子空间，考察各次幂的像。怎样用里斯引理让相邻两层间保持正距离？¦把同样的选点思路用到递增的核空间和不同特征向量的线性包。注意零点需要单独讨论。
单射给出下界¦设 «T» 是复巴拿赫空间 «X» 上的紧线性算子，«\lambda\ne0»。若 «S=\lambda I-T» 单射却没有正下界，则有单位向量 «x_n» 满足 «Sx_n\to0»。取子列使 «Tx_n» 收敛，由 «\lambda x_n=Sx_n+Tx_n» 得该子列也收敛，极限为核中的单位向量，矛盾。
单射必满射¦现有 «\|Sx\|\ge c\|x\|»，其中 «c>0»。每个 «M_n=S^nX» 因完备性而闭。若 «SX\ne X»，则 «M_{n+1}\subsetneq M_n»，否则由单射性约去 «S^n» 即得满射。选单位向量 «x_n\in M_n» 到 «M_{n+1}» 的距离大于 «1/2»。若 «m>n»，则 «Sx_n+Tx_m\in M_{n+1}»，故 «\|Tx_n-Tx_m\|>|\lambda|/2»。这违反紧性。于是单射时逆存在且有界，故非零谱点必为特征值。
重数有限¦记 «N_n=\ker S^n»。已知 «N_1» 有限维，而 «S:N_{n+1}\to N_n» 的核是 «N_1»，逐层得到各 «N_n» 有限维。若始终严格递增，取单位向量 «y_n\in N_n» 到 «N_{n-1}» 的距离大于 «1/2»。当 «m<n» 时，«Sy_n+Ty_m\in N_{n-1}»，同样得到像彼此隔开。故核链必稳定，广义特征空间也有限维。
聚点只能是零¦如有无穷多个互异特征值满足 «|\lambda_n|\ge\varepsilon>0»，取相应特征向量，前 «n» 个张成严格递增的不变子空间 «E_n»，令 «E_0=\{0\}»。选单位向量 «z_n\in E_n» 到 «E_{n-1}» 的距离大于 «1/2»。因 «(T-\lambda_n I)z_n\in E_{n-1}»，对 «m<n» 有 «\|Tz_n-Tz_m\|>\varepsilon/2»，仍与紧性矛盾。
零点另论¦若 «X» 无限维且 «T» 可逆，则 «T^{-1}T» 是紧的恒等算子，矛盾。所以零属于谱，却未必有非零向量被送到零。例如在 «\ell^2» 上取 «Te_n=e_n/n»，截断到前 «N» 项的误差为 «1/(N+1)»，故它紧且单射。
拓展 · 自伴随时取得最大值¦额外假定 «X» 为希尔伯特空间、«T=T^*\ne0»。令 «q(x)=\langle Tx,x\rangle»，«a=\sup_{\|x\|=1}|q(x)|»。对单位向量 «u,v»，给 «v» 乘模一因子使内积 «\langle Tu,v\rangle» 非负。由 «4|\langle Tu,v\rangle|=q(u+v)-q(u-v)\le4a» 得 «a=\|T\|»。选单位向量使 «q(x_n)\to\lambda=\pm a»，则 «\|Tx_n-\lambda x_n\|^2\le 2a^2-2\lambda q(x_n)\to0»。由紧性取收敛像子列，得到特征值 «\lambda» 和单位特征向量。
拓展 · 正交分解¦自伴随性保证该向量的正交补不变。在补空间上重复上一步，直到限制算子为零，或得到无穷正交单位特征向量 «u_j»。后一情形必有 «\lambda_j\to0»，否则 «Tu_j» 中有彼此隔开的无穷子列。每一步的剩余算子范数为下一特征值的绝对值，故 «Tx=\sum_j\lambda_j\langle x,u_j\rangle u_j»（内积第一变量线性）。剩余正交补恰是核，补上核的标准正交基即得到全空间的特征基。
`);

// Independent instructional notes. Source routes and ordinals are stable.
AtlasBooks.addChapters("ode", String.raw`
@@ 1¦第 1 章 · 一阶方程的概念、解法与方向场
原创¦D¦equation-order¦方程的阶¦formula¦究竟是导数的次数还是最高阶数决定方程的阶？¦微分方程的阶是在所给方程中实际出现的最高阶导数的阶。¦«y''+(y')^3=0» 是二阶。¦阶与导数幂次不同。¦«(y')^5+xy=0» 几阶？¦一阶。¦dynamics,analysis
原创¦D¦normal-first-order-form¦一阶显式方程¦formula¦给定位置后能立刻读出唯一的斜率吗？¦把斜率单独写成 «y'=F(x,y)» 得到显式一阶方程，向量场需给定定义域。¦«y'=y/x» 分别定义在 x>0 与 x<0。¦在分母为零处不得随意补画方向。¦«xy'=y» 能在 x=0 写成此形式吗？¦不能直接除以 x。¦dynamics,analysis
原创¦D¦integral-curve¦积分曲线¦formula¦怎样检验一条曲线处处顺着方向场行进？¦某个解 y 在其定义区间 I 上的图像叫积分曲线，其切线斜率等于方程右端。¦所有 «Ce^x» 都给出 «y'=y» 的积分曲线。¦隐式方程的整条等值曲线未必是一个函数图像。¦竖直切线可出现在可微显式解上吗？¦不能，导数需有限。¦dynamics,analysis
原创¦D¦maximal-solution-interval¦最大存在区间¦formula¦解的公式已经写出，为何还要指定区间？¦在给定向量场定义域内，不能再延拓为更大区间上解时，该连通区间称为最大存在区间。¦«y=1/(1-x)» 在 x=0 起步的最大区间为 «(-\infty,1)»。¦在发散点的两侧不能拼成含该点的单一解。¦«y'=0» 在全平面上常值解的最大区间？¦全实轴。¦dynamics,analysis
原创¦P¦interval-not-global¦有限时刻爆破¦formula¦光滑的右端能否在有限时间内把解推向无穷？¦显式方程的右端全平面光滑也不保证每条解存在于全实轴。¦«y'=y^2,y(0)=1» 得 «1/(1-x)»。¦局部存在唯一与全局存在不同。¦初值 «y(0)=0» 时会在 1 爆破吗？¦不会，常值零解全局存在。¦dynamics,analysis
原创¦T¦differential-integral-base¦微分形式的初值积分式¦formula¦只知道初值和沿途的斜率，怎样恢复函数值？¦若 f 连续，则 «y'=f(x,y),y(x_0)=y_0» 等价于 «y(x)=y_0+\int_{x_0}^x f(t,y(t))dt»。¦右端为 x 得 «y=y_0+(x^2-x_0^2)/2»。¦积分形式里未知函数一般仍在 integrand 内。¦如何从积分式恢复导数？¦微积分基本定理。¦dynamics,analysis
原创¦D¦autonomous-first-order¦一阶自治模型¦formula¦把起始时刻推迟，哪些方程的演化规律不会改变？¦右端只依赖状态 y 的方程 «y'=g(y)» 称自治一阶方程。¦Logistic 方程 «y'=ky(1-y/K)»。¦显含 x 的模型通常无法用同一条相线刻画。¦自治解沿 x 轴平移仍是解吗？¦是，替换 «x\mapsto x+c»。¦dynamics,analysis
原创¦P¦scalar-phase-line-interval¦相线上的符号与解的单调性¦formula¦不求出解的公式，怎样判断它会上升还是下降？¦若开区间内 «g(y)>0»，解处在其中的时段内严格增长；负号对应严格下降。¦«y'=1-y» 在 y<1 增长。¦右端只在一个点为正不足以推出全程增长。¦«y'=y(1-y)» 在 y>1 的运动方向？¦下降。¦dynamics,analysis
原创¦D¦slope-field-construction¦用短线段表示方向场¦formula¦怎样把每一点规定的斜率画成可追踪的图？¦对 «y'=f(x,y)» 在若干采样点画斜率为 f 的线段，可观察积分曲线的局部切向。¦«y'=-x/y» 方向场围绕圆。¦图像采样不是存在性证明；y=0 上此式未定义。¦«y'=x» 同一竖线上斜率如何？¦相同，只取决于 x。¦dynamics,analysis
原创¦D¦isocline¦等斜线¦formula¦哪些位置上的短线段彼此平行？¦方程 «f(x,y)=m» 描述方向场斜率等于固定 m 的点。¦«y'=x-y» 的 m 等斜线是 «y=x-m»。¦等斜线自身一般并非积分曲线。¦令 m=0 得哪条等斜线？¦«y=x»。¦dynamics,analysis
原创¦C¦nullcline-not-equilibrium¦零等斜线与平衡解的区别¦formula¦曲线上每一点规定的斜率都为零，它就是一条解吗？¦在零等斜线上的每个点切向水平，但要成为常值解，须同一水平线在解区间内处处满足 f=0。¦«y'=x-y» 的点 (1,1) 斜率为零，不代表 y≡1。¦将一处导数为零读成恒为零是错误的。¦«y'=y-2» 的零等斜线是常值解吗？¦是，«y\equiv2»。¦dynamics,analysis
原创¦M¦separate-x-only¦只依赖自变量时直接积分¦formula¦当斜率完全由时间决定时，初值起什么作用？¦若 «y'=p(x)»，连续 p 的任一原函数加常数即为解。¦«y'=\cos x» 给 «y=\sin x+C»。¦核对定积分上下限与指定初值。¦«y'=2x,y(1)=4» 的解？¦«x^2+3»。¦dynamics,analysis
原创¦T¦separation-without-zero-division¦分离变量的局部等价¦formula¦两边同除一个含未知量的因子，可能丢掉哪些解？¦在 g(y) 不为零的连通区间，«y'=p(x)g(y)» 等价于 «G(y)=P(x)+C»，«G'=1/g,P'=p»。¦对 «y'=xy» 得 «\log|y|=x^2/2+C»。¦平衡解从除法中丢失，须另查。¦此例漏掉哪一个解？¦«y\equiv0»。¦dynamics,analysis
原创¦M¦recover-sign-exponential¦从对数积分恢复正负解支¦formula¦从绝对值的对数回到原变量，怎样选对符号？¦由 «\log|y|=A(x)+C» 得两种符号的解 «y=Ke^{A(x)}»，其中 K 非零，是否也可取零需回代。¦«y'=-y» 允许正负初值。¦只写 «y=e^{A+C}» 会漏掉负解。¦«y'=-y,y(0)=-1»？¦«y=-e^{-x}»。¦dynamics,analysis
原创¦T¦homogeneous-substitution-rule¦齐次比值方程的代换推导¦formula¦右端只看纵横坐标之比时，怎样消去这种比值？¦对 x 非零、«y'=F(y/x)»，设 «y=xv»，则 «xv'=F(v)-v»。¦«y'=y/x+1» 化为 «v'=1/x»。¦分离时 «F(v)=v» 的常值 v 要另查。¦此例 «v» 通解？¦«v=\log|x|+C»。¦dynamics,analysis
原创¦C¦homogeneous-straight-rays¦齐次型方程中的直线解¦formula¦经过原点的哪些直线能顺着齐次方向场延伸？¦若 «F(k)=k»，则在 x 非零连通区间中 «y=kx» 解 «y'=F(y/x)»。¦«F(v)=v^2» 有 k=0、1。¦这些直线跨越 x=0 时仍须检查原定义域。¦«F(v)=v+2» 有直线解吗？¦没有。¦dynamics,analysis
原创¦T¦linear-integrating-factor-initial¦一阶线性方程的定积分解式¦formula¦怎样把初始影响和沿途外力放在同一条公式里？¦连续 p,q 下，令 «\mu(x)=\exp\int_{x_0}^x p(t)dt»。初值 «y_0» 的解为 «\mu(x)^{-1}(y_0+\int_{x_0}^x\mu(t)q(t)dt)»。¦«y'+y=0» 给 «y_0e^{x_0-x}»。¦积分因子是严格正的，不能选为零。¦«y'+y=1,y(0)=0» 的解？¦«1-e^{-x}»。¦dynamics,analysis
原创¦C¦linear-homogeneous-difference¦线性非齐次解差满足齐次方程¦formula¦同一外力下两条轨迹的差还受外力影响吗？¦两个 «y'+py=q» 的解相减得 «w'+pw=0»。¦«1+C e^{-x}» 中的差是指数衰减。¦非齐次方程两解之和通常不是同一方程的解。¦两解平均仍是解吗？¦是，因为系数之和为 1。¦dynamics,analysis
原创¦P¦integrating-factor-sign¦积分因子整体倍数不影响解¦formula¦把积分因子乘七，最后的解会跟着乘七吗？¦积分因子须满足 «\mu'=p\mu» 且非零。将 μ 乘非零常数后，乘积求导方程整体同乘该常数。¦«\mu=2e^x» 同样可用于 «y'+y=q»。¦取常零函数会丢掉原方程信息。¦«p=0» 时可取 μ=3 吗？¦可以。¦dynamics,analysis
原创¦M¦bernoulli-power-substitution¦Bernoulli 方程的幂变换¦formula¦怎样选择未知函数的幂把非线性项变成常数项？¦在实幂有意义且 y 非零的解支上，«y'+p y=q y^r»（r≠0,1）可用 «z=y^{1-r}» 化为 «z'+(1-r)pz=(1-r)q»。¦r=2 时用 «z=1/y»。¦变换公式使用了除以 «y^r»。¦变回 y 后应如何处理零解？¦直接代入原方程检查。¦dynamics,analysis
原创¦C¦riccati-known-particular¦Riccati 方程借已知解线性化¦formula¦已知一个特解，怎样消掉方程中的二次项？¦若 «y'=ay^2+by+c» 已知一解 u，则对 «y\ne u» 作 «y=u+1/z» 得 «z'+(2au+b)z=-a»。¦«y'=y^2» 已知 u=0，得到 «z'=-1»。¦u 本身要保留。¦z 的零点对回代有何影响？¦«1/z» 在该点不可定义。¦dynamics,analysis
原创¦D¦exact-one-form-potential¦一阶方程的势函数¦formula¦能否把微分方程的解看成同一个函数的等高线？¦若 «Mdx+Ndy=dF»，则 F 为势函数，解沿 «F=C» 的可微图像支。¦«2x\,dx+2y\,dy=d(x^2+y^2)»。¦整圆不是一支 y(x)。¦在 «F_y\ne0» 点可以用哪一定理？¦隐函数定理。¦dynamics,analysis
原创¦T¦closed-one-form-rectangle¦矩形域内闭形式推出恰当¦formula¦两个混合偏导相等，在哪类区域能保证有势函数？¦在开矩形内 M,N 连续一阶可微且 «M_y=N_x»，则存在 F 使 «F_x=M,F_y=N»。¦分别沿水平、竖直方向积分构造势。¦挖去原点的平面上闭形式未必全局恰当。¦«M=y,N=x» 的一个势？¦«xy»。¦dynamics,analysis
原创¦M¦recover-potential-scalar¦由偏导恢复势函数¦formula¦沿一个坐标积分后遗漏的函数怎样找回？¦先在固定 y 时积分 M，所得未知加项是 y 的函数，再让对 y 求导等于 N 确定它。¦«M=2xy,N=x^2+\cos y» 得 «F=x^2y+\sin y»。¦不能把那一项先定为常数。¦为什么未知加项可依赖 y？¦它对 x 求偏导为零。¦dynamics,analysis
原创¦T¦exact-x-only-integrating-factor¦仅依赖 x 的积分因子判据¦formula¦怎样看出只依赖横坐标的因子就足够？¦在 N 非零区域若 «(M_y-N_x)/N=h(x)»，则 «\mu(x)=e^{\int h(x)dx}» 可使形式闭合。¦«M=2y,N=1» 得 «\mu=e^{2x}»。¦用流形或非单连通区域时闭合不自动全局恰当。¦如何核查符号？¦展开 «(\mu M)_y=(\mu N)_x»。¦dynamics,analysis
原创¦T¦exact-y-only-integrating-factor¦仅依赖 y 的积分因子判据¦formula¦改用纵坐标找积分因子时分子符号为何改变？¦在 M 非零区域若 «(N_x-M_y)/M=k(y)»，可取 «\mu(y)=e^{\int k(y)dy}»。¦«M=1,N=x» 得 «\mu=e^y»。¦与仅依赖 x 的公式分子符号相反。¦取 «M=1,N=3x» 时因子？¦«e^{3y}»。¦dynamics,analysis
原创¦D¦implicit-differential-form¦一般隐式一阶方程¦formula¦同一点可以容许几个不同斜率？¦一阶约束可写 «F(x,y,p)=0»，其中 «p=y'»；解指在整区间满足代入关系的可微图像。¦«p^2=x» 在 x>0 有两个斜率分支。¦不能只验证 y 坐标和 x，仍需核对导数。¦«p^2=x» 的实解能覆盖 x<0 吗？¦不能。¦dynamics,analysis
原创¦T¦implicit-slope-branch¦导数变量的局部隐式解支¦formula¦什么条件能让隐式斜率在一点附近成为单值函数？¦若 F 一阶连续可微且 «F_p(x_0,y_0,p_0)\ne0»，则附近可选唯一 «p=g(x,y)» 分支经过指定点。¦对 «p^2=x» 的正斜率分支，取 x>0。¦不保证其他远处斜率分支不存在。¦在 x=p=0 可直接应用吗？¦不能，«F_p=0»。¦dynamics,analysis
原创¦D¦clairaut-equation¦Clairaut 方程¦formula¦一族斜率各异的直线会共同满足什么方程？¦形如 «y=xy'+f(y')» 的方程称 Clairaut 方程。¦«y=xy'+(y')^2» 有线族 «y=cx+c^2»。¦所有线性解都包含由 c 自由选出的不同截距。¦当 f(p)=0 时线族是什么？¦«y=cx»。¦dynamics,analysis
原创¦T¦clairaut-envelope-criterion¦Clairaut 线族与包络解¦formula¦为何逐条直线外还能找到一条与它们相切的解？¦若 f 二阶可微且 «f''(p)\ne0»，除直线解外，参数曲线 «x=-f'(p),y=f(p)-pf'(p)» 在可反解区间上给出包络解。¦«f(p)=p^2» 时得到 «y=-x^2/4»。¦包络必须代回验证，不能只解参数方程。¦为何其导数是 p？¦参数导数的比为 «(-pf''(p))/(-f''(p))»。¦dynamics,analysis
原创¦M¦lagrange-first-order-equation¦Lagrange 隐式一阶方程¦formula¦把斜率当成自变量，怎样得到线性方程？¦若 «y=x\phi(p)+\psi(p),p=y'»，在 «p-\phi(p)\ne0» 且局部可用 p 参数时，«(p-\phi(p))dx/dp=x\phi'(p)+\psi'(p)»。¦它变成以 p 为自变量的一阶线性方程。¦恒定 p 的分支应回到原式求解。¦当 «\phi(p)=p» 可以除吗？¦不能，此时是 Clairaut 特例。¦dynamics,analysis
原创¦C¦solution-uniqueness-no-crossing¦唯一性阻止积分曲线相交¦formula¦两条不同解若在一点相遇，会与哪个初值条件冲突？¦若每个经过的初值有局部唯一解，则两条解在共同连通区间中有交点便全段重合。¦线性方程的解遇到同一初值后唯一。¦连续但状态方向不 Lipschitz 的场可能有不同解从同一点出发。¦«y'=\sqrt{|y|}» 从零起是否唯一？¦不唯一，可先停留再沿正支增长。¦dynamics,analysis
原创¦T¦linear-order-comparison¦标量线性方程解的保序¦formula¦初值较大的线性方程解后来能被另一条解超过吗？¦同一线性方程的两条解差为 «(y_1(x_0)-y_2(x_0))e^{-\int_{x_0}^xp}»，因此顺序保持。¦«y'+2y=\sin x» 里较大初值始终对应较大的解。¦此显式差公式只适用于同一线性方程。¦初值差为 1，p 恒为 2，经过 t 的差？¦«e^{-2t}»。¦dynamics,analysis
原创¦M¦euler-direction-step¦用方向场做 Euler 一步¦formula¦沿当前切线前进一步，怎样估计新位置？¦若步长 h，取 «y_{k+1}=y_k+h f(x_k,y_k)» 作为切线一步的近似。¦«y'=y,y(0)=1» 以 h=0.1 得首步 1.1。¦一般不是精确积分。¦真实首步比 1.1 大还是小？¦大，因为 «e^{0.1}>1.1»。¦dynamics,analysis
原创¦P¦euler-local-remainder¦Euler 一步的局部误差¦formula¦减半步长后，单步切线近似的误差大约缩小多少？¦若真实解二阶可微且二阶导数有界，从真值出发的一步误差绝对值至多 «\sup|y''|\,h^2/2»。¦对二次函数该误差由平方项给出。¦全局多步误差的阶可能低一阶。¦真解 «y=x^2» 在 x=0 起步，局部误差？¦«h^2»。¦dynamics,analysis
原创¦M¦unit-check-in-ode¦用量纲核对速率模型¦formula¦速率方程左右两侧应当具有怎样的单位？¦等式各项须有同一量纲；若 t 有时间单位，«y'=ky» 中 k 的单位为时间的倒数。¦分钟改成秒，需要重标速率常数。¦不能把带量纲的时间直接作为指数。¦若增长率每分钟 0.6，按秒是多少？¦每秒 0.01。¦dynamics,analysis
原创¦M¦first-order-rescaling¦使用无量纲变量¦formula¦同一规律用了不同单位，怎样比较它们？¦有典型时间尺度 τ 与量尺度 K 时，代 «s=t/\tau,u=y/K»，导数换为 «dy/dt=(K/\tau)du/ds»。¦Logistic 用 «\tau=1/k» 后给 «u'=u(1-u)»。¦换自变量后必须改导数系数。¦若 «t=2s,y=3u»，dy/dt 等于？¦«(3/2)du/ds»。¦dynamics,analysis
原创¦T¦uniqueness-flow-composition-scalar¦自治解的局部半群性¦formula¦一口气走完与分两段走，何时能得到相同结果？¦在唯一性成立且解存在的共同时间范围内，先演化 s 再演化 t 与直接演化 s+t 的结果相同。¦«y'=y» 的演化是乘 «e^t»。¦非自治演化需同时记录开始时刻。¦数值 Euler 单步的映射是否必满足精确半群性？¦不必，«(1+h)^2\ne1+2h»。¦dynamics,analysis
`);

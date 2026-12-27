AtlasBooks.addChapters("probability",String.raw`
@@ 1¦第 1 章 · 离散概率分布
9 §1.1¦D¦sample-space¦样本空间¦dice-events¦两颗骰子点数和相同，是否代表试验结果相同？¦随机试验所有基本结果组成的集合称样本空间 «\Omega»。事件是样本空间的子集。¦区分两颗骰子时，«\Omega=\{1,\ldots,6\}^2»，例如 «(2,4),(4,2)» 各是结果，点数和为六的事件由五个结果组成。¦只记录点数和也能定义空间，但这些和值的概率不相同。¦两颗骰子的点数和为二，事件里有几个结果？¦仅 «(1,1)» 一个。
26 §1.2¦D¦discrete-pmf¦概率质量函数¦binomial¦一个离散量取不同值的可能性，怎样完整列出？¦离散随机变量 «X» 的概率质量函数是 «p(x)=\mathbb P(X=x)»。各点的质量非负且 «\sum_xp(x)=1»。¦掷两次公平硬币，正面次数 «X» 的 «p(0),p(1),p(2)» 依次为 «1/4,1/2,1/4»。¦柱高是某一个取值的概率。重合取值要先合并概率。¦若 «p(0)=0.4,\ p(1)=0.3» 且只可能取 «0,1,2»，求 «p(2)»。¦«1-0.4-0.3=0.3»。
26 §1.2¦D¦random-variable¦随机变量¦dice-events¦为什么可以用一个数概括一次具有多个细节的试验？¦随机变量是把基本结果映到实数的函数 «X:\Omega\to\mathbb R»。给定 «\omega» 后，«X(\omega)» 已确定。¦对两个骰子，可定义 «X(i,j)=i+j»。同一个和值可能由多个结果映入。¦随机变量是函数。它的分布才说明各取值的概率。¦两次投币定义 «X» 为正面数。结果反面、正面映到什么？¦«1»。
26 §1.2¦D¦discrete-probability¦有限空间中的概率¦dice-events¦哪些数能放在基本结果上当作概率？¦给有限样本空间每个点赋一个非负权重，总和为一。任一事件的概率是其所含点的权重和。¦公平骰子的每个点权重 «1/6»，事件 «\{2,4,6\}» 的概率为 «3/6=1/2»。¦只有基本结果等可能时才能用大小比来算概率。¦有三个结果，权重 «1/5,1/5,3/5»，后两个结果组成的事件概率是多少？¦«4/5»。
原创¦T¦discrete-event-atom-sum¦可数样本空间中事件的概率求和¦dice-events¦各原子结果并不等可能时，怎样求一组结果的概率？¦若样本空间有限或可数，不同结果 «\omega» 的概率为 «p_\omega\ge0» 且总和为 «1»，则任一事件 «A» 满足 «P(A)=\sum_{\omega\in A}p_\omega»。¦一枚偏骰掷出六的概率为 «1/2»，其余每面各 «1/10»，偶数的概率是 «1/10+1/10+1/2=7/10»。¦只数有利结果个数会得到 «3/6»，这暗中要求六面等可能。¦在同一偏骰上掷得小于三的数，概率是多少？¦«1/10+1/10=1/5»。¦probability,discrete
@@ 2¦第 2 章 · 连续型概率密度
63 §2.2¦D¦density¦概率密度函数¦density¦曲线在某点的高度能大于一吗？¦连续型随机变量的密度 «f» 非负且 «\int_\mathbb R f(x)\,dx=1»。区间 «(a,b)» 的概率是 «\int_a^b f(x)\,dx»。¦在 «[0,1/2]» 上均匀分布，密度为 «2»。区间 «[0,1/4]» 下的面积 «2(1/4)=1/2»。¦密度高度不等于点概率。连续密度对应的单点概率为零。¦若 «X» 在 «[0,2]» 上均匀，求 «P(1<X<2)»。¦«1/2»。
63 §2.2¦D¦cdf¦累积分布函数¦cdf¦把门槛向右推，留在左边的概率怎样变化？¦任意实随机变量的累积分布函数为 «F(x)=\mathbb P(X\le x)»。它不减、右连续，并在两端趋于 «0» 与 «1»。¦公平骰子的点数 «X» 满足 «F(2)=2/6»，在 «(2,3)» 内保持不变。¦严格小于与小于等于对离散分布可能不同。CDF 的跳跃大小就是该点的概率质量。¦对公平骰子，«F(4.5)» 等于多少？¦«4/6=2/3»。¦probability,analysis
原创¦T¦density-interval-probability¦密度积分与区间概率¦cdf¦分布在一个点的密度值能直接看作取该点的概率吗？¦若随机变量有概率密度 «f» 及分布函数 «F»，对 «a<b» 有 «P(a<X\le b)=F(b)-F(a)=\int_a^b f(t)\,dt»。任何单点概率均为零，因此端点开闭不改变区间概率。¦«X» 在 «[0,2]» 上均匀时密度为 «1/2»，落在 «[0.5,1.5]» 的概率为 «1/2»。¦有原子时端点会有影响。例如 «X» 恒为零，则 «P(0\le X\le1)=1»，«P(0<X\le1)=0»。¦«X» 在 «[0,2]» 上均匀，«P(X=1)» 与 «f(1)» 分别是多少？¦概率为 «0»，密度为 «1/2»。¦probability,analysis
@@ 4¦第 4 章 · 条件概率
141 §4.1¦D¦conditional-probability¦条件概率¦dice-events¦知道了试验结果在某一部分内，分母应如何重算？¦若 «\mathbb P(B)>0»，已知 «B» 时 «A» 的条件概率定义为 «\mathbb P(A\mid B)=\mathbb P(A\cap B)/\mathbb P(B)»。¦一颗公平骰子已知点数为偶数，剩下 «2,4,6» 三种等可能结果。此时点数大于三的概率为 «2/3»。¦条件是分母。仅交换 «A,B» 通常得到不同的值。¦已知骰子点数不小于四，点数为偶数的概率是多少？¦可能结果 «4,5,6» 中有 «4,6»，为 «2/3»。¦probability,discrete
141 §4.1¦D¦event-independence¦事件独立性¦formula¦知道一个事件发生后，另一个事件的概率会变化吗？¦若 «\mathbb P(A\cap B)=\mathbb P(A)\mathbb P(B)»，称事件 «A,B» 独立。若 «\mathbb P(B)>0»，等价于 «\mathbb P(A\mid B)=\mathbb P(A)»。¦分别抛两枚独立公平硬币。两枚都正面的概率 «1/4» 恰为各自正面概率的乘积。¦互斥和独立不同。两个正概率的互斥事件的交概率为零，不可能独立。¦一次掷骰，偶数与奇数事件独立吗？¦不独立。交概率为零，而边缘概率乘积 «1/4»。
141 §4.1¦T¦total-probability¦全概率公式¦formula¦同一个结果可能从不同渠道产生，怎样汇总概率？¦若 «B_1,\dots,B_k» 为一组正概率划分，则 «P(A)=\sum_iP(B_i)P(A\mid B_i)»。每项对应互斥的路径 «A\cap B_i»。¦两条线产量占比分别 «0.6,0.4»，次品率分别 «0.02,0.05»。总次品率为 «0.6(0.02)+0.4(0.05)=0.032»。¦各条件类要覆盖整个空间且互斥。不能对条件概率做不加权的平均。¦两条线产量各一半，次品率为 «0.02,0.04»。总次品率是多少？¦«0.03»。
141 §4.1¦T¦bayes¦贝叶斯公式¦formula¦观察到结果后，怎样更新对产生渠道的判断？¦在正概率划分 «(B_i)» 下，对 «P(A)>0»，有 «P(B_j\mid A)=\frac{P(A\mid B_j)P(B_j)}{\sum_iP(A\mid B_i)P(B_i)}»。¦两厂各供货一半，次品率 «1\%,3\%»。发现次品时来自第二厂的概率为 «\frac{0.5(0.03)}{0.5(0.01)+0.5(0.03)}=3/4»。¦若忽略先验权重，可能把低基率条件下的后验概率估得过高。¦两盒等可能，红球比例 «1/4,1/2»。见到红球，来自第二盒的概率是多少？¦«(1/2)/(1/4+1/2)=2/3»。
@@ 5¦第 5 章 · 常用分布
191 §5.1¦D¦binomial-distribution¦二项分布¦binomial¦试验轮数固定，成功次数的概率为什么有组合系数？¦进行 «n» 次独立且成功概率都为 «p» 的伯努利试验，成功数 «X\sim\mathrm{Bin}(n,p)»，«P(X=k)=\binom nk p^k(1-p)^{n-k}»。¦三次公平投币正好两次正面，有 «\binom32=3» 种成功位置，每种概率 «1/8»，合计 «3/8»。¦从有限袋中不放回抽取时，各次成功不独立，不能直接用二项分布。¦«X\sim\mathrm{Bin}(4,1/2)»，求 «P(X=0)»。¦«(1/2)^4=1/16»。¦probability,discrete
213 §5.2¦D¦normal-distribution¦正态分布¦normal-curve¦均值和标准差如何控制钟形曲线？¦«N(\mu,\sigma^2)» 的密度为 «f(x)=\frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)»，其中 «\sigma>0»。¦标准正态的均值为 «0»、方差为 «1»。取 «Z=(X-\mu)/\sigma» 可把任意正态量标准化。¦括号里的第二个参数是方差。标准化时除以标准差 «\sigma»。¦«X\sim N(10,4)»，求 «X=14» 对应的标准化读数。¦«(14-10)/2=2»。¦probability,statistics
原创¦T¦normal-standardization¦正态变量的标准化定理¦normal-curve¦不同均值和波动幅度的正态量，怎样共用一张概率表？¦若 «X\sim N(\mu,\sigma^2)» 且 «\sigma>0»，则 «Z=(X-\mu)/\sigma\sim N(0,1)»，因而 «P(X\le x)=\Phi((x-\mu)/\sigma)»。¦«X\sim N(10,4)» 时，«P(X\le12)=\Phi(1)»，这里标准差是二。¦任意分布都可减均值除以正标准差，但一般不会变成正态。例如伯努利变量变换后仍只取两个值。¦«X\sim N(20,9)»，取值 «14» 对应哪个标准分数？¦«(14-20)/3=-2»。¦probability,statistics
@@ 6¦第 6 章 · 数学期望与方差
233 §6.1¦D¦expectation¦离散随机变量的期望¦binomial¦每种结果等/不等可能时，平均值应怎样加权？¦离散型 «X» 在 «\sum_x|x|p(x)<\infty» 时有期望 «\mathbb E X=\sum_x xp(x)»。¦公平骰子的期望是 «(1+2+3+4+5+6)/6=3.5»。这不是某次一定会掷到的点数。¦不要只平均不同取值，每一项都要乘对应概率。¦若 «X=0» 与 «X=10» 的概率分别为 «0.9,0.1»，求期望。¦«1»。
265 §6.2¦D¦variance¦方差¦binomial¦两种分布平均值相同，怎样比较谁更分散？¦若 «\mathbb E X^2<\infty»，方差为 «\operatorname{Var}(X)=\mathbb E[(X-\mathbb E X)^2]=\mathbb E X^2-(\mathbb E X)^2»。¦以相同概率取 «-2,2» 时均值为零、方差为四；恒等于零的变量均值也为零、方差却为零。¦方差具有原量单位的平方，开平方才得到标准差。¦若 «Y=3X+5»，方差怎样改变？¦«\operatorname{Var}(Y)=9\operatorname{Var}(X)»。
原创¦T¦variance-of-sum-covariance¦和的方差与协方差¦formula¦两个测量误差相加，方差什么时候可以直接相加？¦对具有有限二阶矩的 «X,Y»，«\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)»。两者不相关时协方差项为零，独立是充分条件。¦若 «Y=-X»，两个方差相等，但 «X+Y=0» 的方差为零。¦取 «Y=X» 且 «\operatorname{Var}(X)=1»，直接把方差相加会得二，实际 «\operatorname{Var}(2X)=4»。¦独立两变量方差为 «4,9»，差的方差是多少？¦«13»。改变第二项的符号不改变它的方差，交叉项仍为零。¦probability,algebra
@@ 8¦第 8 章 · 大数定律
313 §8.1¦T¦weak-law¦弱大数定律¦law-large¦增大样本量后，偏差超过同一阈值的概率怎样变？¦对独立同分布且具有有限方差的 «X_i»，均值为 «\mu»，样本均值 «\bar X_n» 依概率趋于 «\mu»，即任意 «\varepsilon>0» 有 «P(|\bar X_n-\mu|>\varepsilon)\to0»。¦伯努利试验有 «\operatorname{Var}(\bar X_n)=p(1-p)/n»，切比雪夫界随 «n» 增加而减小。¦一条模拟轨迹只能展示样例。定理针对所有样本路径组成的概率分布。¦把 «n» 增为四倍，样本均值的标准差变为原来的多少？¦一半。¦probability,analysis
@@ 9¦第 9 章 · 中心极限定理
333 §9.1¦T¦central-limit¦中心极限定理¦clt¦原始变量只取零和一，为什么标准化后的总和接近钟形？¦若 «X_i» 独立同分布，均值 «\mu»，方差 «0<\sigma^2<\infty»，则 «\frac{\sum_{i=1}^nX_i-n\mu}{\sigma\sqrt n}» 依分布趋于 «N(0,1)»。¦公平投币时，将正面总数减 «n/2» 再除以 «\sqrt n/2»。增加 «n» 时标准化的柱形接近正态密度轮廓。¦大数定律讲均值靠拢的目标；这里讲标准化波动的分布。¦公平投币 «100» 次，正面次数标准化分母是多少？¦«\sqrt{100}/2=5»。¦probability,analysis,statistics
@@ 11¦第 11 章 · 马尔可夫链
413 §11.1¦D¦markov-chain¦离散时间马尔可夫链¦markov¦已知系统的当前状态，过往路径还会改变下一步分布吗？¦一个离散时间过程满足 «P(X_{n+1}=j\mid X_0,\ldots,X_n)=P(X_{n+1}=j\mid X_n)» 时称为马尔可夫链。等式只在条件有意义的历史上要求。¦若晴雨的明日概率只取决于今日，转移可写 «p_{ij}=P(X_{n+1}=j\mid X_n=i)»（时间齐次时与 «n» 无关）。¦无记忆并非各时刻独立。当前状态可以强烈影响下一状态。¦一个状态有两种次态，第一种概率 «0.7»，第二种是多少？¦«0.3»。¦probability,discrete
原创¦T¦chapman-kolmogorov¦马尔可夫链的多步转移公式¦markov¦从今天的状态预测后天，怎样把所有明天的可能加起来？¦对时间齐次有限状态马尔可夫链，若一步转移矩阵 «P» 以行为起点，则 «P^{(m+n)}_{ij}=\sum_k P^{(m)}_{ik}P^{(n)}_{kj}»，从而 «n» 步转移矩阵为 «P^n»。¦若转移矩阵的两行为 «(0.8,0.2)» 和 «(0.3,0.7)»，从第一态出发两步回到第一态的概率为 «0.8^2+0.2\times0.3=0.70»。¦只把第一态的自返概率平方会漏掉先到第二态再回来的路径。非齐次链还不能重复使用同一矩阵。¦若一步必切换到另一个状态，两步转移矩阵是什么？¦是单位矩阵，两次切换必回到出发状态。¦probability,algebra
`);

// Independent instructional notes. Source routes and ordinals are stable.
AtlasBooks.addChapters("probability", String.raw`
@@ 1¦离散概率
原创¦D¦sigma-events¦事件族与可列运算¦formula¦由一串可观测事件组成的无限次发生仍是事件吗？¦样本空间 Ω 上的 σ 代数含 Ω，且对补集和可列并封闭。其成员是事件。¦«\{\varnothing,\Omega\}» 只区分必然与不可能。¦任意子集族未必对取补封闭。¦集合族对可列交也封闭吗？¦是，对补与可列并使用德摩根律。¦probability,analysis
原创¦D¦probability-measure¦概率测度¦formula¦给事件分配数值要满足哪几条相容规则？¦概率测度在事件族上非负，«P(\Omega)=1»，且对两两不交的可列事件满足 «P(\bigcup_i A_i)=\sum_i P(A_i)»。¦对可数离散分布取原子权重和。¦相互重叠的事件不能直接加权。¦空集概率是多少？¦«0»，把 Ω 分成 Ω 与空集即可。¦probability,analysis
原创¦T¦event-monotonicity¦事件包含与概率单调性¦formula¦为什么条件越严格，发生概率越不会增加？¦«A\subset B» 时 «P(B)=P(A)+P(B\setminus A)\ge P(A)»。¦至少两次成功的事件包含至少三次成功。¦概率相同并不推出事件相等。¦若 «P(B\setminus A)=0»，能否推 «A=B»？¦不能，概率零事件可以非空。¦probability,analysis
原创¦T¦probability-continuity-below¦概率测度的下连续性¦formula¦一串逐渐扩大的事件何时能把极限移到概率外？¦若 «A_n\uparrow A=\bigcup_n A_n»，则 «P(A_n)\uparrow P(A)»。¦几何变量 «G» 满足 «P(G\le n)\to1»。¦没有嵌套不能套用，例如奇偶交替事件。¦把递增并拆成哪些不交层？¦«A_1,A_2\setminus A_1,A_3\setminus A_2,\ldots»。¦probability,analysis
原创¦C¦probability-continuity-above¦概率测度的上连续性¦formula¦逐步收紧限制时概率会收敛到哪个事件的概率？¦若 «A_n\downarrow A=\bigcap_n A_n»，则 «P(A_n)\downarrow P(A)»。¦«X» 连续时 «P(|X|\le1/n)\to0» 若原点无原子。¦对一般无限测度须从一个有限测度成员开始。¦如何用下连续性证明？¦改看递增的补事件。¦probability,analysis
原创¦T¦probability-union-bound¦并集上界¦formula¦不知道交集也能估计至少发生一件事的概率吗？¦对任意可列事件 «P(\bigcup_j A_j)\le\sum_j P(A_j)»。¦若两个失败模式的概率各不超过 0.01，总失败率不超过 0.02。¦上界可能远大于真实概率；相同事件重复计入。¦同一事件重复十次，上界有多松？¦真实值为 «p»，并集上界为 «10p»。¦probability,analysis
原创¦P¦two-event-inclusion-exclusion¦二事件容斥¦formula¦直接把两个事件概率相加会把哪一部分算两次？¦«P(A\cup B)=P(A)+P(B)-P(A\cap B)»。¦交集概率 0.2、边缘 0.5 与 0.6，则并集 0.9。¦只有互斥时可直接相加。¦各为 0.4，交集 0.1，并集多少？¦«0.7»。¦probability,analysis
原创¦C¦intersection-lower-bound¦交集的 Fréchet 下界¦formula¦两个事件各自概率很高，它们至少要重叠多少？¦«\max(0,P(A)+P(B)-1)\le P(A\cap B)\le\min(P(A),P(B))»。¦两事件概率均为 0.8，交集至少 0.6。¦边缘概率不能唯一决定交集。¦两个概率 0.9、0.4 的事件可互斥吗？¦不能，交集至少 0.3。¦probability,analysis
@@ 2¦连续型概率密度
原创¦P¦cdf-left-limit¦分布函数的左极限¦formula¦严格小于某点的概率应当从哪一侧逼近？¦«F(x-)=P(X<x)»，因而 «P(X=x)=F(x)-F(x-)»。¦对恒等于 0 的变量，CDF 在 0 处的跳高为 1。¦CDF 的右连续不能换成左连续。¦如何用 F 表示 «P(a\le X\le b)»？¦«F(b)-F(a-)»。¦probability,analysis
原创¦T¦cdf-characterization¦累积分布函数的刻画¦formula¦任给一条递增曲线，它一定是某个随机变量的分布函数吗？¦实线上不减、右连续且两端极限为 0、1 的函数唯一对应一个 Borel 概率分布。¦标准正态的 CDF 连续，伯努利 CDF 分段常数。¦去掉右连续存在阶跃点取错值的问题。¦若函数在两端分别趋于 1、0，能是 CDF 吗？¦不能，方向相反。¦probability,analysis
原创¦D¦atom-in-probability¦分布的点原子¦formula¦怎样在累积分布图上找到单点的概率质量？¦若 «P(X=a)>0»，称 a 为分布的点原子。¦Poisson 分布在每个非负整数有原子。¦CDF 连续只推出没有点原子，不能直接得到密度。¦有正密度的单个点是否为原子？¦不是，单点概率为零。¦probability,analysis
原创¦D¦mixed-law¦离散与连续混合分布¦formula¦一次测量能否既有固定概率的零值又有连续读数？¦有限混合由若干分布按非负权重加权得到，权重和为 1。原子与连续部分可并存。¦一半概率为零，其余均匀在 (0,1)。¦密度只能表示绝对连续部分，不能丢掉原子。¦此例在零点的跳高？¦«1/2»。¦probability,analysis
原创¦T¦cdf-density-derivative¦概率密度与分布函数导数¦formula¦什么条件保证对分布函数求导可以找回全部概率？¦若 «F(x)=\int_{-\infty}^x f(t)dt» 且 f 在 x 连续，则 «F'(x)=f(x)»，一般也几乎处处成立。¦均匀分布 CDF 在内部斜率恒定。¦仅几乎处处可微不足以由导数恢复整个 CDF。¦均匀分布端点两侧斜率不同，端点取值影响概率吗？¦不影响，改动单点不改变积分。¦probability,analysis
原创¦D¦quantile-generalized-inverse¦广义分位数¦formula¦分布函数有台阶或平段时，分位数怎样反求？¦对 «0<u<1»，定义 «Q(u)=\inf\{x:F(x)\ge u\}»。¦伯努利变量的分位数只为 0 或 1。¦有平坦段或跳跃时不能直接求普通反函数。¦若 «P(X=0)=0.8»，其余值为 1，Q(0.75) 是什么？¦0。¦probability,analysis
原创¦M¦inverse-transform-sampling¦逆变换抽样¦formula¦怎样把均匀随机数转换成指定分布的一次抽样？¦令 «U\sim U(0,1)»，以广义逆 «Q» 计算 «Q(U)»，则它具有目标 CDF F。¦指数分布样本可取 «-\log(1-U)/\lambda»。¦目标 CDF 有跳时仍用广义逆。¦为什么 «P(Q(U)\le x)=F(x)»？¦换成 «P(U\le F(x))» 即可。¦probability,analysis
原创¦T¦affine-cdf-transform¦CDF 的仿射变换¦formula¦放缩系数为负时为什么要小心不等号和端点？¦若 «a>0»，«F_{aX+b}(y)=F_X((y-b)/a)»；若 «a<0»，则是 «1-F_X(((y-b)/a)-)»。¦取 «a=-1» 时事件方向翻转。¦有原子时负系数公式须用左极限。¦若 X 恒为 0，«P(-X\le0)» 多少？¦1，而直接写 «1-F_X(0)» 会错。¦probability,analysis
原创¦T¦one-dimensional-change-of-density¦一维密度换元¦formula¦随机变量换了刻度，密度的高度如何补偿？¦若 «Y=g(X)»、g 是支撑区间上光滑单调可逆且逆函数可微，则 «f_Y(y)=f_X(g^{-1}(y))|(g^{-1})'(y)|»。¦«Y=2X» 的密度变为 «f_X(y/2)/2»。¦非一一映射时要分别累计多个逆支。¦用同法求 «-2X» 的密度。¦«f_X(-y/2)/2»。¦probability,analysis
@@ 3¦联合分布与随机向量
原创¦D¦joint-cdf¦二维联合分布函数¦formula¦两个读数同时不超过阈值的概率如何表示？¦«F(x,y)=P(X\le x,Y\le y)»。¦独立均匀变量在单位方形内有 «F(x,y)=xy»。¦只知两个边缘 CDF 不够。¦计算 «F_X(x)» 要让 y 趋向哪里？¦«+\infty»。¦probability,analysis
原创¦T¦cdf-rectangle-increment¦联合 CDF 的矩形增量¦formula¦怎样用四个角的累积概率算出矩形内的质量？¦«P(a<X\le b,c<Y\le d)=F(b,d)-F(a,d)-F(b,c)+F(a,c)»。¦独立均匀情形为面积 «(b-a)(d-c)»。¦闭开约定与四个角的 CDF 要一致。¦为何加回 «F(a,c)»？¦在扣去两个矩形时重复扣了交集。¦probability,analysis
原创¦D¦joint-density¦联合密度¦formula¦平面上很小一块区域的概率怎样和密度联系？¦若随机向量对每个 Borel 区域 A 的概率为 «\int_A f(x,y)\,dx\,dy»，称非负积分为 1 的 f 为联合密度。¦单位正方形上的均匀密度为 1。¦若 «Y=X»，分布在对角线上，不具二维密度。¦对角线在二维 Lebesgue 测度下的面积？¦0。¦probability,analysis
原创¦T¦marginal-density-integrate¦边缘密度的积分公式¦formula¦只关心一个坐标，另一个坐标的影响如何消去？¦若有联合密度 f，则 «f_X(x)=\int_{\mathbb R} f(x,y)dy» 几乎处处。¦单位三角形 «0<y<x<1» 上密度 2，X 的边缘为 2x。¦积分范围由联合支持域决定。¦此例 Y 的边缘是什么？¦«2(1-y)»，«0<y<1»。¦probability,analysis
原创¦T¦joint-density-independence¦独立性的因子分解判据¦formula¦如何从联合密度的形状确认两个量相互独立？¦有联合密度时，X、Y 独立当且仅当 «f(x,y)=f_X(x)f_Y(y)» 几乎处处。¦两个独立的指数变量在第一象限有乘积密度。¦在三角支持域内把常密度拆成两个常数并不能给出独立性。¦三角域为何不可独立？¦边缘支持的直积还包括 «y>x» 的正面积区域。¦probability,analysis
原创¦T¦cdf-independence¦联合 CDF 与独立性¦formula¦只有联合分布函数时怎样检查独立性？¦随机变量独立当且仅当所有实 x,y 满足 «F(x,y)=F_X(x)F_Y(y)»。¦这也适用于离散和奇异分布。¦只检查一个点不能判独立。¦边缘相同且 «Y=X» 的非退化变量独立吗？¦不独立，存在概率严格介于 0、1 的阈值检验失败。¦probability,analysis
原创¦M¦joint-transform-jacobian¦多元随机变量换元¦formula¦把二维点换到另一套坐标，面积伸缩怎样改变概率？¦对光滑微分同胚 «Y=g(X)»，密度乘逆变换的 Jacobian 行列式绝对值。¦映射 «(u,v)\mapsto(2u,v)» 的新密度乘 «1/2»。¦方向反转的行列式负号不能当成负密度。¦交换两个坐标时系数是多少？¦1。¦probability,analysis
原创¦T¦independent-sum-convolution¦独立连续变量和的密度¦formula¦两独立连续读数相加，哪些配对贡献同一个和？¦独立且有密度的 X,Y，其和的密度为 «f_{X+Y}(s)=\int f_X(x)f_Y(s-x)\,dx»。¦两个单位均匀的和在 (0,1) 密度为 s。¦不独立时积式不成立。¦在 (1,2) 区间密度为？¦«2-s»。¦probability,analysis
原创¦T¦discrete-convolution¦独立整数变量和的质量¦formula¦两枚独立骰子的点数和为什么中间大两端小？¦独立整数变量的和有 «p_{X+Y}(k)=\sum_j p_X(j)p_Y(k-j)»。¦两骰之和为 7 有六个有序对。¦不能把两个质量函数在同一整数点直接相乘。¦两公平骰和为 12 的概率？¦«1/36»。¦probability,analysis
原创¦C¦independent-extrema-distribution¦独立样本极值的分布¦formula¦最大值不超过阈值等价于哪些事件同时发生？¦若 X_i 独立，最大值的 CDF 为 «\prod_i F_i(x)»，最小值的生存函数为 «\prod_i(1-F_i(x))»。¦n 个单位均匀最大值的 CDF 为 «x^n»。¦最小值的 CDF 要对生存概率再取补。¦三个单位均匀最小值大于 1/2 的概率？¦«1/8»。¦probability,analysis
@@ 4¦条件概率
原创¦T¦event-chain-rule¦事件概率的链式乘法¦formula¦不独立的多步试验如何依次相乘？¦若各前缀交事件有正概率，则 «P(\bigcap_{j=1}^n A_j)=P(A_1)\prod_{j=2}^n P(A_j\mid\bigcap_{i<j}A_i)»。¦无放回抽取的每一步更新分母。¦条件不能仅写前一步，除非有额外结构。¦两红一蓝连抽两红概率？¦«(2/3)(1/2)=1/3»。¦probability,analysis
原创¦D¦mutual-independence¦多个事件的相互独立¦formula¦三件事两两独立是否就能把三个概率直接相乘？¦一族事件相互独立要求每个有限子族交概率等于各概率乘积。¦独立抛币的每个时刻为正面的事件。¦仅两两独立不足。¦检验三个事件除两两外还需检查什么？¦三个事件的共同交集。¦probability,analysis
原创¦P¦pairwise-not-mutual¦两两独立的奇偶反例¦formula¦两次公平抛掷和奇偶记录为何能骗过两两检验？¦对独立公平位 X,Y，令 «Z=X\oplus Y»。三变量两两独立，但不相互独立。¦固定 X 后 Z 仍因 Y 均匀。¦给定 X,Y 后 Z 已确定。¦«P(X=Y=Z=0)» 等于多少？¦«1/4»，不是边缘积 «1/8»。¦probability,analysis
原创¦T¦independence-stable-under-complements¦独立性在补事件下保持¦formula¦知道一件事没有发生会破坏原来的独立性吗？¦若 A,B 独立，则 A 的补与 B 独立。¦«P(A^c\cap B)=P(B)-P(A)P(B)»。¦正概率互斥通常不独立。¦A 的补与 B 的补也独立吗？¦两次应用结论即可。¦probability,analysis
原创¦D¦conditional-pmf¦条件质量函数¦formula¦限定一个离散条件后怎样把剩余质量重新归一？¦离散变量且 «P(Y=y)>0» 时 «p_{X\mid Y=y}(x)=p_{X,Y}(x,y)/p_Y(y)»。¦从联合概率表中把一列除以其列和。¦零边缘列不能这么归一化。¦条件质量函数求和应得到？¦1。¦probability,analysis
原创¦T¦conditional-density-ratio¦条件密度的比值形式¦formula¦条件事件是连续变量的单个值，如何定义切片上的分布？¦对几乎所有满足 «f_Y(y)>0» 的 y，条件密度可取 «f_{X\mid Y}(x\mid y)=f_{X,Y}(x,y)/f_Y(y)»。¦联合均匀三角形中固定 y 后 X 在 (y,1) 均匀。¦«P(Y=y)=0» 时不能套事件概率的分式。¦在三角例 «y=1/2» 时密度是多少？¦2，支撑为 (1/2,1)。¦probability,analysis
原创¦D¦conditional-independence¦给定事件的条件独立¦formula¦额外得到一条信息后，两件事能从相依变为独立吗？¦若 «P(C)>0» 且 «P(A\cap B\mid C)=P(A\mid C)P(B\mid C)»，称 A、B 给定 C 独立。¦抽同一只硬币后可在已知硬币类型时独立重复抛掷。¦无条件独立不保证条件独立。¦独立抛两枚币，已知两次同面后仍独立吗？¦不独立，给定一个结果决定另一个。¦probability,analysis
原创¦C¦bayes-odds-update¦贝叶斯的优势更新¦formula¦新证据将两个假设的相对可信度改变多少倍？¦在相关分母为正时，后验优势 «P(H\mid E)/P(H^c\mid E)» 等于先验优势乘 «P(E\mid H)/P(E\mid H^c)»。¦先验 1:9、似然比 9 时，后验优势 1:1。¦似然比不直接乘先验概率。¦先验优势 1:4 且似然比 2，后验概率？¦优势 1:2，概率 «1/3»。¦probability,analysis
@@ 5¦常用分布
原创¦D¦bernoulli-law¦伯努利分布¦formula¦只记录一次试验的成败能保留哪些信息？¦只取 0、1，取 1 概率为 p 的变量服从 Bernoulli(p)。¦独立试验的成功指示变量。¦p 必须在 [0,1]。¦其平方与本身关系？¦«X^2=X»。¦probability,analysis
原创¦D¦geometric-waiting-law¦几何等待时间¦formula¦第一次成功前要把成功的那一步算进去吗？¦独立 Bernoulli(p) 试验首次成功时刻 G 取 1,2,…，«P(G=k)=(1-p)^{k-1}p»。¦抛公平币第三次首次正面的概率 «1/8»。¦有的约定数失败次数，从 0 开始。¦«P(G>2)» 是多少？¦«(1-p)^2»。¦probability,analysis
原创¦T¦geometric-memoryless¦几何分布的无记忆性¦formula¦连续失败多次后，从现在起还需等待多久？¦«P(G>m+n\mid G>m)=P(G>n)»，其中 «m,n\ge0» 且条件事件概率为正。¦前两次失败不会改变等待新一次成功的分布。¦不放回抽样通常无此性质。¦«p=1/3» 时，等过三次后再等两次仍失败概率？¦«4/9»。¦probability,analysis
原创¦D¦negative-binomial-waiting¦负二项等待时间¦formula¦要等到第若干次成功，最后一步为什么必须成功？¦第 r 次成功的试验序数 T 的质量为 «\binom{k-1}{r-1}p^r(1-p)^{k-r}»，«k\ge r»。¦第 4 次试验才达到第二次成功，前 3 次恰有 1 次。¦第 k 次一定成功，不能随意排列所有 k 位。¦r=1 时退回什么？¦几何分布。¦probability,analysis
原创¦D¦hypergeometric-law¦超几何分布¦formula¦不放回抽样使第二次成功的概率怎样依赖第一次？¦N 个对象中 K 个带标记，无放回均匀抽 n 个，带标记数概率 «\binom Kk\binom{N-K}{n-k}/\binom Nn»。¦五球三红抽两球，全红概率 «3/10»。¦有放回独立抽样的模型不同。¦能取 k>N−K 吗？¦能否取值由 «0\le k\le K» 且 «0\le n-k\le N-K» 决定。¦probability,analysis
原创¦D¦poisson-law¦Poisson 分布¦formula¦固定时间里零星发生的次数可以怎样建模？¦«P(X=k)=e^{-\lambda}\lambda^k/k!»，其中 k 为非负整数，«\lambda>0»。¦单位时间稀少事件的个数模型。¦强依赖重复事件不自然满足该模型。¦P(X=1) 与 P(X=0) 的比？¦«\lambda»。¦probability,analysis
原创¦T¦poisson-binomial-limit¦稀有事件的 Poisson 近似¦formula¦大量试验中的极小成功率会留下怎样的计数分布？¦若 «np_n\to\lambda>0»，则 «\operatorname{Bin}(n,p_n)» 对每个固定 k 的质量趋于 Poisson(λ) 的质量。¦«p_n=3/n» 给均值约为 3。¦若 p 固定且正，质量中心随 n 增长。¦极限零次概率？¦«e^{-\lambda}»。¦probability,analysis
原创¦T¦poisson-sums¦独立 Poisson 变量的可加性¦formula¦两个来源的独立到达数合起来仍服从同一类分布吗？¦独立 Poisson(λ)、Poisson(μ) 相加为 Poisson(λ+μ)。¦两个独立计数源合并时速率相加。¦取同一变量相加会只在偶数点取值。¦两个参数分别 1、4，和的零次概率？¦«e^{-5}»。¦probability,analysis
原创¦D¦exponential-law¦指数等待分布¦formula¦若每单位时间的到达率固定，等待的尾概率如何衰减？¦参数 «\lambda>0» 时，生存函数在 «t\ge0» 为 «P(T>t)=e^{-\lambda t}»。¦Poisson 到达的首个等待。¦负输入应单独处理，生存概率不能大于 1。¦求 «P(T>2/\lambda)»。¦«e^{-2}»。¦probability,analysis
原创¦T¦exponential-memoryless¦指数分布无记忆性¦formula¦一件物品已存活很久会影响剩余等待吗？¦对 «s,t\ge0»，指数变量满足 «P(T>s+t\mid T>s)=e^{-\lambda t}»。¦服务等待越久不改变其剩余指数分布。¦固定长度等待不能满足此式。¦可用哪条指数恒等式证明？¦«e^{-\lambda(s+t)}/e^{-\lambda s}=e^{-\lambda t}»。¦probability,analysis
原创¦D¦gamma-law¦Gamma 分布（形状与速率）¦formula¦累加若干次独立的指数等待后得到什么分布？¦形状 «\alpha>0»、速率 «\lambda>0» 时密度为 «\lambda^\alpha t^{\alpha-1}e^{-\lambda t}/\Gamma(\alpha)»，«t>0»。¦α=1 为指数分布。¦速率是尺度的倒数。¦形状 2、速率 3 的均值？¦«2/3»。¦probability,analysis
原创¦T¦normal-affine-transform¦正态的线性变换¦formula¦正态数据换单位后均值和标准差怎样变？¦若 «X\sim N(\mu,\sigma^2)»、«a\ne0»，则 «aX+b\sim N(a\mu+b,a^2\sigma^2)»。¦a 为负时分布仍正态。¦a=0 得点质量。¦«2X+3» 的标准差是多少？¦«2\sigma»。¦probability,analysis
原创¦T¦independent-normal-sums¦独立正态之和¦formula¦两个独立的正态误差叠加，方差如何累积？¦有限多个独立正态变量之和仍正态，均值、方差分别相加。¦«N(0,1)+N(2,4)» 独立时为 «N(2,5)»。¦只有边缘正态时，缺联合正态与独立可能破坏结论。¦两独立标准正态之差的方差？¦2。¦probability,analysis
@@ 6¦数学期望与方差
原创¦T¦lotus-expectation¦随机变量函数的积分公式¦formula¦求变换后读数的平均是否要先求它的新分布？¦若 g(X) 可积或非负，可直接用 X 的分布积分 «E[g(X)]=\int g(x)\,dP_X(x)»。¦均匀 U 在 (0,1) 时，用 «\int_0^1x^2dx» 得二阶矩。¦先求 «g(E[X])» 通常不能替代。¦«E[U^2]» 多少？¦«1/3»。¦probability,analysis
原创¦T¦expectation-linear-no-independence¦期望的线性与指示和¦formula¦许多相依事件的发生次数怎样逐项求平均？¦若 X,Y 可积，则 «E[aX+bY]=aEX+bEY»，不要求独立。¦计数写成多个指示变量相加。¦«+\infty-\infty» 不能形式消去。¦两事件边缘概率都是 1/3，发生事件个数的期望？¦«2/3»。¦probability,analysis
原创¦T¦expected-nonnegative-tail¦用尾概率求非负期望¦formula¦能否通过各个阈值以上的概率计算平均高度？¦对非负 X，«EX=\int_0^\infty P(X>t)dt»，允许无穷。¦指数生存函数的积分为 «1/\lambda»。¦有符号变量需分开正部和负部。¦非负整数 X 的级数形式？¦«\sum_{k\ge0}P(X>k)»。¦probability,analysis
原创¦P¦variance-raw-moment¦方差的原点矩公式¦formula¦为何知道一阶矩和二阶矩就能计算方差？¦若二阶矩有限，«\operatorname{Var}X=EX^2-(EX)^2»。¦Bernoulli(p) 的平方等于原变量，所以方差 «p-p^2»。¦矩无限时表达式可能无定义。¦标准均匀的方差？¦«1/3-1/4=1/12»。¦probability,analysis
原创¦P¦variance-affine-scale¦仿射变换下的方差¦formula¦改变零点和改变刻度对方差的影响有何不同？¦«\operatorname{Var}(aX+b)=a^2\operatorname{Var}X»。¦全部观测从米换到厘米，方差乘 «10^4»。¦标准差的倍率是 «|a|»。¦方差 2 的变量变为 «-3X+7» 后？¦18。¦probability,analysis
原创¦D¦covariance-definition¦协方差¦formula¦两个量是否倾向同时高于各自的平均值？¦平方可积时 «\operatorname{Cov}(X,Y)=E[(X-EX)(Y-EY)]»。¦«Y=X» 时协方差就是方差。¦量纲随两个变量的单位变化。¦«Y=-2X» 时的协方差？¦«-2\operatorname{Var}X»。¦probability,analysis
原创¦T¦covariance-bilinearity¦协方差的双线性¦formula¦两组线性组合之间的协方差怎样逐项拆开？¦对平方可积变量，协方差对每个自变量都是线性的，且对称。¦«\operatorname{Cov}(X,Y+Z)=\operatorname{Cov}(X,Y)+\operatorname{Cov}(X,Z)»。¦非线性函数不能提出。¦与常数的协方差多少？¦0。¦probability,analysis
原创¦D¦pearson-correlation¦Pearson 相关系数¦formula¦如何去掉量纲再比较线性关联的强弱？¦两方差正且有限时，「协方差除以标准差乘积」定义线性相关系数。¦正倍乘和平移不会改变相关系数。¦常量变量分母为零。¦«Y=-2X+1» 且 X 非常量，相关系数？¦−1。¦probability,analysis
原创¦T¦correlation-range-equality¦相关系数的绝对值界¦formula¦线性相关在什么条件下达到极限？¦由 Cauchy–Schwarz 有 «|\rho|\le1»，等号恰在两个中心化变量几乎处处成非零比例时成立。¦落于一条下降直线的非退化样本相关为 −1。¦相关为零只排除线性模式。¦«Y=X^2» 与对称的零均值 X 可不相关吗？¦可以，若三阶矩存在且为零。¦probability,analysis
原创¦P¦uncorrelated-dependent-example¦不相关但相依的平方反例¦formula¦能否精确预测另一个量却测得零线性相关？¦若 X 在 «-1,0,1» 上等概率，«Y=X^2»，则协方差为零但 Y 由 X 确定且非常数。¦«E[XY]=E[X^3]=0»。¦不相关推独立需要额外假设。¦给定 X=0，Y=0 的概率？¦1，无条件为 «1/3»。¦probability,analysis
原创¦T¦tower-expectation-discrete¦条件期望的分层平均¦formula¦如何从不同组的平均值恢复总体平均？¦对离散 Y 和可积 X，«EX=\sum_y E[X\mid Y=y]P(Y=y)»。¦按订单类型对平均处理时间取加权平均。¦条件均值不能一律平均，应用组权重。¦两组均值 2、5，权重 1/3、2/3，总均值？¦4。¦probability,analysis
原创¦T¦total-variance¦全方差公式¦formula¦总波动中有多少来自组内差异，多少来自组间差异？¦对平方可积 X，«\operatorname{Var}X=E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(E[X\mid Y])»。¦总体散布等于平均组内散布加组均值散布。¦只看组均值会漏掉组内波动。¦若 X 几乎处处由 Y 决定，第一项？¦0。¦probability,analysis
`, true);

// Independent instructional notes. Source routes and ordinals are stable.
AtlasBooks.addChapters("probability", String.raw`
@@ 7¦矩母函数、特征函数与概率母函数
原创¦D¦raw-and-central-moments¦原点矩与中心矩¦formula¦改变测量原点后哪些矩继续保持？¦k 阶原点矩为 «EX^k»，中心矩为 «E(X-EX)^k»，各在相应可积条件下定义。¦中心二阶矩是方差。¦存在低阶矩不保证高阶矩存在。¦一阶中心矩是多少？¦0。¦probability,analysis
原创¦D¦moment-generating-function¦矩母函数¦formula¦能否把一串矩组织成一个在零附近可求导的函数？¦«M_X(t)=E[e^{tX}]»；研究矩时通常要求它在 0 的某邻域有限。¦Poisson(λ) 的 MGF 为 «\exp[\lambda(e^t-1)]»。¦Cauchy 变量的 MGF 不在零邻域有限。¦任一随机变量的 M(0) 是多少？¦1。¦probability,analysis
原创¦T¦mgf-derivatives-at-zero¦矩母函数在零点的导数¦formula¦指数函数连续求导如何带出随机变量的各次幂？¦若 MGF 在 0 的邻域有限，则 «M_X^{(k)}(0)=EX^k»。¦从 Bernoulli MGF «1-p+pe^t» 得各正整数阶矩 p。¦只在 t=0 有限不足以交换求导与积分。¦MGF 的二阶导数是方差吗？¦它是二阶原点矩，还要减均值的平方。¦probability,analysis
原创¦T¦mgf-uniqueness¦矩母函数唯一性¦formula¦两条矩母函数在哪一段重合就足以确定同一分布？¦两个 MGF 在 0 的某邻域有限且相同，则两变量同分布。¦独立正态之和可用此定理识别。¦仅有相同矩序列一般不能直接判同分布。¦识别和的 MGF 前需什么条件让它等于乘积？¦变量独立。¦probability,analysis
原创¦D¦characteristic-function¦特征函数¦formula¦没有有限期望的变量还能使用哪一种变换？¦«\phi_X(t)=E[e^{itX}]»。对所有实 t 存在，且 «|\phi_X(t)|\le1»。¦标准正态的特征函数为 «e^{-t^2/2}»。¦特征函数通常是复数。¦«\phi(-t)» 与 «\phi(t)» 的关系？¦互为复共轭。¦probability,analysis
原创¦T¦characteristic-product-rule¦独立和的特征函数乘积¦formula¦为什么独立变量的求和在频域里变成乘法？¦独立 X,Y 有 «\phi_{X+Y}(t)=\phi_X(t)\phi_Y(t)»。¦中心 Cauchy 的独立和仍为尺度参数相加的 Cauchy。¦线性组合含系数时还要改变自变量。¦«\phi_{aX+bY}(t)» 怎么写？¦«\phi_X(at)\phi_Y(bt)»。¦probability,analysis
原创¦T¦levy-continuity-probability¦Lévy 连续性定理¦formula¦特征函数的点态极限什么时候代表一个概率分布？¦特征函数逐点收敛到在 0 连续的函数时，该函数是某分布的特征函数且原分布弱收敛到它；反向亦成立。¦用独立和的特征函数展开证明经典 CLT。¦逐点极限在零点连续的条件不可省。¦方差发散的中心正态特征函数点态极限连续吗？¦在 0 为 1，在其余各点为 0，不连续。¦probability,analysis
原创¦D¦probability-generating-function¦概率母函数¦formula¦如何把每个非负整数取值的概率存入幂级数？¦非负整数值变量的 PGF 为 «G(s)=E[s^X]=\sum_{k\ge0}P(X=k)s^k»，在 «0\le s\le1» 有限。¦二项分布 PGF 为 «(1-p+ps)^n»。¦PGF 的自变量与指数 MGF 的自变量不同。¦如何从 PGF 读出零次概率？¦看常数项，即 «G(0)»。¦probability,analysis
原创¦C¦pgf-factorial-moments¦PGF 与阶乘矩¦formula¦对概率母函数求二阶导数得到的是普通二阶矩吗？¦在 s 趋于 1 的左导数给出 «E[X(X-1)\cdots(X-r+1)]»，允许发散。¦Poisson 对应第 r 阶阶乘矩 «\lambda^r»。¦二阶阶乘矩与二阶原点矩相差 EX。¦若系数为 «(1-p+ps)^n»，二阶阶乘矩？¦«n(n-1)p^2»。¦probability,analysis
@@ 8¦大数定律
原创¦D¦convergence-in-probability¦依概率收敛¦formula¦误差偶尔很大，还能说估计值正在靠近目标吗？¦每个 «\varepsilon>0» 都有 «P(|X_n-X|>\varepsilon)\to0» 时，称 «X_n\to X» 依概率。¦均值估计量通过方差缩小满足此定义。¦依概率收敛不要求每条路径都收敛。¦允许偏差超过 0.1 的概率须怎样？¦趋于零。¦probability,analysis
原创¦D¦almost-sure-convergence¦几乎必然收敛¦formula¦沿同一个试验样本观察，无限多个时刻的值会稳定吗？¦若使数列 «X_n(\omega)\to X(\omega)» 的样本点构成概率一事件，则称几乎必然收敛。¦固定样本序列上的频率长程稳定。¦概率一不等于所有样本点。¦删去一条概率为零的异常路径会改变结论吗？¦不会。¦probability,analysis
原创¦T¦almost-sure-implies-probability¦几乎必然推出依概率收敛¦formula¦每条典型路径最终稳定，为什么固定时刻偏离的概率也会变小？¦若 «X_n\to X» 几乎必然，则依概率收敛。¦偏差越界指示几乎必然趋零，由控制收敛得概率趋零。¦逆命题一般不成立。¦可使用哪个共同控制函数？¦常数 1。¦probability,analysis
原创¦T¦markov-tail-inequality¦Markov 不等式¦formula¦只知道非负变量的均值，怎样限制大值概率？¦非负随机变量 X 与 «a>0» 满足 «P(X\ge a)\le EX/a»。¦平均等待 5 单位，等待不少于 20 的概率至多 1/4。¦对有符号变量可改用绝对值，不能直接代负均值。¦哪条逐点不等式给出此结论？¦«a\mathbf1_{\{X\ge a\}}\le X»。¦probability,analysis
原创¦T¦chebyshev-tail-inequality¦Chebyshev 不等式¦formula¦只知道均值和方差，如何估算偏离均值的风险？¦若 X 有有限方差，«P(|X-EX|\ge a)\le\operatorname{Var}(X)/a^2»，«a>0»。¦标准差 2 时，离均值至少 6 的概率至多 «1/9»。¦这通常是上界，并非精确概率。¦如何由 Markov 推出？¦应用于 «(X-EX)^2»。¦probability,analysis
原创¦C¦chebyshev-weak-law¦Chebyshev 型弱大数律¦formula¦均值估计的方差为什么会随样本量减小？¦若 «X_i» 两两不相关、均值均为 μ、方差有公共上界 C，则 «\bar X_n\to\mu» 依概率。¦样本均值方差不超过 C/n。¦若 «X_i=X_1» 非常数，平均不会稳定到常数。¦不相关条件用在哪一步？¦协方差交叉项消失。¦probability,analysis
原创¦C¦bernoulli-weak-law¦Bernoulli 大数定律¦formula¦重复抛掷中的正面比例会怎样趋近成功概率？¦独立重复 Bernoulli(p) 试验的频率依概率趋于 p。¦频率方差为 «p(1-p)/n»。¦频率不必随试验次数单调靠近 p。¦最大可能的频率方差上界？¦«1/(4n)»。¦probability,analysis
原创¦T¦khintchine-weak-law¦辛钦弱大数定律¦formula¦没有有限方差时，样本平均还可能依概率稳定吗？¦独立同分布且 «E|X_1|<\infty» 时，样本均值依概率趋于 EX_1。¦可积但方差无穷的分布也成立。¦去掉一阶可积条件，Cauchy 样本平均同分布于原 Cauchy。¦本定理是否要求有限方差？¦不要求。¦probability,analysis
原创¦L¦borel-cantelli-first¦第一 Borel–Cantelli 引理¦formula¦事件概率加起来有限，还可能无穷次发生吗？¦若 «\sum_nP(A_n)<\infty»，以概率一只有有限多个 A_n 发生。¦可求和的误差越界概率给出最终稳定。¦不需要 A_n 独立。¦哪个尾和上界趋零？¦«P(\bigcup_{k\ge n}A_k)\le\sum_{k\ge n}P(A_k)»。¦probability,analysis
原创¦L¦borel-cantelli-second¦第二 Borel–Cantelli 引理¦formula¦各次试验独立且概率总和发散时会怎样？¦对独立事件 A_n，概率级数发散时，几乎必然无穷多个 A_n 发生。¦独立 Bernoulli 成功概率 «1/n»。¦所有 A_n 相同则级数虽可发散，但结论不成立。¦独立在证明中用于什么？¦把一个时间窗内全失败的概率写成乘积。¦probability,analysis
原创¦T¦kolmogorov-strong-law-iid¦Kolmogorov 强大数定律¦formula¦哪条结论能让一条样本轨迹上的长期平均趋于期望？¦独立同分布且 «E|X_1|<\infty» 时，样本均值几乎必然趋于 «EX_1»。¦独立公平投币的频率沿几乎每条路径趋于 1/2。¦不推出每一条零概率异常路径有同样极限。¦强大数律是否推出同一条件下的弱大数律？¦是，由几乎必然收敛推出依概率收敛。¦probability,analysis
@@ 9¦中心极限定理
原创¦D¦weak-convergence-on-line¦实线上依分布收敛¦formula¦为何比较分布函数时要避开极限的跳跃点？¦当 «F_n(x)\to F(x)» 在 F 的每个连续点成立时，称对应变量依分布收敛。¦«X_n=1/n» 趋于 0，但 «F_n(0)=0»。¦不要求极限 CDF 跳点上的值收敛。¦上例 F(0) 是多少？¦1。¦probability,analysis
原创¦T¦portmanteau-test-functions¦弱收敛的试验函数刻画¦formula¦只用有界连续函数来观测，能否识别概率分布的收敛？¦实 Borel 概率分布弱收敛等价于所有有界连续函数的期望收敛。¦选 «\cos(tx)» 可看特征函数的实部。¦无界试验函数可能导致期望发散或不收敛。¦«X_n=n» 以 «1/n» 概率取值否则为零，均值趋零吗？¦不，均值恒为 1。¦probability,analysis
原创¦T¦slutsky-combination¦Slutsky 定理¦formula¦把标准化公式中的常数换成一致估计会怎样？¦若 «X_n\Rightarrow X» 且 «Y_n\to c» 依概率，则和与积分别依分布趋于 «X+c»、«cX»。¦用一致方差估计替代标准化中的真方差。¦极限若为两个随机变量，只知道边缘收敛不足以判和。¦商的极限何时可直接得到？¦当 c 非零时。¦probability,analysis
原创¦C¦de-moivre-laplace¦棣莫弗–拉普拉斯定理¦formula¦二项计数如何通过平移和缩放接近钟形曲线？¦固定 «0<p<1»，«(\operatorname{Bin}(n,p)-np)/\sqrt{np(1-p)}» 依分布收敛标准正态。¦成功个数的标准差按 «\sqrt n» 增长。¦当 p 随 n 变且 «np» 有界时不能用此结论。¦p=1/2 时 n 次试验标准差？¦«\sqrt n/2»。¦probability,analysis
原创¦M¦continuity-correction-binomial¦二项正态近似的连续性校正¦formula¦把整数计数换成连续曲线面积时为何要移动半个单位？¦用正态近似整数窗 «a\le X\le b» 时常取连续区间 «[a-1/2,b+1/2]»。¦单点 k 用围绕 k 的单位宽区间。¦它是近似改善，不是概率恒等式。¦近似 «P(X\le 12)» 用哪个端点？¦12.5。¦probability,analysis
原创¦T¦lindeberg-feller-normalized¦Lindeberg 型三角阵 CLT¦formula¦怎样排除一项巨大波动主导整个标准化和？¦独立中心化阵列逐行方差和为 1，若所有 «\varepsilon>0» 有 «\sum_j E[X_{nj}^2\mathbf1_{\{|X_{nj}|>\varepsilon\}}]\to0»，行和趋于标准正态。¦每项幅度不超过 «1/\sqrt n» 时条件自动满足。¦单项长期主导方差时不能套用。¦为何条件中保留平方？¦用来测量大跳对总方差的贡献。¦probability,analysis
原创¦C¦lyapunov-central-limit¦Lyapunov 条件¦formula¦如何用高于二阶的矩控制大偏差尾项？¦若独立中心化三角阵列已归一为总方差 1，且对某 «\delta>0» 有 «\sum_j E|X_{nj}|^{2+\delta}\to0»，则行和趋于标准正态。¦有限高阶矩的许多 IID 例满足。¦长尾不满足高阶矩时原 CLT 仍可能成立。¦如何推 Lindeberg 条件？¦在阈值外用 «|x|^2\le|x|^{2+\delta}/\varepsilon^\delta»。¦probability,analysis
原创¦T¦berry-esseen-iid¦Berry–Esseen 一致误差界¦formula¦正态近似与真实分布的最大误差怎样随样本量变化？¦IID 中心化、方差 «\sigma^2>0» 且绝对三阶矩 ρ 有限时，标准化均值的 CDF 与 Φ 的一致差最多 «C\rho/(\sigma^3\sqrt n)»。¦可能用一个统一上界估算近似质量。¦无绝对三阶矩时不能引用这条速率。¦将这个界减半，n 约乘几倍？¦4 倍。¦probability,analysis
@@ 10¦随机向量、估计误差与渐近方法
原创¦D¦covariance-matrix-random-vector¦协方差矩阵¦formula¦如何用一张表同时保存各分量的波动和关联？¦平方可积向量 X 的协方差矩阵元素为 «\Sigma_{ij}=\operatorname{Cov}(X_i,X_j)»。¦共同尺度冲击可能使多个非对角元非零。¦不一定可逆，可能有线性依赖。¦常数向量的协方差矩阵？¦零矩阵。¦probability,analysis
原创¦T¦covariance-matrix-positive-semidefinite¦协方差矩阵半正定¦formula¦为什么协方差矩阵不可能有负特征值？¦对任意实向量 a，«a^\top\Sigma a=\operatorname{Var}(a^\top X)\ge0»。¦二元变量时由此得到相关系数的界。¦半正定不保证正定。¦«X=(U,U)» 的矩阵为何奇异？¦取 a=(1,−1)，线性组合恒为零。¦probability,analysis
原创¦P¦covariance-linear-transformation¦向量线性变换的协方差¦formula¦线性投影后各方向上的方差怎样计算？¦若 «Y=AX+b»，则 «\Sigma_Y=A\Sigma_XA^\top»。¦正交变换可把对称协方差矩阵变到对角形。¦转置的位置由矩阵维数决定。¦平移向量 b 有影响吗？¦没有。¦probability,analysis
原创¦T¦chebyshev-vector-norm¦向量均值的平方距离界¦formula¦如何用分量的波动估计整个样本均值的误差？¦若 X 平方可积，«P(\|X-EX\|_2\ge r)\le\operatorname{tr}(\Sigma_X)/r^2»，«r>0»。¦总能量是各坐标离差平方的和。¦界不等于实际球外概率。¦独立标准化二维向量，上界分子是多少？¦2。¦probability,analysis
原创¦T¦continuous-mapping-probability¦连续映射下的依分布收敛¦formula¦变量按分布收敛后对它作函数变换还收敛吗？¦若 «X_n\Rightarrow X»，且 g 的不连续点集合在极限分布下概率零，则 «g(X_n)\Rightarrow g(X)»。¦可把依分布收敛变量平方。¦若 g 在极限集中原子处跳跃，结论可失败。¦«X_n=1/n,X=0»，以 «\mathbf1_{\{x>0\}}» 变换是否成功？¦失败，新变量恒为 1，极限变换为 0。¦probability,analysis
原创¦T¦delta-method-one-dimensional¦一阶 Delta 方法¦formula¦估计量经过非线性变换，局部斜率怎样影响极限方差？¦若 «\sqrt n(T_n-\theta)\Rightarrow N(0,\sigma^2)» 且 g 在 θ 可微，则 «\sqrt n(g(T_n)-g(\theta))\Rightarrow N(0,g'(\theta)^2\sigma^2)»。¦对正参数取对数时方差系数除以 θ²。¦导数为零时一阶极限退化，可能需二阶。¦g(t)=t² 在 θ=2 如何改变渐近方差？¦乘以 16。¦probability,analysis
@@ 11¦马尔可夫链
原创¦D¦markov-transition-matrix¦转移矩阵与行和¦formula¦从同一状态出发的一行数字为什么必须和为一？¦有限链的行转移矩阵 P 满足 «P_{ij}\ge0,\sum_jP_{ij}=1»。¦吸收行在对角线上为 1。¦行约定下分布写成行向量。¦从初始行向量 μ 求一步分布？¦«\mu P»。¦probability,analysis
原创¦D¦markov-state-communication¦可达与互通¦formula¦能够从甲到乙，是否也一定能从乙回到甲？¦若某 n 有 «(P^n)_{ij}>0»，称 i 可达 j；双向可达形成互通类（含零步到自身）。¦两状态都可一步互达时为同一类。¦单向可达并非互通。¦互通是否传递？¦是，拼接正概率路径。¦probability,analysis
原创¦D¦markov-irreducibility¦不可约链¦formula¦所有状态何时能归在同一个互通类里？¦全状态属于同一互通类时，离散链不可约。¦连通无向图上的简单随机游走。¦不可约仍可有周期。¦两点确定性交替是否不可约？¦是。¦probability,analysis
原创¦D¦markov-period¦状态周期¦formula¦能在四步和六步返回，可能的共同节拍是多少？¦返回时间集合 «\{n\ge1:(P^n)_{ii}>0\}» 非空时的最大公因数定义周期。¦两状态交替周期 2。¦周期不是平均返回时间。¦若 i 有自环，周期多少？¦1。¦probability,analysis
原创¦D¦markov-recurrence¦常返与暂留¦formula¦离开起点后是否有正概率永远不再回来？¦从 i 出发最终返回 i 的概率为 1 则常返，小于 1 则暂留。¦有限不可约链所有状态正再生。¦常返不自动意味着期望返回时间有限。¦永不离开自己的吸收点是否常返？¦是，第一次返回为一步。¦probability,analysis
原创¦D¦markov-invariant-law¦平稳分布¦formula¦怎样选择初始比例使每走一步各状态占比都不变？¦行概率向量 π 满足 «\pi P=\pi» 时是平稳分布。¦对称的两点交换链有平稳分布 «(1/2,1/2)»。¦平稳存在不保证从任意初始分布收敛。¦为何两点交换链不从单点收敛？¦分布在两个点之间交替。¦probability,analysis
原创¦T¦finite-chain-stationary-uniqueness¦有限不可约链的平稳分布唯一性¦formula¦平稳分布的唯一性和非周期性是否必须同时出现？¦有限不可约链存在唯一平稳分布且各分量正。¦连通无向有限图随机游走的平稳质量与度数成比例。¦可约链可能有多个平稳分布。¦两吸收点能给几类平稳分布？¦两点质量的任意凸组合。¦probability,analysis
原创¦T¦finite-chain-aperiodic-convergence¦有限遍历链的边缘收敛¦formula¦从任意初始分布出发，何时能忘掉出发状态？¦有限不可约且无周期时 «(P^n)_{ij}\to\pi_j»。¦给不可约有限链加适当自环后可消除周期。¦不可约独立于无周期。¦初值取 π 时须等多久分布才是 π？¦从一开始一直都是。¦probability,analysis
原创¦P¦detailed-balance-markov¦细致平衡推出平稳¦formula¦每对状态的往返流量相等为何能保证整体平稳？¦若 «\pi_iP_{ij}=\pi_jP_{ji}» 对所有 i,j 成立，则 π 平稳。¦无向图上度数比例给每条有向边相同的平稳流。¦平稳本身可以带单向循环流。¦三点单向环的均匀平稳分布可逆吗？¦不能，存在无反向流的边。¦probability,analysis
原创¦T¦markov-absorbing-fundamental-matrix¦吸收链基本矩阵¦formula¦在被吸收以前，每个中间状态平均要访问多少次？¦有限吸收链在所有非吸收状态最终吸收时，暂留块 Q 满足 «(I-Q)^{-1}=\sum_{n\ge0}Q^n»；元素是吸收前访问期望次数。¦只有一暂留状态且自环 q 时访问期望 «1/(1-q)»。¦q=1 时它其实不会吸收。¦暂留一步后入吸收态的概率为 1/4，期望步数？¦4。¦probability,analysis
`, true);

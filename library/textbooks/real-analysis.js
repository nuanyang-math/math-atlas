// Independent instructional notes. Source routes and ordinals are stable.
AtlasBooks.addChapters("real-analysis", String.raw`
@@ 1¦集合、势与可测结构
原创¦D¦countable-set¦可数集与可列无限集¦formula¦怎样给一个无穷集合的元素逐个编号？¦与自然数集存在双射的集合称可列无限，有限集与可列无限集合称至多可数。¦整数可按 «0,1,-1,2,-2,\dots» 编号。¦含无限子集不等于可列，«[0,1]» 不可数。¦«2\mathbb Z» 可列吗？¦可列，«n\mapsto2n» 是整数到它的双射。¦analysis
原创¦T¦countable-union¦至多可数集的可数并¦formula¦无限多张无限长的名单能合成一张名单吗？¦至多可数集族 «(A_n)_{n\ge1}» 的并至多可数，可按各枚举下标之和排列并去重。¦«\mathbb Q=\bigcup_{q\ge1}\{p/q:p\in\mathbb Z\}» 可数。¦不可数多个单点的并可以是 «[0,1]»。¦有限字符串在有限字母表上有多少个？¦每个长度有限，按长度可数并，因而至多可数。¦analysis
原创¦T¦cantor-diagonal¦Cantor 对角线论证¦formula¦为什么对角线上逐位改写能逃出任何实数名单？¦«\{0,1\}^{\mathbb N}» 不可数。对任何候选枚举 «a^{(1)},a^{(2)},\dots»，序列 «b_n=1-a_n^{(n)}» 与第 «n» 项的第 «n» 位不同。¦把每个子集变成其成员指示序列，可得 «\mathcal P(\mathbb N)» 不可数。¦证明依赖能独立修改无限多位，固定长度二进制串只有有限个。¦对角改造若只改第 1 位能排除第 2 项吗？¦不能保证，构造需要第 «n» 项有对应差异。¦analysis
原创¦T¦cantor-bernstein¦Cantor–Bernstein 定理¦formula¦找不到现成双射时，两边各找一个单射够吗？¦若 «f:A\hookrightarrow B» 与 «g:B\hookrightarrow A» 均为单射，则 «A» 与 «B» 存在双射。¦«(0,1)\hookrightarrow[0,1]»，且 «x\mapsto(1+x)/3» 反向单射，故两者等势。¦只给出一个单射不能判定等势，例如 «\mathbb N\hookrightarrow\mathbb R»。¦整数与有理数等势吗？¦是，有理数可列，整数是其无限子集。¦analysis
原创¦D¦sigma-algebra¦σ 代数¦formula¦为了测量反复进行集合运算的结果，定义域要多大？¦«\mathcal F\subseteq\mathcal P(X)» 含 «X»，对补集和可数并封闭，就称为 «X» 上的 «\sigma» 代数。¦«\{\varnothing,X\}» 与 «\mathcal P(X)» 分别是最小、最大者。¦自然数的有限或余有限集构成的代数对可数并未必封闭。¦可数交是否必须封闭？¦是，用 De Morgan 律转为补集的可数并。¦analysis
原创¦P¦generated-sigma-algebra¦生成 σ 代数¦formula¦从一批已知集合出发，如何只加入必需的可测集合？¦对 «\mathcal E\subseteq\mathcal P(X)»，所有包含 «\mathcal E» 的 «\sigma» 代数的交 «\sigma(\mathcal E)» 是满足此条件的最小值。¦«\sigma(\{A\})=\{\varnothing,A,X\setminus A,X\}»，重复集合只列一次。¦用并代替交一般不会封闭。¦若 «A=B^c»，«\sigma(\{A,B\})» 会增大吗？¦不会，一个生成元已产生另一个。¦analysis
原创¦D¦positive-measure¦测度与测度空间¦formula¦长度、面积和概率怎样共用一套可加规则？¦在 «(X,\mathcal F)» 上，«\mu:\mathcal F\to[0,\infty]» 满足 «\mu(\varnothing)=0»，且在两两不交可测集族的可数并上取各测度的级数和。¦对 «X=\mathbb N»，«\mu(A)=\#A» 是计数测度。¦有交叠时不能直接求和，例如两个相同的正测度集合。¦计数测度下偶数集测度是多少？¦«+\infty»。¦analysis
原创¦D¦sigma-finite¦σ 有限测度¦formula¦整个空间测度无限时，能否逐块在有限范围内工作？¦若空间可写成可数个可测有限测度集的并，则测度称 «\sigma» 有限。¦实直线上区间 «[-n,n]» 的 Lebesgue 测度为 «2n»，并为整条直线。¦不可数集上的计数测度不是 σ 有限，因为有限测度集只能有限。¦有限测度必 σ 有限吗？¦必然，取全空间一次即可。¦analysis
原创¦T¦measure-continuity¦测度从下与从上连续¦formula¦集合逐步增大或缩小时，什么时候可以交换极限与测度？¦若 «A_n\uparrow A»，则 «\mu(A_n)\to\mu(A)»。若 «A_n\downarrow A» 且某个 «A_N» 测度有限，也成立。¦«(0,1/n)\downarrow\varnothing»，其长度趋零。¦«[n,\infty)» 递减到空，但每个测度都是无穷。¦«(-n,n)\uparrow\mathbb R» 可使用从下连续性吗？¦可，极限可取无穷。¦analysis
原创¦D¦borel-sigma-algebra¦Borel 集与开集生成¦formula¦从开集出发能生成哪些可测对象？¦拓扑空间的 Borel σ 代数由全部开集生成。在 «\mathbb R» 上，用有理端点开区间生成同一个 σ 代数。¦Cantor 集闭，故属于 Borel 集。¦所有 Lebesgue 可测集不必都是 Borel 集，例如某些 Cantor 零集的子集。¦半开区间 «[0,1)» 是 Borel 吗？¦是，可写为闭区间与开射线的交。¦analysis
原创¦D¦dirac-measure¦Dirac 测度¦formula¦如果全部质量都集中在一点，怎样给任意集合计量？¦固定 «x_0\in X»，置 «\delta_{x_0}(A)=1» 若 «x_0\in A»，反之为零。这一函数在任意固定的 σ 代数上是概率测度。¦在实线上 «\delta_0([0,1])=1»。¦该测度与长度测度不同，单点可有正质量。¦«\delta_0((0,1])» 等于多少？¦零，端点零不在集合里。¦analysis
原创¦P¦countably-null-union¦零测集的可数覆盖¦formula¦没有长度的集合一定很少吗？¦可测集 «N_n» 均满足 «\mu(N_n)=0» 时，«\mu(\bigcup_n N_n)=0»。¦实线上任何可数集合的 Lebesgue 测度为零。¦不可数并不能推广，区间是所有单点的并。¦长度正的开区间能列举成单点数列吗？¦不能，单点可数并为零测集。¦analysis
@@ 2¦Lebesgue 外测度与可测集
原创¦D¦outer-measure¦Lebesgue 外测度¦formula¦还未确认可测，怎样先给一个集合估计长度？¦对 «E\subset\mathbb R»，用可数个开区间覆盖 «E»，所有覆盖总长度的下确界定义为 «m^*(E)»。¦给第 «n» 个有理数长度 «\varepsilon/2^n» 的开区间，总长度至多 «\varepsilon»。¦无需存在达到下确界的覆盖，单点长度为零但非空开区间长度正。¦有限集合的外测度？¦零，可使每个单点覆盖任意短。¦analysis
原创¦T¦outer-subadditivity¦外测度的可数次可加性¦formula¦把各块的覆盖合起来，总代价会怎样变化？¦任意子集 «E_n\subset\mathbb R» 满足 «m^*(\bigcup_n E_n)\le\sum_n m^*(E_n)»。¦为每个集合分别选接近最优的覆盖，误差可按 «\varepsilon 2^{-n}» 分配。¦取等号一般不成立，如两个相同区间。¦若某个右端项已为无穷还需构造覆盖吗？¦无需，此时不等式立即成立。¦analysis
原创¦D¦caratheodory-measurable¦Carathéodory 可测性判据¦formula¦怎样用一个集合切开任意测试集而不损失外测度？¦若任意 «A\subset\mathbb R» 都满足 «m^*(A)=m^*(A\cap E)+m^*(A\setminus E)»，则 «E» Lebesgue 可测。¦用闭区间裁剪区间覆盖，可得到闭区间的判据。¦只对 «A=E» 检验永远成立，无法刻画可测。¦判据对 «E^c» 相同吗？¦相同，只交换右端两项。¦analysis
原创¦T¦caratheodory-extension¦Carathéodory 测度构造¦formula¦通过切分检验的集合族为何能承载真正的测度？¦任意外测度的 Carathéodory 可测集构成 σ 代数，外测度限制于此成为完备测度。¦区间覆盖外测度构造出可容纳零集所有子集的 Lebesgue 测度。¦外测度一般只保证次可加，不能任意取不交集就断言等号。¦«m^*(Z)=0» 的任意子集 «N» 可测吗？¦可，次可加性和 «m^*(A\cap N)=0» 验证判据。¦analysis
原创¦P¦outer-translation¦外测度的平移不变性¦formula¦平移覆盖区间会怎样改变覆盖代价？¦任意实数 «t» 与集合 «E» 有 «m^*(E+t)=m^*(E)»；两次平移区间覆盖给双向不等式。¦«m^*((3,5))=m^*((0,2))=2»。¦平移不变不等于伸缩不变，倍长拉伸会放大覆盖长度。¦«m^*(E)=0» 时 «E-10»？¦外测度仍为零。¦analysis
原创¦T¦length-intervals¦区间长度与外测度一致¦formula¦允许把一段区间拆得无穷细，能否让覆盖总长变短？¦有界非空区间 «I» 的外测度等于端点之差，不受端点是否计入影响。¦«m^*((0,1])=1»。¦区间带有空隙时，不能仅凭最小、最大端点推断测度。¦«[0,1]\cup[3,4]» 的测度是多少？¦二，两个不交可测区间的长度相加。¦analysis
原创¦T¦lebesgue-outer-regularity¦Lebesgue 测度的外正则性¦formula¦任意可测集能否从外面用开集逼近？¦任意 Lebesgue 可测 «E» 有 «m(E)=\inf\{m(U):E\subset U,\ U\text{ 开}\}»。¦对 «[0,1]» 可用 «(-\eta,1+\eta)» 逐步逼近。¦下确界未必由某个开覆盖达到，例如单点。¦有限测度时能令 «m(U\setminus E)<\varepsilon» 吗？¦可，取测度比 «m(E)+\varepsilon» 小的开集。¦analysis
原创¦T¦lebesgue-inner-regularity¦Lebesgue 测度的内正则性¦formula¦如何从集合内部取出几乎一样大的紧集？¦实线 Lebesgue 可测 «E» 的测度等于其紧子集测度的上确界。¦对 «(0,1)»，紧子集 «[\eta,1-\eta]» 的长度趋 1。¦达到上确界的紧子集未必存在，«(0,1)» 就没有测度为 1 的紧子集。¦若 «E=(0,\infty)»，上确界如何理解？¦各 «[1,n]» 测度无界，上确界为无穷。¦analysis
原创¦C¦borel-mod-null¦Lebesgue 集的 Borel 代表¦formula¦多出一个零测集的自由度后，能用 Borel 集描述到什么精度？¦每个 Lebesgue 可测 «E» 都有 Borel 集 «B\supset E» 使 «m(B\setminus E)=0»。¦有限测度时取开逼近 «U_n» 的可数交，差集测度至多每个 «1/n»。¦零测改动仍可破坏 Borel 性，不能由此推出每个 «E» 自身 Borel。¦无限测度时如何套用有限情形？¦先按有界区间切块分别逼近，再对 Borel 代表取可数并。¦analysis
原创¦T¦vitali-nonmeasurable¦Vitali 不可测集构造¦formula¦若所有实数集都能平移不变地测量，会出现什么矛盾？¦借助选择公理在 «[0,1]» 按 «x-y\in\mathbb Q» 取各等价类一个代表，所得集合不 Lebesgue 可测。¦其有理平移可取在 «[-1,2]» 内两两不交、覆盖 «[0,1]» 的一族，等测度导致矛盾。¦单点或可数集合必可测，不能当作 Vitali 代表集。¦若代表集的测度假定为零，会发生什么？¦可数平移并仍为零，却包含长度为一的区间。¦analysis
原创¦D¦measure-completion¦测度空间的完备化¦formula¦零测集里任取一部分，怎样让它自动可测？¦把全部可测零集的子集加入原 σ 代数，并给每个新加入的零集子集赋零，即得到原测度的完备化。¦Lebesgue σ 代数是实线 Borel 长度测度的完备化。¦完备化只加入由零集子集产生的集合，无须把全部子集变可测。¦«A» 与旧可测 «B» 只在可测零集内不同，完成后 «\mu(A)»？¦«\mu(A)=\mu(B)»。¦analysis
原创¦T¦cantor-null¦三分 Cantor 集零测度¦formula¦反复删去中间三分之一，最后还留下多少长度？¦三分 Cantor 集 «C» 为有限长度覆盖总长 «(2/3)^n» 的递减层交，故 «m(C)=0»。¦第 2 层覆盖四个长度 «1/9» 的区间。¦零测不等于可数，«C» 含全部三进制由 0、2 组成的分数表示。¦第 4 层覆盖总长是多少？¦«16/81»。¦analysis
@@ 3¦可测函数与 Egorov–Lusin 定理
原创¦D¦measurable-map¦实值可测函数¦formula¦要测量函数落入某个范围的点，需要检查哪些逆像？¦给定 «(X,\mathcal F)»，若每个实数 «a» 的 «\{x:f(x)>a\}» 属于 «\mathcal F»，则 «f» 为可测函数。¦«\mathbf 1_E» 可测恰好当 «E» 可测。¦只检验 «a=0» 不够，正值函数仍可能通过两个非负值编码不可测集。¦可以只检验有理 «a» 吗？¦可以，任意阈值集合是合适有理阈值集合的可数并。¦analysis
原创¦P¦continuity-measurable¦连续函数是 Borel 可测函数¦formula¦开集的逆像如何把连续性和可测性连起来？¦拓扑空间到实线的连续函数将开集逆映为开集，因而把任何 Borel 集逆映为 Borel 集。¦«f(x)=\sin x» 在实线上 Borel 可测。¦连续性没必要，«\mathbf 1_{[0,1]}» 是 Borel 可测函数但端点处不连续。¦闭区间上的阶梯函数能 Borel 可测吗？¦能，每个阶梯段可取为半开区间。¦analysis
原创¦T¦measurable-limits¦可测函数的可数上确界与极限¦formula¦可数次取极限时，哪些集合运算能保住可测性？¦扩展实可测函数列的逐点上确界、下确界、上极限和下极限可测；逐点极限若存在也可测。¦以 «\sup_n f_n>a» 等价于存在 «n» 使 «f_n>a» 处理上确界。¦不可数个可测函数的上确界可能不可测，例如取不可测集上所有单点的指示函数。¦«\liminf f_n» 怎样变成两重可数操作？¦«\liminf f_n=\sup_N\inf_{n\ge N}f_n»。¦analysis
原创¦D¦simple-measurable¦简单函数与水平集¦formula¦函数只取有限多个值，积分前该怎样给定义域分组？¦简单函数只取有限个值且可测，可写为 «s=\sum_{j=1}^k a_j\mathbf1_{A_j}»，其中 «A_j=s^{-1}(\{a_j\})» 两两不交。¦«3\mathbf1_{[0,1)}+2\mathbf1_{[1,2)}» 只取 0、2、3。¦可数取值一般不是简单函数，例如取全部正整数值。¦取值集合为 «\{0,2\}» 的函数怎样写？¦«2\mathbf1_{\{s=2\}}»。¦analysis
原创¦T¦simple-approximation¦非负可测函数的单调简单逼近¦formula¦怎样用越来越细的水平台阶从下方逼近一条曲线？¦任意非负扩展实可测函数 «f» 可由非负简单函数 «s_n\uparrow f» 逐点逼近，可按高度 «n» 截断并以 «2^{-n}» 向下取整。¦«f(x)=x» 在 «[0,1]» 上用二进制分段常数从下逼近。¦一般逼近不必一致，若 «f» 无界则每个有界 «s_n» 的全域误差无界。¦当 «f(x)=\infty» 时该点 «s_n»？¦取截断高度 «n»，逐点趋无穷。¦analysis
原创¦D¦convergence-in-measure¦依测度收敛¦formula¦可否允许函数在越来越小的一片区域里误差很大？¦若每个 «\varepsilon>0» 有 «\mu(\{|f_n-f|>\varepsilon\})\to0»，则称 «f_n\to f» 依测度。¦«\mathbf1_{(0,1/n)}» 依测度趋于零。¦逐点趋零在无限测度空间未必依测度收敛，如实线上的 «\mathbf1_{[n,n+1]}»。¦把阈值从 «> \varepsilon» 改成 «\ge\varepsilon» 是否等价？¦等价，用 «\varepsilon/2» 夹住。¦analysis
原创¦T¦subsequence-almost-everywhere¦依测度收敛的几乎处处子列¦formula¦大误差集合不断缩小，怎样挑出几乎每点都稳定的一列？¦若 «f_n\to f» 依测度，则存在子列几乎处处趋于 «f»。依次令坏集合 «\{|f_{n_k}-f|>2^{-k}\}» 的测度小于 «2^{-k}»。¦尾并测度小于对应几何级数之和，其交测度为零。¦不能保证全列几乎处处收敛，逐层遍历所有二分小区间的指示列就是例子。¦坏集测度仅保证趋零时怎样处理？¦挑选子列以获得可求和的上界。¦analysis
原创¦T¦egorov-theorem¦Egorov 定理¦formula¦去掉一小片集合后，逐点收敛能否升级为一致收敛？¦若 «\mu(X)<\infty»，有限实值可测函数列 «f_n\to f» 几乎处处，则每个 «\eta>0» 可舍去测度小于 «\eta» 的可测集，使余集上一致收敛。¦«x^n» 在 «[0,1]» 上去掉 «(1-\eta/2,1]» 后一致趋零。¦无限测度上移动的单位区间指示函数不能只去掉很小测度而一致趋零。¦定理是否说原空间上必一致？¦否，必须允许舍弃随 «\eta» 选择的坏集。¦analysis
原创¦T¦lusin-theorem¦Lusin 定理的紧集形式¦formula¦任意可测函数能在多大的紧集上表现得连续？¦实线有限测度可测集上的有限可测函数，任给 «\eta>0»，存在紧子集 «K» 使舍弃测度小于 «\eta»，且 «f|_K» 相对连续。¦«\mathbf1_{\mathbb Q}» 可去掉覆盖全部有理数的小开集，在剩余紧集上恒零。¦这里是限制到 «K» 后连续；全域每点仍可能不连续。¦能要求 «K» 保含每个不连续点吗？¦一般不能，例如值在稠密有理与无理点间跳变。¦analysis
原创¦P¦almost-sure-finite-implies-measure¦有限测度上由几乎处处趋向依测度¦formula¦为什么有限的总测度能控制迟迟不收敛的那些点？¦若 «\mu(X)<\infty» 且 «f_n\to f» 几乎处处，每个阈值的坏集合测度趋零。¦对固定 «\varepsilon»，坏事件从第 «N» 项起的尾并递减到零测集合。¦无限测度反例为 «f_n=\mathbf1_{[n,n+1)}»。¦该证明用到从上还是从下连续？¦从上，因为尾并集合随 «N» 递减。¦analysis
原创¦D¦essential-bounds¦本性上界¦formula¦偶尔冒出的零测尖峰应不应该改变函数的大小？¦«\operatorname{ess\,sup} f=\inf\{M\in\mathbb R:\mu(\{f>M\})=0\}»，允许无穷值。¦在 «[0,1]» 上若 «f(0)=100»、«f(x)=x» 对 «x>0»，本性上确界为 1。¦正测集上的异常高值不能忽略。¦实线 Lebesgue 测度下 «\mathbf1_{\mathbb Q}» 的本性上确界？¦零。¦analysis
原创¦T¦pushforward-measure¦可测映射的推前测度¦formula¦只知道原空间的测度，怎样给映射的目标空间计量？¦若 «f:(X,\mathcal F,\mu)\to(Y,\mathcal G)» 可测，则 «f_\#\mu(B)=\mu(f^{-1}(B))» 为 «Y» 上的测度。¦均匀 «[0,1]» 经 «f(x)=2x» 得 «[0,2]» 的均匀概率。¦使用正向像的测度会混叠，例如不交目标在正确逆像下必须保持不交。¦常值映射推前的概率测度是什么？¦质量集中在常值点的 Dirac 测度。¦analysis
`);

// Independent instructional notes. Source routes and ordinals are stable.
AtlasBooks.addChapters("real-analysis", String.raw`
@@ 4¦Lebesgue 积分与收敛定理
原创¦D¦simple-integral¦非负简单函数的积分¦formula¦函数只有几个高度，每个高度要乘以什么？¦若 «s=\sum_{j=1}^k a_j\mathbf1_{A_j}» 为非负简单函数的互不交表示，则 «\int s\,d\mu=\sum_j a_j\mu(A_j)»，约定 «0\cdot\infty=0»。¦«s=3\mathbf1_{[0,2)}+2\mathbf1_{[2,3)}» 的 Lebesgue 积分等于 8。¦相加表示有重叠仍可先细分，但不能误把重叠后的取值当作原系数。¦«s=0» 在整条实线的积分？¦零，由约定保证。¦analysis
原创¦D¦positive-integral¦非负可测函数的 Lebesgue 积分¦formula¦怎样从简单函数的面积定义任意非负函数的积分？¦对非负可测函数 «f»，由所有满足 «0\le s\le f» 的非负简单函数的积分取上确界来定义 «\int f\,d\mu»。¦«f(x)=x» 在 «[0,1]» 上以阶梯逼近求得 «1/2»。¦非负积分可为无穷，例如实线常函数 1。¦若 «f=0» 几乎处处，积分？¦零，每个可用的 «s» 亦几乎处处为零。¦analysis
原创¦D¦signed-integrable¦有符号可积函数¦formula¦函数上下振荡时怎样排除无穷减无穷？¦对实值可测 «f» 定义 «f^+=\max(f,0)» 和 «f^-=\max(-f,0)»。当 «\int |f|<\infty» 时，«\int f=\int f^+-\int f^-» 为有限实数。¦在 «[-1,1]» 上 «f(x)=x» 可积且积分为零。¦不能用 «+\infty-\infty» 赋值，实线上的 «x» 正负部分都不可积。¦«f» 与 «-f» 可积性相同吗？¦相同，两者的绝对值函数一致。¦analysis
原创¦T¦monotone-convergence¦单调收敛定理¦formula¦从下方逐次补齐面积，什么时候极限恰好给出总面积？¦若 «0\le f_n\uparrow f» 几乎处处且各函数可测，则 «\int f_n\,d\mu\uparrow\int f\,d\mu»，允许积分为无穷。¦«\mathbf1_{[-n,n]}» 单调趋于 1，积分 «2n» 趋于无穷。¦一般逐点收敛可能保持固定非零积分，如 «n\mathbf1_{(0,1/n)}»。¦若 «A_n\uparrow A»，如何复得测度从下连续？¦取 «f_n=\mathbf1_{A_n}»。¦analysis
原创¦T¦fatou-lemma¦Fatou 引理¦formula¦一列非负函数的质量可能在极限中丢失吗？¦对非负可测函数列，「积分的下极限」不小于「下极限的积分」：«\int\liminf_n f_n\le\liminf_n\int f_n»。¦对右移单位区间的指示列，左边零，右边一。¦如果没有公共可积下界，负的右移指示函数给零小于等于 «-1» 的错误结论。¦令 «g_N=\inf_{n\ge N}f_n»；«g_N» 如何随 «N» 变化？¦单调递增到 «\liminf_n f_n»。¦analysis
原创¦T¦dominated-convergence¦控制收敛定理¦formula¦要把极限带进积分号，怎样用同一条曲线控制所有项？¦若 «f_n\to f» 几乎处处且 «|f_n|\le g» 几乎处处，«g» 非负可积，则 «\int|f_n-f|\to0»，进而 «\int f_n\to\int f»。¦«x^n» 在 «[0,1]» 上由常数 1 控制，积分 «1/(n+1)» 趋零。¦主导函数不可积不够，例如实线上平移指示列由 1 控制但积分恒为一。¦长区间 «\mathbb R» 上常数 1 能作可积主导吗？¦不能，其 Lebesgue 积分无穷。¦analysis
原创¦P¦indicator-countable-series¦非负可测级数逐项积分¦formula¦无穷多项逐个非负时交换积分与求和需要先证明和有限吗？¦非负可测函数 «f_n» 的级数满足 «\int\sum_{n\ge1} f_n=\sum_{n\ge1}\int f_n»。¦«f_n=2^{-n}\mathbf1_{[0,n]}» 可用数值级数计算总积分。¦有正有负时可能得到两侧不定，需要另验绝对可积或控制。¦如何选择单调收敛定理的序列？¦取 «\sum_{n=1}^N f_n»。¦analysis
原创¦T¦riemann-lebesgue-agreement¦黎曼与 Lebesgue 积分的一致性¦formula¦一条曲线已有黎曼积分，按高度分层会算出相同面积吗？¦有界闭区间上的黎曼可积实函数 Lebesgue 可测且可积，两种积分值相同。¦«f(x)=x^2» 在 «[0,1]» 上两种积分都等于 «1/3»。¦反向不成立，有理点指示函数在 «[0,1]» 上 Lebesgue 积分为零，却处处不连续。¦一个仅有有限跳跃的阶梯函数有两种积分吗？¦有，它是黎曼可积函数。¦analysis
原创¦P¦integral-zero-ae¦零积分与几乎处处为零¦formula¦总面积为零为何不能断言函数每一点都为零？¦可测 «f\ge0» 满足 «\int f=0» 当且仅当 «f=0» 几乎处处。¦实线单点的指示函数非恒零但 Lebesgue 积分为零。¦丢掉非负性，函数 «x» 在 «[-1,1]» 积分零却不几乎处处为零。¦若 «\int f=0»，«\mu(\{f\ge1/k\})»？¦对每个正整数 «k» 都为零，因为 «\int f\ge\mu(\{f\ge1/k\})/k»。¦analysis
原创¦P¦limit-integral-from-truncation¦截断积分恢复绝对可积函数¦formula¦把函数超过阈值的部分截去，怎样控制丢失的积分？¦若 «f\in L^1(\mu)»，置 «f_n=f\,\mathbf1_{\{|f|\le n\}}» 则 «\lVert f_n-f\rVert_1\to0»。¦用有界截断处理 «(0,1]» 上可积的 «x^{-1/2}»。¦有界截断的支撑可能无限测度，不能因此判其在 «L^1»；这里用原函数可积。¦«|f_n-f|» 被什么支配？¦被 «|f|» 支配。¦analysis
@@ 5¦乘积测度、微分与有界变差
原创¦D¦product-measure¦乘积 σ 代数与乘积测度¦formula¦如何给长方形指定测度再扩展到整个乘积空间？¦两个 σ 有限测度空间的可测矩形生成乘积 σ 代数。存在唯一乘积测度满足 «(\mu\times\nu)(A\times B)=\mu(A)\nu(B)»。¦两个单位区间的 Lebesgue 测度的乘积给单位正方形面积 1。¦乘积 σ 代数与乘积测度的完备化需要区分，矩形生成不意味着自动完备。¦«[0,2]\times[0,3]» 的长度乘积测度？¦六。¦analysis
原创¦T¦tonelli-theorem¦Tonelli 定理¦formula¦被积函数非负时，即使积分无穷也能交换次序吗？¦在 σ 有限测度空间上，乘积可测且非负的 «f(x,y)» 的乘积积分等于任意次序的两重积分，允许值为无穷。¦«e^{-x-y}» 在非负象限两次积分都给 1。¦有符号函数不能直接用此定理交换两个条件积分。¦若某一积分顺序给 «+\infty»，另一种会给有限值吗？¦在定理条件下不会。¦analysis
原创¦T¦fubini-theorem¦Fubini 定理¦formula¦允许正负抵消后，换序需要补上什么条件？¦在 σ 有限空间上，乘积可测函数 «f» 若满足 «\int|f|\,d(\mu\times\nu)<\infty»，则几乎所有截面可积，两重积分任意换序且等于乘积积分。¦单位正方形上的 «x-y» 绝对可积，任一顺序积分都得 0。¦双级数版本取 «a_{ii}=1,\ a_{i,i+1}=-1»，其余零，逐行求和得 0 而逐列得 1，绝对可积失效。¦对有界矩形上的有界可测函数能换序吗？¦能，绝对积分以界乘面积控制。¦analysis
原创¦P¦product-null-sections¦乘积零集的截面¦formula¦平面零测集的每一条竖直切片都必须零测吗？¦对乘积可测集 «E»，σ 有限情况下 «(\mu\times\nu)(E)=0» 当且仅当 «\nu(E_x)=0» 对几乎所有 «x» 成立。¦平面对角线每个垂直截面是单点，故面积零。¦不能把“几乎所有”换成“全部”，一条竖直线在平面面积为零却有一个截面为整条轴。¦证明直接对什么函数用 Tonelli？¦对指示函数 «\mathbf1_E»。¦analysis
原创¦D¦bounded-variation¦有界变差函数¦formula¦如何记录一段函数先升后降的全部路程？¦函数 «f:[a,b]\to\mathbb R» 的总变差取所有分割的 «\sum_i |f(x_i)-f(x_{i-1})|» 的上确界。有界变差意指该值有限。¦单调递增函数的总变差为 «f(b)-f(a)»。¦仅有界不够，可在 «1/n» 间反复跳跃使总变差无穷。¦对常数函数总变差是多少？¦零。¦analysis
原创¦T¦jordan-decomposition-bv¦Jordan 有界变差分解¦formula¦上下波动有限的函数能否拆成两个只增不减的部分？¦实值函数在闭区间上有界变差当且仅当它是两个有限非减函数之差，可用累积变差函数及其与 «f» 的差构造。¦当 «f(x)=|x|» 在 «[-1,1]» 上取 «f^+(x)=\max(x,0)» 和 «f^-(x)=\min(x,0)»，有 «f=f^+-f^-» 且两者非减。¦一般的有界连续函数未必有界变差，无穷个递减振幅锯齿若振幅和发散即为例。¦若 «V(x)» 为累积变差，«V-f» 为何非减？¦«V(y)-V(x)\ge|f(y)-f(x)|\ge f(y)-f(x)»。¦analysis
原创¦D¦absolute-continuity-function¦绝对连续函数¦formula¦为什么各小段的总长度比单段长度更能限制累计变化？¦任给 «\varepsilon>0» 存在 «\delta>0»，使一切总长小于 «\delta» 的有限族两两不交开区间 «(a_i,b_i)\subset[a,b]» 都满足 «\sum_i|f(b_i)-f(a_i)|<\varepsilon»。¦Lipschitz 函数可取 «\delta=\varepsilon/L»，当 «L>0»。¦Cantor 函数一致连续且有界变差却不绝对连续。¦«f(x)=3x» 可取什么 «\delta»？¦取 «\varepsilon/3»。¦analysis
原创¦T¦ac-fundamental-theorem¦绝对连续函数的微积分基本定理¦formula¦积分导数能否把函数全部恢复出来？¦闭区间上的 «f» 绝对连续，当且仅当存在 «g\in L^1» 使 «f(x)=f(a)+\int_a^x g(t)\,dt»。此时 «f'» 几乎处处存在且等于 «g»。¦«f(x)=\sqrt{x}» 在 «[0,1]» 上由可积密度 «1/(2\sqrt{x})» 恢复。¦连续单调 Cantor 函数几乎处处导数为零仍非恒定，绝对连续假设不可漏。¦若 «f» 绝对连续且 «f'=0» 几乎处处，会怎样？¦由积分公式 «f» 恒定。¦analysis
原创¦T¦lebesgue-differentiation¦Lebesgue 微分定理¦formula¦怎样用邻近区域的平均值识别一个可积函数的点值？¦对 «f\in L^1_{\mathrm{loc}}(\mathbb R)»，几乎每个 «x» 有 «\lim_{r\downarrow0}(2r)^{-1}\int_{x-r}^{x+r}|f(y)-f(x)|\,dy=0»。¦连续点处结论可由连续性直接得到。¦任意一点不保证成立，如跳函数在跳点的对称平均。¦局部平均 «f» 本身为何也趋于 «f(x)»？¦平均惰差的绝对值被平均绝对误差控制。¦analysis
原创¦D¦radon-nikodym-density¦Radon–Nikodym 密度¦formula¦何时能用一个密度把两种测度联系起来？¦若两个 σ 有限测度满足 «\nu\ll\mu»，则存在 «g\ge0» 可测使所有可测 «A» 都有 «\nu(A)=\int_A g\,d\mu»，密度在 «\mu» 几乎处处意义下唯一。¦实线概率密度 «\frac12\mathbf1_{[0,2]}» 给均匀分布相对于 Lebesgue 测度的密度。¦Dirac 测度对 Lebesgue 测度不绝对连续，因为单点的后者为零。¦«\nu=2\mu» 的密度？¦常数 2，在几乎处处意义下。¦analysis
@@ 6¦Lᵖ 空间与 Riesz–Fischer 定理
原创¦D¦lp-equivalence¦Lᵖ 的等价类与范数¦formula¦积分范数分不清的两个函数应怎样视作同一个元素？¦对 «1\le p<\infty»，«L^p(\mu)» 由满足 «\int|f|^p<\infty» 的可测函数按几乎处处相等取等价类，范数为 «(\int|f|^p)^{1/p}»；«L^\infty» 取本性上界范数。¦在 «[0,1]» 上只改零点的函数仍在同一等价类。¦若直接把函数当元素，非零零测集指示函数的范数为零，违反范数正定。¦«\mathbf1_{[0,2]}» 的 «L^2» 范数？¦«\sqrt2»。¦analysis
原创¦T¦holder-integral¦Hölder 不等式的积分形式¦formula¦两个函数各有怎样的可积性才能控制乘积积分？¦若 «1<p,q<\infty» 且 «1/p+1/q=1»，则 «\int|fg|\le\lVert f\rVert_p\lVert g\rVert_q»；端点形式为 «L^1» 乘 «L^\infty»。¦«p=q=2» 得积分形式的 Cauchy–Schwarz。¦任意两个 «L^1» 函数的乘积不必属于 «L^1»，如 «x^{-1/2}» 的平方在 «(0,1)»。¦可用哪条点态不等式证明？¦先使两范数为一，再对乘积用 Young 不等式 «ab\le a^p/p+b^q/q»。¦analysis
原创¦T¦minkowski-integral¦Minkowski 三角不等式¦formula¦积分的幂平均为什么也满足三角不等式？¦当 «1\le p\le\infty» 时，«\lVert f+g\rVert_p\le\lVert f\rVert_p+\lVert g\rVert_p»。¦在 «[0,1]» 取两个互补半区间的指示函数，«L^2» 范数的两侧分别是 1 与 «\sqrt2»。¦«p=1/2» 时上述两函数的“范数”之和为 «1/2»，而和函数的值为 1，三角不等式失效。¦«p=1» 的证明使用什么？¦直接对点态三角不等式 «|f+g|\le|f|+|g|» 积分。¦analysis
原创¦T¦riesz-fischer-completeness¦Riesz–Fischer 完备性¦formula¦函数在积分范数下彼此越靠越近，一定有空间内的极限吗？¦测度空间上的 «L^p» 对 «1\le p\le\infty» 为 Banach 空间。有限 «p» 时抽取相邻范数差可求和的子列，使用 Minkowski 与 Fatou 控制绝对级数。¦可取相邻差 «\lVert f_{n_{k+1}}-f_{n_k}\rVert_p\le2^{-k}»。¦完备性是范数意义的；任意 «L^p» 收敛列不保证全列逐点几乎处处收敛。¦为何只证明子列范数收敛就够？¦原列柯西，三角不等式推出全列收敛到同一极限。¦analysis
原创¦P¦finite-measure-norm-inclusion¦有限测度的 Lᵖ 嵌入¦formula¦为什么空间总量有限时，高次可积还能控制低次可积？¦若 «0<\mu(X)<\infty»、«1\le p<q\le\infty»，则 «\lVert f\rVert_p\le\mu(X)^{1/p-1/q}\lVert f\rVert_q»。¦在概率空间上 «\lVert f\rVert_1\le\lVert f\rVert_2»。¦在整条实线 «1/(1+|x|)» 属 «L^2» 但不属 «L^1»。¦测度为 4 时怎样把 «L^2» 转成 «L^1» 界？¦由 «\mu(X)^{1/2}=2» 得 «\lVert f\rVert_1\le2\lVert f\rVert_2»。¦analysis
原创¦T¦lp-simple-density¦有限 p 中简单函数稠密¦formula¦只用有限高度的函数能逼近哪些可积函数？¦«1\le p<\infty» 时，有限测度支撑的简单函数在 «L^p» 中稠密。可以舍弃 «|f|» 很小的点并截断大值，再对留下的有限测度范围量化。¦对 «x^{-1/3}» 在 «(0,1)» 的 «L^2» 逼近先截顶。¦在 «L^\infty(\mathbb R)» 中，如果额外要求有限测度支撑，就无法逼近常数 1。¦有限 «p» 时为何 «\{|f|>1/n\}» 测度有限？¦其测度不超过 «n^p\int|f|^p»。¦analysis
原创¦P¦norm-implies-measure¦Lᵖ 收敛推出依测度收敛¦formula¦怎样从整体误差的积分控制大误差区域？¦«1\le p<\infty» 时，«\mu(|f_n-f|>\varepsilon)\le\varepsilon^{-p}\lVert f_n-f\rVert_p^p»，范数收敛即推出依测度收敛。¦在 «[0,1]» 上 «f_n=x^n» 的 «L^2» 范数趋零。¦«n\mathbf1_{(0,1/n)}» 依测度趋零，但 «L^1» 范数恒一。¦若 «p=2»，范数误差是 «0.01»，阈值 «0.1» 的测度上界？¦«(0.01/0.1)^2=0.01»。¦analysis
原创¦T¦l2-inner-product¦L² 的 Hilbert 结构¦formula¦哪一个积分范数真正来自内积？¦实或复 «L^2(\mu)» 的内积可取 «\langle f,g\rangle=\int f\overline g\,d\mu»，由 Hölder 保证定义，且由 Riesz–Fischer 保证完备。¦«[0,1]» 上左右半区间的两个指示函数正交。¦一般 «L^p» 范数不满足平行四边形律，不能仅凭完备称 Hilbert 空间。¦两个不交支撑的 «L^2» 函数之和的范数平方？¦两范数平方相加。¦analysis
原创¦P¦lp-summable-norms¦Lᵖ 中绝对可和推出范数收敛¦formula¦函数级数各项的范数能求和，如何恢复级数的极限？¦若 «\sum_n\lVert f_n\rVert_p<\infty» 且 «1\le p\le\infty»，则 «\sum_n f_n» 在 «L^p» 中收敛，尾范数不超过剩余范数和。¦«\sum_n 2^{-n}\mathbf1_{[0,1]}» 在每个 «L^p([0,1])» 中收敛到 1。¦序列单项范数趋零不足以推出级数收敛，如 «f_n=1/n» 常函数。¦若范数界为 «3^{-n}»，第 «N» 项后误差界？¦«3^{-N}/2»。¦analysis
`, true);

// Independent instructional notes. Source routes and ordinals are stable.
AtlasBooks.addChapters("real-analysis", String.raw`
@@ 1¦集合、势与可测结构
原创¦P¦symmetric-difference-algebra¦对称差与集合代数¦formula¦两个集合不一致的部分怎样表示？¦«A\triangle B=(A\setminus B)\cup(B\setminus A)»，指示函数按模 2 相加。有限测度集之间的对称差测度满足三角不等式。¦«A=[0,1],B=[1,2]» 的对称差测度为 2。¦对称差测度为零只表示几乎处处同一，集合仍可能差若干点。¦若 «A»、«B» 只差一点，其 Lebesgue 对称差测度？¦零。¦analysis
原创¦T¦borel-countable-generator¦欧氏 Borel σ 代数的可数生成¦formula¦要生成所有欧氏开集，球心和半径一定要取遍实数吗？¦«\mathbb R^d» 的全部有理端点开长方体构成可数基；任意开集是这些基元中包含于它的成员的可数并，故它们生成 Borel σ 代数。¦圆盘可由内部的有理开方块并成。¦随意取一族开集未必生成，例如单个单位球不能区分外部两点。¦有理中心、正有理半径的开球也可吗？¦可以，它们同样构成可数基。¦analysis
原创¦D¦pi-lambda-systems¦π 系统与 λ 系统¦formula¦有限交封闭和不交可数并封闭各能做什么？¦«\pi» 系统对有限非空交封闭；«\lambda» 系统含全空间、对嵌套差与两两不交集的可数并封闭。¦通常测度空间上两个概率一致的集合族构成 λ 系统。¦λ 系统不一定对普通两集合相交封闭，不能直接视作 σ 代数。¦一个族同时为 π 与 λ，会形成什么？¦σ 代数，交、补和不交化给任意可数并。¦analysis
原创¦T¦pi-lambda-theorem¦Dynkin π–λ 定理¦formula¦怎样把在生成族上成立的测度恒等式推广到全部可测集？¦包含一个 π 系统 «\mathcal P» 的任何 λ 系统都包含 «\sigma(\mathcal P)»。常用来由生成矩形或生成射线推广两个概率的相等。¦两个实线概率若对所有 «(-\infty,x]» 相同，则在全部 Borel 集上相同。¦不能随意丢掉有限交假设；仅边缘分布相同的联合律可以不同。¦为何概率测度的一致族对差封闭？¦若 «A\subset B» 且分别一致，有限测度下 «\mu(B\setminus A)=\mu(B)-\mu(A)»。¦analysis
@@ 2¦Lebesgue 外测度与可测集
原创¦T¦lebesgue-homogeneity¦Lebesgue 测度的伸缩律¦formula¦平面长宽都放大三倍，为什么面积不是三倍？¦对实线可测集 «E»、«a\ne0» 有 «m(aE+b)=|a|m(E)»，外测度在仿射变换下服从同样公式并保持可测性判据。¦«E=(0,3)» 在 «x\mapsto2-x/2» 下长度为 «3/2»。¦线性倍数为负不能给负测度，绝对值不可漏。¦«a=0» 时像测度是多少？¦零，空集仍为空，非空则变成单点；避免 «0\cdot\infty» 的普通乘积解释。¦analysis
原创¦P¦separated-outer-measure¦正距离集合的外测度可加¦formula¦两个集合隔着正距离，如何把共同的覆盖分开计费？¦若 «A,B\subset\mathbb R» 距离正，则 «m^*(A\cup B)=m^*(A)+m^*(B)»，无需先假定可测。¦可用长度小于距离的区间拆细每个覆盖，使单个开区间不同时交两者。¦仅不交不能用正距离论证，因为它们可能相互稠密而距离为零。¦能将任意覆盖改成小区间，且只增加任意小的长度吗？¦可逐段细分，以轻微重叠覆盖分点并将误差按级数分配。¦analysis
原创¦P¦measurable-sets-symmetric-approx¦有限测度集合的开紧夹逼¦formula¦有限测度的粗糙边界怎样夹在紧集和开集之间？¦任意有限测度的实线 Lebesgue 可测 «E» 和 «\varepsilon>0» 存在 «K\subset E\subset U»，其中 «K» 紧、«U» 开，且 «m(U\setminus K)<\varepsilon»。¦令开近似与紧近似各引入小于 «\varepsilon/2» 的测度误差。¦无限测度 «E» 一般做不到总差小，如任何实线紧子集遗漏无限长度。¦夹逼中为何可以分开差集测度？¦«U\setminus K=(U\setminus E)\sqcup(E\setminus K)»，两项不交。¦analysis
原创¦C¦null-cantor-plus-cantor¦零测集合和的区间例子¦formula¦两个长度为零的集合相加，能否铺满一段区间？¦标准三分 Cantor 集 «C» 满足 «C+C=[0,2]»。因为 «C-C=[-1,1]» 可由平衡三进制展开得到，且 «1-C=C»。¦用 «\sum_{n\ge1}2\varepsilon_n/3^n»（«\varepsilon_n\in\{-1,0,1\}»）表示 «[-1,1]» 中的数。¦“两个零测集合的并为零”不能类比到 Minkowski 和。¦«C-C» 为何不超出 «[-1,1]»？¦两输入均位于 «[0,1]»，所以差的绝对值不超过 1。¦analysis
@@ 3¦可测函数与 Egorov–Lusin 定理
原创¦P¦measurable-borel-composition¦可测映射与 Borel 复合¦formula¦对测量结果再作一次变换，还能否测量它的取值范围？¦若 «f:X\to\mathbb R» 可测且 «g:\mathbb R\to\mathbb R» Borel 可测，则 «g\circ f» 可测。¦«g(y)=|y|» 连续，故可测 «f» 的绝对值仍可测。¦若只知道 «g» 对 Lebesgue σ 代数可测，需核查 «f» 能否逆映 «g» 所用的额外零集子集。¦为什么复合的阈值逆像可测？¦«(g\circ f)^{-1}((a,\infty))=f^{-1}(g^{-1}((a,\infty)))»，中间集合是 Borel 集。¦analysis
原创¦P¦positive-negative-parts¦正部、负部与截断可测性¦formula¦分开记录上方和下方的高度会失去可测性吗？¦实可测 «f» 的 «f^+,f^-,|f|» 与 «\max(-M,\min(M,f))» 都可测，并且 «f=f^+-f^-, |f|=f^++f^-»。¦对 «f(x)=x»，正部为 «x\mathbf1_{\{x>0\}}»。¦负部按约定取非负 «\max(-f,0)»，直接取较小的 «\min(f,0)» 会反号。¦«f=-4» 时正、负部各为多少？¦«0,4»。¦analysis
原创¦P¦measure-limit-unique¦依测度极限的几乎处处唯一性¦formula¦同一列函数能否依测度趋向两个不同的函数？¦若 «f_n» 同时依测度趋向有限可测 «f,g»，则 «f=g» 几乎处处。将 «|f-g|>\varepsilon» 放入两个阈值 «\varepsilon/2» 的误差集合的并。¦同一列可以趋向两个零测改动的不同代表值。¦依测度收敛不能保证每个点上极限相同。¦若两个函数相差 1 于正测集，能有公共依测度逼近列吗？¦不能，以 «\varepsilon=1/2» 检验其差。¦analysis
原创¦P¦measurable-joint-operations¦可测函数的组合运算¦formula¦对可测读数相加相乘，哪些操作需要额外限制？¦有限实值可测 «f,g» 的二元映射 «x\mapsto(f(x),g(x))» 可测，故与连续的加法、乘法或最值复合后仍可测。¦«\max(f,g)=\tfrac12(f+g+|f-g|)»。¦延拓到扩展实值时 «\infty-\infty» 未定义，需要额外限制。¦若 «g» 无处为零，«f/g» 是否可测？¦是，除法在分母不为零的开子域连续。¦analysis
@@ 4¦Lebesgue 积分与收敛定理
原创¦C¦reverse-fatou¦可积上界下的反向 Fatou 不等式¦formula¦若已控制上方的尾部，能否约束积分的上极限？¦若 «f_n» 实可积且有同一可积函数 «g» 作逐项上界，则 «\limsup_n\int f_n\le\int\limsup_n f_n»，右端可为负无穷。¦在概率空间上，非正有界函数列可用 «g=0»。¦非负函数列没有可积上界时，可用移动尖峰构造方向反例。¦给哪一列应用原 Fatou 引理？¦给非负 «g-f_n»。¦analysis
原创¦P¦absolute-integral-bound¦积分绝对值与绝对积分¦formula¦先消去正负再取绝对值会损失多少信息？¦若 «f\in L^1»，有 «|\int f|\le\int|f|»。实值函数等号当且仅当有一个符号区域的积分为零，也即几乎处处不换符号。¦«f=x» 在 «[-1,1]» 的两边分别为 0 与 1。¦积分等于零继续不能推出函数绝对积分为零。¦«f\ge0» 时是否有等号？¦有，因为 «\int f\ge0»。¦analysis
原创¦T¦absolute-continuity-integral¦L¹ 积分对小测度集的绝对连续性¦formula¦怎样保证任意足够小的集合上都装不下太多积分？¦给定 «f\in L^1(\mu)» 和 «\varepsilon>0»，存在 «\delta>0»，使 «\mu(E)<\delta» 时 «\int_E|f|<\varepsilon»。¦先截去 «|f|>M» 的尾部使积分小，再在剩余部分由 «M\mu(E)» 控制。¦仅假设可测不行，例如 «1/x» 在 «(0,\delta)» 的积分无穷。¦选 «M>0» 使尾积小于 «\varepsilon/2» 后可取什么 «\delta»？¦«\varepsilon/(2M)»。¦analysis
原创¦P¦chebyshev-measure-bound¦积分的阈值集合估计¦formula¦函数很高的区域在面积固定时能有多大？¦可测非负 «f» 对任意 «a>0» 有 «\mu(\{f\ge a\})\le(\int f)/a»，因为在该集合上 «f\ge a»。¦在 «[0,1]» 上 «f=3» 常值，阈值 2 给上界 «3/2»，即使实际测度仅 1。¦欲给 «f» 两侧偏离的上界应用 «|f|»，不能拿可能相消的 «\int f»。¦将 «f» 换成 «|g|^2»，阈值为 «a^2» 得什么？¦«\mu(\{|g|\ge a\})\le\lVert g\rVert_2^2/a^2»。¦analysis
@@ 5¦乘积测度、微分与有界变差
原创¦D¦jordan-signed-measure¦符号测度的 Jordan 分解¦formula¦正负质量怎样拆成互相错开的两种非负测度？¦符号测度可写成两个互相奇异的正测度之差 «\nu=\nu^+-\nu^-»，且这种分解唯一。总变差 «|\nu|=\nu^++\nu^-»。¦在实线 «\nu=\delta_0-2\delta_1» 的总变差为 «\delta_0+2\delta_1»。¦把同一正测度加到两部分保持差不变，但一般破坏互相奇异性。¦对 «\nu=f\,dx»（实 «f\in L^1»），其总变差密度？¦«|f|»。¦analysis
原创¦P¦ac-measure-singular¦绝对连续与互相奇异的测度¦formula¦两种测度是否可以分别只关注互不重合的区域？¦«\nu\ll\mu» 意指 «\mu(A)=0» 推出 «\nu(A)=0»；正测度 «\nu\perp\mu» 意指可用互补可测集分离两者承载的全部质量。¦单点 Dirac 与 Lebesgue 测度互相奇异。¦两测度不相等不能推出互相奇异，«2\mu» 与 «\mu» 通常具有相同零集。¦两个有限测度同时绝对连续且互相奇异时，被支配的 «\nu» 必为何？¦零测度。¦analysis
原创¦P¦variation-additivity¦总变差的区间可加性¦formula¦从中间切开区间，累计起伏能否直接相加？¦若 «a<c<b»，则 «V_{[a,b]}(f)=V_{[a,c]}(f)+V_{[c,b]}(f)»，允许取无穷。¦«f=|x|» 于 «[-1,1]» 在 0 两侧的变差各为 1。¦不能用端点值差替代任意非单调函数的总变差。¦如何确保分割包含 «c»？¦将 «c» 插入原分割，新增两段绝对增量的和不小于旧一段。¦analysis
原创¦T¦monotone-ae-differentiability¦单调函数的几乎处处可微性¦formula¦函数处处单调却有跳点时还能在哪些点求导？¦实值单调函数在区间内部几乎处处存在有限导数。由有界变差分解可推出有界变差函数也几乎处处可微。¦阶跃函数除跳点外导数恒零，符合定理。¦几乎处处可微不能直接用导数积分恢复原函数，跳跃项或奇异连续项可能丢失。¦有界变差函数如何用本结论？¦写成两个单调函数之差，去掉两者各自例外零集。¦analysis
@@ 6¦Lᵖ 空间与 Riesz–Fischer 定理
原创¦P¦young-product-inequality¦Hölder 的点态 Young 不等式¦formula¦如何把两个数的乘积压在各自幂次的加权和之下？¦若 «a,b\ge0»，«p,q>1» 且 «1/p+1/q=1»，则 «ab\le a^p/p+b^q/q»；等号当且仅当 «a^p=b^q»。¦«p=q=2» 的式子等价于 «(a-b)^2\ge0»。¦指数不共轭时同一系数写法不能直接使用。¦«p=3» 对应 «q» 为几？¦«q=3/2»。¦analysis
原创¦P¦holder-equality-case¦Hölder 不等式的等号条件¦formula¦哪一对函数能让乘积的估计恰好取到上界？¦在非零 «f\in L^p,g\in L^q» 且 «p,q\in(1,\infty)» 时，«\int |fg|=\lVert f\rVert_p\lVert g\rVert_q» 当且仅当 «|f|^p/\lVert f\rVert_p^p=|g|^q/\lVert g\rVert_q^q» 几乎处处。¦«p=q=2» 时可取 «g=2f»，绝对值比例恒定。¦若讨论 «|\int fg|»，还需控制乘积的相位或符号，不能只看绝对值成比例。¦证明中等号从哪里来？¦规范化后点态 Young 的非负缺口积分为零，因此缺口几乎处处为零。¦analysis
原创¦T¦lp-interpolation-basic¦Lᵖ 范数的初等插值¦formula¦知道两个端点指数的范数，能怎样估计中间指数？¦若 «0<\theta<1»、«1\le p_0<p<p_1<\infty» 且 «1/p=(1-\theta)/p_0+\theta/p_1»，则 «\lVert f\rVert_p\le\lVert f\rVert_{p_0}^{1-\theta}\lVert f\rVert_{p_1}^{\theta}»。¦同属 «L^1,L^4» 的函数也属于 «L^2»，取 «\theta=2/3»。¦一般应对指数的倒数线性插值，直接平均 «p_0,p_1» 会改变权重。¦推导中把 «|f|^p» 拆成怎样的积？¦«|f|^{p(1-\theta)}|f|^{p\theta}»，再取共轭指数。¦analysis
原创¦P¦l2-parallelogram¦L² 的平行四边形恒等式¦formula¦函数空间里两条对角线也满足平面上的平方和关系吗？¦«\lVert f+g\rVert_2^2+\lVert f-g\rVert_2^2=2\lVert f\rVert_2^2+2\lVert g\rVert_2^2»，因为展开内积后交叉项相消。¦互不重叠的两个单位范数函数使左边各项为 2。¦一般 «L^p» 范数不满足此式，选不交支撑的单位范数对即可比较 «2\cdot2^{2/p}» 和 4。¦这个测试中要让二者相等，«p» 需满足什么？¦«p=2»。¦analysis
`, true);

AtlasBooks.addChapters("real-analysis", String.raw`
@@ 1¦集合、势与可测结构
原创¦D¦equicardinality¦等势与势的比较¦formula¦怎样在不数完元素的条件下比较两个集合的大小？¦两集合间有双射即等势。有单射 «A\to B» 记 «|A|\le|B|»。¦倍增把整数双射到偶数。¦真子集未必势小。¦正整数与从零起的自然数如何对应？¦«n\mapsto n-1»。¦analysis
原创¦T¦cardinal-power¦幂集的严格增势¦formula¦为什么收集全部子集会严格增加集合的势？¦任意集合 «X» 都满足 «|X|<|\mathcal P(X)|»。单元素集给单射，反向等势被对角线排除。¦空集的幂集有一个元素。¦无限集也没有满射到自身幂集。¦给 «f:X\to\mathcal P(X)»，哪一集合被遗漏？¦«\{x:x\notin f(x)\}»，代入候选原像会矛盾。¦analysis
原创¦P¦disjointification¦可数并的不交化¦formula¦怎样消去一串集合中重复出现的部分而不改变并集？¦令 «B_n=A_n\setminus\bigcup_{k<n} A_k»，则各 «B_n» 两两不交且并不变。¦两个相交区间只保留后者新增部分。¦直接把重叠部分长度相加会多算。¦若原集递增，第二块是什么？¦«A_2\setminus A_1»。¦analysis
原创¦D¦set-limsup¦集列的上下极限¦formula¦一直出现和反复出现各对应哪个极限集合？¦上极限是无穷多次出现的点集，下极限是最终总出现的点集。¦交替取两个集合，上极限为并，下极限为交。¦在第一项出现不能保证属于上极限。¦递减集列两极限是什么？¦均为所有项的交。¦analysis
原创¦T¦null-limsup¦测度可求和的上极限¦formula¦每一项测度的总和有限，能反复出现的点有多少？¦若 «\sum_n\mu(E_n)<\infty»，则 «\mu(\limsup E_n)=0»。用任意尾并覆盖即可。¦长度 «2^{-n}» 的区间满足条件。¦只知长度趋零不够，逐层遍历二进小区间可覆盖每点无穷次。¦是否要求独立？¦不要求，只用可数次可加性。¦analysis
原创¦D¦counting-measure¦计数测度¦formula¦怎样把对数列求和看作对函数积分？¦在幂集上令有限集测度为其元素数，无限集测度为无穷，即得计数测度。¦自然数集由单点可数覆盖，故 σ 有限。¦实数集上的计数测度不 σ 有限。¦零测集有哪些？¦仅空集。¦analysis
原创¦P¦finite-measure-uniqueness¦有限测度在生成族上的唯一性¦formula¦两种有限测度只在少数集合上相等，何时能确定它们完全相等？¦两个等总量有限测度在生成 σ 代数的 π 系统上一致，则处处一致，因一致集族为 λ 系统。¦实轴上分布函数确定概率测度。¦去掉交封闭，仅给两个事件的概率未必确定交。¦取补时用哪个条件？¦总量有限且相等，才可作差。¦analysis
原创¦D¦restricted-measure¦限制测度¦formula¦只观察给定区域时，原测度应如何限制？¦固定可测集 «A»，«\mu_A(E)=\mu(A\cap E)» 仍是测度。¦长度限制在单位区间后总量为一。¦限制到长度二的区间并不会自动归一。¦何时可除以总量成为概率？¦«0<\mu(A)<\infty»。¦analysis
@@ 2¦Lebesgue 外测度与可测集
原创¦P¦null-subset¦零外测集的任意子集可测¦formula¦一个集合没有任何外测长度，还需要检查它的内部构造吗？¦外测度为零的集合及其所有子集都 Lebesgue 可测且测度零，直接应用分割判据。¦Cantor 集的任意子集可测。¦这些子集并不一定都是 Borel 集。¦零集平移后呢？¦仍可测且零测，外测度平移不变。¦analysis
原创¦P¦countable-null¦可数集的零测性¦formula¦给无限多个点各分配一小段，怎样让总长度任意小？¦实轴上每个至多可数集为零测集，可给第 «n» 点分配长度 «\varepsilon 2^{-n}» 的覆盖。¦有理数在实轴稠密但零测。¦不可数并不保证正测度，三分 Cantor 集即例。¦无理数在单位区间内的测度？¦一，删去可数集不改长度。¦analysis
原创¦T¦open-components¦开集的不交区间分解¦formula¦开集中可能有不可数多个互不相交的区间分支吗？¦实轴开集唯一分解为至多可数个互不相交的开区间，允许无界区间。每个分支含不同的有理数。¦删去零点的实轴有两个分支。¦任意可测集不一定是开区间的并。¦有限总长度允许无界分支吗？¦不允许，单个无界区间已有无限长度。¦analysis
原创¦P¦measurable-hull¦可测包络与外测度¦formula¦不可测集合还能被恰好同外测度的可测集盖住吗？¦对实轴任意 «E»，有 «G_\delta» 集 «G\supseteq E» 使 «m(G)=m^*(E)»，取逐次逼近的开覆盖之交即可。¦有理数可包在零测的稠密 «G_\delta» 中。¦外测度相等不保证差为零测，除非有额外可测性和有限性。¦外测度无限时如何选？¦取全实轴。¦analysis
原创¦T¦steinhaus-difference¦Steinhaus 差集定理¦formula¦一片正测度集合平移很小的距离后还会和自身重合吗？¦正测度 Lebesgue 可测集 «E\subset\mathbb R» 的差集 «E-E» 含零的一个邻域。可先取正测紧子集再用平移连续性。¦正长度区间的差集含对称小区间。¦有理数差集仍是有理数，稠密不够。¦怎样表示小平移后有交？¦«E\cap(E+h)\ne\varnothing» 等价于 «h\in E-E»。¦analysis
原创¦P¦lipschitz-null¦Lipschitz 映射保持零测性¦formula¦限制局部拉伸率能保证零测集合不被撑大吗？¦实轴上 Lipschitz 函数将零测集映到零测集，覆盖长度至多被放大一个固定倍数。¦正弦函数保持零测性。¦Cantor 函数连续却把 Cantor 集映满单位区间。¦常数映射的像测度？¦为零，像至多一个点。¦analysis
原创¦P¦measurable-reflection¦反射下的测度¦formula¦镜像翻转方向是否会改变长度？¦«x\mapsto a-x» 保持 Lebesgue 可测性与测度，由覆盖区间等长且反变换仍为自身得到。¦关于一点镜像的半开区间长度不变。¦任意单调变换不保长度，如倍增。¦«3-[0,2)» 是什么？¦«(1,3]»。¦analysis
原创¦D¦density-point¦集合的密度点¦formula¦一个集合在某点附近几乎占满是什么意思？¦若 «m(E\cap(x-r,x+r))/(2r)\to1»，称 «x» 为 «E» 的密度点。¦开区间内点都是密度点。¦闭区间端点的密度通常只有一半。¦删去内点后该点密度改变吗？¦不变，单点零测。¦analysis
原创¦T¦lebesgue-density¦Lebesgue 密度定理¦formula¦正测度集合中有多少点从近处看几乎全是该集合？¦实轴可测集的几乎每个点都是它的密度点，对示性函数应用微分定理即可。¦无理数集在每个实点密度为一。¦稠密的零测集各点密度均为零。¦零测集是否违背定理？¦不违背，例外可占整个零测集。¦analysis
@@ 3¦可测函数与 Egorov–Lusin 定理
原创¦P¦measurable-indicator¦示性函数的可测判据¦formula¦只取零和一的函数可测能推出什么集合信息？¦«1_E» 可测当且仅当 «E» 可测，取阈值 «1/2» 的上水平集即可看出。¦闭区间示性函数可测。¦不可测集的示性函数虽有界仍不可测。¦«1_E1_F» 对应哪个集合？¦«E\cap F»。¦analysis
原创¦P¦measurable-rational-test¦有理阈值检验¦formula¦检查所有阈值能否缩减为只看有理数？¦实值函数可测当且仅当每个有理 «q» 的 «\{f>q\}» 可测，任意实阈值由可数并恢复。¦只检验可数条射线即可。¦只测整数阈值无法区分同一单位区间内的数。¦如何恢复 «\{f>a\}»？¦并起所有 «q>a» 的有理阈值集合。¦analysis
原创¦P¦measurable-pasting¦可测函数的分片拼接¦formula¦把不同区域的公式拼接起来要检查哪些集合？¦在可数可测分割上逐片定义可测函数，所得整体可测，因水平集是各片水平集之并。¦有理点取一、无理点取零。¦按所有单点拼接可产生任意函数，不能放宽到不可数片。¦两片不交时怎样写？¦«f1_A+g1_{A^c}»。¦analysis
原创¦D¦convergence-ae¦几乎处处收敛¦formula¦允许逐点收敛在哪些位置失败？¦除去同一个零测集后处处有 «f_n(x)\to f(x)»，称几乎处处收敛。¦单位闭区间上 «x^n» 几乎处处趋零。¦例外点可以非空。¦可数个例外零集能统一吗？¦能，取可数并。¦analysis
原创¦P¦uniform-measure¦一致收敛蕴含依测度收敛¦formula¦若所有点最终都很接近，还会有多大的坏点集？¦一致收敛使任意固定正阈值的超差集最终为空，对无限测度空间也成立。¦全实轴上常函数 «1/n» 一致趋零。¦逐点趋零的平移单位脉冲在实轴不依测度趋零。¦超差集何时为空？¦一致误差小于阈值后。¦analysis
原创¦M¦typewriter-sequence¦打字机序列¦formula¦每次只亮起一小段，为什么每一点却可能不断明灭？¦依次列出 «[0,1)» 各层二等分、四等分等半开区间的示性函数，依测度趋零但处处不收敛。¦每层任一点恰一次取一。¦依测度收敛只确保可抽几乎处处收敛子列。¦第 «k» 层超出一半的测度？¦«2^{-k}»。¦analysis
原创¦P¦convergence-measure-cauchy¦依测度柯西判据¦formula¦不知道候选极限时如何仅比较序列的各项？¦有限实值可测函数列依测度收敛当且仅当对每个 «a>0» 有 «\mu(|f_n-f_m|>a)\to0»。¦可挑相邻子列误差超集测度可求和。¦逐点柯西在无限测度上不够，平移脉冲即例。¦必要性如何拆阈值？¦两项误差各不超过 «a/2» 时差不超过 «a»。¦analysis
原创¦P¦continuous-transform-measure¦连续变换与依测度收敛¦formula¦对趋于稳定的读数再作连续变换，偏差会怎样？¦有限测度空间上 «f_n\to f» 依测度，若 «g» 连续且各函数实值，则 «g(f_n)\to g(f)» 依测度。¦平方变换也成立。¦倒数在零点不连续，不可对零极限直接套用。¦对绝对值需要有限测度吗？¦不需要，反三角不等式直接控制超差集。¦analysis
`, true);

AtlasBooks.addChapters("real-analysis", String.raw`
@@ 4¦Lebesgue 积分与收敛定理
原创¦P¦integral-indicator¦示性函数的积分¦formula¦积分怎样复原被标记区域的大小？¦在测度空间上 «\int_A1_E\,d\mu=\mu(A\cap E)»，由简单函数定义直接得到。¦两个不交集的对应积分为零。¦只算 «\mu(E)» 会忽略积分区域。¦长度测度下在 «[0,2]» 积分 «1_{[1,4]}» 得多少？¦交区间长度为一。¦analysis
原创¦P¦integral-monotone¦积分的保序性¦formula¦若不等式只在零测集外成立，积分还能比较吗？¦可积函数 «f\le g» 几乎处处成立时 «\int f\le\int g»，由差的非负性可知。¦在零集上改值不影响积分。¦一处严格小于不保证积分严格小于。¦何时严格？¦«\{g>f\}» 有正测度时。¦analysis
原创¦T¦integral-linearity¦可积函数的线性组合¦formula¦积分有限的正负函数做加减会不会失去可积性？¦«f,g\in L^1» 时 «af+bg\in L^1» 且积分为原积分的同样线性组合。由非负简单逼近和正负部分解得到。¦两个密度函数的平均仍积分为一。¦两个无限积分相减可能无法定义。¦积分相同的两函数之差积分多少？¦零，不要求二者相同。¦analysis
原创¦P¦push-integral¦推前测度换元¦formula¦对映射后的分布积分，能否直接回到原空间计算？¦可测 «T» 与非负可测 «g» 满足 «\int g\,d(T_\#\mu)=\int g\circ T\,d\mu»，由示性函数逐级逼近。¦取随机变量的分布后可在值域计算期望。¦推前不要求映射单射，也不能随意再乘导数。¦常值映射推前概率测度得到什么？¦该值处的单位点质量。¦analysis
原创¦P¦layer-cake¦分层积分公式¦formula¦怎样把曲线下面积改按不同高度的水平长度累加？¦σ 有限空间上非负可测 «f» 满足 «\int f\,d\mu=\int_0^\infty\mu(f>t)\,dt»，对下方区域用 Tonelli。¦单位区间上 «f(x)=x»，水平集长度为 «1-t»（«0<t<1»）。¦有符号函数套右式只能算正部。¦对示性函数得到什么？¦对应集合的测度。¦analysis
原创¦T¦bounded-convergence¦有界收敛定理¦formula¦在总测度有限时，一条常数上界能代替可积控制函数吗？¦有限测度空间上可测列一致有界且几乎处处收敛，则积分收敛到极限的积分，常数界可积。¦单位区间上 «x^n» 的积分趋零。¦实轴平移单位脉冲有界且逐点趋零，积分却恒一。¦改为可积函数控制后还需总测度有限吗？¦不需，改用控制收敛。¦analysis
原创¦D¦uniform-integrability¦一致可积性¦formula¦怎样防止积分质量躲到越来越高的尖峰里？¦在有限测度空间中，若 «\sup_{f\in F}\int_{|f|>K}|f|\to0» 随 «K\to\infty» 成立，称可积族 «F» 一致可积。¦被同一可积函数控制的族满足此条件。¦«n1_{(0,1/n)}» 积分恒一却不一致可积。¦有限个可积函数组成的族呢？¦是，各自尾积分趋零，有限最大值也趋零。¦analysis
原创¦T¦vitali-integral¦Vitali 收敛定理¦formula¦依测度收敛还差什么条件才能控制绝对误差积分？¦在有限测度空间，实值可测列依测度收敛且一致可积，则极限可积并有 «L^1» 收敛。¦一致有界族在这里满足尾条件。¦仅有积分有界不能排除质量集中。¦依测度趋零且一致可积时绝对积分怎样？¦趋零，由定理取零极限。¦analysis
原创¦P¦scheffe-lemma¦Scheffé 引理¦formula¦若非负函数极限不丢总质量，能否推出整体误差很小？¦非负概率密度 «f_n,f» 若几乎处处收敛到 «f»，则 «\int|f_n-f|\to0»。对 «\min(f_n,f)» 用控制收敛。¦区间均匀密度的端点收敛到正长度区间端点时可用。¦极限丢失总质量时结论可失败。¦如何写绝对差积分？¦«2-2\int\min(f_n,f)»。¦analysis
@@ 5¦乘积测度、微分与有界变差
原创¦P¦measurable-sections¦可测集的截面¦formula¦固定一个坐标后得到的切片仍然可测吗？¦乘积 σ 代数中任一集合固定一个坐标后得到另一空间的可测集。可先证矩形，再用 σ 代数封闭性。¦斜线的竖截面至多一点。¦对完备化后的乘积一般只能保证几乎处处。¦矩形的非空竖截面是什么？¦若固定点在第一因子内，则是第二因子。¦analysis
原创¦P¦product-integral¦分离变量的积分¦formula¦两个独立坐标的函数相乘何时能分开积分？¦σ 有限空间上 «f,g» 各自可积，则 «\iint f(x)g(y)=(\int f)(\int g)»。先用 Tonelli 处理绝对值。¦单位方形上 «xy» 积分为四分之一。¦同一变量下的乘积通常不能拆。¦单位方形上 «x^2y» 的积分？¦«1/3\cdot1/2=1/6»。¦analysis
原创¦M¦fubini-failure¦换序失败的双级数¦formula¦为什么按行求和与按列求和会得到两个答案？¦取 «a_{ij}=1_{j=i}-1_{j=i+1}»，«i,j\ge1»。先按行求和得零，先按列得一。¦第一列仅有一个正项，后续列两项抵消。¦各行列有限非零仍不能保证绝对可和。¦绝对值每行和是多少？¦二，故总和无穷。¦analysis
原创¦D¦signed-hahn¦Hahn 分解¦formula¦带符号的质量能否把整个空间划为纯正和纯负两片？¦有限符号测度可把全集分为正集与负集，即各自任意可测子集的测度分别非负与非正。¦密度 «x» 在 «[-1,1]» 上以零点为界。¦只看整块总量符号不够。¦零密度的集合如何分配？¦可放入任一侧。¦analysis
原创¦T¦rn-chain¦密度的链式法则¦formula¦经由第三个测度换算时，两个密度应该怎样组合？¦σ 有限测度满足 «\lambda\ll\nu\ll\mu» 时 «d\lambda/d\mu=(d\lambda/d\nu)(d\nu/d\mu)» 几乎处处成立，零密度处乘积取零。¦两次常数加权依次乘二、乘三，合成密度六。¦密度只按几乎处处意义唯一。¦如何验证候选密度？¦在任意可测集上积分并逐次换测度。¦analysis
原创¦P¦bv-product¦有界变差函数的乘积¦formula¦两个起伏有限的函数相乘会产生无限起伏吗？¦紧区间上 «V(fg)\le\|f\|_\infty V(g)+\|g\|_\infty V(f)»，对每段增量加减交叉项。¦两个有界变差函数的积仍有界变差。¦乘积变差一般不等于变差之积，常数因子即反例。¦«V(3f)» 等于多少？¦«3V(f)»。¦analysis
原创¦P¦lipschitz-ac¦Lipschitz 函数绝对连续¦formula¦统一斜率上界怎样同时控制许多不相交小段？¦紧区间上 Lipschitz 函数绝对连续，不交区间的函数增量绝对值之和由总长度的常数倍控制。¦«|x|» 在零点不可导，仍绝对连续。¦«\sqrt{x}» 在单位区间绝对连续却非 Lipschitz。¦若常数为二，总长小于 «0.01» 呢？¦总变化量小于 «0.02»。¦analysis
原创¦M¦cantor-function¦Cantor 函数与奇异连续性¦formula¦一个连续函数几乎处处导数为零，为何还能从零增到一？¦Cantor 函数连续非降，从零增至一，在删去的各开区间上恒定，故导数几乎处处为零。¦中间三分之一上函数值为二分之一。¦连续且有界变差不足以由导数积分还原。¦它绝对连续吗？¦否，否则总增量应为零。¦analysis
原创¦P¦ac-integration-parts¦绝对连续函数的分部积分¦formula¦在什么正则性下可以把导数从一个因子移给另一个？¦紧区间上绝对连续的 «f,g» 满足 «\int f'g=[fg]_a^b-\int fg'»，由积绝对连续及积分恢复得到。¦取 «g=1» 即基本定理。¦有跳跃的阶梯函数会漏掉跳跃贡献。¦取 «g=f» 可得什么？¦«\int ff'=[f^2]_a^b/2»。¦analysis
@@ 6¦Lᵖ 空间与 Riesz–Fischer 定理
原创¦P¦lp-indicator¦示性函数的范数与集合距离¦formula¦两个区域不重合的大小如何变成函数间的距离？¦有限测度集及 «1\le p<\infty» 满足 «\|1_A-1_B\|_p=\mu(A\triangle B)^{1/p}»。¦不交单位区间的示性函数二范数距离为 «\sqrt2»。¦集合相差单点仍可能距离零。¦两集合相同几乎处处时距离？¦零。¦analysis
原创¦P¦lp-infty-limit¦高阶积分范数的极限¦formula¦积分中的指数越来越大时，哪些函数值起决定作用？¦正有限测度空间上有界可测函数满足 «\lim_{p\to\infty}\|f\|_p=\|f\|_\infty»。下界用接近本性上确界的正测度集。¦单位区间 «x» 的范数为 «(p+1)^{-1/p}»。¦零集上的异常大值不计。¦常数三的范数极限？¦三。¦analysis
原创¦T¦lp-compact-density¦连续紧支函数的稠密性¦formula¦怎样用局部连续函数逼近粗糙的可积数据？¦«1\le p<\infty» 时 «C_c(\mathbb R^d)» 在 Lebesgue «L^p» 中稠密，由正则性逼近有限测度集的示性函数。¦区间示性函数可用端点附近的线性斜坡逼近。¦在无穷范数下连续函数不能任意逼近跳跃。¦常数一在实轴上属于有限指数空间吗？¦不属于，其积分范数无穷。¦analysis
原创¦P¦lp-translation¦平移的强连续性¦formula¦把整张图轻轻平移，积分范数下的误差会消失吗？¦对 «f\in L^p(\mathbb R^d),1\le p<\infty» 有 «\|f(\cdot+h)-f\|_p\to0»，由紧支连续函数稠密及平移等距得到。¦单位区间示性函数的小平移一范数误差为 «2|h|»。¦同一例在无穷范数下误差恒一（非零小平移）。¦二范数误差呢？¦«\sqrt{2|h|}»。¦analysis
原创¦T¦convolution-young¦卷积的 Young 界¦formula¦卷积平均对原函数的范数最多放大多少？¦实欧氏空间上 «f\in L^1,g\in L^p,1\le p\le\infty» 时 «\|f*g\|_p\le\|f\|_1\|g\|_p»，由平移等距与积分三角不等式得。¦概率核卷积不增二范数。¦一般不能将右侧两个指数都换成二。¦若一范数为二，另一函数三范数为五？¦卷积三范数至多十。¦analysis
原创¦T¦approx-identity¦逼近恒等核¦formula¦为什么集中到原点的核能把原来的函数还给我们？¦非负积分为一的 «\rho» 取 «\rho_t(x)=t^{-d}\rho(x/t)»。当 «t\downarrow0» 时 «\rho_t*f\to f» 于 «L^p»，其中 «1\le p<\infty»。¦高斯平均恢复原函数的积分范数极限。¦不自动给每个点收敛，单点可随意改值。¦若核积分为二呢？¦同样条件下极限为 «2f»。¦analysis
原创¦T¦lp-dual¦共轭指数的对偶表示¦formula¦怎样用与测试函数的配对读出整个范数？¦σ 有限空间上 «1\le p<\infty»，每个连续线性泛函由某个 «g\in L^q» 通过 «f\mapsto\int fg» 表示，«1/p+1/q=1»，范数等于 «\|g\|_q»。¦二次空间中用平方可积核即可。¦一般不能将 «L^\infty» 的对偶等同于 «L^1»。¦«p=3» 时 «q» 为何？¦«3/2»。¦analysis
原创¦P¦lp-subsequence¦范数收敛的几乎处处子列¦formula¦如何从积分误差趋零中挑出逐点可靠的近似？¦有限 «p\ge1» 时若 «\|f_n-f\|_p\to0»，则有子列几乎处处收敛到 «f»。先用阈值估计得依测度收敛。¦打字机序列可以抽出这样的子列。¦全列逐点收敛并无保证。¦可否取误差范数小于 «2^{-k}» 的子列？¦可，按极限定义递归选取。¦analysis
`, true);

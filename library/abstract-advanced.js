// Independent instructional notes. Source routes and ordinals are stable.
AtlasBooks.addChapters("abstract", String.raw`
@@ 5¦群论 II
原创¦D¦finite-p-group¦有限 p 群¦formula¦群的阶只含一种素因子会带来哪些限制？¦若有限群的阶是素数 p 的幂，称其为 p 群。¦阶 8 的对称群 «D_4» 是 2 群。¦阶可被 p 整除不足以成为 p 群。¦阶 12 的群是 2 群吗？¦不是。¦algebra
原创¦D¦sylow-subgroup¦Sylow p 子群¦formula¦怎样从群的阶读出需要寻找多大的素数幂阶子群？¦若 «|G|=p^am» 且 p 不整除 m，则阶为 «p^a» 的子群叫 Sylow p 子群。¦«S_3» 的 Sylow 3 子群为 «A_3»。¦任意 p 子群不一定已经达到该阶。¦阶 72 群的 Sylow 3 子群阶多少？¦9。¦algebra
原创¦L¦p-group-orbit-congruence¦p 群作用的模 p 不动点关系¦formula¦把作用分成轨道，哪些轨道会在模素数计数时留下来？¦有限 p 群作用于有限集合 X 时，«|X|\equiv|X^G|\pmod p»。¦通过轨道–稳定子，由轨道大小是 p 幂得出。¦只对非平凡轨道可断言大小被 p 整除。¦若 «|X|» 不被 p 整除，有无不动点？¦必有。¦algebra
原创¦T¦finite-p-group-center¦非平凡有限 p 群的中心非平凡¦formula¦共轭作用下的不动点为什么不止单位元？¦非平凡有限 p 群对自身作共轭作用，由类方程得 «p\mid |Z(G)|»。¦四元数群的中心是 «\{\pm1\}»。¦有限群的中心可平凡，例如 S₃。¦为什么轨道大小为一正好是中心？¦元素被每次共轭固定等价于与全群交换。¦algebra
原创¦T¦order-p-squared-abelian¦素数平方阶群交换¦formula¦商去中心后只剩循环结构，原群还能不交换吗？¦阶 p² 的群必为阿贝尔群。¦中心阶至少为 p；若中心阶 p，中心商为循环群，再推出全群交换。¦p³ 阶可以不交换。¦中心商循环推出哪种表示？¦每元素可写生成元幂乘中心元素。¦algebra
原创¦T¦cauchy-finite-group¦Cauchy 素数阶元素定理¦formula¦素数整除群的阶，是否就能在群里找到这么长的循环？¦若素数 p 整除有限群 G 的阶，G 有阶恰为 p 的元素。¦阶 15 群有阶 3 与阶 5 的元素。¦合数除数未必对应同阶元素，A₄ 无阶 6 元素。¦若群阶为 14，能保证阶 7 元素吗？¦是。¦algebra
原创¦T¦sylow-first-theorem¦第一 Sylow 定理¦formula¦群阶中的最高素数幂能由一个子群完整实现吗？¦若 «|G|=p^am»、«p\nmid m»，则 G 有阶 «p^a» 的子群。¦阶 60 群有阶 4、3、5 的 Sylow 子群。¦定理不声称子群唯一。¦保证阶为 8 时，p=2 的 Sylow 子群是哪一个？¦全群。¦algebra
原创¦T¦sylow-second-theorem¦第二 Sylow 定理¦formula¦选出的两个最大素数幂阶子群在结构上有多大差别？¦任一 p 子群可包含在一个 Sylow p 子群中，所有 Sylow p 子群彼此共轭。¦S₃ 的三个换位子群彼此共轭。¦不同 Sylow 子群可以相交非平凡。¦若一个 Sylow p 子群正规，还有其他的吗？¦没有，共轭不产生新子群。¦algebra
原创¦T¦sylow-third-theorem¦第三 Sylow 定理¦formula¦不列出所有子群，如何先排除不可能的子群数？¦若 «|G|=p^am»、p 不整除 m，Sylow p 子群个数 «n_p» 整除 m 且 «n_p\equiv1\pmod p»。¦阶 12 群的 «n_3» 可为 1 或 4。¦整除的是去掉 p 部分的 m。¦阶 21 的 «n_7» 必多少？¦1。¦algebra
原创¦C¦unique-sylow-normal¦Sylow 子群正规当且仅当唯一¦formula¦一个子群的所有共轭都重合意味着什么？¦正规性使所有共轭子群等于自身，结合共轭性推出唯一；唯一也迫使共轭不变。¦阶 15 群的 Sylow 5 子群唯一。¦一般子群唯一可参照相应阶，不能据此推出所有同阶元素相同。¦A₄ 的 Sylow 2 子群正规吗？¦是，唯一的 Klein 四元子群。¦algebra
原创¦P¦sylow-number-normalizer-index¦Sylow 数等于正规化子指数¦formula¦谁在共轭作用下稳定一个 Sylow 子群？¦对 Sylow p 子群 P，由共轭作用 «n_p=[G:N_G(P)]»。¦S₃ 中一个 2 子群的正规化子就是该子群。¦不要把正规化子与中心化子混同。¦若 «N_G(P)=G»，n_p 是多少？¦1。¦algebra
原创¦C¦order-pq-classification-abelian¦pq 阶群的循环性判据¦formula¦两个不同素数的乘积何时迫使群为循环群？¦若 p<q 为素数、p 不整除 q−1，则阶 pq 的每个群都循环。¦阶 15 总循环。¦若 p|q−1，可能有非阿贝尔半直积。¦为什么两个 Sylow 群可交换？¦正规子群之间的交换子落入平凡交集。¦algebra
原创¦P¦order-twenty-one-nonabelian-model¦阶 21 的非交换半直积¦formula¦为什么二十一阶还容许非交换群？¦令 C₃ 通过乘 2 自同构作用于 C₇（«2^3\equiv1\bmod7»），得到非交换半直积。¦可用 «bab^{-1}=a^2» 验算。¦非平凡作用存在并不排斥同阶循环群。¦乘 2 在模 7 的阶？¦3。¦algebra
原创¦C¦simple-group-order-obstruction¦Sylow 唯一性排除单群¦formula¦如何用唯一的素数幂阶子群否定单性？¦若某个真 Sylow 子群由第三定理被迫唯一，则群不简单。¦阶 20 的 Sylow 5 子群唯一。¦简单群可有许多共轭 Sylow 子群。¦阶 35 能否为非阿贝尔单群？¦不能，Sylow 7 子群唯一。¦algebra
原创¦M¦sylow-counting-elements¦通过 Sylow 数清点素阶元素¦formula¦两个不同的同素数阶子群会重复计算哪些元素？¦若 Sylow p 子群都是 p 阶，则两个不同者除单位外不相交；有 «n_p(p-1)» 个 p 阶元素。¦S₃ 的 «3(2-1)=3» 个换位。¦阶 p² 子群之间未必平凡交。¦阶 12 群若 n₃=4，有几个 3 阶元素？¦8。¦algebra
原创¦D¦normal-series¦正规列与次正规列¦formula¦每层只在上一层里正规，与在整个群中正规有何差别？¦链 «G=G_0\triangleright G_1\triangleright\cdots\triangleright G_r=1» 中每个后项在前项正规，称次正规列；若各项都在 G 正规，是更强条件。¦S₃ 的 «S_3\triangleright A_3\triangleright1»。¦正规性一般不具有传递性。¦每一步可形成什么？¦商群 «G_i/G_{i+1}»。¦algebra
原创¦D¦composition-series¦合成列与合成因子¦formula¦怎样判断群的逐级拆分已经无法再细分？¦严格下降的次正规列，若每个相邻商群简单，称合成列；这些商群称合成因子。¦C₆ 有因素 C₂ 与 C₃。¦无限群并不一定有有限合成列。¦有限群可逐步取什么得到它？¦取前一项的极大真正规子群。¦algebra
原创¦L¦schreier-refinement-theorem¦Schreier 加细定理¦formula¦两条不同的次正规列能否细化到彼此可比？¦同一群的两个有限次正规列有相邻因子同构（可重排）的加细。¦可用 Zassenhaus 蝴蝶引理构造双索引加细。¦不要求原列已经由简单群组成。¦合成列还能非平凡加细吗？¦不能，因子已简单。¦algebra
原创¦T¦jordan-holder-theorem¦Jordan–Hölder 定理¦formula¦分解路线改变后，哪些因子仍保持不变？¦有有限合成列的群，其任两合成列长度相等且合成因子作为同构类的多重集相同。¦C₆ 的两种顺序给同一对因素。¦不保证各中间子群相同。¦能仅凭因子恢复扩张群吗？¦不能，如 C₄ 和 C₂×C₂ 有同样因子。¦algebra
原创¦P¦composition-measure-order¦合成因子阶的乘积¦formula¦如何由沿途的商群大小恢复原群阶？¦有限群的合成因子阶相乘等于群阶，由相邻指数连乘。¦S₃ 的因子阶 2 与 3。¦这不是直积分解。¦六阶非交换群是否反驳乘积公式？¦不是，它只反驳从因子恢复群。¦algebra
原创¦D¦derived-series¦交换子群与导列¦formula¦怎样逐层识别群中尚未消失的非交换性？¦«G^{(0)}=G,\ G^{(i+1)}=[G^{(i)},G^{(i)}]» 给导列，后项由所有交换子生成。¦S₃ 的导列为 S₃、A₃、1。¦仅列所有交换子未必已对乘法封闭。¦何时第一导项平凡？¦当且仅当 G 交换。¦algebra
原创¦D¦solvable-group¦可解群¦formula¦重复取交换子群，什么时候能走到单位群？¦若导列有限步到达平凡群，称 G 可解。¦S₃ 可解。¦可解不等于交换。¦非阿贝尔单群可解吗？¦不能，导子群是全群。¦algebra
原创¦T¦solvable-extension-criterion¦可解性在扩张中保持¦formula¦正规子群和商群都可解，怎样拼出原群的可解性？¦若 «N\triangleleft G»，则 G 可解当且仅当 N 与 G/N 都可解。¦S₄ 借正规 Klein 群与商 S₃ 得可解。¦任意非正规子群不能直接取商。¦为什么导列最终落入 N？¦商的导列有限步为 1。¦algebra
原创¦C¦composition-solvable-prime-factors¦可解有限群的合成因子¦formula¦从简单因子能否判断有限群的可解性？¦有限群可解当且仅当所有合成因子都是素数阶循环群。¦S₃ 的两个因素阶分别 2,3。¦合成因子是阿贝尔单群时必须素数阶。¦非交换简单群作为一个因子可存在于可解群吗？¦不能。¦algebra
原创¦D¦lower-central-series¦下中心列¦formula¦每一步都同整个群作交换子，得到的列有何不同？¦从 G 开始，递推 «\gamma_{i+1}=[G,\gamma_i]» 得到下中心列。¦二步幂零群的交换子群在中心。¦与导列的两个输入都取前一项不同。¦阿贝尔群第二项？¦平凡。¦algebra
原创¦T¦finite-p-group-nilpotent¦有限 p 群幂零¦formula¦为什么素数幂阶群能靠中心逐层剥离？¦非平凡有限 p 群的中心非平凡，反复对中心商取中心得到最终达到全群的上中心列。¦阶 p² 时群交换，已一步达到。¦无限 p 群未必有有限幂零级。¦中心商还是 p 群吗？¦是，其阶是 p 幂。¦algebra
原创¦T¦finite-nilpotent-sylow-product¦有限幂零群的 Sylow 直积¦formula¦何时能把各个 Sylow 子群互不干扰地拼成原群？¦有限群幂零当且仅当它是其 Sylow 子群的内直积。¦有限阿贝尔群可拆成素数主分量。¦普通有限群的 Sylow 子群未必正规，无法直接相乘。¦S₃ 幂零吗？¦否，Sylow 2 子群不正规。¦algebra
原创¦D¦split-extension-semidir-product¦半直积与分裂扩张¦formula¦正规因子与补子群相交平凡，乘法还需记录什么？¦若 «G=NH»、N 正规且 «N\cap H=\{e\}»，G 为 N 与 H 的内半直积，共轭给出作用。¦二面体群由旋转子群和反射子群组成。¦半直积允许非平凡作用。¦作用平凡时是什么？¦直积。¦algebra
原创¦D¦commutator-quotient-universal¦阿贝尔化的泛性质¦formula¦到交换群的同态必然忽略哪些元素？¦«G/[G,G]» 是阿贝尔，G 到任何阿贝尔群的同态唯一通过该商分解。¦S₃ 阿贝尔化为 C₂。¦不是所有交换子形成的集合都足以作商。¦阿贝尔群的阿贝尔化？¦原群。¦algebra
原创¦P¦alternating-simple-obstruction¦A₅ 对可解性的反例¦formula¦最小的非交换单群怎样阻断导列？¦A₅ 是阶 60 的非阿贝尔单群，因此其导列不会降为平凡群。¦A₅ 是 S₅ 的导子群。¦含有 A₅ 的群不能可解。¦为何其导子群不是平凡？¦非阿贝尔群总有非单位交换子。¦algebra
@@ 6¦环论 II
原创¦D¦left-module¦左模¦formula¦把向量空间的数域换成环后哪些公理依然可用？¦含一环 R 上的左模是阿贝尔群 M 连同满足加法分配、结合及 «1m=m» 的标量作用。¦每个阿贝尔群是自然的 ℤ 模。¦非交换环的左模与右模须区分。¦域上的模叫什么？¦向量空间。¦algebra
原创¦D¦submodule-quotient¦子模与商模¦formula¦何时可以把模中的一整片元素视作零？¦对标量作用和群运算封闭的子群 N 是子模；商加群 M/N 上作用 «r(m+N)=rm+N» 良定。¦«\mathbb Z/6\mathbb Z» 是 ℤ 模。¦仅是加法子群未必对一般 R 的标量封闭。¦为什么换代表元不影响结果？¦差落在 N，乘 r 后仍在 N。¦algebra
原创¦T¦module-first-isomorphism¦模的第一同构定理¦formula¦模同态丢掉的全部信息能否恰好由核描述？¦R 线性同态 «f:M\to N» 给 «M/\ker f\cong \operatorname{im} f»。¦对整数模 6 的投影，核是 «6\mathbb Z»。¦像未必等于整个目标模。¦何时可把右侧改写为 N？¦当 f 满射。¦algebra
原创¦D¦finitely-generated-module¦有限生成模¦formula¦能否用有限个向量和环系数表示所有元素？¦若 M 由有限组元素的 R 线性组合生成，称有限生成。¦«\mathbb Z/6\mathbb Z» 由 1 的类生成。¦生成组可能有非平凡关系。¦一步写成哪个自由模的商？¦«R^n» 对一个关系子模取商。¦algebra
原创¦D¦free-module-basis¦自由模与基¦formula¦模里的生成元何时提供唯一坐标？¦有唯一有限线性组合坐标的一组基称自由基，含这种基的模是自由模。¦«R^n» 的标准基。¦在整环上，非零挠模不能自由。¦«\mathbb Z/2\mathbb Z» 是否自由？¦否，非零元素被 2 杀死。¦algebra
原创¦D¦torsion-element-module¦挠元素与挠子模¦formula¦一个非零向量能被非零标量消去吗？¦整环 R 上，若某非零标量 r 满足 «rm=0»，元素 m 为挠元素。这样的元素组成子模。¦「模整数」商模中的元素都是挠元素。¦含零因子的环上不能随意沿用相同封闭证明。¦«\mathbb Z^2» 的挠子模？¦只有零。¦algebra
原创¦P¦torsion-free-module¦无挠与有限生成自由性¦formula¦有限生成无挠模何时一定能选出基？¦PID 上有限生成无挠模是自由模。¦«2\mathbb Z» 以 2 为基。¦将 PID 换一般整环结论可失败。¦该结论为何不需要有限底集？¦要求的是有限生成元，并非有限个模元素。¦algebra
原创¦T¦pid-submodule-free¦PID 自由模的子模自由¦formula¦在主理想整环上限制到子模，基是否依然存在？¦PID 上有限秩自由模的任一子模仍自由，秩不超过母模。¦ℤ² 的格点子群可选整数基。¦一般环的自由模子模未必自由。¦ℤ 子模为何是一个理想？¦对所有整数倍和加法封闭。¦algebra
原创¦D¦module-invariant-factors¦有限生成模的不变因子¦formula¦怎样按整除关系排好循环因子的次序？¦PID 的有限生成模写 «R^r\oplus\bigoplus_i R/(d_i)»，其中 d_i 非零非单位且依次整除，d_i 称不变因子。¦«\mathbb Z/2\oplus\mathbb Z/6» 的因子为 2、6。¦各因子只确定到相伴关系。¦「依次整除」允许同一个 d 重复吗？¦允许。¦algebra
原创¦T¦fg-pid-module-structure¦PID 上有限生成模结构定理¦formula¦如何把自由方向和扭结约束分开描述？¦PID 上每个有限生成模都分解成自由部分和具有整除链的不变因子循环模，秩与因子在相伴意义下唯一。¦整数上的版本分类有限生成阿贝尔群。¦缺 PID 条件一般不能如此对角化。¦若模无挠，不变因子部分如何？¦空。¦algebra
原创¦D¦module-elementary-divisors¦初等因子与素幂商模¦formula¦怎样把循环商模继续按素数幂拆开？¦将不变因子分解为不可约因子的幂，利用互素分量的中国剩余定理拆成 «R/(p^k)»。这些 «p^k» 构成初等因子。¦ℤ/12 分成 ℤ/4 与 ℤ/3。¦不能把 «4» 拆成两个 «2» 因子。¦ℤ/18 的两因子？¦2 与 9。¦algebra
原创¦T¦module-primary-decomposition¦挠模的主分解¦formula¦同一个挠模里不同素因子的作用能否分开考察？¦PID 上有限生成挠模为各素元 p 的 p 主分量的直和，各分量由某个 p 幂消灭的元素组成。¦有限阿贝尔群按素数分块。¦只在一个共同的组合标量下为零不足以直接分辨主分量。¦ℤ/6 的两个主分量阶？¦2 与 3。¦algebra
原创¦L¦annihilator-cyclic-module¦循环模的零化理想¦formula¦哪一个理想记录了生成元满足的全部标量关系？¦若 M=Rm，则映射 «R\to M,r\mapsto rm» 的核是 «\operatorname{Ann}(m)»，于是 M 同构于对应商模。¦整数模 8 中由 2 生成的子模零化理想为 «(4)»。¦要用生成元的零化子。¦同例该循环子模阶为多少？¦4。¦algebra
原创¦D¦smith-normal-form-pid¦Smith 标准形¦formula¦矩阵表示的模关系能否用可逆操作化成对角关系？¦PID 上矩阵可经可逆行、列变换化成对角矩阵，非零对角元依次整除。¦«\operatorname{diag}(2,3)» 与 «\operatorname{diag}(1,6)» 等价。¦行列变换是独立的，非相似变换。¦什么信息保留了像的余模？¦不变因子与零对角的自由部分。¦algebra
原创¦P¦smith-minor-gcd-invariant¦子式理想与 Smith 因子¦formula¦不用做完整消元，能否从子式读出不变因子？¦所有 k 阶子式生成的理想由前 k 个非零 Smith 因子的乘积生成（当存在 k 个时）。¦2×2 可先取所有元素的最大公因数。¦不能仅凭一个 k 阶子式。¦对 «\operatorname{diag}(4,6)» 第一因子？¦«\gcd(4,6)=2»。¦algebra
原创¦C¦matrix-cokernel-smith¦用 Smith 形计算余核¦formula¦把矩阵的像视为零以后还剩下什么？¦将关系矩阵化作 Smith 形后，每个非单位对角元给一个挠循环分量，未被主元占用的目标坐标给自由分量。¦对 ℤ 上 «\operatorname{diag}(2,0)» 的余核为 ℤ/2⊕ℤ。¦单位元给零商模。¦方阵对角元 1,3 的余核？¦ℤ/3。¦algebra
原创¦M¦finitely-generated-abelian-classification-examples¦有限阿贝尔群的素幂分类应用¦formula¦怎样不重不漏地列出给定阶的交换群？¦对每个素数，按阶中该素数指数的整数分拆枚举循环 p 幂分量。¦阶 8 的阿贝尔群有三类。¦阶相同不保证同构。¦阶 12 的阿贝尔群数目？¦2；2² 给两种，3 给一种。¦algebra
原创¦P¦element-order-stable-under-crt¦直接和中元素的阶¦formula¦各分量的周期如何决定整个元素的周期？¦有限阶坐标组成的直接和元素，其阶为所有坐标阶的最小公倍数。¦C₄×C₆ 中取两生成元，阶为 12。¦一般不是各阶的乘积。¦C₂×C₂ 有阶 4 元素吗？¦没有。¦algebra
原创¦D¦simple-algebraic-extension-review¦幂基中的加乘¦formula¦两个代数元素的幂相乘，超过基的次数怎么办？¦对于最小多项式 m 次数 d，代数单扩张以 «1,\alpha,\ldots,\alpha^{d-1}» 为基，乘法结果按 m 降次。¦«\mathbb Q(\sqrt2)» 中用 «\alpha^2=2»。¦不能以首个遇到的非最小消去式来确定维数。¦«\mathbb Q(\sqrt[3]2)» 里 «\alpha^4» 化成什么？¦«2\alpha»。¦algebra
原创¦D¦algebraic-closure-field¦代数闭包¦formula¦如何在保持代数性的前提下让所有多项式都有根？¦F 的代数闭包是含 F 的代数扩张，且其每个非恒定多项式都在该扩域中完全分解。¦ℂ 为 ℝ 的代数闭包。¦含某个多项式的所有根并不意味着代数闭。¦代数数全体组成什么？¦ℚ 的一个代数闭包。¦algebra
原创¦D¦field-normal-extension¦代数扩张的正规性¦formula¦一个不可约多项式只进来一个根，其他根必须跟来吗？¦代数扩张 L/F 正规指每个在 L 中有根的 F 上不可约多项式都在 L 完全分裂。¦ℚ(√2)/ℚ 正规。¦存在一个根不足以判正规。¦ℚ(立方根 2) 在实数中正规吗？¦不正规，缺另两个复根。¦algebra
原创¦T¦normal-finite-splitting-characterization¦有限正规扩张与分裂域¦formula¦有限正规扩张怎样用一个多项式的全部根刻画？¦有限代数扩张正规当且仅当它是某个基域多项式的分裂域。¦合并有限生成元的不同最小多项式即可取一个乘积。¦分裂域可以不具有可分性。¦有限正规一定 Galois 吗？¦还须可分。¦algebra
原创¦L¦derivative-tests-separable-polynomial¦导数与可分多项式¦formula¦不求根时怎样检查因式是否重复？¦多项式 f 没有重根当且仅当 «\gcd(f,f')=1»。¦«x^p-a» 在特征 p 导数为零。¦应在代数闭包中理解根的重数。¦特征零的不可约非恒定 f 满足该条件吗？¦是，f′ 非零且次数更小。¦algebra
原创¦D¦separable-element-extension¦可分元素与可分扩张¦formula¦一个域扩张中究竟需要检查哪些元素的最小多项式？¦代数元素的最小多项式在代数闭包中根无重数，则称该元素可分；所有元素可分称扩张可分。¦特征零域的代数扩张均可分。¦正特征下不能默认无重根。¦有限域上的不可约多项式可分吗？¦可分，Frobenius 为满射。¦algebra
原创¦P¦purely-inseparable-simple-extension¦纯不可分单扩张¦formula¦正特征下为什么扩张次数很大却可能只有一个共轭根？¦特征 p 下若元素 α 不属于 F 但某 «\alpha^{p^r}\in F»，它的最小多项式只含一个不同根。¦F 为 «\mathbb F_p(t)» 时添 t 的 p 次根。¦不能从单根误算扩张次数为一。¦«x^p-t» 在分裂域中如何分解？¦«(x-\sqrt[p]t)^p»。¦algebra
原创¦D¦perfect-field-frobenius¦完全域与 Frobenius¦formula¦为何特征为正时要检查每个元素能否开出相应次方根？¦特征 p 的域若 Frobenius 满射，则每个不可约多项式可分，称完全域。特征零域都是完全域。¦有限域 Frobenius 为有限集合上的注入，故满射。¦«\mathbb F_p(t)» 的 t 不是 p 次幂。¦为什么不可约 f 的导数若零会矛盾？¦可把所有系数取 p 次根，把 f 写成 p 次幂。¦algebra
原创¦T¦primitive-element-theorem¦原始元定理¦formula¦何时能把多个代数生成元合并成一个？¦任一有限可分扩张 L/F 都由单个元素生成。¦ℚ(√2,√3) 可由 √2+√3 生成。¦有限纯不可分扩张不一定单生成。¦若有两个生成元，所求替代对象是什么？¦一个元素 α 使 «F(\alpha)=L»。¦algebra
原创¦P¦tower-degree-field-example¦扩张次数的塔式约束¦formula¦中间域的次数为什么受到整除关系约束？¦若 F⊂K⊂L 且两段扩张有限，«[L:F]=[L:K][K:F]»，中间域的次数整除总次数。¦素数次数扩张无真中间域。¦次数整除是必要条件，未必每个因子都实现。¦五次扩张能含二次中间域吗？¦不能。¦algebra
原创¦D¦galois-extension-finite¦有限 Galois 扩张¦formula¦扩张何时能由保持基域的对称性充分刻画？¦有限扩张同时正规与可分，称有限 Galois 扩张。其自同构组记 Gal(L/F)。¦ℚ(√d)/ℚ 在 d 非平方时是二次 Galois。¦有限可分却非正规时，自同构组大小可能小于次数。¦实立方根 2 扩张的基域自同构个数？¦1。¦algebra
原创¦D¦fixed-field-of-subgroup¦自同构群的固定域¦formula¦已知一批自同构，哪些数在这些变换下完全不变？¦给定 «H\le\operatorname{Aut}(L)»，固定域 «L^H» 由每个 H 中自同构都固定的元素组成。¦复共轭固定 ℝ。¦群变大时其固定域变小。¦平凡子群的固定域？¦全 L。¦algebra
原创¦L¦distinct-field-embeddings-independent¦不同域嵌入的线性无关性¦formula¦把不同嵌入视作函数，它们之间能有非平凡线性关系吗？¦互异的域同态 «\sigma_i:L\to E» 作为 E 上取值函数线性无关。¦若有最短非平凡关系，取一点令两个同态值不同，用乘法消去一项。¦函数必须互异。¦为何关系最短性被违背？¦消去一项后至少仍有一项非零。¦algebra
原创¦T¦artin-fixed-field-theorem¦Artin 固定域定理¦formula¦有限自同构群的大小怎样决定相对固定域的次数？¦有限域自同构群 H 的固定域 «L^H» 满足 «[L:L^H]=|H|»，且 L/L^H 为 Galois。¦复数中阶二共轭群给 ℂ/ℝ 次数 2。¦对于无限自同构群不能直接用有限公式。¦H 的阶为 6，扩张次数？¦6。¦algebra
原创¦T¦galois-fundamental-theorem¦有限 Galois 对应基本定理¦formula¦为什么中间域越大，固定它的子群反而越小？¦有限 Galois 扩张 L/F 的中间域 K 与其 Galois 群 G 的子群反序一一对应，映射为 «K\mapsto\operatorname{Gal}(L/K)» 和 «H\mapsto L^H»。¦双二次扩张的三个二次子域对应三个阶二子群。¦缺正规或可分时完整对应可能失败。¦K=F 对应何子群？¦全群 G。¦algebra
原创¦C¦galois-normal-subgroup-criterion¦正规子群与正规中间扩张¦formula¦如何从子群判断中间扩张是否仍为 Galois 扩张？¦有限 Galois 对应下，子群 H 正规当且仅当 «L^H/F» 为 Galois；此时其群同构于 G/H。¦G 交换时所有中间域都 Galois。¦任意 H 的固定域上方 «L/L^H» 仍 Galois。¦为何出现商群？¦限制同态的核是固定该中间域的自同构。¦algebra
原创¦P¦galois-intersection-compositum¦Galois 对应中的交与合成¦formula¦两个中间域的合成对应子群的哪种运算？¦在有限 Galois L/F 中，中间域的合成对应两个子群交，交域对应两个子群生成的子群。¦两个不同二次子域的合成为双二次扩张。¦生成子群未必等于集合论并集。¦交两个全群得到什么固定域？¦仍是 F。¦algebra
原创¦D¦galois-action-roots¦Galois 群在根上的置换作用¦formula¦域自同构怎样变成多项式根的置换？¦分裂域自同构将同一基域多项式的根送到根；若这些根生成分裂域，则作用忠实。¦不可约三次的群嵌入 S₃。¦同态作用可忠实但不满射。¦固定全部根的自同构？¦单位自同构。¦algebra
原创¦T¦irreducible-polynomial-transitive-galois¦不可约多项式根上的传递作用¦formula¦不可约性为什么会使根处在同一轨道？¦可分不可约多项式的分裂域 Galois 群在其各根上作用传递。¦不可约三次群阶被 3 整除。¦对可约多项式，不同不可约因子的根落在不同轨道。¦为何由传递推出次数整除群阶？¦用轨道–稳定子公式。¦algebra
原创¦P¦s3-cubic-splitting-example¦不可约三次方程的 S₃ 例¦formula¦一个三次多项式的分裂域为什么可能有六重对称？¦«x^3-2» 的分裂域为 «\mathbb Q(\sqrt[3]2,\zeta_3)»，次数 6，置换 Galois 群为 S₃。¦实三次子域不含非实单位根，另增二次。¦仅添实根不是分裂域。¦实根子域对应子群阶是多少？¦2。¦algebra
原创¦T¦discriminant-alternating-test¦判别式平方与偶置换¦formula¦判别式的平方根如何检测奇置换？¦特征非二的基域上可分多项式，Galois 群包含于交错群当且仅当判别式在基域为平方。¦Vandermonde 根差积随奇置换变号。¦有重根时判别式为零，不可用刻画。¦S₃ 三次的判别式在 ℚ 中可为平方吗？¦不能。¦algebra
原创¦T¦galois-solvable-by-radicals¦根式可解的 Galois 判别¦formula¦哪些根之间的对称性能被逐次开方消解？¦特征零域上多项式可由根式求解，当且仅当其分裂域的 Galois 群可解。¦一般五次的 S₅ 群不满足。¦这不排斥特定五次多项式可由根式求解。¦«x^5-2» 的根可用根式表示吗？¦可以，由五次根和五次单位根给出。¦algebra
原创¦C¦quartic-groups-solvable¦四次及以下多项式可根式求解¦formula¦为什么对称群的可解性在五次出现分界？¦特征零时次数至多 4 的群嵌入可解的 S₄，因而可解。¦S₄ 可由正规 Klein 子群与可解商 S₃ 判断。¦次数五并非每个具体多项式都不可解。¦凭什么限制到子群仍可解？¦其各导子群包含于母群相应导子群。¦algebra
原创¦T¦finite-field-extension-cyclic¦有限域扩张的循环 Galois 群¦formula¦反复取 Frobenius 能否列出有限域扩张的全部对称性？¦ «\mathbb F_{q^n}/\mathbb F_q» 为 Galois，群由 «x\mapsto x^q» 生成且阶 n。¦«\mathbb F_8/\mathbb F_2» 的群阶 3。¦素特征 p 的 Frobenius 不一定固定 «\mathbb F_q»，须取 q 次。¦固定域为哪个域？¦«\mathbb F_q»。¦algebra
原创¦C¦finite-field-subfield-lattice¦有限域子域按次数整除分类¦formula¦知道有限域的大小，可以列出哪些子域？¦«\mathbb F_{q^n}» 中含 «\mathbb F_q» 的子域与 n 的正因子 d 一一对应，各为 «\mathbb F_{q^d}»。¦«\mathbb F_{2^{12}}» 内有唯一 «\mathbb F_{16}»。¦仅按元素个数大小排序不够。¦有 «\mathbb F_{2^5}» 子域吗？¦没有，5 不整除 12。¦algebra
原创¦D¦field-norm-trace¦扩张中的范数与迹¦formula¦用乘法算子的行列式和迹能读出哪些基域元素？¦有限扩张 L/F 中元素 α 的范数与迹定义为乘法线性变换 «m_\alpha» 的行列式与迹。¦二次数域中为共轭元素的积与和。¦这里的范数是域代数运算，通常不满足实范数公理。¦量 «\operatorname{Tr}(1)» 多少？¦«[L:F]» 在 F 中的像。¦algebra
原创¦P¦norm-trace-projections¦范数乘法性与迹线性¦formula¦为什么范数适合处理积而迹适合处理和？¦由 «m_{\alpha\beta}=m_\alpha m_\beta» 及 «m_{\alpha+\beta}=m_\alpha+m_\beta» 得范数乘法性和迹 F 线性。¦«N(a+b\sqrt d)=a^2-db^2»。¦范数不必对加法保持。¦ℚ(√2) 中 √2 的范数？¦−2。¦algebra
原创¦C¦radical-extension-cyclotomic-example¦根式与单位根同时入域¦formula¦只添一个非零根后，还缺什么才能得到所有根？¦形如 «x^n-a» 的非零根为一个 n 次根乘各 n 次单位根；在特征不整除 n 时分裂域须包含这些比值。¦«x^3-2» 后两个根来自非实单位根。¦取一个实根通常不能得到所有复根。¦n=2 时单位根是否需另添？¦通常不需，基域已有 ±1。¦algebra
`, true);

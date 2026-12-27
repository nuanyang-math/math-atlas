AtlasLessonSupplements.registerProofs("abstract", String.raw`
@@ abstract-thm-1-1¦有限群被等大的陪集不交地分割。
用左乘给 H 与 gH 建立双射。¦有交点的两陪集会怎样？¦对不交分块计数。
构造¦映射 «h\mapsto gh» 双射 H 到 gH。若两个左陪集相交，由 «g_1h_1=g_2h_2» 可推出 g₂⁻¹g₁∈H，两陪集重合。
关键推导¦每个元素在自己的陪集中，故 G 分为 [G:H] 个大小 |H| 的块。
结论¦于是 «|G|=[G:H]|H|»，特别 |H| 整除 |G|。
@@ abstract-prop-1-47¦轨道的点与稳定化子的陪集一一对应。¦abstract/abstract-thm-1-1=陪集指数公式
从 gH 映到 g·x。¦何时两个 g 给同一个轨道点？¦把双射与群的指数联系起来。
构造¦H=Stab(x)，令 «gH\mapsto g\cdot x»。
关键推导¦«g_1\cdot x=g_2\cdot x» 当且仅当 «g_2^{-1}g_1\in H»；故良定且单射。
结论¦由轨道定义满射，得 «|Gx|=[G:H]»。
@@ abstract-prop-2-24¦以互素模为坐标，用裴蜀取出单位基向量。
先设 «N» 为各模之积。¦«N/m_i» 在模 «m_i» 可逆。¦如何让它在其余坐标为零？
构造¦设 «M_i=N/m_i»，取整数 «u_i» 使 «u_iM_i\equiv1\bmod m_i»。
关键推导¦对 j≠i 有 «u_iM_i\equiv0\bmod m_j»，因此 «x=\sum a_i u_iM_i» 满足所有同余。
结论¦两个解的差被每模整除，由两两互素可得被 N 整除；于是模 N 唯一。
@@ abstract-prop-2-25¦将同时约化写成环同态，核由互素理想积给出。
先写自然同态。¦用互素表示构造逐坐标的元素。¦核是什么？
构造¦取 «R\to\prod_i R/I_i» 为同时约化，核为 «\bigcap_i I_i»。
关键推导¦两两互素使交等于积，并可取 «e_i» 在第 «i» 个坐标为 1、其余为零（对每个 «j\ne i» 选 «I_j» 中模 «I_i» 为 1 的元素再连乘）。
结论¦由 «e_i» 线性组合得到满射，再由第一同构定理得到商环同构。
@@ abstract-prop-3-10¦若乘积被一个素元统一整除，化到对应整环将得到矛盾。
用素元取商。¦本原性说明两个多项式约化都非零。¦整环上的乘积能否为零？
构造¦在 UFD 中若乘积的系数有非单位公因子，取其素元 p。
关键推导¦模 p 后两个本原因子均非零，且系数环是整环。
结论¦非零多项式的积不为零，与乘积系数全被 p 整除矛盾。故乘积本原。
@@ p-group-orbit-congruence¦作用轨道的大小为 p 的幂。¦abstract/abstract-prop-1-47=轨道–稳定化子定理
将集合分为轨道。¦用稳定子指数。¦对 p 取模。
构造¦由轨道–稳定子，有限 p 群的每条轨道大小为 p 的幂。
关键推导¦大小一的轨道恰是不动点，其他大小都被 p 整除。
结论¦合计大小后取模即得结论。
@@ finite-p-group-center¦把 p 群的不动点同余用于共轭作用。¦abstract/p-group-orbit-congruence=p 群不动点同余
共轭下的不动点是哪些元素？¦全群大小被 p 整除时中心也如何？¦别忘了中心含单位元。
构造¦G 对自身共轭，不动点正是 Z(G)。
关键推导¦同余给 «|Z(G)|\equiv |G|\equiv0\bmod p»。
结论¦由于中心至少含 e，大小须≥p。
@@ cauchy-finite-group¦让循环轮换作用在乘积为一的 p 元组上。¦abstract/p-group-orbit-congruence=p 群不动点同余
前 p−1 项可任意选。¦轮换为何仍保持乘积为单位？¦不动元组长什么样？
构造¦考虑所有乘积为 e 的 p 元组，数量 «|G|^{p-1}»。
关键推导¦循环移位将乘积作共轭，仍为 e。由 p 群作用同余，不动元组个数被 p 整除。
结论¦不动元组是 «(x,\ldots,x)» 且 «x^p=e»；除单位元组至少还有一个，因 p 素其阶为 p。
@@ sylow-first-theorem¦群作用在固定大小的子集上，找 p 不整除的轨道。
看 «\binom{|G|}{p^a}» 模 p。¦左乘稳定一个子集时，稳定子怎样作用于该子集？¦同时使用两个整除约束。
构造¦在模 «p» 下 «(1+x)^{p^am}\equiv(1+x^{p^a})^m»，故 «p^a» 元子集数 «\equiv m\not\equiv 0\pmod p»。
关键推导¦«G» 左平移这些子集，至少一轨道大小不被 «p» 整除，该子集稳定子 «H» 的阶因而含 «p^a»。
结论¦«H» 在子集上自由作用，«|H|» 整除子集大小 «p^a»，故 «|H|=p^a»。
@@ sylow-second-theorem¦让任意 p 子群作用在 Sylow 子群陪集上。¦abstract/sylow-first-theorem=第一 Sylow 定理;abstract/p-group-orbit-congruence=p 群不动点同余
陪集数被 p 整除吗？¦p 群同余保证存在什么？¦固定陪集的等式如何转成子群包含？
构造¦取 Sylow P，让 p 子群 Q 左作用于 G/P，集合大小 m 非 p 倍数。
关键推导¦至少一个陪集 gP 被全 Q 固定，因此 «g^{-1}Qg\subset P»。
结论¦所以 Q 含于 gPg⁻¹；若 Q 也是 Sylow，则同阶包含等于，得共轭性。
@@ sylow-third-theorem¦同一个共轭集上用两个作用，一个求指数，一个求模 p。¦abstract/sylow-second-theorem=第二 Sylow 定理
整个 G 的作用是传递的。¦限制到 P 时，哪个 Sylow 子群是唯一不动点？¦用归一化与 Sylow 最大阶。
构造¦«G» 共轭作用给 «n_p=[G:N_G(P)]»，而 «N_G(P)» 含 «P»，所以 «n_p» 整除 «m»。
关键推导¦若另一 Sylow Q 被 P 共轭固定，则 P 归一化 Q，PQ 成为 p 子群。它含 Q 且不能更大，于是 P=Q。
结论¦P 在该集合上恰固定自身。模 p 的不动点计数给 «n_p\equiv1\pmod p»。
@@ unique-sylow-normal¦法则是「唯一使共轭闭合」与「共轭传递使正规者唯一」。¦abstract/sylow-second-theorem=第二 Sylow 定理
所有共轭者的阶相同。¦正规表示每个共轭者等于自身。¦再用 Sylow 共轭性。
构造¦若只有一个 Sylow P，则各 gPg⁻¹ 也是 Sylow，必为 P，故正规。
关键推导¦若 P 正规，则所有共轭像都等于 P。
结论¦Sylow 共轭性使每个 Sylow 都是其共轭像，于是唯一。
@@ order-pq-classification-abelian¦先用计数证正规性，再消去两 Sylow 子群的交换子。¦abstract/sylow-third-theorem=第三 Sylow 定理
«n_q» 的两个限制是什么？¦若 «p» 不整除 «q-1»，«n_p» 还能取 «q» 吗？¦两个子群的交为什么平凡？
构造¦«n_q» 整除 «p» 且 «\equiv 1\pmod q»，只得 1；«n_p» 整除 «q» 且 «\equiv 1\pmod p»，也只得 1。
关键推导¦两 Sylow P,Q 均正规且交平凡，交换子落在交，故它们逐元素交换。
结论¦«PQ=G»，因而 «G» 同构于两个素阶循环群的直积，即 «C_{pq}»。
@@ jordan-holder-theorem¦允许使用 Schreier 加细定理，简单因子阻止再加细。¦abstract/schreier-refinement-theorem=Schreier 加细定理
对两条有限合成列先应用哪条定理？¦能否在相邻两项间插入严格中间项？¦排除平凡因子后的数量如何比较？
构造¦用 Schreier 加细定理得到两个相邻商群多重集相同的加细列。
关键推导¦任一插在 «G_i» 与 «G_{i+1}» 之间且正规于 «G_i» 的子群，会给简单商上的真非平凡正规子群，因此不存在严格加细。
结论¦删掉加细过程的平凡因子后两条原列因子一一同构且长度相等。
@@ module-first-isomorphism¦商掉核后，原映射的两个相同输出变成同一个类。
构造 «m+\ker f\mapsto f(m)»。¦检查代表元改变时输出差为何为零。¦证明到像中双射。
构造¦定义自然映射 «\bar f(m+\ker f)=f(m)»。
关键推导¦两个代表差在核，故良定且 R 线性。若输出零，则代表 m 属核。
结论¦诱导映射单射，并由像的定义满射，故同构。
@@ fg-pid-module-structure¦从关系矩阵的 Smith 形读取自由坐标与挠块。¦abstract/pid-submodule-free=PID 自由模的子模;abstract/smith-normal-form-pid=Smith 标准形
有限生成给自由模的满射。¦关系子模在 PID 上自由。¦说明不变因子为何可恢复。
构造¦取 «R^n\twoheadrightarrow M»，核 K 是有限秩自由模，选基写包含矩阵。
关键推导¦化 Smith 形，商掉各非零倍数坐标，得到自由部分与 «R/(d_i)»，去除单位因子。
结论¦对每个素元局部考察 «p^{j-1}M/p^jM» 的维数，递减的差给各素幂块重数，自由秩由分式域标量扩张给出；按整除链重建不变因子。
@@ normal-finite-splitting-characterization¦有限组生成元的最小多项式一起分裂。
有限扩张可取有限多生成元。¦正规时它们的最小多项式的根都在 L。¦反向用基域嵌入稳定分裂域。
构造¦若 «L/F» 正规，选有限生成元 «\alpha_i»，每个最小多项式在 «L» 分裂。
关键推导¦将这些多项式相乘，根生成的扩域既含全部 «\alpha_i» 又包含于 «L»，故恰为 «L»。
结论¦反向，分裂域在每个基域嵌入下保持，因为嵌入置换根；利用嵌入延拓，任意不可约多项式在 L 的根的所有共轭也留在 L。
@@ galois-fundamental-theorem¦固定域定理把两种反序操作锁成互逆。¦abstract/artin-fixed-field-theorem=Artin 固定域定理
对子群 H 用 Artin 定理。¦对中间域 K 检查 L/K 仍 Galois。¦利用次数与固定域比较。
构造¦H⊂G 给 «[L:L^H]=|H|»，且 H 包含于 «\operatorname{Gal}(L/L^H)» 并已有同阶，故相等。
关键推导¦中间域 K 上，L 是有限可分分裂域，故 «|\operatorname{Gal}(L/K)|=[L:K]»。
结论¦固定域含 K，Artin 给同样次数，故固定域正为 K；两操作反序互逆。
@@ galois-normal-subgroup-criterion¦共轭子群对应固定域的像；限制自同构的核给商群。¦abstract/galois-fundamental-theorem=有限 Galois 对应
对 g 计算 «g(L^H)»。¦把正规翻译为每个同态保持 K。¦限制群同态的满射来自什么？
构造¦固定域比较给 «g(L^H)=L^{gHg^{-1}}»，由对应得 «H\triangleleft G» 等价于 g 保持中间域 K。
关键推导¦每个 F-嵌入 K 可延拓到 L 的 F-自同构，故保持 K 当且仅当 K/F 正规；可分性继承。
结论¦限制同态 «G\to\operatorname{Gal}(K/F)» 由延拓满射，核为 H，商群得证。
`);

AtlasLessonSupplements.registerProofs("abstract", String.raw`
@@ abstract-prop-1-11¦用同一个乘逆条件依次取出单位、逆和积。
先取相同元素¦再令首元为单位¦最后对逆元操作
起点¦子群显然非空且对乘逆封闭。反之取 «x\in H»，则 «xx^{-1}=e\in H»。
推导¦任取 «y\in H»，有 «ey^{-1}\in H»。
结论¦故 «x(y^{-1})^{-1}=xy\in H»，结合律继承自原群。
@@ abstract-prop-1-16¦把两个像相等转成一个元素落在核中。¦abstract/abstract-prop-1-13=群同态保持单位元和逆元
注意单位元的像¦构造商¦使用平凡性
起点¦单射时只有单位元可映到单位元。
推导¦反之若 «f(x)=f(y)»，则 «f(xy^{-1})=e'»。
结论¦核平凡给 «xy^{-1}=e»，故 «x=y»。
@@ abstract-prop-1-30¦把阶转化为整除的最小正解。
写幂等于单位¦约掉公因数¦找最小倍数
起点¦«(x^m)^k=e» 当且仅当 «n\mid mk»。
推导¦设 «d=(m,n)»，约去后因 «m/d,n/d» 互素，条件等价于 «n/d\mid k»。
结论¦最小正解即 «n/d»。
@@ abstract-prop-1-33¦公共代表元可代替任一原代表。
记公共元素¦利用子群封闭¦检查覆盖
起点¦若 «c=ah=bk» 且 «h,k\in H»，则 «hH=kH=H»。
推导¦故 «cH=aH=bH»。
结论¦每个 «a» 又属于 «aH»，不同陪集遂构成划分。
@@ abstract-prop-1-35¦数同一乘积有多少种表示。
固定一种分解¦比较第二种¦数每条纤维
起点¦若 «hk=h'k'»，则 «h^{-1}h'=kk'^{-1}=t\in H\cap K»。
推导¦反之每个交中元素给唯一分解 «(ht,t^{-1}k)»。
结论¦乘法满射每条纤维大小相同，故 «|H||K|=|HK||H\cap K|»。
@@ abstract-prop-1-36¦让第一个代表元的改变量穿过第二个因子。
写新代表元¦把改动移到右边¦利用共轭封闭
起点¦新代表元可写成 «an,bm»，其中 «n,m\in N»。
推导¦有 «anbm=ab(b^{-1}nb)m»。
结论¦正规性保证括号内属于 «N»，故积仍属于 «abN»。
@@ abstract-thm-1-2¦同态的纤维恰是核的陪集。¦abstract/abstract-thm-1-1=拉格朗日定理;abstract/abstract-prop-1-36=正规子群的陪集乘法良定义
先证核正规¦比较像和陪集¦核对运算
起点¦记 «K=\ker f»。«f(gkg^{-1})=e'» 对 «k\in K» 成立，故核正规。
推导¦«f(g)=f(h)» 等价于 «h^{-1}g\in K»，即 «gK=hK»，诱导映射良定义且双射到像。
结论¦陪集乘法使其保积。满射时像为目标，单射时核平凡，有限情形陪集计数给 «|G|=|K||\operatorname{im}f|»。
@@ abstract-thm-1-3¦把商映射限制到给定子群。¦abstract/abstract-thm-1-2=群同构第一定理
取自然投影¦找限制的核¦求像的原像
起点¦记 «\pi:G\to G/N»。«\pi^{-1}(\pi H)=HN» 是子群，其中 «N» 正规。
推导¦限制 «\pi|_H» 的核为 «H\cap N»，故在 «H» 中正规。
结论¦像为 «HN/N»，第一同构定理给出所需同构。
@@ abstract-thm-1-4¦从细商投到粗商。¦abstract/abstract-thm-1-2=群同构第一定理
写自然映射¦注意包含关系¦确定核
起点¦定义 «gM\mapsto gN»，因 «M\subseteq N» 良定义。
推导¦它是满同态，核为 «N/M»。
结论¦核正规，第一同构定理给 «(G/M)/(N/M)\cong G/N»。
@@ abstract-prop-1-45¦将能否通过作用相互到达写成等价关系。
考虑单位元¦用逆元返回¦复合两步
起点¦定义 «x\sim y» 当 «gx=y» 对某个 «g» 成立，单位元给自反性。
推导¦逆元给对称性，群乘法给传递性。
结论¦等价类正是轨道，故不同轨道两两不交且覆盖全集。
@@ abstract-prop-1-54¦在素域非零乘法群中计算阶。¦abstract/abstract-thm-1-1=拉格朗日定理
分是否为零¦确定群阶¦再乘原元素
起点¦若 «p\mid a»，两边均同余于零。
推导¦否则 «a» 的类在阶 «p-1» 的乘法群中，由拉格朗日定理其阶整除 «p-1»。
结论¦得 «a^{p-1}\equiv1\pmod p»，乘 «a» 即得通式。
@@ abstract-thm-1-5¦互素性正是进入单位群的条件。¦abstract/abstract-prop-1-53=模乘法单位的互素判据;abstract/abstract-thm-1-1=拉格朗日定理
转成剩余类¦确定单位群大小¦应用整除关系
起点¦«(a,n)=1» 保证模 «n» 的类可逆。
推导¦其所在单位群有 «\varphi(n)» 个元素。
结论¦元素阶整除群阶，故 «a^{\varphi(n)}\equiv1\pmod n»。
@@ abstract-thm-1-6¦逆元配对后只剩自逆元。
排成逆元对¦解自逆方程¦乘剩余项
起点¦素域中所有非零元素均有唯一逆元。
推导¦自逆元满足 «(x-1)(x+1)=0»，奇特征下恰为两个不同的 «\pm1»。
结论¦其余成对乘积为一，故总积为 «-1»。
@@ abstract-thm-2-1¦把具有相同像的元素归入同一个剩余类。¦abstract/abstract-prop-2-8=环同态的核为理想、像为子环
写差属于核¦验证双射¦逐项检查加乘
起点¦«K=\ker f» 为双边理想。«f(a)=f(b)» 等价于 «a-b\in K»。
推导¦故 «a+K\mapsto f(a)» 良定义并双射到像。
结论¦由 «f(a+b)=f(a)+f(b)» 及 «f(ab)=f(a)f(b)» 知保环运算。
@@ abstract-prop-2-18¦把单位分为分别属于两个理想的两项。¦abstract/abstract-prop-2-17=互素理想的单位和判别
先证积含于交¦分解一¦乘交中元素
起点¦每个 «ij» 都在两理想中，故 «IJ\subseteq I\cap J»。
推导¦互素给出 «1=a+b»，«a\in I,b\in J»。
结论¦对 «x\in I\cap J»，«x=ax+xb\in IJ»，得反向包含。
@@ abstract-prop-2-20¦商中积为零正好表示原积落在理想里。
先排除零环¦写零类¦翻译零因子
起点¦商环非零当且仅当理想真。
推导¦«\bar a\bar b=0» 等价于 «ab\in\mathfrak p»。
结论¦商中至少一个因子为零等价于 «a,b» 至少一个在该理想中，故两判据等价。
@@ abstract-prop-2-21¦把极大性写成每个非零剩余类都有逆。
取理想外的元素¦加上其主理想¦反向检查中间理想
起点¦若 «M» 极大，对 «a\notin M» 有 «M+(a)=R»。
推导¦写 «1=m+ra»，故商中 «\bar r» 为 «\bar a» 的逆，非零商为域。
结论¦反之若商是域，每个严格含 «M» 的理想含某 «a\notin M»，由商中可逆知含一，故必为全环。
@@ abstract-prop-2-31¦把理想包含翻译为生成元的整除。¦abstract/abstract-prop-2-37=整环中的素元素必不可约
取素生成元¦分解它¦排除严格中间理想
起点¦写非零素理想为 «(p)»，则 «p» 为素元从而不可约。
推导¦若 «(p)\subseteq(a)»，则 «p=ab»。
结论¦或 «a» 可逆使理想为全环，或 «b» 可逆使两理想相等，故极大。
@@ abstract-lemma-3-4¦最低次非零元迫使所有余式消失。¦abstract/abstract-lemma-3-3=多项式长除法
单列零理想¦选最低次元¦检查余式所属
起点¦零理想由零生成。非零理想 «I» 中取次数最低的非零 «g»。
推导¦对 «f\in I» 作除法 «f=qg+r»，则 «r\in I»。
结论¦如非零则次数更低，矛盾。故 «I=(g)»，而域上多项式环无零因子。
@@ abstract-prop-3-8¦两个独立变量的公因子与其生成理想不相容。
考察共同因子¦比较一次式¦把变量全置零
起点¦若 «(x_1,x_2)=(g)»，则 «g» 同时整除两个变量。
推导¦由总次数可加，非恒定的 «g» 只能同时是两个变量的常数倍，不可能。
结论¦故 «g» 是单位，但原理想中多项式均在原点为零，不能含一。
@@ abstract-prop-4-4¦合数特征会产生两个非零零因子。
假设可分解¦考察两个整数倍单位元¦将其相乘
起点¦正特征 «n» 是使 «n1=0» 的最小正数，且大于一。
推导¦若 «n=ab» 且 «1<a,b<n»，则 «a1,b1» 均非零。
结论¦它们的积却为零，违反域无零因子。
@@ abstract-prop-4-7¦素数整除全部中间二项式系数。
展开和的幂¦检查中间项¦用交换性处理乘积
起点¦对 «0<k<p»，二项式系数 «\binom pk» 的分子有因子 «p» 而分母没有。
推导¦在特征 «p» 中各中间项消失，故 «(a+b)^p=a^p+b^p»。
结论¦由交换性 «(ab)^p=a^pb^p» 且保持单位，故为环自同态。
@@ abstract-prop-4-15¦将塔中两层基两两相乘。
先展开上层¦再展开下层¦逆序检查无关
起点¦取 «F/E» 的基 «u_i» 与 «E/k» 的基 «v_j»。逐层展开得乘积 «u_iv_j» 张成 «F/k»。
推导¦若 «\sum_{i,j}a_{ij}u_iv_j=0»，按 «i» 分组得每个 «\sum_j a_{ij}v_j=0»。
结论¦再由下层无关知所有 «k» 中系数为零，计基数得乘法公式。
@@ abstract-lemma-4-11¦代入可约分解会产生更低次的零化多项式。
反设可约¦代入代数元¦利用无零因子
起点¦若最小多项式 «p=gh» 且两因子次数皆正，则均低于 «p»。
推导¦«g(a)h(a)=p(a)=0»，故某因子在 «a» 处为零。
结论¦将该因子首一化即与最小性矛盾。
@@ abstract-lemma-4-12¦对多项式代入同态取商。¦abstract/abstract-lemma-4-11=最小多项式一定不可约;abstract/abstract-thm-2-1=环同构第一定理
求代入映射的核¦识别商域¦判断像的最小性
起点¦代入 «a» 的核为 «(p)»，因为除以 «p» 后的余式若在 «a» 消失就必为零。
推导¦由不可约性和贝祖等式，商中每个非零类可逆。
结论¦故像 «E[a]» 已是含 «E,a» 的域，即 «E(a)»。第一同构定理给所求且常数不变。
@@ abstract-prop-4-24¦用根数限制群指数，并拼出达到指数的元素。¦abstract/abstract-lemma-4-19=域上多项式不同根的个数上界;abstract/abstract-thm-1-1=拉格朗日定理
取阶的最小公倍数¦分离不同素数幂¦使用根数上界
起点¦记所有元素阶的最小公倍数为 «m»，由拉格朗日它整除群阶。
推导¦对 «p^a\parallel m» 取阶含该幂的元素，取适当幂得阶 «p^a»。这些元素交换且阶两两互素，乘积阶为 «m»。
结论¦所有非零元素都是 «X^m-1» 的根，故群阶至多 «m»，从而等于 «m» 并由该乘积生成。
@@ order-p-squared-abelian¦中心非平凡使中心商群循环。¦abstract/finite-p-group-center=非平凡有限 p 群的中心非平凡
估计中心阶¦观察商群¦写出元素通式
起点¦由中心非平凡及拉格朗日，中心阶为 «p» 或 «p^2»。
推导¦故中心商群阶为 «p» 或一，都是循环群。
结论¦取生成元代表 «g»，每个元素形如 «g^kz» 且 «z» 为中心元，故两两交换。
@@ sylow-number-normalizer-index¦将 Sylow 子群看作共轭作用的点。¦abstract/sylow-second-theorem=第二 Sylow 定理;abstract/abstract-prop-1-47=轨道–稳定化子定理
选取共轭作用¦利用共轭性¦识别稳定化子
起点¦令 «G» 共轭作用于其 Sylow «p» 子群集合。
推导¦第二 Sylow 定理给出传递性，«P» 的轨道大小为 «n_p»。
结论¦稳定化子恰为 «N_G(P)»，由轨道稳定化子公式即得。
@@ hilbert-basis-theorem¦逐次检查固定次数的首项系数理想，用升链停住控制高次。
记录各次系数理想¦找稳定位置¦逐项消去最高次
起点¦对 «I\subseteq R[x]» 理想，取次数不超过 «n» 的成员的 «x^n» 系数构成理想 «J_n»，乘 «x» 得 «J_n\subseteq J_{n+1}»。
推导¦链在 «N» 后稳定。对 «0\le n\le N»，将 «J_n» 的有限生成元各提升至相应次数的 «I» 中多项式。
结论¦任取次数 «d» 的非零成员，用 «n=\min(d,N)» 的提升乘 «x^{d-n}» 的线性组合消首项，降次归纳即得有限生成。重复即可加有限个变量。
@@ derivative-tests-separable-polynomial¦在分裂域里，重根等价于函数与导数共享根。
提出线性因子¦代入导数¦用贝祖等式回到基域
起点¦写非零多项式 «f=(x-a)g»，则 «f'(a)=g(a)»。
推导¦故在分裂域中 «a» 为重根当且仅当 «f(a)=f'(a)=0»。
结论¦若基域中互素，贝祖等式排除共同根。若不互素，非常数公因子在分裂域有根，故有重根。
@@ finite-field-extension-cyclic¦数 Frobenius 幂的阶，再与域扩张次数比较。¦abstract/abstract-prop-4-23=有限域的每个元素满足相同的幂方程;abstract/abstract-lemma-4-19=域上多项式不同根的个数上界
检查是否固定基域¦利用有限域幂方程¦排除较短周期
起点¦«\sigma(x)=x^q» 是有限域的自同构，逐点固定 «\mathbb F_q»，且 «\sigma^n=1»。
推导¦若 «0<d<n» 且 «\sigma^d=1»，则 «X^{q^d}-X» 有 «q^n» 个根，矛盾。
结论¦故已有 «n» 个不同自同构，等于扩张次数，从而扩张 Galois 且群由 «\sigma» 生成。
`);

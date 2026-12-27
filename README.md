[![数学图志 · Math Atlas｜从小学到本科的互动数学图册，点击进入网站](.github/guide/cover.webp)](https://nuanyang-math.github.io/math-atlas/)

<p align="center">
  <strong><a href="https://nuanyang-math.github.io/math-atlas/">在线版</a></strong>　<a href="https://nuanyang-math.github.io/math-atlas/#levels">选课</a>　<a href="https://nuanyang-math.github.io/math-atlas/labs.html">实验室</a>　<a href="https://nuanyang-math.github.io/math-atlas/universe.html">星图</a>　<a href="https://nuanyang-math.github.io/math-atlas/explore.html">探索</a>　<a href="https://nuanyang-math.github.io/math-atlas/app.html">书架</a>
</p>

<p align="center">
  <strong>5,544</strong> 节课　·　<strong>27</strong> 个实验　·　<strong>10</strong> 节精讲<br>
  <strong>21</strong> 条思想主线　·　<strong>12,149</strong> 个星图节点
</p>

# 数学图志使用手册

把三角形的直角拖歪，勾股等式会怎样？在数学图志，你可以拖动顶点看面积怎样变，用四块三角形拼出证明，再沿星图从勾股定理走到希尔伯特空间。

**无需注册。** 学习记录保存在当前浏览器。源码公开，[原版和修改版均限非商业使用](#许可与反馈)。

| 想做什么 | 从这里开始 |
| --- | --- |
| 跟着教材学 | [按学段找课](#按学段找课) · [课页练习](#课页与练习) |
| 动手做实验 | [快速上手](#第一次实验) · [实验目录](#实验室与精讲) |
| 查知识联系 | [数学星图](#数学星图) · [主线与反例](#思想主线与反例) |
| 整理与备课 | [我的书架](#我的书架) · [投屏分享](#备课与分享) |
| 操作与排错 | [手机操作](#手机与快捷键) · [常见问题](#常见问题) |
| 运行与改进 | [本地开发](#本地运行与开发) · [许可反馈](#许可与反馈) |

## 第一次实验

**[打开勾股定理实验](https://nuanyang-math.github.io/math-atlas/labs.html?lab=pythagoras#lab-stage)**，观察两块黄色正方形的总面积何时等于蓝色正方形的面积。

1. 选「保持直角」，拖动底边右端或上方顶点。哪些面积变了？哪个等式一直成立？
2. 点「复位」，再选「解除直角」。保持底边长 4、高 3，把顶点移到竖轴两侧。先猜面积差的正负，再看图下方的计算。
3. 回到直角状态，切换「拼图 · 一个余方」和「拼图 · 两个余方」。两种拼法用了相同的四块三角形，剩下的面积为什么相等？

[![勾股实验实录。顶点从竖轴移到右侧，再移到左侧，面积差从零变正再变负。点击亲自拖动。](.github/guide/pythagoras.gif)](https://nuanyang-math.github.io/math-atlas/labs.html?lab=pythagoras#lab-stage)

**点击第一列就能复现对应状态。** 这里把底边左端当作原点，向右为正。黄色面积减去蓝色面积，记作 a² + b² − c²。

| 打开实验现场 | 底边左端的角 | 面积差 |
| --- | --- | ---: |
| [向左移 1](https://nuanyang-math.github.io/math-atlas/labs.html?lab=pythagoras&s=eyJuIjo0LCJjaG9pY2UiOiJmcmVlIiwiaGVpZ2h0IjozLCJvZmZzZXQiOi0xfQ#lab-stage) | 钝角 | 16 + 10 − 34 = −8 |
| [落在竖轴上](https://nuanyang-math.github.io/math-atlas/labs.html?lab=pythagoras&s=eyJuIjo0LCJjaG9pY2UiOiJmcmVlIiwiaGVpZ2h0IjozLCJvZmZzZXQiOjB9#lab-stage) | 直角 | 16 + 9 − 25 = 0 |
| [向右移 1](https://nuanyang-math.github.io/math-atlas/labs.html?lab=pythagoras&s=eyJuIjo0LCJjaG9pY2UiOiJmcmVlIiwiaGVpZ2h0IjozLCJvZmZzZXQiOjF9#lab-stage) | 锐角 | 16 + 10 − 18 = 8 |

<details>
<summary><strong>为什么正好差 8？展开看推导</strong></summary>

设移动的顶点为 (x, 3)，底边两端为 (0, 0) 和 (4, 0)。分别计算两条边的水平距离和竖直距离，得到 b² = x² + 9，c² = (4 − x)² + 9。因此

**a² + b² − c² = 16 + x² + 9 − [(4 − x)² + 9] = 8x。**

顶点向右移 1，差为 8。向左移 1，差为 −8。这一步用到了直角三角形的勾股定理，解释了移动产生的差值。要证明勾股定理本身，请比较两种拼图的剩余面积。

</details>

继续读 [勾股定理的推理](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#reason) → [把条件和结论交换](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-converse#definition) → [用坐标求距离](https://nuanyang-math.github.io/math-atlas/topic.html?book=hx1&id=coordinate-distance#definition)。

## 按学段找课

在 [首页](https://nuanyang-math.github.io/math-atlas/) 切换四个学段，可以先试分数面积、三角形顶角、圆锥截面和卡拉比–丘流形的演示。想系统学习，点「按学段选课」或下表中的学段名。

| 课程入口 | 课页 | 选课范围 |
| --- | ---: | --- |
| [小学](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary) | 514 | 一至六年级上下册、思维拓展 |
| [初中](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior) | 337 | 七至九年级上下册、中考核心思维模型与衔接 |
| [高中](https://nuanyang-math.github.io/math-atlas/courses.html?level=senior) | 308 | 必修、选择性必修、高考压轴方法与大学衔接 |
| [本科](https://nuanyang-math.github.io/math-atlas/courses.html) | 4,385 | 21 门课程，涵盖分析、代数、几何、概率统计、计算与优化等 |

**按教材查找**　先选学段，再从「教材与课程」选册次或课程。有「教材版本」时，可切换到相应目录，按主题找对应课页。不同版本可能指向同一节课。用「搜索本课程」查名称、编号或章节，再按学科方向、章节和类型缩小范围。

**按关键词查找**　点页首「搜索」或按 <kbd>Ctrl</kbd> + <kbd>K</kbd>。试试输入 `勾股 逆定理`，空格分开的词要同时匹配。用方向键选结果，按回车打开。想对比不同学段的同一概念，可到 [探索页搜索“极限”](https://nuanyang-math.github.io/math-atlas/explore.html?q=极限#search-title)，再筛学段和分支。

**整章复习**　打开 [八年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=j8b)，展开「第二十章 · 勾股定理」，再展开「本章核心定理」。对照两张卡上的条件和结论，点标题就能读原课。小学对应「本章核心规律」。用「收藏本章定理卡」或「收藏本章规律卡」把这一组留在书架。

<details>
<summary>展开中小学 26 册同步与拓展教材</summary>

**小学低年级**　[一年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p1a) · [一年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p1b) · [二年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p2a) · [二年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p2b)

**小学中年级**　[三年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p3a) · [三年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p3b) · [四年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p4a) · [四年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p4b)

**小学高年级**　[五年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p5a) · [五年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p5b) · [六年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p6a) · [六年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=p6b)

**初中**　[七年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=j7a) · [七年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=j7b) · [八年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=j8a) · [八年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=j8b) · [九年级上册](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=j9a) · [九年级下册](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=j9b)

**高中**　[必修第一册](https://nuanyang-math.github.io/math-atlas/courses.html?level=senior&book=h1) · [必修第二册](https://nuanyang-math.github.io/math-atlas/courses.html?level=senior&book=h2) · [选必第一册](https://nuanyang-math.github.io/math-atlas/courses.html?level=senior&book=hx1) · [选必第二册](https://nuanyang-math.github.io/math-atlas/courses.html?level=senior&book=hx2) · [选必第三册](https://nuanyang-math.github.io/math-atlas/courses.html?level=senior&book=hx3)

**拓展与衔接**　[小学思维拓展](https://nuanyang-math.github.io/math-atlas/courses.html?level=primary&book=px) · [中考核心思维模型与衔接](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=jx) · [高考压轴方法与大学衔接](https://nuanyang-math.github.io/math-atlas/courses.html?level=senior&book=hx4)

</details>

<details>
<summary>展开本科 21 门课程的直达目录</summary>

**分析**　[数学分析](https://nuanyang-math.github.io/math-atlas/courses.html?book=analysis) · [复变函数](https://nuanyang-math.github.io/math-atlas/courses.html?book=complex) · [实变函数与测度论](https://nuanyang-math.github.io/math-atlas/courses.html?book=real-analysis) · [泛函分析](https://nuanyang-math.github.io/math-atlas/courses.html?book=functional)

**代数与离散数学**　[高等代数学](https://nuanyang-math.github.io/math-atlas/courses.html?book=linear) · [抽象代数](https://nuanyang-math.github.io/math-atlas/courses.html?book=abstract) · [初等数论](https://nuanyang-math.github.io/math-atlas/courses.html?book=number) · [组合数学](https://nuanyang-math.github.io/math-atlas/courses.html?book=combinatorics) · [图论](https://nuanyang-math.github.io/math-atlas/courses.html?book=graph) · [数理逻辑](https://nuanyang-math.github.io/math-atlas/courses.html?book=logic)

**空间与变化**　[点集与代数拓扑](https://nuanyang-math.github.io/math-atlas/courses.html?book=topology) · [微分几何](https://nuanyang-math.github.io/math-atlas/courses.html?book=diff-geom) · [常微分方程](https://nuanyang-math.github.io/math-atlas/courses.html?book=ode) · [偏微分方程](https://nuanyang-math.github.io/math-atlas/courses.html?book=pde) · [动力系统](https://nuanyang-math.github.io/math-atlas/courses.html?book=dynamics)

**概率与统计**　[概率论](https://nuanyang-math.github.io/math-atlas/courses.html?book=probability) · [数理统计](https://nuanyang-math.github.io/math-atlas/courses.html?book=statistics) · [随机过程](https://nuanyang-math.github.io/math-atlas/courses.html?book=stochastic)

**计算与决策**　[数值分析](https://nuanyang-math.github.io/math-atlas/courses.html?book=numerical) · [最优化](https://nuanyang-math.github.io/math-atlas/courses.html?book=optimization) · [运筹学](https://nuanyang-math.github.io/math-atlas/courses.html?book=operations)

</details>

## 课页与练习

同一节课有三种读法。点下面的模式名，可以在勾股定理课页直接体验。

| 模式 | 适合什么时候用 | 建议操作 |
| --- | --- | --- |
| [速览](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem&mode=quick#definition) | 快速核对公式 | 找到正式表述，读「例子与边界」，圈出不能删的前提。 |
| [探索](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#experiment) | 第一次学 | 先写猜想，动手改变条件，记录与预想不同的地方。 |
| [研究](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem&mode=research#reason) | 追问为什么成立 | 逐步核对推理，在「开放研究」中尝试独立论证。 |

探索模式可以随时跳步。[问题引入](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#question) → [猜想与实验](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#experiment) → [定理陈述](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#definition) → [示范推理](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#reason) → [反例辨析](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#boundary) → [独立迁移](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#transfer)。

- **读条件**　在带「逐句查看条件」的课里，点某个词看它的作用，再回实验改变这个条件。定义课的第三步叫「正式定义」。
- **练推理**　遇到交互证明，先选下一步，卡住时再看一级、二级提示或完整证明。部分本科课另有分步证明，比如 [函数极限的唯一性](https://nuanyang-math.github.io/math-atlas/topic.html?book=analysis1&id=analysis1-3-2#reason)。读完「证明核心思路」，先自己想一遍，再点「查看分步证明」。
- **做练习**　在「独立迁移」写下解法，再展开「核对思路与答案」。例如 [勾股定理练习](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#transfer) 还有「三题分层练习」，填入答案点「核对」。答错可沿提示回看前置知识，三题全部通过后会在本机记录。
- **找上下文**　「本章课程」能切换前后课，「本章核心定理」能跳到同章结论。「知识脉络」区分了前置知识、后续延伸和正文提及。想腾出空间看图，可用「折叠目录」或「专注阅读」。

不同课页提供的实验、证明和练习各有侧重。想专门做实验，可从下方目录直接进入。

## 实验室与精讲

[互动实验室](https://nuanyang-math.github.io/math-atlas/labs.html) 共 37 项，含 **27 个交互实验** 和 **10 节实数完备性精讲**。选学段后，点「开始实验」或「进入精讲」。每幅图都有自己的操作提示。

| 学段 | 试一试 | 带着什么问题观察 |
| --- | --- | --- |
| 小学 | [等值分数](https://nuanyang-math.github.io/math-atlas/labs.html?lab=fraction#lab-stage) | 对齐两条纸带，点「再平分」。换成不平均分，只数块数还能判断哪段更长吗？ |
| 初中 | [三角形全等判定](https://nuanyang-math.github.io/math-atlas/labs.html?lab=congruence-ssa#lab-stage) | 固定两边和其中一边的对角，能摆出两个不同的三角形吗？ |
| 高中 | [一点处的导数](https://nuanyang-math.github.io/math-atlas/labs.html?lab=derivative#lab-stage) | 把基点放在 0，比较 x² 和绝对值函数。第二个点从左右靠近，斜率趋向同一个数吗？ |
| 本科 | [函数极限](https://nuanyang-math.github.io/math-atlas/labs.html?lab=limit#lab-stage) | 先选 ε，再调 δ，预测后点「用解析条件检验」。一个检验点通过，能保证区间内所有点都通过吗？ |

**对照与保存**　有「对照」时，先固定当前图，再改变一个量。用「撤销」「重做」回看变化。「复位」回到初始参数。想下次接着做，点「保存当前实验状态」。要让同学看到此刻的图，点「复制分享链接」。

<details>
<summary><strong>全部 27 个交互实验</strong>　按学段直达</summary>

**小学**　[单位一与分数单位](https://nuanyang-math.github.io/math-atlas/labs.html?lab=fraction#lab-stage) · [位值积木与进制打包台](https://nuanyang-math.github.io/math-atlas/labs.html?lab=place-value#lab-stage) · [图形割补与拉窗帘等积台](https://nuanyang-math.github.io/math-atlas/labs.html?lab=area-shearing#lab-stage) · [圆周率滚轮与化圆为方切片器](https://nuanyang-math.github.io/math-atlas/labs.html?lab=pi-wheel#lab-stage) · [鸡兔同笼抬脚替换天平](https://nuanyang-math.github.io/math-atlas/labs.html?lab=chicken-rabbit#lab-stage) · [正方体 11 种展开图 3D 折叠器](https://nuanyang-math.github.io/math-atlas/labs.html?lab=cube-nets#lab-stage) · [奇数平方与无穷割方台](https://nuanyang-math.github.io/math-atlas/labs.html?lab=figurate-numbers#lab-stage)

**初中**　[勾股定理](https://nuanyang-math.github.io/math-atlas/labs.html?lab=pythagoras#lab-stage) · [全等判定与 SSA](https://nuanyang-math.github.io/math-atlas/labs.html?lab=congruence-ssa#lab-stage) · [将军饮马对称折线最值台](https://nuanyang-math.github.io/math-atlas/labs.html?lab=horse-drinking#lab-stage) · [二次函数与根的联动](https://nuanyang-math.github.io/math-atlas/labs.html?lab=quadratic-abc#lab-stage) · [圆周角与定弦定角隐圆画板](https://nuanyang-math.github.io/math-atlas/labs.html?lab=inscribed-circle#lab-stage) · [绝对值距离与折线谷底](https://nuanyang-math.github.io/math-atlas/labs.html?lab=abs-distance#lab-stage) · [手拉手与半角旋转](https://nuanyang-math.github.io/math-atlas/labs.html?lab=hand-in-hand#lab-stage) · [反比例函数 k 面积不变性](https://nuanyang-math.github.io/math-atlas/labs.html?lab=inverse-area#lab-stage) · [频率估计概率大数模拟台](https://nuanyang-math.github.io/math-atlas/labs.html?lab=prob-convergence#lab-stage)

**高中**　[一点处的导数](https://nuanyang-math.github.io/math-atlas/labs.html?lab=derivative#lab-stage) · [单位圆与正余弦波形投影仪](https://nuanyang-math.github.io/math-atlas/labs.html?lab=unit-circle-wave#lab-stage) · [圆锥曲线统一定义与离心率变形机](https://nuanyang-math.github.io/math-atlas/labs.html?lab=conic-eccentricity#lab-stage) · [立体几何动态截面画板](https://nuanyang-math.github.io/math-atlas/labs.html?lab=solid-cross-section#lab-stage) · [导数极值反例与切线放缩](https://nuanyang-math.github.io/math-atlas/labs.html?lab=derivative-extrema#lab-stage) · [数列递推蛛网图与不动点台](https://nuanyang-math.github.io/math-atlas/labs.html?lab=sequence-cobweb#lab-stage) · [高尔顿板与二项逼近正态模拟台](https://nuanyang-math.github.io/math-atlas/labs.html?lab=galton-normal#lab-stage)

**本科**　[函数极限](https://nuanyang-math.github.io/math-atlas/labs.html?lab=limit#lab-stage) · [矩阵的特征值与特征向量](https://nuanyang-math.github.io/math-atlas/labs.html?lab=eigen#lab-stage) · [等价关系](https://nuanyang-math.github.io/math-atlas/labs.html?lab=relation#lab-stage) · [群](https://nuanyang-math.github.io/math-atlas/labs.html?lab=group#lab-stage)

</details>

<details>
<summary><strong>10 节实数完备性精讲</strong>　从最大元读到有限覆盖</summary>

**顺序与界**　[最大元](https://nuanyang-math.github.io/math-atlas/maximum.html) · [上界](https://nuanyang-math.github.io/math-atlas/upper-bound.html) · [上确界](https://nuanyang-math.github.io/math-atlas/supremum.html) · [确界原理](https://nuanyang-math.github.io/math-atlas/lesson.html)

**子列与区间**　[单调有界定理](https://nuanyang-math.github.io/math-atlas/monotone.html) · [闭区间套定理](https://nuanyang-math.github.io/math-atlas/nested.html) · [致密性定理](https://nuanyang-math.github.io/math-atlas/subsequence.html)

**收敛与覆盖**　[柯西列](https://nuanyang-math.github.io/math-atlas/cauchy-sequence.html) · [柯西收敛准则](https://nuanyang-math.github.io/math-atlas/cauchy.html) · [有限覆盖定理](https://nuanyang-math.github.io/math-atlas/covering.html)

建议先在「上确界」里区分集合中最大的元素和最小的上界，再到「确界原理」移动数轴上的候选上界。试着找一个超过候选值的集合元素。

</details>

## 数学星图

[打开星图全景](https://nuanyang-math.github.io/math-atlas/universe.html)　·　[定位勾股定理](https://nuanyang-math.github.io/math-atlas/universe.html?node=j8b%2Fpythagorean-theorem&view=local)　·　[直接点亮下面这条星路](https://nuanyang-math.github.io/math-atlas/universe.html?route=%5B%22j8b%2Fpythagorean-theorem%22%2C%22hx1%2Fcoordinate-distance%22%2C%22hx1%2Fspace-vector%22%2C%22linear%2Flin-d-3-3-1%22%2C%22functional%2Fhilbert%22%5D)

[![数学星图中点亮的五站路线，从勾股定理、两点间的距离公式、空间向量、线性空间到希尔伯特空间](.github/guide/path.webp)](https://nuanyang-math.github.io/math-atlas/universe.html?route=%5B%22j8b%2Fpythagorean-theorem%22%2C%22hx1%2Fcoordinate-distance%22%2C%22hx1%2Fspace-vector%22%2C%22linear%2Flin-d-3-3-1%22%2C%22functional%2Fhilbert%22%5D)

**读一个节点**　在星图左上角输入中文名、英文名或别名搜索，或通过「目录」和「学段 / 年级」定位。单击节点，相关连线变亮，其他连线淡出。详情里可看所属主线、陈述和关联知识。想读完整课程，点「进入课页」。全景按缩放层级显示节点，示例、反例和研究方向也计入节点总数。部分研究方向只提供简介和衔接线索。

**逐层展开**　在详情的「下级分支」中点某一项旁的「显示」或「展开」，也可「全部展开」。点「折叠」收回该支。点「局部关系」聚焦附近的知识，点「返回全景」重新看全图。

**规划路线**　打开「路径」，选预设「勾股 → 希尔伯特空间」。自己选路线时，从候选项选定起点和终点，或在两颗星的详情中分别点「设为起点」「设为终点」，再点「查找并点亮路径」。首次规划要加载各册知识数据，看到「正在规划路径…」时请稍候。阅读每一步的说明，点「点亮到星图」或「保存此星路」。

> 这条路上，勾股定理给出了求坐标距离的办法。把空间向量的加法与数乘抽象出来，就有了线性空间。再赋予内积，就能定义相应的长度与正交。若这个空间关于内积诱导的距离完备，就称为希尔伯特空间。读连线时请区分应用、推广和逻辑推出。

**漫游导览**　有「查看未来进化链」的节点可以向后追踪。从左下角「漫游导览」选择一条路线，星图会逐站讲解。可暂停、切换上一站或下一站，随时退出。右下角「图例」解释符号，「导出」可生成 PNG 星图名片。

<details>
<summary><strong>8 条漫游导览</strong>　点击路线自动出发</summary>

**先看全貌**　[数学十大陆](https://nuanyang-math.github.io/math-atlas/universe.html?tour=4)

**从中小学出发**　[一块蛋糕切出的微积分与数论](https://nuanyang-math.github.io/math-atlas/universe.html?tour=5) · [从将军饮马、隐圆到现代变换群](https://nuanyang-math.github.io/math-atlas/universe.html?tour=6) · [函数、圆锥曲线与导数的星图密码](https://nuanyang-math.github.io/math-atlas/universe.html?tour=7)

**追踪一个概念**　[数系扩张史](https://nuanyang-math.github.io/math-atlas/universe.html?tour=0) · [勾股到弯曲宇宙](https://nuanyang-math.github.io/math-atlas/universe.html?tour=1) · [微积分两把钥匙](https://nuanyang-math.github.io/math-atlas/universe.html?tour=2) · [实数完备性](https://nuanyang-math.github.io/math-atlas/universe.html?tour=3)

</details>

## 思想主线与反例

[探索页](https://nuanyang-math.github.io/math-atlas/explore.html) 适合顺着一个问题跨学段读。比如，整数除不尽时怎么办？开平方时又会遇到什么新困难？

**跟着问题走**　打开 [数系扩张](https://nuanyang-math.github.io/math-atlas/explore.html?trail=数系扩张&node=p5b%2Ffraction-as-division#network)，依次选「分数与除法」「有理数」「平方根」「复数」。每一站都可以在下方看局部关系。点「收藏主线」保存整条路线，点「在数学星图中查看」查看当前知识点的空间位置。

<details>
<summary><strong>全部 21 条数学思想主线</strong>　选一条，从第一站出发</summary>

**数与结构**　[数系扩张](https://nuanyang-math.github.io/math-atlas/explore.html?trail=数系扩张&node=p5b%2Ffraction-as-division#network) · [分物与数论](https://nuanyang-math.github.io/math-atlas/explore.html?trail=分物与数论&node=p4a%2Fplace-value-blocks#network) · [等价与分类](https://nuanyang-math.github.io/math-atlas/explore.html?trail=等价与分类&node=p2a%2Fclassification#network) · [抽象与结构](https://nuanyang-math.github.io/math-atlas/explore.html?trail=抽象与结构&node=j7a%2Frational-numbers#network)

**变化与逼近**　[无限与极限](https://nuanyang-math.github.io/math-atlas/explore.html?trail=无限与极限&node=p4a%2Fbase-ten-counting#network) · [变化与微分](https://nuanyang-math.github.io/math-atlas/explore.html?trail=变化与微分&node=p6b%2Fdirect-proportion#network) · [累积与积分](https://nuanyang-math.github.io/math-atlas/explore.html?trail=累积与积分&node=p3b%2Farea#network) · [逼近与误差](https://nuanyang-math.github.io/math-atlas/explore.html?trail=逼近与误差&node=j7a%2Fabsolute-value#network) · [函数变化与极值](https://nuanyang-math.github.io/math-atlas/explore.html?trail=函数变化与极值&node=px%2Fodd-squares-and-infinite-halving#network)

**空间与变换**　[空间与维度](https://nuanyang-math.github.io/math-atlas/explore.html?trail=空间与维度&node=j7b%2Fcoordinate-system#network) · [对称与变换](https://nuanyang-math.github.io/math-atlas/explore.html?trail=对称与变换&node=p3b%2Faxis-symmetry#network) · [变换与对称群](https://nuanyang-math.github.io/math-atlas/explore.html?trail=变换与对称群&node=p5b%2Fcube-eleven-nets#network) · [不变量](https://nuanyang-math.github.io/math-atlas/explore.html?trail=不变量&node=p5b%2Funit-whole-and-fraction-unit#network) · [面积与积分](https://nuanyang-math.github.io/math-atlas/explore.html?trail=面积与积分&node=p5a%2Fparallel-area-shearing#network)

**证明与方法**　[局部与整体](https://nuanyang-math.github.io/math-atlas/explore.html?trail=局部与整体&node=j9a%2Fquadratic-function#network) · [离散与连续](https://nuanyang-math.github.io/math-atlas/explore.html?trail=离散与连续&node=hx2%2Fsequence#network) · [存在性与唯一性](https://nuanyang-math.github.io/math-atlas/explore.html?trail=存在性与唯一性&node=j8b%2Fpythagorean-theorem#network) · [公理化与形式化](https://nuanyang-math.github.io/math-atlas/explore.html?trail=公理化与形式化&node=hx2%2Fmathematical-induction#network)

**随机与决策**　[随机与确定性](https://nuanyang-math.github.io/math-atlas/explore.html?trail=随机与确定性&node=p5a%2Fcertain-impossible-possible#network) · [直觉与随机世界](https://nuanyang-math.github.io/math-atlas/explore.html?trail=直觉与随机世界&node=p5a%2Fgambler-fallacy-independent-trials#network) · [距离与优化](https://nuanyang-math.github.io/math-atlas/explore.html?trail=距离与优化&node=j7a%2Fabsolute-value-distance-min#network)

</details>

**查局部关系**　在「查看知识点的局部关系」里输入名称，选中结果，再按学段、分支或关系过滤。只想补基础，就先找前置知识。正文提及一个术语，并不意味着必须先学完它。

**用反例检验猜想**　打开 [全站反例库](https://nuanyang-math.github.io/math-atlas/explore.html#counterexamples)，按关键词、学段或「非零前提」「逆命题」「连续与可导」等条件筛选。这里收录了课页里的反例和易错提醒。进入课页后，试着只改一个条件让原命题失效，再点「加入反例本」留待复习。

## 我的书架

[打开我的书架](https://nuanyang-math.github.io/math-atlas/app.html)。要找回一项内容，先看当时按的是哪个按钮。

| 当时的操作 | 到哪里找 |
| --- | --- |
| 在课页点「收藏」，或在目录收藏一章的卡片 | [我的收藏](https://nuanyang-math.github.io/math-atlas/app.html#saved)，展开章标题可逐条回看 |
| 点「加入反例本」 | [反例本](https://nuanyang-math.github.io/math-atlas/app.html#boundary)，回到原课的条件辨析 |
| 「收藏节点」「保存此星路」「收藏主线」 | [星图与主线](https://nuanyang-math.github.io/math-atlas/app.html#paths)，分别保存一个点、一段路径、一条主题路线 |
| 点「保存当前实验状态」 | [已存实验](https://nuanyang-math.github.io/math-atlas/app.html#labs)，点实验名恢复，也可在实验中点「载入已存状态」 |
| 写下猜想、迁移练习或「我的探索笔记」 | [探索笔记](https://nuanyang-math.github.io/math-atlas/app.html#notes)，按课页汇总 |
| 读过一节课，没来得及收藏 | [最近浏览](https://nuanyang-math.github.io/math-atlas/app.html#recent)，保留最近 16 节课 |

> [!IMPORTANT]
> 记录保存在当前设备、当前浏览器的本站存储中。换浏览器、换设备或改用本地预览，记录不会自动同步。清除站点数据会清空记录。重要笔记请另存，想跨设备接着做实验请保留带参数的分享链接。

## 备课与分享

以一节「勾股定理」为例，可以这样准备一次非商业教学演示。

1. **课前准备**　从 [章节目录](https://nuanyang-math.github.io/math-atlas/courses.html?level=junior&book=j8b) 展开勾股定理一章，在定理卡旁点「导出讲义」，得到本章核心结论的合集。只需一节时，用 [课页](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem) 顶部的同名菜单。
2. **课堂投屏**　[直接打开全屏演示](https://nuanyang-math.github.io/math-atlas/labs.html?lab=pythagoras&present=1#lab-stage)，或在实验下方点「全屏演示」。让大家先预测移到左边的结果，再拖动顶点。按 <kbd>Esc</kbd> 退出。
3. **课后复现**　改好参数后点「复制分享链接」。若浏览器拒绝剪贴板权限，看到参数已写入地址栏的提示后，直接复制网址。只想分享题目，可发 [独立迁移](https://nuanyang-math.github.io/math-atlas/topic.html?book=j8b&id=pythagorean-theorem#transfer) 的链接。

讲义有 **Markdown（.md）** 和 **LaTeX（.tex）** 两种格式，包含陈述、示范、反例与适用条件，有配套证明时也会附上。前者方便编辑，后者可在装有 `ctex` 的环境中用 XeLaTeX 编译为 PDF。导出讲义不会备份个人笔记。

## 手机与快捷键

[![手机实测，从左至右为首页、正方体展开图实验和勾股定理的星图详情](.github/guide/mobile.png)](https://nuanyang-math.github.io/math-atlas/)

手机上从右上角菜单切换页面。可在页首或菜单切换深浅色，星图有独立的配色开关。按图从左到右试试 [首页演示](https://nuanyang-math.github.io/math-atlas/)、[正方体展开图](https://nuanyang-math.github.io/math-atlas/labs.html?lab=cube-nets#lab-stage) 和 [星图详情](https://nuanyang-math.github.io/math-atlas/universe.html?node=j8b%2Fpythagorean-theorem&view=local)。在星图上单指拖动旋转，双指平移或缩放。竖屏时从底部读详情。遇到宽画布，有「横屏放大」时可点开大图，操作后点「收起」。

| 场景 | 鼠标与键盘 |
| --- | --- |
| 全站搜索 | <kbd>Ctrl</kbd> + <kbd>K</kbd>，Mac 用 <kbd>⌘</kbd> + <kbd>K</kbd>。上下键选择，回车打开，<kbd>Esc</kbd> 关闭 |
| 星图视角 | 左键拖动旋转，右键拖动或按住 <kbd>Shift</kbd> 拖动平移，滚轮缩放 |
| 星图聚焦 | 单击看详情，双击聚焦，在空白处右击取消聚焦 |
| 键盘操作星图 | 先点击画布，方向键平移，<kbd>Shift</kbd> + 方向键旋转，<kbd>+</kbd> / <kbd>−</kbd> 缩放，<kbd>0</kbd> 复位视角 |

## 常见问题

<details>
<summary>顶点只能沿一条线移动，如何解除约束？</summary>

先看图上的约束提示。勾股实验在「保持直角」下把顶点限制在竖轴上。选「解除直角」即可改变横向偏移。部分实验的数值框还能精确输入参数。遇到退化或越界的情况，点「复位」后逐次改变一个量。

</details>

<details>
<summary>星图没有出现，或搜不到两点间的路，怎么办？</summary>

星图优先使用 WebGL 2，也有 Canvas 备用渲染。可先在新版浏览器中检查硬件加速，刷新后再试。图能显示但找不到节点时，检查学段、年级和目录筛选，必要时「重置筛选」并「返回全景」。找不到路线只说明当前记录的关系未能连出这条路径，仍可查看单个节点或 [文字版局部关系](https://nuanyang-math.github.io/math-atlas/explore.html#network)。

</details>

<details>
<summary>为什么分享出去的实验是初始状态？为什么书架是空的？</summary>

普通实验网址打开默认参数。改图之后重新点「复制分享链接」，发送完整网址，保留其中的 `s=` 参数。它只带实验参数，同学看不到你的书架。若自己的记录消失，请检查是否换了浏览器、浏览器配置、网址或使用了无痕窗口。

</details>

<details>
<summary>下载源码后双击页面，为什么搜索或星图不工作？</summary>

页面要通过 HTTP 读取索引和星图数据。直接用 [在线版](https://nuanyang-math.github.io/math-atlas/)，或按下方步骤启动本地预览。

</details>

## 本地运行与开发

只想学习，直接打开 [数学图志](https://nuanyang-math.github.io/math-atlas/) 即可。想在自己的电脑上运行，安装 Git 和 Python 3 后执行以下命令。

```sh
git clone https://github.com/nuanyang-math/math-atlas.git
cd math-atlas
python serve_preview.py
```

打开 [本地预览](http://127.0.0.1:8744/)。如端口已被占用，运行 `python serve_preview.py --port 8745` 并打开终端输出的网址。按 <kbd>Ctrl</kbd> + <kbd>C</kbd> 停止服务。

<details>
<summary><strong>维护者指南</strong>　源码位置、索引重建、自动检查与发布</summary>

本站使用原生 HTML、CSS 和 JavaScript。先从最新的 `main` 创建主题分支。修改课页时请保留既有条目 ID，星图、思想主线、收藏和分享链接都依赖这些 ID。

| 要改什么 | 从哪里看 |
| --- | --- |
| 网页与交互 | [页面](src/pages/) · [样式](src/styles/) · [浏览器脚本](src/js/) |
| 图标与视觉素材 | [站点图标和清单](src/static/) · [插画与纹理](assets/) |
| 知识内容与解析 | [教材条目](library/textbooks/) · [数据解析](library/books.js) |
| 找课与阅读 | [课程目录](library/catalog.js) · [本章定理](library/chapter-theorems.js) · [课页](library/topic.js) |
| 实验、笔记与导出 | [实验入口](library/study-data.js) · [学习交互](library/study.js) · [本地记录](library/study-state.js) · [讲义导出](library/export-notes.js) |
| 关联与星图 | [思想主线与局部关系](library/discovery.js) · [星图模型](library/universe-model.js) · [三维渲染](library/universe-canvas.js) |

本地预览和发布构建共用[路径映射](scripts/site-layout.json)。例如，编辑 `src/pages/courses.html` 后，在预览服务中打开 `/courses.html` 即可。站内链接和资源引用继续使用发布后的相对路径。

使用 Node.js 24，无需另装前端依赖。知识节点或关系有变动时，先运行 `npm run build:sky`。课程、实验或路径变动后，运行 `npm run build:data` 更新搜索和引用索引。随后执行校验与构建。

```sh
npm run check
npm run build
npm run check:public
```

- 浏览器回归需要 Python、Playwright 和 Chrome。启动本地预览，另开终端运行 `python .atlas-book-check/public-site-browser.py` 和 `python .atlas-book-check/mobile-browser.py`。
- 自建站点时，构建和公开页面检查要使用相同的 `SITE_ORIGIN`，包含实际项目子路径。静态发布目录为 `dist/`。
- 拉取请求请附改动说明和验证结果。[GitHub Actions](.github/workflows/pages.yml) 会检查教材、实验、星图和静态页面。合入 `main` 并通过检查后自动发布到 GitHub Pages。请勿提交私人教材、学习记录或本地测试产物。

</details>

## 许可与反馈

**源码公开，限非商业使用。** 欢迎个人自学、非营利性教学、非商业研究和分享。未经相关权利人事先书面授权，原版、修改版及衍生作品均不得用于收费课程、商业培训、广告变现或其他商业用途。

分享时请保留「数学图志（Math Atlas）」署名、[原项目链接](https://github.com/nuanyang-math/math-atlas)、版权声明、[非商业共享许可全文](LICENSE.txt) 和 [第三方声明](NOTICE.txt)。发布修改版须注明主要改动并继续遵守非商业条件。MathJax 保留其 [Apache 2.0 许可](vendor/mathjax/LICENSE)。

发现公式、前提或交互有误，欢迎 [提交问题](https://github.com/nuanyang-math/math-atlas/issues)。请附上具体页面链接、复现步骤、实际结果和预期结果。数学问题如有反例，也请一并说明。

[回到手册目录](#数学图志使用手册)　·　[打开数学图志](https://nuanyang-math.github.io/math-atlas/)

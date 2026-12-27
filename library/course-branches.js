(() => {
  "use strict";

  const names={
    analysis:"分析",algebra:"代数",geometry:"几何",topology:"拓扑",
    number:"数论",discrete:"组合与图论",probability:"概率论",statistics:"数理统计",
    logic:"数理逻辑",dynamics:"微分方程与动力系统",numerical:"数值分析",optimization:"优化"
  };
  const primaryNames={
    number:"数与运算",algebra:"算式与关系",geometry:"图形与测量",discrete:"分组与计数",
    analysis:"变化与规律",statistics:"数据整理",probability:"可能性",logic:"条件与判断"
  };
  const displayName=(branch,level)=>level==="primary"?(primaryNames[branch]||names[branch]):names[branch];
  const home={analysis1:"analysis",analysis2:"analysis",linear:"algebra",abstract:"algebra",
    functional:"analysis",complex:"analysis",ode:"dynamics"};
  const setLogic=new Set([
    "analysis1-1-1","analysis1-1-2","analysis1-1-4","analysis1-1-5","analysis1-1-9",
    "analysis1-1-10","analysis1-1-11","analysis1-1-12","analysis1-1-25","analysis1-1-26","analysis1-1-28"
  ]);
  const extraGeometry=new Set([
    "lin-d-19-0","lin-d-25-1","lin-d-8-1-1","lin-d-156-258","lin-d-4-4-1","metric","metric-ball","metric-closed-ball",
    "metric-sphere","norm","normed-space","u14-planar-connected","u14-multiply-connected",
    "simply-connected-complex","connectivity-order","complex-roots-of-unity","nth-roots",
    "liouville-conformal","u12-least-squares","d14-5-1","d14-5-2","riemann-sphere",
    "d12-1-2","t12-1-1","coordinate-decomposition","abstract-prop-1-14"
  ]);
  const extraTopology=new Set([
    "u14-planar-connected","u14-multiply-connected","d14-extra-32","complex-domain",
    "metric","metric-ball","metric-closed-ball","metric-sphere","t11-1-9","planar-holomorphic-equivalence",
    "circular-homogeneous-equivalence","multi-holomorphic-equivalence"
  ]);
  const topologyTerms=/拓扑|同胚|同伦|单连通|多连通|连通集|连通域|连通区域|连通分支|边界点|边界对应|^边界$|紧性|紧集|紧致|列紧|紧算子|开覆盖|子覆盖|闭集套|闭球套|邻域|内点|外点|极限点|聚点|孤立点|^开集|^闭集|开闭集|稠密集|疏集|^闭包|^可分空间|开球|闭球|球面是闭集|完备化/;
  const geometryTerms=/几何意义|解析几何|平面几何|空间几何|欧氏空间|欧氏内积|Euclid 空间|曲率|参数曲线|参数曲面|曲面的参数|平面曲线|空间曲线|曲线的弧长|曲线之间的面积|弧长公式|曲面积分|曲面.*面积|旋转体|切平面|切线与法线|切线与法平面|空间.*方向|曲面.*法向|曲面.*定向|^定向|有向曲|有向面积|有向体积|向量场|速度场|法向量|向量积|三重积|夹角|几何重数|正交投影|正交分解|直和分解|几何解|^内积|^[实复]内积空间|正定二次型|^二次型$|正交变换|酉变换|等距|保角|分式线性|球极投影|^单位球|^范数等价|^单位根|三角不等式|曲线积分|通量|旋度/;
  const numberTerms=/整数同余|模整数|整数理想|整数环|整数值范数|整数的|模素数|模乘法单位|模乘法形成|^同余|同余方程|中国剩余|素数阶|^素数|^最大公因数|^最小公倍数|贝祖|裴蜀|^整除|整数.*整除|唯一分解整环|欧几里得整环|辗转相除|算术基本|标准剩余类|原根|费马小定理|威尔逊定理|素数幂|^有理整数/;
  const discreteTerms=/置换|^排列的|奇排列|偶排列|^逆序|^图论|^二项式定理$|^组合数|有限集|可列集|可列性|可数集|轨道与稳定化|轨道.*稳定化子|群作用|阶数.*计数/;
  const numericalTerms=/牛顿迭代|牛顿法|牛顿[–—-]科特斯|二分法|方程的数值近似|不动点迭代|逐次逼近|逐次积分|第.*次逼近|皮卡迭代|截断误差|^拉格朗日插值|插值多项式|插值基函数|梯形求积|辛普森|^数值积分|等间隔数值抽样|离散傅里叶|快速傅里叶|循环卷积/;
  const optimizationTerms=/最小二乘|最佳逼近|最优逼近|局部极大值|多元函数的局部极值|^极值点判定|^条件极值|等式约束下的极值|内点取得极值|主子式判定极值|^拉格朗日乘数|平面等周不等式/;

  function forLesson(source, entry, sourceIndex) {
    if (AtlasBooks.info[source]?.textbook) {
      return [...new Set(entry.views||[AtlasBooks.info[source].direction])];
    }
    const tags=new Set([home[source],...(entry.views || [])]);
    const title=entry.title;
    const id=entry.id;
    if (setLogic.has(id)) tags.add("logic");
    if (topologyTerms.test(title)||extraTopology.has(id)||
      (source==="analysis2"&&sourceIndex===2&&/有界性|一致连续|最值/.test(title))) tags.add("topology");
    if (extraGeometry.has(id)||geometryTerms.test(title)) tags.add("geometry");
    if ((numberTerms.test(title)&&["abstract","analysis1"].includes(source))||
        ["abstract-def-2-21","abstract-prop-1-53"].includes(id)) tags.add("number");
    if (discreteTerms.test(title)&&["abstract","linear","analysis1","analysis2"].includes(source)) tags.add("discrete");
    if (numericalTerms.test(title)||id==="picard-linear") tags.add("numerical");
    if (optimizationTerms.test(title)||id==="u12-7-lagrange") tags.add("optimization");
    if (id==="analysis1-7-71") tags.add("probability");
    if (id==="u12-least-squares") tags.add("statistics");
    if (source==="ode"&&/微分方程的解|初值|解的存在|解的唯一|利普希茨|积分方程|连续依赖|皮卡|^常系数系统解|李亚普诺夫/.test(title)) tags.add("analysis");
    if ((source==="ode"&&(/基解矩阵|转移矩阵|特征方程|特征模态|特征根|特征向量|若尔当|行列式|矩阵指数/.test(title)||id==="linear-factor"))||
        (source==="complex"&&/单位根|复数.*方根|复数域|保圆周的莫比乌斯群|复数的共轭|域的自同构/.test(title))||
        (source==="functional"&&/线性算子$|线性泛函$|预解算子|算子.*代数|线性无关|维数|伴随算子|特征值/.test(title))||
        ["t13-extra-41","t13-extra-42","t14-extra-17"].includes(id)) tags.add("algebra");
    return [...tags];
  }

  window.AtlasBranches={names,forLesson,displayName};
})();

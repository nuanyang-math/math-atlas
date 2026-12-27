(() => {
  "use strict";
  const {info}=AtlasBooks;
  function volumes(stage,table,names) {
    return Object.fromEntries(table.map((row,i)=>{
      const [id,sections]=row;
      return [id,{name:names?.[i]??info[id].name,chapters:sections.split(";").map(chapter=>{
        const [title,refs]=chapter.split("=");
        return {title,refs:(refs??title).split(" ")};
      })}];
    }));
  }
  const notes={
    pep:["人教版（默认）","https://basic.smartedu.cn/tchMaterial"],
    bnu:["北师大版","https://math0.bnu.edu.cn/~jgbao/rencaipeiyang/jcjj2019.pdf"],
    sj:["苏教版","https://www.suzhou.gov.cn/szsrmzf/mszx/202601/5931d47cb60a4d5895127d07b3016cad.shtml"],
    zj:["浙教版","https://www.51jiaoxi.com/books/10437/"],
    sh:["沪教版","https://www.shanghai.gov.cn/gwk/search/content/bb522c1b161b441281dba8bfe9296b36"],
    pepb:["人教 B 版","https://www.pep.com.cn/gzsxb/"]
  };

  const map={
    pep:{},
    bnu:{
      primary:volumes("primary",[
        ["p1a","生活中的数=p1a/count-objects p1a/pair-and-compare p1a/count-order-invariance p1a/numbers-to-five p1a/zero p1a/ordinal-number p1a/comparing-numbers p1a/numbers-six-to-ten;5以内数加与减=p1a/split-within-five p1a/addition-meaning p1a/subtraction-meaning p1a/add-or-remove-zero;整理与分类=p2a:1;10以内数加与减=p1a:3;有趣的立体图形=p1a:4"],
        ["p1b","20以内数与加法=p1a:5 p1a:6;图形大变身与平面图形=p1b:1;20以内数与减法=p1b:2;100以内数的认识=p1b:3;100以内数加与减=p1b:4"],
        ["p2a","100以内数加与减=p1b:5 p1b:6;测量=p2a:5;数一数与乘法=p2a:2;乘法口诀=p2a:7;分一分与除法=p2a:3;图形的运动=p3b:1"],
        ["p2b","100以内数加与减=p1b:4 p1b:5;图形大变身=p1b:1 p3b:1;除法=p2a:3 p2b:2;生活中的大数=p2b:4 p4a:1;大数加与减=p2b:5;分类=p2a:1"],
        ["p3a","混合运算=p3a:2;测量=p3a:3;大数加与减=p2b:5;生活中的空间与认识图形=p3a:1 p3a:7;乘除法的应用=p3a:5 p2b:3;认识小数=p3b:7;调查与记录=p3b:5"],
        ["p3b","整数乘法=p4a:4;图形的运动=p3b:1;周长=p3b:3;整数除法=p3b:2;关系与规律=p4a:5;数据的整理与表示=p3b:5 p4a:7"],
        ["p4a","认识更大的数=p4a:1 p4a:2;线与角=p3a:7 p4a:3;整数乘法=p4a:4;运算律=p4b:3;图形的奥秘=p4a:6 p5a:7;运用数量关系解决问题=p4a:5;数据的表示和分析=p4a:7"],
        ["p4b","小数的意义与加减法=p4b:4 p4b:6;三角形和四边形=p4b:5 p4a:6;小数乘法=p5a:2;观察物体=p4b:2;认识方程=p5a:5;数据的表示和分析=p4b:8"],
        ["p5a","小数的再认识和加减法=p4b:4 p4b:6;三角形的再认识=p4b:5;小数乘法=p5a:2;用字母表示=p5a:5;多边形的面积=p5a:6;位置与运动=p6a:1 p5a:4;倍数与因数=p5b:2;可能性=p5a:8"],
        ["p5b","分数加减法=p5b:5 p5b:8;长方体=p5b:3 p5b:4;分数乘法与除法=p6a:2 p6a:3;确定位置=p6a:1;用方程解决问题=p5a:5;数据的表示和分析=p5b:9"],
        ["p6a","分数除法与应用=p6a:3 p6a/compare-sport-rates;圆=p6a:5;用字母表示=p5a:5;比的认识=p6b/ratio-and-value p6b/ratio-reduction p6b/divide-in-a-given-ratio;百分数的认识与应用=p6a:7 p6b:2;观察物体=p5b:1;数据的表示和分析=p5b:9"],
        ["p6b","圆柱与圆锥=p6b:4;比例=p6b/ratio-and-value p6b/ratio-reduction p6b/proportion p6b/proportion-property p6b/solve-proportions p6b/map-scale p6b/use-a-map-scale p6b/scale-plane-figures;图形的运动=p5b:6;正比例与反比例=p6b/direct-proportion p6b/inverse-proportion p6b/test-proportionality p6b/recognize-direct-inverse-proportions"]
      ]),
      junior:volumes("junior",[
        ["j7a","丰富的图形世界=j7a/solid-plane-figures j9b:4;有理数及其运算=j7a:1 j7a:2;整式及其加减=j7a:3 j7a:4;基本平面图形=j7a:6;一元一次方程=j7a:5;数据的收集与整理=j7b:6"],
        ["j7b","整式的乘除=j8a:4;相交线与平行线=j7b:1;变量之间的关系=j8b:4;三角形=j8a:1 j8a:2;生活中的轴对称=j8a:3;概率初步=j9a:6"],
        ["j8a","勾股定理=j8b:2;实数=j7b:2 j8b:1;位置与坐标=j7b:3;一次函数=j8b:5;二元一次方程组=j7b:4;数据的分析=j8b:6;平行线的证明=j7b/proposition j7b/theorem j7b/parallel-postulate j7b/transversal-angle-pairs j7b/parallel-criteria j7b/parallel-properties"],
        ["j8b","三角形的证明=j8a:1 j8a:2 j8a:3;一元一次不等式与组=j7b:5;图形的平移与旋转=j7b/translation j9a:3;因式分解=j8a:5;分式与分式方程=j8a:6;平行四边形=j8b:3"],
        ["j9a","特殊平行四边形=j8b/rectangle j8b/rectangle-diagonals j8b/rectangle-diagonal-criterion j8b/rectangle-three-right-angles j8b/rhombus j8b/rhombus-diagonals j8b/rhombus-diagonal-criterion j8b/square j8b/square-diagonal-properties j8b/square-diagonal-criterion;一元二次方程=j9a:1;概率的进一步认识=j9a:6;图形的相似=j9b:2;投影与视图=j9b:4;反比例函数=j9b:1"],
        ["j9b","直角三角形的边角关系=j9b:3;二次函数=j9a:2;圆=j9a:4 j9a:5"]
      ]),
      senior:volumes("senior",[
        ["h1","集合与常用逻辑用语=h1:1;函数概念与性质=h1:3;指数函数与对数函数=h1:4;函数应用=h1/function-model-one h1/function-zero h1/zero-existence h1/bisection-method h1/exponential-model;二次函数与不等式=h1:2"],
        ["h2","三角函数=h1:5;平面向量及其应用=h2:1;复数=h2:2;立体几何初步=h2:3;统计和概率=h2:4 h2:5"],
        ["hx1","直线与圆=hx1:2;圆锥曲线=hx1:3;空间向量与立体几何=hx1:1;计数原理与二项式定理=hx3:1"],
        ["hx2","数列=hx2:1;导数及其应用=hx2:2;概率与统计=hx3:2 hx3:3"]
      ])
    },
    sj:{
      primary:volumes("primary",[
        ["p1a","数一数、比一比=p1a:1;认识10以内的数及加减=p1a:2 p1a:3;认识图形=p1a:4;认识11～20和进位加法=p1a:5 p1a:6"],
        ["p1b","进位加法和退位减法=p1a:6 p1b:2;认识平面图形=p1b:1;认识100以内的数=p1b:3;100以内的加法和减法=p1b:4 p1b:5"],
        ["p2a","100以内的加法和减法=p1b:5 p1b:6;认识多边形=p1b:1;表内乘、除法=p2a:2 p2a:3 p2a:7;厘米和米=p2a:5;观察物体=p3a:1"],
        ["p2b","有余数的除法=p2b:2;时、分、秒=p2b:1;方向与位置=p2a:4;认识万以内的数=p2b:4;分米和毫米=p3a:3;数据的收集与整理=p3b:5"],
        ["p3a","多位数乘一位数=p3a:5;质量与计量=p3a:4;长方形和正方形=p3b:3;除数是一位数的除法=p3b:2;平移、旋转和轴对称=p3b:1;认识分数=p3a:8"],
        ["p3b","两位数乘两位数=p4a:4;千米及质量单位=p3a:3 p3a:4;混合运算=p3a:2;年、月、日=p3b:6;长方形和正方形的面积=p3b:4;认识分数和小数=p3a:8 p3b:7"],
        ["p4a","除以两位数的准备与验算=p2b/remainder-bound p2b/division-vertical-grouping-area p3b/column-division-by-one-digit p3b/check-long-division p5a/invariant-quotient;观察物体=p4b:2;统计表和条形统计图=p3b:5 p4a:7;解决问题的策略=p4a:5;混合运算=p4b:1;垂线与平行线=p3a/straight-line p3a/right-acute-obtuse p4a/parallel p4a/perpendicular p4a/distance-to-line p4a/parallel-lines-constant-distance"],
        ["p4b","平移、旋转和轴对称=p4b:7;认识多位数=p4a:1;三位数乘两位数=p4a:4;运算律=p4b:3;三角形、平行四边形和梯形=p4b:5 p4a:6;确定位置=p6a:1"],
        ["p5a","负数的初步认识=p6b:1;多边形的面积=p5a:6;小数的意义和性质=p4b:4;小数加减法、乘除法=p4b:6 p5a:2 p5a:3;统计图表=p5b:9;用字母表示数=p5a:5"],
        ["p5b","简易方程=p5a:5;折线统计图=p5b:9;因数与倍数=p5b:2;分数的意义和性质=p5b:5;分数加减法=p5b:8;圆=p6a:5"],
        ["p6a","长方体和正方体=p5b:3;分数乘除法=p6a:2 p6a:3;比的认识=p6b/ratio-and-value p6b/ratio-reduction p6b/divide-in-a-given-ratio;分数四则混合运算=p5b:8 p6a:2 p6a:3;百分数=p6a:7"],
        ["p6b","扇形统计图=p6a/sector p6b/pie-chart p6b/select-a-statistical-graph p6b/percent-statistical-meaning;圆柱和圆锥=p6b:4;比例=p6b/ratio-and-value p6b/ratio-reduction p6b/proportion p6b/proportion-property p6b/solve-proportions p6b/map-scale p6b/use-a-map-scale p6b/scale-plane-figures;正比例和反比例=p6b/direct-proportion p6b/inverse-proportion p6b/test-proportionality p6b/recognize-direct-inverse-proportions;总复习=p6b:8"]
      ]),
      junior:volumes("junior",[
        ["j7a","数学与我们同行=j7a:6;有理数=j7a:1 j7a:2;代数式=j7a:3 j7a:4;一元一次方程=j7a:5;走进图形世界=j9b:4;平面图形的认识=j7a:6"],
        ["j7b","平行线=j7b:1;幂与整式的乘除=j8a:4;因式分解=j8a:5;二元一次方程组=j7b:4;不等式与不等式组=j7b:5;证明=j7b/proposition j7b/definition-and-theorem j7b/theorem"],
        ["j8a","全等三角形=j8a:1 j8a:2;轴对称图形=j8a:3;勾股定理=j8b:2;实数=j7b:2 j8b:1;平面直角坐标系=j7b:3;一次函数=j8b:5"],
        ["j8b","数据的收集、整理与描述=j7b:6 j8b:6;概率初步=j9a:6;中心对称图形与平行四边形=j9a:3 j8b:3;分式=j8a:6;反比例函数=j9b:1"],
        ["j9a","一元二次方程=j9a:1;对称图形与圆=j9a:4 j9a:5;用样本估计总体=j8b:6;等可能条件下的概率=j9a:6"],
        ["j9b","二次函数=j9a:2;图形的相似=j9b:2;锐角三角函数=j9b:3"]
      ]),
      senior:volumes("senior",[
        ["h1","集合与常用逻辑用语=h1:1;不等式=h1:2;函数=h1:3;指数和对数函数=h1:4;三角函数=h1:5"],
        ["h2","平面向量=h2:1;立体几何初步=h2:3;统计=h2:4;概率=h2:5;复数=h2:2"],
        ["hx1","直线与圆的方程=hx1:2;圆锥曲线=hx1:3;数列=hx2:1;导数及其应用=hx2:2"],
        ["hx2","空间向量与立体几何=hx1:1;计数原理=hx3:1;概率与统计=hx3:2 hx3:3"]
      ])
    },
    zj:{
      junior:volumes("junior",[
        ["j7a","有理数=j7a:1;有理数的运算=j7a:2;实数=j7b:2;代数式=j7a:3 j7a:4;一元一次方程=j7a:5;图形的初步知识=j7a:6"],
        ["j7b","平行线=j7b:1;二元一次方程组=j7b:4;整式的乘法与因式分解=j8a:4 j8a:5;分式=j8a:6;数据与统计图表=j7b:6"],
        ["j8a","三角形的初步知识=j8a:1 j8a:2;特殊三角形=j8a:3 j8b:2;一元一次不等式=j7b:5;图形与坐标=j7b:3;一次函数=j8b:5"],
        ["j8b","二次根式=j8b:1;一元二次方程=j9a:1;数据分析=j8b:6;平行四边形和特殊平行四边形=j8b:3;反比例函数=j9b:1"],
        ["j9a","二次函数=j9a:2;简单事件的概率=j9a:6;圆的基本性质=j9a:4 j9a:5;相似三角形=j9b:2"],
        ["j9b","解直角三角形=j9b:3;直线与圆的位置关系=j9a:5;投影与视图=j9b:4"]
      ])
    },
    sh:{
      primary:volumes("primary",[
        ["p1a","准备与认识数=p1a:1 p1a:2;10以内的加减法=p1a:3;20以内的数=p1a:5;认识形状=p1a:4 p1b:1"],
        ["p1b","20以内的进位和退位=p1a:6 p1b:2;100以内的数与加减=p1b:3 p1b:4 p1b:5;位置与测量=p2a:4 p2a:5"],
        ["p2a","乘法的引入与表内乘法=p2a:2 p2a:7;角与几何图形=p3a:7;表内除法=p2a:3"],
        ["p2b","有余数的除法=p2b:2;千以内数与计算=p2b:4 p2b:5;时间与长度=p2b:1 p3a:3"],
        ["p3a","较大数的乘除法=p3a:5 p3b:2;几何图形与周长=p3b:3;年月日=p3b:6;分数初步=p3a:8"],
        ["p3b","混合运算=p3a:2;长方形与正方形面积=p3b:4;对称、平移与旋转=p3b:1;统计初步=p3b:5"],
        ["p4a","大数的认识=p4a:1;整数四则运算与运算律=p4b:1 p4b:3;线与角=p4a:3;统计图=p4a:7"],
        ["p4b","小数的认识与计算=p4b:4 p4b:6;三角形、平行四边形和梯形=p4b:5 p4a:6;数据分析=p4b:8"],
        ["p5a","小数的乘法和除法=p5a:2 p5a:3;简易方程=p5a:5;多边形面积=p5a:6"],
        ["p5b","三视图与立体图形=p5b:1 p5b:3;数据的统计与可能性=p5a:8 p5b:9;整理和复习=p5b:11"]
      ]),
      junior:volumes("junior",[
        ["p6a","数的整除=p5b:2;分数=p5b:5 p5b:8 p6a:2 p6a:3;比与比例=p6b:5;圆和扇形=p6a:5"],
        ["p6b","有理数=j7a:1 j7a:2;一次方程（组）与不等式=j7a:5 j7b:4 j7b:5;线段与角=j7a:6;长方体的再认识=p5b:3"],
        ["j7a","整式=j7a:3 j7a:4 j8a:4;因式分解=j8a:5;分式=j8a:6;图形运动=j9a:3"],
        ["j7b","实数=j7b:2;相交线与平行线=j7b:1;三角形=j8a:1 j8a:2;平面直角坐标系=j7b:3"],
        ["j8a","二次根式=j8b:1;一元二次方程=j9a:1;函数与反比例函数=j8b:4 j9b:1;几何证明与勾股定理=j8a:3 j8b:2"],
        ["j8b","一次函数=j8b:5;平行四边形和特殊四边形=j8b:3;概率初步=j9a:6"],
        ["j9a","相似三角形=j9b:2;锐角三角比=j9b:3;二次函数=j9a:2"],
        ["j9b","圆与切线=j9a:4 j9a:5;统计与概率=j7b:6 j8b:6 j9a:6"]
      ]),
      senior:volumes("senior",[
        ["h1","集合与命题=h1:1;等式与不等式=h1:2;幂、指数与对数=h1/power-function h1:4;函数性质=h1:3"],
        ["h2","三角函数=h1:5;平面向量=h2:1;复数=h2:2"],
        ["h3","立体几何=h2:3;直线和圆的方程=hx1:2"],
        ["h4","概率与统计=h2:5 h2:4"],
        ["hx1","空间向量=hx1:1;圆锥曲线=hx1:3;数列=hx2:1"],
        ["hx2","导数及其应用=hx2:2;计数原理=hx3:1"],
        ["hx3","条件概率、随机变量与统计=hx3:2 hx3:3"]
      ],["必修第一册","必修第二册","必修第三册","必修第四册","选择性必修第一册","选择性必修第二册","选择性必修第三册"])
    },
    pepb:{
      senior:volumes("senior",[
        ["h1","集合与常用逻辑用语=h1:1;等式与不等式=h1:2;函数=h1:3"],
        ["h2","指数函数、对数函数与幂函数=h1/power-function h1:4;统计与概率=h2:4 h2:5;平面向量初步=h2/plane-vector h2/zero-and-unit-vectors h2/equal-and-opposite-vectors h2/parallel-vectors h2/vector-addition h2/vector-subtraction h2/vector-scalar-multiplication h2/vector-collinearity h2/plane-vector-basis h2/vector-coordinates"],
        ["h3","三角函数=h1:5;向量的数量积与三角恒等变换=h2/dot-product h2/vector-polarization-identity h2/dot-coordinate-formula h1/trig-identities h1/trig-addition h1/tangent-addition h1/double-angle h1/sine-cosine-combination"],
        ["h4","解三角形=h2/cosine-rule h2/sine-rule h2/trig-area h2/circumradius-area-identity h2/cosine-angle-classification;复数=h2:2;立体几何初步=h2:3"],
        ["hx1","空间向量与立体几何=hx1:1;平面解析几何=hx1:2 hx1:3"],
        ["hx2","排列、组合与二项式定理=hx3:1;概率与统计=hx3:2 hx3:3"],
        ["hx3","数列=hx2:1;导数及其应用=hx2:2"]
      ],["必修第一册","必修第二册","必修第三册","必修第四册","选择性必修第一册","选择性必修第二册","选择性必修第三册"])
    }
  };

  for(const [stage,name] of [["primary","px"],["junior","jx"],["senior","hx4"]]) {
    map.pep[stage]=Object.fromEntries(Object.entries(info).filter(([,book])=>book.level===stage)
      .map(([id,book])=>[id,{name:book.name,source:id}]));
    for(const edition of Object.values(map))if(edition[stage])edition[stage][name]={name:info[name].name,source:name};
  }
  const editions=Object.entries(notes).map(([id,[name,url]])=>({id,name,url,stages:Object.keys(map[id])}));
  window.AtlasSchoolEditionMaps={editions,map};
})();

(() => {
  "use strict";
  const map={};
  function book(id,name,course,url,data) {
    map[id]={name,url,course,chapters:data.split(";").map(row=>{
      const [title,refs]=row.split("=");
      return {title,refs:refs.split(" ")};
    })};
  }
  book("ecnu","华东师大《数学分析》第五版","analysis","https://math.ecnu.edu.cn/news/2024082701.htm",
    "实数集与函数=analysis1:1;数列极限=analysis1:2;函数极限与连续性=analysis1:3;导数、微分与中值定理=analysis1:4 analysis1:5;实数完备性=analysis1:2;不定积分与定积分=analysis1:6 analysis1:7;反常积分=analysis1:8;数项级数=analysis2:1;函数列、函数项级数与幂级数=analysis2:2 analysis2:3;傅里叶级数=analysis2:8;多元函数极限、微分及隐函数=analysis2:3 analysis2:4;含参量积分=analysis2:7;曲线、曲面积分与重积分=analysis2:5 analysis2:6");
  book("zorich","卓里奇《数学分析》第二英文版","analysis","https://link.springer.com/book/10.1007/978-3-662-48792-1",
    "逻辑、集合、实数与极限=analysis1:1 analysis1:2 analysis1:3;一元微分与积分=analysis1:4 analysis1:5 analysis1:6 analysis1:7;度量空间上的连续映射=analysis2:3;广义微分学=analysis2:4;重积分=analysis2:5;曲面、微分形式和场论=analysis2:6;一致收敛=analysis2:2;含参积分=analysis2:7;傅里叶级数与变换=analysis2:8");
  book("rudin","Rudin《数学分析原理》第三版","analysis","https://www.mheducation.me/principles-of-mathematical-analysis-int-l-ed-9780070856134-mea",
    "实数与复数系=analysis1:2;基本拓扑=analysis2:3;数列与级数=analysis1:2 analysis2:1;连续性=analysis1:3;微分=analysis1:4 analysis1:5;黎曼–斯蒂尔切斯积分相关概念=analysis1:7;函数列与级数=analysis2:2;多元微分=analysis2:4;微分形式与积分=analysis2:6");
  book("pku","北大《高等代数》第五版","linear","https://www.math.pku.edu.cn/",
    "多项式=linear:5;行列式=linear:1;线性方程组与矩阵=linear:2;二次型=linear:8;线性空间=linear:3;线性变换=linear:4 linear:6;λ-矩阵与相似标准形=linear:7;欧几里得空间=linear:9;双线性函数与辛空间=linear:10");
  book("lan","蓝以中《高等代数简明教程》","linear","https://opac.gxu.edu.cn/bookInfo_0110080024.html",
    "矩阵与向量空间=linear:2 linear:3;行列式=linear:1;线性空间与线性变换=linear:3 linear:4;双线性函数与二次型=linear:10 linear:8;特征值、相似与内积=linear:6 linear:7 linear:9");
  book("axler","Axler《Linear Algebra Done Right》第四版","linear","https://linear.axler.net/",
    "向量空间与有限维空间=linear:3;线性映射=linear:4 linear:2;多项式=linear:5;特征值与特征向量=linear:6;内积空间与算子=linear:9;复向量空间上的算子与标准形=linear:7;双线性型与行列式=linear:10 linear:1");
  window.AtlasUnivEditionMaps={map,editions:Object.entries(map).map(([id,{name,course,url}])=>({id,name,url,course}))};
})();

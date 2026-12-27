(() => {
  "use strict";
  const {registerEdition}=AtlasBooks;
  const books=[
    ["number","初等数论","number","潘承洞、潘承彪 · 第三版"],
    ["combinatorics","组合数学","discrete","卢开澄、卢华明 · 第四版"],
    ["graph","图论","discrete","王树禾 · 第二版"],
    ["probability","概率论","probability","Grinstead、Snell · Introduction to Probability",
      "https://math.dartmouth.edu/~prob/prob/prob.pdf"],
    ["statistics","数理统计","statistics","何书元 · 2012 年版"],
    ["logic","数理逻辑","logic","汪芳庭 · 第二版"],
    ["dynamics","动力系统","dynamics","D. H. Rothman · MIT Nonlinear Dynamics: Chaos",
      "https://ocw.mit.edu/courses/12-006j-nonlinear-dynamics-chaos-fall-2022/download/"],
    ["numerical","数值分析","numerical","李庆扬、王能超、易大义 · 第五版"],
    ["optimization","最优化","optimization","文再文、袁亚湘 · 最优化方法与理论"],
    ["operations","运筹学","optimization","《运筹学》教材编写组 · 本科第四版"]
  ];
  for(const [id,name,direction,title,url] of books) {
    registerEdition(id,{name,direction,textbook:{title,...(url?{url}:{})},modelScript:"library/models-textbook-university.js"});
  }
  registerEdition("real-analysis",{
    name:"实变函数与测度论",direction:"analysis",
    textbook:{original:true,title:"MIT OpenCourseWare · Measure and Integration",url:"https://ocw.mit.edu/courses/18-125-measure-and-integration-fall-2003/pages/lecture-notes/"},
    modelScript:"library/models-textbook-university.js"
  });
  registerEdition("topology",{
    name:"点集与代数拓扑",direction:"topology",
    textbook:{original:true,title:"Allen Hatcher · Point-Set Topology / Algebraic Topology",url:"https://pi.math.cornell.edu/~hatcher/"},
    modelScript:"library/models-textbook-university.js"
  });
  registerEdition("diff-geom",{
    name:"微分几何",direction:"geometry",
    textbook:{original:true,title:"Manfredo P. do Carmo · Differential Geometry of Curves and Surfaces",url:"https://docenti.ing.unipi.it/griff/files/dC.pdf"},
    modelScript:"library/models-textbook-university.js"
  });
  registerEdition("pde",{
    name:"偏微分方程",direction:"analysis",
    textbook:{original:true,title:"MIT OpenCourseWare · Introduction to Partial Differential Equations",url:"https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011/pages/lecture-notes/"},
    modelScript:"library/models-textbook-university.js"
  });
  registerEdition("stochastic",{
    name:"随机过程",direction:"probability",
    textbook:{original:true,title:"MIT OpenCourseWare · Advanced Stochastic Processes",url:"https://ocw.mit.edu/courses/15-070j-advanced-stochastic-processes-fall-2013/pages/lecture-notes/"},
    modelScript:"library/models-textbook-university.js"
  });
  registerEdition("ode-text",{
    name:"常微分方程教材",direction:"dynamics",volume:"正文补充",firstChapter:6,
    textbook:{title:"Jiří Lebl · Notes on Diffy Qs（6.11）",url:"https://jirilebl.github.io/diffyqs/diffyqs.pdf"},
    modelScript:"library/models-textbook-university.js"
  },"ode");
})();

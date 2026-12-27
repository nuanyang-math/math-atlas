(() => {
  "use strict";
  const previous=AtlasModels.byBook.linear,models=new Map();
  const math=tex=>"\\("+tex+"\\)";
  const tuple=(x,y)=>"("+x+","+y+")";
  const f=n=>Number(n.toFixed(4));
  function register(id,title,prompt,parameter,min,max,start,draw){
    models.set(id,{title,prompt,parameter,min,max,start,step:1,draw});
  }
  function axes(g,x,y,w,h){
    g.line(x-w,y,x+w,y,g.colors.muted);g.line(x,y-h,x,y+h,g.colors.muted);
  }
  function ellipse(g,center,shear,color){
    const points=Array.from({length:91},(_,j)=>{
      const a=2*Math.PI*j/90,s=Math.sin(a);
      return [center+47*(Math.cos(a)-shear*s),112-47*s];
    });
    g.path(points,color,2.4,true);
  }
  register("lin-lemma-8-1-1","换基前后的同一条等值线","先习惯原坐标的圆，再改变切变系数，读出新坐标里的形状。","切变系数（每格四分之一）",-8,8,0,(g,n)=>{
    const t=n/4;
    axes(g,125,112,100,78);axes(g,382,112,116,78);
    ellipse(g,125,0,g.colors.teal);ellipse(g,382,t,g.colors.accent);
    g.text(125,217,math("x^2+y^2=1"));g.text(382,217,math("(x+t y)^2+y^2=1"));
    return "右图用新基的坐标画同一个二次型。此时 "+math("t="+t)+"，新矩阵为 "+
      math("\\begin{pmatrix}1&"+t+"\\\\"+t+"&"+f(1+t*t)+"\\end{pmatrix}")+"，行列式始终为一。";
  });
  register("lin-lemma-8-1-2","试选第一个基向量","用两条坐标轴都测到零。把首向量斜过来，再测一次。","新向量的第二坐标（每格四分之一）",-8,8,0,(g,n)=>{
    const t=n/4,ex=318,ey=122-45*t;
    axes(g,260,122,167,101);g.line(260,122,ex,ey,g.colors.accent);g.dot(ex,ey,g.colors.warn,5);
    g.text(55,29,math("q(x,y)=2xy"),"start");g.text(260,229,math("v^TAv="+f(2*t)));
    return "首向量取 "+math("v="+tuple(1,t)+"^T")+"，第二个基向量取 "+math("e_2")+"。新左上元为 "+math("2t="+f(2*t))+
      (t===0?"，仍是零；向坐标轴外移动。":"，已得到非零主元，可以继续作合同消元。");
  });
  register("lin-cor-10-1-1","把平面泛函限制到一条轴上","改变纵坐标的系数，轴上的测量值也会随之改变吗？","泛函第二个系数",-4,4,1,(g,b)=>{
    axes(g,159,112,95,75);
    for(let k=-4;k<=4;k++)g.dot(190,112-16*k,k===b?g.colors.warn:g.colors.muted,k===b?6:2.4);
    g.line(190,112-16*b,345,112,g.colors.accent,true);g.line(316,112,462,112);g.dot(345,112,g.colors.teal,6);
    g.text(159,216,"平面上的泛函（系数点）");g.text(383,216,"沿嵌入映射拉回");
    return "左侧红点的系数是 "+math(tuple(1,b))+"。沿嵌入 "+math("t\\mapsto(t,0)")+" 拉回得到 "+math("t\\mapsto t")+
      "，所有这些泛函给出右侧同一个系数一。允许改变第一个系数，就能得到直线上全部泛函。";
  });
  register("lin-cor-10-2-1","配对矩阵何时丢失一个方向？","让第二列向第一列靠拢，看平行四边形何时完全压扁。","第二列的纵坐标（每格四分之一）",-8,8,4,(g,n)=>{
    const t=n/4,x=172,y=118,dx=70,dy=-44*t;
    axes(g,x,y,116,102);
    const poly=[[x,y],[x+dx,y],[x+2*dx,y+dy],[x+dx,y+dy]];
    g.path(poly,g.colors.accent,2,true,g.colors.pale);g.line(x,y,x+dx,y+dy,g.colors.teal);g.dot(x+dx,y+dy,g.colors.warn);
    g.text(423,98,math("\\det A="+t));g.text(260,224,math("A=\\begin{pmatrix}1&1\\\\0&t\\end{pmatrix}"));
    return t===0?"两列重合，右根空间含有非零向量 "+math("(1,-1)^T")+"，所以配对退化。":
      "行列式为 "+math(t)+"，非零。两边独立换基只会再乘上非零因子，配对在任意基下仍非退化。";
  });
  register("lin-cor-10-3-1","换序后，同时检查两个零值","固定第一个坐标轴作子空间。测试点旋转一周，两侧正交条件是否同时成立？","方向角（每格十五度）",0,24,3,(g,n)=>{
    const t=n*Math.PI/12,x=Math.cos(t),y=Math.sin(t);
    axes(g,180,105,105,82);g.line(180,105,180+75*x,105-75*y,g.colors.accent);g.dot(180+75*x,105-75*y,g.colors.warn);
    for(const [cy,v,col] of [[80,-y,g.colors.accent],[142,y,g.colors.teal]]){
      g.line(385,cy,385+65*v,cy,col);g.dot(385+65*v,cy,col);
    }
    g.text(385,57,math("g(x,e_1)"));g.text(385,121,math("g(e_1,x)"));
    return "在行列式面积型里，两次测量约为 "+math(f(-y))+" 与 "+math(f(y))+"。"+
      (n%12===0?"两个值同时为零，测试向量落在左右正交补内。":"二者符号相反，都没有满足正交条件。");
  });
  function blocks(g,left,top,values,cell){
    const dim=2*values.length;
    for(let i=0;i<dim;i++)for(let j=0;j<dim;j++){
      let a=0;
      if(i%2===0&&j===i+1)a=values[i/2];
      if(j%2===0&&i===j+1)a=-values[j/2];
      const x=left+j*cell,y=top+i*cell;
      g.rect(x,y,cell-1,cell-1,a>0?"#c5daf0":a<0?"#f2d7dc":"#e9e7ef");
      if(a)g.text(x+cell/2,y+cell*.69,math(a));
    }
  }
  register("lin-cor-10-4-1","每打开一个交错块，秩增加几？","在六阶零阵上依次加入二阶非退化块。","非零二阶块数",0,3,1,(g,n)=>{
    const values=[0,1,2].map(i=>i<n?1:0);blocks(g,112,24,values,30);
    g.text(405,94,math("\\operatorname{rank}A="+2*n));g.text(405,140,math("\\det A="+(n===3?1:0)));
    return "图中每对异号单元构成一个可逆二阶块。当前有 "+math(n)+" 对，秩为 "+math(2*n)+"。"+
      (n===3?"全部方向已配成对，行列式为一。":"尚有零方向，行列式为零。");
  });
  register("lin-cor-10-4-2","相同阶数的两个交错型何时合同？","连续改变右图第二个块的尺度，注意筛选条件是秩。","第二块的尺度",-3,3,2,(g,t)=>{
    blocks(g,69,40,[1,1],32);blocks(g,321,40,[1,t],32);
    g.text(132,210,math("J\\oplus J"));g.text(384,210,math("J\\oplus(tJ)"));
    return t===0?"右侧第二块变成零阵，秩从四降至二，两个矩阵不再合同。":
      "第二块尺度是 "+math(t)+"，仍可逆。只需缩放对应的一个基向量就能匹配这一块，左右两图同秩且合同。";
  });
  AtlasModels.byBook.linear=(entry,chapter)=>models.get(entry.id)||previous(entry,chapter);
})();

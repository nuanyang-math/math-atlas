(() => {
  "use strict";
  const fallback=window.AtlasModels.byBook.linear, byId=new Map();
  const m=s=>"\\("+s+"\\)";
  const matrix=(a,b,c,d)=>"\\begin{pmatrix}"+a+"&"+b+"\\\\"+c+"&"+d+"\\end{pmatrix}";
  const model=(title,prompt,parameter,min,max,start,draw)=>({title,prompt,parameter,min,max,start,step:1,draw});
  const desc=(g,y,tex)=>g.text(260,y,m(tex));
  function map(codes,view){
    for(const code of codes.split(" "))byId.set("lin-"+code[0].toLowerCase()+"-"+code.slice(1).replaceAll(".","-"),view);
  }
  function inherit(title,chapter){return fallback({id:"",title},{title:chapter});}
  function pointPlane(g) {
    const o=[224,119],u=35,pt=(x,y)=>[o[0]+u*x,o[1]-u*y];
    g.line(53,o[1],459,o[1],g.colors.muted);g.line(o[0],20,o[0],195,g.colors.muted);
    return {pt,segment:(x,y,xx,yy,c)=>g.line(...pt(x,y),...pt(xx,yy),c),
      dot:(x,y,c,r)=>g.dot(...pt(x,y),c,r)};
  }
  map("L1.4.1 L1.7.1",inherit("余子式的展开","行列式"));
  map("L1.6.1 L1.6.2 L1.6.3",inherit("逆序与排列","行列式"));
  const adj=model("同一矩阵乘其伴随矩阵","改变一项，观察行列式变为零时，乘积的非对角元与对角元。","右下元素",-2,4,2,(g,t)=>{
    const d=2*t-2;
    desc(g,54,"A="+matrix(2,1,2,t));
    desc(g,119,"\\operatorname{adj}(A)="+matrix(t,-1,-2,2));
    desc(g,186,"A\\operatorname{adj}(A)="+matrix(d,0,0,d));
    return d===0?"此时行列式为零，伴随矩阵仍然存在；两者的乘积是零矩阵。":"两次对角求和均为 "+m(d)+"，另两个位置为零。除以这个非零行列式才得到逆矩阵。";
  });
  map("L2.3.1",adj);
  const elem=model("选一种行变换并追踪有向面积","从固定矩阵出发，比较交换、缩放、倍加的行列式因子和逆操作。","变换种类",1,3,1,(g,n)=>{
    const ops=[["R_1\\leftrightarrow R_2",0,1,1,0,-1,"交换同样两行"],["R_2\\leftarrow 3R_2",1,0,0,3,3,"把第二行乘以三分之一"],["R_2\\leftarrow R_2+2R_1",1,0,2,1,1,"从第二行减去第一行的两倍"]];
    const [tex,a,b,c,d,det,inverse]=ops[n-1];desc(g,44,tex);
    desc(g,109,"E="+matrix(a,b,c,d)+",\\quad A="+matrix(1,2,1,1));
    desc(g,176,"EA="+matrix(a+b,2*a+b,c+d,2*c+d));
    return "原行列式为负一，初等矩阵的行列式为 "+m(det)+"，乘积的行列式为 "+m(-det)+"。要复原，可以"+inverse+"。";
  });
  map("C2.4.1 C2.4.2 C2.4.3 L2.5.2",elem);
  const productSteps=model("跟踪两步消元以及逆向重建","依次应用两个初等矩阵，把原矩阵变成单位阵；向后移动可观看反向重建。","已完成的消元步数",0,2,0,(g,n)=>{
    const v=[[1,2,2,5],[1,2,0,1],[1,0,0,1]][n];
    desc(g,66,"A_0="+matrix(1,2,2,5));desc(g,142,"A_"+n+"="+matrix(...v));desc(g,204,"\\det A_"+n+"=1");
    return ["第一步从第二行减去第一行的两倍。","第二步从第一行减去第二行的两倍。","已得到单位阵。按相反次序撤销两步，就把原矩阵写成两个逆初等矩阵的乘积。"][n];
  });
  map("L2.5.1 C2.5.1",productSteps);
  const inverse=model("一个参数怎样决定方阵与其乘积的可逆性？","移动对角参数并检查两个方向的乘法，观察何时能够构造逆变换。","对角参数",-3,3,2,(g,n)=>{
    const det=2*n;desc(g,56,"A="+matrix(1,1,0,n)+",\\quad B="+matrix(2,0,0,1));
    desc(g,124,"AB="+matrix(2,1,0,n)+",\\qquad \\det(AB)="+det);
    desc(g,188,n?"\\det A^{-1}=\\frac{1}{"+n+"},\\quad AA^{-1}=A^{-1}A=I":"\\operatorname{rank}A=1");
    return n?"两个因子均可逆。撤销乘积变换时顺序反过来，"+m("(AB)^{-1}=B^{-1}A^{-1}")+"。":"参数为零，原矩阵把两个方向压成一个。左乘或右乘可逆因子都不会恢复失去的维数。";
  });
  map("C2.5.2 C2.5.3 C2.5.4 C3.6.6 C4.3.1 C4.4.4 C4.4.5",inverse);
  const block=model("非对角块何时影响行列式和不变子空间？","固定两个对角元素，改变右上元素，检查两条坐标轴的像。","非对角元素",-3,3,0,(g,n)=>{
    const p=pointPlane(g);
    p.segment(0,0,2,0,g.colors.teal);p.dot(2,0,g.colors.teal,4);
    p.segment(0,0,n,1,g.colors.accent);p.dot(n,1,g.colors.accent,4);desc(g,218,"T(e_1)=(2,0),\\quad T(e_2)=("+n+",1)");
    return "矩阵为 "+m(matrix(2,n,0,1))+"，三角结构使行列式总等于二。"+(n===0?"两条轴都不变，此时矩阵对角。":"第一条轴不变，第二条轴上的基向量被送到轴外。");
  });
  map("L2.6.1 C4.5.1",block);
  const gram=model("两条行向量的夹张面积能有什么符号？","改变第二个行向量，使二者从重合变为独立，并读出格拉姆矩阵的三个非空主子式。","第二向量的纵分量",-2,2,1,(g,n)=>{
    const p=pointPlane(g);p.segment(0,0,1,0,g.colors.teal);p.dot(1,0,g.colors.teal,4);p.segment(0,0,1,n,g.colors.accent);p.dot(1,n,g.colors.accent,4);
    desc(g,218,"AA^{\\mathsf T}="+matrix(1,1,1,1+n*n));
    return "一阶主子式为 "+m("1")+" 与 "+m(1+n*n)+"，二阶主子式为 "+m(n*n)+"，正好是两向量有向面积的平方。";
  });
  map("C2.7.1",gram);
  const origin=model("逐步加入加法逆元，观察合向量","取一个非零向量，改变与它相加的另一个向量，找出和落在原点的唯一位置。","第二向量的横坐标",-3,3,-2,(g,n)=>{
    const p=pointPlane(g);p.segment(0,0,2,1,g.colors.teal);p.segment(2,1,2+n,0,g.colors.accent);p.dot(2+n,0,g.colors.warn,5);
    desc(g,218,"(2,1)+("+n+",-1)=("+Number(2+n)+",0)");
    return n===-2?"合向量是零。给定第一向量，第二向量各坐标均被方程唯一确定。":"合向量的横坐标还不为零。改变横坐标可以找到唯一能抵消第一向量的位置。";
  });
  map("P3.3.1 P3.3.2 P3.3.3",origin);
  const span=model("第三个向量能否补出新方向？","固定一个平面基，右移第三个向量，观察其坐标与线性关系。","横向坐标",-3,3,1,(g,n)=>{
    const p=pointPlane(g);[[1,0,g.colors.teal],[0,1,g.colors.ink],[n,2,g.colors.accent]].forEach(([x,y,c])=>{p.segment(0,0,x,y,c);p.dot(x,y,c,4.2);});
    desc(g,218,"v_3="+n+"e_1+2e_2,\\qquad \\operatorname{rank}(e_1,e_2,v_3)=2");
    return "前两个向量形成平面的一组基。无论第三个向量移到哪里，都能由这两个向量表示，因而三个向量线性相关。";
  });
  map("P3.5.1 L3.5.1 L3.5.2 C3.5.1 L3.7.1 C3.7.1",span);
  const rowRank=model("同一矩阵的独立行与主元列","将第二行加上第一行的一个倍数，同时保留原列顺序，观察固定列间的关系如何变化。","第一行的倍数",-3,3,1,(g,n)=>{
    const a=n+1,b=n+2;
    desc(g,57,"A="+"\\begin{pmatrix}1&0&1\\\\1&1&2\\end{pmatrix}");
    desc(g,127,"QA=\\begin{pmatrix}1&0&1\\\\"+a+"&1&"+b+"\\end{pmatrix}");
    desc(g,191,"c_3=c_1+c_2,\\quad \\operatorname{rank}(QA)=2");
    return "第一、二列始终独立并能表示第三列。行秩、列秩都是二；可逆行变换改变具体列向量，但保留它们之间的线性关系。";
  });
  map("C3.6.1 C3.6.2 P3.6.1 C3.6.4 C3.6.5",rowRank);
  const dimension=model("在标准形中打开或关闭主元","选择主元个数，数一数输入中保留与消失的独立方向。","主元数",0,2,1,(g,n)=>{
    for(let i=0;i<3;i++){const y=51+45*i;g.text(118,y,m("e_"+(i+1)));if(i<n){
      g.line(151,y-4,344,y-4,g.colors.teal);g.text(375,y,m("e'_"+(i+1)));
    }else{g.line(151,y-4,344,156,g.colors.muted,true);}}
    g.text(375,160,m("0"));desc(g,216,"\\dim\\ker T="+(3-n)+",\\quad\\dim\\operatorname{im}T="+n);
    return "此例从三维映向二维。"+m(n)+" 个输入方向给出独立输出，剩下 "+m(3-n)+" 个基方向映到零。"+(n===2?"当前映射已满射。":"当前像没有覆盖整个目标空间。");
  });
  map("C3.6.3 C3.6.7 P4.4.1 C4.4.1 C4.4.2 C4.4.3",dimension);
  const subspaces=model("两条过原点的直线：和与交","旋转第二条方向；若方向相同，交保持一维，否则两者的和张成平面。","第二条直线的斜率",-2,2,1,(g,n)=>{
    const p=pointPlane(g),a=2.15/Math.max(1,Math.abs(n));p.segment(-3.2,0,3.2,0,g.colors.teal);p.segment(-a,-n*a,a,n*a,g.colors.accent);p.dot(0,0,g.colors.warn,4);
    desc(g,218,"U=\\langle(1,0)\\rangle,\\quad W=\\langle(1,"+n+")\\rangle");
    return n===0?"两直线相同。它们的交与和均为这一维子空间。":"两直线各自对加法与数乘封闭；交只有零向量，和是整个平面。";
  });
  map("P3.9.1 P3.9.2",subspaces);
  map("P4.1.1",inherit("双射","线性映射"));
  const mapVectors=model("指定两个基向量的像，再计算组合的像","改变第二个基向量的目标位置，观察同一个输入组合如何移动。","第二像的横坐标",-2,2,1,(g,n)=>{
    const p=pointPlane(g),x=2+n;p.segment(0,0,2,0,g.colors.teal);p.segment(2,0,x,1,g.colors.accent);p.dot(x,1,g.colors.warn,5);
    desc(g,218,"T(2e_1+e_2)=2(1,0)+("+n+",1)=("+x+",1)");
    return "两份第一个基向量的像加一份第二个基向量的像，得到红点。对每个输入，同一线性法则都由基像决定。";
  });
  map("P4.1.2 L4.3.1",mapVectors);
  const functionSpace=model("取两个泛函的线性组合","固定输入和两个坐标泛函，改变一个标量，观察组合泛函的输出。","组合系数",-3,3,1,(g,n)=>{
    const x=2*n-1;desc(g,52,"S(x,y)=x,\\qquad T(x,y)=y");desc(g,111,"F="+n+"S-T");
    g.line(62,159,459,159,g.colors.muted);g.dot(252+22*x,159,g.colors.accent,5);desc(g,204,"F(2,1)="+x);
    return "新对象是一个映射。对每个输入，先由两个原泛函得数，再作相同的线性组合。";
  });
  map("P4.2.1",functionSpace);
  map("P4.3.1",inherit("换基与相似","线性映射"));
  const restricted=model("把坐标投影限制到一条直线上","转动过原点的直线，再比较投影前后这条线上的两个不同点。","方向向量的横坐标",-2,2,1,(g,n)=>{
    const p=pointPlane(g);p.segment(-n,-1,n,1,g.colors.accent);p.dot(n,1,g.colors.accent,4);p.dot(n,0,g.colors.warn,4);
    g.line(...p.pt(n,1),...p.pt(n,0),g.colors.teal,true);desc(g,218,"W=\\langle("+n+",1)\\rangle,\\quad T(x,y)=x");
    return n===0?"所选直线为纵轴。它全部落在投影的核中，限制映射不是单射。":"在所选直线上 "+m("T(t("+n+",1))="+n+"t")+"，随参数单射。虽然整个平面投影不单，限制后可以成为单射。";
  });
  map("L4.4.1",restricted);
  window.AtlasModels.byBook.linear=(entry,chapter)=>byId.get(entry.id)||fallback(entry,chapter);
})();
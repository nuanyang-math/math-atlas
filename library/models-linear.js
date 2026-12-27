(() => {
  "use strict";
  const m = expression => "\\(" + expression + "\\)";
  const f = n => String(Number(n.toFixed(3)));
  const model = (title, prompt, parameter, min, max, start, step, draw) =>
    ({title, prompt, parameter, min, max, start, step, draw});
  const graph = (g, ox=170, oy=120, scale=40) => {
    const at = (x,y) => [ox+scale*x,oy-scale*y];
    g.line(18,oy,325,oy,g.colors.pale);
    g.line(ox,14,ox,226,g.colors.pale);
    return {
      at,
      line(x,y,u,v,color=g.colors.muted,dashed=false) {g.line(...at(x,y),...at(u,v),color,dashed);},
      dot(x,y,color=g.colors.accent,r=4) {g.dot(...at(x,y),color,r);},
      path(points,color=g.colors.accent,width=2.5,closed=false,fill="none") {
        g.path(points.map(([x,y])=>at(x,y)),color,width,closed,fill);
      },
      vector(x,y,color=g.colors.accent,fromX=0,fromY=0) {
        const [a,b]=at(fromX,fromY), [c,d]=at(x,y), angle=Math.atan2(d-b,c-a);
        if(Math.hypot(c-a,d-b)<2) {g.dot(c,d,color,3);return;}
        g.line(a,b,c,d,color);
        g.path([[c-8*Math.cos(angle-.45),d-8*Math.sin(angle-.45)],[c,d],
          [c-8*Math.cos(angle+.45),d-8*Math.sin(angle+.45)]],color,2);
      }
    };
  };
  function notes(g, a, b, c, d) {
    g.line(333,29,333,212,g.colors.pale);
    [a,b,c,d].forEach((s,i)=>{if(s)g.text(350,60+40*i,s,"start",i===3?g.colors.teal:g.colors.ink);});
  }
  const sample=(a,b,n,fn)=>Array.from({length:n+1},(_,i)=>fn(a+(b-a)*i/n));
  const rotation=(a)=>[Math.cos(a),Math.sin(a)];
  function square(p,g,a,b) {
    p.path([[0,0],a,[a[0]+b[0],a[1]+b[1]],b],g.colors.accent,2,true,g.colors.pale);
    p.vector(...a,g.colors.teal);p.vector(...b,g.colors.warn);
  }
  function columnDiagram(title,prompt,start,draw) {
    const ox=170,oy=120,scale=24;
    const result=model(title,prompt,"第二列的纵坐标",-2,2,start,.05,(g,vy,option,{ux,uy,vx})=>{
      const p=graph(g,ox,oy,scale),a=[ux,uy],b=[vx,vy];
      const det=Number((ux*vy-uy*vx).toFixed(6));
      const feedback=draw(g,p,a,b,det);
      g.handle(...p.at(...a),g.colors.teal,"u");
      g.handle(...p.at(...b),g.colors.warn,"v");
      return feedback;
    });
    result.parameters=[
      {key:"ux",label:"第一列的横坐标",min:-2,max:2,step:.05,start:2},
      {key:"uy",label:"第一列的纵坐标",min:-2,max:2,step:.05,start:0},
      {key:"vx",label:"第二列的横坐标",min:-2,max:2,step:.05,start:1}
    ];
    result.drag=(x,y,origin,{name})=>{
      const u=(x-ox)/scale,v=(oy-y)/scale;
      return name==="u"?{ux:u,uy:v}:{vx:u,n:v};
    };
    return result;
  }
  const area=columnDiagram("一对列向量张出的有向面积","拖动两个端点或输入坐标，比较两列变成共线前后的有向面积。",1,
    (g,p,a,b,det)=>{
      square(p,g,a,b);
      notes(g,"两列向量",m("u=("+a.join(",")+")"),m("v=("+b.join(",")+")"),m("\\det A="+det));
      return "有向面积为 "+m("\\det A="+det)+"。"+(det===0?"两列线性相关，平行四边形退化。":
        det<0?"从第一列转向第二列的最短旋转为顺时针。":"从第一列转向第二列的最短旋转为逆时针。");
    });
  const minors=model("沿第一行选取余子式","移动所选列，观察删去的行、列和留下的二阶子式。","所选列",1,3,1,1,(g,j)=>{
    const A=[[2,1,3],[1,4,0],[2,1,1]], cof=[4,-1,-7], terms=[8,-1,-21];
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){
      const x=65+c*82,y=45+r*54;
      g.rect(x,y,69,44,(r===0&&c===j-1)?g.colors.pale:(r!==0&&c!==j-1)?"#def1ed":"#f5f4f8");
      g.text(x+34,y+27,m(String(A[r][c])));
    }
    notes(g,"沿第一行展开",m("a_{1"+j+"}="+A[0][j-1]),m("A_{1"+j+"}="+cof[j-1]),m("a_{1"+j+"}A_{1"+j+"}="+terms[j-1]));
    return "绿色方格组成保留的子式。乘以交错符号得到代数余子式 "+m(String(cof[j-1]))+"。全部三项相加为 "+m("8-1-21=-14")+"。";
  });
  const inversions=model("逐对检查逆序","改变排列，逐对比较从左到右的两个值。","排列编号",1,6,1,1,(g,n)=>{
    const values=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]][n-1];let count=0;
    for(let i=0;i<3;i++){
      const a=67+i*92,b=67+(values[i]-1)*92;
      g.line(a,62,b,167,g.colors.accent);g.dot(a,62,g.colors.teal);g.dot(b,167,g.colors.warn);
      g.text(a,43,m(String(i+1)));g.text(b,199,m(String(values[i])));
      for(let j=i+1;j<3;j++) if(values[i]>values[j])count++;
    }
    notes(g,"逆序对应交叉",m("\\pi=("+values.join(",")+")"),m("N="+count),m("(-1)^N="+(count%2?"-1":"1")));
    return "读出排列 "+m("("+values.join(",")+")")+"。共有 "+m(String(count))+" 个逆序，此排列是"+(count%2?"奇":"偶")+"排列。";
  });
  const shear=model("单位方格怎样被矩阵搬动","改变切变系数，比较两个基向量的像以及整个方格的形状。","切变系数",-2,2,.5,.25,(g,t)=>{
    const p=graph(g,138,163,43);p.path([[0,0],[1,0],[1,1],[0,1]],g.colors.muted,2,true);
    square(p,g,[1,0],[t,1]);notes(g,"矩阵的两列",m("Ae_1=(1,0)"),m("Ae_2=("+f(t)+",1)"),m("\\det A=1"));
    return "对 "+m("A=\\begin{pmatrix}1&"+f(t)+"\\\\0&1\\end{pmatrix}")+"，每个 "+m("(x,y)")+" 被送到 "+m("(x+"+(t<0?"("+f(t)+")":f(t))+"y,y)")+"。图上两箭头正是两列。";
  });
  const compose=model("先变换一次，再变换一次","固定先做水平切变，再调整后一次的纵向伸缩。观察改变次序对同一向量的作用。","纵向伸缩倍数",.5,2,1.5,.25,(g,t)=>{
    const p=graph(g,87,188,56);
    p.vector(0,1,g.colors.muted);p.vector(1,t,g.colors.accent);p.vector(t,t,g.colors.teal);
    notes(g,"从同一竖直向量出发",m("v=(0,1)"),m("BA v=(1,"+f(t)+")"),m("AB v=("+f(t)+","+f(t)+")"));
    return "切变 "+m("A(x,y)=(x+y,y)")+"，伸缩 "+m("B(x,y)=(x,"+f(t)+"y)")+"。紫色为先做切变，绿色为先做伸缩。"+(t===1?"这时伸缩是恒等变换。":"两种次序在此向量上给出不同的像。");
  });
  const eliminate=model("行变换保留哪些解","逐步从第二行消去第一行的倍数，两条直线始终经过原来的公共解。","减去第一行的倍数",0,2,0,.25,(g,k)=>{
    const a=2-k,b=3-k,c=5-2*k,p=graph(g,124,157,53);
    p.line(-.1,2.1,2.8,-.8,g.colors.teal);p.line(-.1,(c+.1*a)/b,2.8,(c-2.8*a)/b,g.colors.accent);
    p.dot(1,1,g.colors.warn);notes(g,"固定第一行",m("x+y=2"),"第二行系数",m("("+f(a)+","+f(b)+"\\mid"+f(c)+")"));
    return "执行 "+m("R_2\\leftarrow R_2-"+f(k)+"R_1")+"。公共解始终是 "+m("(1,1)")+"。"+(k===2?"第二行已化为 y 的单独方程。":"继续移到 2 可消去第二行的 x 项。");
  });
  const rank=columnDiagram("列空间何时缩成直线","独立调整两列，尝试让列空间变成平面、直线或只含原点。",0,
    (g,p,a,b,det)=>{
      const direction=a.some(Boolean)?a:b;
      const n=det!==0?2:direction.some(Boolean)?1:0;
      if(n===1) {
        const scale=4/Math.max(...direction.map(Math.abs));
        p.line(...direction.map(v=>-v*scale),...direction.map(v=>v*scale),g.colors.accent,true);
      }
      square(p,g,a,b);
      notes(g,"由两列张成",m("\\operatorname{rank} A="+n),m("\\dim\\ker A="+(2-n)));
      const row=a[0]||b[0]?0:1;
      return ["两列均为零，列空间只含原点，核是整个平面。",
        "两列共线且有非零列，列空间是一条直线。核由 "+m("("+[-b[row],a[row]].join(",")+")")+" 张成。",
        "两列的有向面积不为零，列空间是整个平面，核只有零向量。"][n]+"秩与零度之和为 "+m(n+"+"+(2-n)+"=2")+"。";
    });
  const dependence=model("两条生成方向能否覆盖平面","固定第一向量，转动第二向量。观察平行四边形退化时的线性关系。","夹角（度）",0,180,45,15,(g,d)=>{
    const a=d*Math.PI/180,[x,y]=rotation(a),p=graph(g,124,163,64);square(p,g,[1,0],[x,y]);
    notes(g,"两向量均为单位向量",m("\\theta="+d+"^\\circ"),m("\\det=\\sin\\theta"),d%180===0?"线性相关":"线性无关");
    return d%180===0?"两个方向共线，因此存在非零系数使线性组合为零；张成空间的维数是 "+m("1")+"。":"有向面积为 "+m(f(y))+"，两向量独立，平面中的每个向量都由它们唯一表示。";
  });
  const coordinates=model("同一向量在斜基中的坐标","改变第二基向量的斜度，保持目标向量不动。读出目标向量的两项系数。","第二基向量的横坐标",-1,2,1,.25,(g,t)=>{
    const p=graph(g,118,175,43),a=2-t,b=1;p.vector(1,0,g.colors.teal);p.vector(t,1,g.colors.teal);
    p.line(a,0,2,1,g.colors.muted,true);p.vector(a,0,g.colors.warn);p.dot(2,1,g.colors.accent,6);
    notes(g,"固定目标向量",m("v=(2,1)"),m("B=(e_1,("+f(t)+",1))"),m("[v]_B=("+f(a)+","+b+")"));
    return "第一基向量走 "+m(f(a))+" 份，第二基向量走 "+m("1")+" 份，合到固定点 "+m("(2,1)")+"。基改变时，坐标随之改变。";
  });
  const affine=model("移动方程右端，比较解集","固定同一行系数，只改变第二个方程的右端。两条平行线在哪个位置重合？","第二个方程的右端",0,4,2,.25,(g,t)=>{
    const p=graph(g,154,134,30);
    p.line(-2,3,3,-2,g.colors.teal);p.line(-1,t/2+1,3,t/2-3,g.colors.accent,true);
    notes(g,"两个方程",m("x+y=1"),m("2x+2y="+f(t)),t===2?"有无穷多解":"无解");
    return t===2?"两行连同右端成比例。解集为 "+m("(1,0)+s(-1,1)")+"，其方向是齐次方程的解空间。":"系数始终成比例，右端比例不一致。增广矩阵的秩增至 "+m("2")+"，方程组不相容。";
  });
  const rational=model("有理数在加法和乘法下封闭","沿数轴选择有理数，比较它与固定分数的和、积。","分子",-4,4,1,1,(g,n)=>{
    const p=graph(g,164,120,38),x=n/3;
    for(let k=-3;k<=3;k++)p.line(k,-.09,k,.09,g.colors.muted);
    [[x,.65,g.colors.accent],[x+.5,0,g.colors.teal],[x*.5,-.65,g.colors.warn]].forEach(([z,y,c])=>p.dot(z,y,c,6));
    notes(g,"三个数的横坐标",m("x="+n+"/3"),m("x+1/2="+(2*n+3)+"/6"),m("x/2="+n+"/6"));
    return "紫点表示原数，绿点表示和，红点表示积。它们都有整数分子、非零整数分母，因此都在 "+m("\\mathbb Q")+" 中。";
  });
  const conjugate=model("复平面上的共轭","上下移动虚部，观察共轭如何反转垂直方向。","虚部",-2,2,1,.25,(g,t)=>{
    const p=graph(g);p.vector(1,t,g.colors.accent);p.vector(1,-t,g.colors.teal);
    p.line(1,t,1,-t,g.colors.muted,true);
    notes(g,"互为镜像的两点",m("z=1+bi"),m("\\bar z=1-bi"),m("z\\bar z="+f(1+t*t)));
    return "取 "+m("b="+f(t))+"，两个复数互为共轭，模长相等。它们的积为实数 "+m(f(1+t*t))+"。";
  });
  const eigen=model("两个特征方向在迭代中怎样伸缩","给同一向量反复施加对角矩阵。逐次比较两个坐标分量。","矩阵的幂次",0,6,1,1,(g,n)=>{
    const p=graph(g,104,180,39),a=Math.pow(1.2,n),b=Math.pow(.7,n);
    p.line(0,0,3.9,0,g.colors.teal);p.line(0,0,0,3.3,g.colors.warn);
    p.path(sample(0,n,n||1,k=>[1.2**k,.7**k]),g.colors.muted);
    p.vector(a,b);p.line(a,0,a,b,g.colors.muted,true);p.line(0,b,a,b,g.colors.muted,true);
    notes(g,"沿两个特征方向",m("\\lambda_1=1.2"),m("\\lambda_2=0.7"),m("k="+n));
    return m("A=\\operatorname{diag}(1.2,0.7)")+" 的第 "+m(n)+" 次幂把 "+m("(1,1)")+" 送到 "+m("(1.2^{"+n+"},0.7^{"+n+"})")+"，约为 "+m("("+f(a)+","+f(b)+")")+"。";
  });
  const jordan=model("若尔当块的幂与特征直线","迭代同一切变。特征直线保持不动，广义特征向量沿它逐步平移。","迭代次数",0,7,1,1,(g,n)=>{
    const p=graph(g,46,165,34);
    p.line(0,0,7.8,0,g.colors.teal);p.line(0,1,7.8,1,g.colors.pale,true);
    for(let i=0;i<=n;i++)p.dot(i,1,i===n?g.colors.accent:g.colors.muted,i===n?6:3);
    p.vector(n,1);notes(g,"一个二阶若尔当块",m("J=I+N"),m("N^2=0"),m("J^{"+n+"}=I+"+n+"N"));
    return "有 "+m("Ne_2=e_1")+", "+m("Ne_1=0")+"。因此 "+m("J^{"+n+"}e_2=("+n+",1)")+"。其特征值 "+m("1")+" 的代数重数为二，特征空间仅一维。";
  });
  const disks=model("圆盘怎样约束两个特征值","固定矩阵对角元，改变非对角元。比较两圆盘与实际特征值的位置。","非对角元",0,1.5,.5,.25,(g,t)=>{
    const p=graph(g,165,121,39),s=Math.sqrt(1+t*t);
    for(const [c,col] of [[-1,g.colors.teal],[1,g.colors.accent]]) {
      p.path(sample(0,2*Math.PI,60,a=>[c+t*Math.cos(a),t*Math.sin(a)]),col,2,true);
      p.dot(c,0,col,3);
    }
    p.dot(-s,0,g.colors.warn,5);p.dot(s,0,g.colors.warn,5);
    notes(g,"圆心与半径",m("c_1=-1,\\ c_2=1"),m("r_1=r_2="+f(t)),m("\\lambda=\\pm"+f(s)));
    return "对称矩阵 "+m("A=\\begin{pmatrix}-1&t\\\\t&1\\end{pmatrix}")+" 的两个根为 "+m("\\pm\\sqrt{1+t^2}")+"。红点落在两圆盘的并中。"+(t<1?"圆盘互不相交，所以每个圆盘含一个特征值。":"圆盘相交，分开圆盘来计数的条件已消失。");
  });
  const poly=model("移过一个根，读出余数与因式","选择一个试根，读出函数值。它恰等于除以对应一次因式的余数。","试根",-2,2,1,.25,(g,t)=>{
    const p=graph(g,170,161,35),fn=x=>x*x-1;
    p.path(sample(-2,2,60,x=>[x,fn(x)]));p.dot(-1,0,g.colors.teal);p.dot(1,0,g.colors.teal);
    p.line(t,0,t,fn(t),g.colors.warn,true);p.dot(t,fn(t),g.colors.warn,6);
    notes(g,"固定多项式",m("p(x)=x^2-1"),m("a="+f(t)),m("p(a)="+f(fn(t))));
    return m("p(x)=(x-a)(x+a)+(a^2-1)")+"。当前余数为 "+m(f(fn(t)))+"，所以 "+m("x-a")+(fn(t)===0?" 整除这个多项式。":" 不是这个多项式的因式。");
  });
  const roots=model("二次多项式的根如何相遇","改变常数项，观察两个实根合并，随后进入复平面。","常数项",-2,2,-1,.25,(g,t)=>{
    const p=graph(g);const r=Math.sqrt(Math.abs(t)),horizontal=t<=0;
    p.dot(horizontal?r:0,horizontal?0:r,g.colors.teal,6);p.dot(horizontal?-r:0,horizontal?0:-r,g.colors.accent,6);
    notes(g,"复平面上的根",m("p(x)=x^2+c"),m("\\Delta=-4c="+f(-4*t)),t===0?"二重根":t<0?"两个实根":"共轭的非实根");
    return m("c="+f(t))+" 时，"+(t===0?"原点处的根有重数二；它同时使多项式与其导数为零。":t<0?"两根为 "+m("\\pm\\sqrt{"+f(-t)+"}")+"，都在实轴上。":"两根为 "+m("\\pm i\\sqrt{"+f(t)+"}")+"，互为共轭。");
  });
  const gcd=model("从根的重数提取公因式","改变第二个多项式中同一因式的重数，比较最大公因式和最小公倍式。","第二个重数",0,5,1,1,(g,n)=>{
    const counts=[2,n,Math.min(2,n),Math.max(2,n)];
    ["f","g","\\gcd","\\mathrm{lcm}"].forEach((name,r)=>{
      g.text(36,52+47*r,m(name),"start");
      for(let c=0;c<counts[r];c++)g.rect(110+36*c,31+47*r,24,24,r<2?g.colors.pale:g.colors.teal);
    });
    notes(g,"同一因式的重数",m("f=(x-1)^2"),m("g=(x-1)^{"+n+"}"),m("\\deg\\gcd="+Math.min(2,n)));
    return "比较各因式的指数。最大公因式取较小指数 "+m(Math.min(2,n))+"，最小公倍式取较大指数 "+m(Math.max(2,n))+"。";
  });
  const symmetric=model("交换变量后哪些值不变","让两个变量沿相反方向移动。比较对称取值与有序取值的变化。","第一个变量",-2,2,1,.5,(g,t)=>{
    const x=t,y=1-t,p=graph(g,155,150,36);p.dot(x,y,g.colors.accent,6);p.dot(y,x,g.colors.teal,5);
    p.line(-2,-2,2.5,2.5,g.colors.muted,true);
    notes(g,"镜像交换两变量",m("x+y=1"),m("xy="+f(x*y)),m("x^2+y^2="+f(x*x+y*y)));
    return "紫点 "+m("("+f(x)+","+f(y)+")")+" 与绿点交换变量。对称量满足 "+m("x^2+y^2=(x+y)^2-2xy="+f(x*x+y*y))+"。";
  });
  const smith=model("多项式矩阵的一步消元","把行倍加的系数从零调到完整消元，观察行列式始终相同。","倍加系数",0,1,0,.25,(g,t)=>{
    const v=f(1-t),labels=[["x","0"],[t===1?"0":v+"x","x^2"]];
    labels.forEach((row,r)=>row.forEach((s,c)=>{
      g.rect(48+c*122,62+r*67,108,54,r===1&&c===0?g.colors.pale:"#f4f4f9");g.text(101+c*122,93+r*67,m(s));
    }));
    notes(g,"行倍加消元",m("R_2\\gets R_2-tR_1"),m("t="+f(t)),m("\\det=x^3"));
    return "操作矩阵的行列式为 "+m("1")+"，在多项式环上可逆。"+(t===1?"现已得到对角形，首项 "+m("x")+" 整除次项 "+m("x^2")+"。":"左下角系数为 "+m(v)+"，最终可消成零。");
  });
  const quadratic=model("二次型的正负方向","沿单位圆拖动箭头端点，读出不定二次型的值及其零点。","方向角（度）",0,360,45,1,(g,d)=>{
    const p=graph(g,161,121,74),a=d*Math.PI/180,[x,y]=rotation(a),q=x*x-y*y;
    p.path(sample(0,2*Math.PI,72,z=>rotation(z)),g.colors.muted);p.line(-1.1,-1.1,1.1,1.1,g.colors.pale,true);
    p.line(-1.1,1.1,1.1,-1.1,g.colors.pale,true);p.vector(x,y,Math.abs(q)<1e-7?g.colors.muted:q>0?g.colors.teal:g.colors.warn);
    g.handle(161+74*x,121-74*y,g.colors.accent);
    notes(g,"单位圆上的取值",m("Q=x^2-y^2"),m("\\theta="+d+"^\\circ"),m("Q="+f(q)));
    return "方向 "+m("(\\cos\\theta,\\sin\\theta)")+" 的值是 "+m("\\cos(2\\theta)="+f(q))+"。两条对角线给出非零的零值方向，坐标轴分别给出正、负方向。";
  });
  quadratic.drag=(x,y)=>((Math.atan2(121-y,x-161)*180/Math.PI)+360)%360;
  const positivity=model("二次型水平集的形状","移动对称矩阵的交叉项。看正定椭圆怎样退化，然后出现双曲线。","交叉项系数",-2,2,0,.25,(g,t)=>{
    const p=graph(g,169,122,33),bulge=Math.SQRT1_2;
    const map=(u,v)=>[(u+v)*bulge,(u-v)*bulge];
    const a=1+t,b=1-t;
    if(a>0&&b>0) p.path(sample(0,2*Math.PI,96,z=>map(Math.cos(z)/Math.sqrt(a),Math.sin(z)/Math.sqrt(b))));
    else if(a===0||b===0){
      for(const sign of [-1,1])p.path(sample(-3.5,3.5,2,s=>a===0?map(s,sign/Math.sqrt(b)):map(sign/Math.sqrt(a),s)));
    }else for(const sign of [-1,1]){
      const points=sample(-1.35,1.35,64,s=>a>0?map(sign*Math.cosh(s)/Math.sqrt(a),Math.sinh(s)/Math.sqrt(-b)):map(Math.sinh(s)/Math.sqrt(-a),sign*Math.cosh(s)/Math.sqrt(b)));
      p.path(points);
    }
    notes(g,"单位水平集",m("Q=x^2+2txy+y^2"),m("\\Delta_1=1"),m("\\Delta_2="+f(1-t*t)));
    return "两个特征值为 "+m(f(a))+" 与 "+m(f(b))+"。"+(Math.abs(t)<1?"两个顺序主子式均为正，水平集为椭圆。":Math.abs(t)===1?"二次型半正定，单位水平集退化为两条平行直线。":"行列式为负，存在两个相反符号的方向，单位水平集为双曲线。");
  });
  const projection=model("正交投影与最近点","在线上移动候选点。垂足的位置固定，候选点到目标的距离实时变化。","直线上候选点的横坐标",-1,3,1,.25,(g,t)=>{
    const p=graph(g,130,163,47),d=Math.hypot(1-t,1);
    p.line(-2.2,0,3.7,0,g.colors.teal);p.line(1,1,1,0,g.colors.muted,true);
    p.line(1,1,t,0,g.colors.warn);p.dot(1,1,g.colors.accent,6);p.dot(t,0,g.colors.warn,6);
    notes(g,"目标与候选点",m("v=(1,1)"),m("w=("+f(t)+",0)"),m("\\|v-w\\|="+f(d)));
    return m("\\|v-w\\|^2=1+(1-t)^2="+f(d*d))+"。"+(t===1?"此时误差正交于整条子空间，达到唯一最短距离。":"垂足为 "+m("(1,0)")+"，在垂足以外需要额外付出水平方向的误差。");
  });
  const angle=model("内积如何读取夹角","固定水平单位向量，转动另一个单位向量，看内积何时变号。","夹角（度）",0,180,60,15,(g,d)=>{
    const a=d*Math.PI/180,[x,y]=rotation(a),p=graph(g,160,171,80);
    p.path(sample(0,Math.PI,60,z=>rotation(z)),g.colors.pale);p.vector(1,0,g.colors.teal);p.vector(x,y);
    p.line(x,y,x,0,g.colors.warn,true);
    notes(g,"两个单位向量",m("\\theta="+d+"^\\circ"),m("\\|u\\|=\\|v\\|=1"),m("\\langle u,v\\rangle="+f(x)));
    return "内积是第二向量在第一单位向量方向上的有符号投影 "+m("\\cos\\theta="+f(x))+"。"+(d===90?"两向量正交。":d===0||d===180?"柯西–施瓦茨不等式在此取等号。":"其绝对值小于两个向量的长度乘积。");
  });
  const orthogonal=model("旋转同时保持长度和夹角","旋转一组直角基，比较它们的长度、内积及围成的面积。","旋转角（度）",0,360,45,15,(g,d)=>{
    const p=graph(g,164,123,54),a=d*Math.PI/180,[x,y]=rotation(a);
    p.path([[0,0],[1,0],[1,1],[0,1]],g.colors.muted,1.5,true);square(p,g,[x,y],[-y,x]);
    notes(g,"旋转后的两列",m("\\theta="+d+"^\\circ"),m("Q^{T}Q=I"),m("\\det Q=1"));
    return "旋转后两列分别为 "+m("("+f(x)+","+f(y)+")")+" 和 "+m("("+f(-y)+","+f(x)+")")+"，长度均为一，内积始终为零。";
  });
  const spectral=model("旋转特征基，重建同一谱的矩阵","保持两个特征值不变，旋转特征向量，观察单位圆的像如何随之转动。","特征基旋转角（度）",0,180,30,15,(g,d)=>{
    const p=graph(g,166,120,43),[c,s]=rotation(d*Math.PI/180);
    const v=(u,w)=>[u*c-w*s,u*s+w*c];
    p.path(sample(0,2*Math.PI,72,a=>v(2*Math.cos(a),Math.sin(a))),g.colors.accent,2.4,true);
    p.vector(...v(2,0),g.colors.teal);p.vector(...v(0,1),g.colors.warn);
    notes(g,"谱保持不变",m("\\lambda_1=2,\\ \\lambda_2=1"),m("\\operatorname{tr} A=3"),m("\\det A=2"));
    return m("A=Q\\operatorname{diag}(2,1)Q^T")+" 的正交特征方向随 "+m("\\theta="+d+"^\\circ")+" 旋转，而迹与行列式分别固定为两特征值之和与积。";
  });
  const dual=model("一个线性泛函的等值直线","改变泛函中第二坐标的权，观察零等值线、单位等值线和固定点的读数。","第二坐标的权",-2,2,1,.25,(g,t)=>{
    const p=graph(g,163,122,34);
    for(const [k,color] of [[0,g.colors.muted],[1,g.colors.teal]]){
      const v=2.4/Math.max(1,Math.abs(t));p.line(k+t*v,-v,k-t*v,v,color);
    }
    p.dot(1,1,g.colors.warn,6);
    notes(g,"固定测试向量",m("v=(1,1)"),m("\\ell(x,y)=x+ty"),m("\\ell(v)="+f(1+t)));
    return "灰线是 "+m("\\ker\\ell")+"，绿线上的向量都被送到 "+m("1")+"。对于 "+m("\\ell=e^1+"+f(t)+"e^2")+"，固定点的读数为 "+m(f(1+t))+"。";
  });
  const bilinear=model("固定一个输入后观察双线性配对","让第二向量绕单位圆转动，比较普通内积与有向面积这两种配对。","第二向量的方向角（度）",0,360,60,15,(g,d)=>{
    const p=graph(g,146,136,61),[x,y]=rotation(d*Math.PI/180);square(p,g,[1,0],[x,y]);
    notes(g,"固定第一个向量",m("u=(1,0)"),m("u^Tv="+f(x)),m("\\det[u,v]="+f(y)));
    return "对 "+m("u=e_1")+"，内积读取 "+m("v_x="+f(x))+"，交错配对读取 "+m("v_y="+f(y))+"。交换输入时，前者不变，后者变号。";
  });
  const adjoint=model("把矩阵从内积的一侧移到另一侧","固定两个测试向量，调节切变系数。左右两边各以不同的矩阵作用，比较内积值。","切变系数",-1,2,1,.25,(g,t)=>{
    const p=graph(g,136,158,42);p.vector(1+t,1,g.colors.accent);p.vector(1,t,g.colors.teal);
    notes(g,"固定测试向量",m("u=(1,1),\\ v=e_1"),m("\\langle Au,v\\rangle="+f(1+t)),m("\\langle u,A^T v\\rangle="+f(1+t)));
    return "对切变 "+m("A(x,y)=(x+ty,y)")+"，紫色向量为 "+m("Au")+"，绿色为 "+m("A^Tv")+"；把矩阵移到实欧氏内积的另一侧时须转置。";
  });
  const gram=model("从第二向量中逐步去掉投影","调节所减去的水平分量，观察剩下的向量何时与第一基向量正交。","减掉的第一向量倍数",0,2,0,.25,(g,t)=>{
    const p=graph(g,110,168,54),x=2-t;
    p.vector(1,0,g.colors.teal);p.vector(2,1,g.colors.muted);p.vector(x,1,g.colors.accent);
    p.line(x,1,2,1,g.colors.warn,true);
    notes(g,"第二个向量",m("v=(2,1)"),m("w=v-te_1"),m("\\langle e_1,w\\rangle="+f(x)));
    return "减去 "+m(f(t))+" 份第一向量，目前剩下 "+m("("+f(x)+",1)")+"。"+(t===2?"余向量已经正交。将它归一化就得到标准正交基的第二向量。":"将系数调到原投影长度才能得到与第一向量正交的余量。");
  });
  const conjugateInner=model("复内积中的共轭为什么必要","把复数沿单位圆旋转，对比其平方与共轭乘积。","复相位角（度）",0,360,45,15,(g,d)=>{
    const p=graph(g,155,123,72),a=d*Math.PI/180,[x,y]=rotation(a);
    p.path(sample(0,2*Math.PI,60,t=>rotation(t)),g.colors.pale);
    p.vector(x,y);p.vector(...rotation(2*a),g.colors.warn);p.dot(1,0,g.colors.teal);
    notes(g,"复数与平方",m("z=e^{i\\theta}"),m("z^2=e^{2i\\theta}"),m("\\bar z z=1"));
    return "紫箭头为 "+m("z")+"，红箭头为 "+m("z^2")+"。共轭乘积 "+m("\\bar z z")+" 始终为正实数，使一维复空间上的自内积可以度量长度。";
  });
  const crt=model("用两个不同点的余数还原多项式","固定在零处的余数，移动在一处的余数，画出满足两者的一次多项式。","在一处的余数",-2,3,2,.5,(g,t)=>{
    const p=graph(g,103,143,32),s=t-1;
    p.line(-.25,1-.25*s,1.25,1+1.25*s);p.dot(0,1,g.colors.teal);p.dot(1,t,g.colors.warn);
    notes(g,"两个指定的余数",m("f(0)=1"),m("f(1)="+f(t)),m("f=1+("+f(s)+")x"));
    return "两个一次模数 "+m("x")+"、"+m("x-1")+" 互素。因此图上的一次多项式是模 "+m("x(x-1)")+" 唯一的次数低于二的代表。";
  });
  const trace=model("沿对角线读取迹","改变矩阵的对角元，使两格变化互相抵消，并观察特征值、迹与行列式。","第一个对角元",-1,3,1,.25,(g,t)=>{
    const p=graph(g,120,139,24),v=2-t;
    p.vector(t,0,g.colors.teal);p.vector(0,v,g.colors.accent);
    notes(g,"对角矩阵",m("A=\\operatorname{diag}(t,2-t)"),m("\\operatorname{tr} A=2"),m("\\det A="+f(t*v)));
    return "对角线上是 "+m(f(t))+" 与 "+m(f(v))+"。它们的和始终为二，行列式则是它们的乘积 "+m(f(t*v))+"。";
  });
  const cramer=model("一组方程的解与两个替换行列式","固定两列系数，调整右端。由有向面积比读出公共解。","右端的第一分量",-1,3,1,.25,(g,t)=>{
    const p=graph(g,170,145,34),x=(t+1)/2,y=(t-1)/2;
    p.vector(1,1,g.colors.accent);p.vector(1,-1,g.colors.teal);p.vector(t,1,g.colors.warn);
    notes(g,"两列与右端",m("b=("+f(t)+",1)"),m("x="+f(x)),m("y="+f(y)));
    return "有 "+m("x+y="+f(t))+" 与 "+m("x-y=1")+"。分母行列式为 "+m("-2")+"，分别替换第一、第二列所得行列式为 "+m(f(-2*x))+"、"+m(f(-2*y))+"，相除得到图中坐标。";
  });
  const chpoly=model("把特征值代入特征多项式","移动标量，检查特征矩阵何时退化。","试验特征值",0,3,1,.25,(g,t)=>{
    const p=graph(g,122,144,34),fn=x=>(x-1)*(x-2);
    p.path(sample(-.3,3.2,64,x=>[x,fn(x)]));p.dot(1,0,g.colors.teal);p.dot(2,0,g.colors.teal);
    p.dot(t,fn(t),g.colors.warn,5);
    notes(g,"三角矩阵的对角元",m("1,\\quad 2"),m("\\lambda="+f(t)),m("\\det(\\lambda I-A)="+f(fn(t))));
    return m("A=\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}")+" 的特征多项式是 "+m("(\\lambda-1)(\\lambda-2)")+"。当前行列式为 "+m(f(fn(t)))+"，"+(fn(t)===0?"核含非零向量，此数是特征值。":"特征矩阵可逆，此数不是特征值。");
  });
  const nodes=model("改变一个节点，观察范德蒙取值表","固定头两个节点，改变第三个节点。观察哪两行会在节点重合时变得相同。","第三个节点",-2,3,2,.5,(g,t)=>{
    const values=[0,1,t];
    values.forEach((v,i)=>[1,v,v*v].forEach((w,j)=>{
      g.rect(30+94*j,33+58*i,83,46,i===2?g.colors.pale:"#f3f3f7");
      g.text(71+94*j,60+58*i,m(f(w)));
    }));
    notes(g,"三个节点",m("0,\\quad1,\\quad"+f(t)),m("\\det V=t(t-1)"),m("\\det V="+f(t*(t-1))));
    return "三行都是 "+m("(1,x,x^2)")+" 对三个节点的取值。有向差的乘积是 "+m("1\\cdot"+f(t)+"\\cdot("+f(t)+"-1)="+f(t*(t-1)))+"。"+(t===0||t===1?"当前有两行完全相同。":"三个节点两两不同。");
  });
  const mapping=model("从箭头的落点辨认单射与满射","改变最后一个输入的落点，逐个检查右侧目标各被命中几次。","第三个输入的像",1,3,3,1,(g,t)=>{
    for(let i=1;i<=3;i++){
      const row=21+52*i,dest=21+52*(i===3?t:i);
      g.line(73,row,253,dest,i===3?g.colors.accent:g.colors.muted);
      g.dot(73,row,g.colors.teal,7);g.dot(253,row,g.colors.warn,7);
      g.text(49,row+4,m("a_"+i));g.text(280,row+4,m("b_"+i));
    }
    notes(g,"固定前两个像",m("a_1\\mapsto b_1"),m("a_2\\mapsto b_2"),m("a_3\\mapsto b_"+t));
    return t===3?"每个目标恰有一个来源。此映射同时单且满，有唯一的逆映射。":"第三个输入也落在 "+m("b_"+t)+" 上，因此它有两个原像；"+m("b_3")+" 没有原像。此映射既非单射也非满射。";
  });
  const gramMatrix=model("把基向量的内积填成一张表","改变第二向量在横轴上的分量，观察格拉姆矩阵的非对角元与长度平方。","第二向量的横坐标",-2,2,1,.25,(g,t)=>{
    const p=graph(g,154,157,52);p.vector(1,0,g.colors.teal);p.vector(t,1,g.colors.accent);
    notes(g,"基向量的内积",m("g_{11}=1"),m("g_{12}=g_{21}="+f(t)),m("g_{22}="+f(t*t+1)));
    return "取 "+m("u=(1,0),v=(t,1)")+"。它们的格拉姆行列式恒为 "+m("1(1+t^2)-t^2=1")+"，反映这两支向量总独立。"+(t===0?"此时格拉姆矩阵就是单位阵。":"非对角元给出斜基方向的内积。");
  });
  const leastSquares=model("调整常数，比较观测残差平方和","两次观测的纵坐标分别为一和三。移动水平拟合线，比较两段残差。","拟合常数",0,4,1,.25,(g,t)=>{
    const p=graph(g,70,198,40);p.line(.2,t,5.7,t,g.colors.accent);
    p.line(1,t,1,1,g.colors.warn);p.line(4,t,4,3,g.colors.warn);
    p.dot(1,1,g.colors.teal,6);p.dot(4,3,g.colors.teal,6);
    notes(g,"两段残差",m("r_1="+f(t-1)),m("r_2="+f(t-3)),m("\\|r\\|^2="+f((t-1)**2+(t-3)**2)));
    return m("(t-1)^2+(t-3)^2=2(t-2)^2+2")+"。"+(t===2?"当前水平线使残差平方和达到最小值二。":"向两次观测的均值二移动，可降低平方和。");
  });
  const mirror=model("沿法向翻转，保留切向分量","转动镜面法向，观察固定向量的反射以及它到镜面的垂足。","镜面法向的角度（度）",0,180,45,15,(g,d)=>{
    const p=graph(g,158,121,77),[c,s]=rotation(d*Math.PI/180),x=1-2*c*c,y=-2*c*s;
    p.line(-1.25*s,1.25*c,1.25*s,-1.25*c,g.colors.muted);
    p.vector(1,0,g.colors.teal);p.vector(x,y,g.colors.accent);p.line(1,0,x,y,g.colors.warn,true);p.dot((1+x)/2,y/2,g.colors.warn);
    notes(g,"固定输入",m("v=(1,0)"),m("S_uv=v-2(v\\cdot u)u"),m("\\|S_uv\\|=1"));
    return "对单位法向 "+m("u=(\\cos\\theta,\\sin\\theta)")+"，反射像约为 "+m("("+f(x)+","+f(y)+")")+"。虚线连接原点以外的输入端点和像端点，中点是它们在镜面上的公共垂足。";
  });
  const formRank=model("观察双线性型的两个核","改变配对矩阵的第二个对角元，观察何时有非零输入与所有另一侧输入配对为零。","第二个对角元",-2,2,0,.25,(g,t)=>{
    const p=graph(g,160,124,45);p.vector(1,0,g.colors.teal);p.vector(0,t,g.colors.accent);p.dot(0,0,g.colors.muted,3);
    if(t===0)p.line(0,-2,0,2,g.colors.warn,true);
    notes(g,"配对矩阵",m("G=\\operatorname{diag}(1,t)"),m("\\det G="+f(t)),m("\\operatorname{rank}G="+(t===0?1:2)));
    return t===0?"当前配对为 "+m("g(x,y)=x_1y_1")+"。左右两边的竖直方向对所有输入都给出零，故两个根空间都是纵轴。":"配对矩阵可逆。每个非零输入都能找到另一个向量使配对非零，左右根空间都仅含零向量。";
  });
  const light=model("沿空间方向移动，穿过光锥","固定时间坐标为一，只改变第一空间坐标。在一个时空平面截面中辨认时间、光与空间向量。","空间坐标",-2,2,.5,.25,(g,t)=>{
    const p=graph(g,165,139,48);p.line(-1.8,-1.8,1.8,1.8,g.colors.teal);p.line(-1.8,1.8,1.8,-1.8,g.colors.teal);
    p.line(-2,1,2,1,g.colors.muted,true);p.vector(t,1,g.colors.accent);
    const q=t*t-1;notes(g,"时空截面",m("v=(x,0,0,1)"),m("g(v,v)="+f(q)),q===0?"光向量":q<0?"时间向量":"空间向量");
    return "两条绿线给出零自配对的方向。当前 "+m("x="+f(t))+"，所以 "+m("g(v,v)=x^2-1="+f(q))+"。洛伦兹变换保持这个值及其符号。";
  });
  const scientific=value=>{
    if(value===0) return "0";
    if(Math.abs(value)>=.001) return f(value);
    const [mantissa,exponent]=value.toExponential(2).split("e");
    return mantissa+"\\times10^{"+Number(exponent)+"}";
  };
  function truncatedDiagonal(title,prompt,parameter,max,eigenvalues,term,target,power,symbol,formula) {
    return model(title,prompt,parameter,1,max,2,1,(g,n)=>{
      const px=k=>36+275*k/max,py=v=>136-45*v;
      g.line(px(0),py(0),px(max),py(0),g.colors.pale);
      g.line(px(0),26,px(0),211,g.colors.pale);
      const results=[];
      for(const [a,color] of [[eigenvalues[0],g.colors.accent],[eigenvalues[1],g.colors.teal]]){
        const path=[[px(0),py(0)]];let sum=0;
        for(let k=0;k<n;k++){sum+=term(a,k);path.push([px(k+1),py(sum)]);}
        const limit=target(a);g.line(px(0),py(limit),px(max),py(limit),color,true);
        g.path(path,color,2.4);g.dot(px(n),py(sum),color,5);
        results.push([sum,limit]);
      }
      g.text(174,223,"已累加的项数");
      const highest=power(n),maxError=Math.max(...results.map(([s,l])=>Math.abs(s-l)));
      notes(g,"对角项的部分和",m("s_1="+f(results[0][0])),m("s_2="+f(results[1][0])),m("k_{\\max}="+highest));
      return "取 "+m("A=\\operatorname{diag}("+eigenvalues.map(f).join(",")+")")+"。"+formula+"紫线与绿线分别累加两条对角线上的前 "+m(n)+" 项，虚线为 "+m(symbol)+" 的精确对角元。当前最大对角误差约为 "+m(scientific(maxError))+"。";
    });
  }
  const factorial=n=>{let result=1;for(let i=2;i<=n;i++)result*=i;return result;};
  const matrixSin=truncatedDiagonal("逐项生成矩阵正弦","累加奇次幂，比较两条特征方向上的部分和及其目标值。","累加的奇次项数",8,[2,-1],
    (a,k)=>(-1)**k*a**(2*k+1)/factorial(2*k+1),Math.sin,n=>2*n-1,"\\sin A",
    "第一个点来自一次项，下一项为 "+m("-A^3/3!")+"。");
  const matrixCos=truncatedDiagonal("逐项生成矩阵余弦","从单位矩阵起步，每次增加一个偶次幂项，读出近似值怎样围绕极限变化。","累加的偶次项数",8,[2,-1],
    (a,k)=>(-1)**k*a**(2*k)/factorial(2*k),Math.cos,n=>2*n-2,"\\cos A",
    "第一个部分和是 "+m("I")+"，第二个是 "+m("I-A^2/2!")+"。");
  const matrixLog=truncatedDiagonal("逐项生成单位阵附近的矩阵对数","固定两个模小于一的特征值，观察一支部分和交错、另一支沿同一方向接近目标。","累加的对数级数项数",16,[.6,-.6],
    (a,k)=>(-1)**k*a**(k+1)/(k+1),Math.log1p,n=>n,"\\log(I+A)",
    "相应的标量目标是 "+m("\\log(1.6)")+" 与 "+m("\\log(0.4)")+"。");
  const fields = {
    "行列式": [
      [/范德蒙/,nodes],[/线性方程组|系数行列式|克拉默/,cramer],[/逆序|排列/,inversions],[/三阶|余子式|展开|递归|子式/,minors],[/.*/,area]
    ],
    "矩阵": [
      [/共轭转置/,conjugateInner],[/共轭/,conjugate],[/幂等/,projection],[/对合/,mirror],[/幂零/,jordan],[/纯量|对角矩阵|迹|分块对角/,trace],[/相抵|阶梯形|初等|增广/,eliminate],[/乘法|乘积|柯西|分块矩阵/,compose],
      [/转置/,adjoint],[/伴随矩阵|非异|求逆|分块行列式/,area],[/.*/,shear]
    ],
    "线性空间": [
      [/数域/,rational],[/方程组|基础解系/,affine],[/秩|子式/,rank],[/过渡|坐标|同构|基的扩充|基与维数|基的判定/,coordinates],
      [/.*/,dependence]
    ],
    "线性映射": [
      [/^单射$|^满射$|^双射$|原像|逆映射/,mapping],[/像与核|秩与零度/,rank],[/不变子空间/,jordan],[/相似|换基/,spectral],[/复合|代数/,compose],[/.*/,shear]
    ],
    "多项式": [
      [/中国剩余/,crt],[/公因|公倍|互素|贝祖|因式分解/,gcd],[/对称|多元|单项式|齐次/,symmetric],
      [/共轭根|重数|无重|判别式|结式|韦达|基本定理|根数/,roots],[/.*/,poly]
    ],
    "特征值": [
      [/圆盘|根对系数|连续矩阵族/,disks],[/极小|哈密顿|几何重数|上三角化/,jordan],[/特征多项式|特征矩阵/,chpoly],
      [/对角化|特征向量系|重数/,spectral],[/.*/,eigen]
    ],
    "相似标准型": [
      [/^矩阵正弦$/,matrixSin],[/^矩阵余弦$/,matrixCos],[/^矩阵对数/,matrixLog],
      [/若尔当|广义特征|循环|根子空间|幂级数|谱半径/,jordan],[/.*/,smith]
    ],
    "二次型": [
      [/LU 分解/,eliminate],[/埃尔米特|楚列斯基/,positivity],[/主子式|正定|正负性|定性/,positivity],[/.*/,quadratic]
    ],
    "内积空间": [
      [/最小二乘/,leastSquares],[/格拉姆/,gramMatrix],[/复内积/,conjugateInner],[/自伴随/,spectral],[/伴随(的|运算|算子)|映射的伴随/,adjoint],
      [/施密特|QR|标准正交基延拓/,gram],[/投影|逼近|距离|正交补|正交分解与|子空间的正交和/,projection],
      [/内积空间|夹角|长度|基本不等式|正交基与/,angle],
      [/奇异|极分解|平方根|谱|正规|舒尔|自伴随|正交化简|正交特征基/,spectral],[/.*/,orthogonal]
    ],
    "双线性型": [
      [/洛伦兹|闵可夫斯基/,light],[/镜像/,mirror],[/根子空间|秩|非退化双线性/,formRank],[/对偶|泛函|克罗内克/,dual],[/双曲|迷向/,quadratic],[/辛|交错/,area],[/保距|正交变换/,orthogonal],[/.*/,bilinear]
    ]
  };
  window.AtlasModels.byBook.linear=(entry,chapter)=>{
    const rules=fields[chapter.title] || Object.entries(fields).find(([key])=>chapter.title.endsWith(key))?.[1];
    return (rules||[[/.*/,shear]]).find(([pattern])=>pattern.test(entry.title))[1];
  };
})();

(() => {
  "use strict";
  const {math:m,number:num,decimal,span,plot,arrow,circle,diagram,resolver}=AtlasPlots;
  const models={};
  function add(key,title,prompt,label,range,draw){models[key]=diagram(title,prompt,label,range,draw);}
  const standard={min:1,max:20,start:3};
  const axis=(g,a,b,y=128)=>g.line(a,y,b,y,g.colors.muted);
  const point=(x,y)=>"("+num(x)+","+num(y)+")";
  function bars(g,values,{left=52,baseline=184,scale=126,width=412,palette}={}){
    const step=width/values.length;
    axis(g,left,left+width,baseline);
    values.forEach((v,i)=>{
      const h=Math.abs(v)*scale;
      g.rect(left+i*step+1,baseline-Math.max(0,v)*scale,Math.max(.5,step-2),h,palette?.(i)??g.colors.accent);
    });
  }
  function geometry(key,title,prompt,note,{start=6,min=0,max=24}={}){
    const cx=151,cy=113;
    add(key,title,prompt+" 也可以拖动橙色端点。","方向（单位为十五度）",{min,max,start,step:.1},(g,n)=>{
      const a=n*Math.PI/12,x=Math.cos(a),y=Math.sin(a),p=(u,v)=>[cx+76*u,cy-76*v];
      circle(g,[cx,cy],76,g.colors.muted);g.line(40,cy,259,cy,g.colors.muted);g.line(cx,18,cx,211,g.colors.muted);
      arrow(g,p(0,0),p(x,y),g.colors.accent);g.handle(...p(x,y),g.colors.warn);
      return note(g,x,y,a,p);
    });
    models[key].drag=(x,y,origin,state)=>{
      if(Math.hypot(x-cx,y-cy)<2)return state.n;
      return (Math.atan2(cy-y,x-cx)*12/Math.PI+24)%24;
    };
  }
  geometry("metric","同一向量，三把尺子","改变方向，观察距离读数何时相等。",(g,x,y)=>{
    const d1=Math.abs(x)+Math.abs(y),d2=1,di=Math.max(Math.abs(x),Math.abs(y));
    g.text(365,63,m("d_1\\approx "+num(d1)));g.text(365,110,m("d_2="+d2));g.text(365,157,m("d_\\infty\\approx "+num(di)));
    return "终点约为 "+m(point(x,y))+"。紫色线段的欧氏距离恒为一。横纵绝对位移相加给第一条读数，取较大位移给第三条。";
  },{start:3});
  add("discrete","点的位置变化不等于离散距离变化","在六个状态点间移动。什么时候距离才从零跳到一？","被选的编号",{min:1,max:6,start:2},(g,n)=>{
    axis(g,47,478);for(let k=1;k<=6;k++){g.dot(81+69*(k-1),128,k===n?g.colors.warn:k===3?g.colors.teal:g.colors.accent,k===n||k===3?7:4);g.text(81+69*(k-1),158,m(k));}
    g.text(259,69,m("d(x_3,x_"+n+")="+Number(n!==3)));
    return "绿色基准点编号为三。离散距离只比较是否同一点。当前距离为 "+m(Number(n!==3))+"。";
  });
  const ballCenter=[169,112],ballScale=48;
  add("metric-ball","三种距离如何改变球的形状","拖动测试点或改变球的半径，分别检查它落在哪些球内。","球的半径 "+m("r"),
    {min:.15,max:1.75,step:.05,start:1},(g,r,choice,{x,y})=>{
      const p=(u,v)=>[ballCenter[0]+u*ballScale,ballCenter[1]-v*ballScale];
      g.path([p(-r,-r),p(r,-r),p(r,r),p(-r,r)],g.colors.muted,1.5,true);
      circle(g,ballCenter,r*ballScale,g.colors.teal);
      g.path([p(r,0),p(0,r),p(-r,0),p(0,-r)],g.colors.accent,2,true);
      g.line(...ballCenter,...p(x,y),g.colors.warn);g.handle(...p(x,y),g.colors.warn);
      const distances=[Math.abs(x)+Math.abs(y),Math.hypot(x,y),Math.max(Math.abs(x),Math.abs(y))];
      const subscripts=["1","2","\\infty"];
      distances.forEach((d,i)=>g.text(377,63+46*i,m("d_"+subscripts[i]+"\\approx "+num(d)),
        "middle",[g.colors.accent,g.colors.teal,g.colors.muted][i]));
      const relation=d=>Math.abs(d-r)<1e-9?"=":d<r?"<":">";
      const checks=distances.map((d,i)=>m("d_"+subscripts[i]+relation(d)+"r")).join("，");
      return "测试点 "+m(point(x,y))+"。按菱形、圆、方形的顺序，"+checks+"。小于半径时在开球内，恰好等于半径时在球的边界上。";
    });
  models["metric-ball"].parameters=[
    {key:"x",label:"测试点横坐标",min:-2,max:2,step:.05,start:.75},
    {key:"y",label:"测试点纵坐标",min:-2,max:2,step:.05,start:.65}
  ];
  models["metric-ball"].drag=(x,y)=>({x:(x-ballCenter[0])/ballScale,y:(ballCenter[1]-y)/ballScale});
  models.norms=models["metric-ball"];
  add("neighborhood","一个点的邻域能否完全落在集合内？","把测试点穿过区间右端，观察绿色邻域何时失去。","点的位置（每格十分之一）",{min:1,max:15,start:8},(g,n)=>{
    const x=n/10,X=t=>82+232*t,y=134;axis(g,45,473,y);
    g.line(X(0),y,X(1),y,g.colors.accent);g.dot(X(0),y,g.colors.accent);g.dot(X(1),y,g.colors.accent);
    const r=Math.abs(1-x)/2,cx=X(x);
    if(r)g.rect(cx-232*r,y-20,464*r,8,g.colors.teal);
    g.dot(cx,y,g.colors.warn,6);g.text(X(0),166,m("0"));g.text(X(1),166,m("1"));
    return "紫色集合取 "+m("[0,1]")+"，测试点 "+m("x="+x)+"。"+(n<10?"绿带在集合内，见证点是内点。":n>10?"绿带全在集合外。":"点在边界，每个小邻域遇到两侧。");
  });
  add("continuity","输入小区间如何送进误差带？","缩小输入半径，比较输出最远点与误差线。","输入半径（每格百分之一）",{min:1,max:32,start:15},(g,n)=>{
    const h=n/100,p=plot(g,[-.45,.45],[-1.4,1.4]);p.curve(x=>3*x);
    for(const v of [-.3,.3])g.line(...p.point(-.45,v),...p.point(.45,v),g.colors.teal,true);
    for(const x of [-h,h]){g.line(...p.point(x,0),...p.point(x,3*x),g.colors.warn,true);p.dot(x,3*x,g.colors.warn);}
    return "映射 "+m("T(x)=3x")+"。输入开区间半径 "+m(h)+"，输出偏差上确界 "+m(num(3*h))+"。绿线给定 "+m("\\varepsilon=0.3")+"，"+(3*h<=.300001?"整个输入开区间通过。":"能找到输出越界的输入。");
  });
  add("tail","尾部运动在缩小的圆盘中","推进项号，红色最新点和圆心的距离如何变化？","项号 "+m("n"),{min:1,max:32,start:4},(g,n)=>{
    const c=[233,112],sc=87,r=1/n;circle(g,c,sc,g.colors.muted);circle(g,c,r*sc,g.colors.teal,g.colors.pale);
    for(let k=1;k<=n;k++)g.dot(c[0]+sc*Math.cos(1.8*k)/k,c[1]-sc*Math.sin(1.8*k)/k,k<n?g.colors.muted:g.colors.warn,k<n?2.5:5);
    g.dot(...c,g.colors.teal,4);g.text(408,109,m("d(x_n,0)=1/"+n));
    return "红点的距离是 "+m("1/"+n)+"。以此为半径的绿色闭圆盘包含以后所有项。任给正阈值，只要再往后推进就能进入相应开圆盘。";
  });
  add("cluster","缩小以候选点为中心的去心邻域","每缩小一次，哪些点仍能作聚点见证？","缩小的阶段",{min:1,max:12,start:3},(g,n)=>{
    const X=t=>130+278*t,y=127,r=1/(n+1);axis(g,53,472,y);
    g.rect(X(-r),105,556*r,14,g.colors.pale);g.dot(X(0),y,g.colors.teal,4);
    for(let i=1;i<=54;i++){const t=1/i;g.dot(X(t),y,i===n+2?g.colors.warn:g.colors.accent,i===n+2?5:2);}
    g.text(X(0),155,m("0"));g.text(426,155,m("1"));
    return "对集合 "+m("\\{1/k:k\\ge1\\}")+"，半径 "+m("1/"+(n+1))+" 的去心邻域已有红色见证项 "+m("1/"+(n+2))+"，零是聚点。";
  });
  add("cauchy","不用极限，检查所有尾项的间隔","把尾部起点拉向右边，紫色区间的宽度如何变化？","尾部起点 "+m("N"),standard,(g,n)=>{
    const X=t=>58+402*t,y=131;axis(g,57,476,y);g.rect(X(0),96,402/n,16,g.colors.pale);
    for(let i=1;i<=42;i++)g.dot(X(1/i),y,i<n?g.colors.muted:i===n?g.colors.warn:g.colors.accent,i===n?5:2.6);
    g.text(X(0),158,m(0));g.text(X(1/n),88,m("1/"+n));
    return "选 "+m("x_k=1/k")+"。紫色尾项全落在左端开放的 "+m("(0,1/"+n+"]")+"，任意两项相距严格小于 "+m("1/"+n)+"。";
  });
  add("completion","同一柯西列，在不同空间里寻找落点","看逐步逼近的零。对照上下两条轴的端点标记。","观察到的项数 "+m("n"),{min:1,max:30,start:4},(g,n)=>{
    const X=x=>142+319*x;
    for(const [y,open,name] of [[75,true,"开端点的空间"],[171,false,"加入端点的空间"]]){
      axis(g,135,475,y);g.dot(X(0),y,g.colors.teal,5.5);if(open)g.dot(X(0),y,"#f1effa",3.3);
      for(let j=1;j<=n;j++)g.dot(X(1/j),y,j===n?g.colors.warn:g.colors.accent,j===n?5:2.2);
      g.text(42,y+4,name,"start");
    }
    return "上下两图的旧点间距离相同。红点为 "+m("1/"+n)+"。下图包含零，补足这个极限。上图的空心零不属于空间。";
  });
  add("nested","把闭球一层层套起来","每次把半径减为原来的一半，公共点在哪里？","层数",{min:1,max:11,start:3},(g,n)=>{
    const c=[245,113];
    for(let k=1;k<=n;k++)circle(g,c,97*.58**(k-1),k===n?g.colors.accent:g.colors.muted,k===n?g.colors.pale:"none");
    g.dot(...c,g.colors.warn,3);g.text(411,112,m("r_n=(0.58)^{"+(n-1)+"}"));
    return "每一层都是闭球，半径 "+m("r_{"+n+"}\\approx"+num(.58**(n-1)))+"。其共同部分始终含红点，且不同的两个点不可能待在直径趋零的所有球里。";
  });
  const contractPlot=[163,17,375,208],contractRange=[-4.5,4.5];
  add("contract","从蛛网迭代中看出固定点","改变斜率、中心或起点。每一步先到函数图，再回到对角线。","迭代次数",{max:30,start:3},
    (g,n,choice,{initial,center,factor})=>{
      const p=plot(g,contractRange,contractRange,contractPlot),fn=x=>center+factor*(x-center);
      p.curve(x=>x,g.colors.muted);p.curve(fn,g.colors.teal);p.dot(center,center,g.colors.teal,5);
      const pts=[[initial,initial]];
      let x=initial;
      for(let k=0;k<n;k++){const y=fn(x);pts.push([x,y],[y,y]);x=y;}
      p.paths(pts,g.colors.accent);p.dot(x,x,g.colors.warn,4);
      g.handle(...p.point(initial,initial),g.colors.warn);
      g.text(61,83,m("T(x)=c+\\lambda(x-c)"));
      g.text(61,127,m("c="+num(center)));
      g.text(442,83,m("q=|\\lambda|="+num(Math.abs(factor))));
      g.text(442,127,m("x_{"+n+"}\\approx "+num(x,6)));
      const error=Math.abs(initial-center)*Math.abs(factor)**n;
      const observations=factor===1?"这里的映射是恒等映射，每一个点都是不动点。":factor===-1?
        "两点之间的距离保持不变，从中心外出发会在中心两侧来回交替。":factor<0?
          "从中心外出发时，迭代点在中心两侧交替并向中心靠近。":factor===0?"一次迭代就到达中心。":
            "到中心的距离每一步乘以 "+m(num(factor))+"。";
      return "从 "+m("x_0="+num(initial))+" 出发，"+m("|x_{"+n+"}-c|\\approx "+decimal(error))+"。"+observations;
  });
  models.contract.parameters=[
    {key:"factor",label:"斜率 "+m("\\lambda"),min:-1,max:1,step:.05,start:.5},
    {key:"center",label:"中心 "+m("c"),min:-1.5,max:1.5,step:.05,start:1},
    {key:"initial",label:"初始位置 "+m("x_0"),min:-1.5,max:1.5,step:.05,start:0}
  ];
  models.contract.drag=x=>({initial:contractRange[0]+(contractRange[1]-contractRange[0])*(x-contractPlot[0])/(contractPlot[2]-contractPlot[0])});
  add("dense","逐步加密一张可数点表","标记选定的目标，观察最近网点与目标的误差。","加密层数",{min:1,max:7,start:3},(g,n)=>{
    const count=2**n,X=x=>51+421*x,x=Math.sqrt(2)/2,k=Math.round(count*x),y=128;axis(g,48,474,y);
    for(let j=0;j<=count;j++)g.dot(X(j/count),y,g.colors.accent,j===k?4:2.3);
    g.line(X(x),y-33,X(x),y+30,g.colors.warn);g.dot(X(x),y-33,g.colors.warn);
    g.text(X(0),159,m(0));g.text(X(1),159,m(1));
    return "网格间距 "+m("2^{-"+n+"}")+"。目标 "+m("x=\\sqrt2/2")+" 附近最近格点为 "+m(k+"/"+count)+"，误差约 "+m(decimal(Math.abs(x-k/count)))+"。";
  });
  add("compact","从有界点列里选收敛子列","跳跃的全部点保留两支，观察选出的那一支。","已看到的项数",{min:2,max:36,start:7},(g,n)=>{
    const p=plot(g,[1,36],[-1.1,1.75]);p.curve(()=>1,g.colors.teal);p.curve(()=>-1,g.colors.muted);
    for(let k=1;k<=n;k++)p.dot(k,(-1)**k+1/(k+1),k%2?g.colors.muted:g.colors.accent,k%2?3:4);
    const k=n-n%2;p.dot(k,1+1/(k+1),g.colors.warn);
    return "图中点列 "+m("x_k=(-1)^k+1/(k+1)")+" 保持有界。先选择偶数项，紫色子列趋于一。灰色支还可选出另一个极限。";
  });
  add("distance-set","看距离下界能否被取到","将候选点从开区间内向端点移动。","逼近阶段",{min:1,max:28,start:5},(g,n)=>{
    const X=x=>84+122*x,y=125,t=1+1/(n+1);axis(g,60,470,y);
    g.line(X(1),y,X(2),y,g.colors.accent);
    for(const k of [1,2]){g.dot(X(k),y,g.colors.accent,6);g.dot(X(k),y,"#f1effa",3.5);}
    g.dot(X(0),y,g.colors.teal);g.dot(X(t),y,g.colors.warn);
    g.line(X(0),90,X(t),90,g.colors.warn);g.text(X(t)/2+42,68,m("d=1+1/"+(n+1)));
    return "绿色原点到开区间 "+m("(1,2)")+" 的距离下确界为一。红色候选的实际距离为 "+m("1+1/"+(n+1))+"。空心端点不会被取到。";
  });
  add("coordinates","逐步恢复一个无穷坐标向量","扩大保留的前缀，读出未纳入部分的二范数。","保留的坐标数 "+m("n"),{min:1,max:24,start:3},(g,n)=>{
    bars(g,Array.from({length:24},(_,i)=>2**(-i-1)),{scale:258,palette:i=>i<n?g.colors.accent:g.colors.muted});
    g.line(52+412*n/24,50,52+412*n/24,189,g.colors.warn,true);
    g.text(260,218,m("x_k=2^{-k},\\qquad \\|(I-P_n)x\\|_2=2^{-n}/\\sqrt3"));
    return "紫色表示保留坐标，灰色是后续坐标。当前尾部的二范数约 "+m(decimal(2**(-n)/Math.sqrt(3)))+"，让截断继续向后即可缩小误差。";
  });
  add("lp-functions","尖峰变窄时，对比三种范数","增加次数，看面积误差缩小而最高点仍留在一。","幂指数 "+m("n"),{min:1,max:50,start:4},(g,n)=>{
    const p=plot(g,[0,1],[0,1.13]);p.curve(x=>x**n);p.dot(1,1,g.colors.warn);
    g.path([p.point(0,0),...span(0,1,80).map(x=>p.point(x,x**n)),p.point(1,0)],g.colors.teal,1,true,"#267a7822");
    p.tickX(0);p.tickX(1);
    return "函数 "+m("f_n(t)=t^n")+" 的 "+m("\\|f_n\\|_1=1/"+(n+1))+"、"+m("\\|f_n\\|_2=1/\\sqrt{"+(2*n+1)+"}")+"。两者趋零，但最大范数仍为一。";
  });
  add("young","杨氏不等式可以读作一个平方差","移动其中一个因子，看上界何时贴到乘积。","第一因子（每格十分之一）",{min:0,max:20,start:12},(g,n)=>{
    const x=n/10,p=plot(g,[0,2],[0,2.6]);p.curve(a=>a,g.colors.accent);p.curve(a=>(a*a+1)/2,g.colors.teal);
    g.line(...p.point(x,x),...p.point(x,(x*x+1)/2),g.colors.warn);p.dot(x,x,g.colors.warn);p.dot(x,(x*x+1)/2,g.colors.teal);
    return "固定 "+m("b=1")+"，比较紫线 "+m("ab")+" 和绿线 "+m("(a^2+b^2)/2")+"。在当前 "+m("a="+x)+"，差为 "+m(num((x-1)**2/2))+"。";
  });
  add("holder","用范数框住乘积积分","改变第二个函数的倾斜程度，观察积分与其上界。","一次项系数（每格四分之一）",{min:0,max:12,start:4},(g,n)=>{
    const a=n/4,p=plot(g,[0,1],[0,4.2]),f=t=>t*(1+a*t);
    p.curve(t=>t,g.colors.muted);p.curve(t=>1+a*t,g.colors.teal);p.curve(f);
    const value=.5+a/3,bound=Math.sqrt((1+a+a*a/3)/3);
    return "将 "+m("f(t)=t")+" 与 "+m("g(t)=1+"+a+"t")+" 配对。紫线面积约 "+m(num(value))+"，而 "+m("\\|f\\|_2\\|g\\|_2")+" 约 "+m(num(bound))+"，绿线是第二个因子。";
  });
  add("convex","同一条弦能否穿过集合外部？","沿弦从左向右移动，比较闭圆盘与圆环。","弦上比例（每格十分之一）",{max:10,start:4},(g,n)=>{
    const t=n/10;
    for(const [cx,hole,tone] of [[142,0,g.colors.accent],[382,33,g.colors.teal]]){
      circle(g,[cx,109],79,tone,g.colors.pale);if(hole)circle(g,[cx,109],hole,tone,"#f1effa");
      g.line(cx-65,109,cx+65,109,tone);g.dot(cx-65+130*t,109,g.colors.warn,5);
      g.text(cx,220,hole?"圆环":"圆盘");
    }
    return "两个红点在各自弦上占同一比例 "+m(t)+"。圆盘中的弦一直留在集合内，圆环的这条弦穿过中心孔。";
  });
  geometry("project","把一根向量分成沿轴和垂直两部分","旋转向量，观察投影与余量的平方怎样互补。",(g,x,y,a,p)=>{
    arrow(g,p(0,0),p(x,0),g.colors.teal);g.line(...p(x,0),...p(x,y),g.colors.warn,true);
    g.text(385,66,m("\\langle x,e_1\\rangle\\approx"+num(x)));g.text(385,116,m("\\|x-Px\\|\\approx"+num(Math.abs(y))));
    return "绿色分量是水平投影，虚线余量始终垂直于水平轴。平方和为 "+m("\\cos^2\\theta+\\sin^2\\theta=1")+"。";
  });
  models.subspace=models.project;
  add("gram","从第二个方向扣掉沿第一方向的投影","移动紫色向量的横向分量，观察正交化后留下的箭头。","第二向量横坐标（十分位）",{min:-11,max:11,start:7},(g,n)=>{
    const a=n/10,p=plot(g,[-1.3,1.3],[-1.3,1.3],[52,26,245,219]);
    const base=p.point(0,0),u=p.point(a,.76),projection=p.point(a,0),orthogonal=p.point(0,.76);
    arrow(g,base,p.point(1,0),g.colors.muted);arrow(g,base,u,g.colors.accent);
    arrow(g,base,projection,g.colors.warn);arrow(g,base,orthogonal,g.colors.teal);
    g.line(...projection,...u,g.colors.muted,true);
    g.dot(...p.point(0,1),g.colors.teal,4);
    g.text(383,76,m("v=("+num(a)+",0.76)"));
    g.text(383,126,m("v-Pv=(0,0.76)"),"middle",g.colors.teal);
    g.text(383,172,m("e_2=(0,1)"));
    return "红箭头是第二向量在第一方向上的投影。扣除后，绿箭头与第一方向垂直，归一化则沿绿轴到达标出的单位位置。";
  });
  add("quotient","把水平线上的点视作同一个商元素","沿一条平行于子空间的线移动代表，商范数会改变吗？","代表的横坐标（每格十分之一）",{min:-15,max:15,start:8},(g,n)=>{
    const p=plot(g,[-2,2],[-1.4,1.4],[82,25,420,196]),x=n/10,y=.72;
    for(const h of [-.72,y])g.line(...p.point(-2,h),...p.point(2,h),g.colors.accent,true);
    g.dot(...p.point(x,y),g.colors.warn,6);g.line(...p.point(x,0),...p.point(x,y),g.colors.teal);
    g.text(441,126,m("M"),"start");
    return "这里 "+m("M=\\mathbb R\\times\\{0\\}")+"。红点移到 "+m(point(x,y))+"，代表改变。到水平子空间的最短距离始终为 "+m(y)+"。";
  });
  add("riesz","每个新单位方向离旧方向有多远？","依次推进新坐标，比较与上一列的距离。","当前坐标",{min:2,max:24,start:6},(g,n)=>{
    bars(g,Array.from({length:24},(_,i)=>i===n-2||i===n-1?1:0),{palette:i=>i===n-1?g.colors.warn:g.colors.teal});
    g.text(260,222,m("\\|e_n-e_{n-1}\\|_2=\\sqrt2"));
    return "红条所指的新单位方向为 "+m("e_{"+n+"}")+"，与以前的所有坐标方向正交。它到前面方向张成的子空间的距离为一。";
  });
  add("parallelogram","平行四边形的两个对角线同时改变","调整一条边，观察两对角线的平方和。","斜边横坐标（每格十分之一）",{min:-10,max:10,start:6},(g,n)=>{
    const t=n/10,c=[145,174],s=70,a=[1,0],b=[t,.9],pos=(x,y)=>[c[0]+s*x,c[1]-s*y];
    g.path([pos(0,0),pos(...a),pos(1+t,.9),pos(...b)],g.colors.muted,1.7,true);
    g.line(...pos(0,0),...pos(1+t,.9),g.colors.accent);g.line(...pos(...a),...pos(...b),g.colors.teal);
    const left=(1+t)**2+.81,right=(1-t)**2+.81;
    g.text(397,77,m("\\|a+b\\|^2="+num(left)));g.text(397,116,m("\\|a-b\\|^2="+num(right)));
    return "紫、绿两条对角线的平方和约为 "+m(num(left+right))+"，恰等于两条边各自平方的两倍和。";
  });
  add("fourier","增加投影项，读取还剩多少能量","推进奇次正弦项。比较平坦位置、跳点附近和全区间误差。","保留的奇次正弦项数",{min:1,max:24,start:3},(g,n)=>{
    const p=plot(g,[-Math.PI,Math.PI],[-1.43,1.43]),fn=t=>{
      let s=0;for(let k=1;k<=n;k++)s+=Math.sin((2*k-1)*t)/(2*k-1);
      return 4*s/Math.PI;
    };
    p.curve(()=>-1,g.colors.teal,-Math.PI,0);p.curve(()=>1,g.colors.teal,0,Math.PI);p.curve(fn);p.tickX(-Math.PI,"-\\pi");p.tickX(Math.PI,"\\pi");
    const retained=span(1,n,Math.max(1,n-1)).slice(n===1?1:0).reduce((s,k)=>s+8/(Math.PI**2*(2*k-1)**2),0);
    return "紫色部分和与方波的归一化平方误差约 "+m(num(1-retained))+"。增加正交项使余能量下降，跳点附近仍有过冲。";
  });
  add("vector-series","有限和与无穷尾部分开看","每次加入一个新正交分量，误差平方怎样累加？","截断项数",{min:1,max:18,start:3},(g,n)=>{
    bars(g,Array.from({length:18},(_,i)=>1/(i+1)),{scale:135,palette:i=>i<n?g.colors.accent:g.colors.muted});
    const edge=52+412*n/18;
    g.line(edge,55,edge,184,g.colors.teal,true);g.handle(edge,55,g.colors.teal);
    g.text(467,217,m("n="+n),"end");
    const sum=Array.from({length:n},(_,i)=>1/(i+1)**2).reduce((a,b)=>a+b,0);
    return "第 "+m(n)+" 个部分和的范数平方约为 "+m(num(sum))+"。每项长度为 "+m("1/k")+"，而平方可和使这个正交级数按范数收敛。余项范数平方至多 "+m("1/"+n)+"。";
  });
  models["vector-series"].drag=x=>(x-52)*18/412;
  add("derivative","统一误差缩小，导数却可以变大","提高频率，分别看上图曲线和下图斜率。","频率",{min:1,max:20,start:4},(g,n)=>{
    const a=plot(g,[0,Math.PI],[-1.05,1.05],[57,28,470,99]),b=plot(g,[0,Math.PI],[-1.05,1.05],[57,137,470,207]);
    a.curve(t=>Math.sin(n*t)/n);b.curve(t=>Math.cos(n*t),g.colors.teal);
    g.text(58,23,m("f_n(t)=\\sin(nt)/n"),"start");g.text(58,128,m("f_n'(t)=\\cos(nt)"),"start");
    return "紫线上图范数不超过 "+m("1/"+n)+"，一致趋零。绿线导数在零处始终等于一，因此不按统一范数趋于零函数的导数。";
  });
  models["closed-graph"]=models.derivative;
  add("eigenmodes","换一个模态，检查端点与算子读数","挑选允许的整数模态看两个端点如何固定。","模态编号 "+m("n"),{min:1,max:12,start:3},(g,n)=>{
    const p=plot(g,[0,Math.PI],[-1.15,1.15]);p.curve(x=>Math.sin(n*x));p.tickX(0);p.tickX(Math.PI,"\\pi");
    p.dot(0,0,g.colors.warn);p.dot(Math.PI,0,g.colors.warn);
    return "单位长度模型取 "+m("u(x)=\\sin("+n+"x)")+"。两端为零，施加 "+m("-d^2/dx^2")+" 后只改变倍率 "+m(n*n)+"。";
  });
  add("integral-op","看积分怎样累计前缀面积","移动上限，累积图与原图的斜率如何对应？","积分上限（每格百分之一）",{min:0,max:100,step:5,start:35},(g,n)=>{
    const t=n/100,p=plot(g,[0,1],[0,1.1]);
    p.curve(x=>x,g.colors.accent);p.curve(x=>x*x/2,g.colors.teal);
    g.path([p.point(0,0),p.point(t,t),p.point(t,0)],g.colors.accent,1,true,"#5d50b522");p.dot(t,t*t/2,g.colors.warn);p.tickX(0);p.tickX(1);
    return "紫线是输入 "+m("f(x)=x")+"，阴影累积到 "+m(t)+"，绿线给输出 "+m("(Tf)(x)=x^2/2")+"。当前积分读数 "+m(num(t*t/2))+"。";
  });
  add("equicont","同一小邻域能否同时控制整组曲线？","缩小竖线间距，观察有限代表曲线共同经过的误差带。","邻域半径（每格百分之一）",{min:1,max:25,start:18},(g,n)=>{
    const d=n/100,p=plot(g,[0,1],[-.3,1.3]);
    for(const a of [-1,-.6,-.2,.2,.6,1])p.curve(x=>a*(x-.5)+.5,g.colors.accent);
    g.rect(p.X(.5-d),p.Y(.5+d),p.X(.5+d)-p.X(.5-d),p.Y(.5-d)-p.Y(.5+d),g.colors.pale);p.dot(.5,.5,g.colors.warn);
    return "图中的函数族斜率绝对值都不大于一。输入距中点 "+m(d)+" 以内，各条输出偏差也不大于 "+m(d)+"。共同的半径体现等度连续。";
  });
  add("baire","每一步在前一个区间内避开一个点","缩小闭区间，观察此前避开的点不会重新进入。","选取阶段",{min:1,max:9,start:3},(g,n)=>{
    let a=0,b=1;
    for(let k=1;k<=n;k++){
      const ax=a,bx=b,middle=(a+b)/2,y=27+k*17,X=x=>58+411*x;
      a=middle+(b-a)/12;b=bx-(bx-ax)/12;
      g.line(X(ax),y,X(bx),y,g.colors.muted);g.dot(X(middle),y,g.colors.warn,3.7);
      g.line(X(a),y,X(b),y,g.colors.accent);g.dot(X(a),y,g.colors.accent,2.6);g.dot(X(b),y,g.colors.accent,2.6);
    }
    return "每次红点是本阶段排除的一个小障碍，紫色新区间完全位于上一步内部。有限图展示选套步骤，完备性保证无限步骤仍有共同点。";
  });
  geometry("operator","把单位圆送成椭圆","移动单位输入方向，寻找最大输出长度。",(g,x,y)=>{
    const c=[374,113],p=(u,v)=>[c[0]+51*u,c[1]-51*v];
    g.path(span(0,2*Math.PI,90).map(a=>p(2*Math.cos(a),Math.sin(a)/2)),g.colors.teal,1.6,true);
    arrow(g,c,p(2*x,y/2),g.colors.teal);g.dot(...p(2*x,y/2),g.colors.warn,5);
    return "对 "+m("T=\\operatorname{diag}(2,1/2)")+"，单位输入在当前方向的放大率约 "+m(num(Math.hypot(2*x,y/2)))+"。最大值是二，在水平轴方向取得。";
  },{start:3});
  models["open-map"]=models.operator;
  add("operator-limits","固定一个输入和每次挑最坏输入","改变投影阶数，比较两条误差线能否一同下降。","保留的坐标数 "+m("n"),{min:1,max:24,start:4},(g,n)=>{
    const p=plot(g,[1,24],[0,1.12]);p.curve(()=>1,g.colors.warn);p.curve(k=>2**(-k),g.colors.teal);p.dot(n,2**(-n),g.colors.teal,5);p.dot(n,1,g.colors.warn,5);
    p.tickX(1);p.tickX(24);
    return "前缀投影 "+m("P_n")+" 逼近恒等。取固定单位向量 "+m("x_k=\\sqrt3\\,2^{-k}")+" 时，绿点差范数 "+m("2^{-"+n+"}")+"。每次换成 "+m("e_{n+1}")+"，红点误差恒为一。";
  });
  add("uniform-bounds","比较算子的最坏增长和固定见证","推进泛函编号，哪条曲线说明范数无界会被一个固定输入察觉？","泛函编号 "+m("n"),{min:1,max:25,start:5},(g,n)=>{
    const p=plot(g,[1,25],[0,27]);p.curve(x=>x,g.colors.warn);p.curve(x=>x**.25,g.colors.teal);p.dot(n,n,g.colors.warn);p.dot(n,n**.25,g.colors.teal);
    return "取 "+m("T_nx=nx_n")+"，红线为范数 "+m(n)+"。固定平方可和的 "+m("x_k=k^{-3/4}")+" 时，绿色读数 "+m("n^{1/4}\\approx"+num(n**.25))+" 也会无界。";
  });
  geometry("functional-level","沿一组等值线读取向量","旋转被测向量，读数能覆盖什么范围？",(g,x,y,a,p)=>{
    for(const k of [-1,-.5,.5,1]){
      const v=k/Math.sqrt(2),p0=p(v-.65,v+.65),p1=p(v+.65,v-.65);
      g.line(...p0,...p1,g.colors.teal,true);
    }
    const value=(x+y)/Math.sqrt(2);g.text(394,109,m("f(x)\\approx"+num(value)));
    return "实平面泛函 "+m("f(x,y)=(x+y)/\\sqrt2")+" 的读数等于沿固定方向的坐标。旋转时会穿过不同的平行等值线。";
  });
  geometry("extension","看球的支撑线与单位测量","让测量方向转动，找出球上实现最大值的点。",(g,x,y,a,p)=>{
    g.line(...p(x+.75*y,y-.75*x),...p(x-.75*y,y+.75*x),g.colors.teal);
    g.text(377,108,m("\\sup_{\\|v\\|\\le1}\\langle v,x\\rangle=1"));
    return "绿色线是单位球在红点处的支撑线。取 "+m("f(v)=\\langle v,x\\rangle")+"，可对当前单位方向 "+m(point(x,y))+" 恰好实现读数一。";
  });
  geometry("adjoint","把同一条内积关系算两遍","调整第一向量方向，检查左右两个读数。",(g,x,y,a,p)=>{
    const t=0.5,L=2*x+(.8+2*t)*y,R=2*x+1.8*y;
    g.text(376,75,m("\\langle Tx,w\\rangle\\approx"+num(L)));g.text(376,130,m("\\langle x,T^*w\\rangle\\approx"+num(R)));
    return "取 "+m("T=\\begin{pmatrix}1&1/2\\\\0&1\\end{pmatrix}")+" 与固定 "+m("w=(2,0.8)")+"。移动紫箭头时，左、右的读数始终相等。";
  });
  add("weak","单位向量从一个坐标移到下一个","固定绿线的测量权重，然后推进红色单位向量。","活动坐标 "+m("n"),{min:1,max:28,start:4},(g,n)=>{
    bars(g,Array.from({length:28},(_,i)=>1/(i+1)),{scale:111,palette:i=>i+1===n?g.colors.warn:g.colors.teal});
    g.line(52+412*(n-.5)/28,47,52+412*(n-.5)/28,181,g.colors.warn,true);
    g.text(265,220,m("f(e_n)=1/n\\qquad\\|e_n\\|_2=1"));
    return "绿色条高为固定权重 "+m("1/k")+"，红色当前只测第 "+m(n)+" 个。这个泛函的读数 "+m("1/"+n)+" 趋零，单位向量自身的范数保持一。";
  });
  geometry("rayleigh","从转动的单位向量读出实数区间","转动方向，比较读数与两端的特征值。",(g,x,y,a,p)=>{
    const s=-x*x+2*y*y,Y=161,X=z=>315+53*(z+1);
    g.line(X(-1),Y,X(2),Y,g.colors.teal);for(const v of [-1,2]){g.dot(X(v),Y,g.colors.accent,4);g.text(X(v),Y+24,m(v));}
    g.dot(X(s),Y,g.colors.warn,6);g.text(394,77,m("\\langle Tx,x\\rangle\\approx"+num(s)));
    return "对 "+m("T=\\operatorname{diag}(-1,2)")+"，两个端点是谱点。二次型读数扫过整个实区间 "+m("[-1,2]")+"。";
  },{start:3});
  add("resolvent","复参数越靠近谱点，反解越敏感","让参数沿实轴上方移动，读出逆的放大率。","参数的实部（每格十分之一）",{min:-20,max:30,start:5},(g,n)=>{
    const t=n/10,p=plot(g,[-2.2,3.2],[-1,1.1]);
    for(const a of [-1,2])p.dot(a,0,g.colors.warn,6);
    for(const a of [-1,2])g.line(...p.point(a,0),...p.point(t,.35),g.colors.teal,true);
    p.dot(t,.35,g.colors.accent,6);p.tickX(-1);p.tickX(2);
    const d=Math.min(Math.hypot(t+1,.35),Math.hypot(t-2,.35));
    return "红点是 "+m("\\operatorname{diag}(-1,2)")+" 的谱。紫点是参数 "+m("\\lambda="+num(t)+"+0.35i")+"，与最近谱点距离约 "+m(num(d))+"，预解范数约 "+m(num(1/d))+"。";
  });
  add("neumann","求逆可以变成累加几何级数","每次加一项，与固定的逆值比一比。","最高幂 "+m("n"),{max:22,start:3},(g,n)=>{
    const p=plot(g,[0,22],[0,3.12]),f=k=>(1-.65**(k+1))/.35;p.curve(()=>1/.35,g.colors.teal);p.paths(span(0,n,Math.max(1,n)).map(k=>[k,f(k)]));p.dot(n,f(n),g.colors.warn);
    return "以 "+m("T=0.65I")+" 为例，部分逆为 "+m("\\sum_{k=0}^nT^k")+"。当前标量误差约 "+m(decimal(.65**(n+1)/.35))+"，有限乘积留下的残差正是 "+m("T^{n+1}")+"。";
  });
  add("radius","算子首幂范数与末端指数倍率","提高幂次，读出根式值怎样进入谱半径附近。","幂次 "+m("n"),{min:1,max:42,start:4},(g,n)=>{
    const p=plot(g,[1,42],[.46,1.58]),root=k=>{
      const b=.56,c=k/.56;
      return b*Math.exp(Math.asinh(c/2)/k);
    };
    p.curve(()=>.56,g.colors.teal);p.paths(span(1,n,Math.max(1,n-1)).map(k=>[k,root(k)]));p.dot(n,root(n),g.colors.warn);
    return "取 "+m("T=\\begin{pmatrix}.56&1\\\\0&.56\\end{pmatrix}")+"，其谱半径为 "+m(".56")+"。红点显示 "+m("\\|T^"+(n<10?n:"{"+n+"}")+"\\|^{1/"+n+"}\\approx"+num(root(n)))+"，一次放大并不能预测长期指数尺度。";
  });
  add("approx-eigen","单位残差趋零，却没有真零特征元","推进坐标，观察移位后同一方向的缩放。","坐标编号 "+m("n"),{min:1,max:32,start:5},(g,n)=>{
    const p=plot(g,[1,32],[0,1.15]);p.curve(()=>1,g.colors.muted);p.curve(k=>1/k,g.colors.accent);p.dot(n,1/n,g.colors.warn);
    return "对 "+m("Te_k=e_k/k")+" 取谱参数零。单位向量 "+m("e_{"+n+"}")+" 的残差为 "+m("1/"+n)+"，可以任意小。没有非零向量被算子恰好送到零。";
  });
  models["spectrum-types"]=models["approx-eigen"];
  add("shift-range","右移算子的输出始终空出首坐标","将单位输入移到不同坐标，比较输出首坐标与目标。","输入单位方向编号",{min:1,max:12,start:3},(g,n)=>{
    const values=Array.from({length:13},(_,i)=>i===n?1:0);
    bars(g,values,{scale:82,baseline:163,palette:i=>i===n?g.colors.accent:g.colors.muted});
    g.dot(52+206/13,81,g.colors.warn,5);g.line(52+206/13,85,52+206/13,163,g.colors.warn,true);
    g.text(260,211,m("Se_{"+n+"}=e_{"+(n+1)+"},\\qquad d(e_1,\\operatorname{Ran}S)=1"));
    return "紫条显示右移的输出。红点标的是目标在第一坐标的高度一，虚线标出无法填补的差。所有输出的第一坐标都是零。";
  });
  add("compact-op","无限坐标的紧算子可以按范数截断","逐次保留一个方向，最坏遗漏输出缩小多少？","保留方向数",{min:1,max:25,start:5},(g,n)=>{
    bars(g,Array.from({length:25},(_,i)=>1/(i+1)),{palette:i=>i<n?g.colors.accent:g.colors.muted});
    const edge=52+412*n/25;
    g.line(edge,55,edge,184,g.colors.teal,true);g.handle(edge,55,g.colors.teal);
    g.text(260,216,m("\\|T-T_n\\|=1/"+(n+1)));
    return "紧对角算子 "+m("Te_k=e_k/k")+" 的条高是对应单位方向的输出范数。省略部分最大的条在第 "+m(n+1)+" 个坐标，故误差范数为 "+m("1/"+(n+1))+"。";
  });
  models["compact-op"].drag=x=>(x-52)*25/412;
  add("spectral-tail","非零谱点逐步压向原点","缩小绿色阈值，数一数阈值之外仍然只有多少点。","阈值分母",{min:2,max:24,start:6},(g,n)=>{
    const X=t=>63+407*t,y=115;axis(g,52,478,y);g.rect(X(0),81,407/n,14,g.colors.pale);
    for(let k=1;k<=70;k++)g.dot(X(1/k),y,k<=n?g.colors.accent:g.colors.muted,k===n?5:2.5);
    g.dot(X(0),y,g.colors.warn,4);g.text(X(0),146,m(0));g.text(X(1),146,m(1));
    return "对角谱点为 "+m("1/k")+" 以及聚点零。当前阈值 "+m("1/"+n)+" 之外或边界恰有 "+m(n)+" 个非零谱点，其余都向零集中。";
  });
  add("fredholm","先检查右端有没有不可达分量","移动红色目标点。它到值域轴的垂直差就是相容性缺口。","右端横坐标（每格十分之一）",{min:-10,max:10,start:6},(g,n)=>{
    const p=plot(g,[-1.5,1.5],[-1.4,1.4],[103,24,416,198]),x=n/10,y=.7;
    g.line(...p.point(0,-1.3),...p.point(0,1.3),g.colors.accent);
    g.line(...p.point(0,y),...p.point(x,y),g.colors.warn,true);p.dot(x,y,g.colors.warn,5);p.dot(0,y,g.colors.teal,4);
    return "移位算子取 "+m("\\operatorname{diag}(0,1)")+"，紫色纵轴是值域。右端的第一分量是 "+m(x)+"，"+(n?"未通过相容条件。":"通过相容条件，可改变解的第一分量而不改变输出。");
  });
  resolver("functional",models);
})();

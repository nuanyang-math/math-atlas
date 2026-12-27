(() => {
  "use strict";
  const {math:m,number:num,decimal,span,plot,arrow,diagram,resolver}=AtlasPlots;
  const models=Object.create(null);
  const tau=2*Math.PI;
  const add=(key,...args)=>{models[key]=diagram(...args);};
  const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]];
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
  const mul=([x,y],[a,b])=>[x*a-y*b,x*b+y*a];
  const scale=([x,y],t)=>[x*t,y*t];
  const abs=([x,y])=>Math.hypot(x,y);
  const div=([x,y],[a,b])=>[(x*a+y*b)/(a*a+b*b),(y*a-x*b)/(a*a+b*b)];
  const polar=(r,t)=>[r*Math.cos(t),r*Math.sin(t)];
  const complex=z=>num(z[0])+(z[1]<-.00005?"-":"+")+num(Math.abs(z[1]))+"i";
  const xy=(p,z)=>p.point(...z);
  const dot=(p,z,tone,r)=>p.dot(...z,tone,r);
  const label=(g,x,y,tex,tone=g.colors.ink)=>g.text(x,y,m(tex),"middle",tone);
  function plane(g,x=34,right=218,range=1.3,top=24,ax=true){
    return plot(g,[-range,range],[-range,range],[x,top,right,top+right-x],ax);
  }
  function trace(p,fn,color,start=0,end=tau,count=96){
    p.paths(span(start,end,count).map(fn),color);
  }
  function ring(p,r,color,center=[0,0]){
    trace(p,t=>sum(center,polar(r,t)),color);
  }
  function vector(g,p,z,c=g.colors.accent,base=[0,0]){
    arrow(g,xy(p,base),xy(p,z),c);dot(p,z,c,4.2);
  }
  add("unit-roots","增加次数，单位根在同一个圈上重新排开","改变次数，观察相邻两根之间的角度如何缩小。","单位根次数",{min:2,max:36,start:5},(g,n)=>{
    const p=plane(g,152,344,1.22);
    ring(p,1,g.colors.muted);
    const points=Array.from({length:n},(_,k)=>polar(1,tau*k/n));
    g.path(points.map(z=>xy(p,z)),g.colors.teal,1.8,true);
    for(let k=0;k<n;k++)dot(p,points[k],k===1?g.colors.warn:g.colors.accent,k===1?5:3);
    trace(p,t=>polar(.37,t),g.colors.warn,0,tau/n,36);
    label(g,246,233,"\\omega_k=e^{2\\pi ik/"+n+"}");
    return "单位圆上标出的点都满足 "+m("z^{"+n+"}=1")+"。从 "+m(1)+" 到红点用一份角度 "+m("2\\pi/"+n)+"，整圈恰好有 "+m(n)+" 份。";
  });
  add("point-accumulation","缩小去心圆盘仍能找到新的点","每一步收窄检查范围，对照原点与第一个样本。","半径收缩档位",{min:2,max:24,start:5},(g,n)=>{
    const p=plane(g,149,341,1.21),r=1/n,z=k=>polar(1/k,1.2*(k-1));
    ring(p,r,g.colors.teal);ring(p,.16,g.colors.muted,[1,0]);
    for(let k=1;k<=80;k++)dot(p,z(k),k===n+1?g.colors.warn:k>n?g.colors.accent:g.colors.muted,k===n+1?5:2.3);
    dot(p,[0,0],g.colors.teal,3.2);
    label(g,410,91,"r=1/"+n);
    label(g,408,151,"|z_{"+(n+1)+"}|=1/"+(n+1));
    return "点集由 "+m("z_k=e^{1.2i(k-1)}/k")+" 组成。绿圈去掉原点仍含红点，后续项更近。右侧灰圈只含自己的中心样本，因此该样本是孤立点。";
  });
  function polarGrid(p,fn,tone){
    for(const r of [.23,.46,.69,.92])trace(p,t=>fn(polar(r,t)),tone);
    for(const a of span(0,tau,12).slice(0,-1))trace(p,r=>fn(polar(r,a)),tone,0,.92,40);
  }
  function lineBetween(g,p,z,w,tone,dashed=false){g.line(...xy(p,z),...xy(p,w),tone,dashed);}
  function sampled(g,p,fn,count,tone,max=tau){
    for(let j=0;j<count;j++)dot(p,fn(max*j/count),tone,2.5);
  }

  function polarDrag(x,y,left,right,extent,oldAngle) {
    const scale=(right-left)/(2*extent),u=(x-(left+right)/2)/scale,v=(24+(right-left)/2-y)/scale;
    const radius=Math.hypot(u,v);
    const angle=radius<.015?oldAngle:(Math.atan2(v,u)*180/Math.PI+360)%360;
    return [radius,angle];
  }
  add("plane","读出同一点的两个坐标","拖动紫色端点，或指定模与辐角，观察实部和虚部怎样组成同一个复数。","辐角（度）",
    {max:360,step:1,start:40},(g,n,choice,{radius})=>{
    const p=plane(g,55,242,1.85),z=polar(radius,n*Math.PI/180);
    ring(p,1,g.colors.pale);vector(g,p,z);
    lineBetween(g,p,[z[0],0],z,g.colors.teal,true);
    lineBetween(g,p,[0,z[1]],z,g.colors.warn,true);
    g.handle(...xy(p,z),g.colors.accent);
    label(g,382,75,"z="+complex(z));label(g,382,121,"\\operatorname{Re}z="+num(z[0]),g.colors.teal);
    label(g,382,167,"\\operatorname{Im}z="+num(z[1]),g.colors.warn);
    return "紫色点的直角坐标约为 "+m("("+num(z[0])+","+num(z[1])+")")+"，在复平面表示 "+m(complex(z))+"。"+(radius
      ?"它到原点的距离为 "+m("|z|="+radius)+"。":"它在原点，零没有辐角。");
  });
  models.plane.parameters=[{key:"radius",label:"模 "+m("|z|"),min:0,max:1.7,step:.01,start:1}];
  models.plane.drag=(x,y,origin,state)=>{
    const [radius,n]=polarDrag(x,y,55,242,1.85,state.n);
    return {radius,n};
  };
  add("multiplication","乘法同时改变长度与方向","分别改变两个因子的模与辐角，也可以拖动两边的输入端点。","第一个因子的辐角（度）",
    {max:360,step:1,start:30},(g,n,choice,{radius,factor,theta})=>{
    const p=plane(g,40,218,2.1),q=plane(g,302,480,3),z=polar(radius,n*Math.PI/180),w=polar(factor,theta*Math.PI/180);
    ring(p,1,g.colors.pale);ring(q,1,g.colors.pale);
    vector(g,p,z);vector(g,q,w,g.colors.warn);vector(g,q,mul(z,w),g.colors.teal);
    g.handle(...xy(p,z),g.colors.accent,"z");g.handle(...xy(q,w),g.colors.warn,"w");
    label(g,128,229,"z");label(g,391,229,"w,\\;wz");
    return "左图紫色是 "+m("z")+"，右图橙色是 "+m("w")+"，青色是乘积。"
      +m("|wz|="+num(radius)+"\\cdot "+num(factor)+"="+num(radius*factor))+"。"
      +(radius&&factor?"乘积的辐角为 "+m(n+"^\\circ+"+theta+"^\\circ\\equiv "+((n+theta)%360)+"^\\circ\\pmod{360^\\circ}")+"。":"乘积为零，辐角未定义。");
  });
  models.multiplication.parameters=[
    {key:"radius",label:"第一个因子的模 "+m("|z|"),min:0,max:1.6,step:.01,start:1},
    {key:"factor",label:"第二个因子的模 "+m("|w|"),min:0,max:1.8,step:.01,start:1.55},
    {key:"theta",label:"第二个因子的辐角（度）",min:0,max:360,step:1,start:45}
  ];
  models.multiplication.drag=(x,y,origin,state)=>{
    if(state.name==="z") {
      const [radius,n]=polarDrag(x,y,40,218,2.1,state.n);
      return {radius,n};
    }
    const [factor,theta]=polarDrag(x,y,302,480,3,state.values.theta);
    return {factor,theta};
  };
  add("reflection","把输入和输出分别关于实轴配对","调整点到实轴的距离，观察两对镜像怎样靠到接缝。","离轴距离百分数",{min:0,max:95,step:5,start:45},(g,n)=>{
    const p=plane(g,36,222,1.6),q=plane(g,298,484,1.6);
    const z=[.55,n/100],w=mul(z,z);
    for(const [s,v] of [[p,z],[q,w]]){
      const zz=[v[0],-v[1]];lineBetween(g,s,v,zz,g.colors.muted,true);
      dot(s,v,g.colors.accent,5);dot(s,zz,g.colors.teal,5);
    }
    label(g,128,228,"z,\\overline z");label(g,390,228,"z^2,\\overline{z^2}");
    return "紫色为上半侧的输入及其平方，绿色为共轭输入和共轭输出。随着距离趋零，两侧图上对应点会合，边界值为实数。";
  });
  add("roots","同一个复数有一整圈等间隔的根","增加根的个数，比较原复数的辐角与第一个根的辐角。","根的次数",{min:2,max:12,start:4},(g,n)=>{
    const p=plane(g,160,345,1.35),a=Math.PI/3,r=1.45**(1/n);
    ring(p,r,g.colors.pale);
    const points=Array.from({length:n},(_,i)=>xy(p,polar(r,(a+tau*i)/n)));
    g.path(points,g.colors.teal,2,true);
    for(let i=0;i<n;i++)dot(p,polar(r,(a+tau*i)/n),i?g.colors.accent:g.colors.warn,4.5);
    label(g,257,232,"\\Delta\\theta=2\\pi/"+n);
    return "对 "+m("1.45e^{i\\pi/3}")+" 开 "+m(n)+" 次方。各根的模都是 "+m("1.45^{1/"+n+"}")+"，红点的辐角是 "+m("\\pi/(3\\cdot"+n+")")+"。";
  });
  add("sphere","平面远点的球面像趋向北极","在实轴截面上向右推进点，沿连到北极的射线读取球面像。","平面坐标",{min:0,max:24,start:3},(g,n)=>{
    const p=plot(g,[-1.4,5.4],[-1.4,1.4],[38,26,494,214]),t=n/5, z=[t,0],north=[0,1];
    const w=[2*t/(1+t*t),(t*t-1)/(1+t*t)];
    ring(p,1,g.colors.teal);lineBetween(g,p,north,z,g.colors.muted,true);
    dot(p,north,g.colors.warn,5);dot(p,w,g.colors.accent,5);dot(p,z,g.colors.teal,5);
    label(g,p.X(0)-21,p.Y(1)-9,"N");label(g,p.X(t),p.Y(0)+22,"z");
    return "绿点在赤道平面上，紫点是射线与球的另一交点。平面点 "+m(num(t))+" 的球面纵坐标为 "+m(num(w[1]))+"。让模长继续增大，像趋向红色北极。";
  });
  add("spiralseq","螺旋点钻入任意给定的小圆盘","推进项号，观察当前项距零点的距离。","项号",{min:1,max:45,start:5},(g,n)=>{
    const p=plane(g,153,344,1.18),z=k=>polar(1/k,1.67*k);
    ring(p,.2,g.colors.teal);
    p.paths(Array.from({length:n},(_,j)=>z(j+1)),g.colors.accent);
    for(let k=1;k<=n;k++)dot(p,z(k),k===n?g.colors.warn:g.colors.accent,k===n?5.5:2.5);
    label(g,413,110,"|z_n|=1/"+n);
    return "绿圆半径 "+m("\\varepsilon=1/5")+"，红点模为 "+m("1/"+n)+"，"+(n>5?"严格小于误差半径，从这个位置起尾项仍更近。":n===5?"恰好等于误差半径，下一项才严格进入。":"大于误差半径，继续推后项号。");
  });
  add("neighborhood","围住内部点、边界点与孤立点","让紫点沿实轴走过集合边缘，比较它的小邻域与集合。","检测点横坐标（十分位）",{min:-10,max:22,start:7},(g,n)=>{
    const p=plot(g,[-1.7,2.8],[-1.17,1.17],[70,26,453,224]),x=n/10;
    g.path(span(0,tau,96).map(t=>xy(p,polar(.82,t))),g.colors.teal,2,true,g.colors.pale);
    dot(p,[1.77,0],g.colors.teal,5);ring(p,.31,g.colors.accent,[x,0]);dot(p,[x,0],g.colors.warn,5);
    return "集合由半径 "+m("0.82")+" 的闭圆盘与右侧孤立绿点组成。红色检测点横坐标是 "+m(num(x))+"。紫圈展示这个点附近半径固定的一次测试。";
  });
  add("distance-sets","缩小闭集之间的最短间隙","移动右侧闭圆盘，读出最近的两点。","右圆心横坐标（十分位）",{min:11,max:25,start:18},(g,n)=>{
    const p=plot(g,[-.9,3.15],[-1,1],[68,28,452,217]),x=n/10;
    ring(p,.53,g.colors.accent);ring(p,.48,g.colors.teal,[x,0]);
    lineBetween(g,p,[.53,0],[x-.48,0],g.colors.warn);
    dot(p,[.53,0],g.colors.warn,4);dot(p,[x-.48,0],g.colors.warn,4);
    label(g,p.X((x+.05)/2),p.Y(0)+23,num(x-1.01));
    return "两个闭圆盘的圆心距减去各自半径，就是红段的长度。当前两集相距 "+m(num(x-1.01))+"，仍严格大于零。";
  });
  add("path","参数决定在哪里，也决定往哪走","逐步跟踪复路径，比较当前位置和切向箭头。","路线百分数",{max:100,step:5,start:30},(g,n)=>{
    const p=plane(g,154,357,1.32),f=t=>[Math.cos(t),.72*Math.sin(t)],t=tau*n/100;
    trace(p,f,g.colors.muted);trace(p,f,g.colors.accent,0,t);
    const z=f(t),d=[-.26*Math.sin(t),.1872*Math.cos(t)];
    arrow(g,xy(p,z),xy(p,sum(z,d)),g.colors.warn);dot(p,z,g.colors.warn,5);
    label(g,255,234,"t="+num(t));
    return "路径为 "+m("z(t)=\\cos t+0.72i\\sin t")+"。紫色部分已经走过，红箭头指示当前正向。整圈结束时位置回到起点，定向仍有意义。";
  });
  add("polygon","用折线的长度逼近曲线弧长","逐步增加内接折线的顶点数，比较总长度与单位圆周长。","内接边数",{min:3,max:33,start:6},(g,n)=>{
    const p=plane(g,40,224,1.25);ring(p,1,g.colors.teal);
    const points=Array.from({length:n},(_,i)=>polar(1,tau*i/n));
    g.path(points.map(z=>xy(p,z)),g.colors.accent,2,true);
    for(const z of points)dot(p,z,g.colors.accent,2.3);
    label(g,365,95,"L_n="+num(2*n*Math.sin(Math.PI/n)));label(g,365,147,"2\\pi\\approx"+num(tau),g.colors.teal);
    return "每条弦长 "+m("2\\sin(\\pi/"+n+")")+"。折线总长逼近红绿标尺中的极限 "+m("2\\pi")+"，当前少 "+m(num(tau-2*n*Math.sin(Math.PI/n),6))+"。";
  });
  add("domain","能顺路穿过不等于可以穿洞","推动探针沿绕行路线走，在直线路径穿过中央洞时比较两者。","已走路程百分数",{max:100,step:5,start:40},(g,n)=>{
    const p=plane(g,154,360,1.46),r=.89,t=Math.PI*(1-n/100);
    g.path(span(0,tau,100).map(a=>xy(p,polar(1.29,a))),g.colors.teal,1.6,true,g.colors.pale);
    g.path(span(0,tau,80).map(a=>xy(p,polar(.45,a))),g.colors.muted,1.3,true,"#f6f6fc");
    lineBetween(g,p,[-r,0],[r,0],g.colors.warn,true);
    trace(p,a=>polar(r,a),g.colors.accent,0,Math.PI);
    dot(p,polar(r,t),g.colors.accent,5);dot(p,[r*(n/50-1),0],g.colors.warn,5);
    return "紫色路线始终留在圆环内。红色直线从同一起点去同一终点，但有一段穿过中央的洞。连通说明有路可走，单连通还要检查闭路能否收缩。";
  });
  add("derivative","沿两个方向靠近同一个差商","缩小步长，比较实方向和虚方向的差商误差。","步长缩小档位",{min:0,max:22,start:5},(g,n)=>{
    const h=.85*.85**n,p=plane(g,35,220,1.5),q=plot(g,[.8,2.05],[-.14,.94],[302,29,481,212]);
    dot(p,[.5,0],g.colors.teal,4);vector(g,p,[.5+h,0],g.colors.accent,[.5,0]);vector(g,p,[.5,h],g.colors.warn,[.5,0]);
    dot(q,[1,0],g.colors.teal,5);dot(q,[1+h,0],g.colors.accent,5);dot(q,[1,h],g.colors.warn,5);
    label(g,128,233,"z_0+h,\\quad z_0+ih");label(g,396,233,"\\frac{f(z_0+\\eta)-f(z_0)}{\\eta}");
    return "取 "+m("f(z)=z^2,z_0=1/2")+"。右边两个差商为 "+m("1+h,1+ih")+"，离目标 "+m("f'(z_0)=1")+" 的误差均为 "+m(num(h,6))+"。";
  });
  add("grid","全纯映射把小网格扭成局部旋转","收窄观察窗口，留意小十字在像里的角度。","窗口缩小档位",{max:20,start:4},(g,n)=>{
    const p=plane(g,34,220,1.6),q=plane(g,300,486,1.6),r=1.08*.9**n;
    const f=z=>sum(z,scale(mul(z,z),.27)),center=[.33,.22],w=f(center);
    for(const k of [-1,-.5,0,.5,1]){
      const c=k===0?g.colors.accent:g.colors.muted;
      trace(p,t=>sum(center,[t,k*r]),c,-r,r,24);trace(p,t=>sum(center,[k*r,t]),c,-r,r,24);
      trace(q,t=>f(sum(center,[t,k*r])),c,-r,r,48);trace(q,t=>f(sum(center,[k*r,t])),c,-r,r,48);
    }
    dot(p,center,g.colors.warn);dot(q,w,g.colors.warn);
    label(g,128,233,"z");label(g,392,233,"f(z)=z+0.27z^2");
    return "同一方格逐渐缩到红点附近时，像图在放大率和方向上越来越接近乘以一个复数的作用。当前源网格半宽约为 "+m(num(r))+"。";
  });
  add("wirtinger","加入共轭后，圆变成椭圆","改变共轭项的强度，比较两个差商读数是否一致。","共轭系数（百分数）",{min:0,max:80,step:5,start:30},(g,n)=>{
    const a=n/100,p=plane(g,35,218,1.9),q=plane(g,301,484,1.9);
    ring(p,1,g.colors.muted);vector(g,p,[1,0]);vector(g,p,[0,1],g.colors.teal);
    trace(q,t=>[(1+a)*Math.cos(t),(1-a)*Math.sin(t)],g.colors.muted);
    vector(g,q,[1+a,0]);vector(g,q,[0,1-a],g.colors.teal);
    label(g,125,229,"|z|=1");label(g,392,229,"w=z+"+num(a)+"\\overline z");
    return "实方向差商为 "+m(num(1+a))+"，虚方向差商为 "+m(num(1-a))+"。当且仅当共轭系数为零，这两个方向的复差商一致。";
  });
  add("harmonic","把一个全纯平方拆成两族等值线","转动样本点，对照实部与虚部的两组等值线。","样本角（度）",{max:360,step:10,start:30},(g,n)=>{
    const p=plane(g,157,360,1.25),z=polar(.83,n*Math.PI/180),v=mul(z,z);
    for(const c of [.22,.54]){
      for(const s of [-1,1]){
        trace(p,t=>[s*Math.sqrt(c+t*t),t],g.colors.accent,-1,1,60);
        trace(p,t=>[t,s*Math.sqrt(c+t*t)],g.colors.accent,-1,1,60);
        trace(p,x=>[x,s*c/(2*x)],g.colors.teal,.08,1.2,60);
        trace(p,x=>[x,s*c/(2*x)],g.colors.teal,-1.2,-.08,60);
      }
    }
    dot(p,z,g.colors.warn,5);label(g,75,82,"x^2-y^2",g.colors.accent);label(g,429,82,"2xy",g.colors.teal);
    return "紫线和绿线分别来自平方映射的实部与虚部的等值线。当前值为 "+m("u="+num(v[0])+",\\quad v="+num(v[1]))+"。两者的拉普拉斯均为零。";
  });
  add("branch","同一点可以有互差整周的幅角","把点推到切线两侧，观察选定的主辐角与平方根如何跳变。","沿切口两侧扫描（度）",{min:-179,max:179,step:1,start:135},(g,n)=>{
    const p=plane(g,40,222,1.25),q=plane(g,300,482,1.25),t=n*Math.PI/180,z=polar(1,t);
    ring(p,1,g.colors.pale);ring(q,1,g.colors.pale);
    lineBetween(g,p,[0,0],[-1.25,0],g.colors.warn,true);
    vector(g,p,z);vector(g,q,polar(1,t/2));dot(q,polar(1,t/2+Math.PI),g.colors.muted,4);
    label(g,130,231,"\\operatorname{Arg}z="+n+"^\\circ");label(g,390,231,"\\sqrt z");
    return "红线是负实轴割线。主平方根取半个主辐角，右图紫点与灰点是两个候选，主分支只取紫点。切线附近从两个方向逼近时，主值有不同极限。";
  });
  add("mobius","把圆盘内部的同心网移开圆心","拖动变换参数和测试点，对照变换前后的网格与落点。","参数模 "+m("|\\alpha|"),
    {max:.97,step:.01,start:.36},(g,r,choice,{theta,test,angle,rotation})=>{
      const p=plane(g,38,221),q=plane(g,299,482),a=polar(r,theta*Math.PI/180),z=polar(test,angle*Math.PI/180);
      const phase=polar(1,rotation*Math.PI/180);
      const f=w=>mul(phase,div(sub(w,a),sub([1,0],mul(w,[a[0],-a[1]])))),image=f(z);
      ring(p,1,g.colors.teal);ring(q,1,g.colors.teal);
      polarGrid(p,w=>w,g.colors.muted);polarGrid(q,f,g.colors.accent);
      g.handle(...xy(p,a),g.colors.warn,"parameter");g.handle(...xy(p,z),g.colors.accent,"test");
      dot(q,[0,0],g.colors.warn,5);dot(q,image,g.colors.accent,5);
      label(g,129,230,"\\alpha="+complex(a));label(g,390,230,"F(z)=e^{i\\phi}\\frac{z-\\alpha}{1-\\bar\\alpha z}");
      return "橙色参数点被映到原点。紫色测试点 "+m("z\\approx "+complex(z))+" 映到 "+m("F(z)\\approx "+complex(image))
        +"。单位圆周映为自身，圆内点仍留在圆内。";
    });
  models.mobius.parameters=[
    {key:"theta",label:"参数辐角（度）",min:0,max:360,step:1,start:0},
    {key:"test",label:"测试点的模 "+m("|z|"),min:0,max:1,step:.01,start:.7},
    {key:"angle",label:"测试点辐角（度）",min:0,max:360,step:1,start:65},
    {key:"rotation",label:"输出旋转角 "+m("\\phi")+"（度）",min:0,max:360,step:1,start:0}
  ];
  models.mobius.drag=(x,y,origin,state)=>{
    if(state.name==="parameter") {
      const [n,theta]=polarDrag(x,y,38,221,1.3,state.values.theta);
      return {n,theta};
    }
    const [test,angle]=polarDrag(x,y,38,221,1.3,state.values.angle);
    return {test,angle};
  };
  add("cross","四点位置都变了，交比仍相同","移动第四点，比较实直线上的四点和圆上的像点。","第四点横坐标（百分位）",{min:60,max:156,step:4,start:96},(g,n)=>{
    const a=[-1.15,0],b=[-.54,0],c=[.38,0],d=[n/100,0],points=[a,b,c,d];
    const p=plane(g,39,220,1.65),q=plane(g,300,481,1.65);
    const f=z=>div(z,sum([1,0],mul([0,.54],z)));
    const cross=(A,B,C,D)=>div(mul(sub(A,C),sub(B,D)),mul(sub(A,D),sub(B,C)));
    trace(q,t=>f([t,0]),g.colors.muted,-30,30,600);
    for(let i=0;i<4;i++){
      const tone=i===3?g.colors.warn:g.colors.accent;
      dot(p,points[i],tone,4.5);dot(q,f(points[i]),tone,4.5);
      label(g,p.X(points[i][0]),p.Y(0)-11,"z_"+(i+1),tone);
    }
    label(g,130,230,"[z_1,z_2;z_3,z_4]");label(g,391,230,"[w_1,w_2;w_3,w_4]");
    return "采用图中同一四点次序，左边的交比约为 "+m(num(cross(...points)[0]))+"，右边的交比约为 "+m(num(cross(...points.map(f))[0]))+"。";
  });
  add("contour","曲线走过的弧与积分的累积量","让红点沿圆周前进，右图记录同一条积分的累积。","参数百分数",{max:100,step:5,start:40},(g,n)=>{
    const p=plane(g,42,221,1.28),q=plot(g,[0,1],[0,tau+.3],[308,31,483,201]),t=n/100;
    ring(p,1,g.colors.muted);trace(p,a=>polar(1,a),g.colors.accent,0,tau*t);
    dot(p,polar(1,tau*t),g.colors.warn,5);q.curve(s=>tau*s,g.colors.teal,0,t);q.dot(t,tau*t,g.colors.warn,5);
    label(g,132,231,"\\gamma(t)=e^{2\\pi it}");label(g,397,231,"\\operatorname{Im}\\int_\\gamma\\overline z\\,dz");
    return "沿单位圆的已走弧有 "+m("\\overline z\\,dz=i\\,d\\theta")+"，积分为 "+m(num(tau*t)+"i")+"。整圈有向积分是 "+m("2\\pi i")+"，虽然首尾在同一点。";
  });
  add("cauchy","圆周采样逐渐还原内点函数值","增加围线等距采样点，比较积分的近似值和内点真值。","围线采样点数",{min:3,max:38,start:6},(g,n)=>{
    const p=plane(g,36,224,1.26),a=[.52,.19],exact=mul(a,a);ring(p,1,g.colors.teal);
    sampled(g,p,t=>polar(1,t),n,g.colors.accent);dot(p,a,g.colors.warn,5);
    let accum=[0,0];
    for(let j=0;j<n;j++){const z=polar(1,tau*j/n);accum=sum(accum,div(mul(mul(z,z),z),sub(z,a)));}
    const estimate=scale(accum,1/n),error=abs(sub(estimate,exact));
    label(g,376,80,"f(a)="+complex(exact));label(g,376,127,"\\widehat f_N(a)="+complex(estimate));
    label(g,376,175,"\\mathrm{error}\\approx"+decimal(error),g.colors.warn);
    return "用等距角度点对 "+m("f(z)=z^2")+" 的归一化 Cauchy 积分做求和。边界采样越密，内点 "+m("a="+complex(a))+" 的积分近似越接近真值。";
  });
  add("cauchy-estimate","改变围线半径，导数估计随之改变","放大圆周，比较函数上界的增幅与分母中的半径增幅。","围线半径（十分位）",{min:3,max:22,start:8},(g,n)=>{
    const r=n/10,p=plane(g,36,219,2.4),bound=t=>2*Math.exp(t)/(t*t);
    const q=plot(g,[.3,2.25],[0,36],[300,29,478,201]);ring(p,r,g.colors.teal);
    dot(p,[r,0],g.colors.accent,5);dot(p,[0,0],g.colors.warn,4);
    q.curve(bound,g.colors.accent);q.curve(()=>1,g.colors.teal);q.dot(r,Math.min(bound(r),35.8),g.colors.warn,5);
    label(g,126,229,"|z|="+num(r));label(g,386,229,"\\frac{2e^r}{r^2}");
    return "例子是 "+m("f(z)=e^z")+"，中心二阶导数等于一。由半径 "+m(num(r))+" 的围线得到估计 "+m(num(bound(r)))+"。不同半径给出不同的上界。";
  });
  add("field","把沿边界的累积量与区域面积对应","扩大圆周，同时查看微分形式的边界积分与内域面积。","圆半径（百分数）",{min:15,max:100,step:5,start:55},(g,n)=>{
    const p=plane(g,44,231,1.2),r=n/100,points=span(0,tau,96).map(t=>xy(p,polar(r,t)));
    g.path(points,g.colors.accent,2,true,g.colors.pale);
    for(const angle of [0,Math.PI/2,Math.PI,3*Math.PI/2]){
      const z=polar(r,angle),w=sum(z,polar(.17,angle+Math.PI/2));
      arrow(g,xy(p,z),xy(p,w),g.colors.teal);
    }
    label(g,364,83,"\\int_{\\partial D}(x\\,dy-y\\,dx)");label(g,364,135,"=2\\pi r^2\\approx"+num(tau*r*r));
    return "这里的微分形式是 "+m("\\omega=x\\,dy-y\\,dx")+"，其外微分为 "+m("2\\,dx\\wedge dy")+"。沿紫边积分等于浅紫区域面积的两倍。";
  });
  add("cutoff","把变化限制在有限范围内","移动光滑过渡的起点，观察支集与恒值区怎样不同。","恒值区宽度（百分数）",{max:86,step:2,start:40},(g,n)=>{
    const r=n/100,p=plot(g,[-1.4,1.4],[-.12,1.12]),s=t=>t>0?Math.exp(-1/t):0;
    const f=x=>{const u=(Math.abs(x)-r)/(1-r);return s(1-u)/(s(u)+s(1-u));};
    g.rect(p.X(-1),178,p.X(1)-p.X(-1),10,g.colors.pale);
    p.curve(f);p.tickX(-1);p.tickX(1);
    return "紫色截断函数在 "+m("|x|\\ge1")+" 为零，在 "+m("|x|\\le"+num(r))+" 取一，中间光滑过渡。支集是非零点集的闭包，所以两个端点也属于支集。";
  });

  add("uniform","同一项号在内部和边缘有多大误差","提高幂次，比较整个闭区间和绿色固定窗口内的最坏误差。","幂次",{min:1,max:36,start:6},(g,n)=>{
    const p=plot(g,[0,1],[0,1.1]),r=.76,err=r**n;
    g.rect(p.X(0),p.Y(1.05),p.X(r)-p.X(0),p.Y(0)-p.Y(1.05),g.colors.pale);
    p.curve(t=>t**n);p.dot(r,err,g.colors.teal,5);p.dot(1,1,g.colors.warn,5);
    p.tickX(0);p.tickX(r,"r");p.tickX(1);
    label(g,197,66,"\\sup_{|z|\\le r}|z^n|="+decimal(err));
    return "图上纵坐标是 "+m("|z^n|=|z|^n")+"。绿色窗口上的上确界趋零。整个开单位圆盘的上确界仍是 "+m(1)+"，沿半径逐点趋零并不等于全域一致趋零。";
  });
  add("powers","在收敛半径内外使用同一批部分和","增加最高次数，观察固定区间内的逼近和接近边界时的分离。","最高次数",{max:28,start:5},(g,n)=>{
    const p=plot(g,[-.15,1.23],[0,8],[54,25,480,203]),f=x=>1/(1-x);
    const partial=x=>{let s=1;for(let k=0;k<n;k++)s=1+x*s;return s;};
    p.curve(f,g.colors.teal,-.14,.995);p.curve(partial,g.colors.accent);
    lineBetween(g,p,[1,0],[1,8],g.colors.warn,true);p.dot(.7,partial(.7),g.colors.warn,4);
    p.tickX(0);p.tickX(.7);p.tickX(1);
    return "紫线为 "+m("\\sum_{k=0}^{"+n+"}x^k")+"，绿线为内部闭式 "+m("1/(1-x)")+"。在 "+m("x=0.7")+" 处的误差为 "+m(decimal(.7**(n+1)/.3))+"。边界与外侧需另考察，不跟随内部公式。";
  });
  add("taylor","让多项式逐层追上指数曲线","增加最高阶，查看同一处的 Taylor 截断误差。","最高阶",{max:14,start:2},(g,n)=>{
    const p=plot(g,[-1.8,1.8],[-.35,6.6],[55,25,482,201]);
    const partial=x=>{let s=1,a=1;for(let k=1;k<=n;k++){a*=x/k;s+=a;}return s;};
    p.curve(Math.exp,g.colors.teal);p.curve(partial,g.colors.accent);p.dot(1.5,partial(1.5),g.colors.warn,5);
    p.tickX(0);p.tickX(1.5);
    return "绿色为 "+m("e^x")+"，紫色为 "+m("\\sum_{k=0}^{"+n+"}x^k/k!")+"。红点横坐标 "+m("1.5")+"，在该处截断误差约为 "+m(decimal(Math.exp(1.5)-partial(1.5)))+"。";
  });
  add("abel","沿非切向路线接近边界值","向右推进半径，比较红色内部值与绿色边界值。","接近档位",{max:22,start:4},(g,n)=>{
    const r=1-.8*.78**n,p=plane(g,39,222,1.26),q=plot(g,[0,1],[-.76,.1],[302,29,485,204]),z=t=>polar(t,1-t),a=z(r);
    const value=t=>-Math.log(abs(sum([1,0],z(t))));
    ring(p,1,g.colors.muted);trace(p,z,g.colors.accent,0,r,90);dot(p,a,g.colors.warn,5);dot(p,[1,0],g.colors.teal,5);
    q.curve(value,g.colors.accent,0,r);q.curve(()=>-Math.log(2),g.colors.teal);q.dot(r,value(r),g.colors.warn,5);
    label(g,131,231,"z(r)=re^{i(1-r)}");label(g,394,231,"\\operatorname{Re}[-\\log(1+z)]");
    const error=Math.hypot(value(r)+Math.log(2),Math.atan2(a[1],1+a[0]));
    return "沿单位圆内的非切向路线上，"+m("\\sum_{k\\ge1}(-1)^k z^k/k=-\\log(1+z)")+"。靠近边界点 "+m(1)+"，实部趋向 "+m("-\\log2")+"，当前复误差约为 "+m(decimal(error))+"。";
  });
  add("zeros","在重零点附近一圈会变成几圈","推进输入点绕零点，对照输出已走过的角度。","已走角度百分数",{max:100,step:4,start:36},(g,n)=>{
    const p=plane(g,38,224,1.25),q=plane(g,300,486,1.25),t=tau*n/100;
    const f=a=>polar(.81,3*a),z=a=>sum([.22,.05],polar(.73,a));
    trace(p,z,g.colors.muted);trace(q,f,g.colors.muted,0,tau/3);
    trace(p,z,g.colors.accent,0,t);trace(q,f,g.colors.accent,0,t,178);
    dot(p,[.22,.05],g.colors.teal,5);dot(p,z(t),g.colors.warn,5);dot(q,f(t),g.colors.warn,5);
    label(g,127,232,"z-a");label(g,393,232,"(z-a)^3");
    return "左图围绕标出的零点一次。右图把幅角变化乘三（为便于观察，绘图半径经统一缩放）。当前像曲线累计转过 "+m(num(3*n/100))+" 圈。";
  });
  const centers=Array.from({length:11},(_,i)=>{
    const t=i/10;return [1.67*t,.68*Math.sin(Math.PI*t)+.23*t];
  });
  add("continuation","让重叠的收敛圆盘沿路径接力","逐一更换展开中心，观察路径怎样越过原来的收敛圆。","已展开圆盘数",{min:1,max:11,start:3},(g,n)=>{
    const p=plot(g,[-1.2,2.95],[-1.13,1.15],[72,28,449,216]);
    ring(p,1,g.colors.muted);
    p.paths(centers,g.colors.teal);dot(p,[1,0],g.colors.warn,6);
    for(let k=0;k<n;k++){
      const c=centers[k],r=.74*abs(sub(c,[1,0]));
      ring(p,r,k===n-1?g.colors.accent:g.colors.pale,c);dot(p,c,g.colors.accent,k===n-1?5:2.4);
    }
    label(g,p.X(1),p.Y(0)+20,"1",g.colors.warn);
    return "紫圈是中心 "+m(complex(centers[n-1]))+" 附近用于接力的子圆盘，红点是 "+m("1/(1-z)")+" 的极点。紫圈彼此有开交叠，并一直绕开红点。最右端已经处在原收敛圆外。";
  });
  add("winding","记录像曲线的累计辐角","推动左边单位圆上的点，读出右边曲线绕零的累计圈数。","路径百分数",{max:100,step:2,start:34},(g,n)=>{
    const p=plane(g,39,223,1.44),q=plane(g,298,482,1.44),z=t=>polar(1,t),f=t=>sub(polar(1,2*t),[.34,0]),t=tau*n/100;
    ring(p,1,g.colors.pale);ring(q,1,g.colors.pale,[-.34,0]);
    trace(p,z,g.colors.accent,0,t);trace(q,f,g.colors.teal,0,t,196);dot(p,z(t),g.colors.warn,5);vector(g,q,f(t),g.colors.warn);
    const argument=2*t+Math.atan2(.34*Math.sin(2*t),1-.34*Math.cos(2*t));
    label(g,130,230,"z");label(g,388,230,"f(z)=z^2-0.34");
    return "右图红向量从原点指向像。连续跟踪的辐角转过 "+m(num(argument/tau))+" 圈。输入完整转一圈时，像完整转两圈，也对应圆内的两个零点。";
  });
  add("rouche","根跨越围线前后，计数如何改变","调整扰动幅度，看根的位置、围线上的比较条件和圆内根数。","扰动幅度（十分位）",{min:1,max:16,start:6},(g,n)=>{
    const a=n/10,r=Math.sqrt(a),p=plane(g,41,225,1.35);
    ring(p,1,g.colors.teal);dot(p,[0,r],g.colors.warn,5.5);dot(p,[0,-r],g.colors.warn,5.5);
    label(g,365,74,"p(z)=z^2+"+a);label(g,365,119,"|z^2|=1\\quad(|z|=1)");
    label(g,365,167,"|g(z)|="+a,g.colors.warn);
    return "红点为 "+m("\\pm i\\sqrt{"+a+"}")+"。"+(n<10?"扰动严格小于主项的边界模，圆内零点计数是二。":n===10?"扰动恰好等于主项边界模，零点落在围线上，不能套用严格不等式。":"扰动大于主项边界模，两个根都已经越出围线。");
  });
  add("normal","用两个固定窗口辨别内闭一致收敛","推进项号，同时比较两个内部窗口与单位圆周。","幂次",{min:1,max:48,start:5},(g,n)=>{
    const p=plane(g,38,219,1.28),q=plot(g,[1,48],[0,1.08],[298,25,484,197]);
    for(const [r,c] of [[.58,g.colors.teal],[.88,g.colors.accent],[1,g.colors.muted]]){
      ring(p,r,c);q.curve(k=>r**k,c);q.dot(n,r**n,c,3.7);
    }
    label(g,391,230,"n\\quad\\mapsto\\quad r^n");
    return "两个固定内圈即 "+m("r=0.58,0.88")+"。最大误差分别为 "+m(decimal(.58**n))+" 与 "+m(decimal(.88**n))+"。虚拟外界 "+m("r=1")+" 对应的灰线一直等于一。";
  });
  add("schwarz","固定原点的平方映射怎样压低模长","将红点向边界移动，比较输入模、输出模与极限边界。","输入模（百分数）",{max:100,step:4,start:60},(g,n)=>{
    const r=n/100,p=plane(g,35,221,1.3),q=plane(g,299,485,1.3),z=polar(r,.75);
    ring(p,1,g.colors.muted);ring(q,1,g.colors.muted);vector(g,p,z);vector(g,q,mul(z,z),g.colors.teal);
    label(g,130,232,"|z|="+num(r));label(g,390,232,"|z^2|="+num(r*r));
    return "这里 "+m("f(z)=z^2")+" 从单位盘映到自身并固定原点。"+(n>0&&n<100?"在非零内部点，输出模严格小于输入模。":"在原点和边界，两个模的读数恰相等。");
  });
  add("laurent","把内侧负幂尾差和外侧正幂尾差画在一处","提升截断阶数，对照两条尾误差曲线在环域内的变化。","正负两向保留阶数",{min:1,max:28,start:5},(g,n)=>{
    const p=plot(g,[.53,1.97],[-18,1.65],[73,26,472,197]);
    const positive=r=>(r/2)**(n+1)/(1-r/2),negative=r=>(.5/r)**n/(r-.5);
    p.curve(r=>Math.log10(negative(r)),g.colors.teal);p.curve(r=>Math.log10(positive(r)),g.colors.accent);
    for(const r of [.6,1,1.8])p.tickX(r);
    for(const value of [-16,-8,0]){
      const y=p.Y(value);
      g.line(p.X(.53)-4,y,p.X(.53)+3,y);
      g.text(p.X(.53)-10,y+4,m(value),"end");
    }
    p.dot(.67,Math.log10(negative(.67)),g.colors.teal,4.5);p.dot(1.78,Math.log10(positive(1.78)),g.colors.accent,4.5);
    label(g,140,19,"\\log_{10}(\\mathrm{error})");label(g,452,232,"r");
    return "以 "+m("f(z)=\\frac{1}{1-z/2}+\\frac{1}{z-1/2}")+" 为例。绿点为内侧半径 "+m("0.67")+" 的负幂尾差 "+m(decimal(negative(.67)))+"，紫点为外侧半径 "+m("1.78")+" 的正幂尾差 "+m(decimal(positive(1.78)))+"。两条曲线的纵轴是误差的对数。";
  });
  add("singular","同时缩小围线，区分可去奇点和极点","围住同一个中心减小半径，比较两种函数模的变化。","收缩档位",{max:28,start:6},(g,n)=>{
    const r=.95*.845**n,p=plane(g,40,221,1.25),q=plot(g,[0,28],[-.12,2.23],[299,25,484,200]);
    ring(p,r,g.colors.accent);dot(p,[r,0],g.colors.teal,4.8);dot(p,[0,0],g.colors.warn,4);
    const rad=k=>.95*.845**k;
    q.curve(k=>Math.log10(Math.sin(rad(k))/rad(k)),g.colors.teal);
    q.curve(k=>-Math.log10(rad(k)),g.colors.accent);
    q.dot(n,Math.log10(Math.sin(r)/r),g.colors.teal,4.4);q.dot(n,-Math.log10(r),g.colors.warn,4.4);
    label(g,128,229,"r="+num(r));label(g,390,229,"\\log_{10}|f(r)|");
    return "绿线是 "+m("\\sin r/r")+" 的对数模，接近零对应函数值趋一。紫线是 "+m("1/r")+" 的对数模，反映一个一阶极点。当前 "+m("r="+num(r))+"。";
  });
  add("essential","三条路径去同一奇点，像却分道而行","缩小输入距离，比较正实、负实和负虚三条路径。","收缩档位",{max:27,start:4},(g,n)=>{
    const r=.85*.9**n,p=plane(g,39,219,1.12),q=plane(g,305,485,1.26);
    const zs=[[r,0],[-r,0],[0,-r]];
    for(let i=0;i<zs.length;i++)vector(g,p,zs[i],[g.colors.warn,g.colors.teal,g.colors.accent][i]);
    ring(q,1,g.colors.muted);vector(g,q,polar(1,1/r),g.colors.accent);dot(q,[Math.exp(-1/r),0],g.colors.teal,4.8);
    label(g,126,231,"z=r,-r,-ir");label(g,396,231,"e^{1/z}");
    return "在三种输入上，"+m("\\log|e^{1/r}|=1/r")+" 大于零且持续增长，"+m("|e^{-1/r}|")+" 趋零，"+m("e^{i/r}")+" 在右图单位圆上不停转动。紫色是第三条路径，红色对应值超出单位圆，未在右图标点。";
  });
  add("meromorphic","去掉极点后的函数如何出现尖峰","移动探针跨过实轴上的极点，比较不同侧的有限取值。","实轴扫描位置（百分位）",{min:-145,max:145,step:5,start:35},(g,n)=>{
    const p=plot(g,[-1.5,1.5],[-11,11],[56,25,484,198]),x=n/100,a=-.62,b=.72;
    const f=t=>1/(t-a)-.6/(t-b);
    for(const [lo,hi] of [[-1.5,a-.002],[a+.002,b-.002],[b+.002,1.5]])p.curve(f,g.colors.accent,lo,hi);
    for(const u of [a,b]){lineBetween(g,p,[u,-11],[u,11],g.colors.warn,true);p.tickX(u);}
    if(Math.abs(f(x))<=11)p.dot(x,f(x),g.colors.teal,5);
    p.dot(x,0,g.colors.teal,3);
    return "沿实轴观察 "+m("f(z)=\\frac{1}{z+0.62}-\\frac{0.6}{z-0.72}")+"。两条红线标示两个一阶极点。当前检测点横坐标 "+m(num(x))+"，函数值约 "+m(num(f(x)))+"。";
  });
  add("residue","改变围线，读取被纳入的残数","逐渐增大半径，观察极点跨入围线时积分的跳变。","围线半径（十分位）",{min:1,max:12,start:5},(g,n)=>{
    const r=n/10,p=plane(g,40,229,1.3),a=.38,b=-.72,acc=(r>a?1:0)+(r>-b?.55:0);
    ring(p,r,g.colors.accent);dot(p,[a,0],r>a?g.colors.warn:g.colors.muted,5);dot(p,[b,0],r>-b?g.colors.warn:g.colors.muted,5);
    label(g,367,73,"\\operatorname{Res}_{0.38}f=1");
    label(g,367,120,"\\operatorname{Res}_{-0.72}f=0.55");
    label(g,367,168,"\\oint f(z)\\,dz=2\\pi i\\cdot"+num(acc),g.colors.teal);
    return "围线半径 "+m(num(r))+"。紫圈内的极点标红，当前残数之和为 "+m(num(acc))+"。圈外极点不进入积分，前提是极点不位于围线本身。";
  });
  function growingArc(key,jordan){
    add(key,jordan?"带指数的上半圆弧还能留下多少贡献":"大半圆越来越远，实轴积分逐渐补全",
      "扩大围线，同时读出圆弧项的控制量。","圆弧半径",{min:2,max:25,start:4},(g,r)=>{
        const p=plane(g,35,218,1.13,28),q=plot(g,[2,25],[0,jordan?1.2:3.25],[297,29,483,197]);
        const value=R=>jordan?Math.PI/(R*R-1):2*Math.atan(R);
        trace(p,t=>polar(1,t),g.colors.accent,0,Math.PI);lineBetween(g,p,[-1,0],[1,0],g.colors.teal);
        dot(p,[0,1/r],g.colors.warn,5);label(g,128,189,"R="+r);g.text(128,215,"围线图按半径缩放");
        q.curve(value,g.colors.accent);if(!jordan)q.curve(()=>Math.PI,g.colors.teal);q.dot(r,value(r),g.colors.warn,5);
        label(g,389,229,jordan?"\\pi/(R^2-1)":"2\\arctan R");
        return jordan?"对 "+m("e^{iz}/(1+z^2)")+"，上半圆指数模为 "+m("e^{-R\\sin\\theta}")+"，弧积分模至多 "+m(num(value(r),6))+"，随半径趋零。":
          "对 "+m("1/(1+z^2)")+"，绿色实轴段的积分为 "+m(num(value(r)))+"，正在趋向 "+m("\\pi")+"。闭围线内的极点固定为 "+m("i")+"，上弧项的模为 "+m(decimal(Math.PI-value(r)))+"。";
      });
  }
  growingArc("arc",false);growingArc("jordan-arc",true);
  add("small-arc","小弧缩为一点，极点积分仍有固定余量","缩小绕行半径，观察来自正则项和极点项的不同极限。","收缩档位",{max:24,start:5},(g,n)=>{
    const p=plane(g,40,229,1.07),q=plot(g,[0,24],[0,3.6],[302,27,481,200]),r=.9*.83**n;
    trace(p,t=>polar(r,t),g.colors.accent,0,Math.PI,100);
    const z=polar(r,1.16);arrow(g,xy(p,z),xy(p,sum(z,polar(Math.max(.14*r,.022),1.16-Math.PI/2))),g.colors.warn);
    dot(p,[0,0],g.colors.warn,5);
    q.curve(k=>1.8*.83**k,g.colors.teal);q.curve(()=>Math.PI,g.colors.accent);q.dot(n,2*r,g.colors.teal,4.6);q.dot(n,Math.PI,g.colors.warn,4.6);
    label(g,133,228,"\\varepsilon="+num(r));label(g,391,228,"2\\varepsilon,\\quad\\pi");
    return "对 "+m("f(z)=1/z+1")+"，从左到右沿上半小弧顺时针绕行，积分为 "+m("2\\varepsilon-i\\pi")+"。随着半径缩小，正则部分消失，极点留下有限的虚部。";
  });
  add("branch-cut","割线上下的两份值方向相反","缩小割线端点处的截断量，比较上下读数与完整积分的极限。","端点收缩档位",{max:24,start:5},(g,n)=>{
    const e=.31*.77**n,p=plot(g,[0,1],[-7.3,7.3],[54,27,478,199]),f=x=>1/Math.sqrt(x*(1-x));
    p.curve(f,g.colors.teal,e,1-e);p.curve(x=>-f(x),g.colors.accent,e,1-e);
    for(const x of [e,1-e])lineBetween(g,p,[x,-7.3],[x,7.3],g.colors.warn,true);
    p.tickX(0);p.tickX(1);
    label(g,257,20,"\\operatorname{Im}(z(z-1))^{-1/2}");
    return "在从无穷远规范化的分支下，割线上侧虚部为负，下侧为正。截断后的权积分 "+m("\\int_{\\varepsilon}^{1-\\varepsilon}\\frac{dx}{\\sqrt{x(1-x)}}")+" 约为 "+m(num(Math.PI-4*Math.asin(Math.sqrt(e))))+"，趋近 "+m("\\pi")+"。";
  });
  add("large-arc","同样向外移动，函数衰减和整圈积分不同步","推进半径，比较远处点值和整圈积分的模。","围线半径",{min:1,max:24,start:5},(g,n)=>{
    const p=plane(g,40,219,1.23),q=plot(g,[1,24],[0,6.7],[298,29,478,199]);
    ring(p,1,g.colors.accent);vector(g,p,polar(1,1.1));dot(p,[0,0],g.colors.warn);
    q.curve(R=>1/R,g.colors.teal);q.curve(()=>tau,g.colors.accent);
    q.dot(n,1/n,g.colors.teal,5);q.dot(n,tau,g.colors.warn,5);
    label(g,128,231,"|z|=R="+n);label(g,386,231,"1/R,\\quad2\\pi");
    return "以 "+m("f(z)=1/z")+" 为例，圈上函数模 "+m("1/R")+" 趋零，但路程增加为 "+m("2\\pi R")+"，整圈积分仍是 "+m("2\\pi i")+"。左图按半径缩放。";
  });
  function convergenceChart(key,title,prompt,instrument,source,exact,max){
    add(key,title,prompt,"保留项数",{min:1,max,start:4},(g,n)=>{
      const target=exact(),p=plot(g,[1,max],[0,7.2],[64,24,481,194]);
      const value=k=>-Math.log10(Math.max(Math.abs(source(k)-target),1e-16));
      const full=Array.from({length:n},(_,i)=>[i+1,value(i+1)]);
      p.paths(full,g.colors.accent);
      p.dot(n,value(n),g.colors.warn,5);
      p.tickX(1);p.tickX(max);
      label(g,141,15,"-\\log_{10}(\\mathrm{error})");label(g,480,228,"N");
      return instrument(n,source(n),target);
    });
  }
  const partial=n=>Array.from({length:n},(_,i)=>-(2**(-i-1))/(i+1.5)).reduce((s,v)=>s+v,0);
  convergenceChart("partials-meromorphic","逐次加上离散极点的主要部","增加保留项数。误差变小在图上表现为变高。",(n,v)=>
    "取 "+m("S_N(z)=\\sum_{k=1}^N2^{-k}/(z-k)")+"，检测点为 "+m("z=-1/2")+"。当前和值是 "+m(num(v,7))+"，余项模不大于 "+m(decimal(2**(-n)/(n+1.5)))+"。图的参考值使用足够长的截断。",partial,()=>partial(80),18);
  function product(n,fn){let a=1;for(let k=1;k<=n;k++)a*=fn(k);return a;}
  const canonical=n=>product(n,k=>1-.75*2**(-k));
  convergenceChart("products","把新的零点因子逐次乘进去","观察有限乘积与固定参考值的误差怎样缩小。",(n,v)=>
    "有限乘积 "+m("\\prod_{k=1}^{"+n+"}(1-z/2^k)")+" 的根依次为 "+m("2^k")+"。在 "+m("z=0.75")+"，乘积约 "+m(num(v,7))+"。剩余因子相对单位的总偏差至多 "+m(decimal(.75*2**(-n)))+"。图的参考值使用足够长的截断。",canonical,()=>canonical(80),19);
  add("blaschke","零点向圆周聚集，乘积在内部仍稳定","逐次加入一个零点，对照副图中的固定内点误差。","保留因子数",{min:1,max:24,start:5},(g,n)=>{
    const a=k=>1-2**(-k),factor=k=>(a(k)+.35)/(1+.35*a(k));
    const p=plane(g,39,221,1.25),q=plot(g,[1,24],[0,8],[297,28,482,196]),limit=product(90,factor);
    ring(p,1,g.colors.teal);dot(p,[-.35,0],g.colors.teal,5);
    for(let k=1;k<=n;k++)dot(p,[a(k),0],k===n?g.colors.warn:g.colors.accent,k===n?5:3);
    const val=k=>-Math.log10(Math.max(Math.abs(product(k,factor)-limit),1e-16));
    q.paths(Array.from({length:n},(_,i)=>[i+1,val(i+1)]),g.colors.accent);q.dot(n,val(n),g.colors.warn,5);
    label(g,131,229,"a_k=1-2^{-k}");label(g,386,229,"-\\log_{10}(\\mathrm{error})");
    return "每添一个因子 "+m("(a_k-z)/(1-a_kz)")+"，左图多一个朝右边界移动的零点。固定绿点处乘积为 "+m(num(product(n,factor),7))+"。误差图以保留九十因子的值作数值参考。";
  });

  function circleReflection(key,single){
    add(key,single?"转动把圆周两侧分开地映过去":"用同一射线上的内外两点做圆反演",
      "改变里侧点半径，同时观察它的镜像和右侧的对应像。","内点半径（百分数）",{min:65,max:100,step:1,start:80},(g,n)=>{
        const r=n/100,theta=.53,p=plane(g,40,220,2.5),q=plane(g,299,480,2.5),z=polar(r,theta),w=polar(1/r,theta);
        const f=z=>single?mul(z,polar(1,.65)):mul(z,z);
        for(const [s,a,b] of [[p,z,w],[q,f(z),f(w)]]){
          ring(s,1,g.colors.muted);lineBetween(g,s,a,b,g.colors.teal,true);dot(s,a,g.colors.accent,5);dot(s,b,g.colors.warn,4);
        }
        label(g,129,229,"z,\\quad 1/\\overline z");label(g,389,229,single?"w=e^{0.65i}z":"w=z^2");
        return "紫点与红点的半径互为倒数。"+(single?"旋转保半径且把对应两点留在圆周不同侧，所以给出单叶的镜像开拓。":"右图平方所得两个像的半径也是互为倒数，说明平方映射与这对圆反演相容。");
      });
  }
  circleReflection("circle-reflection",false);circleReflection("circle-rotation",true);
  add("lacunary","靠近单位根时，越来越多的幂次落在同一方向","推进半径并观察稀疏幂项何时开始给出相同相位。","靠近单位圆档位",{min:1,max:24,start:7},(g,n)=>{
    const p=plane(g,34,220,1.25),q=plot(g,[1,24],[-1.2,13],[304,26,483,195]),r=1-2**(-n);
    const terms=[1,2,6,24,120,720,5040,40320,362880,3628800,39916800,479001600,6227020800];
    const value=(k,root)=>{
      const t=1-2**(-k);return terms.reduce((acc,j)=>acc+t**j*(root&&j<3?-.5:1),0);
    };
    ring(p,1,g.colors.teal);
    for(const theta of span(0,tau,12).slice(1))dot(p,polar(1,theta),g.colors.muted,2.5);
    vector(g,p,polar(r,2*Math.PI/3),g.colors.warn);dot(p,[r,0],g.colors.accent,4.4);
    q.curve(k=>value(k,false),g.colors.accent);q.curve(k=>value(k,true),g.colors.teal);
    q.dot(n,value(n,true),g.colors.warn,5);q.dot(n,value(n,false),g.colors.accent,4);
    label(g,129,229,"r\\zeta,\\quad\\zeta^3=1");label(g,392,229,"\\operatorname{Re}\\sum r^{k!}\\zeta^{k!}");
    return "绿线沿红色射线计算，紫线沿正实轴计算。已画前十三项。在三次单位根方向，从第三项起相位都是一。随着半径 "+m(num(r,8))+" 逼近一，更多高次项开始显著贡献。";
  });
  add("monodromy","同一个起点回到原处，根可能换边","连续绕行两圈，对照输入、平方根和连续对数。","累计绕行百分数",{min:0,max:200,step:4,start:72},(g,n)=>{
    const p=plane(g,38,220,1.24),q=plane(g,299,481,1.24),t=tau*n/100;
    ring(p,1,g.colors.muted);ring(q,1,g.colors.muted);
    trace(p,a=>polar(1,a),g.colors.accent,0,t,200);
    trace(q,a=>polar(1,a/2),g.colors.teal,0,t,180);
    dot(p,polar(1,t),g.colors.warn,5);dot(q,polar(1,t/2),g.colors.warn,5);
    label(g,129,228,"z=e^{it}");label(g,390,228,"w=e^{it/2}");
    return "连续对数是 "+m("it")+"，当前约 "+m(num(t)+"i")+"。绕一圈时输入回到 "+m(1)+"、根到 "+m(-1)+"。绕两圈时根才回到起点。";
  });
  add("omitted-value","指数像铺开圆环，却始终漏掉中心","扩充指数函数的输入区域，观察输出圆环如何在内外同时增长。","实部宽度（十分位）",{min:1,max:13,start:7},(g,n)=>{
    const a=n/10,p=plot(g,[-1.6,1.6],[-.1,tau+.16],[46,25,213,201]);
    const q=plane(g,300,486,3.9);
    g.rect(p.X(-a),p.Y(tau),p.X(a)-p.X(-a),p.Y(0)-p.Y(tau),g.colors.pale);
    for(const t of [-a,-a/2,0,a/2,a]){lineBetween(g,p,[t,0],[t,tau],g.colors.teal);ring(q,Math.exp(t),g.colors.accent);}
    dot(q,[0,0],g.colors.warn,4.5);
    label(g,129,231,"-a\\le\\operatorname{Re}z\\le a");label(g,394,231,"e^z");
    return "每条竖线的虚部走过一圈，像是半径 "+m("e^x")+" 的圆周。当前像的内外半径约为 "+m(num(Math.exp(-a))+",\\ "+num(Math.exp(a)))+"。实部范围继续扩大可覆盖任意非零复数，红色原点始终没有原像。";
  });
  add("local-bounded","内部窗口可以长大，而共同上界也会变","增大紧圆盘半径，比较窗口上的共同界。","紧圆盘半径（百分数）",{min:10,max:96,step:2,start:58},(g,n)=>{
    const r=n/100,p=plane(g,37,220,1.25),q=plot(g,[0,.985],[0,28],[300,28,482,197]);
    ring(p,1,g.colors.muted);ring(p,r,g.colors.accent);dot(p,[r,0],g.colors.warn,5);
    q.curve(t=>1/(1-t),g.colors.teal);q.dot(r,1/(1-r),g.colors.warn,5);
    label(g,128,228,"|z|\\le"+num(r));label(g,391,228,"M_r=1/(1-r)");
    return "以 "+m("f(z)=1/(1-z)")+" 为例。固定紫色圆盘的最小上界是 "+m(num(1/(1-r)))+"，它也管理这个圆盘的任意一点。把半径推到边界时，这个常数不可能全程固定。";
  });
  add("equicontinuity","相同的振荡频率，统一尺度可以不同","增加频率，比较左图的统一斜率与右图越来越密的波峰。","频率",{min:1,max:26,start:6},(g,n)=>{
    const p=plot(g,[-1,1],[-1.15,1.15],[40,30,229,195]),q=plot(g,[-1,1],[-1.15,1.15],[302,30,487,195]),x=Math.PI/(2*n);
    p.curve(t=>Math.sin(n*t)/n,g.colors.accent);q.curve(t=>Math.sin(n*t),g.colors.teal);
    for(const s of [p,q]){s.dot(0,0,g.colors.warn,4);s.dot(x,s===p?1/n:1,g.colors.warn,4);}
    label(g,134,226,"\\sin(nx)/n");label(g,393,226,"\\sin(nx)");
    return "两红点横向距离都是 "+m("\\pi/(2n)")+"。左图纵向差 "+m("1/n")+" 也缩小，且族中各条斜率至多一。右图纵向差始终为一，故右族缺少统一的等度连续尺度。";
  });
  const cayley=z=>mul([0,1],div(sub(z,[0,1]),sum(z,[0,1])));
  add("riemann","上半平面的网格映进圆盘","让源点沿竖直线趋近实轴，观察像如何接近圆周。","接近实轴档位",{min:0,max:26,start:5},(g,n)=>{
    const p=plot(g,[-2.7,2.7],[-.35,3.85],[30,27,227,205]),q=plane(g,302,484,1.27);
    const y=2.4*.87**n,z=[.65,y],w=cayley(z);
    ring(q,1,g.colors.teal);
    for(const x of [-2,-1,0,1,2]){
      trace(p,t=>[x,t],g.colors.muted,.04,3.4,24);trace(q,t=>cayley([x,t]),g.colors.muted,.04,3.4,48);
    }
    for(const v of [.12,.6,1,1.8,2.8]){
      trace(p,t=>[t,v],g.colors.muted,-2.5,2.5,24);trace(q,t=>cayley([t,v]),g.colors.muted,-2.5,2.5,64);
    }
    dot(p,[0,1],g.colors.teal,4.6);dot(q,[0,0],g.colors.teal,4.6);
    lineBetween(g,p,z,[z[0],0],g.colors.warn,true);dot(p,z,g.colors.warn,5);dot(q,w,g.colors.warn,5);
    label(g,128,230,"\\operatorname{Im}z>0");label(g,391,230,"i\\frac{z-i}{z+i}");
    return "绿点是规范化基点 "+m("i\\mapsto0")+"。随着红点距实轴 "+m(num(y,6))+" 下降，像的模 "+m(num(abs(w),6))+" 向一靠近。";
  });
  add("conformal-radius","几何最近距离和局部伸缩读数并排比较","移动圆盘内的规范化基点，比较两个标尺。","基点横坐标（百分数）",{min:0,max:94,step:2,start:52},(g,n)=>{
    const a=n/100,p=plane(g,39,221,1.24),q=plot(g,[0,1],[0,1.1],[303,26,483,197]);
    ring(p,1,g.colors.muted);ring(p,1-a,g.colors.teal,[a,0]);dot(p,[a,0],g.colors.warn,5);
    q.curve(x=>1-x,g.colors.teal);q.curve(x=>1-x*x,g.colors.accent);q.dot(a,1-a,g.colors.teal,4);q.dot(a,1-a*a,g.colors.warn,4);
    label(g,127,228,"a="+num(a));label(g,391,228,"1-a,\\quad1-a^2");
    return "绿线是单位圆盘里到最近边界的欧氏距离 "+m("1-a")+"，紫线是规范化映射导数的倒数 "+m("1-a^2")+"。同一基点处二者分别为 "+m(num(1-a))+" 与 "+m(num(1-a*a))+"。";
  });
  add("cayley-boundary","从 Jordan 域内部走到边，像仍对应唯一边点","推动同一射线上的点，观察扭曲后的径向路径接近哪个边界点。","接近边界档位",{min:0,max:24,start:5},(g,n)=>{
    const p=plane(g,38,222,1.2),q=plane(g,298,482,1.2),a=.48,r=1-.91*.8**n;
    const f=z=>div(sub(z,[a,0]),sub([1,0],scale(z,a))),theta=1.24;
    ring(p,1,g.colors.muted);ring(q,1,g.colors.muted);
    const b=polar(1,theta),z=polar(r,theta);
    trace(p,t=>polar(t,theta),g.colors.accent,0,1);trace(q,t=>f(polar(t,theta)),g.colors.accent,0,1);
    [p,q].forEach((s,i)=>{const f1=i?f:x=>x;dot(s,f1(b),g.colors.teal,5);dot(s,f1(z),g.colors.warn,5);});
    for(const t of span(0,tau,10).slice(1)){dot(p,polar(1,t),g.colors.muted,2.8);dot(q,f(polar(1,t)),g.colors.muted,2.8);}
    label(g,129,229,"z");label(g,390,229,"\\frac{z-0.48}{1-0.48z}");
    return "边界上的灰点顺序保持。红点的像到绿色边界目标的距离约为 "+m(decimal(abs(sub(f(z),f(b)))))+"，随着红点靠边趋零。";
  });
  function squareMap(z){
    const z4=mul(mul(z,z),mul(z,z));let c=1,power=z,value=z;
    for(let k=1;k<=72;k++){c*=(2*k-1)/(2*k);power=mul(power,z4);value=sum(value,scale(power,c/(4*k+1)));}
    return value;
  }
  add("polygon-map","预顶点把实边界分成映到直边的几段","沿源域的实轴上方移动，比较右侧相应的目标边。","水平扫描位置（十分位）",{min:-32,max:32,step:2,start:-12},(g,n)=>{
    const p=plot(g,[-3.4,3.4],[-.28,2.45],[33,31,227,205]),q=plane(g,299,485,1.54),r=n/10;
    const f=z=>squareMap(scale(div(sub(z,[0,1]),sum(z,[0,1])),.972));
    const vertices=[polar(1.31103,0),polar(1.31103,Math.PI/2),polar(1.31103,Math.PI),polar(1.31103,3*Math.PI/2)];
    g.path(vertices.map(z=>xy(q,z)),g.colors.teal,2,true);
    for(const t of [-1,0,1])dot(p,[t,0],g.colors.teal,4.9);
    for(const t of [.13,.55,1.4]){
      trace(p,x=>[x,t],g.colors.muted,-3.3,3.3,45);trace(q,x=>f([x,t]),g.colors.muted,-3.3,3.3,100);
    }
    const z=[r,.13];dot(p,z,g.colors.warn,5);dot(q,f(z),g.colors.warn,5);
    label(g,129,231,"-1,\\quad0,\\quad1,\\quad\\infty");label(g,391,231,"w=F(\\zeta)");
    return "绿点在实轴标出三个有限预顶点，第四个在无穷远。进入圆盘坐标后，使用 "+m("F'(\\zeta)=(1-\\zeta^4)^{-1/2}")+" 的级数积分绘制内部曲线。为稳定取样，曲线在盘坐标中略向内缩。绿线是目标正方形。";
  });
  function corner(key,infinite){
    add(key,infinite?"直边的无穷远端用负幂描述":"先把半平面的角度折成所需角度",
      "逐步逼近源角点，比较两边的距离与转角。","靠近源点档位",{min:0,max:22,start:5},(g,n)=>{
        const p=plane(g,38,221,1.3),q=plane(g,299,482,1.3),r=.9*.83**n,theta=1.14;
        const factor=infinite?-.5:.5;
        trace(p,t=>polar(r,t),g.colors.accent,0,Math.PI);
        for(const t of [0,Math.PI])lineBetween(g,p,[0,0],polar(1.18,t),g.colors.muted);
        for(const t of [0,Math.PI*factor])lineBetween(g,q,[0,0],polar(1.18,t),g.colors.teal);
        const s=infinite?Math.min(1.17,.37/Math.sqrt(r)) : Math.sqrt(r);
        trace(q,t=>polar(s,t),g.colors.accent,Math.min(0,Math.PI*factor),Math.max(0,Math.PI*factor));
        dot(p,polar(r,theta),g.colors.warn,5);dot(q,polar(s,theta*factor),g.colors.warn,5);
        label(g,128,231,"z=re^{i\\theta}");label(g,391,231,infinite?"w=z^{-1/2}":"w=z^{1/2}");
        return infinite?"负半次幂给出 "+m("-\\pi/2")+" 的角度改变。当前输出模 "+m(num(1/Math.sqrt(r)))+"，趋向无穷。右图按固定比例缩放并在边缘停止标点。":
          "正半次幂把源角 "+m("\\pi")+" 折成 "+m("\\pi/2")+"。源距离 "+m(num(r))+"，像距离 "+m(num(Math.sqrt(r)))+"。后者同样趋零，但速率不同。";
      });
  }
  corner("corner",false);corner("corner-infinite",true);

  function circularMean(key,subharmonic){
    add(key,subharmonic?"周平均可以一直大于中心值":"不同角度的偏差相加为零",
      "移动采样圆，比较圆周的角度剖面与中心值。","圆半径（百分数）",{min:5,max:100,step:5,start:55},(g,n)=>{
        const r=n/100,p=plane(g,40,218,1.22),q=plot(g,[0,tau],[-1.18,1.53],[302,29,484,195]);
        const avg=subharmonic?r*r:0, f=t=>r*r*(subharmonic?1+.45*Math.cos(2*t):Math.cos(2*t));
        ring(p,1,g.colors.muted);ring(p,r,g.colors.accent);
        for(const t of span(0,tau,16).slice(1))dot(p,polar(r,t),f(t)>avg?g.colors.teal:g.colors.accent,3.1);
        dot(p,[0,0],g.colors.warn,5);
        q.curve(f,g.colors.accent);q.curve(()=>avg,g.colors.teal);q.curve(()=>0,g.colors.warn);
        q.tickX(0);q.tickX(tau,"2\\pi");label(g,128,230,"r="+num(r));
        return subharmonic?"图中函数为 "+m("|z|^2+0.45\\operatorname{Re}(z^2)")+"，圆心为零，绿线周平均为 "+m(num(avg))+"，大于中心值并随半径增大。":
          "图中函数为 "+m("u(z)=\\operatorname{Re}(z^2)")+"。在角度剖面上，正负偏差恰好相消，周平均和红点中心值始终等于零。";
      });
  }
  circularMean("harmonic-mean",false);circularMean("subharmonic-mean",true);
  add("poisson","靠近圆周时，总权重集中到一段短弧","把红点推向圆周，跟踪权重峰值和高亮弧段内的权重。","点的半径（百分数）",{min:0,max:96,step:2,start:56},(g,n)=>{
    const r=n/100,p=plane(g,40,222,1.25),q=plot(g,[-Math.PI,Math.PI],[0,8.13],[298,30,488,195]);
    const a=Math.PI/6,k=t=>(1-r*r)/(tau*(1+r*r-2*r*Math.cos(t)));
    ring(p,1,g.colors.muted);trace(p,t=>polar(1,t),g.colors.teal,-a,a,60);dot(p,[r,0],g.colors.warn,5);
    const points=span(-a,a,128).map(t=>q.point(t,k(t)));
    g.path([q.point(-a,0),...points,q.point(a,0)],g.colors.pale,1,true,g.colors.pale);
    q.curve(k,g.colors.accent);q.tickX(-Math.PI,"-\\pi");q.tickX(0);q.tickX(Math.PI,"\\pi");
    label(g,129,229,"r="+num(r));label(g,391,20,"P_r(\\theta)");
    const mass=(2/Math.PI)*Math.atan((1+r)/(1-r)*Math.tan(a/2));
    return "所有角度的总权重保持一。绿色弧 "+m("|\\theta|\\le\\pi/6")+" 的权重占 "+m(num(mass*100,2)+"\\%")+"，随着内点趋向弧中点而接近全部权重。";
  });
  add("disc-dirichlet","向外一层层读取，内部值怎样恢复边界","放大内圈半径，对照右图的平缓曲线和阶梯边值。","读数圆半径（百分数）",{min:0,max:98,step:2,start:52},(g,n)=>{
    const r=n/100,p=plane(g,39,223,1.22),q=plot(g,[-Math.PI,Math.PI],[-1.18,1.18],[301,26,486,195]);
    const f=t=>2*Math.atan(2*r*Math.cos(t)/(1-r*r))/Math.PI;
    trace(p,t=>polar(1,t),g.colors.teal,-Math.PI/2,Math.PI/2);
    trace(p,t=>polar(1,t),g.colors.muted,Math.PI/2,3*Math.PI/2);
    ring(p,r,g.colors.accent);
    for(const [lo,hi,v] of [[-Math.PI,-Math.PI/2,-1],[-Math.PI/2,Math.PI/2,1],[Math.PI/2,Math.PI,-1]])lineBetween(g,q,[lo,v],[hi,v],g.colors.teal);
    q.curve(f,g.colors.accent);q.tickX(-Math.PI/2,"-\\pi/2");q.tickX(Math.PI/2,"\\pi/2");
    label(g,130,230,"r="+num(r));label(g,391,230,"u(re^{i\\theta})");
    return "圆周右半边给一，左半边给负一。紫色曲线是内圈的调和值，半径越接近一，连续角度处越接近绿色边值。两个跳点的径向读数总为零。";
  });
  add("half-poisson","减小高度，观察核尖峰和阶跃的恢复","让内点向实轴靠近，同时查看核与给定阶跃的调和解。","高度收缩档位",{min:0,max:24,start:7},(g,n)=>{
    const h=.9*.896**n,p=plot(g,[-2,2],[0,5.0],[40,29,229,194]),q=plot(g,[-2,2],[-.05,1.12],[301,29,485,194]);
    const kernel=x=>h/(Math.PI*(x*x+h*h)),u=x=>.5+Math.atan(x/h)/Math.PI;
    p.curve(kernel,g.colors.accent);q.curve(u,g.colors.accent);
    lineBetween(g,q,[-2,0],[0,0],g.colors.teal);lineBetween(g,q,[0,1],[2,1],g.colors.teal);
    q.dot(0,.5,g.colors.warn,5);p.dot(0,kernel(0),g.colors.warn,5);
    label(g,135,228,"P_y(t)");label(g,391,228,"u(x,y)");
    return "高度为 "+m(num(h,5))+"。紫峰越来越窄，整条实线上的面积仍为一。右图解在固定负横坐标处趋零、固定正横坐标处趋一，正上方读数恒等于 "+m("1/2")+"。";
  });
  add("log-modulus","缩小圆周时，模平方与对数模走向不同","向零点推进并比较两种圆周均值。","半径缩小档位",{min:0,max:24,start:7},(g,n)=>{
    const p=plane(g,41,225,1.26),q=plot(g,[0,24],[-5,1.12],[301,29,484,194]),r=k=>.92*.84**k;
    ring(p,r(n),g.colors.accent);dot(p,[0,0],g.colors.warn,5);
    q.curve(k=>r(k)**2,g.colors.teal);q.curve(k=>Math.log(r(k)),g.colors.accent);
    q.dot(n,r(n)**2,g.colors.teal,5);q.dot(n,Math.log(r(n)),g.colors.warn,5);
    label(g,132,229,"f(z)=z");label(g,392,229,"r^2,\\quad\\log r");
    return "对 "+m("f(z)=z")+"，圆周模平方的均值是 "+m(num(r(n)**2,6))+"，对数模的均值是 "+m(num(Math.log(r(n)),6))+"。正半径上两条均值都随半径非降。缩到中心时分别趋零和负无穷。";
  });

  function twoSeries(key,laurent){
    add(key,laurent?"横轴保留负指标，纵轴累加正指标":"随着总次数增大，幂级数加入一层斜带",
      "每次加入一组新项，追踪固定输入处的截断误差。","截断阶数",{min:0,max:16,start:4},(g,n)=>{
        const size=16,unit=10.1,x0=51,y0=197,offset=laurent?size:0;
        const a=laurent?.60:.70,b=.56,exact=1/((1-a)*(1-b));
        function terms(k){
          let value=0;
          for(let i=0;i<=k;i++){
            for(let j=0;j<=(laurent?k:k-i);j++)value+=a**i*b**j;
          }
          return value;
        }
        for(let i=0;i<=size;i++){
          for(let j=0;j<=size;j++){
            const included=laurent?i<=n&&j<=n:i+j<=n;
            const newTerm=laurent?Math.max(i,j)===n:i+j===n;
            const x=x0+(laurent?offset-i:i)*unit,y=y0-j*unit;
            if(included)g.rect(x-3.3,y-3.3,6.6,6.6,newTerm?g.colors.warn:g.colors.accent);
            else if(laurent||i+j<=size)g.dot(x,y,g.colors.pale,2.6);
          }
        }
        label(g,133,20,laurent?"-i,\\ j":"i,\\ j");
        const p=plot(g,[0,16],[-1,4.4],[293,28,484,198]);
        const e=k=>-Math.log10(exact-terms(k));
        p.paths(Array.from({length:n+1},(_,i)=>[i,e(i)]),g.colors.teal);p.dot(n,e(n),g.colors.warn,5);
        p.tickX(0);p.tickX(16);label(g,388,20,"-\\log_{10}(\\mathrm{error})");
        return laurent?"在固定参数使 "+m("0.4/z_1=0.60,\\ z_2/1.3=0.56")+" 时，对 "+m("[(1-0.4/z_1)(1-z_2/1.3)]^{-1}")+" 截断。左格的横坐标对应非正指标。当前误差约 "+m(decimal(exact-terms(n)))+"。":
          "以 "+m("[(1-z_1)(1-z_2)]^{-1}")+" 为例，在 "+m("z_1=0.70,z_2=0.56")+" 固定输入。红格表示 "+m("i+j="+n)+" 的新项。截断误差约为 "+m(decimal(exact-terms(n)))+"，持续递减。";
      });
  }
  twoSeries("multi-series",false);twoSeries("multi-laurent",true);
  add("multi-cauchy","每个坐标走一圈，采样点组成一张乘积网","加密两个独立角参数，观察共同采样怎样恢复内点函数值。","每个圆的采样数",{min:2,max:22,start:6},(g,n)=>{
    const x=54,y=32,L=163,p=plot(g,[2,22],[-.5,5.5],[297,29,485,194]);
    g.rect(x-5,y-5,L+10,L+10,g.colors.pale);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)g.dot(x+L*i/n,y+L*j/n,g.colors.accent,n>14?2:3);
    label(g,134,229,"(\\theta_1,\\theta_2)");label(g,390,229,"-\\log_{10}(\\mathrm{error})");
    const v=k=>1/((1-.55**k)*(1-.66**k)),e=k=>-Math.log10(v(k)-1);
    p.paths(Array.from({length:n-1},(_,i)=>[i+2,e(i+2)]),g.colors.teal);p.dot(n,e(n),g.colors.warn,5);
    return "角度网格共有 "+m(n*n)+" 个样本。用 "+m("f=1")+" 和内点 "+m("(0.55,0.66)")+" 测试归一化 Cauchy 积分，当前离一的误差为 "+m(decimal(v(n)-1))+"。加密后趋零。";
  });
  add("multi-estimate","同一导数的界对坐标半径敏感","改变第一坐标半径，跟踪混合偏导的 Cauchy 上界。","第一半径（百分位）",{min:32,max:122,step:2,start:64},(g,n)=>{
    const r=n/100,s=.8,p=plane(g,39,224,1.35),q=plot(g,[.30,1.23],[0,28],[299,26,484,195]);
    const bound=x=>2/(x*x*s);
    g.rect(p.X(-r),p.Y(s),p.X(r)-p.X(-r),p.Y(-s)-p.Y(s),g.colors.pale);
    lineBetween(g,p,[0,0],[r,0],g.colors.accent);lineBetween(g,p,[0,0],[0,s],g.colors.teal);
    q.curve(bound,g.colors.accent);q.dot(r,bound(r),g.colors.warn,5);
    label(g,134,228,"r_1="+num(r)+",\\quad r_2=0.8");
    label(g,391,228,"2/(r_1^2r_2)");
    return "左图是双圆柱的实切片。对多重指标 "+m("(2,1)")+"，若围线上界设为一，右图给出当前导数估计 "+m(num(bound(r)))+"。第一半径缩小一半，会把该界乘四。";
  });
  add("ball-polydisc","单位球与单位多圆柱在同一切片上的差异","把点沿对角线向外移动，比较两个区域各在何时越界。","各坐标百分数",{min:0,max:110,step:2,start:80},(g,n)=>{
    const t=n/100,z=[t,t],p=plane(g,108,309,1.22),r=abs(z);
    g.path([[-1,-1],[1,-1],[1,1],[-1,1]].map(w=>xy(p,w)),g.colors.accent,1.7,true,g.colors.pale);
    ring(p,1,g.colors.teal);
    lineBetween(g,p,[0,0],[1.1,1.1],g.colors.muted,true);dot(p,z,g.colors.warn,5);
    label(g,422,87,"\\|z\\|_2="+num(r));
    label(g,422,141,"\\|z\\|_\\infty="+num(t));
    return "紫方形是单位双圆柱的实切片，绿圆是单位球的实切片。"+(r<1?"红点仍在两者内部。":t<1?"红点已离开单位球，仍在多圆柱内。":t===1?"红点在多圆柱边界上，也不在单位球内。":"红点已在两个区域之外。");
  });
  add("coordinate-rotation","同步转动和独立转动可以给出不同结论","推进相位，比较保留两个坐标相对角度与单独转一个坐标。","转动角（度）",{min:0,max:360,step:10,start:80},(g,n)=>{
    const t=n*Math.PI/180,p=plane(g,37,221,1.13),q=plane(g,298,482,1.13),a=.75;
    const w=polar(a,t),start=[a,0];
    ring(p,a,g.colors.pale);ring(q,a,g.colors.pale);
    vector(g,p,w,g.colors.accent);dot(p,w,g.colors.teal,2.7);
    vector(g,q,w,g.colors.accent);vector(g,q,start,g.colors.teal);
    lineBetween(g,q,start,w,g.colors.warn,true);
    const s=a*a+abs(sub(w,start))**2;
    label(g,129,230,"(z_1,z_2)=(w,w)");label(g,390,230,"(z_1,z_2)=(w,0.75)");
    return "检查区域 "+m("|z_1|^2+|z_1-z_2|^2<1")+"。两坐标同步转时该和固定为 "+m(".5625")+"。只转一个时该和约为 "+m(num(s))+"，"+(s<1?"此设置仍在区域内。":"此设置已不在区域内。");
  });
  add("unitary-plane","绕原点的复旋转始终保留长度","改变一个酉变换的旋转角，比较左右向量的模。","转动角（度）",{min:0,max:360,step:10,start:60},(g,n)=>{
    const p=plane(g,39,224,1.22),q=plane(g,297,482,1.22),z=[.7,.35],w=mul(z,polar(1,n*Math.PI/180));
    ring(p,1,g.colors.teal);ring(q,1,g.colors.teal);
    ring(p,abs(z),g.colors.pale);ring(q,abs(z),g.colors.pale);
    vector(g,p,z);vector(g,q,w,g.colors.warn);
    label(g,128,231,"z");label(g,389,231,"Uz");
    return "在一维复空间，酉矩阵就是模为一的复数。当前两向量的模均约 "+m(num(abs(z)))+"。高维时同样由 "+m("U^*U=I")+" 保证范数不变。";
  });
  add("hartogs-hole","坐标逐个收缩如何填补球壳的洞","推动实切片上的点向原点收缩，观察何时进入开拓补出的部分。","保留比例（百分数）",{min:0,max:100,step:4,start:60},(g,n)=>{
    const p=plane(g,61,265,1.24),r=n/100,z=polar(.87*r,.57);
    g.path(span(0,tau,96).map(t=>xy(p,polar(1,t))),g.colors.teal,1.7,true,g.colors.pale);
    g.path(span(0,tau,80).map(t=>xy(p,polar(.43,t))),g.colors.muted,1.5,true,"#f6f6fc");
    lineBetween(g,p,[0,0],polar(.87,.57),g.colors.accent,true);dot(p,z,g.colors.warn,5);
    g.text(384,80,"原球壳");label(g,384,104,"0.43<\\|z\\|<1");
    g.text(384,155,"开拓后的球");label(g,384,178,"\\|z\\|<1");
    return "红点现有模长 "+m(num(abs(z)))+"，"+(abs(z)>.43?"位于原球壳。":"位于从原球壳开拓补出的区域。")+" 在多复变中，整个球壳上的全纯函数可全纯填入中间。单变量环中的 "+m("1/z")+" 会阻止这样做。";
  });
  add("multi-zero","同一零点附近还有一整条零线","沿一条实切片的零线缩到原点，以固定尺度对照旁边的非零点。","收缩档位",{min:0,max:20,start:5},(g,n)=>{
    const p=plane(g,154,351,1.1),t=.82*.83**n;
    lineBetween(g,p,[0,-1.1],[0,1.1],g.colors.teal);
    lineBetween(g,p,[0,t],[t,t],g.colors.warn,true);
    dot(p,[0,0],g.colors.muted,5);dot(p,[0,t],g.colors.accent,5);dot(p,[t,t],g.colors.warn,5);
    label(g,417,109,"f(z)=z_1");label(g,417,155,"f(0,z_2)=0");
    return "绿色轴是复超平面 "+m("z_1=0")+" 在这张实切片上的截线。紫点离原点约 "+m(num(t,6))+"，仍然是零点。右侧红点的第一坐标不为零，因此不在零集。";
  });
  add("multi-open","内部复直线上的小圆盘投影仍是圆盘","收缩取样邻域，用固定第二坐标的切片看第一坐标的像。","取样半径档位",{min:0,max:20,start:5},(g,n)=>{
    const r=.74*.88**n,p=plane(g,37,219,1.23),q=plane(g,300,482,1.23),center=[.25,.12];
    ring(p,1,g.colors.muted);ring(q,1,g.colors.muted);
    ring(p,r,g.colors.accent,center);ring(q,r,g.colors.teal,center);
    dot(p,center,g.colors.warn,4);dot(q,center,g.colors.warn,4);
    label(g,128,231,"(z_1,0.2)");label(g,391,231,"w=z_1");
    return "左图是球内固定第二坐标后的第一坐标子圆盘，右图是标量投影的像。所画圆盘半径 "+m(num(r))+"，仍然给每个中心留有目标开邻域。";
  });
  add("convex-support","沿支撑方向撞到不能全纯越过的边界","使红点沿内侧接近支撑线，观察倒数值的增大。","接近支撑线档位",{min:0,max:25,start:5},(g,n)=>{
    const p=plane(g,41,223,1.25),a=polar(1,.7),orth=[-a[1],a[0]],eps=.78*.84**n,z=scale(a,1-eps);
    ring(p,1,g.colors.teal);
    lineBetween(g,p,sum(a,scale(orth,-.43)),sum(a,scale(orth,.43)),g.colors.muted);
    lineBetween(g,p,z,a,g.colors.warn,true);dot(p,a,g.colors.teal,5);dot(p,z,g.colors.warn,5);
    const q=plot(g,[0,25],[0,2.2],[300,28,485,195]),size=k=>-Math.log10(.78*.84**k);
    q.curve(size,g.colors.accent);q.dot(n,size(n),g.colors.warn,5);
    label(g,127,230,"\\operatorname{Re}\\langle z,a\\rangle=1");
    label(g,392,230,"\\log_{10}|1/L(z)|");
    return "设 "+m("L(z)=1-\\langle z,a\\rangle")+"。红点距支撑线 "+m(num(eps,6))+"，内侧的 "+m("1/L(z)")+" 约为 "+m(num(1/eps,4))+"，随接近边界而发散。";
  });
  add("multi-derivative","缩小位移，真实输出黏合到线性近似","沿固定方向缩小输入位移，将误差除以位移尺度。","步长收缩档位",{min:0,max:24,start:5},(g,n)=>{
    const t=.82*.84**n,p=plot(g,[-.09,1.14],[-.035,.61],[50,28,246,204]),q=plot(g,[0,24],[0,.42],[306,28,484,197]);
    const base=[.51,.056],unit=[.75,.55],L=1.3,W=.35*.55+.16*.75;
    const linear=s=>[L*s,W*s],real=s=>sum(linear(s),[0,unit[0]*unit[1]*s*s]),error=k=>unit[0]*unit[1]*.82*.84**k/abs(unit);
    trace(p,linear,g.colors.teal,0,.82);trace(p,real,g.colors.accent,0,.82);
    dot(p,[0,0],g.colors.muted,4);dot(p,linear(t),g.colors.teal,5);dot(p,real(t),g.colors.warn,5);
    q.curve(error,g.colors.accent);q.dot(n,error(n),g.colors.warn,5);
    label(g,147,231,"F(z+h)-F(z),\\quad DF(z)h");
    label(g,392,231,"\\|\\mathrm{error}\\|/\\|h\\|");
    return "取 "+m("F(z,w)=(z+w,zw)")+"，基点 "+m("(.35,.16)")+" 的输出为 "+m("("+num(base[0])+","+num(base[1])+")")+"。两增量相差 "+m("(0,h_1h_2)")+"，归一化误差此刻为 "+m(decimal(error(n)))+" 并趋零。";
  });
  add("cartan-iterate","用剪切反例看迭代如何放大高阶项","增加迭代次数，推动紫点到球外并读出二次系数。","迭代次数",{min:0,max:17,start:4},(g,n)=>{
    const p=plot(g,[-1.35,1.35],[-1.25,2.58],[58,26,258,206]),q=plot(g,[0,17],[0,17.8],[304,28,486,195]);
    const f=k=>[.36,.16+k*.36**2];ring(p,1,g.colors.teal);
    for(let k=0;k<=n;k++)dot(p,f(k),k===n?g.colors.warn:g.colors.accent,k===n?5:3);
    q.curve(k=>k,g.colors.accent);q.dot(n,n,g.colors.warn,5);
    label(g,150,229,"F^n(z_1,z_2)");label(g,395,229,"n\\cdot z_1^2");
    return "对于整空间剪切 "+m("F(z_1,z_2)=(z_1,z_2+z_1^2)")+"，第 "+m(n)+" 次后红点模约 "+m(num(abs(f(n))))+"。高阶项系数线性增长，迭代不能留在固定有界域内。";
  });
  add("ball-automorphism","自同构交换原点与另一个球内点","把待交换点向右移动，查看实切片网格经对合后如何压缩。","参数点位置（百分数）",{min:0,max:90,step:3,start:54},(g,n)=>{
    const a=n/100,s=Math.sqrt(1-a*a),p=plane(g,38,222,1.25),q=plane(g,298,482,1.25);
    const f=([x,y])=>[(a-x)/(1-a*x),-s*y/(1-a*x)];
    ring(p,1,g.colors.teal);ring(q,1,g.colors.teal);
    polarGrid(p,z=>z,g.colors.muted);polarGrid(q,f,g.colors.accent);
    dot(p,[a,0],g.colors.warn,5);dot(q,[0,0],g.colors.warn,5);
    dot(p,[0,0],g.colors.teal,3.7);dot(q,[a,0],g.colors.teal,3.7);
    label(g,131,230,"z");label(g,390,230,"\\varphi_a(z)");
    return "图是二维复球的两个坐标都取实数的切片。红点 "+m("a=("+num(a)+",0)")+" 送到原点。绿色原点送到同样的 "+m("a")+"。将右图的点再应用同一变换，就回到左图的位置。";
  });

  resolver("complex",models);
})();

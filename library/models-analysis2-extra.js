(() => {
  "use strict";
  const previous=AtlasModels.byBook.analysis2;
  const pi=Math.PI, m=s=>"\\("+s+"\\)";
  const num=x=>Number(x.toFixed(5)).toString();
  const range=(a,b,count,fn)=>Array.from({length:count+1},(_,i)=>fn(a+(b-a)*i/count));
  const model=(title,prompt,parameter,min,max,start,draw)=>({title,prompt,parameter,min,max,start,step:1,draw});
  function label(g,x,y,tex,color,anchor="middle"){g.text(x,y,m(tex),anchor,color);}
  const arrow=(g,from,to,color)=>g.arrow(from,to,color);
  function ellipse(g,x,y,rx,ry,col,fill="none",w=1.5){
    g.path(range(0,2*pi,70,t=>[x+rx*Math.cos(t),y-ry*Math.sin(t)]),col,w,true,fill);
  }
  function boxPlot(g,a,b,c,d,left=64,right=463,top=30,bottom=186){
    const X=x=>left+(x-a)*(right-left)/(b-a),Y=y=>bottom-(y-c)*(bottom-top)/(d-c);
    if(a<=0&&b>=0)g.line(X(0),top,X(0),bottom,g.colors.muted);
    if(c<=0&&d>=0)g.line(left,Y(0),right,Y(0),g.colors.muted);
    const point=(x,y)=>[X(x),Y(y)];
    const curve=(fn,col,w=2.4,lo=a,hi=b)=>g.path(range(lo,hi,100,x=>point(x,fn(x))),col,w);
    return {X,Y,point,curve};
  }
  const disk=model("一个点在圆盘的哪一侧？","把测试点从圆心移向圆外，观察到边界的距离。","到圆心的距离（十分之一）",0,16,8,(g,n)=>{
    const t=n/10,xc=220,yc=111,r=77,x=xc+t*r;
    ellipse(g,xc,yc,r,r,g.colors.accent,g.colors.pale);
    g.line(xc-r-25,yc,xc+1.8*r,yc,g.colors.muted);
    g.dot(xc,yc,g.colors.muted,3);g.dot(x,yc,g.colors.warn,5);
    if(n!==10)ellipse(g,x,yc,r*Math.abs(1-t)*.6,r*Math.abs(1-t)*.6,g.colors.teal);
    label(g,260,222,"p=("+num(t)+",0),\\quad d(p,\\partial D)="+num(Math.abs(t-1)));
    return n===10?"测试点恰在边界，每个邻域都遇到圆盘内部与外部。开圆盘不含这个点，闭圆盘包含它。":"绿色小圆所示邻域半径小于到边界的距离，整个邻域都在"+(n<10?"圆盘内部，测试点是内点。":"闭圆盘以外，测试点是外点。");
  });
  const compact=model("从无限开覆盖里挑出有限个区间","每个选中区间半径都为八分之一，最小需要几段才能盖住整个闭区间？","等宽小段数",1,8,3,(g,n)=>{
    const x=t=>80+360*t,base=194;g.line(x(0),base,x(1),base,g.colors.ink);
    g.dot(x(0),base,g.colors.ink,4);g.dot(x(1),base,g.colors.ink,4);
    label(g,x(0),220,"0");label(g,x(1),220,"1");
    for(let i=0;i<n;i++){
      const center=(i+.5)/n,y=30+i*19,l=x(center-1/8),r=x(center+1/8);
      g.line(l,y,r,y,g.colors.accent);ellipse(g,l,y,3,3,g.colors.accent,"white");ellipse(g,r,y,3,3,g.colors.accent,"white");g.dot(x(center),y,g.colors.teal,3);
    }
    return "从开覆盖 "+m("\\{(a-1/8,a+1/8):a\\in[0,1]\\}")+" 选取等宽小段中点作圆心。离最近中点的最远距离为 "+m("1/"+(2*n))+"。"+(n>4?"它严格小于半径，这些开区间构成有限子覆盖。":n===4?"它恰等于半径。端点和小段接缝落在开区间之外，仍有遗漏。":"距离超过半径，两个端点都尚未被覆盖。");
  });
  const twoLimits=model("沿不同直线趋向同一原点","改变直线的斜率，比较沿线的函数值与沿坐标轴的函数值。","斜率（每格四分之一）",-8,8,4,(g,n)=>{
    const a=n/4,scale=74,xx=260,yy=109;
    const P=(x,y)=>[xx+scale*x,yy-scale*y];
    g.line(...P(-2,0),...P(2,0));g.line(...P(0,-1.15),...P(0,1.15));
    const q=Math.min(1.65,1/Math.max(.01,Math.abs(a)));
    g.path([P(-q,-a*q),P(q,a*q)],g.colors.accent,2);
    for(const t of [1,.62,.36,.18])g.dot(...P(t*q,t*q*a),g.colors.teal,3);
    ellipse(g,xx,yy,4,4,g.colors.warn,"white");
    label(g,260,223,"y="+num(a)+"x,\\quad f(x,y)=\\frac{xy}{x^2+y^2}");
    return "在当前直线去掉原点后，函数恒为 "+m("a/(1+a^2)\\approx"+num(a/(1+a*a)))+"。两种次序的累次极限都为零，但对角线给出二分之一，所以二重极限不存在。";
  });
  const nested=model("嵌套矩形锁定一个交点","两个坐标分别缩小，比较当前矩形的直径。","缩小次数",0,8,2,(g,n)=>{
    const x=t=>108+299*t,y=t=>182-139*t;
    for(let j=0;j<=n;j++){
      const k=2**(-j),l=(1-k)/3,b=(1-k)*2/3;
      const pts=[[x(l),y(b)],[x(l+k),y(b)],[x(l+k),y(b+k)],[x(l),y(b+k)]];
      g.path(pts,j===n?g.colors.accent:g.colors.muted,j===n?2.6:1,true);
    }
    g.dot(x(1/3),y(2/3),g.colors.warn,3.6);
    label(g,260,220,"\\operatorname{diam} R_{"+n+"}=\\sqrt2\\,2^{-"+n+"}");
    return "两个坐标方向的区间长度都是 "+m("2^{-"+n+"}")+"。红点 "+m("(1/3,2/3)")+" 属于每个矩形。若再有第二个公共点，两点距离将不超过每一级直径，因而只能为零。图中横纵比例独立。";
  });
  const saddle=model("驻点两条截面的弯曲方向","固定同一个驻点，改变第二个变量的二次项系数。","二次项系数（每格二分之一）",-4,4,-2,(g,n)=>{
    const a=n/2;
    const p=boxPlot(g,-1,1,-2.1,2.1);
    p.curve(x=>x*x,g.colors.teal,3);p.curve(y=>a*y*y,g.colors.accent,2);
    g.dot(...p.point(0,0),g.colors.warn,5);
    label(g,260,216,"f(x,y)=x^2+("+num(a)+")y^2");
    return "绿线是沿横轴的截面，紫线是沿纵轴的截面。原点总满足梯度为零。"+(a<0?"两截面异号，任意邻域中都有比原点更高和更低的点，原点是鞍点。":a===0?"纵轴上函数恒为零。原点是非严格极小点，此时二阶严格判据不给结论。":"二次型正定，原点是严格极小点。");
  });
  const lagrange=model("约束曲线上何时停止上升？","沿单位圆移动，比较目标梯度与约束法向。","圆周位置（每格十五度）",0,24,3,(g,n)=>{
    const t=pi*n/12,x=Math.cos(t),y=Math.sin(t),cx=240,cy=120,r=66;
    const p=[cx+r*x,cy-r*y];
    ellipse(g,cx,cy,r,r,g.colors.muted);
    arrow(g,p,[p[0]+27,p[1]-27],g.colors.accent);
    arrow(g,p,[p[0]+34*x,p[1]-34*y],g.colors.teal);
    g.dot(...p,g.colors.warn,4);
    label(g,260,225,"f=x+y,\\quad x^2+y^2=1,\\quad \\theta="+(15*n)+"^\\circ");
    return "紫色是目标梯度，绿色是外法向。沿圆周的变化率为 "+m("\\cos\\theta-\\sin\\theta\\approx"+num(x-y))+"。"+(n===3?"此处两向量同向，沿圆周二阶导数为 "+m("-\\sqrt2")+"，目标在约束上达到严格极大。":n===15?"此处两向量反向，沿圆周二阶导数为 "+m("\\sqrt2")+"，目标在约束上达到严格极小。":"此处沿切向仍可改变目标值。");
  });
  const gaussianDisk=model("向外扩张圆盘积分域","截断域扩大后，比较已经计入的积分与整个平面上的积分。","截断半径（每格四分之一）",1,12,4,(g,n)=>{
    const r=n/4,cx=240,cy=110,sc=27;
    for(let i=24;i>=1;i--){const rho=i/8;ellipse(g,cx,cy,rho*sc,rho*sc,"none","hsl(249 39% "+(96-39*Math.exp(-rho*rho))+"%)",0);}
    ellipse(g,cx,cy,r*sc,r*sc,g.colors.teal);g.line(cx,cy,cx+r*sc,cy,g.colors.teal);
    label(g,260,219,"R="+num(r)+",\\quad f=e^{-(x^2+y^2)}");
    return "颜色表示函数高度。圆盘内积分为 "+m("\\pi(1-e^{-R^2})\\approx"+num(pi*(1-Math.exp(-r*r))))+"，未计入的积分为 "+m("\\pi e^{-R^2}\\approx"+num(pi*Math.exp(-r*r)))+"。这个余量用极坐标的面积因子 "+m("r")+" 计算。";
  });
  const singular=model("绕过中心奇点后再收回内边界","向中心缩小挖去的圆盘，追踪漏掉的积分。","内半径的倒数",2,16,3,(g,n)=>{
    const r=1/n,cx=255,cy=114,sc=80;
    ellipse(g,cx,cy,sc,sc,g.colors.accent,g.colors.pale);
    ellipse(g,cx,cy,sc*r,sc*r,g.colors.teal,"white");g.dot(cx,cy,g.colors.warn,2.5);
    label(g,260,221,"\\varepsilon=1/"+n+",\\quad f=1/\\sqrt{x^2+y^2}");
    return "单位圆盘挖去半径 "+m("\\varepsilon")+" 的小圆盘后，积分是 "+m("2\\pi(1-1/"+n+")")+"。被积函数在中心无界，但面积元含半径因子，所以漏掉的积分只有 "+m("2\\pi/"+n)+"。";
  });
  const slices=model("沿竖直切片进行第一次积分","移动切片，读出二重积分中的内层积分。","切片位置（十分之一）",0,10,4,(g,n)=>{
    const x=n/10,l=66,t=43,w=155,b=176,h=b-t;
    g.rect(l,t,w,h,g.colors.pale);g.line(l+w*x,t,l+w*x,b,g.colors.teal);g.dot(l+w*x,b,g.colors.teal,4);
    label(g,l+w/2,203,"[0,1]^2");
    const p=boxPlot(g,0,1,0,2.1,284,452,40,176);
    g.path([p.point(0,0),p.point(0,x),p.point(1,x+1),p.point(1,0)],g.colors.accent,1.4,true,g.colors.pale);
    label(g,365,204,"f("+num(x)+",y)="+num(x)+"+y");
    return "左图选定 "+m("x="+num(x))+"，右图紫色区域给出内层积分 "+m("\\int_0^1(x+y)\\,dy=x+1/2="+num(x+.5))+"。把这条切片面积函数再对 "+m("x")+" 从零积到一，总积分为一。";
  });
  const wedge=model("有向面积如何随顺序变号？","让第二个输入向量穿过第一个输入向量所在的直线。","第二个纵坐标（每格四分之一）",-8,8,4,(g,n)=>{
    const h=n/4,px=(a,b)=>[165+102*a,114-31*b],o=px(0,0),u=px(1,0),v=px(.7,h);
    g.path([o,u,px(1.7,h),v],g.colors.accent,2,true,g.colors.pale);
    arrow(g,o,u,g.colors.teal);arrow(g,o,v,g.colors.warn);
    label(g,260,220,"u=(1,0),\\quad v=(0.7,"+num(h)+")");
    return "对二形式 "+m("\\omega=dx\\wedge dy")+"，有 "+m("\\omega(u,v)="+num(h))+"，交换输入后为 "+m(num(-h))+"。"+(h===0?"此时两向量共线，楔积在这对输入上的值为零。":"有向面积的绝对值是平行四边形的面积。");
  });
  const surface=model("倾斜小片的面积与向上通量","倾斜同一块底面，比较曲面实际面积和水平投影面积。","坡度（每格四分之一）",-8,8,4,(g,n)=>{
    const a=n/4,P=(x,y,z)=>[158+111*x+52*y,144-9*x-27*y-29*z];
    const foot=[P(0,0,0),P(1,0,0),P(1,1,0),P(0,1,0)];
    const pts=[P(0,0,0),P(1,0,a),P(1,1,a),P(0,1,0)];
    g.path(foot,g.colors.muted,1.3,true);
    g.line(...foot[1],...pts[1],g.colors.muted,true);g.line(...foot[2],...pts[2],g.colors.muted,true);
    g.path(pts,g.colors.accent,2.5,true,g.colors.pale);
    for (const x of [.18,.49,.81]) for (const y of [.24,.76]) {
      g.arrow(P(x,y,a*x),P(x,y,a*x+.63),g.colors.warn,1.8,7);
    }
    const d=Math.hypot(1,a),p=P(.5,.5,.5*a);
    g.arrow(p,P(.5-.91*a/d,.5,.5*a+.91/d),g.colors.teal,2.5,10);
    g.dot(...p,g.colors.teal,3);
    label(g,260,220,"r(u,v)=(u,v,"+num(a)+"u),\\quad (u,v)\\in[0,1]^2");
    return "绿箭头标出曲面的向上法向。各取样点的红箭头显示常向量场 "+m("F=(0,0,1)")+"。曲面面积为 "+m("\\sqrt{1+a^2}\\approx"+num(d))+"，有向面积元为 "+m("(-a,0,1)\\,du\\,dv")+"。与场点乘后，通量恒为一。";
  });
  const divergence=model("球面的通量与球内的源","改变球半径，比较穿出总量与内部体积。","球半径（每格四分之一）",1,12,5,(g,n)=>{
    const r=n/4,sc=24+37*r/3,cx=250,cy=116;
    ellipse(g,cx,cy,sc,sc,g.colors.accent,g.colors.pale);ellipse(g,cx,cy,sc,sc/3,g.colors.accent);
    for(let i=0;i<8;i++){const t=pi*i/4,ux=Math.cos(t),uy=Math.sin(t);
      const tip=sc+12+sc*.18;
      g.arrow([cx+sc*ux,cy+sc*uy],[cx+tip*ux,cy+tip*uy],g.colors.teal,2,8);}
    label(g,260,219,"F=(x,y,z),\\quad R="+num(r));
    return "绿箭头沿球面的单位外法向，场强等于半径 "+m("R")+"。总通量 "+m("4\\pi R^3\\approx"+num(4*pi*r**3))+"，体积为 "+m("4\\pi R^3/3")+"。两者的比值恒等于散度三。";
  });
  const pathIndependent=model("换一条路径，端点差会变吗？","弯曲起点和终点之间的曲线，比较累计的线积分。","弯曲系数（每格四分之一）",-8,8,4,(g,n)=>{
    const a=n/4,P=(x,y)=>[105+283*x,172-116*y],pt=t=>P(t,t+a*t*(1-t));
    for (const x of [.08,.34,.6,.86]) for (const y of [.14,.44,.74]) {
      g.arrow(P(x,y),P(x+.13*x,y+.13),g.colors.muted,1.5,6);
    }
    g.line(...P(0,0),...P(1,1),g.colors.muted,true);g.path(range(0,1,52,pt),g.colors.accent,2.7);
    arrow(g,pt(.48),pt(.55),g.colors.accent);g.dot(...pt(0),g.colors.teal,5);g.dot(...pt(1),g.colors.warn,5);
    label(g,103,201,"A=(0,0)");label(g,390,31,"B=(1,1)");
    return "灰色为梯度场 "+m("\\nabla U=(2x,2)")+"，紫色箭头沿当前路径 "+m("\\gamma(t)=(t,t+("+num(a)+")t(1-t))")+"。梯度场的线积分为 "+m("U(B)-U(A)=3")+"，弯曲项的贡献正比于 "+m("\\int_0^1(1-2t)\\,dt=0")+"。";
  });
  const stokes=model("边界环量等于区域内的外微分积分","围住一块矩形，改变宽度与行走方向。","有向宽度（每格四分之一）",-8,8,4,(g,n)=>{
    const a=n/4,w=Math.abs(a),x=175,y=162,right=x+87*w,top=56;
    const pts=[[x,y],[right,y],[right,top],[x,top]];
    g.path(pts,g.colors.accent,2,true,g.colors.pale);
    if(n) {
      const side=Math.sign(n),mx=(x+right)/2,my=(y+top)/2,dx=Math.min(13,(right-x)*.33)*side,dy=14*side;
      arrow(g,[mx-dx,y],[mx+dx,y],g.colors.teal);
      arrow(g,[right,my+dy],[right,my-dy],g.colors.teal);
      arrow(g,[mx+dx,top],[mx-dx,top],g.colors.teal);
      arrow(g,[x,my-dy],[x,my+dy],g.colors.teal);
    }
    label(g,260,216,"\\omega=x\\,dy,\\quad d\\omega=dx\\wedge dy");
    return n===0?"矩形退化，边界积分和有向面积都归零。":"沿"+(n>0?"逆时针":"顺时针")+"行走，只有右边界贡献线积分。"+m("\\oint_{\\partial D}x\\,dy="+num(a))+"。把矩形用同向法向定向，"+m("\\int_D dx\\wedge dy")+" 也是这个数。";
  });
  const exact=model("两项混合偏导如何相消？","沿一排点比较同一个势函数产生的两个系数。","横坐标（每格四分之一）",-8,8,3,(g,n)=>{
    const x=n/4,xx=260+68*x;
    for(const y of [67,137]){g.line(119,y,401,y,g.colors.muted);g.dot(xx,y,g.colors.accent,5);}
    label(g,260,45,"\\partial_x(x^2)=2x="+num(2*x));
    label(g,260,115,"\\partial_y(2xy)=2x="+num(2*x));
    label(g,260,203,"d\\bigl(d(x^2y)\\bigr)=0");
    return "势函数 "+m("x^2y")+" 给出一形式 "+m("2xy\\,dx+x^2\\,dy")+"。取外微分后，两个相等系数因交换楔积顺序而相减，在每个横坐标处恰好抵消。";
  });
  const variable=model("固定积分区间，改变被积分的曲线","比较同一段区间内参数、曲线和面积的变化。","参数（每格十分之一）",0,15,5,(g,n)=>{
    const t=n/10,p=boxPlot(g,0,1,0,6.5);
    g.path([p.point(0,0),...range(0,1,70,x=>p.point(x,(x+t)**2)),p.point(1,0)],g.colors.accent,2,true,g.colors.pale);
    label(g,260,222,"F(t)=\\int_0^1(x+t)^2\\,dx,\\quad t="+num(t));
    return "面积为 "+m("F(t)=t^2+t+1/3\\approx"+num(t*t+t+1/3))+"。参数导数给出面积变化率 "+m("\\int_0^1 2(x+t)\\,dx=2t+1="+num(2*t+1))+"。这里积分区间固定。";
  });
  const variableBound=model("上限移动时的两项贡献","增大参数，追踪原积分内部和移动端点的两项变化率。","参数（每格十分之一）",0,15,7,(g,n)=>{
    const t=n/10,p=boxPlot(g,0,1.55,0,3.2);p.curve(x=>x+t,g.colors.muted,1.4);
    g.path([p.point(0,0),p.point(0,t),p.point(t,2*t),p.point(t,0)],g.colors.accent,2,true,g.colors.pale);
    g.line(...p.point(t,0),...p.point(t,2*t),g.colors.teal);g.dot(...p.point(t,2*t),g.colors.teal,4);
    label(g,260,222,"F(t)=\\int_0^t(x+t)\\,dx,\\quad t="+num(t));
    return "移动端点的贡献为 "+m("f(t,t)\\cdot1=2t="+num(2*t))+"，内部高度变化的贡献为 "+m("\\int_0^t1\\,dx=t="+num(t))+"。两者相加给出 "+m("F'(t)=3t="+num(3*t))+"。";
  });
  function factorial(n){let x=1;for(let k=2;k<=n;k++)x*=k;return x;}
  const gamma=model("伽马积分的权重落在哪里？","将正整数参数改变一格，观察积分密度的峰和阶乘关系。","正整数参数",1,8,3,(g,n)=>{
    const p=boxPlot(g,0,14,0,1.02),fac=factorial(n-1),density=x=>x**(n-1)*Math.exp(-x)/fac;
    g.path([p.point(0,0),...range(0,14,90,x=>p.point(x,density(x))),p.point(14,0)],g.colors.accent,1.8,true,g.colors.pale);
    g.dot(...p.point(n-1,density(n-1)),g.colors.teal,4);
    label(g,260,219,"p(x)=x^{"+(n-1)+"}e^{-x}/"+fac);
    return "图中纵轴已除以 "+m("\\Gamma("+n+")="+fac)+"；整个正半轴的曲线下面积为一，画面只显示到十四。峰值位于 "+m("x="+(n-1))+"。分部积分给出下一项 "+m("\\Gamma("+(n+1)+")="+n+"\\Gamma("+n+")="+factorial(n))+"。";
  });
  const beta=model("比较贝塔积分中的参数与面积","固定第二个参数，观察峰位置和面积如何随第一个参数改变。","第一参数",1,9,3,(g,n)=>{
    const p=boxPlot(g,0,1,0,1.02),v=x=>x**(n-1)*(1-x);
    g.path([p.point(0,0),...range(0,1,90,x=>p.point(x,v(x))),p.point(1,0)],g.colors.accent,2,true,g.colors.pale);
    const peak=(n-1)/n;g.dot(...p.point(peak,v(peak)),g.colors.teal,4);
    label(g,260,220,"B("+n+",2)=\\int_0^1x^{"+(n-1)+"}(1-x)\\,dx");
    return "直接逐项积分得到面积 "+m("1/"+n+"-1/"+(n+1)+"=1/"+(n*(n+1)))+"。利用 "+m("\\Gamma(n)\\Gamma(2)/\\Gamma(n+2)")+" 也得到完全相同的值。";
  });
  const stirling=model("斯特林近似的相对误差","逐项比较阶乘和主近似项的比值。","阶乘指标",1,18,5,(g,n)=>{
    const ratio=k=>factorial(k)/(Math.sqrt(2*pi*k)*(k/Math.E)**k);
    const p=boxPlot(g,1,18,.995,1.09);g.line(...p.point(1,1),...p.point(18,1),g.colors.teal,true);
    const pts=Array.from({length:n},(_,i)=>p.point(i+1,ratio(i+1)));if(n>1)g.path(pts,g.colors.accent,2.4);
    pts.forEach((pt,i)=>g.dot(...pt,i===n-1?g.colors.warn:g.colors.muted,3));
    label(g,260,219,"r_n=\\frac{n!}{\\sqrt{2\\pi n}(n/e)^n}");
    return "当前比值约 "+m(num(ratio(n)))+"，比值与一的距离约 "+m(num(ratio(n)-1))+"。斯特林公式断言这个相对比值趋于一。";
  });
  const dft=model("八个样本落在哪些频率格？","改变余弦的频率，追踪上行样本和下行离散频谱。","采样频率编号",0,7,1,(g,q)=>{
    const N=8,signal=Array.from({length:N},(_,j)=>Math.cos(2*pi*q*j/N));
    const mags=Array.from({length:N},(_,k)=>{
      let re=0,im=0;signal.forEach((v,j)=>{const a=-2*pi*j*k/N;re+=v*Math.cos(a);im+=v*Math.sin(a);});
      return Math.hypot(re,im);
    });
    const X=i=>110+i*48,g0=62,g1=177;g.line(91,g0,462,g0);g.line(91,g1,462,g1);
    g.text(34,58,"样本","start");g.text(34,155,"幅值","start");
    signal.forEach((v,j)=>{g.line(X(j),g0,X(j),g0-v*25,g.colors.teal);g.dot(X(j),g0-v*25,g.colors.teal,3.5);});
    mags.forEach((v,k)=>{g.rect(X(k)-6,g1-7*v,12,7*v,g.colors.accent);label(g,X(k),200,k);});
    const support=mags.map((v,i)=>v>1e-5?i:null).filter(x=>x!==null);
    return "上行为 "+m("x_j=\\cos(2\\pi\\cdot"+q+"j/8)")+"。按正变换不带系数的约定，非零频格为 "+m("\\{"+support.join(",")+"\\}")+"，各幅值为 "+m(q===0||q===4?8:4)+"。实余弦的两支频率按模八识别。";
  });
  const fft=model("八点变换的三层蝶形","逐层追踪蝶形的两次输出，看间距如何加倍。","蝶形层",1,3,1,(g,n)=>{
    const left=79,dx=118,top=37,dy=24,X=j=>left+j*dx,Y=i=>top+i*dy;
    const signal=[1,1,1,0,2,0,0,0],reversed=[0,4,2,6,1,5,3,7];
    const a=reversed.map(k=>[signal[k],0]);let active=[];
    for(let s=1;s<=3;s++){
      const N=2**s,H=N/2;
      for(let block=0;block<8;block+=N)for(let k=0;k<H;k++){
        const lo=block+k,hi=lo+H;
        for(const [i,j] of [[lo,lo],[hi,lo],[lo,hi],[hi,hi]])g.line(X(s-1),Y(i),X(s),Y(j),s===n?g.colors.accent:g.colors.muted,s>n);
        const [br,bi]=a[hi],[ar,ai]=a[lo],phase=-2*pi*k/N;
        const u=br*Math.cos(phase)-bi*Math.sin(phase),v=br*Math.sin(phase)+bi*Math.cos(phase);
        a[lo]=[ar+u,ai+v];a[hi]=[ar-u,ai-v];
      }
      if(s===n)active=a.map(pair=>pair.slice());
    }
    for(let j=0;j<=3;j++)for(let i=0;i<8;i++)g.dot(X(j),Y(i),j===n?g.colors.teal:g.colors.muted,3.1);
    for(let i=0;i<8;i++)label(g,55,Y(i)+4,"x_"+reversed[i],g.colors.muted);
    for(let j=1;j<=3;j++)label(g,X(j),20,"s="+j,j===n?g.colors.accent:g.colors.muted);
    const [u,v]=active[1],complex=num(u)+(v<-.000001?"":"+")+num(v)+"i";
    return "输入 "+m("(1,1,1,0,2,0,0,0)")+"，左侧按位逆序排列。第 "+m(n)+" 层按长度 "+m(2**n)+" 合并，图中第二行此层输出约为 "+m(complex)+"。直接变换给出 "+m("X_k=1+W_8^k+W_8^{2k}+2(-1)^k")+"，可与末层核对。";
  });
  const circular=model("循环卷积怎样移位并折返？","用一个移动的单位脉冲与固定序列卷积。","脉冲位置",0,7,2,(g,n)=>{
    const a=[1,2,1,0,0,0,0,0],x=i=>106+48*i;
    for(let i=0;i<8;i++){
      const v=a[(i-n+8)%8];
      g.rect(x(i)-7,75-18*a[i],14,18*a[i],g.colors.teal);
      g.rect(x(i)-7,162-18*v,14,18*v,g.colors.accent);
      label(g,x(i),188,i);
    }
    g.line(86,75,461,75);g.line(86,162,461,162);
    g.text(27,67,"输入","start");g.text(27,154,"输出","start");
    return "与位置 "+m(n)+" 的单位脉冲卷积，得到 "+m("z_k=x_{(k-"+n+")\\bmod8}")+"。越过右端的样本会从左端出现。频域上每个系数乘以 "+m("e^{-2\\pi i k\\cdot"+n+"/8}")+"。";
  });
  const projection=model("正交投影怎样使平方误差最小？","改变近似项的系数，比较误差随系数移动的变化。","正弦系数（每格四分之一）",-4,12,4,(g,n)=>{
    const a=n/4,p=boxPlot(g,-pi,pi,-3.1,3.1),target=x=>Math.sin(x)+.5*Math.cos(2*x);
    p.curve(target,g.colors.teal);p.curve(x=>a*Math.sin(x),g.colors.accent);
    label(g,260,220,"f(x)=\\sin x+\\tfrac12\\cos 2x,\\qquad p(x)="+num(a)+"\\sin x");
    const err=(1-a)**2+.25;
    return "用 "+m("\\pi^{-1}\\int_{-\\pi}^{\\pi}|f-p|^2")+" 度量，当前平方误差 "+m("(1-a)^2+1/4="+num(err))+"。两个频率正交，第二项无法用第一项抵消。"+(n===4?"系数正好等于投影系数，此时误差最小。":"把紫线的系数移到一，误差将降到四分之一。");
  });
  const energy=model("逐项结算 Fourier 能量","点击下方频率，查看保留至这一项的能量与剩余误差。","保留的最高频率",0,4,2,(g,n)=>{
    const coeff=[1,.5,0,.25],total=1.3125,kept=coeff.slice(0,n).reduce((s,v)=>s+v*v,0),left=82,top=69,width=356;
    let start=left;
    coeff.forEach((v,i)=>{const w=width*v*v/total;if(w)g.rect(start,top,w-1,38,i<n?g.colors.teal:g.colors.pale);start+=w;});
    for(let i=0;i<=4;i++){
      const x=97+i*81;
      label(g,x,41,i,i===n?g.colors.teal:g.colors.ink);
      g.hotspot(x-25,14,50,38,String(i),"截断在频率 "+i);
    }
    label(g,260,141,"\\|S_{"+n+"}\\|^2="+num(kept));
    label(g,260,185,"\\|f-S_{"+n+"}\\|^2="+num(total-kept));
    return "取 "+m("f=\\sin x+\\tfrac12\\cos2x+\\tfrac14\\sin4x")+"，内积用 "+m("\\pi^{-1}\\int_{-\\pi}^{\\pi}")+"。绿色是保留的系数平方和，淡色是舍去的能量。总和始终是 "+m("21/16")+"，展示此有限展开的 Parseval 等式。";
  });
  energy.pick=key=>({n:Number(key)});
  const iso=model("保持周长，把跑道变成圆","两条直边缩短时，把腾出的长度分给两端半圆。","半圆半径（十分之一）",1,10,5,(g,n)=>{
    const r=n/10,L=pi*(1-r),sc=61,cx=260,cy=109,rad=sc*r,offset=sc*L/2;
    const right=range(-pi/2,pi/2,36,t=>[cx+offset+rad*Math.cos(t),cy-rad*Math.sin(t)]);
    const left=range(pi/2,3*pi/2,36,t=>[cx-offset+rad*Math.cos(t),cy-rad*Math.sin(t)]);
    g.path([...right,...left],g.colors.accent,2.5,true,g.colors.pale);
    if(L>0)g.line(cx-offset,cy-rad,cx+offset,cy-rad,g.colors.teal);
    label(g,260,214,"L=2\\pi,\\quad A=\\pi(2r-r^2)");
    return "每条直边长度为 "+m("\\pi(1-r)")+"，曲线总周长保持 "+m("2\\pi")+"。当前面积约为 "+m(num(pi*(2*r-r*r)))+"；与同周长圆的面积差正好是 "+m("\\pi(1-r)^2\\approx"+num(pi*(1-r)**2))+"。"+(n===10?"此时边界就是圆，等号成立。":"当半径增到一，两端合成圆，面积差消失。");
  });
  const wirtinger=model("提高频率会怎样改变导数能量？","比较同振幅、不同频率的零均值周期波。","频率",1,8,2,(g,n)=>{
    const p=boxPlot(g,-pi,pi,-1.12,1.12);p.curve(x=>Math.sin(n*x),g.colors.accent);
    label(g,260,221,"f=\\sin("+n+"x),\\quad\\int_{-\\pi}^{\\pi} f^2=\\pi");
    return "一个周期内函数均值为零。函数的平方积分保持 "+m("\\pi")+"，导数的平方积分为 "+m(n*n+"\\pi")+"。"+(n===1?"基频在 Wirtinger 不等式中取等。":"较高频率的导数能量更大，因此这里是不等号严格成立的例子。");
  });
  const uniformTail=model("把最慢衰减的参数随截断移动","同时移动截断点和参数，检验能否用同一个截断控制所有尾项。","截断位置",1,12,4,(g,n)=>{
    const t=1/n,p=boxPlot(g,0,30,0,1.03),density=x=>t*Math.exp(-t*x);
    g.path([p.point(n,0),...range(n,30,65,x=>p.point(x,density(x))),p.point(30,0)],g.colors.pale,1,true,g.colors.pale);
    p.curve(density,g.colors.accent);g.line(...p.point(n,0),...p.point(n,density(n)),g.colors.warn);
    label(g,260,218,"t=1/"+n+",\\quad R="+n+",\\quad f_t(x)=te^{-tx}");
    return "每个固定正参数的无穷积分都等于一。可在每个截断点选择 "+m("t=1/R")+"，使完整尾部 "+m("\\int_R^\\infty te^{-tx}dx=e^{-1}")+" 始终不小。颜色画出尾部到窗口右端的部分。这给出在全部正参数上不一致收敛的见证。";
  });
  const parameterImproper=model("无穷积分的参数导数","比较一族指数密度及其面积对参数的变化率。","参数（每格四分之一）",2,12,4,(g,n)=>{
    const t=n/4,p=boxPlot(g,0,6,0,1.06);
    p.curve(x=>Math.exp(-t*x),g.colors.accent);p.curve(x=>x*Math.exp(-t*x),g.colors.teal);
    label(g,260,219,"t="+num(t)+",\\quad I(t)=\\int_0^\\infty e^{-tx}\\,dx");
    return "紫线在正半轴的总面积为 "+m("1/t\\approx"+num(1/t))+"。绿色是参数导数的相反数，总面积为 "+m("1/t^2\\approx"+num(1/(t*t)))+"。在参数 "+m("t\\ge1/2")+" 上可用可积函数 "+m("xe^{-x/2}")+" 支配导数绝对值，从而 "+m("I'(t)=-1/t^2")+"。";
  });
  const multiplicativeGamma=model("用半整数伽马值核对倍增公式","在正整数参数上分别计算倍增公式两侧。","正整数参数",1,7,2,(g,n)=>{
    const leftGamma=factorial(n-1),half=factorial(2*n)/(4**n*factorial(n)),right=factorial(2*n-1)/2**(2*n-1);
    label(g,100,51,"n="+n);g.editor(57,26,86,37,"n","修改正整数参数");
    label(g,260,51,"\\Gamma("+n+")="+leftGamma);
    label(g,260,101,"\\Gamma("+n+"+1/2)/\\sqrt\\pi\\approx"+num(half));
    label(g,260,166,"2^{1-2n}\\Gamma(2n)\\approx"+num(right));
    return "先用半整数递推计算左边的两因子，乘积除以 "+m("\\sqrt\\pi")+" 约为 "+m(num(leftGamma*half))+"。用整数阶乘计算右边并作相同归一化，也得到 "+m(num(right))+"。";
  });
  const reflection=model("镜像参数怎样改变余元公式？","在零与一之间移动参数，同时标出互补的位置。","参数（每格十分之一）",1,9,3,(g,n)=>{
    const t=n/10,p=boxPlot(g,.1,.9,3,10.4);p.curve(x=>pi/Math.sin(pi*x),g.colors.accent);
    [t,1-t].forEach((v,i)=>g.dot(...p.point(v,pi/Math.sin(pi*v)),i?g.colors.teal:g.colors.warn,4.5));
    label(g,260,222,"s="+num(t)+",\\quad 1-s="+num(1-t));
    return "两个横坐标对应相同的乘积 "+m("\\Gamma(s)\\Gamma(1-s)=\\pi/\\sin(\\pi s)\\approx"+num(pi/Math.sin(pi*t)))+"。曲线以二分之一为对称轴，靠近定义区间的两端时乘积增长。";
  });
  const lineParseval=model("在实轴和频域分别结算平方能量","改变同一有限观察窗，对照两边的截断值和极限。","对称半径",1,14,3,(g,n)=>{
    const p=boxPlot(g,-14,14,0,1.06);
    p.curve(x=>Math.exp(-2*Math.abs(x)),g.colors.teal);
    p.curve(w=>2/(pi*(1+w*w)**2),g.colors.accent);
    for(const edge of [-n,n]) {
      g.line(...p.point(edge,0),...p.point(edge,.82),g.colors.muted,true);
      g.handle(...p.point(edge,.82),g.colors.teal);
    }
    const time=1-Math.exp(-2*n),freq=2/pi*(Math.atan(n)+n/(1+n*n));
    label(g,260,219,"[-"+n+","+n+"],\\quad f=e^{-|x|},\\quad\\widehat f=2/(1+\\omega^2)");
    return "绿线为时域平方密度，紫线为含 "+m("1/(2\\pi)")+" 的频域平方密度。两条虚线是当前积分边界，半径为 "+m(n)+" 时，两边分别约为 "+m(num(time))+" 和 "+m(num(freq))+"，都趋于一。";
  });
  lineParseval.drag=x=>Math.abs(28*(x-64)/399-14);
  const direction=model("单位圆上检查旋度方向","倾斜单位圆盘的法向，比较同一旋转场的有向环量。","倾角（每格十五度）",0,12,3,(g,n)=>{
    const t=n*pi/12,c=Math.cos(t),s=Math.sin(t);
    const P=(x,y,z)=>[248+73*x+22*y,121-43*y-48*z];
    const disk=(a,r)=>[r*c*Math.cos(a),r*Math.sin(a),-r*s*Math.cos(a)];
    const edge=a=>P(...disk(a,1));
    g.path(range(0,2*pi,96,edge),g.colors.accent,2,true,g.colors.pale);
    for (const a of [0,pi/2,pi,3*pi/2]) {
      const [x,y,z]=disk(a,.6);
      g.arrow(P(x,y,z),P(x-.52*y,y+.52*x,z),g.colors.muted,1.6,7);
      g.arrow(edge(a-.13),edge(a+.13),g.colors.accent,2.2,8);
    }
    g.arrow(P(0,0,0),P(.88*s,0,.88*c),g.colors.teal,2.5,10);
    label(g,260,221,"F=(-y,x,0),\\quad\\nabla\\times F=(0,0,2)");
    return "绿箭头是法向，紫箭头给出对应的边界定向，灰箭头显示向量场。法向与竖直方向夹角为 "+m(15*n+"^\\circ")+"，由斯托克斯公式得到环量 "+m("2\\pi\\cos\\theta\\approx"+num(2*pi*c))+"。";
  });
  const shrinking=model("有限个开区间的交会怎样缩小？","依次纳入新的开区间，看交集的端点是否被包含。","已纳入的区间数",1,14,3,(g,n)=>{
    const X=x=>260+160*x;g.line(67,122,453,122,g.colors.muted);
    const r=1/n;g.line(X(-r),122,X(r),122,g.colors.accent);
    ellipse(g,X(-r),122,4,4,g.colors.accent,"white");ellipse(g,X(r),122,4,4,g.colors.accent,"white");g.dot(X(0),122,g.colors.teal,3);
    label(g,260,63,"U_k=(-1/k,1/k)");
    label(g,260,189,"\\bigcap_{k=1}^{"+n+"}U_k=(-1/"+n+",1/"+n+")");
    return "每个有限交仍是开区间，零都是内点。将全部正整数对应的区间相交，却只留下零。在实数轴中单点集不开，说明开集的交运算需要区分有限与无限。";
  });
  const jordan=model("用方格从内外夹住圆盘","缩小方格，比较完整落在圆内和仅仅遇到圆盘的格子。","每边分割数",2,20,6,(g,n)=>{
    const sc=149/n,left=180,top=31;let inside=0,hit=0;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const x0=-1+2*i/n,x1=x0+2/n,y0=-1+2*j/n,y1=y0+2/n;
      const near=(l,r)=>l>0?l:r<0?-r:0;
      const farx=Math.max(Math.abs(x0),Math.abs(x1)),fary=Math.max(Math.abs(y0),Math.abs(y1));
      const full=farx*farx+fary*fary<=1+1e-12,partial=near(x0,x1)**2+near(y0,y1)**2<=1+1e-12;
      if(full)inside++;if(partial)hit++;
      g.rect(left+i*sc,top+j*sc,sc-.4,sc-.4,full?g.colors.teal:partial?g.colors.pale:"#f4f4f7");
    }
    ellipse(g,left+74.5,top+74.5,74.5,74.5,g.colors.accent);
    label(g,260,221,num(4*inside/(n*n))+"\\ \\le\\ \\pi\\ \\le\\ "+num(4*hit/(n*n)));
    return "绿格全部落入闭圆盘，浅紫格和边界相遇但未全部落入。每格面积 "+m("4/"+(n*n))+"，内部格数 "+m(inside)+"，相交格数 "+m(hit)+"。图下界与上界显示到五位小数，界的精确值分别等于对应格数乘格面积。";
  });
  const radial=model("二维径向幂的临界指数","改变衰减幂次，同时观察极坐标面积因子带来的影响。","幂次（每格十分之一）",10,35,20,(g,n)=>{
    const a=n/10,p=boxPlot(g,1,10,0,1.05);
    p.curve(r=>r**(1-a),g.colors.accent);p.curve(r=>1/r,g.colors.teal,1.4);
    label(g,260,220,"r\\,r^{-p}=r^{1-p},\\quad p="+num(a));
    const truncated=2*pi*(n===20?Math.log(10):(10**(2-a)-1)/(2-a));
    return "紫线是除去角积分常数后的径向密度，绿线是临界密度 "+m("1/r")+"。半径一至十之间的积分约 "+m(num(truncated))+"。"+(n>20?"幂指数小于负一，放到无穷远后总积分为 "+m("2\\pi/(p-2)\\approx"+num(2*pi/(a-2)))+"。":n===20?"两线重合，截断积分按对数增长，反常积分发散。":"紫线衰减不够快，截断积分按幂增长，反常积分发散。");
  });
  const alternatingForm=model("同一张一形式与自身做楔积","调整一形式的系数，比较两项交换输入后的贡献。","系数",-4,4,2,(g,n)=>{
    const base=260,sc=31;
    for(const [row,k] of [[69,n],[139,-n]]){
      g.line(112,row,408,row,g.colors.muted);arrow(g,[base,row],[base+sc*k,row],row===69?g.colors.accent:g.colors.teal);
      label(g,base+sc*k,row-12,k);
    }
    label(g,260,212,"\\alpha=dx+("+n+")dy,\\quad\\alpha\\wedge\\alpha=0");
    return "混合项的系数分别为 "+m(n)+" 与 "+m(-n)+"，符号来自 "+m("dy\\wedge dx=-dx\\wedge dy")+"；同项的楔积也为零。两项总和恒为零。";
  });
  const degree=model("三个平面向量给出多大有向体积？","让第三个向量在头两个向量的平面内走动。","系数（每格四分之一）",-5,5,3,(g,n)=>{
    const a=n/4,P=(x,y)=>[228+68*x+31*y,134+11*x-43*y],o=P(0,0);
    g.path([P(-.9,-.9),P(1.7,-.9),P(1.7,1.4),P(-.9,1.4)],g.colors.muted,1,true,g.colors.pale);
    arrow(g,o,P(1,0),g.colors.accent);arrow(g,o,P(0,1),g.colors.teal);arrow(g,o,P(a,1),g.colors.warn);
    label(g,260,216,"w="+num(a)+"u+v");
    return "三个输入向量总线性相关。任何交替三线性形式在这组向量上的值都为零，因此二维空间上的三形式恒为零。";
  });
  const formSum=model("把分配律两边分别求值","点第一行的两个一形式修改系数，用标准有序基逐项计算。","第三个一形式的系数",-4,4,2,(g,n,_choice,{a})=>{
    label(g,147,51,"\\alpha=dx+("+a+")dy");g.editor(49,27,196,37,"a","修改第一个一形式的系数");
    label(g,281,51,"\\beta=dx");
    label(g,403,51,"\\gamma="+n+"dy");g.editor(337,27,132,37,"n","修改第三个一形式的系数");
    label(g,260,106,"(\\alpha\\wedge\\beta)(e_1,e_2)="+(-a));
    label(g,260,151,"(\\alpha\\wedge\\gamma)(e_1,e_2)="+n);
    label(g,260,204,"(\\alpha\\wedge(\\beta+\\gamma))(e_1,e_2)="+(n-a));
    return "直接按两系数行列式计算得到 "+m(n+"-("+a+")="+(n-a))+"，与两项分别求值再相加相同。";
  });
  formSum.parameters=[{key:"a",label:"第一个一形式的系数",min:-4,max:4,step:1,start:2}];
  const exteriorProduct=model("外微分的乘积法则为何带负号？","点击代入点的坐标，逐项核对一形式与函数乘积的外微分。","横坐标",-2,2,.75,(g,x,_choice,{y})=>{
    label(g,123,50,"\\alpha=x\\,dy,\\quad b=x+y");
    label(g,303,50,"x="+num(x));g.editor(260,26,86,37,"n","修改横坐标");
    label(g,408,50,"y="+num(y));g.editor(365,26,86,37,"y","修改纵坐标");
    label(g,260,104,"b\\,d\\alpha=("+num(x+y)+")\\,dx\\wedge dy");
    label(g,260,151,"-\\alpha\\wedge db=("+num(x)+")\\,dx\\wedge dy");
    label(g,260,201,"d(\\alpha b)=("+num(2*x+y)+")\\,dx\\wedge dy");
    return "一形式次数为一，法则是 "+m("d(\\alpha b)=(d\\alpha)b-\\alpha\\wedge db")+"。第二项中 "+m("dy\\wedge dx=-dx\\wedge dy")+"，两处负号抵消。";
  });
  exteriorProduct.step=.25;
  exteriorProduct.parameters=[{key:"y",label:"纵坐标",min:-2,max:2,step:.25,start:1}];
  const hole=model("无旋场为何仍能绕孔产生环量？","改变闭路的半径，观察路径长度和切向场强的补偿。","闭路半径（每格四分之一）",1,10,4,(g,n)=>{
    const r=n/4,sc=29,cx=249,cy=111;
    ellipse(g,cx,cy,sc*r,sc*r,g.colors.accent);ellipse(g,cx,cy,3,3,g.colors.warn,"white");
    for(let i=0;i<6;i++){
      const t=pi*i/3,x=cx+sc*r*Math.cos(t),y=cy-sc*r*Math.sin(t);
      const len=8+9/r;arrow(g,[x,y],[x-len*Math.sin(t),y-len*Math.cos(t)],g.colors.teal);
    }
    label(g,260,219,"F=\\frac{(-y,x)}{x^2+y^2},\\qquad R="+num(r));
    return "去掉原点的平面中，这个场处处无旋。圆周上场强 "+m("1/R")+" 与弧长因子 "+m("R")+" 抵消，逆时针环量恒为 "+m("2\\pi")+"。绕孔闭路不能在该区域内收缩为一点，场也没有全局单值势函数。箭头只标切向。";
  });
  const byId=new Map();
  function assign(item,ids){ids.split(/\s+/).forEach(id=>byId.set(id,item));}
  assign(disk,"d11-1-2 u11-1-interior d11-1-5 u11-1-rectangle t11-1-4");
  assign(shrinking,"t11-1-5");
  assign(compact,"d11-1-7 t11-1-9 t11-1-10");
  assign(nested,"t11-1-6 t11-1-6p u11-1-diameter");
  assign(twoLimits,"d11-2-2 d11-2-3 t11-2-1");
  assign(saddle,"d12-6-1 t12-6-1 u12-6-stationary t12-6-2 t12-6-3 u12-6-hessian c12-6-1");
  assign(lagrange,"u12-7-constrained u12-7-lagrange t12-7-1 t12-7-2");
  assign(jordan,"d13-extra-1 d13-extra-2 t13-1-1");
  assign(gaussianDisk,"d13-4-1 t13-extra-29 t13-4-1 t13-4-2 t13-4-3 t13-4-4");
  assign(radial,"t13-extra-32");
  assign(singular,"d13-4-2");
  assign(slices,"d13-extra-18 t13-2-1 t13-2-2 t13-extra-21 t15-1-2");
  assign(wedge,"d13-extra-36 d13-extra-37 d13-extra-38 t13-extra-40");
  assign(degree,"t13-extra-39");
  assign(alternatingForm,"t13-extra-41");
  assign(formSum,"t13-extra-42");
  assign(surface,"d14-extra-3 t14-1-2 d14-1-2 t14-extra-6 d14-2-2 d14-2-3");
  assign(divergence,"t14-3-4 d14-5-1 t14-5-1");
  assign(pathIndependent,"d14-2-1 d14-3-1 t14-3-2 t14-3-3 d14-5-3 d14-5-4 t14-5-3 t14-5-4");
  assign(stokes,"t14-3-1 t14-3-5 d14-extra-16 t14-extra-19");
  assign(exact,"t14-extra-18");
  assign(exteriorProduct,"t14-extra-17");
  assign(hole,"d14-extra-32");
  assign(hole,"u14-planar-connected u14-multiply-connected");
  assign(surface,"u12-surface-parameter u14-gauss");
  assign(stokes,"u14-right-hand u14-oriented");
  assign(divergence,"u14-solid-orientation u14-neumann");
  assign(singular,"u13-singular-point");
  assign(formSum,"u13-zero-form");
  assign(slices,"u14-standard-domain");
  assign(jordan,"u13-refinement");
  assign(direction,"d14-5-2 t14-5-2");
  assign(variable,"d15-extra-1 t15-1-1 t15-1-3");
  assign(variableBound,"t15-1-4");
  assign(parameterImproper,"t15-2-5 t15-2-7");
  assign(uniformTail,"d15-extra-6 d15-2-1 t15-2-1 t15-extra-10");
  assign(gamma,"d15-extra-20");
  assign(beta,"d15-extra-19 t15-3-1");
  assign(multiplicativeGamma,"t15-3-2");
  assign(reflection,"t15-3-3");
  assign(stirling,"t15-3-4");
  assign(projection,"u16-1-orthogonal u16-1-euler d16-3-1 l16-3-1 t16-3-4");
  assign(energy,"c16-3-2 t16-3-5 d16-3-2 c16-3-3");
  assign(iso,"t16-3-7");
  assign(wirtinger,"l16-3-2");
  assign(lineParseval,"t16-4-3");
  assign(dft,"u16-5-dft u16-4-harmonic");
  assign(fft,"u16-5-fft");
  assign(circular,"u16-5-circular");
  AtlasModels.byBook.analysis2=(entry,chapter)=>byId.get(entry.id)||previous(entry,chapter);
})();

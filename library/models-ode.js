(() => {
  "use strict";
  const {math:m,number:num,decimal,span,plot,arrow,circle,diagram,resolver}=AtlasPlots;
  const models={};
  function add(key,title,prompt,label,range,draw) {
    models[key]=diagram(title,prompt,label,range,draw);
  }
  const curveTicks=(p,values)=>values.forEach(t=>p.tickX(t));
  function family(key,title,prompt,label,range,axes,curves,note,ticks){
    add(key,title,prompt,label,range,(g,n)=>{
      const p=plot(g,...axes),[f,reference]=curves(n);
      if(reference)p.curve(reference,g.colors.teal);
      p.curve(f);curveTicks(p,ticks);
      const x=axes[0][1];p.dot(x,f(x),g.colors.warn);
      return note(n,f(x));
    });
  }
  family("initial","从一列初值中选一条解","把原点处的高度改大一格。曲线在哪个点分开？","初始高度（每格四分之一）",{min:-4,max:4,start:2},[[-1,1.5],[-4.6,4.6]],
    n=>[t=>n*Math.exp(t)/4,t=>Math.exp(t)/4],(n,y)=>"本图解 "+m("y'=y")+"。紫线从 "+m("y(0)="+num(n/4))+" 出发，绿线固定从四分之一出发。在 "+m("t=1.5")+" 时紫线达到 "+m(num(y))+"。",[-1,0,1.5]);
  add("slope","曲线在每一点都跟着方向场走","把标记沿解曲线移动，比较切线和同一点的方向。","横坐标（每格十分之一）",{min:-10,max:10,start:3},(g,n)=>{
    const p=plot(g,[-1.25,1.25],[-2.8,3.1]);
    for(const t of span(-1.08,1.08,8))for(const y of span(-2.35,2.35,6)){
      const h=.077/(1+.33*Math.abs(y));
      g.arrow(p.point(t-h,y-h*y),p.point(t+h,y+h*y),g.colors.muted,1.45,6);
    }
    p.curve(t=>Math.exp(t),g.colors.accent,-1.25,1.12);
    const t=n/10,y=Math.exp(t);
    g.arrow(p.point(t-.13,y-.13*y),p.point(t+.13,y+.13*y),g.colors.teal,2.5,10);p.dot(t,y,g.colors.warn);curveTicks(p,[-1,0,1]);
    return "灰色箭头沿时间增大的方向，向量为 "+m("(1,y)")+"。紫色解 "+m("y=e^t")+" 在 "+m("t="+num(t))+" 处的切线斜率约为 "+m(num(y))+"，绿色箭头标出同一点的切线方向。";
  });
  add("equilibrium","解靠近平衡线时会在哪里停下？","沿逻辑斯蒂方程的两条正解前进，观察上下两侧。","时间（每格四分之一）",{max:32,start:4},(g,n)=>{
    const t=n/4,p=plot(g,[0,8],[0,1.55]),lo=s=>1/(1+3*Math.exp(-s)),hi=s=>1/(1-Math.exp(-s)/3);
    g.line(...p.point(0,1),...p.point(8,1),g.colors.muted,true);
    p.curve(lo,g.colors.accent,0,t);p.curve(hi,g.colors.teal,0,t);p.dot(t,lo(t),g.colors.warn);p.dot(t,hi(t),g.colors.warn);
    g.text(478,p.Y(1)-8,m("y=1"),"end");curveTicks(p,[0,4,8]);
    return "方程 "+m("y'=y(1-y)")+" 的上方轨迹下降、下方轨迹上升。当前两条解约为 "+m(num(hi(t)))+" 与 "+m(num(lo(t)))+"，都逐渐逼近平衡值一。";
  });
  family("separable","分离以后得到同一簇指数曲线","改变积分常数的符号，零解位于哪里？","积分常数（每格四分之一）",{min:-4,max:4,start:1},[[-1.4,1.4],[-1.15,1.15]],
    n=>[x=>n*Math.exp(-x*x)/4,x=>0],(n)=>"解 "+m("y'=-2xy")+" 得 "+m("y=C e^{-x^2}")+"，当前 "+m("C="+num(n/4))+"。零解单独代回后也能包含在这组公式中。",[-1,0,1]);
  add("level","在同一势函数的等值线上移动","改变等值线水平，观察横坐标端点与上下两支。","等值线半径（每格十分之一）",{min:2,max:18,start:10},(g,n)=>{
    const p=plot(g,[-2,2],[-2,2],[146,21,374,211]),r=n/10;
    p.curve(x=>Math.sqrt(Math.max(0,r*r-x*x)),g.colors.accent,-r,r);
    p.curve(x=>-Math.sqrt(Math.max(0,r*r-x*x)),g.colors.teal,-r,r);
    g.text(388,224,m("x^2+y^2="+num(r*r)),"start");
    for(const x of [-r,r]){p.dot(x,0,g.colors.warn,5);p.dot(x,0,"#f1effa",3);}
    return "势函数 "+m("U=x^2+y^2")+" 取常值 "+m(num(r*r))+"。每个开半圆各自解 "+m("y'=-x/y")+"。横轴的空心点在势函数等值线上，但不在这个显式方程的定义域。";
  });
  add("homogeneous","沿同一条射线检查斜率","把选取的射线转动。它和坐标轴重合时，式子有定义吗？","方向（每格三度）",{min:4,max:26,start:10},(g,n)=>{
    const p=plot(g,[-.1,1.55],[-.1,1.55],[153,20,365,208]),a=n*Math.PI/60,x=Math.cos(a),y=Math.sin(a),u=y/x;
    g.line(...p.point(0,0),...p.point(1.4*x,1.4*y),g.colors.teal);
    for(const r of [.4,.7,1,1.3]){
      const z=u+1/u,h=.1/Math.sqrt(1+z*z);
      g.line(...p.point(r*x-h,r*y-z*h),...p.point(r*x+h,r*y+z*h),g.colors.accent);
      p.dot(r*x,r*y,g.colors.warn,3);
    }
    return "射线上的 "+m("u=y/x")+" 处处为 "+m(num(u))+"，所以方程右端 "+m("u+1/u")+" 在这些点都约为 "+m(num(u+1/u))+"。灰色坐标轴是此例排除的点。";
  });
  family("linear","非齐次解沿同一条齐次方向移动","改变齐次项系数，观察轨迹离固定特解有多远。","齐次项系数（每格四分之一）",{min:-8,max:8,start:4},[[0,4],[0,5.4]],
    n=>[t=>3+n*Math.exp(-2*t)/4,t=>3],(n,y)=>"方程 "+m("y'+2y=6")+" 的特解为三。紫线的齐次项是 "+m(num(n/4)+"e^{-2t}")+"，时间四处的总值约为 "+m(num(y,5))+"。",[0,2,4]);
  add("bernoulli","把非线性解支换到倒数坐标","观察正解经过倒数变换后，哪一个变量满足线性式。","时间（每格二十分之一）",{min:0,max:40,start:5},(g,n)=>{
    const t=n/20,p=plot(g,[0,2],[0,8.9]),z=x=>1+Math.exp(x),y=x=>1/z(x);
    p.curve(z,g.colors.teal);p.curve(y,g.colors.accent);p.dot(t,z(t),g.colors.warn);p.dot(t,y(t),g.colors.warn);curveTicks(p,[0,1,2]);
    return "对 "+m("y'+y=y^2")+" 取正支。"+m("z=1/y")+" 满足 "+m("z'-z=-1")+"。当前绿线读到 "+m(num(z(t)))+"，紫线读到 "+m(num(y(t)))+"，互为倒数。";
  });
  add("factor","积分因子改变局部大小，保留切向零方向","移动到另一个纵坐标，观察同一微分式的两份法向量。","纵坐标（每格十分之一）",{min:5,max:15,start:6},(g,n)=>{
    const y=n/10,p=plot(g,[-.1,2],[-.2,2.45],[135,28,389,193]),x=1,scale=1/(y*y);
    const base=p.point(x,y);
    arrow(g,base,p.point(x+.38*y,y+.38*(y-x)),g.colors.accent);
    arrow(g,base,p.point(x+.38*y*scale,y+.38*(y-x)*scale),g.colors.teal);
    const tangent=[-(y-x),y];
    g.line(...p.point(x-.25*tangent[0],y-.25*tangent[1]),...p.point(x+.25*tangent[0],y+.25*tangent[1]),g.colors.muted,true);
    p.dot(x,y,g.colors.warn);
    return "对微分式 "+m("y\\,dx+(y-x)\\,dy")+"，积分因子 "+m("1/y^2")+" 目前约为 "+m(num(scale))+"。紫、绿箭头共线，灰色零方向保持。新微分式是 "+m("d(x/y+\\log y)")+"。";
  });
  add("envelope","一族直线怎样贴住一条抛物线？","改变参数，观察切点沿包络怎样移动。","直线参数（每格十分之一）",{min:-12,max:12,start:7},(g,n)=>{
    const c=n/10,p=plot(g,[-2,2],[-2.1,2.03]);p.curve(x=>-x*x/2,g.colors.teal);
    for(const a of [-1,-.5,0,.5,1])p.curve(x=>a*x+a*a/2,g.colors.muted,-2,2,1.2);
    p.curve(x=>c*x+c*c/2);p.dot(-c,-c*c/2,g.colors.warn,5);curveTicks(p,[-2,0,2]);
    return "当前直线来自 "+m("y=Cx+C^2/2")+"，取 "+m("C="+num(c))+"。它在 "+m("x="+num(-c))+" 与绿色抛物线相切，此点也满足对参数求导为零。";
  });
  add("matrix","用两个独立方向表示运动","增加时间，一条基向量增长，另一条基向量缩短。","时间（每格十分之一）",{max:16,start:4},(g,n)=>{
    const t=n/10,p=plot(g,[-.3,5.4],[-.2,1.4],[53,25,474,188]),x=Math.exp(t),y=Math.exp(-t);
    arrow(g,p.point(0,0),p.point(x,0),g.colors.accent);arrow(g,p.point(0,0),p.point(0,y),g.colors.teal);
    g.path([p.point(0,0),p.point(x,0),p.point(x,y),p.point(0,y)],g.colors.muted,1.3,true);
    p.dot(x,y,g.colors.warn);g.text(260,219,m("\\Phi(t)=\\operatorname{diag}(e^t,e^{-t})"));
    return "紫、绿箭头是基解矩阵的两列，长度为 "+m(num(x))+" 和 "+m(num(y))+"。乘积恒为一，所以两列始终没有变得相关。";
  });
  family("forcing","分出自由运动和输入造成的部分","调高初值，哪些项在长期仍看得见？","初值（每格四分之一）",{min:0,max:8,start:7},[[0,5],[0,2.4]],
    n=>[t=>1+(n/4-1)*Math.exp(-t),t=>1-Math.exp(-t)],(n)=>"对 "+m("x'=-x+1")+"，绿线是零初值受迫解，紫线再加上 "+m(num(n/4)+"e^{-t}")+"，这部分随时间衰减。",[0,2,5]);
  family("higher","两种初始斜率对应两条高阶解","初始值保持不变，只调整初始斜率。","初始斜率（每格四分之一）",{min:-6,max:6,start:3},[[0,6.3],[-2.1,2.1]],
    n=>[t=>Math.cos(t)+n*Math.sin(t)/4,t=>Math.cos(t)],n=>"在 "+m("y''+y=0")+" 中，紫线和绿线同样经过 "+m("(0,1)")+"。紫线初始斜率为 "+m(num(n/4))+"，绿线为零。仅有函数值无法选定一条。",[0,Math.PI/2,Math.PI,6.3]);
  family("roots","重根提供额外的多项式因子","观察根相同但多项式系数不同的两条轨迹。","一次项系数（每格四分之一）",{min:-5,max:8,start:4},[[0,7],[-.4,1.55]],
    n=>[t=>(1+n*t/4)*Math.exp(-t),t=>Math.exp(-t)],n=>"特征方程 "+m("(\\lambda+1)^2=0")+"。紫线为 "+m("(1+"+num(n/4)+"t)e^{-t}")+"，绿线只取第一条基本解。",[0,3,7]);
  add("spiral","共轭根决定转动和半径变化","跟着同一个复模态前进，观察转动中的幅度。","时间（每格四分之一）",{max:36,start:5},(g,n)=>{
    const t=n/4,c=[260,117],pt=s=>[c[0]+93*Math.exp(-s/4)*Math.cos(2*s),c[1]-93*Math.exp(-s/4)*Math.sin(2*s)];
    g.line(139,117,381,117);g.line(260,13,260,224);circle(g,c,93,g.colors.muted);
    g.path(span(0,t,120).map(pt));g.dot(...pt(t),g.colors.warn,5);circle(g,c,93*Math.exp(-t/4),g.colors.teal);
    return "模态 "+m("e^{(-1/4+2i)t}")+" 在当前时刻的模约为 "+m(num(Math.exp(-t/4)))+"。虚部使轨迹转动，负实部让绿色半径衰减。";
  });
  add("damped-oscillator","调节阻尼，观察特征根和振动曲线","改变阻尼系数，比较根怎样合并、分开，以及曲线是否仍过零。","阻尼系数（十分位）",{min:0,max:21,start:5},(g,n)=>{
    const d=n/10,p=plot(g,[0,14],[-1.16,1.15],[44,30,259,195]);
    const q=plot(g,[-4.15,.2],[-1.13,1.13],[308,28,484,196]);
    const rate=Math.sqrt(Math.abs(d*d-1));
    const solution=t=>{
      const envelope=Math.exp(-d*t);
      if(n===10)return envelope*(1+t);
      if(n<10)return envelope*(Math.cos(rate*t)+d*Math.sin(rate*t)/rate);
      return envelope*(Math.cosh(rate*t)+d*Math.sinh(rate*t)/rate);
    };
    p.curve(solution,g.colors.accent);p.dot(0,1,g.colors.teal,4);
    const roots=n<10?[[-d,rate],[-d,-rate]]:n===10?[[-d,0]]:[[-d-rate,0],[-d+rate,0]];
    for(const z of roots)q.dot(...z,g.colors.warn,n===10?6:4.5);
    g.text(153,227,m("x(t),\\quad x(0)=1,\\ x'(0)=0"));
    g.text(398,227,m("\\lambda^2+2\\delta\\lambda+1=0"));
    const state=n<10?"阻尼严格小于固有角频率，特征根成共轭对，曲线可反复过零。":n===10?"阻尼恰好等于固有角频率，红点代表一个二重根，轨迹为临界衰减。":"阻尼大于固有角频率，两根在实轴上分开，曲线没有持续振荡。";
    return "此处 "+m("\\omega=1")+"，当前 "+m("\\delta="+num(d))+"。"+state;
  });
  add("resonance","同频输入下的振幅逐渐抬高","让长期时间窗增长，比较正弦波和包络。","观察到的时间",{min:1,max:24,start:8},(g,n)=>{
    const p=plot(g,[0,24],[-12.5,12.5]);p.curve(t=>t/2,g.colors.teal,0,n,1.4);p.curve(t=>-t/2,g.colors.teal,0,n,1.4);
    p.curve(t=>-t*Math.cos(t)/2,g.colors.accent,0,n);p.dot(n,-n*Math.cos(n)/2,g.colors.warn);curveTicks(p,[0,12,24]);
    return "紫线为 "+m("y_p=-t\\cos t/2")+"，解 "+m("y''+y=\\sin t")+"。绿线给出 "+m("\\pm t/2")+" 的包络，当前上包络为 "+m(n+"/2")+"。";
  });
  add("jordan","同一零根，两种截然不同的时间轨迹","追踪两个系统从同一初值出发的第一分量。","时间（每格四分之一）",{max:20,start:4},(g,n)=>{
    const t=n/4,p=plot(g,[0,5],[0,5.4]);p.curve(x=>x,g.colors.accent,0,t);p.curve(()=>0,g.colors.teal,0,t);p.dot(t,t,g.colors.warn);curveTicks(p,[0,2,5]);
    return "两系统均只有特征值零。紫线对应 "+m("A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}")+"，从 "+m("(0,1)^T")+" 出发得第一分量 "+m("t="+num(t))+"。绿线的零矩阵保留初值。";
  });
  add("decay","把时间继续推远，轨迹距平衡点多近？","观察普通指数模态和附有一次项的模态。","时间（每格半个单位）",{max:30,start:4},(g,n)=>{
    const t=n/2,p=plot(g,[0,15],[0,1.15]),f=x=>Math.exp(-x),b=x=>x*Math.exp(-x);
    p.curve(f,g.colors.teal);p.curve(b);p.dot(t,f(t),g.colors.warn);p.dot(t,b(t),g.colors.warn);curveTicks(p,[0,5,10,15]);
    return "绿色 "+m("e^{-t}")+" 与紫色 "+m("te^{-t}")+" 都趋于零。现在两项分别约为 "+m(decimal(f(t)))+" 与 "+m(decimal(b(t)))+"，可以固定早期图比较衰减。";
  });
  add("lipschitz","两处状态的斜率差如何限制？","把第二个状态向右移。动点和固定点之间的割线有多陡？","第二状态（每格十分之一）",{min:-4,max:10,start:7},(g,n)=>{
    const a=-.5,b=n/10,p=plot(g,[-1,1],[0,1.1]);
    p.curve(x=>x*x);g.line(...p.point(a,a*a),...p.point(b,b*b),g.colors.teal);p.dot(a,a*a,g.colors.teal);p.dot(b,b*b,g.colors.warn);curveTicks(p,[-1,0,1]);
    return "图中 "+m("f(t,x)=t+x^2")+" 固定 "+m("t=0")+"。差商绝对值为 "+m("|a+b|="+num(Math.abs(a+b)))+"，在状态区间中总不超过二。";
  });
  function factorial(n){let f=1;for(let j=2;j<=n;j++)f*=j;return f;}
  function picardPolynomial(coeff) {
    const next=Array(2*coeff.length).fill(0); next[0]=1;
    for(let i=0;i<coeff.length;i++)for(let j=0;j<coeff.length;j++)next[i+j+1]+=coeff[i]*coeff[j]/(i+j+1);
    return next;
  }
  function iterate(key,quadratic){
    const bound=quadratic?.63:1.5;
    add(key,quadratic?"三次只是起点，继续比较二次增长的近似解":"逐次积分逼近指数解",
      "每次用上一条曲线进入积分。红点在固定时刻显示误差。","迭代次数 "+m("n"),{max:quadratic?7:12,start:1},(g,n)=>{
        let a=[1];
        if(quadratic)for(let i=0;i<n;i++)a=picardPolynomial(a);
        else a=Array.from({length:n+1},(_,k)=>1/factorial(k));
        const approx=x=>a.reduceRight((sum,c)=>sum*x+c,0),target=quadratic?x=>1/(1-x):Math.exp;
        const p=plot(g,[0,bound],[0,target(bound)*1.11]);p.curve(target,g.colors.teal);p.curve(approx);
        const m0=approx(bound),exact=target(bound);
        g.line(...p.point(bound,m0),...p.point(bound,exact),g.colors.warn);p.dot(bound,m0,g.colors.warn,4);p.dot(bound,exact,g.colors.teal,4);curveTicks(p,[0,bound/2,bound]);
        return "绿色为真解 "+m(quadratic?"1/(1-t)":"e^t")+"，紫色是第 "+m(n)+" 次迭代。在 "+m("t="+bound)+"，当前误差约 "+m(decimal(exact-m0))+
          (quadratic?"。真解和有限次多项式只在所示的安全区间比较。":"。由指数级数余项，误差不超过 "+m(decimal(Math.exp(bound)*bound**(n+1)/factorial(n+1)))+"。");
      });
  }
  iterate("picard",false);iterate("picard-square",true);
  add("existence","从矩形宽度与最大斜率读出保证区间","改变斜率上界，观察绿色可保证走到的时间窗。","最大斜率（每格二分之一）",{min:2,max:10,start:4},(g,n)=>{
    const M=n/2,h=Math.min(1,1/M),p=plot(g,[-1.08,1.08],[-1.12,1.12]);
    g.rect(p.X(-h),p.Y(1),p.X(h)-p.X(-h),p.Y(-1)-p.Y(1),g.colors.pale);
    for(const s of [-1,1]){g.line(...p.point(-1,s),...p.point(1,s));g.line(...p.point(s,-1),...p.point(s,1));g.line(...p.point(-h,-s*h*M),...p.point(h,s*h*M),g.colors.teal,true);}
    p.dot(0,0,g.colors.warn);curveTicks(p,[-1,0,1]);
    return "半宽、半高都为一。最大速率上界 "+m("M="+num(M))+" 时，若另满足利普希茨条件，能保证 "+m("|t|\\le "+num(h))+" 内存在唯一解。阴影显示这一保证时段。";
  });
  family("gronwall","一条指数上界包住扰动曲线","把反馈系数调大，比较实际增长和指数界。","反馈系数（每格十分之一）",{max:10,start:4},[[0,2],[0,8.3]],
    n=>[t=>1+n*t/10,t=>Math.exp(n*t/10)],(n,y)=>"以 "+m("u(t)=1+bt")+" 为例，它满足积分不等式 "+m("u(t)\\le1+b\\int_0^t u")+"。绿色界 "+m("e^{bt}")+" 在时间二处约为 "+m(num(Math.exp(n/5)))+"，实际读数 "+m(num(y))+"。",[0,1,2]);
  family("sensitivity","让初值差缩小，读出放大因子","对同一时刻逐渐缩小两条解的初值差，并看差商。","初值差的分母",{min:2,max:32,start:5},[[0,2],[0,11.2]],
    n=>[t=>(1+1/n)*Math.exp(t),t=>Math.exp(t)],(n)=>"例中 "+m("x'=x")+"。紫线初值比绿线大 "+m("1/"+n)+"，在 "+m("t=2")+" 时差为 "+m("e^2/"+n)+"，除以初值差恒等于 "+m("e^2")+"。",[0,1,2]);
  add("perturbation","扰动的累计面积如何让解停止上升？","向右推进截断时刻。比较增长中的解和有限上界。","时间（每格四分之一）",{max:32,start:5},(g,n)=>{
    const t=n/4,p=plot(g,[0,8],[0,3]),f=s=>Math.exp(1-Math.exp(-s));
    p.curve(s=>Math.E,g.colors.teal);p.curve(f,g.colors.accent,0,t);p.dot(t,f(t),g.colors.warn);curveTicks(p,[0,4,8]);
    return "解 "+m("x'=e^{-t}x,\\quad x(0)=1")+" 有 "+m("x(t)=\\exp(1-e^{-t})")+"。当前余下的扰动总量为 "+m(decimal(Math.exp(-t)))+"，上界为 "+m("e")+"。";
  });
  function phase(key,title,prompt,position,velocity,description) {
    add(key,title,prompt,"时间（每格四分之一）",{max:24,start:5},(g,n)=>{
      const t=n/4,c=[225,112],scale=74;
      g.line(126,112,324,112);g.line(225,13,225,211);
      for(const radius of [.4,.8,1.2])circle(g,c,radius*scale,g.colors.muted);
      const P=(x,y)=>[c[0]+scale*x,c[1]-scale*y];
      function direction(x,y,size,color,width,head) {
        const [a,b]=velocity(x,y),length=Math.hypot(a,b);
        if(length) g.arrow(P(x,y),P(x+size*a/length,y+size*b/length),color,width,head);
      }
      for(const x of [-.85,-.425,0,.425,.85])for(const y of [-.85,-.425,0,.425,.85]){
        direction(x,y,.22,g.colors.muted,1.45,6);
      }
      g.path(span(0,t,120).map(s=>P(...position(s))));
      const [x,y]=position(t);
      direction(x,y,.37,g.colors.warn,2.3,9);g.dot(...P(x,y),g.colors.warn,5);g.dot(...c,g.colors.teal,4);
      g.text(407,110,m("r\\approx"+num(Math.hypot(x,y))));
      return description(t,x,y)+" 灰箭头表示各处的方向，红箭头表示轨迹当前的方向。";
    });
  }
  const sink=(x,y)=>[-x,-2*y];
  phase("stability","稳定轨道一直在原来的圆上","推进时间，半径会逐步变小吗？",t=>[.9*Math.cos(t),.9*Math.sin(t)],(x,y)=>[-y,x],()=> "相轨迹保持 "+m("r=0.9")+"。若初值在任意半径的圆内，之后始终在里面。这给出稳定，但这条轨迹不趋于原点。");
  phase("portrait","在相平面中追踪平衡点附近的一条轨迹","沿着两个衰减方向前进，读出红点到原点的距离。",t=>[.9*Math.exp(-t),.65*Math.exp(-2*t)],sink,(t,x,y)=>"这是 "+m("x'=-x,\\quad y'=-2y")+" 的相图轨迹。当前坐标约为 "+m("("+decimal(x)+","+decimal(y)+")")+"。速度同时为零的平衡点是绿色原点。");
  models.linearize=models.portrait;
  phase("lyapunov","轨迹跨过一个个更低的等能量圆","观察运动轨迹与能量水平圆。",t=>[Math.exp(-t),.5*Math.exp(-2*t)],sink,(t,x,y)=>"取 "+m("V=(x^2+y^2)/2")+"。当前能量约 "+m(decimal((x*x+y*y)/2))+"，沿轨道导数约 "+m(decimal(-x*x-2*y*y))+"。负导数让红点穿向更低的水平圆。");
  resolver("ode",models);
})();

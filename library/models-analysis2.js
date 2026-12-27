(() => {
  "use strict";
  const m=s=>"\\("+s+"\\)";
  const f=x=>Number(x.toFixed(5)).toString();
  const samples=(left,right,count,fn)=>Array.from({length:count+1},(_,i)=>fn(left+(right-left)*i/count));
  const model=(title,prompt,parameter,max,draw,min=1,start=min)=>({title,prompt,parameter,min,max,start,draw});
  function axes(g,xmin,xmax,ymin,ymax) {
    const X=x=>55+(x-xmin)*425/(xmax-xmin),Y=y=>201-(y-ymin)*174/(ymax-ymin);
    const axisY=Math.max(ymin,Math.min(ymax,0)),axisX=Math.max(xmin,Math.min(xmax,0));
    g.line(X(xmin),Y(axisY),X(xmax),Y(axisY));g.line(X(axisX),Y(ymin),X(axisX),Y(ymax));
    g.text(X(xmin),224,m(f(xmin)),"start");g.text(X(xmax),224,m(f(xmax)),"end");
    return {X,Y,point:(x,y)=>[X(x),Y(y)],curve:(fn,col,width)=>g.path(samples(xmin,xmax,156,x=>[X(x),Y(fn(x))]),col,width)};
  }
  function rotationField(g,point,xs,ys) {
    for (const x of xs) for (const y of ys) {
      if (x||y) g.arrow(point(x,y),point(x-.18*y,y+.18*x),g.colors.muted,1.5,6);
    }
  }
  const models={};
  function sums(key,title,prompt,term,target,max,ymin,ymax,explain,start=1) {
    models[key]=model(title,prompt,"保留的项数 "+m("n"),max,(g,n)=>{
      const {X,Y,point}=axes(g,0,max,ymin,ymax);
      if(target!==null) {
        g.line(X(0),Y(target),X(max),Y(target),g.colors.teal,true);
        g.text(X(max)-2,Y(target)-7,m(key==="alternating"?"S=\\log 2":"S="+f(target)),"end",g.colors.teal);
      }
      let sum=0;const pts=[[X(0),Y(0)]];
      for(let k=1;k<=n;k++){sum+=term(k);pts.push(point(k,sum));}
      g.path(pts);for(const [x,y] of pts.slice(1))g.dot(x,y,g.colors.accent,2.6);
      g.dot(X(n),Y(sum),g.colors.warn,4.5);
      return explain(n,sum);
    },1,start);
  }
  sums("geometric","逐项累加半个剩余量","再加一项后，还差多少才能到一？",k=>2**(-k),1,15,0,1.18,
    (n,s)=>m("S_{"+n+"}=1-2^{-"+n+"}\\approx"+f(s))+"。红点到绿色水平线的竖直距离为 "+m("2^{-"+n+"}")+"。");
  sums("harmonic","通项变小，部分和仍可增长","每把末项的项号加倍，新加的那一段还能否忽略？",k=>1/k,null,64,0,5.4,
    (n,s)=>m("S_{"+n+"}\\approx"+f(s))+"。从第 "+m(n+1)+" 项加到第 "+m(2*n)+" 项，每项至少为 "+m("\\frac1{"+2*n+"}")+"，这段和至少为二分之一。");
  sums("alternating","交错部分和从两侧逼近","红点落在极限的哪一侧？下一次跨越的幅度会怎样变化？",k=>(-1)**(k-1)/k,Math.log(2),32,0,1.15,
    (n,s)=>m("S_{"+n+"}\\approx"+f(s))+"，目标是 "+m("\\log 2")+"。当前误差约为 "+m(f(Math.abs(s-Math.log(2))))+"，小于下一项的绝对值 "+m("\\frac1{"+(n+1)+"}")+"。");
  models.cluster=model("两条子列与尾部上下界","只保留起点之后的项，最高、最低的两支分别靠近哪里？","尾部起点 "+m("N"),24,(g,n)=>{
    const {X,Y}=axes(g,1,36,-1.6,1.65);
    for(const z of [-1,1])g.line(X(1),Y(z),X(36),Y(z),g.colors.teal,true);
    for(let k=1;k<=36;k++)g.dot(X(k),Y((-1)**k+1/k),k<n?g.colors.muted:g.colors.accent,k<n?2:3.5);
    const even=n%2?n+1:n;
    return "图示 "+m("x_k=(-1)^k+1/k")+"。从 "+m("N="+n)+" 起，尾部上确界为 "+m("1+1/"+even)+"，下确界为 "+m("-1")+"。继续删去开头的项，偶数支与奇数支仍趋向不同的数。";
  });
  models.product=model("有限部分积怎样留下非零极限","每个因子都小于一，乘积是否一定趋于零？","部分积末项 "+m("n"),30,(g,n)=>{
    const {X,Y,point}=axes(g,2,30,.45,.8);
    const pts=Array.from({length:n-1},(_,i)=>point(i+2,(i+3)/(2*(i+2))));
    g.line(X(2),Y(.5),X(30),Y(.5),g.colors.teal,true);g.path(pts); g.dot(...pts.at(-1),g.colors.warn);
    return m("P_n=\\prod_{k=2}^n(1-k^{-2})=\\frac{n+1}{2n}")+"。此时 "+m("P_{"+n+"}\\approx"+f((n+1)/(2*n)))+"，到极限的距离是 "+m("1/"+(2*n))+"。";
  },2);
  models.uniform=model("把观察点一起移向右端","固定一个点和每一步重新挑最坏的点，看到的误差一样吗？","函数的次数 "+m("n"),32,(g,n)=>{
    const {X,Y,curve}=axes(g,0,1,0,1.1);curve(x=>x**n);
    g.line(X(0),Y(.25),X(1),Y(.25),g.colors.muted,true);
    g.text(X(0)+7,Y(.25)-7,m("\\varepsilon=1/4"),"start");
    g.dot(X(1),Y(1),g.colors.accent,5.2);g.dot(X(1),Y(1),"#f1effa",3.4);
    const x=2**(-1/n);g.dot(X(.5),Y(.5**n),g.colors.teal);g.dot(X(x),Y(.5),g.colors.warn);
    g.line(X(x),Y(0),X(x),Y(.5),g.colors.warn,true);
    return "空心圆表示 "+m("x=1")+" 不在区间内。绿点固定在 "+m("x=1/2")+"，高度为 "+m("2^{-"+n+"}")+"。红点移到 "+m("x_n=2^{-1/"+n+"}")+"，高度始终为二分之一，大于给定误差 "+m("1/4")+"。";
  });
  models.power=model("用有限多项式画出几何和函数","同一个截断阶数下，靠近边界处的误差会怎样？","最高次数 "+m("n"),20,(g,n)=>{
    const {X,Y,curve}=axes(g,-.8,.8,0,5.5);
    curve(x=>1/(1-x),g.colors.teal,2);curve(x=>(1-x**(n+1))/(1-x));
    const s=(1-.8**(n+1))/.2; g.dot(X(.8),Y(s),g.colors.warn);
    return "紫线是 "+m("P_n=1+x+\\cdots+x^n")+"，绿线是 "+m("1/(1-x)")+"。在 "+m("x=0.8")+" 处，差约为 "+m(f(5-s))+"；整个所画区间的误差不超过 "+m("5(0.8)^{"+(n+1)+"}")+"。";
  },0);
  models.taylor=model("指数函数的泰勒多项式","展开中心处的高度已经吻合，再增加次数会改变哪些位置？","多项式次数 "+m("n"),12,(g,n)=>{
    const {curve}=axes(g,-1.5,2,-1.6,8);
    function polynomial(x){let y=1,t=1;for(let k=1;k<=n;k++){t*=x/k;y+=t;}return y;}
    curve(Math.exp,g.colors.teal,2);curve(polynomial);
    return "绿色是 "+m("e^x")+"，紫色是零点处的 "+m(n)+" 次泰勒多项式。在 "+m("x=2")+" 处误差约为 "+m(f(Math.abs(Math.exp(2)-polynomial(2))))+"。";
  },0);
  models.bernstein=model("用光滑多项式逼近一个尖点","目标在中心不可导，逼近多项式还可能越来越靠近它吗？","伯恩斯坦次数 "+m("n"),32,(g,n)=>{
    const {curve}=axes(g,0,1,0,.55);const target=x=>Math.abs(x-.5);
    const choose=[1];for(let k=1;k<=n;k++)choose[k]=choose[k-1]*(n-k+1)/k;
    const b=x=>choose.reduce((s,c,k)=>s+c*x**k*(1-x)**(n-k)*target(k/n),0);
    curve(target,g.colors.teal,2);curve(b);
    return "绿线是 "+m("|x-1/2|")+"，紫线是它的伯恩斯坦多项式。尖点处误差约为 "+m(f(b(.5)))+"。由二项分布方差及柯西不等式，全区间误差不超过 "+m("1/(2\\sqrt{"+n+"})")+"。";
  });
  models.improper=model("把无穷区间的截断点向右移","右边尚未计入的面积，是否真能任意小？","截断位置 "+m("R"),22,(g,n)=>{
    const {X,Y,point,curve}=axes(g,1,22,0,1.06);
    g.path([point(1,0),...samples(1,n,70,x=>point(x,1/x**2)),point(n,0)],g.colors.pale,1,true,g.colors.pale);
    curve(x=>1/x**2);g.line(X(n),Y(0),X(n),Y(1/n**2),g.colors.warn);
    return m("\\int_1^{"+n+"}x^{-2}\\,dx=1-1/"+n)+"。截断掉的无限尾部面积正好为 "+m("1/"+n)+"。";
  });
  models.derivative=model("不断缩短割线的水平跨度","两点间的平均变化率会趋向哪个数？","靠近的阶段 "+m("n"),20,(g,n)=>{
    const {X,Y,point,curve}=axes(g,.5,2,0,4.1),h=1/n;
    curve(x=>x*x,g.colors.teal);g.path([point(1-1/(2+h),0),point(2,3+h)]);
    g.dot(X(1),Y(1));g.dot(X(1+h),Y((1+h)**2),g.colors.warn);
    return m("f(x)=x^2,\\quad h=1/"+n)+"。割线斜率 "+m("2+h="+f(2+h))+" 与切线斜率之差恰为 "+m("h")+"。";
  });
  models.euclid=model("用缩小的圆盘观察点列","逐项推进，包住整个尾部的圆盘有多大？","观察的项号 "+m("n"),24,(g,n)=>{
    const a=n*1.45,rad=100/Math.sqrt(n),cx=260,cy=120;
    for(const r of [35,65,100])g.path(samples(0,2*Math.PI,68,t=>[cx+r*Math.cos(t),cy+r*Math.sin(t)]),g.colors.muted,1,true);
    g.path(samples(0,2*Math.PI,80,t=>[cx+rad*Math.cos(t),cy+rad*Math.sin(t)]),g.colors.teal,1.5,true,g.colors.pale);
    for(let k=1;k<n;k++)g.dot(cx+100*Math.cos(k*1.45)/Math.sqrt(k),cy+100*Math.sin(k*1.45)/Math.sqrt(k),g.colors.accent,2.8);
    g.dot(cx,cy,g.colors.teal);g.dot(cx+rad*Math.cos(a),cy+rad*Math.sin(a),g.colors.warn,5);
    return "以原点为中心的阴影圆盘半径为 "+m("1/\\sqrt{"+n+"}")+"。红点在它的边界，以后的各项都在内部。要使整个尾部距离小于 "+m("\\varepsilon")+"，可取 "+m("N>1/\\varepsilon^2")+"。";
  });
  models.partial=model("沿不同方向切开同一张曲面","同一点出发，旋转取样方向后，一阶变化率如何改变？","取向（每步十五度）",24,(g,n)=>{
    const a=n*Math.PI/12,cx=245,cy=121;
    for(const r of [25,50,78]) g.path(samples(0,2*Math.PI,70,t=>[cx-44+r*Math.cos(t),cy+r*Math.sin(t)]),g.colors.muted,1,true);
    g.line(cx,cy,cx+105*Math.cos(a),cy-105*Math.sin(a),g.colors.accent);
    g.dot(cx,cy,g.colors.teal);g.dot(cx+105*Math.cos(a),cy-105*Math.sin(a),g.colors.warn);
    return "圆是 "+m("f=x^2+y^2")+" 的等高线。绿点为 "+m("(1,0)")+"，方向角 "+m(15*n+"^\\circ")+"，沿此方向的导数为 "+m("2\\cos\\theta\\approx"+f(2*Math.cos(a)))+"。";
  },0);
  models.implicit=model("沿圆周追踪局部函数","沿上半圆移动时，哪一点附近不能再把纵坐标光滑地写成横坐标的函数？","圆周位置",24,(g,n)=>{
    const a=n*Math.PI/24,cx=260,cy=121,r=86;
    g.path(samples(0,2*Math.PI,100,t=>[cx+r*Math.cos(t),cy-r*Math.sin(t)]),g.colors.accent,2,true);
    const x=Math.cos(a),y=Math.sin(a),px=cx+r*x,py=cy-r*y;
    g.line(px-40*y,py-40*x,px+40*y,py+40*x,g.colors.teal);g.dot(px,py,g.colors.warn);
    return "圆 "+m("x^2+y^2=1")+" 上当前点约为 "+m("("+f(x)+","+f(y)+")")+"。"+(n===0||n===24?"此处切线竖直，关于纵坐标的偏导为零。":"此处 "+m("2y\\ne0")+"，局部斜率 "+m("-x/y\\approx"+f(-x/y))+"。");
  },0,4);
  models.double=model("把单位正方形剖分成小矩形","每格取左下角或右上角的高度，两种体积估计会合拢吗？","每边的分割数 "+m("n"),20,(g,n)=>{
    const size=168/n,x0=173,y0=29;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)g.rect(x0+i*size,y0+(n-j-1)*size,size-.35,size-.35,"hsl(250 40% "+(94-45*(i+j)/(2*n))+"%)");
    g.text(257,222,m("[0,1]^2"));return "底面每格面积 "+m("1/"+n**2)+"，颜色表示 "+m("f(x,y)=x+y")+" 的高度。下和 "+m("1-1/"+n)+"，上和 "+m("1+1/"+n)+"，共同趋近积分值一。";
  });
  models.area=model("观察线性变换怎样改变有向面积","第二条边经过第一条边的延长线时，面积的符号会发生什么？","第二条边的高度",8,(g,n)=>{
    const h=n/4,u=[140,-18],v=[58,-38*h],o=[145,142];
    const p=(a,b)=>[o[0]+a*u[0]+b*v[0],o[1]+a*u[1]+b*v[1]];
    g.path([p(0,0),p(1,0),p(1,1),p(0,1)],g.colors.accent,2,true,g.colors.pale);
    g.line(...p(0,0),...p(1,0),g.colors.teal);g.dot(...p(0,1),g.colors.warn);
    // The screen projection sends the first basis vector to a sloping line.
    const signed=(140*38*h-18*58)/(38*140);
    return "紫色平行四边形随红点移动。有向面积按两条边的行列式计算，当前以 "+m("140\\times38")+" 个绘图单位为一，约为 "+m(f(signed))+"。";
  },-8,4);
  models.lineintegral=model("用折线逼近四分之一圆弧","不断增加取样点，折线总长从哪一侧接近弧长？","弦的段数 "+m("n"),24,(g,n)=>{
    const p=t=>[130+157*Math.cos(t),202-157*Math.sin(t)];
    g.path(samples(0,Math.PI/2,100,p),g.colors.teal,2);
    const pts=samples(0,Math.PI/2,n,p);g.path(pts,g.colors.accent);for(const pt of pts)g.dot(...pt,g.colors.warn,2.6);
    const length=2*n*Math.sin(Math.PI/(4*n));return "在单位圆上，折线长度 "+m("2n\\sin(\\pi/(4n))\\approx"+f(length))+"，距 "+m("\\pi/2")+" 约为 "+m(f(Math.PI/2-length))+"。这是密度为一的弧长积分。";
  });
  models.flux=model("沿有向闭曲线累积环流","对单位圆上的旋转向量场，弦段上的累积如何靠近整圈环流？","内接正多边形边数 "+m("n"),32,(g,n)=>{
    const P=(x,y)=>[255+89*x,121-89*y],pt=a=>P(Math.cos(a),Math.sin(a));
    rotationField(g,P,[-1.35,-.9,-.45,0,.45,.9,1.35],[-.9,-.45,0,.45,.9]);
    g.path(samples(0,2*Math.PI,100,pt),g.colors.teal,2);
    const pts=samples(0,2*Math.PI,n,pt);g.path(pts,g.colors.accent,2,true,"#e1ddf666");
    const ang=2*Math.PI/n;g.arrow(pt(0),pt(ang),g.colors.warn,2.5);g.dot(...pt(0),g.colors.warn,3.5);
    return "灰箭头显示 "+m("F=(-y,x)")+" 的方向，红箭头标出沿多边形的行进方向。逆时针线积分为 "+m("n\\sin(2\\pi/n)\\approx"+f(n*Math.sin(ang)))+"，随边数增加趋向 "+m("2\\pi")+"。";
  },3);
  models.parameter=model("比较不同参数下的无穷尾部","取同一个截断点，对两个不同的衰减速度是否同样有效？","截断位置 "+m("R"),20,(g,n)=>{
    const {curve,X,Y}=axes(g,0,20,0,1.1);curve(x=>Math.exp(-x),g.colors.teal);curve(x=>Math.exp(-x/3));
    g.line(X(n),Y(0),X(n),Y(1.04),g.colors.warn,true);
    return "对 "+m("\\int_0^\\infty e^{-a x}\\,dx")+"，余项为 "+m("e^{-aR}/a")+"。绿线 "+m("a=1")+" 的尾部约 "+m(f(Math.exp(-n)))+"，紫线 "+m("a=1/3")+" 的尾部约 "+m(f(3*Math.exp(-n/3)))+"。若 "+m("a\\ge1/3")+"，后者也是统一上界。";
  });
  models.gamma=model("截断伽马积分","把上限移远，因子与指数衰减的乘积还留下多少面积？","积分上限 "+m("R"),16,(g,n)=>{
    const {point,curve}=axes(g,0,16,0,.42),fn=x=>x*Math.exp(-x);
    g.path([point(0,0),...samples(0,n,65,x=>point(x,fn(x))),point(n,0)],g.colors.pale,1,true,g.colors.pale);curve(fn);
    return m("\\Gamma(2)=\\int_0^\\infty x e^{-x}\\,dx=1")+"。阴影到 "+m("R="+n)+" 为止，剩余面积精确为 "+m("(R+1)e^{-R}\\approx"+f((n+1)*Math.exp(-n)))+"。";
  });
  models.fourier=model("叠加谐波，逼近一条方波","保留越来越多奇次谐波时，平坦处和跳跃附近的误差怎样变化？","奇次谐波的个数 "+m("n"),24,(g,n)=>{
    const {X,Y,curve}=axes(g,-Math.PI,Math.PI,-1.45,1.45);
    g.line(X(-Math.PI),Y(-1),X(0),Y(-1),g.colors.teal,true);g.line(X(0),Y(1),X(Math.PI),Y(1),g.colors.teal,true);
    const fn=x=>{let s=0;for(let k=1;k<=n;k++)s+=Math.sin((2*k-1)*x)/(2*k-1);return 4*s/Math.PI;};curve(fn);
    g.dot(X(Math.PI/2),Y(fn(Math.PI/2)),g.colors.warn);
    return "紫线为前 "+m(n)+" 个奇次正弦项之和。红点 "+m("x=\\pi/2")+" 处与一相差约 "+m(f(Math.abs(fn(Math.PI/2)-1)))+"。在跳跃点各部分和均为零，等于左右极限的平均值。";
  });
  models.convolution=model("滑动一个区间，读出重叠长度","两个单位矩形信号相卷积，输出的高度如何随平移改变？","平移位置（每格十分之一）",30,(g,n)=>{
    const x=n/10-0.5,unit=103,X=z=>50+(z+1.5)*unit;
    g.line(35,167,485,167);g.rect(X(0),72,unit,19,g.colors.pale);g.rect(X(x-1),111,unit,19,"#aad6d1");
    const left=Math.max(0,x-1),right=Math.min(1,x),d=Math.max(0,right-left);
    if(d>0)g.rect(X(left),153,unit*d,14,g.colors.accent);
    g.text(42,66,m("[0,1]"),"start");g.text(42,109,m("[x-1,x]"),"start");
    return "取 "+m("f=g=\\mathbf1_{[0,1]}")+"，在 "+m("x="+f(x))+" 处被积函数非零的交叠长度为 "+m(f(d))+"，这正是卷积值。";
  },0);
  models.transform=model("截断傅里叶积分的积分区间","不断向两侧扩展，固定频率的积分能否稳定？","对称截断半径 "+m("R"),15,(g,n)=>{
    const {point,curve}=axes(g,-15,15,-.3,1.1),fn=x=>Math.exp(-Math.abs(x))*Math.cos(x);
    g.path([point(-n,0),...samples(-n,n,128,x=>point(x,fn(x))),point(n,0)],g.colors.pale,1,true,g.colors.pale);curve(fn);
    const integral=1+Math.exp(-n)*(Math.sin(n)-Math.cos(n));
    return "采用无归一化积分 "+m("\\int e^{-|x|}e^{-ix}\\,dx")+"，虚部在对称区间相消。频率一处的截断值约为 "+m(f(integral))+"，极限为一，绝对尾误差不超过 "+m("2e^{-"+n+"}")+"。";
  });
  function productTarget(title,target,limit,term,min,formula) {
    return model(title,"把有限部分积逐次延长，观察红点和极限线之间的竖直距离。","末项指标 "+m("n"),limit,(g,n)=>{
      const {X,Y,point}=axes(g,min,limit,target*.79,target*1.14);
      let value=1;const pts=[];
      for(let k=min;k<=n;k++){value*=term(k);pts.push(point(k,value));}
      g.line(X(min),Y(target),X(limit),Y(target),g.colors.teal,true);g.path(pts);g.dot(...pts.at(-1),g.colors.warn);
      return "绿线是 "+m(formula)+"，红点对应的部分积约为 "+m(f(value))+"，绝对误差约为 "+m(f(Math.abs(value-target)))+"。";
    },min);
  }
  models.wallis=productTarget("用偶奇因子累乘逼近半个圆周率",Math.PI/2,40,k=>4*k*k/(4*k*k-1),1,"\\pi/2");
  models.viete=productTarget("记录每次平分角度后的余弦乘积",2/Math.PI,12,k=>Math.cos(Math.PI/2**k),2,"2/\\pi");
  models.reorder=model("重排交错调和级数，使它追逐一","每次从一侧跨过目标就换用另一种符号。观察每次反向时越过了多少。","已取的项数 "+m("n"),60,(g,n)=>{
    const {X,Y,point}=axes(g,0,60,0,1.65);
    let pos=1,neg=2,s=0,takePositive=true;const pts=[point(0,0)];
    for(let k=1;k<=n;k++){
      if(takePositive){s+=1/pos;pos+=2;if(s>1)takePositive=false;}
      else{s-=1/neg;neg+=2;if(s<1)takePositive=true;}
      pts.push(point(k,s));
    }
    g.line(X(0),Y(1),X(60),Y(1),g.colors.teal,true);g.path(pts);g.dot(...pts.at(-1),g.colors.warn);
    return "总共已取 "+m((pos-1)/2)+" 个正项、"+m((neg-2)/2)+" 个负项，部分和约为 "+m(f(s))+"。每次同号均从尚未使用的第一项取起，两个方向都能跨过目标。";
  });
  models.cproduct=model("沿对角线收集同次幂的乘积","横纵坐标分别是两个因子中的次数。哪一条对角线对应当前次数？","目标次数 "+m("n"),8,(g,n)=>{
    for(let i=0;i<=8;i++) for(let j=0;j<=8;j++)g.dot(128+30*i,194-20*j,i+j===n?g.colors.warn:g.colors.muted,i+j===n?5.5:2);
    g.line(128,194-20*n,128+30*n,194,g.colors.warn);
    g.text(400,200,m("i"));g.text(120,22,m("j"));
    return "红线上的 "+m(n+1)+" 个点对应全部满足 "+m("i+j="+n)+" 的非负指标对。这些项共同组成 "+m("c_{"+n+"}")+"。";
  },0);
  models.pseries=model("同样趋零的通项，两种部分和","如果只看前几项，两条曲线都在上升。尾部的增长量有什么区别？","部分和项数 "+m("n"),48,(g,n)=>{
    const {point}=axes(g,1,48,0,5);let h=0,s=0;const a=[],b=[];
    for(let k=1;k<=n;k++){h+=1/k;s+=1/(k*k);a.push(point(k,h));b.push(point(k,s));}
    g.path(a,g.colors.accent);g.path(b,g.colors.teal);g.dot(...a.at(-1),g.colors.accent);g.dot(...b.at(-1),g.colors.teal);
    return "紫线累加 "+m("1/k")+"，读数约 "+m(f(h))+"；绿线累加 "+m("1/k^2")+"，读数约 "+m(f(s))+"。绿线的无限余项不超过 "+m("1/"+n)+"，紫线从当前项数再加倍至少还增加二分之一。";
  });
  models.raabe=model("把接近一的比值放大观察","两组相邻项的比都趋于一，乘上项号后还能看见差异吗？","观察的项号 "+m("n"),40,(g,n)=>{
    const {X,Y,point}=axes(g,1,40,0,3.3);
    const p=samples(1,n,n===1?1:n-1,k=>point(k,2+1/k));
    g.line(X(1),Y(1),X(40),Y(1),g.colors.teal,true);g.path(p);g.dot(...p.at(-1),g.colors.warn);
    return "对 "+m("a_k=k^{-2}")+"，放大后的 "+m("n(a_n/a_{n+1}-1)=2+1/n")+" 当前为 "+m(f(2+1/n))+"，极限二大于临界值一。对 "+m("a_k=1/k")+" 放大后恒为一（绿线），仍须另判。";
  });
  models.bertrand=model("在临界比值上再放大一层","把与一的微小偏差乘以对数，能否分开两种幂次？","抽样阶段",24,(g,n)=>{
    const {point}=axes(g,1,24,0,3.3);
    const value=(j,p)=>{const k=2**j;
      const ratio=Math.log1p(1/k)+p*Math.log1p(Math.log1p(1/k)/Math.log(k));
      return Math.log(k)*(k*Math.expm1(ratio)-1);};
    for(const [p,col] of [[.5,g.colors.teal],[2,g.colors.accent]]){
      const a=Array.from({length:n},(_,i)=>point(i+1,value(i+1,p)));g.path(a,col);g.dot(...a.at(-1),col);
    }
    return "横轴每步把指标加倍，现为 "+m("k=2^{"+n+"}")+"。对 "+m("1/[k(\\log k)^p]")+"，贝特朗量在 "+m("p=1/2")+" 时约为 "+m(f(value(n,.5)))+"，在 "+m("p=2")+" 时约为 "+m(f(value(n,2)))+"，分别趋于二分之一与二。";
  });
  models.sumIntegral=model("矩形与递减曲线夹出两道界","在每个单位区间，用左端或右端的高度画矩形，哪种面积偏大？","矩形数 "+m("n"),12,(g,n)=>{
    const {X,Y,curve}=axes(g,1,13,0,1.07);let lo=0,hi=0;
    for(let k=1;k<=n;k++){
      const a=1/(k*k),b=1/(k+1)**2,w=X(k+1)-X(k);
      g.rect(X(k),Y(a),w-.5,Y(0)-Y(a),g.colors.pale);
      g.rect(X(k),Y(b),w-.5,Y(0)-Y(b),"#a6d1c9");
      lo+=b;hi+=a;
    }
    curve(x=>1/(x*x),g.colors.ink);
    g.line(X(n+1),57,X(n+1),Y(0),g.colors.teal,true);
    g.handle(X(n+1),57,g.colors.teal);
    g.text(266,222,m("n="+n));
    return "两端矩形面积分别为 "+m(f(lo))+" 与 "+m(f(hi))+"，中间的曲线面积为 "+m("1-1/"+(n+1))+"。首尾错开一项的和给积分提供上下界。";
  });
  models.sumIntegral.drag=x=>(x-55)*12/425;
  models.derivativeSequence=model("高度趋零，斜率仍可振荡","两行分别画函数及其导数，增大频率后，哪一行仍保留原有振幅？","频率 "+m("n"),16,(g,n)=>{
    const X=x=>48+420*x/Math.PI, y1=v=>65-42*v,y2=v=>177-39*v;
    for(const y of [y1(0),y2(0)])g.line(48,y,468,y);
    g.path(samples(0,Math.PI,180,x=>[X(x),y1(Math.sin(n*x)/n)]));
    g.path(samples(0,Math.PI,180,x=>[X(x),y2(Math.cos(n*x))]),g.colors.teal);
    g.text(48,19,m("S_n=\\sin(nx)/n"),"start");g.text(48,131,m("S'_n=\\cos(nx)"),"start");
    g.dot(X(0),y2(1),g.colors.warn);
    return "上图振幅仅为 "+m("1/"+n)+"，原函数列一致趋零。下图在原点始终有 "+m("S'_n(0)=1")+"，而零函数导数为零。这里缺少导数列的一致收敛。";
  });
  models.uniformIntegral=model("看两条曲线间的面积随误差带一起缩小","如果整条曲线的高度误差减半，阴影的面积能有多大？","逼近阶段 "+m("n"),24,(g,n)=>{
    const {point,curve}=axes(g,0,1,0,1.55),base=x=>x*x,fn=x=>x*x+x/(2*n);
    g.path([...samples(0,1,90,x=>point(x,base(x))),...samples(0,1,90,x=>point(1-x,fn(1-x)))],g.colors.pale,1,true,g.colors.pale);
    curve(fn,g.colors.accent);curve(base,g.colors.teal);
    return m("S_n=x^2+x/(2n)")+" 在单位区间一致逼近 "+m("x^2")+"。当前最大高度差 "+m("1/"+(2*n))+"，实际积分差为 "+m("1/"+(4*n))+"。";
  });
  models.curveParameter=model("沿参数曲线追踪同一个点","正视螺旋线时只看到一圈。换到侧面，这个点的高度怎样变化？","进度（每格为十二分之一圈）",24,(g,n)=>{
    const t=n*Math.PI/6,top=a=>[132+68*Math.cos(a),111-68*Math.sin(a)],
      side=a=>[345+65*Math.cos(a),185-a*10.4];
    g.path(samples(0,2*Math.PI,96,top),g.colors.muted,1.4);
    g.path(samples(0,4*Math.PI,144,side),g.colors.muted,1.4);
    g.path(samples(0,t,96,top),g.colors.accent,3);g.path(samples(0,t,100,side),g.colors.teal,3);
    g.dot(...top(t),g.colors.warn);g.dot(...side(t),g.colors.warn);
    g.text(132,216,"俯视");g.text(345,216,"侧视");
    return "参数曲线 "+m("r(t)=(\\cos t,\\sin t,t)")+" 的两个投影同步。当前转过 "+m(n+"/12")+" 圈，高度为 "+m("z="+n+"\\pi/6")+"。再走一圈，俯视位置重复，高度增加 "+m("2\\pi")+"。";
  },0);
  models.steady=model("固定的速度场中，运动点读到什么？","比较空间中灰色小箭头与运动点处的切向速度。","沿圆周的位置（每格十五度）",24,(g,n)=>{
    const P=(x,y)=>[258+66*x,115-60*y];
    rotationField(g,P,[-2,-1.3,-.65,0,.65,1.3,2],[-1.15,-.57,0,.57,1.15]);
    g.path(samples(0,2*Math.PI,80,t=>P(Math.cos(t),Math.sin(t))),g.colors.teal,1.6);
    const t=n*Math.PI/12,x=Math.cos(t),y=Math.sin(t);
    g.arrow(P(x,y),P(x-.48*y,y+.48*x),g.colors.warn,2.5,10);g.dot(...P(x,y),g.colors.warn);
    return "背景场 "+m("v(x,y)=(-y,x)")+" 与时间无关。红点在 "+m("("+f(x)+","+f(y)+")")+" 处读到速度 "+m("("+f(-y)+","+f(x)+")")+"，转半圈后速度的方向相反。";
  },0);
  const specific={"u12-curve-parameter":"curveParameter","u14-steady":"steady","t9-4-6":"reorder","d~reorder":"reorder","d~cproduct":"cproduct","t9-4-7":"cproduct",
    "d~pseries":"pseries","t9-3-2":"pseries","t9-3-2p":"pseries","t9-3-5":"raabe","t~bertrand":"bertrand","t9-3-6":"sumIntegral",
    "t10-2-6":"derivativeSequence","t10-2-6p":"derivativeSequence","t10-2-5":"uniformIntegral","t10-2-5p":"uniformIntegral"};
  AtlasModels.byBook.analysis2=(e,c)=>{
    if(specific[e.id])return models[specific[e.id]];
    if(models[e.model])return models[e.model];
    const t=e.title;
    if(/卷积/.test(t))return models.convolution;
    if(/Fourier 变换|Fourier 逆|Fourier 积分反演|直线上的 Parseval|正弦变换|变换的线性|变换的微分/.test(t))return models.transform;
    if(/第十六章/.test(c.title))return models.fourier;
    if(/第十五章/.test(c.title))return /欧拉|伽马|贝塔|倍增|余元|斯特林/.test(t)?models.gamma:models.parameter;
    if(/第十四章/.test(c.title))return /第一类|弧长|曲线长度/.test(t)?models.lineintegral:models.flux;
    if(/第十三章/.test(c.title))return /换元|变量代换|本原|外积|微分形式/.test(t)?models.area:models.double;
    if(/第十二章/.test(c.title))return /隐函数|逆函数|条件极值|约束|Lagrange 函数|曲线|曲面/.test(t)?models.implicit:models.partial;
    return models.euclid;
  };
})();

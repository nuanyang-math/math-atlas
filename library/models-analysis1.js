(() => {
  "use strict";
  const math = value => "\\(" + value + "\\)";
  const fmt = (x, places=3) => String(Number(x.toFixed(places)));
  const model = (title, prompt, parameter, min, max, start, draw) =>
    ({title, prompt, parameter, min, max, step: 1, start, draw});
  const C = {};
  function plane(g, xmin, xmax, ymin, ymax) {
    const X = x => 56 + 412*(x-xmin)/(xmax-xmin);
    const Y = y => 196 - 156*(y-ymin)/(ymax-ymin);
    if (xmin<=0 && 0<=xmax) g.line(X(0),33,X(0),201,g.colors.muted);
    if (ymin<=0 && 0<=ymax) g.line(48,Y(0),477,Y(0),g.colors.muted);
    return {X,Y,
      point(x,y,color=g.colors.accent,r=5) { g.dot(X(x),Y(y),color,r); },
      line(x,y,xx,yy,color,dashed=false) { g.line(X(x),Y(y),X(xx),Y(yy),color,dashed); },
      trace(fn, left=xmin, right=xmax, color=g.colors.accent, width=2.8) {
        let points=[];
        for(let i=0;i<=120;i++) {
          const x=left+(right-left)*i/120,y=fn(x);
          if(!Number.isFinite(y)||y<ymin||y>ymax) {
            if(points.length>1)g.path(points,color,width);
            points=[];continue;
          }
          points.push([X(x),Y(y)]);
        }
        if(points.length>1)g.path(points,color,width);
      }
    };
  }
  function interval(g,X,a,b,y,color,closed=true) {
    g.line(X(a),y,X(b),y,color);g.dot(X(a),y,color,5);g.dot(X(b),y,color,5);
    if(!closed) {g.dot(X(a),y,"white",2.6);g.dot(X(b),y,"white",2.6);}
  }
  function annotate(g, left, right) {
    g.text(54,222,left,"start",g.colors.ink);
    if(right)g.text(468,222,right,"end",g.colors.teal);
  }
  C.sets=model("沿数轴比较两个区间","移动第二个区间的左端，观察重叠区域如何出现、缩短并消失。","第二个区间的左端",0,7,2,(g,n)=>{
    const X=x=>58+48*x, a=1,b=5,c=n,d=n+2;
    for (const [y,label] of [[48,"A"],[96,"B"],[145,"A\\cap B"],[192,"A\\cup B"]])g.text(44,y+4,math(label),"end");
    interval(g,X,a,b,48,g.colors.accent);interval(g,X,c,d,96,g.colors.teal);
    if(Math.max(a,c)<=Math.min(b,d))interval(g,X,Math.max(a,c),Math.min(b,d),145,g.colors.warn);
    else g.text(252,150,math("\\varnothing"));
    if(c>b||d<a){interval(g,X,a,b,192,g.colors.ink);interval(g,X,c,d,192,g.colors.ink);}
    else interval(g,X,Math.min(a,c),Math.max(b,d),192,g.colors.ink);
    for(let i=0;i<=9;i++)g.text(X(i),222,math(i));
    const overlap=Math.max(a,c)>Math.min(b,d)?"\\varnothing":Math.max(a,c)===Math.min(b,d)?"\\{"+Math.max(a,c)+"\\}":"["+Math.max(a,c)+","+Math.min(b,d)+"]";
    return "现在 "+math("A=[1,5]")+"，"+math("B=["+c+","+d+"]")+"。同时属于两者的点组成 "+math("A\\cap B="+overlap)+"。";
  });
  const imagesByCase=[[0,1,2],[2,1,0],[0,0,2],[1,1,1]];
  const imagesFor=(n,values)=>imagesByCase[n-1].map((value,i)=>values["image"+i]===-1?value:values["image"+i]);
  C.mapping=model("三条箭头怎样落进陪域？","点定义域里的圆点可切换它的像，也可在参数区为三个输入分别指定像。","映射预设",1,4,1,(g,n,choice,values)=>{
    const left=[1,2,3],right=[0,1,2],images=imagesFor(n,values);
    const Y=i=>62+57*i;
    g.text(106,28,"定义域");g.text(414,28,"陪域");
    images.forEach((v,i)=>{const c=[g.colors.accent,g.colors.teal,g.colors.warn][i];
      g.arrow([125,Y(i)],[392,Y(v)],c,1.8);});
    left.forEach((v,i)=>{g.handle(116,Y(i),g.colors.ink,"image"+i);g.text(95,Y(i)+5,math(v),"end");});
    right.forEach((v,i)=>{g.dot(400,Y(i),g.colors.ink);g.text(420,Y(i)+5,math(v),"start");});
    const count=new Set(images).size;
    return "三个输入依次映到 "+math("("+images.join(",")+")")+"。"+(count===3?"每个陪域元素恰有一个原像，所以是双射。":"像集合只有 "+math(count)+" 个元素，既有共同的像，也有未到达的陪域点。");
  });
  C.mapping.parameters=[1,2,3].map((v,i)=>({key:"image"+i,label:math("f("+v+")"),min:-1,max:2,step:1,start:-1,
    options:[[-1,"随预设"],[0,"0"],[1,"1"],[2,"2"]]}));
  C.mapping.pick=(key,{n,values})=>({[key]:(imagesFor(n,values)[Number(key.slice(5))]+1)%3});
  C.count=model("沿对角线列举正整数数对","移动枚举步数；当前对角线的坐标和不变，每一条对角线只含有限个点。","已经列到的项数",1,21,5,(g,n)=>{
    const p=plane(g,0,7,0,7),pairs=[];
    for(let s=2;s<=7;s++)for(let x=1;x<s;x++)pairs.push([x,s-x]);
    pairs.forEach(([x,y],i)=>p.point(x,y,i<n?g.colors.accent:g.colors.pale,i===n-1?7:4));
    const [x,y]=pairs[n-1];p.line(1,x+y-1,x+y-1,1,g.colors.teal,true);
    annotate(g,math("(i,j)=("+x+","+y+")"),math("i+j="+(x+y)));
    return "第 "+math(n)+" 个数对是 "+math("("+x+","+y+")")+"。固定任一正整数对，它所在的对角线及以前的对角线一共只含有限项。";
  });
  C.bounds=model("让一个候选上界掠过数轴","蓝线代表开区间，比较候选值与右端；若它太小，尝试找出一个更靠右的元素。","候选值的十分位",5,15,9,(g,n)=>{
    const X=x=>65+250*x,b=n/10;
    g.text(54,42,math("S=(0,1)"),"start");g.line(X(-0.1),127,X(1.6),127);
    interval(g,X,0,1,127,g.colors.accent,false);g.text(X(0),157,math(0));g.text(X(1),157,math(1));
    g.line(X(b),63,X(b),122,g.colors.warn,true);g.text(X(b),56,math("b="+fmt(b)),"middle",g.colors.warn);
    if(b<1){const x=(1+b)/2;g.dot(X(x),127,g.colors.teal,5);annotate(g,"绿色点是反例",math("x="+fmt(x)));}
    else annotate(g,"全体元素均在候选值左侧",math("x<1\\le b"));
    return b<1?"取 "+math("x=(1+b)/2="+fmt((1+b)/2))+" 就有 "+math("x\\in S")+" 且 "+math("x>b")+"。":b===1?"右端点是一切上界中最小的一个，所以 "+math("\\sup S=1")+"，但开区间没有最大元。":"当前值是上界，不过 "+math("1")+" 是更小的上界。";
  });
  C.sequence=model("给数列尾部划出误差带","调整误差、极限及初始摆幅，观察哪些项严格落在带内。","误差 "+math("\\varepsilon"),.01,.7,.2,(g,eps,choice,{center,scale,count})=>{
    const cutoff=Math.floor(Math.round(scale/eps*1e9)/1e9),limit=Math.max(21,count,cutoff+1);
    const p=plane(g,0,limit,-2.6,2.6),top=center+eps,bottom=center-eps;
    g.rect(p.X(0),p.Y(top),p.X(limit)-p.X(0),p.Y(bottom)-p.Y(top),g.colors.pale);
    p.line(0,top,limit,top,g.colors.accent,true);p.line(0,bottom,limit,bottom,g.colors.accent,true);
    g.text(50,p.Y(top)-3,math("L+\\varepsilon"),"end",g.colors.accent);
    g.text(50,p.Y(bottom)+11,math("L-\\varepsilon"),"end",g.colors.accent);
    p.line(0,center,limit,center,g.colors.muted);
    p.line(cutoff+.5,-2.4,cutoff+.5,2.4,g.colors.teal,true);
    for(let k=1;k<=count;k++)p.point(k,center+scale*(k%2?-1:1)/k,k<=cutoff?g.colors.warn:g.colors.accent,3.4);
    annotate(g,math("a_k="+fmt(center)+"+"+fmt(scale)+"\\frac{(-1)^k}{k}"),math("k>"+cutoff));
    return "红点尚在误差带外或边界上。取 "+math("N="+cutoff)+" 后，任意 "+math("k>N")+" 都满足 "+
      math("|a_k-L|="+fmt(scale)+"/k<"+fmt(eps))+"。";
  });
  C.sequence.step=.01;
  C.sequence.parameters=[{key:"center",label:"极限 "+math("L"),min:-1,max:1,step:.05,start:0},
    {key:"scale",label:"摆幅系数",min:.1,max:1.5,step:.05,start:1},{key:"count",label:"显示项数",min:5,max:180,step:1,start:32}];
  C.funcLimit=model("从两侧缩小输入窗口","改斜率与逼近点，比较同一个输入窗口在不同图像上转成多宽的输出误差带。","输入窗口减半次数",0,15,2,(g,n,choice,{a,slope,initial})=>{
    const L=a*slope,d=initial*2**(-n),w=Math.abs(slope)*d,height=Math.max(1,3*initial*Math.abs(slope));
    const p=plane(g,a-initial*1.18,a+initial*1.18,L-height,L+height);
    if(w)g.rect(p.X(a-d),p.Y(L+w),p.X(a+d)-p.X(a-d),p.Y(L-w)-p.Y(L+w),g.colors.pale);
    p.trace(x=>slope*x);
    p.line(a-d,L,a+d,L,g.colors.muted,true);
    p.point(a,L,g.colors.accent,6);p.point(a,L,"white",3.5);
    [a-d,a+d].forEach(x=>{p.line(x,L,x,slope*x,g.colors.teal,true);p.point(x,slope*x,g.colors.teal);});
    annotate(g,math("f(x)="+fmt(slope)+"x"),math("\\delta="+AtlasPlots.decimal(d)));
    return "逼近 "+math("x="+fmt(a))+" 时，输出逼近 "+math(fmt(L))+"。"+
      (w?"输出误差小于 "+math("|"+fmt(slope)+"|\\delta\\approx"+AtlasPlots.decimal(w))+"。":"函数此时为常量，任意输入的输出误差都为零。");
  });
  C.funcLimit.parameters=[{key:"a",label:"逼近点",min:-3,max:3,step:.1,start:1},
    {key:"slope",label:"斜率",min:-3,max:3,step:.1,start:2},
    {key:"initial",label:"初始窗口半宽",min:.1,max:2,step:.1,start:1}];
  C.continuity=model("把缺掉的函数值补回去","保持周围的函数值固定，只上下移动指定点，比较点值与邻近趋势。","原点处的函数值",-3,3,2,(g,n)=>{
    const p=plane(g,-2,2,-3.6,3.6);
    p.trace(x=>x);p.point(0,0,g.colors.accent,7);p.point(0,0,"white",4);p.point(0,n,g.colors.warn,5);
    annotate(g,math("f(x)=x\\quad(x\\ne0)"),math("f(0)="+n));
    return "两侧都趋于 "+math(0)+"，当前点值为 "+math(n)+"。"+(n===0?"两者一致，函数在原点连续。":"两者不同，原点处是可去间断点。");
  });
  C.bisect=model("用符号变化关住一个零点","每点一步二等分一次，把同号的半段舍去，检查保留下来的两端。","二分步数",0,9,2,(g,n)=>{
    let a=1,b=2;for(let i=0;i<n;i++){const m=(a+b)/2;if(m*m<2)a=m;else b=m;}
    const X=x=>56+(x-1)*405;
    g.line(X(1),99,X(2),99);interval(g,X,a,b,99,g.colors.accent);g.text(X(1),126,math(1));g.text(X(2),126,math(2));
    g.text(52,42,"原始区间","start");g.text(52,163,"放大当前区间","start");
    interval(g,x=>65+(x-a)/(b-a)*390,a,b,187,g.colors.teal);
    g.text(60,220,math(fmt(a,5)),"start");g.text(463,220,math(fmt(b,5)),"end");
    return "对 "+math("f(x)=x^2-2")+"，左端值为负，右端值为正。当前区间宽度为 "+math("2^{-"+n+"}")+"，其内含唯一的正根。";
  });
  C.secant=model("从两侧把割线推向切线","拖动两个点或输入基点、横移。让两点靠近，比较割线与切线的斜率。","横向位移 "+math("h"),-1.5,1.5,.8,(g,h,choice,{a})=>{
    const p=plane(g,-3,3,-1,9),tangent=2*a,m=tangent+h,sec=x=>a*a+m*(x-a);
    p.trace(x=>x*x);p.trace(x=>a*a+tangent*(x-a),-3,3,g.colors.teal,1.6);
    if(h)p.trace(sec,-3,3,g.colors.warn,2);
    g.handle(p.X(a),p.Y(a*a),g.colors.ink,"base");
    if(h)g.handle(p.X(a+h),p.Y((a+h)**2),g.colors.warn);
    annotate(g,math("f(x)=x^2"),math("h="+fmt(h)));
    return h===0?"两点重合，差商在这里没有定义。切线斜率是 "+math(fmt(tangent))+"。":
      "割线斜率为 "+math("2a+h="+fmt(m))+"，基点处的切线斜率为 "+math(fmt(tangent))+"。";
  });
  C.secant.step=.01;
  C.secant.parameters=[{key:"a",label:"基点 "+math("a"),min:-1.5,max:1.5,step:.01,start:1}];
  C.secant.drag=(x,y,_start,{name,values})=>{
    const a=(x-56)*6/412-3;
    return name==="base"?{a}:{n:a-values.a};
  };
  C.extrema=model("移动切点，读取坡度和高度","沿同一条抛物线比较切线斜率的符号；检查方向何时发生反转。","横坐标的十分位",-16,16,-6,(g,n)=>{
    const p=plane(g,-1.8,1.8,-1.7,2.6),a=n/10,f=x=>2-x*x,m=-2*a;
    p.trace(f);p.trace(x=>f(a)+m*(x-a),-1.8,1.8,g.colors.teal,1.8);p.point(a,f(a),g.colors.warn);
    annotate(g,math("f(x)=2-x^2"),math("f'(a)="+fmt(m)));
    return "点的横坐标 "+math("a="+fmt(a))+"，高度 "+math("f(a)="+fmt(f(a)))+"。"+(a<0?"这里向右上升。":a>0?"这里向右下降。":"左侧上升、右侧下降，故这个驻点是严格极大值点。");
  });
  C.taylor=model("在展开中心逐项贴合正弦曲线","提高多项式次数，比较中心附近和区间两端的误差。","保留的非零项数",1,5,2,(g,n)=>{
    const p=plane(g,-3.5,3.5,-1.7,1.7);
    const poly=x=>{let term=x,value=x;for(let i=1;i<n;i++){term*=-x*x/((2*i)*(2*i+1));value+=term;}return value;};
    p.trace(Math.sin,-3.5,3.5,g.colors.ink,3.5);p.trace(poly,-3.5,3.5,g.colors.accent,2);
    p.line(2,Math.sin(2),2,poly(2),g.colors.warn);p.point(2,Math.sin(2),g.colors.teal,4);
    if(Math.abs(poly(2))<=1.7)p.point(2,poly(2),g.colors.warn,4);
    annotate(g,"深色为正弦，紫色为多项式",math("\\deg P="+(2*n-1)));
    return "当前截到 "+math("x^{"+(2*n-1)+"}")+" 项。在 "+math("x=2")+" 处，绝对误差约为 "+math(fmt(Math.abs(poly(2)-Math.sin(2)),7))+"。";
  });
  C.primitive=model("给同一导数换一条原函数曲线","移动积分常数，比较固定横坐标处的高度和切线方向。","积分常数",-3,3,1,(g,n)=>{
    const p=plane(g,-2.6,2.6,-3.5,9),f=x=>x*x+n;
    p.trace(x=>x*x,-2.6,2.6,g.colors.muted,1.5);p.trace(f);
    p.trace(x=>1+n+2*(x-1),0.25,1.75,g.colors.teal,2);p.point(1,f(1),g.colors.warn);
    annotate(g,math("F_C(x)=x^2+C"),math("C="+n));
    return "曲线整体竖直平移，"+math("F_C(1)="+(1+n))+"。在 "+math("x=1")+" 处的切线斜率始终为 "+math("F_C'(1)=2")+"。";
  });
  C.sums=model("用上下两排矩形夹住面积","逐步加密单位区间的等距划分，比较保守估计与偏大的估计。","等分数",1,20,4,(g,n)=>{
    const p=plane(g,0,1.05,0,1.13),dx=1/n;
    g.text(49,p.Y(1)+5,math(1),"end");g.text(p.X(1),p.Y(0)+14,math(1));
    g.text(55,26,math("y"));g.text(483,p.Y(0)+4,math("x"),"start");
    for(let i=0;i<n;i++){const l=i*dx,r=(i+1)*dx,w=p.X(r)-p.X(l);
      g.rect(p.X(l),p.Y(r*r),w,p.Y(0)-p.Y(r*r),g.colors.pale);
      g.rect(p.X(l),p.Y(l*l),w,p.Y(0)-p.Y(l*l),"#b3d5d0");
      g.line(p.X(l),p.Y(r*r),p.X(r),p.Y(r*r),g.colors.accent);
      g.line(p.X(l),p.Y(r*r),p.X(l),p.Y(0),"#aa9fd4");}
    p.trace(x=>x*x,0,1,g.colors.ink);annotate(g,math("f(x)=x^2"),math("U_n-L_n=1/"+n));
    const lo=(n-1)*(2*n-1)/(6*n*n),hi=(n+1)*(2*n+1)/(6*n*n);
    return "绿色面积给出小和 "+math(fmt(lo,4))+"，加上紫色部分得到大和 "+math(fmt(hi,4))+"。真积分 "+math("1/3")+" 位于两者之间。";
  });
  C.improper=model("把截断点向无穷远推","加长积分区间，比较衰减速度不同的两个正函数的累积量。","截断上限",2,20,5,(g,n)=>{
    const p=plane(g,1,20,0,1.12),points=[[p.X(1),p.Y(0)]];
    for(let i=0;i<=64;i++){const x=1+(n-1)*i/64;points.push([p.X(x),p.Y(1/(x*x))]);}
    points.push([p.X(n),p.Y(0)]);g.path(points,g.colors.pale,0.5,true,g.colors.pale);
    p.trace(x=>1/x,1,20,g.colors.warn);p.trace(x=>1/(x*x),1,20,g.colors.teal);p.line(n,0,n,1.02,g.colors.muted,true);
    annotate(g,math("\\int_1^R x^{-2}\\,dx="+fmt(1-1/n)),math("\\int_1^R x^{-1}\\,dx="+fmt(Math.log(n))));
    return "取 "+math("R="+n)+"，绿色曲线下的未计入面积恰为 "+math("1/R")+"。红色曲线下的累积量 "+math("\\log R")+" 仍随截断点增长。";
  });
  C.singular=model("截去靠近奇点的窄条","把左端截断值折半，比较两种幂奇性的有限截断积分。","折半次数",1,9,3,(g,n)=>{
    const d=2**(-n),p=plane(g,0,1,0,5);
    g.rect(p.X(0),p.Y(5),p.X(d)-p.X(0),p.Y(0)-p.Y(5),g.colors.pale);
    p.trace(x=>1/Math.sqrt(x),0.004,1,g.colors.teal);p.trace(x=>1/x,0.004,1,g.colors.warn);
    p.line(d,0,d,5,g.colors.accent,true);
    annotate(g,math("\\delta=2^{-"+n+"}"),"淡紫区域为截去的区间");
    return "从 "+math("\\delta")+" 积到 "+math(1)+"，对 "+math("x^{-1/2}")+" 得 "+math(fmt(2*(1-Math.sqrt(d))))+"，趋于 "+math(2)+"；对 "+math("1/x")+" 得 "+math(fmt(-Math.log(d)))+"，随折半次数不断增大。";
  });
  C.means=model("用同一对数计算三种平均","固定两数之和，移动第一个数，观察调和、几何和算术平均何时重合。","第一个正数",1,9,2,(g,n)=>{
    const a=n,b=10-n,means=[2*a*b/(a+b),Math.sqrt(a*b),(a+b)/2],X=x=>75+72*x;
    ["调和","几何","算术"].forEach((v,i)=>{const y=56+58*i;g.text(60,y+4,v,"end");g.line(X(0),y,X(5.5),y);g.dot(X(means[i]),y,[g.colors.warn,g.colors.teal,g.colors.accent][i],6);});
    annotate(g,math("a="+a+",\\quad b="+b),math("H\\le G\\le A"));
    return "三种平均依次为 "+math(means.map(i=>fmt(i)).join(",\\;"))+"。"+(a===b?"两数相等，三者重合。":"两数不相等，两道不等式都是严格的。");
  });
  C.symmetry=model("在对称位置读取函数值","转动观察位置，比较正弦的对称点和相隔一周期的点。","角度的十二分之圆周数",0,12,2,(g,n)=>{
    const a=n*Math.PI/6,p=plane(g,-2*Math.PI,4*Math.PI,-1.25,1.25);
    p.trace(Math.sin);[-a,a,a+2*Math.PI].forEach((x,i)=>p.point(x,Math.sin(x),[g.colors.warn,g.colors.teal,g.colors.teal][i]));
    annotate(g,math("f(x)=\\sin x"),math("x="+n+"\\pi/6"));
    return "对称位置满足 "+math("\\sin(-x)=-\\sin x")+"；再向右移 "+math("2\\pi")+" 时，高度不变，约为 "+math(fmt(Math.sin(a)))+"。";
  });
  C.order=model("同一小输入的不同消失速度","把正输入缩小一个数量级，同时追踪一次量与二次量的比。","十进缩小次数",0,8,2,(g,n)=>{
    const X=i=>65+23*i;
    for(const [y,k,label] of [[71,n,"x"],[143,2*n,"x^2"]]){g.text(51,y+5,math(label),"end");g.line(X(0),y,X(16),y);g.dot(X(k),y,g.colors.accent,6);g.text(X(k),y-12,math("10^{-"+k+"}"));}
    g.text(248,203,"对数刻度向右，数值每格缩小十倍");
    return "这里 "+math("x=10^{-"+n+"}")+"，比值 "+math("x^2/x=x")+" 趋于零，故 "+math("x^2=o(x)")+"。";
  });
  C.chord=model("在弦与切线之间比较斜率","右端点移动时，找出抛物线上切线与弦平行的位置。","右端横坐标的十分位",5,20,12,(g,n)=>{
    const b=n/10,c=b/2,p=plane(g,-0.1,2.15,-0.5,4.3);
    p.trace(x=>x*x,0,2.05);p.line(0,0,b,b*b,g.colors.warn);
    const lo=Math.max(0,c-0.4),hi=Math.min(2.05,c+0.4);
    p.line(lo,c*c+2*c*(lo-c),hi,c*c+2*c*(hi-c),g.colors.teal);p.point(c,c*c,g.colors.teal);
    annotate(g,math("f(x)=x^2"),math("\\xi="+fmt(c)));
    return "弦斜率为 "+math("("+fmt(b)+"^2-0)/"+fmt(b)+"="+fmt(b))+"。在 "+math("\\xi="+fmt(c))+" 处，切线斜率 "+math("2\\xi")+" 与之相等。";
  });
  C.newton=model("用切线猜下一次根的位置","从同一初值迭代，比较相邻猜测与正根的位置；数值小数显示使用近似值。","当前迭代轮数",0,4,1,(g,n)=>{
    let a=2,error=2-Math.SQRT2;
    for(let i=0;i<n;i++){error=error*error/(2*a);a=(a+2/a)/2;}
    const b=(a+2/a)/2,nextError=error*error/(2*a);
    const p=plane(g,1,2.08,-0.95,2.45);p.trace(x=>x*x-2);
    p.trace(x=>a*a-2+2*a*(x-a),1,2.08,g.colors.teal,2);p.point(a,a*a-2,g.colors.warn);p.point(b,0,g.colors.teal);
    annotate(g,math("x_k\\approx"+fmt(a,8)),math("x_{k+1}\\approx"+fmt(b,8)));
    return "在 "+math("x_k")+" 作切线，它与横轴交于 "+math("x_{k+1}=(x_k+2/x_k)/2")+"。本步新值与 "+math("\\sqrt2")+" 的距离约为 "+math(nextError.toExponential(1).replace(/e([+-]?\d+)/,"\\times10^{$1}"))+"。";
  });
  C.arc=model("用内接折线追踪四分之一圆","增加分段，用弦代替曲线的小弧，再比较整条折线的长度。","圆弧的等分数",1,16,3,(g,n)=>{
    const X=x=>134+150*x,Y=y=>188-150*y;
    const coords=k=>[X(Math.cos(k)),Y(Math.sin(k))];const curve=[];
    for(let j=0;j<=100;j++)curve.push(coords(j*Math.PI/200));
    g.path(curve,g.colors.teal,3);
    const poly=Array.from({length:n+1},(_,i)=>coords(i*Math.PI/(2*n)));g.path(poly,g.colors.accent,1.8);
    poly.forEach(([x,y])=>g.dot(x,y,g.colors.accent,3.2));
    annotate(g,"半径为一的圆弧",math("L_n="+fmt(2*n*Math.sin(Math.PI/(4*n)),5)));
    return "每条弦的长度为 "+math("2\\sin(\\pi/(4n))")+"。"+math(n)+" 条弦的和约为 "+math(fmt(2*n*Math.sin(Math.PI/(4*n)),6))+"，逼近圆弧长 "+math("\\pi/2")+"。";
  });
  C.curvature=model("放大半径，观察等长弧段的转角","两条半径夹出的弧段长固定为一，改变圆的半径，读出切向转角。","圆的半径",1,6,2,(g,n)=>{
    const cx=220,cy=115,r=28+11*n;const circ=[];
    for(let i=0;i<=120;i++){const t=2*Math.PI*i/120;circ.push([cx+r*Math.cos(t),cy-r*Math.sin(t)]);}
    g.path(circ,g.colors.pale,2);const arc=[];
    for(let i=0;i<=40;i++){const t=i/(40*n);arc.push([cx+r*Math.cos(t),cy-r*Math.sin(t)]);}
    g.path(arc,g.colors.accent,4);[arc[0],arc[arc.length-1]].forEach(([x,y])=>{g.line(cx,cy,x,y,g.colors.teal,true);g.dot(x,y,g.colors.accent);});
    g.dot(cx,cy,g.colors.ink,3);annotate(g,math("R="+n),math("\\Delta s=1"));
    return "圆上 "+math("\\Delta\\theta=\\Delta s/R=1/"+n)+" 弧度，同一点的曲率也是 "+math("\\kappa=1/"+n)+"。";
  });
  C.quad=model("同一条曲线上的两种求积估计","改变等宽小段数，看梯形和二次插值给出的估计怎样变化。","相邻节点的半组数",1,10,2,(g,k)=>{
    const n=2*k,p=plane(g,0,1.03,0,1.08),f=x=>x**4,pts=[];
    let trap=0,simp=0;
    for(let i=0;i<=n;i++){const x=i/n,y=f(x);
      pts.push([p.X(x),p.Y(y)]);p.line(x,0,x,y,g.colors.pale);
      trap+=(i===0||i===n?0.5:1)*y/n;simp+=(i===0||i===n?1:i%2===0?2:4)*y/(3*n);}
    p.trace(f);g.path(pts,g.colors.teal,1.7);pts.forEach(([x,y])=>g.dot(x,y,g.colors.teal,2.5));
    annotate(g,math("T="+fmt(trap,6)),math("S="+fmt(simp,6)));
    return "对 "+math("\\int_0^1x^4\\,dx=1/5")+"，"+math(n)+" 个小区间给出的梯形误差约 "+math(fmt(trap-0.2,7))+"，辛普森误差约 "+math(fmt(simp-0.2,7))+"。";
  });
  C.accumulate=model("让积分上限沿曲线移动","观察从零到动点的有符号面积，比较面积函数的变化率与端点高度。","上限的十分位",-15,15,8,(g,n)=>{
    const b=n/10,p=plane(g,-1.6,1.6,-1.7,1.7);
    g.path([[p.X(0),p.Y(0)],[p.X(b),p.Y(0)],[p.X(b),p.Y(b)]],g.colors.pale,0.7,true,g.colors.pale);
    p.trace(x=>x);p.point(b,b,g.colors.warn);
    annotate(g,math("F(b)=\\int_0^b t\\,dt"),math("b="+fmt(b)));
    return "积分值 "+math("F(b)=b^2/2="+fmt(b*b/2))+"，变化率为端点高度 "+math("F'(b)=b="+fmt(b))+"。向左积分时，区间方向也随之反转。";
  });
  C.oscillate=model("半周期尾项怎样交替抵消？","累计等长的正负半波，观察不带绝对值和带绝对值时总量的差异。","累计的半周期数",1,14,4,(g,n)=>{
    const p=plane(g,Math.PI,15*Math.PI,-0.27,0.27);
    p.trace(x=>Math.sin(x)/x,Math.PI,15*Math.PI,g.colors.muted,1.7);
    p.trace(x=>Math.sin(x)/x,Math.PI,(n+1)*Math.PI,g.colors.accent,2.9);p.line((n+1)*Math.PI,-0.22,(n+1)*Math.PI,0.22,g.colors.teal,true);
    let sum=0,abs=0;const dx=Math.PI/96;for(let j=0;j<96*n;j++){const x=Math.PI+(j+0.5)*dx,v=Math.sin(x)/x*dx;sum+=v;abs+=Math.abs(v);}
    annotate(g,"从第一个正零点开始",math("f(x)=\\sin(x)/x"));
    return "截在 "+math((n+1)+"\\pi")+"，有符号积分约为 "+math(fmt(sum,4))+"，绝对值积分约为 "+math(fmt(abs,4))+"。后者的各半周期贡献均正。";
  });
  C.pv=model("同步与不同步截断是否给出同一值？","左边挖去固定宽度，改变右边挖去的倍数，比较抵消后的总值。","右侧挖去宽度的倍数",1,12,1,(g,n)=>{
    const p=plane(g,-1,1,-5,5),d=0.04;
    g.rect(p.X(-d),p.Y(5),p.X(n*d)-p.X(-d),p.Y(-5)-p.Y(5),g.colors.pale);
    p.trace(x=>1/x,-1,-d,g.colors.accent);p.trace(x=>1/x,n*d,1,g.colors.teal);p.line(-d,-5,-d,5,g.colors.muted,true);p.line(n*d,-5,n*d,5,g.colors.muted,true);
    annotate(g,math("f(x)=1/x"),math("\\delta_R="+n+"\\delta_L"));
    return "左右分别截去 "+math("\\delta")+" 与 "+math(n+"\\delta")+"，剩余两段的积分之和恒为 "+math("-\\log("+n+")")+"。只有同步截断给出这里的柯西主值零。";
  });
  C.sumRule=model("让导数法则在一个点上接受检验","改变取样位置，比较两个因子的变化及其乘积的变化。","取样坐标的十分位",-12,12,6,(g,n)=>{
    const x=n/10,p=plane(g,-1.35,1.35,-2.7,2.7);
    p.trace(t=>t,-1.35,1.35,g.colors.muted);p.trace(t=>t*t,-1.35,1.35,g.colors.teal);p.trace(t=>t**3,-1.35,1.35,g.colors.accent);
    p.point(x,x,g.colors.muted,4);p.point(x,x*x,g.colors.teal,4);p.point(x,x**3,g.colors.accent,4);
    annotate(g,math("u=x,\\;v=x^2"),math("x="+fmt(x)));
    return "两因子的乘积为 "+math("uv=x^3")+"。两部分导数贡献分别为 "+math("u'v="+fmt(x*x))+" 与 "+math("uv'="+fmt(2*x*x))+"，合起来为 "+math(fmt(3*x*x))+"。";
  });
  C.rational=model("把同一有理式拆成两个简单分式","移动取样点，观察两个分式的值如何合成原来的高度。","取样点的十分位",2,20,7,(g,n)=>{
    const x=n/10,p=plane(g,0.1,2.1,-1.25,5.25);
    const a=t=>1/t,b=t=>-1/(t+1),f=t=>a(t)+b(t);
    p.trace(a,0.1,2.1,g.colors.accent);p.trace(b,0.1,2.1,g.colors.teal);p.trace(f,0.1,2.1,g.colors.warn);
    [a,b,f].forEach((fn,i)=>p.point(x,fn(x),[g.colors.accent,g.colors.teal,g.colors.warn][i]));
    annotate(g,math("x="+fmt(x)),math("\\frac{1}{x(x+1)}=\\frac1x-\\frac1{x+1}"));
    return "这个分解在 "+math("x\\ne0,-1")+" 上成立。此刻两分式值约为 "+math(fmt(a(x)))+" 与 "+math(fmt(b(x)))+"，合成 "+math(fmt(f(x)))+"。";
  });
  C.interpolation=model("加入节点后比较插值与原曲线","在固定区间用等距节点插值，改变次数，比较节点之间的曲线。","插值次数",1,8,2,(g,k)=>{
    const p=plane(g,-1.05,1.05,-0.3,1.2),f=x=>1/(1+5*x*x),xs=Array.from({length:k+1},(_,i)=>-1+2*i/k);
    function value(x){return xs.reduce((total,xi,i)=>total+f(xi)*xs.reduce((prod,xj,j)=>j===i?prod:prod*(x-xj)/(xi-xj),1),0);}
    p.trace(f,-1,1,g.colors.ink);p.trace(value,-1,1,g.colors.accent);xs.forEach(x=>p.point(x,f(x),g.colors.teal,4));
    annotate(g,math("f(x)=1/(1+5x^2)"),math("\\deg P\\le "+k));
    return "这 "+math(k+1)+" 个相异节点唯一确定次数不超过 "+math(k)+" 的插值多项式。节点上误差为零；在 "+math("x=0.4")+" 处误差约为 "+math(fmt(Math.abs(value(0.4)-f(0.4)),5))+"。";
  });
  C.cartesian=model("两张名单怎样组成有序对？","增加第二个集合的元素，检查固定第一坐标的一整列怎样增长。","第二集合的元素个数",1,5,3,(g,n)=>{
    for(let i=1;i<=3;i++){g.text(85+110*i,210,math(i));for(let j=1;j<=n;j++)g.dot(85+110*i,190-30*j,g.colors.accent,5);}
    for(let j=1;j<=5;j++)g.text(125,195-30*j,math(j),"end",j<=n?g.colors.ink:g.colors.muted);
    annotate(g,"",math("|A\\times B|="+3*n));
    return "第一坐标有三种、第二坐标有 "+math(n)+" 种选择，所以不同有序对共有 "+math("3\\cdot"+n+"="+3*n)+" 个。";
  });
  C.triangle=model("两段位移的总长度和净位移","第一步固定向右，第二步允许向左，把净位移的绝对值和总路程对照。","第二步的有向长度",-5,5,-2,(g,n)=>{
    const X=x=>150+38*x;
    for(const [y,a,b,c] of [[62,0,3,g.colors.accent],[112,3,3+n,g.colors.teal],[163,0,3+n,g.colors.warn]]){g.line(X(a),y,X(b),y,c);g.dot(X(a),y,c,4);g.dot(X(b),y,c,6);}
    annotate(g,math("|3+"+(n<0?"("+n+")":n)+"|="+Math.abs(3+n)),math("|3|+|"+n+"|="+(3+Math.abs(n))));
    return "两步折返会抵消一部分位移。此时净位移绝对值为 "+math(Math.abs(3+n))+"，总路程为 "+math(3+Math.abs(n))+"。";
  });

  C.cauchy=model("把一段尾项一起圈进误差范围","把尾部起点往后移，比较相邻项及相隔较远的尾项差。","尾部起点",1,14,3,(g,n)=>{
    const p=plane(g,0,21,-1.05,1.05),v=k=>(k%2?-1:1)/k;
    g.rect(p.X(n),p.Y(1/n),p.X(21)-p.X(n),p.Y(-1/n)-p.Y(1/n),g.colors.pale);
    for(let k=1;k<=20;k++)p.point(k,v(k),k<n?g.colors.muted:g.colors.accent,4);
    p.line(n,v(n),n+3,v(n+3),g.colors.teal,true);annotate(g,math("a_k=(-1)^k/k"),math("p,q\\ge "+n));
    return "任选 "+math("p,q\\ge "+n)+"，有 "+math("|a_p-a_q|\\le1/p+1/q\\le2/"+n)+"。起点移得越远，所有尾项的距离上界就越小。";
  });
  C.subseq=model("从交错序列抽取不同的子列","延长两种取样方法，比较这两条子列逼近的高度。","每条子列的项数",1,9,3,(g,n)=>{
    const p=plane(g,0,20,-1.8,1.8),v=k=>(k%2?-1:1)*(1+1/(k+1));
    p.line(0,1,20,1,g.colors.teal,true);p.line(0,-1,20,-1,g.colors.warn,true);
    for(let k=1;k<=18;k++)p.point(k,v(k),k>2*n?g.colors.pale:k%2?g.colors.warn:g.colors.teal,k<=2*n?4.5:3);
    annotate(g,"绿色为偶数项，红色为奇数项",math("k\\le "+(2*n)));
    return "偶数子列趋于 "+math(1)+"，奇数子列趋于 "+math(-1)+"。母数列有界，因而有收敛子列，但它本身不收敛。";
  });
  C.digits=model("逐位确定一个小数","读入更多十进制数字，观察仍有可能包含目标数的区间。","已确定的小数位",0,8,2,(g,n)=>{
    const q=10**n,l=Math.floor(Math.SQRT2*q)/q,r=l+1/q;
    g.text(58,46,"已经确定的前缀","start");g.text(253,90,math(l.toFixed(n)));
    g.line(59,145,464,145,g.colors.accent);g.dot(59,145,g.colors.accent);g.dot(464,145,g.colors.accent);g.dot(464,145,"white",2.5);
    g.dot(59+405*(Math.SQRT2-l)/(r-l),145,g.colors.teal,5.5);
    g.text(59,180,math(l.toFixed(n)),"start");g.text(464,180,math(r.toFixed(n)),"end");
    annotate(g,"每一步都放大当前区间",math("r-l=10^{-"+n+"}"));
    return "这些位数把 "+math("\\sqrt2")+" 限在 "+math("["+l.toFixed(n)+","+r.toFixed(n)+")")+"。每多确定一位，候选区间长度缩小十倍。";
  });
  C.fibonacci=model("并排堆出相邻两项","把目前的两根条相接，观察下一项怎样由前两项共同决定。","后一个数的项号",2,12,4,(g,n)=>{
    let a=1,b=1;for(let k=2;k<n;k++)[a,b]=[b,a+b];const X=x=>100+340*x/(a+b);
    for(const [y,v,label,col] of [[55,a,"F_{n-1}",g.colors.accent],[104,b,"F_n",g.colors.teal]]){g.text(88,y+7,math(label),"end");g.rect(X(0),y-8,X(v)-X(0),20,col);}
    g.text(88,164,math("F_{n+1}"),"end");g.rect(X(0),147,X(a)-X(0),20,g.colors.accent);g.rect(X(a),147,X(a+b)-X(a),20,g.colors.teal);
    annotate(g,math("n="+n),math(a+"+"+b+"="+(a+b)));
    return "当前前后两项是 "+math(a)+" 和 "+math(b)+"。把它们相加就得到第 "+math(n+1)+" 项 "+math(a+b)+"，下一轮用后两项继续。";
  });
  C.jump=model("调整台阶右侧的高度","固定左极限为零，右半支整体抬起或下压，观察跃度及其符号。","右侧高度",-3,3,2,(g,n)=>{
    const p=plane(g,-1,1,-3.5,3.5);
    p.line(-1,0,0,0,g.colors.accent);p.point(0,0,g.colors.accent,6);p.point(0,0,"white",3.6);
    p.line(0,n,1,n,g.colors.teal);p.point(0,n,g.colors.teal);
    annotate(g,math("f(0-)=0"),math("f(0+)="+n));
    return n?"从左往右移动，函数的跃度为 "+math(n+"-0="+n)+"。只改原点处一个值不会改变两侧极限。":"两侧都趋零，当前台阶已经消失，原点连续。";
  });
  C.fixed=model("寻找曲线与对角线的交点","移动自映射的纵截距，检查交点是否仍落在原来的闭区间内。","偏移量的十分位",0,5,2,(g,n)=>{
    const b=n/10,p=plane(g,0,1,0,1),f=x=>x/2+b,t=2*b;
    p.trace(x=>x,0,1,g.colors.muted);p.trace(f,0,1,g.colors.accent);p.point(t,t,g.colors.teal,6);
    annotate(g,math("f(x)=x/2+"+fmt(b)),math("c="+fmt(t)));
    return "这个函数将 "+math("[0,1]")+" 映回自身。绿色交点的坐标满足 "+math("c=c/2+"+fmt(b))+"，所以 "+math("f(c)=c")+"。";
  });
  C.asymptote=model("到直线的竖直距离怎样变化？","沿曲线向右移动取样点，比较它与候选斜渐近线的差。","取样位置",1,12,3,(g,n)=>{
    const p=plane(g,1,12,0,14);p.trace(x=>x+1/x,1,12);p.trace(x=>x,1,12,g.colors.teal);
    p.line(n,n,n,n+1/n,g.colors.warn);p.point(n,n+1/n,g.colors.warn,5);
    annotate(g,math("f(x)=x+1/x"),math("y=x"));
    return "在 "+math("x="+n)+" 处，纵向差为 "+math("1/"+n)+"，点到直线的垂直距离为 "+math("1/("+n+"\\sqrt2)")+"。二者都趋于零。";
  });
  C.implicit=model("沿圆周观察隐式斜率","让点绕圆周移动，比较隐式求导得到的方向和切线的真实方向。","角度的二十四分之圆周数",0,24,3,(g,n)=>{
    const t=n*Math.PI/12,x=Math.cos(t),y=Math.sin(t),cx=257,cy=116,R=79,P=(u,v)=>[cx+R*u,cy-R*v];
    const circle=Array.from({length:81},(_,i)=>P(Math.cos(i*Math.PI/40),Math.sin(i*Math.PI/40)));
    g.path(circle,g.colors.accent);const [xx,yy]=P(x,y);g.line(...P(x-0.44*y,y+0.44*x),...P(x+0.44*y,y-0.44*x),g.colors.teal);g.dot(xx,yy,g.colors.warn,5);
    annotate(g,math("x^2+y^2=1"),math("t="+n+"\\pi/12"));
    return Math.abs(y)<1e-8?"此点的切线竖直，不能把这一方向写成有限的 "+math("dy/dx")+"。":"沿圆有 "+math("2x+2yy'=0")+"，当前点的斜率 "+math("y'=-x/y\\approx"+fmt(-x/y))+"。";
  });
  C.gauss=model("移动两个对称求积节点","权重各固定为一，检查二次矩的误差在哪个节点位置消失。","节点位置序号",1,9,5,(g,n)=>{
    const candidates=[0.13,0.25,0.4,0.5,1/Math.sqrt(3),0.66,0.75,0.85,0.96],a=candidates[n-1];
    const p=plane(g,-1,1,0,1.2);p.trace(x=>x*x);
    [-a,a].forEach(x=>{p.line(x,0,x,x*x,g.colors.teal,true);p.point(x,x*x,g.colors.teal);});
    annotate(g,math("f(x)=x^2"),math("Q=2a^2\\approx"+fmt(2*a*a,5)));
    return n===5?"当 "+math("a=1/\\sqrt3")+" 时，二次矩恰为 "+math("2/3")+"；对称性已使奇次矩正确，两点公式由此三次精确。":"当前 "+math("a\\approx"+fmt(a))+"。真积分为 "+math("2/3")+"，两点估计与它的绝对误差约为 "+math(fmt(Math.abs(2*a*a-2/3),5))+"。";
  });
  C.hyperbolic=model("比较指数构成的两条曲线","在同一参数位置读取双曲余弦和双曲正弦，检查平方差。","参数的十分位",-16,16,6,(g,n)=>{
    const t=n/10,p=plane(g,-1.7,1.7,-3,3);p.trace(Math.cosh,-1.7,1.7,g.colors.accent);p.trace(Math.sinh,-1.7,1.7,g.colors.teal);
    p.point(t,Math.cosh(t),g.colors.accent);p.point(t,Math.sinh(t),g.colors.teal);
    annotate(g,math("\\cosh t\\approx"+fmt(Math.cosh(t))),math("\\sinh t\\approx"+fmt(Math.sinh(t))));
    return "在 "+math("t="+fmt(t))+" 处，两数的平方差仍等于 "+math("\\cosh^2t-\\sinh^2t=1")+"。";
  });
  C.correct=model("逐点试验四舍五入的绝对误差","增加用于近似圆周率的小数位数，用误差上界估计准确程度。","保留的小数位数",0,7,2,(g,n)=>{
    const a=Number(Math.PI.toFixed(n)),bound=0.5/10**n,err=Math.abs(a-Math.PI),X=x=>60+395*x;
    g.text(56,52,"误差占本位舍入界的比例","start");g.line(X(0),111,X(1),111);g.dot(X(err/bound),111,g.colors.accent,7);
    g.text(X(0),146,math("0"));g.text(X(1),146,math("1"));annotate(g,math("\\tilde a="+a.toFixed(n)),math("B=0.5\\cdot10^{-"+n+"}"));
    return "绝对误差 "+math("|\\pi-\\tilde a|")+" 约为本次舍入上界的 "+math(fmt(100*err/bound,1)+"\\%")+"。没有准确值时仍可使用舍入界 "+math("B")+"。";
  });
  C.logic=model("把集合命题逐个代入全集","选择有限全集里的一个整数，检查两个命题的真值和由它们构成的复合条件。","被检验的整数",0,12,4,(g,n)=>{
    const s=n%2===0,t=n%3===0;
    for(const [i,label,v] of [[0,"2\\mid x",s],[1,"3\\mid x",t],[2,"2\\mid x\\;\\land\\;3\\mid x",s&&t],[3,"2\\mid x\\;\\lor\\;3\\mid x",s||t]]){const y=45+46*i;g.text(235,y+5,math(label),"end");g.dot(287,y,v?g.colors.teal:g.colors.pale,7);g.text(310,y+5,v?"真":"假","start");}
    return "在全集 "+math("\\{0,1,\\ldots,12\\}")+" 中，取 "+math("x="+n)+"。条件取反就是补集的成员资格；同时成立对应交集，至少一个成立对应并集。";
  });
  C.dirichlet=model("微小平移会改变函数值吗？","从有理位置出发，交替选择有理或无理的小偏移。","测试的偏移",1,8,2,(g,n)=>{
    const isRat=n%2===1,den=Math.ceil(n/2),a=(isRat?1:Math.SQRT2)/10**den;
    g.text(120,48,"出发位置");g.text(408,48,"移动后位置");
    g.dot(120,104,g.colors.accent,8);g.dot(408,104,isRat?g.colors.accent:g.colors.warn,8);
    g.line(145,104,378,104,g.colors.teal);g.text(260,80,math((isRat?"1":"\\sqrt2")+"/10^{"+den+"}"));
    g.text(120,149,math("D(0)=1"));g.text(408,149,math("D(h)="+(isRat?1:0)));
    annotate(g,math("h\\approx"+fmt(a,7)),isRat?"此次偏移为有理数":"此次偏移为无理数");
    return isRat?"有理数相加仍有理，且有理平移也保持无理性。此次偏移为狄利克雷函数的一个周期。":"从零到这个无理数，函数值由一变零。这一个反例已说明该偏移不是周期。";
  });
  C.uniform=model("同一小步在不同位置有多大影响？","保持横向间距不变，把一对点移向右侧，比较平方函数在两点的差。","较左点的位置",0,12,2,(g,n)=>{
    const h=0.25,p=plane(g,0,13,0,161);p.trace(x=>x*x,0,12.5);
    p.point(n,n*n,g.colors.teal);p.point(n+h,(n+h)**2,g.colors.warn);
    p.line(n+h,n*n,n+h,(n+h)**2,g.colors.warn,true);
    annotate(g,math("\\Delta x=1/4"),math("\\Delta f="+fmt((n+h)**2-n*n)));
    return "同一横向小步造成的变化为 "+math("2x\\Delta x+(\\Delta x)^2")+"。在固定闭区间，可以用其右端给出统一上界；在整个正半轴，固定正步长的变化量无上界。";
  });
  C.derivatives=model("逐阶求导时哪些项会消失？","从同一五次多项式出发，切换求导阶数，同时比较形状与系数。","求导阶数",0,6,2,(g,n)=>{
    const p=plane(g,-1.2,1.2,-1.2,1.2),power=5-n;let factor=1;for(let i=0;i<n;i++)factor*=5-i;
    if(power<0)p.trace(()=>0);else p.trace(x=>x**power,-1,1,g.colors.accent,2.8);
    const form=factor===0?"0":power===0?String(factor):(factor===1?"":factor)+"x"+(power===1?"":"^{"+power+"}");
    annotate(g,math("f=x^5"),math("f^{("+n+")}(x)="+form));
    return factor===0?"多项式次数为五，第六阶导数恒为零。":"每求导一次降一次幂，当前系数为 "+math(factor)+"。图中纵向已除以该系数，便于比较各阶形状。";
  });
  C.change=model("比较同一积分的两种坐标","令新变量为平方，改变原积分的上限，检查代换后的区间和面积。","原上限的十分位",1,15,8,(g,n)=>{
    const b=n/10,p=plane(g,0,1.6,0,3.2);
    g.path([[p.X(0),p.Y(0)],[p.X(b),p.Y(0)],[p.X(b),p.Y(2*b)]],g.colors.pale,1,true,g.colors.pale);
    p.trace(x=>2*x,0,1.5);p.point(b,2*b,g.colors.teal);
    annotate(g,math("u=x^2"),math("u(b)="+fmt(b*b)));
    return "原积分 "+math("\\int_0^b2x\\,dx")+" 在 "+math("u=x^2")+" 下化为 "+math("\\int_0^{b^2}1\\,du")+"，两个值均为 "+math(fmt(b*b))+"。反向代换可从后一个表达式恢复前者。";
  });
  C.parts=model("把矩形分成两个积分","移动右端点，比较函数图像下方的面积与上方剩余面积，检查分部积分的边界项。","右端的十分位",1,18,9,(g,n)=>{
    const b=n/10,p=plane(g,0,1.9,0,3.5);const x0=p.X(0),x1=p.X(b),y0=p.Y(0),y1=p.Y(b*b);
    g.rect(x0,y1,x1-x0,y0-y1,g.colors.pale);const shape=[[x0,y0]];
    for(let i=0;i<=65;i++){const x=b*i/65;shape.push([p.X(x),p.Y(x*x)]);}shape.push([x1,y0]);
    g.path(shape,g.colors.teal,1,true,"#a6cdc7");p.trace(x=>x*x,0,b);annotate(g,math("v=x^2,\\quad u=x"),math("uv\\big|_0^b="+fmt(b**3)));
    return "绿色面积 "+math("\\int_0^b v\\,du=b^3/3")+"，其余面积 "+math("\\int_0^b u\\,dv=2b^3/3")+"。二者之和是边界项 "+math("b^3="+fmt(b**3))+"。";
  });
  C.ortho=model("从正交函数中加入一份常数","在对称区间积分，比较常数函数与一条斜线的内积是否为零。","常数项的十分位",-10,10,0,(g,n)=>{
    const a=n/10,p=plane(g,-1,1,-2.1,2.1);p.trace(x=>x+a,-1,1,g.colors.accent);p.trace(()=>1,-1,1,g.colors.teal);
    annotate(g,math("f=1,\\quad g=x+c"),math("c="+fmt(a)));
    return "单位权下的内积为 "+math("\\int_{-1}^1(x+c)\\,dx=2c="+fmt(2*a))+"。"+(n===0?"奇函数的有符号面积相互抵消，所以正交。":"常数项破坏抵消，两个函数不正交。");
  });
  C.inflection=model("切线两侧的弯曲方向会改变吗？","从左向右移动切点，观察三次曲线同它的切线的位置关系。","取点的十分位",-10,10,-4,(g,n)=>{
    const a=n/10,p=plane(g,-1.45,1.45,-2.2,2.2);
    p.trace(x=>x**3);p.trace(x=>a**3+3*a*a*(x-a),-1.45,1.45,g.colors.teal,2);p.point(a,a**3,g.colors.warn);
    annotate(g,math("f=x^3"),math("f''(a)="+fmt(6*a)));
    return n===0?"原点处二阶导数为零，且左右两侧二阶导数异号，凹凸方向发生改变。同时它也是一个没有极值的驻点。":"当前切点的二阶导数为 "+math(fmt(6*a))+"。越过原点后符号改变，曲线由一侧弯向另一侧。";
  });

  C.rolle=model("同高端点之间找水平切线","移动右端点，连同曲线一起改变，观察水平切线是否仍落在两端之间。","右端横坐标的十分位",4,20,12,(g,n)=>{
    const b=n/10,c=b/2,p=plane(g,0,2.1,-0.12,1.15),f=x=>x*(b-x);
    p.trace(f,0,b);p.line(0,0,b,0,g.colors.muted,true);
    p.line(c-b/5,f(c),c+b/5,f(c),g.colors.teal);p.point(0,0,g.colors.warn);p.point(b,0,g.colors.warn);p.point(c,f(c),g.colors.teal);
    annotate(g,math("f(x)=x(b-x)"),math("b="+fmt(b)));
    return "两端同高 "+math("f(0)=f(b)=0")+"。在内点 "+math("\\xi=b/2="+fmt(c))+" 处，"+math("f'(\\xi)=b-2\\xi=0")+"。";
  });
  C.constant=model("平移一条处处水平的曲线","改变共同高度，比较图上两个取样位置的函数值与导数。","曲线高度",-3,3,1,(g,n)=>{
    const p=plane(g,-1.5,1.5,-3.5,3.5);p.trace(()=>n,-1.5,1.5,g.colors.accent);p.point(-1,n,g.colors.teal);p.point(1,n,g.colors.warn);
    annotate(g,math("f'(x)=0"),math("f(-1)=f(1)="+n));
    return "两个点的高度差为零。一般地，对区间内任意两点用中值定理，导数处处为零就迫使函数值相同；共同高度可以是任意常数。";
  });
  C.stolz=model("比较相邻增量的比与总量的比","增加自然数的平方和，同时用两种比值估计它的三次增长系数。","末项指标",1,24,5,(g,n)=>{
    const p=plane(g,0,25,0.26,1.03),ratio=k=>(k+1)*(2*k+1)/(6*k*k),increment=k=>(k+1)**2/(3*k*k+3*k+1);
    p.line(0,1/3,25,1/3,g.colors.muted,true);
    for(let k=1;k<=n;k++){p.point(k,ratio(k),g.colors.accent,3.5);p.point(k,increment(k),g.colors.teal,3.5);}
    annotate(g,math("a_n=\\sum_{k=1}^{n}k^2"),math("b_n=n^3"));
    return "绿色增量比 "+math("(a_{n+1}-a_n)/(b_{n+1}-b_n)\\approx"+fmt(increment(n),5))+" 趋向三分之一；紫色总量比 "+math("a_n/b_n\\approx"+fmt(ratio(n),5))+" 也有相同极限。";
  });
  const diagonalDigit=(i,j)=>(3*i+j+2)%8+1;
  C.diagonal=model("沿名单对角线制造漏项","点任意行号，查看避开该行以及此前各行的新数。对角线上的原数字也可以修改。","已避开的行数",1,6,3,(g,n,_choice,values)=>{
    const rows=6, X=j=>127+49*j, Y=i=>38+24*i;
    const digit=(i,j)=>i===j?values["digit"+i]:diagonalDigit(i,j),chosen=[];
    for(let i=0;i<rows;i++){g.text(94,Y(i),math("r_{"+(i+1)+"}"),"end");for(let j=0;j<rows;j++){
      const d=digit(i,j),marked=i===j&&i<n;if(marked)g.rect(X(j)-13,Y(i)-15,26,21,g.colors.pale);
      g.text(X(j),Y(i),math(d),"middle",marked?g.colors.warn:g.colors.ink);
      if(i===j)g.editor(X(j)-13,Y(i)-15,26,21,"digit"+i,"修改第 "+(i+1)+" 行的对角数字");}
      g.hotspot(62,Y(i)-16,38,22,String(i+1),"生成前 "+(i+1)+" 位");
      if(i<n)chosen.push(digit(i,i)===1?2:1);}
    g.text(55,216,"新数前缀","start");g.text(292,216,math("0."+chosen.join("")+"\\ldots"),"middle",g.colors.teal);
    return "新数与前 "+math(n)+" 行分别在各自的对角位不同。若名单无穷，对每一行都这样改一位，只取数字一或二可避开小数双重表示，新数就不在名单里。";
  });
  C.diagonal.parameters=Array.from({length:6},(_,i)=>({key:"digit"+i,label:"第 "+(i+1)+" 行的对角数字",min:0,max:9,step:1,start:diagonalDigit(i,i)}));
  C.diagonal.pick=key=>({n:Number(key)});
  C.onesided=model("尖点两边给出相同的差商吗？","移动靠近原点的第二个取样点，比较左右两侧割线的斜率。","横坐标的十分位",-12,12,4,(g,n)=>{
    const p=plane(g,-1.4,1.4,-0.2,1.5),h=n/10;p.trace(Math.abs);p.point(0,0,g.colors.ink);p.point(h,Math.abs(h),g.colors.warn);
    if(h!==0)p.line(0,0,h,Math.abs(h),g.colors.teal);
    annotate(g,math("f(x)=|x|"),math("h="+fmt(h)));
    return n===0?"差商在零步长处没有定义。左导数为负一、右导数为一，故双侧导数不存在。":"此时差商 "+math("|h|/h="+Math.sign(h))+"，在同一侧继续缩小步长也保持这个数值。";
  });
  C.reciprocal=model("沿对数与指数曲线比较逆方向斜率","固定互为反函数的一对曲线，改变同一对坐标，用斜率乘积检查反函数求导公式。","原点横坐标的十分位",-5,10,4,(g,n)=>{
    const a=n/10,b=Math.exp(a),p=plane(g,-0.7,3,-0.7,3);p.trace(Math.exp,-0.7,1.1,g.colors.accent);p.trace(Math.log,0.2,3,g.colors.teal);p.trace(x=>x,-0.7,3,g.colors.muted,1);
    p.point(a,b,g.colors.accent);p.point(b,a,g.colors.teal);
    annotate(g,math("y=e^x"),math("x=\\ln y"));
    return "指数曲线在 "+math("x="+fmt(a))+" 处的斜率约为 "+math(fmt(b))+"，对数曲线在相应像点的斜率约为 "+math(fmt(1/b))+"。两者乘积为一。";
  });
  C.logDerivative=model("底数和指数同时变化的切线","移动切点，比较对数求导得到的斜率和幂指函数的切线。","正横坐标的十分位",2,18,10,(g,n)=>{
    const a=n/10,f=x=>x**x,m=f(a)*(1+Math.log(a)),p=plane(g,0.1,1.85,0,3.4);
    p.trace(f,.11,1.85);p.trace(x=>f(a)+m*(x-a),Math.max(.11,a-.32),Math.min(1.85,a+.32),g.colors.teal,2);p.point(a,f(a),g.colors.warn);
    annotate(g,math("y=x^x"),math("a="+fmt(a)));
    return "从 "+math("\\ln y=x\\ln x")+" 得到 "+math("y'=x^x(1+\\ln x)")+"。此刻切线斜率约为 "+math(fmt(m))+"，在 "+math("x=e^{-1}")+" 处符号改变。";
  });
  C.conjugate=model("比较线性分母项与二次分母项","在没有极点的正半轴上移动取样点，比较两项叠加后的高度。","取样横坐标的十分位",1,20,7,(g,n)=>{
    const b=n/10,p=plane(g,0,2,-0.17,1.08),a=x=>1/(2*(x+1)),c=x=>(1-x)/(2*(x*x+1)),s=x=>a(x)+c(x);
    p.trace(a,0,2,g.colors.teal);p.trace(c,0,2,g.colors.warn);p.trace(s,0,2,g.colors.accent);
    [a,c,s].forEach((fn,i)=>p.point(b,fn(b),[g.colors.teal,g.colors.warn,g.colors.accent][i]));
    annotate(g,math("x="+fmt(b)),math("f=\\frac1{(x+1)(x^2+1)}"));
    return "线性分母项 "+math("1/[2(x+1)]")+" 约为 "+math(fmt(a(b)))+"；二次分母项 "+math("(1-x)/[2(x^2+1)]")+" 约为 "+math(fmt(c(b)))+"。两者的和就是原有理函数的值。";
  });
  function constantApproach(isEuler){
    const title=isEuler?"调和和减去对数，剩下多少？":"等分复利如何逼近自然对数的底？";
    return model(title,"增加截断项数，比较这一项与虚线所示极限的距离。","截断项数",1,30,6,(g,n)=>{
      const target=isEuler?0.5772156649:Math.E,p=plane(g,0,31,isEuler?0.52:1.93,isEuler?1.06:2.81);
      p.line(0,target,31,target,g.colors.teal,true);let harmonic=0,value;
      for(let k=1;k<=n;k++){harmonic+=1/k;value=isEuler?harmonic-Math.log(k):(1+1/k)**k;p.point(k,value,g.colors.accent,k===n?4.7:3.2);}
      const formula=isEuler?"H_n-\\ln n":"(1+1/n)^n",limit=isEuler?"\\gamma":"e";annotate(g,math(formula+"\\approx"+fmt(value,6)),math(limit+"\\approx"+fmt(target,6)));
      return "取 "+math("n="+n)+"，当前值与极限的绝对差约为 "+math(fmt(Math.abs(target-value),6))+"。"+(isEuler?"这列差值从上方递减。":"分期愈细，增长倍数从下方递增。");
    });
  }
  C.compound=constantApproach(false);
  C.euler=constantApproach(true);

  function stepGraph(kind){
    const names={sign:"查看输入位于零的哪一侧",floor:"追踪向下取整的台阶",fraction:"沿一个周期读取非负小数部分"};
    return model(names[kind],"移动红色取样点，注意整点的实心位置与左邻近点的取值。","横坐标的四分位",-8,8,-3,(g,n)=>{
      const x=n/4,p=plane(g,-2.2,2.2,kind==="fraction"?-.15:-2.3,kind==="fraction"?1.14:2.3);
      const val=t=>kind==="sign"?Math.sign(t):kind==="floor"?Math.floor(t):t-Math.floor(t);
      function open(t,y){p.point(t,y,g.colors.accent,5);p.point(t,y,"white",2.8);}
      if(kind==="sign"){p.line(-2, -1,0,-1,g.colors.accent);p.line(0,1,2,1,g.colors.accent);open(0,-1);open(0,1);p.point(0,0,g.colors.accent,4);}
      else {for(let k=-2;k<2;k++){const lo=kind==="floor"?k:0,hi=kind==="floor"?k:1;p.line(k,lo,k+1,hi,g.colors.accent);open(k+1,hi);p.point(k,lo,g.colors.accent,4);}p.point(2,val(2),g.colors.accent,4);}
      p.point(x,val(x),g.colors.warn,5);annotate(g,math("x="+fmt(x)),math("f(x)="+fmt(val(x))));
      return kind==="floor"?"输入落在 "+math("["+Math.floor(x)+","+(Math.floor(x)+1)+")")+"，左端就是整数部分。":kind==="fraction"?"减去左侧整点，得到 "+math(fmt(x)+"-("+Math.floor(x)+")="+fmt(val(x)))+"。这个值总在半开区间 "+math("[0,1)")+" 内。":"输入的符号为 "+math(val(x))+"。对所有同号的非零输入，输出的绝对值都为一。";
    });
  }
  C.sign=stepGraph("sign");C.floor=stepGraph("floor");C.fraction=stepGraph("fraction");
  C.cycloid=model("追踪滚动圆上一个标记","圆无滑动向右滚，观察圆心的移动和标记点相对圆心的转动。","转过的十五度数",0,24,8,(g,n)=>{
    const t=n*Math.PI/12,scale=47,X=x=>84+scale*x,Y=y=>171-scale*y,at=u=>[X(u-Math.sin(u)),Y(1-Math.cos(u))];
    g.line(25,Y(0),500,Y(0),g.colors.muted);
    const curve=Array.from({length:97},(_,i)=>at(i*Math.PI/48));g.path(curve,g.colors.pale,2);
    if(n)g.path(Array.from({length:4*n+1},(_,i)=>at(i*t/(4*n))),g.colors.accent,3);
    const ring=Array.from({length:81},(_,i)=>[X(t+Math.cos(i*Math.PI/40)),Y(1+Math.sin(i*Math.PI/40))]);
    g.path(ring,g.colors.teal,1.4);g.line(X(t),Y(1),...at(t),g.colors.teal);g.dot(...at(t),g.colors.warn,6);
    annotate(g,math("r=1"),math("t="+n+"\\pi/12"));
    return "轮心前进 "+math("t\\approx"+fmt(t))+"，标记点位于 "+math("("+fmt(t-Math.sin(t))+","+fmt(1-Math.cos(t))+")")+"。";
  });
  C.discrete=model("扩大整数周围的开窗口","中心固定在零，找出第一个能把相邻整数纳入的半径。","半径的四分位",1,8,3,(g,n)=>{
    const r=n/4,X=x=>260+85*x;g.rect(X(-r),75,X(r)-X(-r),65,g.colors.pale);g.line(45,112,475,112);
    interval(g,X,-r,r,81,g.colors.teal,false);
    for(let k=-2;k<=2;k++){g.dot(X(k),112,Math.abs(k)<r?g.colors.accent:g.colors.muted,4.8);g.text(X(k),143,math(k));}
    annotate(g,math("r="+fmt(r)),math("B(0,r)=(-r,r)"));
    return r<=1?"半径不超过一时，开窗口内只有整数零。半径恰为一时，相邻整数仍只在边界上。":"半径超过一，负一和正一也进入。较小窗口曾经只含中心，已能说明零是整数集的孤立点。";
  });
  const denseLeft=1.38,denseRight=1.45,denseX=x=>59+402*(x-denseLeft)/(denseRight-denseLeft);
  C.dense=model("让更细的有理网格进入一个开区间","移动两个端点。再点图里的指数，增大分母，看看什么时候有网格点落进去。","分母的二进制指数",4,11,7,(g,n,_choice,{left:a,right:b})=>{
    const q=2**n,X=denseX,lo=Math.floor(a*q)+1,hi=Math.ceil(b*q)-1;
    g.line(X(denseLeft),118,X(denseRight),118);
    if(a<b) {
      g.rect(X(a),93,X(b)-X(a),50,g.colors.pale);
      interval(g,X,a,b,118,g.colors.accent,false);
    }
    for(let k=Math.ceil(denseLeft*q);k<=Math.floor(denseRight*q);k++) {
      g.dot(X(k/q),118,k>=lo&&k<=hi?g.colors.teal:g.colors.muted,2);
    }
    g.line(X(a),91,X(a),113,g.colors.warn,true);g.handle(X(a),86,g.colors.warn,"left");
    g.line(X(b),123,X(b),144,g.colors.accent,true);g.handle(X(b),149,g.colors.accent,"right");
    g.text(57,57,math("("+fmt(a)+","+fmt(b)+")"),"start");
    g.text(145,218,math("n="+n+",\\quad q=2^n="+q));g.editor(60,194,170,36,"n","修改分母的指数");
    g.text(469,218,math("1/q\\approx"+fmt(1/q,5)),"end",g.colors.teal);
    if(a>=b)return "这个开区间没有内部点。把橙色左端点移到紫色右端点的左边。";
    return lo<=hi?"找到严格位于窗口中的有理数 "+math(lo+"/"+q)+"。分母继续增加时，分数网格的间距随之缩小。":"当前固定分母还没有给出窗口中的点。继续加倍分母，直至网格间距小于窗口宽度。";
  });
  C.dense.parameters=[
    {key:"left",label:"左端点",min:denseLeft,max:1.449,step:.001,start:1.41},
    {key:"right",label:"右端点",min:1.381,max:denseRight,step:.001,start:1.42}
  ];
  C.dense.drag=(x,_y,_start,{name,values})=>{
    const edge=denseLeft+(denseRight-denseLeft)*(x-59)/402;
    return name==="left"?{left:Math.min(edge,values.right-.001)}:{right:Math.max(edge,values.left+.001)};
  };
  function endpointModel(mode){
    const left=mode==="lower"||mode==="inf"||mode==="min",member=mode==="min"||mode==="max",tight=mode==="inf"||mode==="sup";
    const title={lower:"用左侧元素检验候选下界",inf:"将下界移到恰好贴紧开区间的位置",min:"加入或删去区间的左端点",max:"加入或删去区间的右端点",upper:"寻找能挡住每个元素的上界",sup:"将上界移到恰好贴紧开区间的位置"}[mode];
    const graph=model(title,member?"直接点击数轴端点。观察空心与实心的变化，判断相应的极端元素能否取到。":"让候选值越过边界，查看一个具体反例或更紧的界。",member?"收录端点（零为否，一为是）":"相对端点的十分位位移",member?0:-5,member?1:5,member?0:2,(g,n)=>{
      const X=x=>160+x*200,edge=left?0:1,b=edge+n/10;
      g.line(42,126,478,126);interval(g,X,0,1,126,g.colors.accent,false);
      g.text(X(0),160,math(0));g.text(X(1),160,math(1));
      if(member){if(n)g.dot(X(edge),126,g.colors.teal,5.5);g.text(55,60,math("S="+(left?(n?"[0,1)":"(0,1)"):(n?"(0,1]":"(0,1)"))),"start");
        g.hotspot(X(edge)-17,109,34,34,"endpoint",n?"删除端点":"收录端点");
        return n?"端点 "+math(edge)+" 属于集合且位于全部元素的"+(left?"左":"右")+"侧，因此它是"+(left?"最小元。":"最大元。"):"端点未被收录。任取集合元素，取它与该端点的中点，仍在集合内且更靠"+(left?"左，故没有最小元。":"右，故没有最大元。");}
      const holds=left?b<=0:b>=1;g.line(X(b),70,X(b),122,g.colors.warn,true);g.text(X(b),60,math("b="+fmt(b)));
      g.handle(X(b),88,g.colors.warn);
      if(!holds){const v=(b+edge)/2;g.dot(X(v),126,g.colors.teal,5);annotate(g,"绿色点给出反例",math("x="+fmt(v)));}
      else annotate(g,math("S=(0,1)"),math("b="+fmt(b)));
      if(!holds)return "取 "+math("x="+fmt((b+edge)/2))+"，它是集合元素而且"+(left?"小于":"大于")+"候选值，故候选值不是"+(left?"下界。":"上界。");
      const kind=left?"下界":"上界";
      return !tight?"每个元素均"+(left?"大于":"小于")+"端点 "+math(edge)+"，所以当前候选值是一个"+kind+"。":n===0?"当前界等于开端点。向集合内部移任何正距离，都会留下越界元素，因此它就是"+(left?"下确界。":"上确界。"):"当前值是"+kind+"，但端点 "+math(edge)+" 也是该集合的界而且更紧，故该候选不是确界。";
    });
    if(member)graph.pick=(_name,{n})=>({n:1-n});
    else graph.drag=x=>((x-160)/200-(left?0:1))*10;
    return graph;
  }
  for(const [k,m] of [["upperOnly","upper"],["lowerOnly","lower"],["infOnly","inf"],["supOnly","sup"],["minOnly","min"],["maxOnly","max"]])C[k]=endpointModel(m);
  C.boundedSet=model("能否用同一对端点包住所有数？","缩放以零为中心的闭区间，检验是否已经覆盖整个给定数集。","候选半径的四分位",1,8,3,(g,n)=>{
    const r=n/4,X=x=>260+85*x;g.rect(X(-r),75,X(r)-X(-r),70,g.colors.pale);interval(g,X,-r,r,82,g.colors.teal);interval(g,X,-1,1,132,g.colors.accent,true);g.text(X(-1),161,math(-1));g.text(X(1),161,math(1));annotate(g,math("S=[-1,1]"),math("K="+fmt(r)));
    return r<1?"候选区间还未覆盖集合，例如元素一的绝对值大于当前半径。":"同一个有限半径同时包住所有元素，因此闭区间 "+math("[-1,1]")+" 是有界集。";
  });

  C.inputOutput=model("选一个输入，读出唯一的输出","正方形的边长作自变量，面积作因变量。移动边长，观察正方形和对应读数。","边长的二分位",1,8,4,(g,n)=>{
    const s=n/2,L=35*s;g.rect(72,180-L,L,L,g.colors.pale);g.path([[72,180],[72+L,180],[72+L,180-L],[72,180-L]],g.colors.accent,2,true);
    g.text(327,92,math("s="+fmt(s)));g.text(327,146,math("A=s^2="+fmt(s*s)));
    return "给定边长 "+math(fmt(s))+"，正方形的面积就唯一确定为 "+math(fmt(s*s))+"。这里边长是输入，面积是依赖它的输出。";
  });
  const equalInputs=[-2,-1,0,1,2];
  C.functionEqual=model("先对定义域，再对每个函数值","点击输入零，切换它在第二个函数的定义域中的归属。也可以点底行改输出值。","第二个函数是否收录零",0,1,0,(g,n,_choice,values)=>{
    const X=i=>132+i*68;
    ["x","f(x)","g(x)"].forEach((v,i)=>g.text(76,62+55*i,math(v),"end"));
    const different=equalInputs.filter((x,i)=>(x||n)&&values["value"+i]!==x*x);
    equalInputs.forEach((x,i)=>{
      const y=values["value"+i],missing=!n&&x===0;
      g.text(X(i),62,math(x));g.text(X(i),117,math(x*x));
      g.text(X(i),172,missing?"缺项":math(y),"middle",missing||y!==x*x?g.colors.warn:g.colors.teal);
      if(!missing)g.editor(X(i)-22,149,44,34,"value"+i,"修改第二个函数在 "+x+" 处的值");
      if(x===0)g.hotspot(X(i)-22,39,44,34,"zero",n?"从第二个函数删去零":"为第二个函数收录零");
    });
    if(!n)return "第二个函数少了零这个输入。定义域已经不同，因此两个函数不相等。";
    return different.length?"定义域相同，但在 "+math("x="+different[0])+" 处输出不同，因此两个函数不相等。":
      "定义域相同，所有对应值都相同，因此两个函数相等。";
  });
  C.functionEqual.parameters=equalInputs.map((x,i)=>({key:"value"+i,label:math("g("+x+")"),min:-9,max:9,step:1,start:x*x}));
  C.functionEqual.pick=(_name,{n})=>({n:1-n});
  C.indeterminate=model("相同的零乘无穷形式留下什么？","同时增加下标，对照三个乘积中衰减速度不同的那一项。","下标",1,16,4,(g,n)=>{
    [[55,"n\\cdot n^{-2}",1/n],[115,"n\\cdot n^{-1}",1],[175,"n\\cdot n^{-1/2}",Math.sqrt(n)]].forEach(([y,k,v])=>{g.text(171,y,math(k),"end");g.rect(193,y-12,58*v,14,g.colors.pale);g.text(204+58*v,y,math(fmt(v)),"start");});
    return "三个乘积都是趋正无穷因子乘趋零因子，却分别趋于零、一和正无穷。当前下标为 "+math(n)+"。";
  });
  function polar(radius,angle) {return [radius*Math.cos(angle),radius*Math.sin(angle)];}
  const tau=2*Math.PI;
  // Each segment has its own parameter interval, so a pole never joins two branches.
  const curves={
    spiralA:["阿基米德螺线",[[0,2*tau]],t=>polar(.1*t,t),"r=0.1\\theta","角度等步增加时，半径等步增加。"],
    spiralLog:["对数螺线",[[-tau,tau]],t=>polar(Math.exp(.19*t),t),"r=e^{0.19\\theta}","每转一圈，半径乘同一个因子。"],
    spiralHyp:["双曲螺线",[[.22,2*tau]],t=>polar(1/t,t),"r\\theta=1","沿正向旋转时半径减小，始终有半径与角度的积为一。"],
    involute:["圆的渐开线",[[0,tau]],t=>[Math.cos(t)+t*Math.sin(t),Math.sin(t)-t*Math.cos(t)],"a=1","被放出的切线段长度等于已经展开的单位圆弧长。"],
    astroid:["星形线",[[0,tau]],t=>[Math.cos(t)**3,Math.sin(t)**3],"x=\\cos^3t,\\ y=\\sin^3t","三角函数的三次幂把两轴间的弧连成四个尖角。"],
    rose3:["三叶玫瑰线",[[0,Math.PI]],t=>polar(Math.cos(3*t),t),"r=\\cos(3\\theta)","半径为负时，作图点位于角度射线的反向。走过此参数区间恰描完整图形。"],
    rose4:["四叶玫瑰线",[[0,tau]],t=>polar(Math.cos(2*t),t),"r=\\cos(2\\theta)","有符号半径把两个正峰和两个负峰对应到四片不同的花瓣。"],
    lemniscate:["双纽线",[[0,tau]],t=>{const s=Math.sin(t),x=Math.cos(t)/(1+s*s);return [x,x*s];},"r^2=\\cos(2\\theta)","交叉中心是原点。轨迹走到另一环时仍满足同一个隐式方程。"],
    cardioid:["心脏线",[[0,tau]],t=>polar(1-Math.cos(t),t),"r=1-\\cos\\theta","半径在零角取零，在半圈处达到最大值二。"],
    folium:["笛卡儿叶形线",[[-Math.PI/2,-1.02],[-.56,Math.PI/2]],s=>{
      const a=Math.cos(s),b=Math.sin(s),d=a**3+b**3;return [3*b*a*a/d,3*b*b*a/d];
    },"x^3+y^3=3xy","浅线画出有限窗口内的两条无穷分支和叶瓣。分支靠近参数的极点时不连接。"],
    cissoid:["蔓叶线",[[-3.3,3.3]],t=>[2*t*t/(1+t*t),2*t**3/(1+t*t)],"y^2(2-x)=x^3","两支关于横轴对称，横坐标从左侧接近二。"],
    agnesi:["箕舌线",[[-5,5]],x=>[x,8/(x*x+4)],"y=8/(x^2+4)","在横坐标正负二处，曲线高度恰为中心高度的一半。"],
    obliquePara:["斜抛物线弧段",[[0,Math.PI/2]],t=>[Math.cos(t)**4,Math.sin(t)**4],"\\sqrt{x}+\\sqrt{y}=1","高亮弧上的点满足原根式条件，两坐标同时非负。"],
    catenary:["悬链线",[[-1.85,1.85]],x=>[x,Math.cosh(x)],"y=\\cosh x","最低点位于纵轴，横向移动相同距离可在两侧得到同样的高度。"],
    gaussCurve:["概率曲线",[[-2.5,2.5]],x=>[x,Math.exp(-x*x)],"y=e^{-x^2}","图上最高点的高度为一；曲线在两个方向上都逐渐贴近横轴。"],
    tractrix:["曳线",[[0,3.4]],t=>[1/Math.cosh(t),t-Math.tanh(t)],"x=\\mathrm{sech}\\,t,\\ y=t-\\tanh t","绿色线段连到纵轴上的牵引点，其长度始终为一。"]
  };
  for(const [key,[name,segments,fn,formula,note]] of Object.entries(curves)){
    const samples=segments.map(([a,b])=>Array.from({length:145},(_,i)=>fn(a+(b-a)*i/144)));
    const all=samples.flat(),xs=all.map(q=>q[0]),ys=all.map(q=>q[1]);
    const l=Math.min(0,...xs),r=Math.max(0,...xs),b=Math.min(0,...ys),h=Math.max(key==="tractrix"?3.4:0,...ys);
    const scale=Math.min(382/(r-l),147/(h-b)),cx=260-scale*(r+l)/2,cy=113+scale*(h+b)/2;
    const toScreen=([x,y])=>[cx+scale*x,cy-scale*y];
    C[key]=model("沿参数描出"+name,"移动描点，浅色给出整段形状，深色保留已经描过的轨迹。","描点进度",0,36,14,(g,n)=>{
      g.line(50,cy,469,cy);g.line(cx,30,cx,192);
      const active=Math.min(n*segments.length/36,segments.length),index=Math.min(segments.length-1,Math.floor(active));
      let point,t;
      samples.forEach((points,i)=>{
        const poly=points.map(toScreen);g.path(poly,g.colors.pale,3);
        if(i<index)g.path(poly,g.colors.accent,2.6);
        if(i===index){
          const fraction=n===36?1:active-index;
          t=segments[i][0]+fraction*(segments[i][1]-segments[i][0]);point=fn(t);
          const drawn=poly.slice(0,Math.floor(fraction*144)+1);drawn.push(toScreen(point));
          g.path(drawn,g.colors.accent,2.6);
        }
      });
      if(key==="tractrix")g.line(...toScreen([0,t]),...toScreen(point),g.colors.teal,true);
      if(key==="involute")g.line(...toScreen([Math.cos(t),Math.sin(t)]),...toScreen(point),g.colors.teal,true);
      g.dot(...toScreen(point),g.colors.warn,4.7);
      g.text(260,218,math(formula));
      return "当前坐标约为 "+math("("+fmt(point[0])+","+fmt(point[1])+")")+"。"+note;
    });
  }

  C.sincLimit=model("比较弧长与纵向投影","逐步缩小圆心角，查看单位圆上弧长和纵向投影的比。","角度缩小步数",1,15,3,(g,n)=>{
    const a=1.25/n,cx=170,cy=166,r=120,pts=[];
    for(let i=0;i<=70;i++){const t=a*i/70;pts.push([cx+r*Math.cos(t),cy-r*Math.sin(t)]);}
    g.path([[cx,cy],...pts,[cx,cy]],g.colors.accent,2,false,g.colors.pale);
    const [x,y]=pts.at(-1);g.line(x,cy,x,y,g.colors.teal);g.dot(x,y,g.colors.teal,4);
    annotate(g,math("x=5/(4\\cdot "+n+")"),math("\\sin(x)/x\\approx"+fmt(Math.sin(a)/a,5)));
    return "单位圆扇形对应的弧长为 "+math("x")+"，纵向投影为 "+math("\\sin x")+"。比值介于 "+math("\\cos x")+" 与一之间。";
  });
  C.thomae=model("把更大分母的有理点加入图中","每一步画出分母不超过当前上限的既约分数，并按最简分母确定函数值。","分母上限",1,18,5,(g,n)=>{
    const p=plane(g,-.06,1.06,-.09,1.13),gcd=(a,b)=>b?gcd(b,a%b):a;
    let count=0;for(let q=1;q<=n;q++)for(let a=0;a<=q;a++)if(gcd(a,q)===1){
      p.point(a/q,1/q,q===n?g.colors.warn:g.colors.accent,q===n?3.6:2.6);count++;}
    annotate(g,math("q\\le "+n),math("R(p/q)=1/q"));
    return "当前共有 "+math(count)+" 个既约有理点。尚未画出的有理点高度至多 "+math("1/"+(n+1))+"；所有无理点高度为零。";
  });
  C.vertical=model("让经过原点的割线变陡","沿立方根曲线移近原点，比较割线方向与竖直方向。","靠近次数",1,9,3,(g,n)=>{
    const p=plane(g,-1.1,1.1,-1.2,1.2),x=2**(-n),s=x**(-2/3),b=Math.min(1.08,1.1/s);
    p.trace(Math.cbrt);p.line(-b,-s*b,b,s*b,g.colors.teal);p.point(x,Math.cbrt(x),g.colors.warn);
    annotate(g,math("h=2^{-"+n+"}"),math("m\\approx"+fmt(s)));
    return "割线斜率为 "+math("h^{-2/3}")+"，横向距离继续减小时斜率无界，两侧共享竖直极限方向。";
  });
  C.legendre=model("观察不同阶的勒让德多项式","改变阶数，数一数曲线在开区间内穿过横轴的次数。","阶数",0,8,3,(g,n)=>{
    function val(x){if(!n)return 1;let prev=1,cur=x;for(let k=1;k<n;k++)[prev,cur]=[cur,((2*k+1)*x*cur-k*prev)/(k+1)];return cur;}
    const p=plane(g,-1.1,1.1,-1.15,1.15);p.trace(val,-1,1);p.point(-1,val(-1),g.colors.teal);p.point(1,1,g.colors.teal);
    annotate(g,math("P_{"+n+"}(-1)="+((-1)**n)),math("P_{"+n+"}(1)=1"));
    return "当前阶数为 "+math(n)+"，开区间内共有 "+math(n)+" 个不同零点。两个端点的值分别为正一或负一。";
  });
  C.darbouxDerivative=model("在两端的导数之间选择目标斜率","曲线为抛物线；移动目标斜率，寻找拥有这一斜率的切点。","目标斜率（每格四分之一）",-8,8,3,(g,n)=>{
    const p=plane(g,-1.15,1.15,-.45,1.5),m=n/4,x=m/2,s=.32,y=x*x;
    p.trace(z=>z*z,-1,1);p.line(x-s,y-m*s,x+s,y+m*s,g.colors.teal);p.point(x,y,g.colors.warn);
    annotate(g,math("m="+fmt(m)),math("c=m/2="+fmt(x)));
    return "在 "+math("f(x)=x^2")+" 上，"+math("f'(c)=2c=m")+"。这个例子逐个实现了两端导数之间的所有目标。";
  });
  C.hermite=model("固定端点后再改变端点的斜率","两端高度固定，调节右端切向，查看三次插值曲线如何响应。","右端斜率（每格四分之一）",-6,8,0,(g,n)=>{
    const p=plane(g,-.15,1.15,-.35,1.52),m=n/4,fn=x=>(m-2)*x**3+(3-m)*x*x;
    p.trace(fn,0,1);p.line(0,0,.2,0,g.colors.teal);p.line(.84,1-.16*m,1.12,1+.12*m,g.colors.teal);p.point(0,0);p.point(1,1);
    annotate(g,math("H'(0)=0"),math("H'(1)="+fmt(m)));
    return "图中三次式 "+math("H(x)=(m-2)x^3+(3-m)x^2")+" 同时满足两个端点的高度和指定的两条切线。";
  });
  for(const [key,limited] of [["population",false],["logistic",true]]){
    C[key]=model(limited?"从初始人口逼近容量":"积累恒定的相对增长率","改变观察时刻，取同一增长参数与初始人数，计算当前人口和瞬时增长率。","时刻（每格四分之一）",0,16,6,(g,n)=>{
      const t=n/4,r=.7,k=100,f=x=>limited?k/(1+9*Math.exp(-r*x)):10*Math.exp(r*x);
      const p=plane(g,0,4,0,limited?104:170);p.trace(f);
      if(limited)p.line(0,k,4,k,g.colors.muted,true);
      p.line(t,0,t,f(t),g.colors.teal,true);p.point(t,f(t),g.colors.warn);
      annotate(g,math("P(t)\\approx"+fmt(f(t),1)),math("P'(t)\\approx"+fmt(r*f(t)*(limited?1-f(t)/k:1),1)));
      return limited?"水平虚线为容量 "+math("K=100")+"。当人口接近容量，每人的增长率逐渐降至零。":"当前模型人均增长率固定为 "+math("0.7")+"，总增长率等于当时人口乘这个常数。";
    });
  }
  C.rootSub=model("同一个幂换元消除两种根号","移动正半轴上的参数，读取换元后平方根与立方根的整数幂。","参数（每格十分之一）",1,13,8,(g,n)=>{
    const t=n/10,x=t**6;
    const labels=["t","x=t^6","\\sqrt{x}=t^3","\\sqrt[3]{x}=t^2"],values=[t,x,t**3,t*t];
    values.forEach((v,i)=>{const y=44+45*i;g.text(150,y,math(labels[i]),"end");g.rect(164,y-10,43*v,12,g.colors.pale);g.text(174+43*v,y,math(fmt(v,6)), "start");});
    return "因为六同时被二和三整除，代入后根式都化为整次幂。微分还要乘 "+math("6t^5")+"。";
  });
  C.halfAngle=model("用半角正切给单位圆编参数","沿单位圆移动，观察过固定点的直线斜率怎样确定另一个圆上点。","半角正切（每格四分之一）",-12,12,2,(g,n)=>{
    const t=n/4,x=(1-t*t)/(1+t*t),y=2*t/(1+t*t),cx=250,cy=114,r=76;
    const at=(a,b)=>[cx+r*a,cy-r*b];g.path(Array.from({length:81},(_,i)=>at(...polar(1,tau*i/80))),g.colors.accent,2);
    g.line(...at(-1.32,0),...at(1.32,0));g.line(...at(-1,0),...at(x,y),g.colors.teal);g.dot(...at(-1,0),g.colors.ink,3);g.dot(...at(x,y),g.colors.warn,4.6);
    annotate(g,math("t="+fmt(t)),math("(\\cos x,\\sin x)\\approx("+fmt(x)+","+fmt(y)+")"));
    return "直线从 "+math("(-1,0)")+" 出发，斜率为 "+math("t")+"。它和单位圆的另一交点可用同一个有理参数表示。";
  });
  C.riemannSample=model("固定划分，改变每段的取样位置","把各段取样点从左端一起移向右端，观察同一划分上的黎曼和怎样变化。","取样位置（每格十分之一）",0,10,4,(g,n)=>{
    const p=plane(g,0,1.04,0,1.1),q=n/10;let sum=0;
    for(let k=0;k<4;k++){
      const a=k/4,b=(k+1)/4,x=(k+q)/4,y=x*x;
      g.rect(p.X(a),p.Y(y),p.X(b)-p.X(a),p.Y(0)-p.Y(y),g.colors.pale);
      p.line(a,y,b,y,g.colors.accent);p.point(x,y,g.colors.warn,3.6);sum+=y/4;
    }
    p.trace(x=>x*x,0,1,g.colors.teal);
    g.text(260,220,math("S=\\tfrac14\\sum_{i=1}^4 f(\\xi_i)\\approx "+fmt(sum,5)));
    return "各段的宽都是四分之一。使用当前四个红点的高度得到 "+math(fmt(sum,5))+"；划分相同，换选点仍可改变此和。";
  });
  C.oscillationWindow=model("在一段上读出纵向振幅","固定区间左端为零，移动右端。注意最高值究竟出现在端点还是中间。","右端点（每格十分之一）",1,10,7,(g,n)=>{
    const b=n/10,top=Math.min(b,.5),f=x=>x*(1-x),w=f(top),p=plane(g,-.03,1.06,-.025,.29);
    g.rect(p.X(0),p.Y(w),p.X(b)-p.X(0),p.Y(0)-p.Y(w),g.colors.pale);
    p.trace(f,0,1);p.line(0,w,b,w,g.colors.teal,true);p.point(top,w,g.colors.warn,4);p.point(b,f(b),g.colors.accent,3.5);
    g.text(260,220,math("I=[0,"+fmt(b)+"],\\qquad \\omega(f;I)="+fmt(w)));
    return b<=.5?"函数在整个区间递增，振幅是右端函数值减去零。":"最高点留在区间内部，最低值仍是零，所以振幅保持为四分之一。";
  });
  C.mesh=model("持续加分点，最粗的区间变细了吗？","只细分左半段，比较总段数、平均宽度与红色的最长一段。","左半段等分数",1,12,3,(g,n)=>{
    const X=x=>70+380*x,y=119;
    for(let i=0;i<n;i++){const a=i/(2*n),b=(i+1)/(2*n);
      g.rect(X(a),y-9,X(b)-X(a),18,i%2?g.colors.pale:"#c9c4e8");g.dot(X(a),y,g.colors.accent,2.8);}
    g.path([[X(.5),y],[X(1),y]],g.colors.warn,5);g.dot(X(.5),y,g.colors.ink,3);g.dot(X(1),y,g.colors.ink,3);
    for(const a of [0,.5,1])g.text(X(a),156,math(a));
    annotate(g,math("\\|P\\|=1/2"),math("\\overline{\\Delta x}=1/"+(n+1)));
    return "一共有 "+math(n+1)+" 段，平均宽度变小；右半段仍长二分之一，细度始终没有下降。";
  });
  for(const [key,density] of [["areaStrips",false],["density",true]]){
    C[key]=model(density?"沿棒长累加线密度":"把两条曲线之间的竖带相加", "逐次加密分割，用每段中点的高度近似这一段的贡献。","小段数",1,15,4,(g,n)=>{
      const p=plane(g,0,1,0,density?2.1:1.1),upper=density?x=>1+x:x=>x,lower=density?()=>0:x=>x*x;
      let total=0;
      for(let k=0;k<n;k++){
        const a=k/n,b=(k+1)/n,v=(a+b)/2,hi=upper(v),lo=lower(v);total+=(hi-lo)/n;
        g.path([[p.X(a),p.Y(lo)],[p.X(a),p.Y(hi)],[p.X(b),p.Y(hi)],[p.X(b),p.Y(lo)]],g.colors.muted,.7,true,g.colors.pale);
      }
      p.trace(upper,0,1,g.colors.accent);p.trace(lower,0,1,g.colors.teal);
      annotate(g,math("n="+n),math("S_n\\approx"+fmt(total,5)));
      return density?"对线密度 "+math("\\lambda(x)=1+x")+" 加总，浅色面积等于棒上的总量。线性密度用各段中点可得到准确结果 "+math("3/2")+"。":
        "每条带的高度取 "+math("x-x^2")+"。当前面积近似为 "+math(fmt(total,5))+"，加密后趋于 "+math("1/6")+"。";
    });
  }
  C.sectorArea=model("用小扇形铺出极坐标面积","把单位四分之一圆等角切分，观察花纹对应的累积面积。","已扫过的角步数",0,16,7,(g,n)=>{
    const cx=160,cy=174,r=130,at=t=>[cx+r*Math.cos(t),cy-r*Math.sin(t)];
    for(let k=0;k<16;k++){
      const curve=Array.from({length:8},(_,j)=>at((k+j/7)*Math.PI/32));
      g.path([[cx,cy],...curve],k<n?g.colors.accent:g.colors.muted,.8,true,k<n?g.colors.pale:"white");
    }
    g.line(cx,cy,...at(n*Math.PI/32),g.colors.teal);
    annotate(g,math("\\theta="+n+"\\pi/32"),math("A=\\theta/2"));
    return "这里半径恒为一，每个角宽 "+math("\\pi/32")+" 的扇形贡献 "+math("\\pi/64")+"。当前共扫过 "+math(n)+" 个小扇形。";
  });
  function ring(g,x,y,r,w,color,fill="none"){
    const pts=Array.from({length:65},(_,i)=>[x+w*Math.cos(tau*i/64),y+r*Math.sin(tau*i/64)]);
    g.path(pts,color,1.6,true,fill);
  }
  C.cavalieri=model("把柱体的水平薄层依次推开","改变每层的平移量，比较相应高度的截面宽度与截面积。","顶层偏移步数",0,8,3,(g,n)=>{
    for(const [j,origin] of [91,320].entries()){
      const offset=j?7*n:0;
      g.path([[origin-37,171],[origin+37,171],[origin+37+offset,53],[origin-37+offset,53]],g.colors.muted,1.4,true,g.colors.pale);
      for(let k=0;k<=6;k++){const z=k/6;ring(g,origin+offset*z,171-118*z,5,37,k===3?g.colors.teal:g.colors.muted);}
    }
    g.text(260,219,math("A_1(z)=A_2(z),\\qquad V_1=V_2"));
    return "每一层都只作平移，截面积和总高度不变。两者体积同为底面积乘高度。";
  });
  for(const [key,scene] of [["slicing","cross"],["disks","disk"],["surface","skin"]]){
    C[key]=model(scene==="cross"?"截面的大小随高度怎样变化？":scene==="disk"?"沿锥体移动圆盘截面":"跟随母线展开圆锥上的薄带",
      "移动截面，读出半径和该处对积分的贡献。", "横向位置（每格十分之一）",0,10,5,(g,n)=>{
      const t=n/10,start=101,y=114,length=252,R=71,X=u=>start+length*u;
      g.path([[X(0),y],[X(1),y-R],[X(1),y+R]],g.colors.accent,2,true,g.colors.pale);
      ring(g,X(1),y,R,17,g.colors.accent);g.line(X(0),y,X(1)+21,y,g.colors.muted,true);
      if(t>0)ring(g,X(t),y,t*R,t*17,g.colors.teal);
      g.line(X(t),y,X(t),y-R*t,g.colors.warn);g.dot(X(t),y-R*t,g.colors.warn,3.2);
      annotate(g,math("x="+fmt(t)),math(scene==="skin"?"\\mathrm dS=2\\pi x\\sqrt2\\,\\mathrm dx":"A(x)=\\pi x^2"));
      return scene==="skin"?"圆锥由 "+math("y=x")+" 绕轴得到。圆周长为 "+math("2\\pi x")+"，乘母线弧长微分 "+math("\\sqrt2\\,\\mathrm dx")+" 即为薄带面积。":
        "圆锥该处截面半径等于 "+math("x")+"，截面积约为 "+math(fmt(Math.PI*t*t))+"。用截面积乘轴向厚度，再沿轴相加即可得体积。";
    });
  }
  C.singularity=model("在不断缩小的区间里找到更高的值","沿有限端点趋近，观察函数在每个去心邻域内仍能超过先前的高度。","靠近次数",1,10,4,(g,n)=>{
    const p=plane(g,0,1.03,0,3.35),x=1/(n*n),y=n;
    p.trace(v=>1/Math.sqrt(v),.09,1);
    if(y>3.35)g.arrow([p.X(x),86],[p.X(x),38],g.colors.warn);
    g.handle(p.X(x),p.Y(Math.min(y,3.35)),g.colors.warn);
    annotate(g,math("x=1/"+n+"^2"),math("1/\\sqrt{x}="+n));
    return "横坐标趋向零，函数值等于当前步数。箭头表示函数值超出固定纵轴窗口。任意正阈值都能被更大的步数超过。";
  });
  C.singularity.drag=x=>1/Math.sqrt(Math.max(.01,1.03*(x-56)/412));
  C.middleSing=C.pv;
  for(const [key,square] of [["powerBoth",false],["squareInt",true]]){
    C[key]=model(square?"同时截断绝对值积分与平方积分":"比较同一幂指数的两个端部",square?"把积分上界向右推，比较两个累计量。":"改变幂指数，同时读取近零和无穷远的收敛条件。",
      square?"上限的倍增次数":"幂指数（每格四分之一）",square?1:0,square?10:10,square?3:5,(g,n)=>{
        if(square){
          const b=2**n,vals=[Math.log(b),1-1/b];
          [81,149].forEach((y,i)=>{g.text(142,y,math(i?"\\int_1^R x^{-2}\\,\\mathrm dx":"\\int_1^R x^{-1}\\,\\mathrm dx"),"end");g.rect(164,y-12,37*vals[i],15,i?g.colors.teal:g.colors.pale);});
          annotate(g,math("R=2^{"+n+"}"),math("1-1/R=\\tfrac{"+(b-1)+"}{"+b+"}"));
          return "绝对值积分为 "+math("\\ln R\\approx "+fmt(vals[0]))+"，将无界增长。平方积分为 "+math("1-1/R")+"，始终小于一并趋于一。";
        }
        const exponent=n/4,X=v=>78+143*v;
        [[76,true],[143,false]].forEach(([y,zero])=>{
          g.line(X(0),y,X(2.5),y);
          g.path([[X(zero?0:1),y],[X(zero?1:2.5),y]],g.colors.teal,5);
          g.dot(X(1),y,g.colors.teal,5);g.dot(X(1),y,"white",2.7);
          g.line(X(exponent),y-19,X(exponent),y+19,g.colors.warn,true);
          g.text(62,y+4,math(zero?"0^+":"\\infty"),"end");
        });
        annotate(g,math("p="+fmt(exponent)),"绿色为收敛指数（视窗内）");
        return exponent===1?"临界指数为一，两个积分各在一个端部出现对数发散。":exponent<1?"当前指数小于一，近零可积，无穷远不可积。":"当前指数大于一，无穷远可积，近零不可积。";
      });
  }
  C.uniformTail=model("让尖峰保持高度，宽度是否可以任意缩小？","移动到更后面的三角形尖峰。比较固定峰高与逐个收缩的底宽。","峰的位置",1,8,3,(g,n)=>{
    const p=plane(g,n-.6,n+.6,-.08,1.19),half=1/(4*n*n);
    p.trace(()=>0,n-.6,n-half);p.trace(()=>0,n+half,n+.6);
    g.path([[p.X(n-half),p.Y(0)],[p.X(n),p.Y(1)],[p.X(n+half),p.Y(0)]],g.colors.accent,2.4,true,g.colors.pale);
    p.point(n,1,g.colors.warn);
    annotate(g,math("x="+n),math("A_n=1/(4n^2)"));
    return "第 "+math(n)+" 个峰高仍为一，面积为 "+math("1/(4n^2)")+"，各峰面积之和有限。峰旁水平距离趋于零处已有零值，这个反例违反一致连续。";
  });
  C.realCompound=model("分别从正负两侧检验复利极限","移动离零越来越近的实数增量，比较两侧复利倍数。","缩小步数",1,16,4,(g,n)=>{
    const t=1/(n+.5),a=(1+t)**(1/t),b=(1-t)**(-1/t),p=plane(g,0,1,1.3,5.4);
    p.line(.08,Math.E,.92,Math.E,g.colors.teal,true);p.point(.32,a,g.colors.accent,5);p.point(.7,b,g.colors.warn,5);
    annotate(g,math("t=\\tfrac{2}{"+(2*n+1)+"}"),math("e\\approx"+fmt(Math.E)));
    return "正增量给出 "+math(fmt(a,5))+"，负增量给出 "+math(fmt(b,5))+"，两侧同步靠近 "+math("e")+"。";
  });
  for(const [key,fix] of [["zeroFind",false],["fixedDefinition",true]]){
    C[key]=model(fix?"寻找映到原位的输入":"寻找落在横轴上的函数值","移动输入点，观察目标线与抛物线之间的竖向差值。","横坐标（每格四分之一）",-4,6,3,(g,n)=>{
      const x=n/4,f=fix?t=>t*t:t=>(t-1)**2,p=plane(g,-1.1,1.6,-1.2,4.2);
      p.trace(f,-1,1.5);p.trace(t=>fix?t:0,-1,1.5,g.colors.teal,1.6);
      p.line(x,fix?x:0,x,f(x),g.colors.warn,true);p.point(x,f(x),g.colors.warn);
      const delta=f(x)-(fix?x:0);g.text(260,218,math((fix?"f(x)-x=":"f(x)=")+fmt(delta,4)));
      return "当前输入为 "+math(fmt(x))+"。"+(delta===0?(fix?"函数将此点映回自己。":"函数值恰为零，横坐标是一个根。"):(fix?"函数值与输入不同，当前点不是不动点。":"函数值没有落到横轴上。"));
    });
  }
  C.modeling=model("同一组初始增长能导出两种模型","第一年结果一致，继续推演，查看不同增长假设的后果。","观察年份",0,8,3,(g,n)=>{
    const p=plane(g,0,8,0,470),linear=t=>100+20*t,exp=t=>100*1.2**t;
    p.trace(linear,0,8,g.colors.teal);p.trace(exp,0,8,g.colors.accent);
    p.point(n,linear(n),g.colors.teal);p.point(n,exp(n),g.colors.accent);
    g.text(260,220,math("P_1=100+20t,\\quad P_2=100(1.2)^t"));
    return "在第 "+math(n)+" 年，固定增量给出 "+math(linear(n))+" 人，固定比例给出约 "+math(fmt(exp(n),1))+" 人。";
  });
  for(const [key,dummy] of [["integrand",false],["dummyVariable",true]]){
    C[key]=model(dummy?"为同一积分更换变量名":"用函数值指定小矩形的高度",dummy?"切换自变量的名字，观察同一块面积及其读数。":"选中一个取样位置，读取当前被积函数的高度。",
      dummy?"变量名序号":"中点序号",1,dummy?3:8,2,(g,n)=>{
        const p=plane(g,0,1.03,0,1.11),sym=dummy?["x","t","u"][n-1]:"x";
        for(let i=0;i<8;i++){const a=i/8,b=(i+1)/8,x=(a+b)/2,h=x*x;
          g.rect(p.X(a),p.Y(h),p.X(b)-p.X(a),p.Y(0)-p.Y(h),!dummy&&n===i+1?g.colors.teal:g.colors.pale);
          if(!dummy&&n===i+1)p.point(x,h,g.colors.warn,4);}
        p.trace(x=>x*x,0,1);
        g.text(260,220,math(dummy?"\\int_0^1 "+sym+"^2\\,\\mathrm d"+sym+"=\\tfrac13":"f(x)=x^2"));
        if(dummy)["x","t","u"].forEach((variable,i)=>{
          const x=105+i*59;
          g.rect(x,35,49,29,n===i+1?g.colors.pale:"#fff");
          g.text(x+24,55,math(variable));g.hotspot(x,35,49,29,String(i+1),"用变量 "+variable);
        });
        else for(let i=0;i<8;i++)g.hotspot(p.X(i/8),153,p.X(1/8)-p.X(0),43,String(i+1),"选第 "+(i+1)+" 个矩形");
        if(dummy)return "当前名称为 "+math(sym)+"。改变哑变量不会改变函数在同一组采样位置的高度。";
        const x=(n-.5)/8;return "当前中点是 "+math("x="+fmt(x,5))+"，其被积函数值为 "+math("x^2="+fmt(x*x,8))+"，用作该矩形的高度。";
      });
    C[key].pick=name=>({n:Number(name)});
  }
  C.limitsBounds=model("固定下限，令上限向左右移动","当上限穿过下限，观察同一正函数的积分为何变号。","上限",0,5,4,(g,n)=>{
    const p=plane(g,-.2,5.2,-.28,2.5),a=2,l=Math.min(a,n),r=Math.max(a,n);
    g.rect(p.X(l),p.Y(2),p.X(r)-p.X(l),p.Y(0)-p.Y(2),n>=a?g.colors.pale:"#f1d9d9");p.trace(()=>2,0,5);
    p.line(a,0,a,2,g.colors.teal,true);p.line(n,0,n,2,g.colors.warn,true);
    g.text(260,220,math("\\int_2^{"+n+"}2\\,\\mathrm dx="+(2*(n-a))));
    return n===a?"上下限重合，积分为零。":n>a?"上限在起点右侧，积分为正。":"上限小于下限，积分等于相同区域面积的负值。";
  });
  C.improperTypes=model("先截断两个端点，再谈总积分","在零和无穷远都有截断的例子中，把两端移向对应的奇点与无穷远。","截断精细程度",2,10,4,(g,n)=>{
    const a=1/n,b=n,f=x=>1/(Math.sqrt(x)*(1+x)),p=plane(g,0,10.3,0,2.9);
    const arr=Array.from({length:121},(_,i)=>{const x=a+(b-a)*i/120;return [p.X(x),p.Y(f(x))];});
    g.path([[p.X(a),p.Y(0)],...arr,[p.X(b),p.Y(0)]],g.colors.pale,1.2,true,g.colors.pale);p.trace(f,.105,10);
    p.line(a,0,a,f(a),g.colors.warn,true);p.line(b,0,b,f(b),g.colors.teal,true);
    const I=2*(Math.atan(Math.sqrt(b))-Math.atan(Math.sqrt(a)));
    g.text(260,220,math("\\int_{1/"+n+"}^{"+n+"}\\frac{\\mathrm dx}{\\sqrt{x}(1+x)}\\approx "+fmt(I)));
    return "有限窗口中的面积约为 "+math(fmt(I))+"。原函数是 "+math("2\\arctan\\sqrt{x}")+"，左端极限为零，右端极限为 "+math("\\pi")+"，分别存在，故总积分收敛。";
  });
  const byChapter={
    1:{sets:[1,2,3,4],logic:[5,25,26,28],dirichlet:[29],count:[6,7,8],cartesian:[9],mapping:[10,11,12,13,14,15,16,17,27],inputOutput:[30],functionEqual:[31],sign:[32],floor:[33],fraction:[34],cycloid:[35],bounds:[18],extrema:[19],symmetry:[20,21],triangle:[22],means:[23,24]},
    2:{maxOnly:[1],minOnly:[51],upperOnly:[2],lowerOnly:[52],boundedSet:[53],supOnly:[3],infOnly:[54],bounds:[4,5],discrete:[48],dense:[49],digits:[6,7,8,9,10,36,40],sequence:[11,12,13,14,15,16,17,18,37,45],order:[19,20,21,38,46],indeterminate:[50],subseq:[28,29,30,31,47],compound:[22,24,42],stolz:[23],euler:[43],cauchy:[32,33,34,39],bisect:[25,26],diagonal:[27],logic:[35],fibonacci:[41],means:[44]},
    3:{funcLimit:[1,2,3,4,5,6,7,8,9,10,37,38,39],continuity:[11,12,13,14,15,17,18,19,34],uniform:[30,31,32,33],mapping:[16],order:[20,21,22,23,24,25],extrema:[26,27,40],bisect:[28,29],jump:[35],fixed:[36]},
    4:{secant:[1,2,3,4,5,12,13,14,19,20,21],onesided:[6],reciprocal:[11],logDerivative:[22],sumRule:[7,8,9,10],derivatives:[15,16,17,18],implicit:[23]},
    5:{extrema:[1,2,6,20,25],constant:[5],rolle:[3,35],inflection:[9,10,33],chord:[4,7,8,11,12],order:[13,27],taylor:[14,15,19,24],interpolation:[16,17,18,28,29],bisect:[21],newton:[22,23,26],correct:[30,32],asymptote:[31],primitive:[34]},
    6:{primitive:[1,2,3],change:[4,5],parts:[6],rational:[7,8],conjugate:[9]},
    7:{sums:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,42],accumulate:[18,19,30],parts:[20],change:[22],ortho:[21],symmetry:[23,24],arc:[25,26,27,39],curvature:[28,29],quad:[31,32,33,35,36,37,40,43,44],gauss:[34,41],hyperbolic:[38]},
    8:{improper:[1,4,6,7,8,9,15,16],singular:[2,12,13,17],pv:[3],oscillate:[5,10,11,14]}
  };
  window.AtlasModels.byBook.analysis1 = entry => {
    if(entry.model && C[entry.model])return C[entry.model];
    const [,chapter,ordinal]=entry.id.split("-");
    const routes=byChapter[chapter];
    const route=routes && Object.keys(routes).find(key=>routes[key].includes(Number(ordinal)));
    return C[route] || C.funcLimit;
  };
})();

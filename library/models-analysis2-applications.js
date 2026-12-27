(() => {
  "use strict";
  const previous=window.AtlasModels.byBook.analysis2;
  const pi=Math.PI, tau=2*pi;
  const m=tex=>"\\("+tex+"\\)";
  const f=x=>String(Number(x.toFixed(5)));
  const model=(title,prompt,parameter,min,max,start,draw)=>({title,prompt,parameter,min,max,start,step:1,draw});
  function label(g,x,y,tex,color=g.colors.ink,anchor="middle"){g.text(x,y,m(tex),anchor,color);}
  function sample(a,b,n,fn){return Array.from({length:n+1},(_,i)=>fn(a+(b-a)*i/n));}
  function arrow(g,p,q,color){
    const dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy);if(len<1)return;
    const a=dx/len,b=dy/len,w=Math.min(6,.45*len);
    g.path([p,q],color,2);g.path([[q[0]-w*a+2.7*b,q[1]-w*b-2.7*a],q,[q[0]-w*a-2.7*b,q[1]-w*b+2.7*a]],color,2);
  }
  function plot(g,a,b,c,d,left=75,right=445,top=29,base=183){
    const X=x=>left+(x-a)*(right-left)/(b-a),Y=y=>base-(y-c)*(base-top)/(d-c);
    if(a<=0&&b>=0)g.line(X(0),top,X(0),base,g.colors.muted);
    if(c<=0&&d>=0)g.line(left,Y(0),right,Y(0),g.colors.muted);
    return {X,Y,pt:(x,y)=>[X(x),Y(y)]};
  }
  function circ(g,cx,cy,r,col,fill="none",w=1.5){
    g.path(sample(0,tau,80,t=>[cx+r*Math.cos(t),cy-r*Math.sin(t)]),col,w,true,fill);
  }
  const leastSquares=model("哪条直线的竖向误差最小？","拖动斜率，比较五根剩余线段的长度平方之和。","斜率（每格十分之一）",0,20,7,(g,n)=>{
    const a=n/10,b=2,X=[-2,-1,0,1,2],Y=[0,1,1,3,5],p=plot(g,-2.2,2.2,-2.25,6.3),prediction=x=>a*x+b;
    g.path([p.pt(-2,prediction(-2)),p.pt(2,prediction(2))],g.colors.accent,2.5);
    let err=0;
    X.forEach((x,i)=>{const pred=prediction(x),y=Y[i];err+=(y-pred)**2;
      g.line(...p.pt(x,pred),...p.pt(x,y),g.colors.warn,true);
      g.dot(...p.pt(x,pred),g.colors.accent,2.5);g.dot(...p.pt(x,y),g.colors.teal,4);
    });
    label(g,261,217,"\\widehat y="+f(a)+"x+2,\\quad Q="+f(err));
    return "每条红线连接同一横坐标的观测点与预测点。样本横坐标均值为零、纵坐标均值为二，所以给定斜率时最佳截距恒为二。平方和 "+m("Q(a)=10(a-1.2)^2+1.6")+"。"+(n===12?"当前达到最小值 "+m("1.6")+"。":"当前值比最小值大 "+m(f(err-1.6))+"。");
  });
  // Map each index to its cell centre in the standard Hilbert traversal.
  function hilbert(order,index){
    const size=2**order;let x=0,y=0,d=index;
    for(let s=1;s<size;s*=2){
      const rx=Math.floor(d/2)%2,ry=(d%2)^rx;
      if(!ry){if(rx){x=s-1-x;y=s-1-y;}[x,y]=[y,x];}
      x+=s*rx;y+=s*ry;d=Math.floor(d/4);
    }
    return [x,y];
  }
  const peano=model("一条折线怎样访问每个小方格？","把单位方形四分，比较相邻阶如何细化每一段的访问顺序。","希尔伯特近似阶数",1,6,2,(g,n)=>{
    const size=2**n,total=size*size,L=166,x0=61,y0=28,cell=L/size;
    g.rect(x0,y0,L,L,"#f0eef8");
    if(n<=3)for(let j=0;j<=size;j++){
      g.line(x0+j*cell,y0,x0+j*cell,y0+L,g.colors.muted,true);
      g.line(x0,y0+j*cell,x0+L,y0+j*cell,g.colors.muted,true);
    }
    const pts=Array.from({length:total},(_,k)=>{const [i,j]=hilbert(n,k);return [x0+(i+.5)*cell,y0+L-(j+.5)*cell];});
    g.path(pts,g.colors.accent,Math.max(.65,2.3-n*.27));g.dot(...pts[0],g.colors.teal,3.7);g.dot(...pts.at(-1),g.colors.warn,3.7);
    g.text(354,53,"访问的小格","middle",g.colors.ink);label(g,354,90,size+"\\times"+size+"="+total);
    g.text(354,131,"折线长度","middle",g.colors.ink);label(g,354,168,"\\frac{"+(total-1)+"}{"+size+"}");
    return "这是一种希尔伯特型平面填充曲线的近似。此阶折线连接 "+m(total)+" 个格心，相邻格心相距 "+m("1/"+size)+"。任一固定阶只有有限条线段，像的平面面积仍为零；按一致细分得到的极限曲线才覆盖整个方形。";
  });
  const simplex=model("水平切开标准三维单纯形","移动平面，比较斜视图与按实际比例绘制的截面。","切片高度（每格十分之一）",0,10,4,(g,n)=>{
    const t=n/10,h=1-t,P=(x,y,z)=>[68+116*x+49*y,167-29*y-118*z];
    const o=P(0,0,0),x=P(1,0,0),y=P(0,1,0),z=P(0,0,1);
    g.path([o,x,y],g.colors.muted,1.5,true);[o,x,y].forEach(pt=>g.line(...pt,...z,g.colors.muted));
    const sec=[P(0,0,t),P(h,0,t),P(0,h,t)];if(h)g.path(sec,g.colors.teal,2.5,true,"#d6ece9");else g.dot(...z,g.colors.teal,4);
    g.handle(...sec[0],g.colors.teal);
    const B=(a,b)=>[306+108*a,165-108*b];
    g.path([B(0,0),B(1,0),B(0,1)],g.colors.muted,1,true);
    if(h)g.path([B(0,0),B(h,0),B(0,h)],g.colors.teal,2.5,true,"#d6ece9");else g.dot(...B(0,0),g.colors.teal,4);
    label(g,145,212,"z="+f(t));label(g,362,212,"A(z)="+f(h*h/2));
    return "截面满足 "+m("x\\ge0,\\ y\\ge0,\\ x+y\\le1-z")+"，是直角边长 "+m(f(h))+" 的等腰直角三角形。对面积 "+m("(1-z)^2/2")+" 从零到一积分，得到四面体体积 "+m("1/6")+"。";
  });
  simplex.drag=(_x,y)=>10*(167-y)/118;
  const heat=model("固定两端温度，观察第一热模态","推进时间，对比初始温度与当前温度。","时间（每格百分之一）",0,35,7,(g,n)=>{
    const t=n/100,a=Math.exp(-pi*pi*t),p=plot(g,0,1,0,1.07);
    g.path(sample(0,1,80,x=>p.pt(x,Math.sin(pi*x))),g.colors.muted,1.5);
    g.path(sample(0,1,80,x=>p.pt(x,a*Math.sin(pi*x))),g.colors.accent,2.5);
    g.dot(...p.pt(.5,a),g.colors.teal,4);label(g,74,206,"0");label(g,445,206,"1");
    label(g,260,220,"u(1/2,t)=e^{-\\pi^2t}\\approx"+f(a));
    return "在长度一的杆上取热扩散系数一，两端保持零温，无内部热源。初温为 "+m("\\sin(\\pi x)")+"，曲线始终保持同样的空间形状。将 "+m("u=e^{-\\pi^2t}\\sin(\\pi x)")+" 代入可验证 "+m("u_t=u_{xx}")+"；经过 "+m(f(t))+" 时间，峰值只剩初值的 "+m(f(a))+" 倍。";
  });
  const elliptic=model("改变模数，哪部分椭圆积分变化最多？","比较被积曲线与单位高度，注意两个端点。","模数（每格十分之一）",0,10,6,(g,n)=>{
    const k=n/10,F=t=>Math.sqrt(Math.max(0,1-(k*Math.sin(t))**2)),p=plot(g,0,pi/2,0,1.08);
    g.path([p.pt(0,0),...sample(0,pi/2,100,t=>p.pt(t,F(t))),p.pt(pi/2,0)],g.colors.accent,2,true,g.colors.pale);
    g.line(...p.pt(0,1),...p.pt(pi/2,1),g.colors.muted,true);
    g.dot(...p.pt(pi/2,F(pi/2)),g.colors.teal,4);
    const count=256,step=pi/(2*count);let sum=F(0)+F(pi/2);
    for(let j=1;j<count;j++)sum+=(j%2?4:2)*F(j*step);
    const integral=n===0?pi/2:n===10?1:sum*step/3;
    label(g,73,206,"0");label(g,445,206,"\\pi/2");label(g,260,221,"k="+f(k)+",\\quad E(k)\\approx"+f(integral));
    return "阴影为 "+m("E(k)=\\int_0^{\\pi/2}\\sqrt{1-k^2\\sin^2\\theta}\\,d\\theta")+"。固定长半轴 "+m("a")+"，取短半轴 "+m("b=a\\sqrt{1-k^2}")+" 时，椭圆周长为 "+m("4aE(k)")+"。"+(n===0?"圆的积分曲线水平，积分恰为 "+m("\\pi/2")+"。":n===10?"此为短半轴趋零的端点，曲线变为余弦，积分恰为一。":"当前面积采用复合辛普森公式数值估计。");
  });
  const sampling=model("相同样本能否来自另一条不同频率的波？","改变每秒采样数，比较两条波在所有采样时刻的值。","每秒采样数",4,15,8,(g,n)=>{
    const freq=5,alias=Math.abs(freq-n*Math.round(freq/n)),X=t=>59+402*t;
    const wave=(f,t)=>Math.cos(tau*f*t);
    [[66,freq,g.colors.accent],[157,alias,g.colors.teal]].forEach(([cy,ff,col])=>{
      g.line(X(0),cy,X(1),cy,g.colors.muted);
      g.path(sample(0,1,180,t=>[X(t),cy-24*wave(ff,t)]),col,2);
      for(let j=0;j<=n;j++)g.dot(X(j/n),cy-24*wave(ff,j/n),g.colors.warn,3);
    });
    label(g,260,219,"f="+freq+"\\,\\mathrm{Hz},\\quad f_{\\rm alias}="+alias+"\\,\\mathrm{Hz}");
    return "红点按 "+m("\\Delta t=1/"+n)+" 秒等间隔取得。两个频率在采样点 "+m("t_j=j/"+n)+" 给出相同余弦值。"+(alias!==freq?"下图是折回到半采样频率以内的 "+m(alias)+" 赫兹信号，仅凭这些数据无法区分两波。":n===10?"本例恰好每周期采两点，仅有这些观测不能确定一般信号在临界频率的相位。":"在已知信号带宽不超过五赫兹的条件下，现在严格超过两倍带宽；下图与上图重合。");
  });
  const jordan=model("测试点在简单闭曲线的哪一边？","沿水平轴移动点，观察它穿过边界时分类如何改变。","横坐标（每格十分之一）",-18,18,0,(g,n)=>{
    const x=n/10,cx=250,cy=112,sc=69,P=(x,y)=>[cx+sc*x,cy-sc*y];
    const pts=sample(0,tau,151,t=>{const r=1+.2*Math.cos(3*t);return P(r*Math.cos(t),r*Math.sin(t));});
    g.path(pts,g.colors.accent,2.4,true,g.colors.pale);
    g.line(...P(-2,0),...P(2,0),g.colors.muted,true);g.dot(...P(x,0),g.colors.warn,5);
    label(g,260,216,"p=("+f(x)+",0)");
    if(n===-8||n===12)return "测试点在边界曲线上。任何邻域都同时与有界内部和无界外部相交。边界点本身既不属于内部也不属于外部。";
    return "这里的曲线用正半径 "+m("r(\\theta)=1+0.2\\cos(3\\theta)")+" 表示，除首尾外不自交。与水平轴的交点横坐标为 "+m("-0.8,1.2")+"。"+(n>-8&&n<12?"当前点位于有界连通分支，即内部。":"当前点位于无界连通分支，即外部。");
  });
  const orientation=model("圆环的两条正向边界该朝哪边走？","同时沿外边界和内边界前进，观察区域是否一直在行进方向左边。","已走过的角度（十五度一格）",0,24,5,(g,n)=>{
    const t=pi*n/12,cx=242,cy=111,sc=39,P=(r,a)=>[cx+sc*r*Math.cos(a),cy-sc*r*Math.sin(a)];
    circ(g,cx,cy,sc*2,g.colors.muted,g.colors.pale);circ(g,cx,cy,sc,g.colors.muted,"white");
    [[2,1,g.colors.accent],[1,-1,g.colors.teal]].forEach(([r,sign,col])=>{
      if(n)g.path(sample(0,t,Math.max(6,n*4),a=>P(r,sign*a)),col,2.8);
      const end=P(r,sign*t),dx=-sign*Math.sin(sign*t),dy=-sign*Math.cos(sign*t);
      g.dot(...end,col,3.5);arrow(g,end,[end[0]+14*dx,end[1]+14*dy],col);
    });
    label(g,260,218,"\\theta="+(15*n)+"^\\circ");
    return "外圈逆时针、内圈顺时针，材料区域都留在左侧。对面积形式的边界积分 "+m("\\tfrac12\\int(x\\,dy-y\\,dx)")+"，当前两段各贡献 "+m("2\\theta")+" 与 "+m("-\\theta/2")+"（角度以弧度计）。"+(n===24?"走完一周后总和为 "+m("3\\pi")+"，等于圆环的面积。":"完成两圈后，内孔对应的面积会从外圆的面积中扣除。");
  });
  const irrotational=model("同一个无旋场中，绕孔与不绕孔的闭路","同步沿两条圆形路径行走，比较角度变化产生的线积分。","路径进度（十五度一格）",0,24,8,(g,n)=>{
    const t=n*pi/12,cx=243,cy=111,sc=47,P=(x,y)=>[cx+sc*x,cy-sc*y];
    circ(g,cx,cy,1.8*sc,g.colors.muted,g.colors.pale);circ(g,cx,cy,.37*sc,g.colors.muted,"white");
    const large=a=>P(Math.cos(a),Math.sin(a)),small=a=>P(1.18+.39*Math.cos(a),.39*Math.sin(a));
    g.path(sample(0,tau,80,large),g.colors.muted,1.1,true);g.path(sample(0,tau,60,small),g.colors.muted,1.1,true);
    if(n){
      g.path(sample(0,t,Math.max(8,n*4),large),g.colors.accent,2.5);
      g.path(sample(0,t,Math.max(8,n*4),small),g.colors.teal,2.5);
    }
    g.dot(...large(t),g.colors.accent,4);g.dot(...small(t),g.colors.teal,4);g.dot(cx,cy,g.colors.warn,2.4);
    const arg=Math.atan2(.39*Math.sin(t),1.18+.39*Math.cos(t));
    label(g,260,218,"\\int_{C_1}F\\cdot dr\\approx"+f(t)+",\\quad\\int_{C_2}F\\cdot dr\\approx"+f(arg));
    return "圆环内 "+m("F=(-y,x)/(x^2+y^2)")+" 处处无旋，沿曲线的积分等于连续追踪的辐角变化。紫圈包围原点，绿圈完全在孔的右侧。"+(n===24?"整周后紫圈得到 "+m("2\\pi")+"，绿圈得到零：在这个非单连通域，无旋不足以推出所有闭路积分为零。":"紫圈的辐角持续增加；绿圈的辐角只在零附近往返，闭合后回到零。");
  });
  const byId=new Map([
    ["u12-least-squares",leastSquares],["u13-peano",peano],["u13-simplex",simplex],
    ["u14-heat",heat],["u15-elliptic",elliptic],["u16-sampling",sampling],
    ["u14-jordan",jordan],["u14-planar-orientation",orientation],["u14-rotationfield",irrotational]
  ]);
  window.AtlasModels.byBook.analysis2=(entry,chapter)=>byId.get(entry.id)||previous(entry,chapter);
})();

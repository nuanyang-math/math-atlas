(() => {
  "use strict";

  const {math,number,decimal,span,plot,circle,diagram}=AtlasPlots;
  const tex=String.raw;
  const models=new Map();
  const add=(source,ids,branch,model)=>{
    for(const id of ids) {
      const key=source+"/"+id;
      if(!models.has(key)) models.set(key,{});
      models.get(key)[branch]=model;
    }
  };
  function draggable(model,drag) {
    return Object.assign(model,{drag});
  }

  const parameter=(key,label,min,max,start,step=.1)=>({key,label,min,max,start,step});
  function boundWitness(lower) {
    const model=diagram(lower?"在下确界右侧找见证":"在上确界左侧找见证",
      "改变集合端点、初始误差，也可以选择误差带里的见证点，再逐次缩小误差。",
      "误差减半次数",{min:0,max:14,start:0},(g,k,choice,{limit,length,initial,ratio})=>{
        const sign=lower?1:-1,other=limit+sign*length;
        const eps=initial*2**(-k),distance=Math.min(eps,length)*ratio,x=limit+sign*distance;
        const range=lower?"("+number(limit)+","+number(other)+"]":"("+number(other)+","+number(limit)+")";
        const edge=lower?117:407,end=lower?445:75;
        const X=v=>edge+(v-limit)*(end-edge)/(other-limit);
        g.line(49,83,478,83);g.line(edge,83,end,83,g.colors.accent);
        g.dot(edge,83,g.colors.teal,5.2);g.dot(edge,83,"#f1effa",3);
        g.dot(end,83,g.colors.accent,5.2);
        if(!lower)g.dot(end,83,"#f1effa",3);
        g.dot(X(x),83,g.colors.warn,4.3);
        g.text(edge,55,math("s="+number(limit)));g.text(end,111,math(number(other)));
        g.text(260,25,math("S="+range+"\\qquad\\varepsilon="+decimal(eps)));
        const y=174,left=84,right=435,s=lower?left:right,e=lower?right:left;
        const witness=s+(e-s)*distance/eps;
        g.text(260,140,"误差带的放大图");
        g.line(left,y,right,y,g.colors.accent);
        g.dot(s,y,g.colors.teal,5.2);g.dot(s,y,"#f1effa",3);g.dot(witness,y,g.colors.warn,5);
        g.text(s,202,math("s"));g.text(e,202,math("s"+(lower?"+":"-")+"\\varepsilon"));
        g.text(witness,160,math("x"),"middle",g.colors.warn);
        return math("s="+number(limit))+" 是集合的"+(lower?"下":"上")+"界。现在 "+
          math(lower?"s<x<s+\\varepsilon":"s-\\varepsilon<x<s")+" 且 "+math("x\\in S")+
          "。橙点离端点约 "+math(decimal(distance))+"，仍在误差带内。";
      });
    model.parameters=[parameter("limit","端点 "+math("s"),-5,5,lower?2:1),
      parameter("length","区间长度",.1,5,lower?3:1),parameter("initial","初始误差",.01,5,.5,.01),
      parameter("ratio","见证点比例",.02,.98,.5,.01)];
    return model;
  }
  add("analysis1",["analysis1-2-3"],"analysis",boundWitness(false));
  add("analysis1",["analysis1-2-54"],"analysis",boundWitness(true));

  add("analysis1",["analysis1-2-4"],"analysis",diagram(
    "有限前缀不断变长，所有上界仍从同一点开始",
    "逐项展示集合。比较已经显示的最大值和整个无限集合的最小上界。",
    "已经列出的项数",{min:1,max:24,start:3},(g,n)=>{
      const X=x=>80+276*x,a=k=>1-1/k;
      g.text(47,32,math("S=\\{1-1/k:k\\ge1\\}"),"start");
      g.line(56,77,480,77);g.line(56,162,480,162);
      for(let k=1;k<=n;k++)g.dot(X(a(k)),77,k===n?g.colors.warn:g.colors.accent,3.8);
      g.line(X(1),43,X(1),179,g.colors.teal,true);
      g.dot(X(1),77,g.colors.teal,5.4);g.dot(X(1),77,"#f1effa",3);
      g.arrow([X(1),162],[480,162],g.colors.teal,3.5);
      g.dot(X(1),162,g.colors.teal,5.2);
      g.text(X(0),101,math("0"));g.text(X(1),105,math("1"));
      g.text(470,68,"已列出的元素","end");
      g.text(470,143,"整个集合的上界","end",g.colors.teal);
      g.text(470,204,math("[1,+\\infty)"),"end");
      return "已列出的最大值为 "+math("1-1/"+n)+"。整个集合的每一项都小于 "
        +math("1")+"，而任一 "+math("M<1")+" 都会被下标 "+math("k>1/(1-M)")+" 的项超过。"
        +" 因此上界集合有一个最小元素 "+math("1")+"。";
    }));

  function nested(showPoint) {
    return diagram(showPoint?"找出一直留在每个区间里的点":"检查逐层嵌套与长度",
      "每一步多显示一层闭区间。左右端点同时靠近同一个位置，比较相邻两层的长短。",
      "已显示的层数",{min:1,max:8,start:2},(g,n)=>{
        const X=x=>300+134*(x-1);
        const L=k=>1-2**(-k),R=k=>1+2**(-k);
        const y0=39,gap=21;
        g.line(X(1),15,X(1),208,g.colors.teal,true);
        for(let k=1;k<=n;k++){
          const y=y0+(k-1)*gap;
          const color=k===n?g.colors.warn:g.colors.accent;
          g.text(122,y+5,math("I_{"+k+"}"),"end");
          g.line(X(L(k)),y,X(R(k)),y,color);
          g.dot(X(L(k)),y,color,3.1);g.dot(X(R(k)),y,color,3.1);
          if(showPoint)g.dot(X(1),y,g.colors.teal,3.1);
        }
        g.text(300,227,math("1"));
        g.text(500,28,math("I_k=[1-2^{-k},\\;1+2^{-k}]"),"end");
        return math("I_{k+1}\\subset I_k")+"，第 "+math(n)+" 层的长度是 "+math("2^{1-"+n+"}")+"。"
          +(showPoint
            ?"每一层都含有 "+math("1")+"。任何与 "+math("1")+" 不同的点，最终会因区间半径 "+math("2^{-k}")+" 小于它到 "+math("1")+" 的距离而被排除。"
            :"每一步在两侧各向中间缩进，下一层的长度正好是这一层的一半。两端都属于各自的闭区间。");
      });
  }
  add("analysis1",["analysis1-2-25"],"analysis",nested(false));
  add("analysis1",["analysis1-2-26"],"analysis",nested(true));

  function fraction(p,q) {
    let a=Math.abs(p),b=q;
    while(b) [a,b]=[b,a%b];
    return "\\frac{"+p/a+"}{"+q/a+"}";
  }
  const cauchy=diagram("给定误差，再检查所有尾项",
    "输入误差与尾部起点。把项号设为零可让系统选点，也可自己指定两项核对。",
    math("N")+"（尾项从 "+math("N+1")+" 开始）",{min:1,max:240,start:2},(g,n,denom,{epsilon,first,second,scale})=>{
      const j=n+1,topTerm=scale/j,lowerGap=topTerm-epsilon,tolerance=1e-13;
      const fails=lowerGap>tolerance;
      const witness=fails?Math.max(j+1,Math.ceil(scale/lowerGap-1e-10)):2*j;
      const m=first||j,k=second||witness,inTail=m>=j&&k>=j;
      const gap=scale*Math.abs(m-k)/(m*k);
      const upper=2**Math.ceil(Math.log2(Math.max(32,k,m,j)));
      const X=z=>49+425*Math.log(z)/Math.log(upper);
      const axisMax=Math.max(scale,epsilon)*1.06,Y=z=>190-150*z/axisMax;
      g.line(49,190,477,190);g.line(49,34,49,192);
      g.rect(X(j),Y(epsilon),Math.max(0,477-X(j)),190-Y(epsilon),g.colors.pale);
      g.line(X(j),38,X(j),190,g.colors.accent,true);
      g.line(X(j),Y(epsilon),477,Y(epsilon),g.colors.teal,true);
      const items=new Set([m,k,j,...Array.from({length:Math.min(36,upper)},(_,i)=>i+1)]);
      const interval=Math.max(1,Math.ceil(Math.log2(upper)/8));
      for(let t=0;t<=Math.log2(upper);t+=interval){
        items.add(2**t);
        g.text(X(2**t),210,math(2**t));
      }
      items.add(upper);
      for(const i of items)g.dot(X(i),Y(scale/i),i===m||i===k?g.colors.warn:i<j?g.colors.muted:g.colors.accent,i===m||i===k?4.6:2.6);
      g.line(X(m),Y(scale/m),X(k),Y(scale/k),g.colors.warn,true);
      g.text(49,25,math("a_i=\\frac{"+number(scale)+"}{i}"),"start");
      g.text(478,234,"项号（对数刻度）","end");
      const condition=fails?"存在一对尾项违反这个误差要求。":"尾项的任意两项都满足这个误差要求。";
      if(!inTail)return "第 "+math(m)+"、"+math(k)+" 项中有一项落在尾部之外。至少取第 "+math(j)+" 项。"+condition;
      const relation=Math.abs(gap-epsilon)<=tolerance?"恰好等于":gap>epsilon?"大于":"小于";
      return math("|a_{"+m+"}-a_{"+k+"}|\\approx"+decimal(gap))+"，"+relation+"误差 "+math(epsilon)+"。"+condition;
    });
  cauchy.caseLabel="误差预设";
  cauchy.casePresets=true;
  cauchy.cases=[8,4,16].map(d=>({label:math(fraction(1,d)),value:d}));
  cauchy.parameters=[parameter("epsilon","允许的距离 "+math("\\varepsilon"),.0001,2,denom=>1/denom,.0001),
    parameter("scale","首项 "+math("a_1"),.05,2,1,.05),
    parameter("first","第一项号（零为自动）",0,2000,0,1),parameter("second","第二项号（零为自动）",0,2000,0,1)];
  add("analysis1",["analysis1-2-32"],"analysis",cauchy);

  const detPoint=(x,y)=>[175+35*x,119-32*y];
  const determinant=draggable(diagram("拖动列向量，比较有向面积",
    "两列向量都可以拖动或输入坐标。让它们共线或交换翻转方向，观察面积和行列式。",
    "第二列纵坐标 "+math("v_y"),{min:-1.5,max:1.5,step:.05,start:1.2},(g,t,choice,{ux,uy,vx})=>{
      const o=detPoint(0,0),u=detPoint(ux,uy),v=detPoint(vx,t),sum=detPoint(ux+vx,uy+t);
      g.line(35,o[1],318,o[1]);g.line(o[0],224,o[0],16);
      const det=Number((ux*t-uy*vx).toFixed(5));
      const tone=det<0?g.colors.warn:det>0?g.colors.teal:g.colors.muted;
      g.path([o,u,sum,v],tone,2,true,det<0?"#f8dce3":"#d5edeb");
      g.arrow(o,u,g.colors.accent,2.5);g.arrow(o,v,tone,2.5);
      g.text(333,70,math("u=("+number(ux)+","+number(uy)+")"),"start");
      g.text(333,105,math("v=("+number(vx)+","+number(t)+")"),"start");
      g.text(333,140,math("\\det[u\\ v]="+number(det)),"start",tone);
      g.text(333,175,math("\\text{面积}="+number(Math.abs(det))),"start");
      g.handle(...u,g.colors.accent,"u");
      g.handle(...v,tone,"v");
      if(!det)return "两个向量线性相关，平行四边形的面积为零。";
      return math("\\det[u\\ v]=u_xv_y-u_yv_x="+number(det))+"。从第一列到第二列的较小转角为"+
        (det>0?"逆时针，行列式为正。":"顺时针，行列式为负。")+"普通面积为 "+math(number(Math.abs(det)))+"。";
    }),(x,y,_start,{name})=>{
      const a=(x-175)/35,b=(119-y)/32;
      return name==="u"?{ux:a,uy:b}:{vx:a,n:b};
    });
  determinant.parameters=[parameter("ux",math("u_x"),-2,2,2,.05),parameter("uy",math("u_y"),-1.5,1.5,1,.05),
    parameter("vx",math("v_x"),-2,2,1,.05)];
  add("linear",["lin-d-19-0"],"geometry",determinant);

  const volumePoint=(x,y,z)=>[220+54*x-35*y,137-16*x-22*y-37*z];
  add("linear",["lin-d-25-1"],"geometry",draggable(diagram(
    "改变第三列向量的高度","底面两列向量保持固定。拖动红点，观察高度、有向体积和行列式展开的关系。",
    math("t"),{min:-1.5,max:1.5,step:.1,start:1},(g,t)=>{
      const face=z=>[volumePoint(0,0,z),volumePoint(2,0,z),volumePoint(3,1,z),volumePoint(1,1,z)];
      const base=face(0),top=face(t),tone=t<0?g.colors.warn:g.colors.teal;
      g.path(base,g.colors.accent,1.8,true,"#e1ddf6");
      g.path(top,tone,2,true,t<0?"#f8dce377":"#d5edeb77");
      base.forEach((p,i)=>g.line(...p,...top[i],tone,true));
      g.arrow(base[0],base[1],g.colors.accent,2.5);g.arrow(base[0],base[3],g.colors.accent,2.5);
      g.arrow(base[0],top[0],tone,2.8);
      g.text(105,49,math(tex`w=(0,0,`+number(t)+")"));
      g.text(407,181,math(tex`\det[u\ v\ w]=`+number(2*t)));
      g.text(407,206,math(tex`\text{体积}=`+number(2*Math.abs(t))));
      g.handle(...top[0]);
      return "底面由 "+math(tex`u=(2,0,0),\ v=(1,1,0)`)+" 张成，面积为 "
        +math("2")+"。沿第一列展开得到 "+math(tex`2\begin{vmatrix}1&0\\0&t\end{vmatrix}=2t`)+"。高度取绝对值得到普通体积。";
    }),(_x,y)=>(137-y)/37));

  const trianglePoint=(x,y)=>[136+62*x,154-62*y];
  add("analysis1",["analysis1-1-22"],"geometry",draggable(diagram(
    "比较直达与经过第三点的距离","上下拖动红点，观察什么时候两段路的总长恰好等于直达距离。",
    math("t"),{min:-1.2,max:2.2,step:.1,start:1.5},(g,t)=>{
      const a=trianglePoint(0,0),b=trianglePoint(2,t),c=trianglePoint(4,0);
      g.path([a,b,c],g.colors.accent,2,true,"#e1ddf699");
      g.line(...a,...c,g.colors.teal);
      g.dot(...a,g.colors.teal);g.dot(...c,g.colors.teal);
      g.text(a[0]-12,a[1]+22,math("A"));
      g.text(c[0]+12,c[1]+22,math("C"));
      g.text(b[0]-25,b[1]-10,math("B"));
      g.handle(...b);
      return math(tex`|AB|+|BC|=2\sqrt{4+t^2}\approx`+number(2*Math.hypot(2,t)))
        +"，而 "+math("|AC|=4")+"。"+(t===0?"此时三点依次共线，两段之和恰好等于直达距离。":"此时折线长严格大于直达距离。");
    }),(_x,y)=>(154-y)/62));

  const thetaPoint=angle=>[160+77*Math.cos(angle),116-77*Math.sin(angle)];
  function angleDrag(x,y) {
    const a=Math.atan2(116-y,x-160)*180/Math.PI;
    return a<0?a+360:a;
  }
  add("analysis2",["d12-1-2","t12-1-1"],"geometry",draggable(diagram(
    "转动单位向量，读出该方向的斜率","沿圆周拖动红点，比较单位向量与梯度的夹角。",
    "方向角（度）",{min:0,max:360,start:30},(g,n)=>{
      const a=n*Math.PI/180,u=[Math.cos(a),Math.sin(a)],v=thetaPoint(a);
      const origin=[160,116],tip=[246,73],slope=2*u[0]+u[1];
      g.line(58,116,278,116);g.line(160,216,160,18);
      circle(g,origin,77,g.colors.muted);
      g.arrow(origin,tip,g.colors.teal,2.4);g.arrow(origin,v,g.colors.accent,2.7);
      g.text(315,67,math(tex`f(x,y)=2x+y`),"start");
      g.text(315,104,math(tex`\nabla f=(2,1)`),"start",g.colors.teal);
      g.text(315,145,math(tex`D_u f\approx`+number(slope)),"start");
      g.handle(...v);
      return "沿 "+math(tex`u=(\cos\theta,\sin\theta)`)+" 的差商对任意正步长都等于 "
        +math(tex`2\cos\theta+\sin\theta`)+"，就是梯度在该单位方向的投影。";
    }),angleDrag));

  function metricGeometry(g,t) {
    const angles=span(0,2*Math.PI,80);
    const center=119,scale=49,cy=117,y=.6;
    const measures=[Math.abs(t)+y,Math.hypot(t,y),Math.max(Math.abs(t),y)];
    [1,2,Infinity].forEach((p,i)=>{
      const cx=center+i*140;
      const point=(x,y)=>[cx+scale*x,cy-scale*y];
      g.line(cx-69,cy,cx+69,cy);g.line(cx,cy+64,cx,cy-67);
      const points=angles.map(a=>{
        const x=Math.cos(a),y=Math.sin(a);
        const r=p===1?Math.abs(x)+Math.abs(y):p===2?1:Math.max(Math.abs(x),Math.abs(y));
        return point(x/r,y/r);
      });
      g.path(points,g.colors.accent,2,true,"#e1ddf6a0");
      g.line(...point(0,0),...point(t,y),g.colors.teal,true);
      g.handle(...point(t,y));
      g.text(cx,204,math("d_{"+(["1","2","\\infty"][i])+"}="+number(measures[i],3)));
    });
    return "三个图共用一点 "+math("P=("+number(t)+",0.6)")+"。单位球的边界是距离等于 "+math("1")+" 的点。"
      +" 比较三种距离与 "+math("1")+" 的大小，判断点在球内、球面或球外。";
  }
  add("functional",["metric","metric-ball","metric-closed-ball","metric-sphere","norm","normed-space"],"geometry",
    draggable(diagram("用三把尺量同一个点","拖动任意图中的红点，比较同一个点何时到达各自的单位球面。",
      "点的横坐标",{min:-1.25,max:1.25,step:.05,start:.4},metricGeometry),
      (x,_y,start)=>{
        const center=start.x<189?119:start.x<329?259:399;
        return (x-center)/49;
      }));

  const contraction=diagram("在圆盘与圆环中收缩闭路",
    "同步缩小两条闭路。比较哪条闭路能收为一点，哪条先遇到补集中的孔。",
    "收缩进度",{min:0,max:100,step:5,start:0},(g,n)=>{
      const centers=[[147,119],[372,119]],radius=82,hole=29,initial=61;
      const attempt=initial*(1-n/100),stopped=attempt<=hole;
      const ringRadius=stopped?initial/2:attempt;
      g.text(147,24,"圆盘");g.text(372,24,"圆环");
      circle(g,centers[0],radius,g.colors.accent,"#e2def5");
      circle(g,centers[1],radius,g.colors.accent,"#e2def5");
      circle(g,centers[1],hole,g.colors.warn,"#f1effa");
      if(attempt>0) circle(g,centers[0],attempt,g.colors.teal);
      else g.dot(...centers[0],g.colors.teal,5);
      circle(g,centers[1],ringRadius,g.colors.teal);
      if(stopped){
        if(attempt>0) circle(g,centers[1],attempt,g.colors.warn);
        else g.dot(...centers[1],g.colors.warn,4);
      }
      g.text(147,226,n===100?"已收缩成点":"闭路始终在域内");
      g.text(372,226,stopped?"红色是会穿孔的候选":"绿色是域内闭路");
      return stopped
        ?"圆环中的同心闭路可以继续靠近内边界，但不能碰到它。对孔中心的绕数是 "
          +math("1")+"，在域内连续变形时保持不变，点的绕数是 "+math("0")+"。"
        :"从同样的半径开始收缩，两条绿色闭路仍各自在域内。继续调小，比较接近中心时两种情况的差别。";
    });
  const connectivity=draggable(diagram("改变边界形状，数补集连通分支",
    "拖动外边界右上方的点，把圆形域拉成方形域。对比实心区域和带孔区域的补集。",
    "变形进度",{min:0,max:100,step:5,start:0},(g,n)=>{
      const centers=[147,372],angles=span(0,2*Math.PI,80),t=n/100;
      const shape=(cx,r)=>angles.map(a=>{
        const x=Math.cos(a),y=Math.sin(a),s=(1-t)+t/Math.max(Math.abs(x),Math.abs(y));
        return [cx+r*s*x,120-r*s*y];
      });
      centers.forEach(cx=>g.path(shape(cx,73),g.colors.accent,2,true,"#e1ddf6"));
      g.path(shape(372,31),g.colors.warn,2,true,"#f1effa");
      const d=73*(Math.SQRT1_2+(1-Math.SQRT1_2)*t);
      for(const cx of centers)g.handle(cx+d,120-d,g.colors.teal,String(cx));
      g.text(147,25,"实心区域");g.text(372,25,"带一个孔");
      g.text(147,224,math(tex`\#\pi_0(S^2\setminus D)=1`));
      g.text(372,224,math(tex`\#\pi_0(S^2\setminus D)=2`));
      return "第一个域的补集只有外部这一块。第二个域的补集还含有内部的孔，外部含无穷远点。连续拉伸边界的整个过程中，补集的连通分支数保持不变。";
    }), (x,y,_start,{name})=>{
      const d=(x-Number(name)+120-y)/2;
      return 100*(d/73-Math.SQRT1_2)/(1-Math.SQRT1_2);
    });
  add("analysis2",["u14-planar-connected","u14-multiply-connected"],"topology",contraction);
  add("complex",["simply-connected-complex"],"topology",contraction);
  add("complex",["connectivity-order"],"topology",connectivity);

  const flowPlot=g=>plot(g,[-2,2],[-4,4],[45,24,470,197]);
  const flow=draggable(diagram("在方向场中拖动初值",
    "拖动红点设置初始时刻和初始值，也可改变方程的增长项与常数项。箭头方向为时间增加。",
    "初始值 "+math("y_0"),{min:-3,max:3,step:.05,start:.5},(g,y0,choice,{a,b,t0})=>{
      const p=flowPlot(g);
      for(const x of span(-2,2,12)) {
        for(const y of span(-4,4,8)) {
          const [cx,cy]=p.point(x,y);
          const dx=p.X(1)-p.X(0),dy=(p.Y(1)-p.Y(0))*(a*y+b),len=Math.hypot(dx,dy);
          g.arrow([cx-8*dx/len,cy-8*dy/len],[cx+8*dx/len,cy+8*dy/len],g.colors.muted,1.2,5);
        }
      }
      const solution=t=>{
        const dt=t-t0;
        return a===0?y0+b*dt:y0*Math.exp(a*dt)+b*Math.expm1(a*dt)/a;
      };
      p.curve(solution,g.colors.accent);
      g.handle(...p.point(t0,y0),g.colors.warn,"initial");
      g.text(497,p.Y(0)+5,math("t"));g.text(p.X(0)-13,17,math("y"));
      const equation="y'="+number(a)+"y"+(b<0?"":"+")+number(b);
      g.text(380,225,math(equation));
      return math(equation)+"，初始条件 "+math("y("+number(t0)+")="+number(y0))+
        "。该解在 "+math("t=1")+" 处约为 "+math(decimal(solution(1)))+"。";
    }),(x,y)=>({t0:(x-45)*4/425-2,n:4-(y-24)*8/173}));
  flow.parameters=[parameter("a","增长系数 "+math("a"),-2,2,1,.05),
    parameter("b","常数项 "+math("b"),-2,2,0,.05),parameter("t0","初始时刻 "+math("t_0"),-1.5,1.5,0,.05)];
  add("ode",["ode-solution","initial-value"],"dynamics",flow);

  const iterations=[{x:2,e:2-Math.SQRT2}];
  for(let i=1;i<=6;i++){
    const {x,e}=iterations.at(-1);
    iterations.push({x:(x+2/x)/2,e:e*e/(2*x)});
  }
  add("analysis1",["analysis1-5-22","analysis1-5-23"],"numerical",diagram(
    "逐轮跟踪牛顿法的误差","每前进一步，比较近似值与误差。纵轴画误差的十进对数，以便看见很小的误差。",
    "迭代轮数",{min:0,max:6,start:0},(g,n)=>{
      const p=plot(g,[0,6],[-73,1],[60,27,467,195]);
      for(const k of [0,-20,-40,-60]) {
        g.line(p.X(0),p.Y(k),p.X(6),p.Y(k),g.colors.muted,true);
        g.text(51,p.Y(k)+5,math(k),"end");
      }
      for(let k=0;k<=6;k++)p.tickX(k);
      const points=iterations.slice(0,n+1).map(({e},k)=>[k,Math.log10(e)]);
      p.paths(points);
      points.forEach(([k,e])=>p.dot(k,e,k===n?g.colors.warn:g.colors.accent,4.4));
      g.text(55,18,math(tex`\log_{10}e_k`));g.text(488,215,math("k"));
      const {x,e}=iterations[n];
      return math("x_{"+n+"}\\approx"+number(x,14))+"，误差 "
        +math(tex`e_`+"{"+n+tex`}\approx`+decimal(e))+"。这里用 "+math(tex`e_{k+1}=e_k^2/(2x_k)`)
        +" 递推估计误差，避免两个近似相等的小数直接相减。";
    }));

  add("abstract",["abstract-def-1-36","abstract-def-1-37"],"number",diagram(
    "沿模十二的余数轮移动","从任意整数出发。每加上十二，指针就绕一圈，回到同一剩余类。",
    "整数代表元",{min:-12,max:24,start:5},(g,n)=>{
      const o=[164,121],p=(i,r)=>[o[0]+r*Math.sin(i*Math.PI/6),o[1]-r*Math.cos(i*Math.PI/6)];
      const r=(n%12+12)%12,q=(n-r)/12;
      circle(g,o,74,g.colors.accent);
      for(let i=0;i<12;i++){
        g.dot(...p(i,74),i===r?g.colors.warn:g.colors.muted,i===r?6:2.6);
        const [x,y]=p(i,95);g.text(x,y+5,math(i));
      }
      g.arrow(o,p(r,66),g.colors.warn,2.4);
      g.text(325,80,math(n+"=12("+q+")+"+r),"start");
      g.text(325,140,math(n+tex`\equiv `+r+tex`\pmod{12}`),"start",g.colors.teal);
      return math(tex`[`+n+tex`]_{12}=[`+r+tex`]_{12}`) +"。所有落在这个刻度的整数都可写成 "
        +math(r+tex`+12k,\quad k\in\mathbb Z`) +"。";
    }));

  function normalSamples(seed,count) {
    let state=seed;
    const uniform=()=>{
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      return (state+1)/4294967297;
    };
    return Array.from({length:count},()=>Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform()));
  }
  const probabilities=normalSamples(53821,200);
  const totals=[0];
  for(const z of probabilities)totals.push(totals.at(-1)+Number(Math.abs(z)<=Math.SQRT2));
  add("analysis1",["analysis1-7-71"],"probability",diagram(
    "累计样本，比较频率与曲线下面积","增加抽样次数。把教材曲线除以总面积，使它成为密度，再计算落在中间区间的比例。",
    "累计抽样次数",{min:1,max:200,start:1},(g,n)=>{
      const p=plot(g,[0,200],[0,1.04],[58,24,470,191]);
      const target=.8427007929;
      for(const k of [0,50,100,150,200])p.tickX(k);
      for(const r of [0,.5,1])g.text(46,p.Y(r)+5,math(r),"end");
      g.line(...p.point(0,target),...p.point(200,target),g.colors.teal,true);
      p.paths(totals.slice(1,n+1).map((hit,i)=>[i+1,hit/(i+1)]));
      p.dot(n,totals[n]/n,g.colors.warn,4);
      g.text(460,p.Y(target)-10,math(tex`p\approx0.8427`),"end");
      return "对密度 "+math(tex`f(x)=e^{-x^2}/\sqrt\pi`)+"，"
        +math(tex`\mathbb P(|X|\le1)=\int_{-1}^1 f(x)\,dx\approx0.8427`)
        +"。当前频率为 "+math(tex`\frac{`+totals[n]+"}{"+n+tex`}\approx`+number(totals[n]/n))+"。";
    }));

  const data=[[-2,-2],[-1,-1],[1,0],[2,3]];
  add("analysis2",["u12-least-squares"],"optimization",draggable(diagram(
    "调节斜率，比较残差平方和","给定四点的均值都为零，每个斜率下的最优截距均为零。拖动红点改变斜率。",
    "斜率",{min:-1.5,max:2.5,step:.1,start:.2},(g,s)=>{
      const p=plot(g,[-2.35,2.35],[-5.5,5.5],[43,25,310,204]);
      p.curve(x=>s*x,g.colors.accent);
      for(const [x,y] of data) {
        g.line(...p.point(x,y),...p.point(x,s*x),g.colors.teal,true);
        p.dot(x,y,g.colors.ink);
      }
      g.handle(...p.point(2,2*s));
      const q=plot(g,[-1.5,2.5],[0,74],[346,33,494,187]);
      const objective=a=>10*(a-1.1)**2+1.9;
      q.curve(objective,g.colors.teal);q.dot(s,objective(s),g.colors.warn,4.5);
      q.dot(1.1,1.9,g.colors.teal,3.5);q.tickX(1.1);
      g.text(350,23,math("Q(a,0)"),"start");
      g.text(55,228,"虚线显示竖向残差","start");
      return math(tex`Q(`+number(s)+",0)="+number(objective(s)))+"。残差平方和为 "
        +math(tex`Q(a,0)=10(a-1.1)^2+1.9`)+"，在 "+math("a=1.1")+" 处达到最小值。";
    }),(_x,y)=>(5.5-(y-25)*11/179)/2));

  const sigma=.65,beta=1.1,margin=1.96*sigma/Math.sqrt(10);
  const noise=normalSamples(72485,32*data.length);
  const slopes=Array.from({length:32},(_,i)=>beta+data.reduce((sum,[x],j)=>sum+x*noise[i*data.length+j]*sigma,0)/10);
  add("analysis2",["u12-least-squares"],"statistics",diagram(
    "重复抽样看区间覆盖","逐批生成四个带噪观测值，比较拟合所得区间是否盖住真实斜率。",
    "抽样批数",{min:1,max:32,start:6},(g,n)=>{
      const x=a=>68+350*(a-.22)/1.76;
      g.line(x(beta),21,x(beta),185,g.colors.ink,true);
      g.text(x(beta),17,math(tex`\beta=1.1`));
      g.line(57,193,438,193);
      for(const a of [.5,1,1.5]){g.line(x(a),190,x(a),197);g.text(x(a),216,math(a));}
      const covers=s=>Math.abs(s-beta)<=margin;
      const recent=Math.max(0,n-8);
      for(let i=recent;i<n;i++){
        const s=slopes[i],y=37+(i-recent)*20,color=covers(s)?g.colors.teal:g.colors.warn;
        g.line(x(s-margin),y,x(s+margin),y,color);
        g.dot(x(s),y,color,3.4);
        g.text(45,y+5,math(i+1),"end");
      }
      const hits=slopes.slice(0,n).filter(covers).length;
      g.text(510,208,math(tex`\hat\beta`),"end");
      return "固定横坐标，误差独立服从 "+math(tex`N(0,0.65^2)`)+"。拟合斜率的区间为 "
        +math(tex`\hat\beta\pm 1.96\frac{0.65}{\sqrt{10}}`)+"。目前有 "
        +math(hits+"/"+n)+" 个区间覆盖真实斜率，图中保留最近八批。";
    }));

  window.AtlasCourseModels={forLesson:(source,id)=>models.get(source+"/"+id)||{}};
})();

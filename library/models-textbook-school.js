(() => {
  "use strict";

  const {math, number, decimal, span, plot, circle, diagram} = AtlasPlots;
  const models = Object.create(null);
  function model(key, title, prompt, parameter, range, draw) {
    models[key] = diagram(title, prompt, parameter, range, draw);
  }
  function cases(key, label, options) {
    models[key].caseLabel = label;
    models[key].cases = options.map((label, value) => ({label, value}));
  }
  const parameter=(key,label,min,max,start,step=.1)=>({key,label,min,max,start,step});
  function tune(key, parameters, drag) {
    Object.assign(models[key],{parameters,drag});
  }

  const tex = (g, x, y, source, anchor) => g.text(x, y, math(source), anchor);
  const radians = degrees => degrees * Math.PI / 180;
  const distance = ([x,y], [u,v]) => Math.hypot(x-u, y-v);
  const lerp = ([x,y], [u,v], t) => [x+t*(u-x), y+t*(v-y)];
  const polar = ([x,y], radius, angle) => [x+radius*Math.cos(angle), y-radius*Math.sin(angle)];
  const arc = (g, origin, radius, start, end, color, width=2.5) =>
    g.path(span(start, end, 42).map(angle => polar(origin, radius, angle)), color, width);
  const unit = n => number(n, 3);
  const sum = values => values.reduce((total, value) => total + value, 0);
  const pair = (x,y) => "("+unit(x)+","+unit(y)+")";
  const signed = n => (n<0?"":"+")+unit(n);
  const paint = {teal:"#d8ece9", gold:"#f6e1bb", red:"#f4d8db"};
  function point(g, xy, label, color=g.colors.accent, dx=0, dy=-9) {
    g.dot(...xy, color);
    if (label) tex(g, xy[0]+dx, xy[1]+dy, label);
  }
  function axes(g, xRange=[-6,6], yRange=[-3,3], bounds=[48,21,472,202]) {
    const p = plot(g, xRange, yRange, bounds);
    const [left,top,right,bottom] = bounds;
    const ox = p.X(Math.max(xRange[0], Math.min(xRange[1], 0)));
    const oy = p.Y(Math.max(yRange[0], Math.min(yRange[1], 0)));
    tex(g, right+12, oy+4, "x");
    tex(g, ox, top-6, "y");
    return p;
  }
  function line(g, a, b, color, dashed=false) {
    g.line(...a, ...b, color, dashed);
  }
  function lineThrough(g, origin, angle, extent, color) {
    line(g, polar(origin, extent, angle+Math.PI), polar(origin, extent, angle), color);
  }
  function numberAxis(g, y, min=-6, max=6) {
    const X = x => 54+(x-min)*408/(max-min);
    g.arrow([36,y], [487,y], g.colors.muted, 1.7, 8);
    for (let tick=Math.ceil(min); tick<=max; tick++) {
      g.line(X(tick),y-4,X(tick),y+4);
      tex(g,X(tick),y+22,String(tick));
    }
    return X;
  }
  function hollow(g,x,y,color=g.colors.accent) {
    g.dot(x,y,color,5.8);
    g.dot(x,y,"#f9f8fd",3.4);
  }

  model("signed-line","在数轴上比较位置与距离","拖动数轴上的点，观察它的符号、到原点的距离和对称点。","点的位置",
    {min:-5,max:5,start:-2,step:.05},(g,n)=>{
      const x=numberAxis(g,126);
      g.line(x(0),92,x(n),92,g.colors.warn);
      g.line(x(n),96,x(n),122,g.colors.warn,true);
      tex(g,(x(0)+x(n))/2,79,"|"+unit(n)+"|="+unit(Math.abs(n)));
      if(n) point(g,[x(-n),126],"-a",g.colors.teal,0,-14);
      point(g,[x(n),126],"a",g.colors.warn,0,47);
      g.handle(x(n),126,g.colors.warn);
      return "橙点是 "+math("a="+unit(n))+"，到原点距离为 "+math(Math.abs(n))+"，相反数是 "+math(-n)+"。"
        +(n===0?"橙点和对称点重合。":n>0?"橙点在原点右侧。":"橙点在原点左侧。");
    });
  tune("signed-line",[],x=>(x-54)*12/408-6);

  model("signed-step","把加减法变成有方向的移动","设置起点和参与运算的数。切换加、减，比较箭头的方向。","参与运算的数",
    {min:-6,max:6,start:-3,step:.25},(g,n,operation,{initial})=>{
      const delta=operation?-n:n,end=initial+delta;
      const x=numberAxis(g,132,Math.min(-6,Math.floor(end)-1),Math.max(6,Math.ceil(end)+1));
      g.arrow([x(initial),88],[x(end),88],g.colors.warn,3);
      g.line(x(initial),88,x(initial),130,g.colors.muted,true);
      g.line(x(end),88,x(end),130,g.colors.warn,true);
      point(g,[x(end),132],null,g.colors.warn);
      tex(g,(x(initial)+x(end))/2,70,"\\"+"Delta="+(delta>0?"+":"")+delta);
      tex(g,x(initial),180,String(initial));
      return math("("+initial+")"+(operation?"-":"+")+"("+n+")="+end)+"。"
        +(delta===0?"保持原位。":"从起点向"+(delta>0?"右":"左")+"移动 "+math(Math.abs(delta))+" 格。");
    });
  cases("signed-step","运算",["加法","减法"]);
  tune("signed-step",[parameter("initial","起点",-5,5,-2,.25)]);

  model("line-parts","从两个标记构造直线、射线或线段","移动右边的标记。换一种构造，检查端点和能延伸的方向。","两标记间的格数",
    {min:1,max:7,start:4},(g,n,style)=>{
      const a=[127,121], b=[127+38*n,121], m=lerp(a,b,.5);
      if(style===1) g.arrow(a,[483,121]);
      else if(style===2) {
        g.arrow(a,[37,121]);
        g.arrow(a,[483,121]);
      } else line(g,a,b,g.colors.accent);
      point(g,a,"A");point(g,b,"B");
      if(style===3) {
        g.arrow([b[0],210],[b[0],36],g.colors.teal);
        g.path([[b[0]+14,121],[b[0]+14,107],[b[0],107]],g.colors.teal,1.8);
        return "过 "+math("B")+" 的青色直线与紫色水平线垂直。平面内满足这两个条件的直线只有一条。";
      }
      if(style===0) point(g,m,"M",g.colors.warn,0,27);
      const descriptions=[
        "线段有两个端点。中点把它分成两段，"+math("AM=MB="+unit(n/2))+"。",
        "射线从 "+math("A")+" 出发，经 "+math("B")+" 向右无限延伸。",
        "直线经过两个标记，沿两个方向无限延伸。"
      ];
      return descriptions[style];
    });
  cases("line-parts","画法",["线段","射线","直线","过点垂线"]);

  model("angle-turn","用射线测量角的张开量","转动紫色射线。青色射线总是在角的正中间。","原角的度数",
    {min:15,max:165,start:60,step:5},(g,n,reference)=>{
      const o=[240,192], theta=radians(n);
      line(g,o,polar(o,163,0),g.colors.ink);
      line(g,o,polar(o,139,theta),g.colors.accent);
      line(g,o,polar(o,117,theta/2),g.colors.teal);
      arc(g,o,42,0,theta,g.colors.accent);
      const mark=polar(o,62,theta/2);
      tex(g,mark[0],mark[1]-3,n+"^\\circ");
      point(g,o,"O",g.colors.ink,0,24);
      if(reference) {
        const target=reference===1?90:180;
        line(g,o,polar(o,131,radians(target)),g.colors.warn,true);
        const remainder=target-n;
        if(remainder>=0) {
          arc(g,o,72,theta,radians(target),g.colors.warn,2);
          return "补到 "+math(target+"^\\circ")+" 还需 "+math(remainder+"^\\circ")+"。";
        }
        return "原角 "+math(n+"^\\circ")+" 大于 "+math(target+"^\\circ")+"，没有非负角可与它拼成直角。";
      }
      return "原角为 "+math(n+"^\\circ")+"，平分得到两个 "+math(unit(n/2)+"^\\circ")+" 的角。";
    });
  cases("angle-turn","比较",["角平分线","补到直角","补到平角"]);

  model("parallel-angles","比较交点处的位置与角度","改变截线倾角。切换是否平行，分别比较同位角、内错角和同旁内角。","截线的倾角",
    {min:35,max:145,start:65,step:5},(g,n,style)=>{
      const theta=radians(n), top=[250,72];
      const bottom=[top[0]-82/Math.tan(theta),154];
      const cross=style===0?[250,113]:top;
      const tilt=style===2?-15:0;
      lineThrough(g,cross,0,162,g.colors.teal);
      if(style) lineThrough(g,bottom,radians(tilt),141,g.colors.teal);
      line(g,polar(cross,style?156:97,theta+Math.PI),polar(cross,style?70:97,theta),g.colors.accent);
      arc(g,cross,29,0,theta,g.colors.warn);
      tex(g,...polar(cross,48,theta/2),n+"^\\circ");
      if(style===0) {
        arc(g,cross,29,Math.PI,theta+Math.PI,g.colors.warn);
        tex(g,...polar(cross,56,Math.PI+theta/2),n+"^\\circ");
        return "对顶角同为 "+math(n+"^\\circ")+"。邻补角为 "+math((180-n)+"^\\circ")+"。";
      }
      arc(g,bottom,29,radians(tilt),theta,g.colors.warn);
      tex(g,...polar(bottom,50,(theta+radians(tilt))/2),(n-tilt)+"^\\circ");
      return "标记了右上侧同位角，分别为 "+math(n+"^\\circ")+" 和 "+math((n-tilt)+"^\\circ")+"。"
        +(style===1?"内错角也相等，同旁内角之和为 "+math("180^\\circ")+"。":"下方直线转动后，同位角不相等。");
    });
  cases("parallel-angles","构图",["相交直线","两平行线","改变下方直线"]);

  model("triangle-fit","用第三点检验能否围成三角形","两条定长线段作为出发约束。移动第三条的长度，看两个圆何时有公共点。也可比较绕行与垂距。","试验长度",
    {min:1,max:7,start:3,step:.5},(g,n,style)=>{
      const A=[161,165],B=[321,165];
      if(style) {
        const H=[242,165],P=[242,64],Q=[242+28*n,165];
        line(g,[90,165],[469,165],g.colors.muted);
        line(g,P,H,g.colors.teal);line(g,P,Q,g.colors.warn);
        point(g,P,"P");point(g,H,"H",g.colors.teal,0,24);point(g,Q,"Q",g.colors.warn,0,24);
        return "橙色斜线段长 "+math(unit(distance(P,Q)/40))+"，大于青色垂线段长 "+math(unit(distance(P,H)/40))+"。";
      }
      const r=3,s=n,d=4, x=(r*r-s*s+d*d)/(2*d), height=Math.sqrt(Math.max(0,r*r-x*x));
      line(g,A,B,g.colors.ink);
      arc(g,A,40*r,0,Math.PI,g.colors.accent,1.4);
      const start=Math.acos(Math.min(1,120/(40*s)));
      const finish=Math.PI-Math.acos(Math.min(1,275/(40*s)));
      arc(g,B,40*s,start,Math.max(start,finish),g.colors.teal,1.4);
      if(n>1 && n<7) {
        const C=[A[0]+40*x,A[1]-40*height];
        g.path([A,B,C],g.colors.accent,2.2,true,"rgba(93,80,181,.14)");
        point(g,C,"C",g.colors.warn);
      } else point(g,[A[0]+40*x,A[1]],"C",g.colors.warn,0,-10);
      point(g,A,"A",g.colors.ink,0,22);point(g,B,"B",g.colors.ink,0,22);
      return "三边试取 "+math("3,4,"+n)+"。"
        +(n>1&&n<7?"满足 "+math("1<"+n+"<7")+"，能围成三角形。":"两圆在同一直线上相切，得到退化的线段构形。");
    });
  cases("triangle-fit","比较",["三边围合","斜线段与垂距"]);

  model("triangle-angles","把三个角移到同一个顶点","拖动顶点，或设置底边长与顶点高度。虚线始终平行于底边。","顶点水平位置",
    {min:0,max:8,start:3,step:.05},(g,n,style,{base,height})=>{
      const A=[260-22*base,181],B=[260+22*base,181],C=[45+53*n,181-44*height];
      const alpha=Math.atan2(44*height,C[0]-A[0]);
      const beta=Math.atan2(44*height,B[0]-C[0]);
      const gamma=Math.PI-alpha-beta;
      g.path([A,B,C],g.colors.accent,2.5,true,"rgba(93,80,181,.12)");
      g.line(27,C[1],493,C[1],g.colors.teal,true);
      arc(g,A,28,0,alpha,g.colors.teal);arc(g,B,28,Math.PI-beta,Math.PI,g.colors.warn);
      arc(g,C,28,Math.PI+alpha,2*Math.PI-beta,g.colors.accent);
      point(g,A,"A",g.colors.ink,0,26);point(g,B,"B",g.colors.ink,0,26);
      point(g,C,"C",g.colors.ink,0,-12);
      g.handle(...A,g.colors.accent,"A");g.handle(...B,g.colors.accent,"B");
      g.handle(...C,g.colors.warn,"vertex");
      tex(g,142,222,unit(alpha*180/Math.PI)+"^\\circ");
      tex(g,265,222,unit(gamma*180/Math.PI)+"^\\circ");
      tex(g,386,222,unit(beta*180/Math.PI)+"^\\circ");
      return "三角之和始终为 "+math("180^\\circ")+"。顶点 "+math("C")+" 的外角为 "+math(unit((alpha+beta)*180/Math.PI)+"^\\circ")+"，等于底边两内角之和。";
    });
  tune("triangle-angles",[
    parameter("base","底边长",2,9,8,.1),parameter("height","顶点高度",.4,3.5,2.65,.05)
  ],(x,y,_start,{name})=>name==="A"?{base:(260-x)/22}:name==="B"?{base:(x-260)/22}:
    {n:(x-45)/53,height:(181-y)/44});
  models["triangle-angles"].actionText="左右拖 A 或 B 改变底边，向任意方向拖 C 改变三个角。";

  model("triangle-cevians","比较过顶点的三条线","拖动顶点，比较垂足、中点与角平分线落点。切换构图也可观察内切圆。","顶点的水平位置",
    {min:0,max:8,start:2,step:.05},(g,n,style,{height,base})=>{
      const a=[261-20*base,181],b=[261+20*base,181],c=[style===2?261:45+n*54,181-44*height];
      const ac=distance(a,c),bc=distance(b,c),ab=distance(a,b);
      const m=lerp(a,b,.5),h=[c[0],181],d=lerp(a,b,ac/(ac+bc));
      g.line(32,181,490,181,g.colors.muted,true);
      g.path([a,b,c],g.colors.ink,2.3,true);
      point(g,a,"A",g.colors.ink,0,21);point(g,b,"B",g.colors.ink,0,21);point(g,c,"C");
      g.handle(...a,g.colors.accent,"A");g.handle(...b,g.colors.accent,"B");
      g.handle(...c,g.colors.warn,"vertex");
      if(style===1) {
        const i=[0,1].map(k=>(bc*a[k]+ac*b[k]+ab*c[k])/(ab+ac+bc));
        circle(g,i,181-i[1],g.colors.teal,"rgba(38,122,120,.10)");
        line(g,a,i,g.colors.accent,true);line(g,b,i,g.colors.accent,true);line(g,c,d,g.colors.accent,true);
        point(g,i,"I",g.colors.warn,0,17);
        return "三条内角平分线交于 "+math("I")+"。以它到任意一边的等距离为半径，圆同时与三边相切。";
      }
      line(g,c,h,g.colors.teal,true);line(g,c,m,g.colors.accent);line(g,c,d,g.colors.warn);
      g.text(88,221,"青色是高");g.text(254,221,"紫色是中线");g.text(427,221,"橙色是角平分线");
      return Math.abs(c[0]-m[0])<1?"顶点在底边的垂直平分线上，三条线重合。":
        (c[0]<a[0]||c[0]>b[0]?"高的垂足在底边延长线上。":"三个落点一般不同。")+" 三条线由垂直、等距或等角三类信息确定。";
    });
  cases("triangle-cevians","查看",["高、中线、角平分线","角平分线与内切圆","等腰三角形"]);
  tune("triangle-cevians",[parameter("height","顶点高度",.4,3.5,2.85,.05),parameter("base","底边长",2,9,8,.05)],
    (x,y,_start,{name})=>name==="A"?{base:(261-x)/20}:name==="B"?{base:(x-261)/20}:
      {n:(x-45)/54,height:(181-y)/44});
  models["triangle-cevians"].fixedInputs=({choice})=>choice===2?{n:4}:{};
  models["triangle-cevians"].actionText=choice=>choice===2?
    "左右拖 A 或 B 改变底边，上下拖 C 改变高度。保持两腰等长时，C 沿底边的垂直平分线移动。":
    "左右拖 A 或 B 改变底边，自由拖 C，观察三条线的交点或落点。";

  model("rigid-triangles","将三角形整体旋转以核对全等","青色与紫色副本可以重新重合。角度变化时，对应边长不变。","转过的角度",
    {min:0,max:360,start:75,step:15},(g,n)=>{
      const o=[260,123], base=[[320,155],[371,114],[302,64]];
      const rotated=base.map(p=>polar(o,distance(o,p),Math.atan2(o[1]-p[1],p[0]-o[0])+radians(n)));
      g.path(base,g.colors.teal,2.6,true,"rgba(38,122,120,.11)");
      g.path(rotated,g.colors.accent,2.6,true,"rgba(93,80,181,.12)");
      point(g,o,"O",g.colors.ink,0,21);
      base.forEach((p,i)=>{
        const label="ABC"[i];
        point(g,p,label,g.colors.teal,9,-8);
        point(g,rotated[i],label+"'",g.colors.accent,-11,15);
      });
      return "两三角形的对应边和对应角都相等。将紫色副本绕 "+math("O")+" 转回 "+math(n+"^\\circ")+" 即可重合。";
    });

  model("triangle-construction","固定两边，用夹角确定第三边","改变用铰链相连的两边的夹角，记录第三条边。切换视图，用以两个端点为圆心的圆弧找第三点。","夹角",
    {min:25,max:145,start:60,step:5},(g,n,style)=>{
      if(style===2) {
        const A=[189,184],B=[361,184],alpha=radians(.6*n),beta=radians(40);
        const side=distance(A,B)*Math.sin(beta)/Math.sin(alpha+beta);
        const C=polar(A,side,alpha);
        g.path([A,B,C],g.colors.accent,2.5,true,g.colors.pale);
        arc(g,A,30,0,alpha,g.colors.teal);arc(g,B,30,Math.PI-beta,Math.PI,g.colors.warn);
        point(g,A,"A",g.colors.ink,0,23);point(g,B,"B",g.colors.ink,0,23);
        point(g,C,"C",g.colors.warn);
        tex(g,89,75,unit(.6*n)+"^\\circ");tex(g,89,113,"40^\\circ");
        return "底边固定，两端的角分别为 "+math(unit(.6*n)+"^\\circ")+" 和 "+math("40^\\circ")+"。两条射线的交点唯一确定顶点。";
      }
      const A=[225,181], B=[385,181], C=polar(A,125,radians(n));
      if(style) {
        const radius=distance(B,C);
        arc(g,A,125,0,Math.PI,g.colors.teal,1.7);
        const phi=Math.atan2(B[1]-C[1],C[0]-B[0]);
        arc(g,B,radius,Math.max(.25,phi-.32),Math.min(3.13,phi+.32),g.colors.warn,1.7);
      }
      g.path([A,B,C],g.colors.accent,2.5,true,"rgba(93,80,181,.11)");
      if(!style) {
        arc(g,A,32,0,radians(n),g.colors.warn);
        const [x,y]=polar(A,52,radians(n/2));
        tex(g,x,y,n+"^\\circ");
      }
      point(g,A,"A",g.colors.ink,0,25);point(g,B,"B",g.colors.ink,0,25);point(g,C,"C",g.colors.warn);
      return "定长边为 "+math("AB=4,\\ AC=3.125")+"，当前 "+math("BC\\approx"+unit(distance(B,C)/40))+"。"
        +(style?"给出三条长度时，两圆弧的交点确定第三顶点。":"夹角改变时，第三边也随之改变。");
    });
  cases("triangle-construction","构造",["两边与夹角","固定三边","底边与两个底角"]);

  model("bisector-distances","画垂线或画到端点的连线","在角平分线或线段的垂直平分线上移动点，比较两条标记线段。","点离基准的距离",
    {min:1,max:8,start:3},(g,n,style)=>{
      if(style) {
        const a=[149,177],b=[371,177],m=[260,177],p=[260,176-17*n];
        line(g,a,b,g.colors.ink);line(g,[260,32],[260,205],g.colors.teal,true);
        line(g,p,a,g.colors.accent);line(g,p,b,g.colors.accent);
        point(g,a,"A",g.colors.ink,0,23);point(g,b,"B",g.colors.ink,0,23);
        point(g,m,"M",g.colors.teal,0,23);point(g,p,"P",g.colors.warn);
        return "到两个端点的线段长度相等，"+math("PA=PB")+"。青色虚线经过中点并垂直于线段。";
      }
      const o=[83,121],p=[115+33*n,121],s=radians(26);
      const a=polar(o,390,s),b=polar(o,390,-s),len=(p[0]-o[0])*Math.cos(s);
      line(g,o,a,g.colors.ink);line(g,o,b,g.colors.ink);
      line(g,o,[458,121],g.colors.teal,true);
      const u=polar(o,len,s),v=polar(o,len,-s);
      line(g,p,u,g.colors.accent);line(g,p,v,g.colors.accent);
      point(g,u,null,g.colors.accent);point(g,v,null,g.colors.accent);point(g,p,"P",g.colors.warn);
      return "青色虚线平分整个角。两条紫色线段与各自角边垂直，长度始终相等。";
    });
  cases("bisector-distances","等距构造",["角平分线","垂直平分线"]);

  model("reflection","沿轴找到对称点","上下或左右移动原点集的一个位置，观察每对对应点连线如何被轴垂直平分。","原图到轴的位置",
    {min:-5,max:5,start:2},(g,n,style)=>{
      const p=axes(g,[-6,6],[-6,6],[153,18,367,232]);
      const source=style?[[n,1],[n+1,2],[n,3]]:[[1,n],[2,n+1],[3,n]];
      const image=source.map(([x,y])=>style?[-x,y]:[x,-y]);
      g.path(source.map(a=>p.point(...a)),g.colors.accent,2.6,true,g.colors.pale);
      g.path(image.map(a=>p.point(...a)),g.colors.teal,2.6,true,paint.teal);
      source.forEach((a,i)=>line(g,p.point(...a),p.point(...image[i]),g.colors.warn,true));
      const [x,y]=source[0];
      return "紫色点 "+math(pair(x,y))+" 关于 "+math(style?"y":"x")+" 轴的像是 "+math(pair(...image[0]))+"。橙色虚线连接对应点。";
    });
  cases("reflection","对称轴",[math("x")+" 轴",math("y")+" 轴"]);

  model("translation","用同一支箭头搬动所有顶点","拖动青色三角形的顶点，或分别设置横、纵位移。比较三支箭头。","横向位移",
    {min:-4,max:4,start:2,step:.1},(g,n,style,{dy})=>{
      const p=axes(g,[-7,7],[-5,5]);
      const shape=[[-1,-1],[1,-1],[0,1]], shifted=shape.map(([x,y])=>[x+n,y+dy]);
      g.path(shape.map(a=>p.point(...a)),g.colors.accent,2.3,true,g.colors.pale);
      g.path(shifted.map(a=>p.point(...a)),g.colors.teal,2.3,true,paint.teal);
      shape.forEach((a,i)=>g.arrow(p.point(...a),p.point(...shifted[i]),g.colors.warn,1.8));
      g.handle(...p.point(n,1+dy),g.colors.teal,"image");
      return "位移向量为 "+math(pair(n,dy))+"。每个点都使用同一个规则 "+math("(x,y)\\mapsto(x"+(n<0?"":"+")+n+",y"+(dy<0?"":"+")+dy+")")+"。";
    });
  tune("translation",[parameter("dy","纵向位移",-3.5,3.5,1)],
    (x,y)=>({n:(x-48)*14/424-7,dy:(202-y)*10/181-6}));

  model("area-identity","把外部矩形分成可计算的小块","移动正方形的边长。查看展开中的四块面积，或移去角落的小正方形。","可变的边长",
    {min:1,max:6,start:3},(g,n,style)=>{
      const a=24*n,b=48,x=89,y=26;
      if(style===1) {
        g.rect(x,y,7*25,7*25,g.colors.pale);
        g.rect(x+(7-n)*25,y+(7-n)*25,n*25,n*25,paint.gold);
        g.line(x,y+(7-n)*25,x+(7-n)*25,y+(7-n)*25,g.colors.ink,true);
        tex(g,361,88,"7^2-"+n+"^2="+(49-n*n));
        tex(g,361,138,"(7-"+n+")(7+"+n+")");
        return "取边长 "+math("7")+" 的大正方形，移去边长 "+math(n)+" 的角块。剩下面积为 "+math(49-n*n)+"，可重排成宽 "+math(7-n)+"、长 "+math(7+n)+" 的矩形。";
      }
      for(const [dx,dy,w,h,color,label] of [
        [0,0,a,a,g.colors.pale,n+"^2"],[a,0,b,a,paint.teal,"2\\cdot"+n],
        [0,a,a,b,paint.teal,n+"\\cdot2"],[a,a,b,b,paint.gold,"2^2"]
      ]) {
        g.rect(x+dx,y+dy,w-1,h-1,color);
        tex(g,x+dx+(w-1)/2,y+dy+h/2+4,label);
      }
      tex(g,382,80,"("+n+"+2)^2");
      tex(g,382,124,n+"^2+2\\cdot"+n+"\\cdot2+2^2");
      return "两条条带各为 "+math("2\\cdot"+n)+"。补上角块 "+math("2^2")+" 后才拼成完整正方形。";
    });
  cases("area-identity","面积构造",["完全平方与配方","平方差"]);

  model("pythagoras","比较三条边上的正方形面积","第一种图可以改变直角边并拼图。另一种图转动夹角，检查三边的平方关系。","边长或夹角档位",
    {min:1,max:7,start:3},(g,n,style)=>{
      if(style) {
        const A=[176,176], B=[320,176], theta=90+10*(n-4),C=polar(A,108,radians(theta));
        const c2=25-24*Math.cos(radians(theta));
        g.path([A,B,C],g.colors.accent,2.5,true,g.colors.pale);
        arc(g,A,26,0,radians(theta),g.colors.teal);
        point(g,A,"A",g.colors.ink,0,21);point(g,B,"B",g.colors.ink,0,21);point(g,C,"C",g.colors.warn);
        tex(g,405,66,"\\angle A="+theta+"^\\circ");
        tex(g,405,118,"3^2+4^2=25");
        tex(g,405,164,"BC^2\\approx"+unit(c2));
        return theta===90?"两个平方之和等于第三边的平方，夹角恰好为直角。":
          "第三边的平方约为 "+math(unit(c2))+"，与 "+math("3^2+4^2=25")+" 不同。把夹角调至直角再比较。";
      }
      const x=78,y=21,k=17,a=n*k,b=4*k,s=a+b;
      const corners=[[x,y],[x+s,y],[x+s,y+s],[x,y+s]];
      const inner=[[x+a,y],[x+s,y+a],[x+b,y+s],[x,y+b]];
      for(let i=0;i<4;i++) {
        g.path([corners[i],inner[i],inner[(i+3)%4]],g.colors.teal,1.7,true,paint.teal);
      }
      g.path(inner,g.colors.accent,2.3,true,g.colors.pale);
      tex(g,x+s/2,y+s/2+5,"c^2");
      tex(g,384,89,"c^2="+n+"^2+4^2="+(n*n+16));
      tex(g,384,132,"c=\\sqrt{"+(n*n+16)+"}");
      return "从外框面积 "+math("("+n+"+4)^2")+" 减去四块三角形面积，剩下的斜边正方形面积为 "+math(n*n+16)+"。";
    });
  cases("pythagoras","比较",["直角三角形拼图","检验三边关系"]);

  model("polygon-angles","用三角形拼出多边形内角和","改变边数。由一个顶点发出对角线，每块都贡献一个三角形的内角和。","边数",
    {min:3,max:12,start:5},(g,n)=>{
      const center=[170,118],shape=span(0,2*Math.PI,n).slice(0,-1).map(a=>polar(center,94,a+Math.PI/2));
      for(let i=1;i<n-1;i++) {
        g.path([shape[0],shape[i],shape[i+1]],g.colors.accent,1.5,true,i%2?g.colors.pale:paint.teal);
      }
      shape.forEach(p=>g.dot(...p,g.colors.accent,3));
      tex(g,373,74,"n-2="+(n-2));
      tex(g,373,128,(n-2)+"\\cdot180^\\circ="+((n-2)*180)+"^\\circ");
      tex(g,373,173,"\\frac{360^\\circ}{"+n+"}\\approx"+unit(360/n)+"^\\circ");
      return "三角形有 "+math(n-2)+" 个。右下方还显示正多边形的中心角，也等于每个外角的大小。";
    });

  const quadCenter=[260,120];
  const quadUnit=36;
  function quadFrame(angle,shape,{base,height,turn,winding=1}) {
    const ab=polar([0,0],base,radians(turn));
    const side=shape===1||shape===3?base:height;
    const ad=polar([0,0],side,radians(turn+winding*(shape>=2?90:angle)));
    // The two half-diagonals OC and OB determine all four vertices.
    const u=[(ab[0]+ad[0])/2,(ab[1]+ad[1])/2];
    const v=[(ab[0]-ad[0])/2,(ab[1]-ad[1])/2];
    return {u,v};
  }
  model("quad-shear","在平行四边形中比较对角线","拖动四个顶点，比较对角线分出的四段。切换图形约束，寻找对角线等长或垂直的条件。","邻边夹角（度）",
    {min:0,max:180,start:70,step:.01},(g,n,shape,values)=>{
      const {u,v}=quadFrame(n,shape,values),o=quadCenter;
      const at=(half,sign)=>half.map((value,i)=>o[i]+sign*quadUnit*value);
      const a=at(u,-1),b=at(v,1),c=at(u,1),d=at(v,-1);
      g.path([a,b,c,d],g.colors.accent,2.3,true,g.colors.pale);
      line(g,a,c,g.colors.warn);line(g,b,d,g.colors.teal);
      point(g,o,"O",g.colors.ink,0,15);
      for(const [p,label] of [[a,"A"],[b,"B"],[c,"C"],[d,"D"]]) {
        const dx=p[0]<16?10:p[0]>504?-10:p[0]>=o[0]?10:-10;
        const dy=p[1]<19?16:p[1]>221?-9:p[1]>=o[1]?16:-9;
        tex(g,p[0]+dx,p[1]+dy,label);
        g.handle(...p,g.colors.warn,label);
      }
      const ac=Math.hypot(...u),bd=Math.hypot(...v);
      const angle=shape>=2?90:n;
      if(ac+bd<1e-9)return "四个顶点在 O 重合，面积为零。拖出顶点可以继续构造图形。";
      const adLength=shape===1||shape===3?values.base:values.height;
      if(values.base===0||adLength===0||angle===0||angle===180)
        return "此时顶点共线，四边形退化，面积为零。继续向直线另一侧拖动，可以重新展开图形。";
      return "两条对角线互相平分。半对角线长约为 "+math("AO=OC\\approx"+unit(ac))+"，"
        +math("BO=OD\\approx"+unit(bd))+"。"+math("\\angle A="+unit(angle)+"^\\circ")+"。"
        +(angle===90?" 两条对角线等长。":"")
        +(shape===1||shape===3||values.base===values.height?" 两条对角线互相垂直。":"");
    });
  cases("quad-shear","图形约束",["一般平行四边形","菱形（保持等边）","矩形（保持直角）","正方形"]);
  function quadDrag(x,y,_start,state) {
    const {name,choice:shape,initial}=state;
    const draggingAC=name==="A"||name==="C";
    const sign=name==="A"||name==="D"?-1:1;
    let moved=[sign*(x-quadCenter[0])/quadUnit,sign*(y-quadCenter[1])/quadUnit];
    if(Math.hypot(...moved)*quadUnit<.5)moved=[0,0];
    const original=quadFrame(initial.n,shape,initial.values);
    const otherKey=draggingAC?"v":"u";
    let other=original[otherKey];
    const otherLength=Math.hypot(...other);
    let winding=state.values.winding??1;
    // Make exact collinearity selectable within half a drawing pixel.
    const offLine=Math.abs(moved[0]*other[1]-moved[1]*other[0]);
    if((shape===0||shape===2) && offLine*quadUnit<.5*otherLength) {
      const along=(moved[0]*other[0]+moved[1]*other[1])/(otherLength*otherLength);
      moved=other.map(t=>t*along);
    }
    const length=Math.hypot(...moved);
    const perpendicular=draggingAC?[-moved[1],moved[0]]:[moved[1],-moved[0]];
    if(shape===1) {
      // Either perpendicular direction is valid. Keep the adjacent vertices continuous through O.
      const live=quadFrame(state.n,shape,state.values)[otherKey];
      const dot=perpendicular[0]*live[0]+perpendicular[1]*live[1];
      other=length?perpendicular.map(t=>t*(Math.sign(dot)||winding)*otherLength/length):live;
    } else if(shape===2 && otherLength>1e-10) {
      other=other.map(t=>t*length/otherLength);
    } else if(shape===2||shape===3) {
      other=perpendicular.map(t=>t*winding);
    }
    const [u,v]=draggingAC?[moved,other]:[other,moved];
    const ab=[u[0]+v[0],u[1]+v[1]],ad=[u[0]-v[0],u[1]-v[1]];
    const base=Math.hypot(...ab),height=Math.hypot(...ad);
    const cross=u[0]*v[1]-u[1]*v[0];
    if(Math.abs(cross)>1e-10)winding=Math.sign(cross);
    const degrees=rad=>rad*180/Math.PI;
    let angle=shape>=2?90:state.n, turn=state.values.turn;
    if(shape<2 && base>1e-10 && height>1e-10)
      angle=degrees(Math.atan2(2*Math.abs(cross),ab[0]*ad[0]+ab[1]*ad[1]));
    if(base>1e-10)turn=degrees(Math.atan2(-ab[1],ab[0]));
    else if(height>1e-10)turn=degrees(Math.atan2(-ad[1],ad[0]))-winding*angle;
    return {n:angle,base,height,turn:(turn+540)%360-180,winding};
  }
  tune("quad-shear",[
    {...parameter("base","邻边 AB 的长",0,7,4.4,.001),unboundedAbove:true},
    {...parameter("height","邻边 AD 的长",0,7,2.9,.001),unboundedAbove:true},
    parameter("turn","边 AB 的方向（度）",-180,180,0,.01),
    {...parameter("winding","顶点环绕方向",-1,1,1,2),options:[[1,"逆时针"],[-1,"顺时针"]]}
  ],quadDrag);
  models["quad-shear"].keepHandleInView=true;
  models["quad-shear"].viewBounds=({n,choice,values})=>{
    const {u,v}=quadFrame(n,choice,values),[ox,oy]=quadCenter;
    const halfWidth=Math.max(ox,quadUnit*Math.max(Math.abs(u[0]),Math.abs(v[0]))+16,
      (quadUnit*Math.max(Math.abs(u[1]),Math.abs(v[1]))+16)*ox/oy);
    const halfHeight=halfWidth*oy/ox;
    return [ox-halfWidth,oy-halfHeight,2*halfWidth,2*halfHeight];
  };
  models["quad-shear"].fixedInputs=({choice,values})=>({
    ...(choice===1||choice===3?{height:values.base}:{}),...(choice>=2?{n:90}:{})
  });
  models["quad-shear"].actionText=choice=>[
    "拖任一顶点，对面的顶点绕 O 对称移动。试着越过另一条对角线，观察图形如何重新展开。",
    "拖任一顶点改变菱形的形状和朝向，观察两条对角线的夹角。",
    "拖任一顶点改变矩形的长宽和朝向，比较从 O 到四个顶点的距离。",
    "拖任一顶点缩放或转动正方形，观察两条对角线的长度和夹角。"
  ][choice];

  model("similarity","从同一个中心缩放三角形","拖动有向比例，观察对应点连线都穿过固定的中心。比较周长倍数和面积倍数。","有向比例（负值反向）",
    {min:-2,max:2,start:1.5,step:.25},(g,n)=>{
      const o=[255,122], a=[[24,39],[101,35],[66,-44]];
      const at=t=>a.map(([x,y])=>[o[0]+t*x,o[1]+t*y]);
      const base=at(1),moved=at(n);
      g.path(base,g.colors.ink,2.2,true,g.colors.pale);
      g.path(moved,g.colors.teal,2.4,true,"rgba(38,122,120,.13)");
      base.forEach((p,i)=>line(g,lerp(o,p,-2.3),lerp(o,p,2.3),g.colors.muted,true));
      point(g,o,"O",g.colors.warn,0,20);
      return n===0?"比例为零时所有对应点落到中心，得到退化图形。位似使用非零比例。":
        "对应长度乘 "+math(unit(Math.abs(n)))+"，对应面积乘 "+math(unit(n*n))+"。";
    });

  model("rotation","让图形绕中心转动","阴影保留原图。跟踪一个顶点，检查它到中心的距离在转动中保持不变。","转过的角度",
    {min:-180,max:360,start:90,step:15},(g,n)=>{
      const o=[261,122],r=86,phi=radians(n);
      const vertices=[.12,.61,1.33].map((a,i)=>polar(o,r-8*i,a));
      const image=[.12,.61,1.33].map((a,i)=>polar(o,r-8*i,a+phi));
      g.path(vertices,g.colors.muted,2,true,g.colors.pale);
      g.path(image,g.colors.accent,2.4,true,"rgba(38,122,120,.18)");
      arc(g,o,r,.12,.12+phi,g.colors.teal);
      line(g,o,vertices[0],g.colors.muted,true);
      line(g,o,image[0],g.colors.warn);point(g,image[0],"P'",g.colors.warn);
      point(g,o,"O",g.colors.ink,0,19);
      return "有向角为 "+math(n+"^\\circ")+"，"+math("OP=OP'")+"。"
        +(Math.abs(n)===180?"此时 "+math("O")+" 是每一对对应点线段的中点。":"");
    });

  model("circle-angle","比较同一弧上的圆周角与圆心角","换一条弦，再沿圆拖动顶点。观察顶点移动与弦的改变分别怎样影响角度。","顶点在另一段弧上的百分位置",
    {min:0,max:100,start:45,step:.1},(g,n,style,{opening,bearing})=>{
      const o=[221,119],r=86,angle=style?180:opening,half=radians(angle/2),axis=radians(bearing);
      const start=angle/2+6,end=354-angle/2;
      const a=polar(o,r,axis-half),b=polar(o,r,axis+half),q=polar(o,r,axis+radians(start+(end-start)*n/100));
      circle(g,o,r,g.colors.muted);
      arc(g,o,r,axis-half,axis+half,g.colors.teal,4);
      line(g,a,b,g.colors.ink,true);line(g,o,a,g.colors.teal);line(g,o,b,g.colors.teal);
      line(g,q,a,g.colors.accent);line(g,q,b,g.colors.accent);
      point(g,a,"A",g.colors.teal,10,12);point(g,b,"B",g.colors.teal,10,-8);
      point(g,o,"O",g.colors.ink,0,18);point(g,q,"P",g.colors.warn);
      g.handle(...a,g.colors.accent,"A");g.handle(...b,g.colors.accent,"B");
      g.handle(...q,g.colors.warn,"vertex");
      tex(g,400,94,"\\theta="+unit(angle)+"^\\circ");
      tex(g,400,137,"\\angle APB="+unit(angle/2)+"^\\circ");
      return math("\\theta")+" 是从 "+math("OA")+" 沿高亮弧转到 "+math("OB")+" 的角度。"
        +(angle>180?"这段弧是优弧，所对的圆周角为钝角。":angle===180?"这段弧是半圆，所对的圆周角为直角。":"这段弧是劣弧，所对的圆周角为锐角。")
        +"沿对面圆弧拖 "+math("P")+"，圆周角保持为 "+math("\\theta/2")+"。";
    });
  cases("circle-angle","弦的位置",["一般弦","直径"]);
  const wrapDegrees=value=>((value+180)%360+360)%360-180;
  tune("circle-angle",[parameter("opening","所对弧的度数",20,340,120,.2),
    parameter("bearing","所对弧的中点方位（度）",-180,180,0,.1)],(x,y,_start,{name,initial,values})=>{
    if(Math.hypot(x-221,119-y)<1)return;
    const theta=Math.atan2(119-y,x-221)*180/Math.PI;
    const {bearing,opening}=values;
    const old=initial.values;
    const oldVertex=old.bearing+old.opening/2+6+(348-old.opening)*initial.n/100;
    const fraction=(angle,axis,arcSize)=>(wrapDegrees(angle-axis-180)+180-arcSize/2-6)*100/(348-arcSize);
    if(name==="vertex")return fraction(theta,bearing,opening);
    const sign=name==="B"?1:-1;
    const delta=wrapDegrees(theta-(bearing+sign*opening/2));
    const arcSize=initial.choice?180:Math.min(340,Math.max(20,Math.round((opening+sign*delta)*5)/5));
    const axis=initial.choice?bearing+delta:bearing+sign*(arcSize-opening)/2;
    return {opening:arcSize,bearing:wrapDegrees(axis),n:fraction(oldVertex,axis,arcSize)};
  });
  models["circle-angle"].fixedInputs=({choice})=>choice?{opening:180}:{};
  models["circle-angle"].actionText=choice=>choice?
    "沿圆拖 A 或 B 转动直径，再沿另一侧圆弧拖 P，观察圆周角。":
    "沿圆拖 A 或 B 改变所对的弧，再沿另一侧圆弧拖 P，比较圆周角和圆心角。";

  model("arc","用圆心角量化圆弧和扇形","半径固定为三。转动半径，比较高亮部分的弧长、面积及转角。","圆心角的度数",
    {min:15,max:345,start:90,step:15},(g,n)=>{
      const o=[151,117],r=87,a=radians(n);
      const boundary=span(0,a,74).map(b=>polar(o,r,b));
      circle(g,o,r);
      g.path([o,...boundary],g.colors.teal,2,true,paint.teal);
      g.path(boundary,g.colors.accent,3);
      point(g,o,"O",g.colors.ink,0,18);
      tex(g,367,70,"\\theta="+n+"^\\circ");
      tex(g,367,118,"l=3\\theta\\quad(\\theta\\;\\text{用弧度})");
      tex(g,367,165,"S=\\frac{3l}{2}");
      return "弧长约为 "+math(unit(3*a))+"，扇形面积约为 "+math(unit(4.5*a))+"。角所占整周的比例也是扇形所占圆面积的比例。";
    });

  model("tangent","改变直线到圆心的垂距","将水平线向圆内或圆外推，观察公共点数。相交时，用半径和垂距找半弦长。","圆心到直线的距离",
    {min:0,max:6,start:3,step:.25},(g,n)=>{
      const o=[230,126],r=4,k=18,y=o[1]-n*k;
      circle(g,o,r*k,g.colors.accent,"rgba(93,80,181,.09)");
      g.line(63,y,397,y,g.colors.teal);
      line(g,o,[o[0],y],g.colors.warn,true);
      point(g,o,"O",g.colors.ink,-12,20);
      point(g,[o[0],y],"H",g.colors.teal,11,-7);
      if(n<=r) {
        const dx=k*Math.sqrt(r*r-n*n);
        for(const x of n===r?[o[0]]:[o[0]-dx,o[0]+dx]) {
          line(g,o,[x,y],g.colors.accent,true);g.dot(x,y,g.colors.warn,5);
        }
      }
      tex(g,441,98,"r=4");
      tex(g,441,135,"d="+unit(n));
      return n>r?"垂距 "+math(unit(n))+" 大于半径 "+math(r)+"，直线与圆相离。":
        n===r?"垂距等于半径，直线与圆相切，垂足就是切点。":
        "垂距小于半径，有两个交点。半弦长为 "+math("\\sqrt{r^2-d^2}\\approx"+unit(Math.sqrt(r*r-n*n)))+"。";
    });

  model("tangent-pair","从同一个圆外点引出两条切线","改变外点与圆心的距离。两个直角三角形共用同一条斜边。","外点到圆心的距离",
    {min:3.5,max:9,start:5,step:.5},(g,n)=>{
      const o=[139,120],k=32,r=3,p=[139+k*n,120],theta=Math.acos(r/n);
      const a=polar(o,k*r,theta), b=polar(o,k*r,-theta);
      circle(g,o,k*r,g.colors.accent);
      line(g,o,p,g.colors.muted,true);
      for(const c of [a,b]){
        line(g,o,c,g.colors.teal);line(g,c,p,g.colors.warn);
      }
      point(g,o,"O",g.colors.ink,0,22);point(g,p,"P",g.colors.warn);
      point(g,a,"A",g.colors.teal,12,-4);point(g,b,"B",g.colors.teal,12,15);
      return math("PA=PB=\\sqrt{"+unit(n*n)+"-3^2}\\approx"+unit(Math.sqrt(n*n-r*r)))+"。两条半径都垂直于经过该点的切线。";
    });

  model("circle-pair","用圆心距调节两圆的位置关系","两圆半径固定为四和二。移动右侧圆心，观察内切、相交和外切的临界距离。","两个圆心之间的距离",
    {min:0,max:8,start:4,step:.25},(g,n)=>{
      const o=[179,121],r=4,R=2;
      const k=26, axisPoint=[179+n*k,121];
      circle(g,o,r*k,g.colors.accent,"rgba(93,80,181,.12)");
      circle(g,axisPoint,R*k,g.colors.teal,"rgba(38,122,120,.15)");
      line(g,o,axisPoint,g.colors.muted,true);
      point(g,o,"O_1",g.colors.accent,-8,-10);point(g,axisPoint,"O_2",g.colors.teal,8,22);
      if(n>=2&&n<=6) {
        const x=(n*n+r*r-R*R)/(2*n),y=Math.sqrt(Math.max(0,r*r-x*x));
        g.dot(o[0]+k*x,o[1]-k*y,g.colors.warn);
        if(y)g.dot(o[0]+k*x,o[1]+k*y,g.colors.warn);
      }
      const position=n===2?"内切":n===6?"外切":n<2?"内含":n>6?"外离":"相交";
      return "当前 "+math("d="+unit(n))+"，两圆 "+position+"。位置改变的两个阈值是 "+math("4-2=2")+" 和 "+math("4+2=6")+"。";
    });

  model("right-trig","把三角函数读成有明确对应边的比","斜边保持常长。转动角度，读出它的对边和邻边，核对三个比例。","锐角的度数",
    {min:10,max:80,start:30,step:5},(g,n)=>{
      const A=[88,196],r=155,t=radians(n),C=polar(A,r,t),B=[C[0],A[1]];
      g.path([A,B,C],g.colors.ink,2,true,g.colors.pale);
      line(g,A,B,g.colors.teal);line(g,B,C,g.colors.warn);
      g.path([[B[0]-12,B[1]],[B[0]-12,B[1]-12],[B[0],B[1]-12]],g.colors.ink,1.5);
      arc(g,A,32,0,t,g.colors.accent);
      tex(g,306,70,"\\sin\\alpha\\approx"+unit(Math.sin(t)),"start");
      tex(g,306,116,"\\cos\\alpha\\approx"+unit(Math.cos(t)),"start");
      tex(g,306,162,"\\tan\\alpha\\approx"+unit(Math.tan(t)),"start");
      tex(g,107,219,n+"^\\circ");
      return "橙色边与角 "+math("\\alpha")+" 相对，青色边是邻接的直角边。正弦、余弦都用斜边作分母，正切用邻边作分母。";
    });

  model("sine-rule","在外接圆中比较弦长与正弦","青色弦固定。移动对面的顶点，观察弦长与该角正弦的比。","顶点沿圆的位置",
    {min:100,max:260,start:150,step:10},(g,n)=>{
      const o=[169,120],r=90,a=polar(o,r,-Math.PI/3),b=polar(o,r,Math.PI/3),c=polar(o,r,radians(n));
      circle(g,o,r);
      g.path([a,b,c],g.colors.accent,2,true,g.colors.pale);
      line(g,a,b,g.colors.teal);point(g,c,"A",g.colors.warn,-9,-9);
      point(g,a,"B",g.colors.teal,11,7);point(g,b,"C",g.colors.teal,11,0);
      tex(g,385,88,"a=2R\\sin A");
      tex(g,385,135,"\\frac{a}{\\sin A}=2R");
      return "这里对着 "+math("\\angle A")+" 的弦为 "+math("BC")+"。顶点在同一条弧上移动时，该圆周角保持 "+math("60^\\circ")+"，等于所对圆心角的一半。";
    });

  model("coordinates","沿两个坐标方向定位一点","直接拖动点，或分别输入横坐标和纵坐标。虚线连接它在两轴上的投影。","横坐标",
    {min:-5,max:5,start:2,step:.1},(g,n,style,{y})=>{
      const p=axes(g,[-6,6],[-4,4],[108,16,408,216]);
      for(let i=-5;i<=5;i++)p.tickX(i);
      const O=p.point(0,0),P=p.point(n,y);
      line(g,p.point(n,0),P,g.colors.muted,true);
      line(g,p.point(0,y),P,g.colors.muted,true);
      g.arrow(O,p.point(n,0),g.colors.teal,2.4);
      g.arrow(p.point(n,0),P,g.colors.warn,2.4);
      line(g,O,P,g.colors.accent,true);
      point(g,P,"P"+pair(n,y),g.colors.warn,0,y>0?-10:20);
      g.handle(...P,g.colors.warn,"point");
      return "从原点沿横轴移动 "+math(n)+"，再沿纵轴移动 "+math(y)+"，到达 "+math(pair(n,y))+"。直达的距离约为 "+math(unit(Math.hypot(n,y)))+"。";
    });
  cases("coordinates","纵坐标预设",[math("3"),math("-2")]);
  tune("coordinates",[parameter("y","纵坐标",-3.8,3.8,mode=>mode?-2:3)],
    (x,y)=>({n:(x-258)/25,y:(116-y)/25}));
  models.coordinates.casePresets=true;

  model("inequality-set","在数轴上保留满足条件的部分","拖动界值，检查端点。比较两个条件时，可以独立改变左右边界。","界值",
    {min:-5,max:5,start:2,step:.1},(g,n,style,{left})=>{
      const X=numberAxis(g,145);
      if(style===2) {
        line(g,[X(left),91],[483,91],g.colors.teal);hollow(g,X(left),91,g.colors.teal);
        line(g,[37,108],[X(n),108],g.colors.warn);point(g,[X(n),108],null,g.colors.warn);
        if(n>left){line(g,[X(left),145],[X(n),145],g.colors.accent);hollow(g,X(left),145);point(g,[X(n),145],null);}
        g.handle(X(left),91,g.colors.teal,"left");
        g.handle(X(n),108,g.colors.warn);
        return n>left?"两个限制的公共部分为 "+math("("+left+","+n+"]")+"。":"两条件没有公共点，解集为空集。";
      }
      if(style===1) {g.arrow([X(n),145],[484,145],g.colors.accent,3);point(g,[X(n),145],null);}
      else {g.arrow([X(n),145],[37,145],g.colors.accent,3);hollow(g,X(n),145);}
      g.handle(X(n),124,g.colors.warn);
      return "紫色半直线表示 "+math(style===1?"x\\ge "+n:"x<"+n)+" 的解集。"+(style===1?"实心端点被包含。":"空心端点被排除。");
    });
  cases("inequality-set","数轴条件",[math("x<a"),math("x\\ge a"),"两个条件的公共部分"]);
  tune("inequality-set",[parameter("left","交集的左界",-5,5,-2)],
    (x,y,_start,{name})=>({[name]:(x-54)*12/408-6}));

  model("two-lines","用交点读出方程组与两种方案的比较","两条线的斜率与截距可分别修改。拖动轴上的截距点也能让直线平移。","青线的斜率",
    {min:-4,max:4,start:-1,step:.05},(g,n,style,{a,b,c})=>{
      const p=axes(g,[-6,6],[-5,7]);
      const x=(b-c)/(n-a),y=a*x+b;
      p.curve(t=>a*t+b);p.curve(t=>n*t+c,g.colors.teal);
      if(n!==a)p.dot(x,y,g.colors.warn,5.2);
      g.handle(...p.point(0,b),g.colors.accent,"b");
      if(b!==c)g.handle(...p.point(0,c),g.colors.teal,"c");
      tex(g,142,218,"y="+unit(a)+"x"+signed(b));tex(g,380,218,"y="+unit(n)+"x"+signed(c));
      if(n===a)return b===c?"两方程表示同一条直线，无数个共同解。":"斜率相同且纵截距不同，直线平行，无公共解。";
      return "交点坐标为 "+math(pair(x,y))+(x< -6||x>6||y< -5||y>7?"，在当前图框外。":"，同时满足两个方程。")+" 在交点两侧，两直线的高低关系相反。";
    });
  cases("two-lines","青线纵截距预设",[math("3"),math("1")]);
  tune("two-lines",[parameter("a","紫线斜率",-4,4,1,.05),parameter("b","紫线截距",-5,5,1),
    parameter("c","青线截距",-5,5,mode=>mode?1:3)],
    (x,y,_start,{name})=>({[name]:(202-y)*12/181-5}));
  models["two-lines"].casePresets=true;

  model("affine","改变斜率看增减，比较截距看起点","在输入框里分别改斜率与截距。也可拖动纵轴上的点平移，或拖动另一点改变倾斜程度。","斜率 "+math("k"),
    {min:-4,max:4,start:1.5,step:.05},(g,n,style,{b})=>{
      const p=axes(g,[-5,5],[-6,6]);
      p.curve(x=>n*x+b);
      for(let x=-2;x<=2;x++)p.dot(x,n*x+b,g.colors.teal);
      g.handle(...p.point(0,b),g.colors.warn,"b");
      const probe=n+b;
      if(Math.abs(probe)<=6)g.handle(...p.point(1,probe),g.colors.teal);
      tex(g,377,220,"y="+unit(n)+"x"+signed(b));
      return "横坐标每增加 "+math(1)+"，纵坐标改变 "+math(unit(n))+"。纵截距为 "+math(b)+"。"
        +(n===0?"此时得到常量函数。":n>0?"图线从左向右上升。":"图线从左向右下降。");
    });
  cases("affine","截距预设",[math("b=1"),math("b=0")]);
  tune("affine",[parameter("b","截距 "+math("b"),-5,5,mode=>mode?0:1)],
    (x,y,_start,{name,values})=>{
      const value=(202-y)*12/181-6;
      return name==="b"?{b:value}:{n:value-values.b};
    });
  models.affine.casePresets=true;

  model("function-match","让一条竖线检查同一个输入","切换抛物线的方向。移动橙线，数它在当前横坐标上对应的点。","检查的横坐标",
    {min:-3,max:3,start:1.5,step:.25},(g,n,style)=>{
      const p=axes(g,[-4,4],[-4,5]);
      if(style) {
        p.curve(x=>Math.sqrt(x),g.colors.accent,0,4);
        p.curve(x=>-Math.sqrt(x),g.colors.accent,0,4);
      } else p.curve(x=>x*x);
      g.line(p.X(n),23,p.X(n),201,g.colors.warn,true);
      if(style&&n>=0) {
        p.dot(n,Math.sqrt(n),g.colors.warn,5);
        p.dot(n,-Math.sqrt(n),g.colors.warn,5);
      } else if(!style) p.dot(n,n*n,g.colors.warn,5);
      tex(g,386,220,style?"x=y^2":"y=x^2");
      if(!style)return "在 "+math("x="+unit(n))+" 上，有唯一的 "+math("y="+unit(n*n))+"。";
      return n>0?"这个输入对应两个不同的纵坐标，整个关系不能定义为单值函数。":
        n===0?"在零处只看到一个值，但正输入仍有两个纵坐标。":"负输入在这条曲线上没有对应点。";
    });
  cases("function-match","比较的关系",[math("y=x^2"),math("x=y^2")]);

  model("piecewise","在分界点两边切换计算规则","移动输入，观察边界点的实心与空心标记。紫线用于分界点左侧和分界点。","输入值",
    {min:-3,max:4,start:1,step:.25},(g,n,style)=>{
      const p=axes(g,[-4,5],[-4,6]),offset=style?-1:0;
      p.curve(x=>x,g.colors.accent,-4,1);
      p.curve(x=>2*x+offset,g.colors.teal,1,5);
      if(offset===0)hollow(g,...p.point(1,2),g.colors.teal);
      point(g,p.point(1,1),null,g.colors.accent);
      const y=n<=1?n:2*n+offset;
      if(y>6)g.arrow(p.point(n,5.1),p.point(n,5.9),g.colors.warn,2,6);
      g.handle(...p.point(n,Math.min(y,5.65)),g.colors.warn);
      tex(g,136,223,"x\\le1");tex(g,389,223,"x>1");
      return "当前 "+math("x="+unit(n))+"，代入 "+math(n<=1?"x":offset?"2x-1":"2x")+" 得 "+math(unit(y))+"。"
        +(n===1?"分界点用包含等号的紫色规则。":"");
    });
  cases("piecewise","右侧规则",[math("2x"),math("2x-1")]);
  models.piecewise.drag=x=>9*(x-48)/424-4;

  model("parabola","调节二次项观察开口和顶点","拖动顶点改变它的两个坐标。再调二次项系数，比较开口和最值。","二次项系数",
    {min:-3,max:3,start:1,step:.05},(g,n,style,{h,k})=>{
      const p=axes(g,[-5,5],[-6,7]);
      p.curve(x=>n*(x-h)**2+k);
      if(n)g.line(p.X(h),23,p.X(h),201,g.colors.teal,true);
      g.handle(...p.point(h,k),g.colors.warn,"vertex");
      tex(g,381,220,n?"y="+unit(n)+"(x"+signed(-h)+")^2"+signed(k):"y="+unit(k));
      return n===0?"二次项消失，函数成为常量函数。":
        "顶点是 "+math(pair(h,k))+"，对称轴为 "+math("x="+h)+"。开口"+(n>0?"向上，顶点给出最小值。":"向下，顶点给出最大值。");
    });
  cases("parabola","顶点预设",[math("(1,-2)"),math("(-1,2)")]);
  tune("parabola",[parameter("h","顶点横坐标",-4,4,mode=>mode?-1:1),parameter("k","顶点纵坐标",-5,6,mode=>mode?2:-2)],
    (x,y)=>({h:(x-48)*10/424-5,k:(202-y)*13/181-6}));
  models.parabola.casePresets=true;

  model("quadratic-roots","移动抛物线观察零点出现和合并","可拖动顶点并修改开口大小。观察各次变动如何影响判别式与零点。","抛物线顶点高度",
    {min:-4,max:4,start:-1,step:.05},(g,n,style,{h,wide})=>{
      const p=axes(g,[-5,5],[-5,7]),t=style?-wide:wide;
      p.curve(x=>t*(x-h)**2+n);
      g.handle(...p.point(h,n),g.colors.teal,"vertex");
      if(n*t<0){
        const x=Math.sqrt(-n/t);
        p.dot(h-x,0,g.colors.warn,5);p.dot(h+x,0,g.colors.warn,5);
      } else if(n===0)p.dot(h,0,g.colors.warn,5);
      tex(g,172,223,"\\Delta="+unit(-4*n*t));
      tex(g,372,223,"x="+unit(h)+"\\quad\\text{为对称轴}");
      return "判别式为 "+math(unit(-4*n*t))+"。"
        +(n*t<0?"曲线与横轴相交于两点，有两个不同实根。":n===0?"曲线与横轴相切，有一个重根。":"曲线与横轴没有公共点，无实根。");
    });
  cases("quadratic-roots","开口方向",["向上","向下"]);
  tune("quadratic-roots",[parameter("h","顶点横坐标",-4,4,1,.05),parameter("wide","二次项系数绝对值",.25,3,1,.05)],
    (x,y)=>({h:(x-48)*10/424-5,n:(202-y)*12/181-5}));

  model("reciprocal-graph","比较反比例函数与两轴围成的面积","调节乘积，再沿曲线拖动一点。比较矩形宽、高和面积。","取点的横坐标",
    {min:-6,max:6,start:2,step:.1},(g,n,style,{k})=>{
      const p=axes(g,[-7,7],[-6,6]);
      p.curve(x=>k/x,g.colors.accent,-7,-.01);
      p.curve(x=>k/x,g.colors.accent,.01,7);
      if(!k)return math("k=0")+" 时，所有非零自变量都得到零，图像沿横轴，没有非退化的矩形。";
      if(n===0)return math("x=0")+" 处没有函数值。两支图象都不会穿过纵轴。";
      const y=k/n;
      if(Math.abs(y)<=6){
        g.rect(Math.min(p.X(0),p.X(n)),Math.min(p.Y(0),p.Y(y)),Math.abs(p.X(n)-p.X(0)),Math.abs(p.Y(y)-p.Y(0)),"rgba(38,122,120,.20)");
        p.dot(n,y,g.colors.warn,5);
        g.handle(...p.point(n,y),g.colors.warn);
      }
      tex(g,417,221,"y=\\frac{"+k+"}{x}");
      return "当前点为 "+math(pair(n,y))+"。对应矩形面积始终为 "+math("|xy|="+Math.abs(k))+"。"
        +(Math.abs(y)>6?"纵坐标已超出图框，仍可读取坐标。":"");
    });
  cases("reciprocal-graph","乘积预设",[math("k=3"),math("k=-3")]);
  tune("reciprocal-graph",[parameter("k","乘积 "+math("k"),-12,12,mode=>mode?-3:3)],
    x=>(x-48)*14/424-7);
  models["reciprocal-graph"].casePresets=true;

  model("monotonic-chord","比较两个输入之间的函数值","在同一条抛物线上固定一个输入，移动橙点。切换比较区间，观察二者的大小。","橙点的横坐标",
    {min:0,max:3,start:2,step:.25},(g,n,style)=>{
      const d=style?-1:1, p=axes(g,[-4,4],[-1,10]);
      p.curve(x=>x*x);
      const A=p.point(d,d*d),B=p.point(d*n,n*n);
      g.arrow(A,B,g.colors.teal);
      point(g,A,"P",g.colors.teal,-10,-9);
      point(g,B,"Q",g.colors.warn,11,-8);
      return "两个函数值为 "+math("f("+d+")=1")+" 和 "+math("f("+unit(d*n)+")="+unit(n*n))+"。"
        +(style?"这一侧从左向右递减。":"这一侧从左向右递增。");
    });
  cases("monotonic-chord","取点在对称轴哪侧",["非负半轴","非正半轴"]);

  model("parity","让两点对应到相反的输入","移动正端的输入，同时观察负端对应值。切换偶函数和奇函数。","正端输入",
    {min:.25,max:2,start:1.5,step:.25},(g,n,style)=>{
      const p=axes(g,[-3,3],[-8,8]), f=x=>style?x**3:x*x;
      p.curve(f);p.dot(n,f(n),g.colors.warn,5);p.dot(-n,f(-n),g.colors.teal,5);
      g.line(p.X(n),p.Y(0),p.X(n),p.Y(f(n)),g.colors.warn,true);
      g.line(p.X(-n),p.Y(0),p.X(-n),p.Y(f(-n)),g.colors.teal,true);
      tex(g,389,221,style?"y=x^3":"y=x^2");
      return math("f("+unit(n)+")="+unit(f(n)))+"，"+math("f("+unit(-n)+")="+unit(f(-n)))+"。"
        +(style?"两点关于原点对称。":"两点关于纵轴对称。");
    });
  cases("parity","函数",[math("x^2"),math("x^3")]);

  model("power-family","在同一坐标系比较常见幂函数","移动正半轴上的输入，切换指数。特别检查输入等于一的位置。","正输入",
    {min:.25,max:3,start:1.5,step:.25},(g,n,style)=>{
      const powers=[1,2,3,.5,-1], labels=["1","2","3","1/2","-1"];
      const exponent=powers[style],p=axes(g,[-3.5,3.5],[-5.5,8]);
      if(style===4) {
        p.curve(x=>1/x,g.colors.accent,-3.5,-.01);p.curve(x=>1/x,g.colors.accent,.01,3.5);
      } else p.curve(x=>x**exponent,g.colors.accent,style===3?0:-3.5,3.5);
      p.dot(1,1,g.colors.teal,4.8);
      const y=n**exponent;
      if(y>8)g.arrow(p.point(n,6.8),p.point(n,7.95),g.colors.warn,2,6);
      g.handle(...p.point(n,Math.min(y,7.5)),g.colors.warn);
      tex(g,399,221,"y=x^{"+labels[style]+"}");
      return "青点 "+math("(1,1)")+" 在每种曲线上。当前 "+math("x="+unit(n))+" 时，函数值约为 "+math(unit(y))+"。"
        +(y>8?"取值已超出图框。":"");
    });
  cases("power-family","指数",["1","2","3","1/2","-1"].map(math));
  models["power-family"].drag=x=>7*(x-48)/424-3.5;

  model("exp-log","交换横纵坐标，画出同底的指数与对数","自己设定底数与取点位置，比较对称图像。也可以试一下边界底数一。","指数函数的横坐标",
    {min:-4,max:3,start:1,step:.05},(g,n,style,{a})=>{
      const p=axes(g,[-5,6],[-5,6],[154,12,366,224]),y=a**n;
      p.curve(x=>a**x);
      line(g,p.point(-5,-5),p.point(6,6),g.colors.muted,true);
      tex(g,432,70,"y=("+a+")^x");
      if(a===1)return "底数为一时，所有输入的幂值都是一，无法从幂值反推出唯一指数。";
      p.curve(x=>Math.log(x)/Math.log(a),g.colors.teal,.002,6);
      if(y<=6)g.handle(...p.point(n,y),g.colors.warn);
      p.dot(y,n,g.colors.teal,4.2);
      tex(g,432,112,"y=\\log_{"+a+"}x");
      return "指数对应 "+math(pair(n,y))+"，对数把两坐标交换成 "+math(pair(y,n))+"。"
        +(y>6?"这对坐标超出图框，仍然满足互逆关系。":"");
    });
  cases("exp-log","底数预设",[math("2"),math("\\frac12")]);
  tune("exp-log",[parameter("a","底数 "+math("a"),.15,4,mode=>mode?.5:2,.01)],
    x=>(x-154)*11/212-5);
  models["exp-log"].casePresets=true;

  // Convergence displays keep the original scale and a magnified scale together.
  function intervalZoom(g, fullLeft, fullRight, lower, upper, exact) {
    const lo=60,hi=459,w=hi-lo;
    const position=x=>lo+w*(x-fullLeft)/(fullRight-fullLeft);
    const a=position(lower),b=position(upper);
    g.line(lo,70,hi,70);
    g.line(a,70,b,70,g.colors.accent);
    point(g,[a,70],null,g.colors.accent);point(g,[b,70],null,g.colors.accent);
    tex(g,lo,98,unit(fullLeft));tex(g,hi,98,unit(fullRight));
    g.path([[a,75],[lo,159],[hi,159],[b,75]],g.colors.muted,1.4,true,"rgba(93,80,181,.08)");
    g.line(lo,159,hi,159,g.colors.accent);
    point(g,[lo,159],null);point(g,[hi,159],null);
    point(g,[lo+w*(exact-lower)/(upper-lower),159],null,g.colors.warn);
    const digits=Math.max(3,Math.ceil(-Math.log10(upper-lower))+2);
    tex(g,lo,188,number(lower,digits),"start");tex(g,hi,188,number(upper,digits),"end");
    tex(g,259,222,"\\text{区间长度}\\approx"+decimal(upper-lower));
  }
  function bracket(f, a, b, steps) {
    for(let i=0;i<steps;i++) {
      const m=(a+b)/2;
      const value=f(m);
      if(value===0) return [m,m];
      if(Math.sign(value)===Math.sign(f(a))) a=m;
      else b=m;
    }
    return [a,b];
  }
  model("root-search","缩小范围，逼近平方根","上方刻度保持原尺度。下方展开当时区间，橙点表示真实根在其中的位置。","二分次数",
    {min:0,max:15,start:2},(g,n,style)=>{
      const a=style?3:2,root=Math.sqrt(a);
      const [lo,hi]=bracket(x=>x*x-a,1,2,n);
      intervalZoom(g,1,2,lo,hi,root);
      const denom=2**n;
      const lower=n?"\\frac{"+lo*denom+"}{"+denom+"}":String(lo);
      const upper=n?"\\frac{"+hi*denom+"}{"+denom+"}":String(hi);
      return math(lower+"<\\sqrt{"+a+"}<"+upper)+"。区间长度为 "+math("2^{-"+n+"}")+"。";
    });
  cases("root-search","被开方数",[math("2"),math("3")]);

  model("cube-root","用立方曲线寻找唯一交点","搬动横线。横线和立方曲线的交点横坐标就是立方根。","待找立方根的数",
    {min:-27,max:27,start:-8},(g,n)=>{
      const p=axes(g,[-3.4,3.4],[-29,29]);
      p.curve(x=>x**3);g.line(49,p.Y(n),471,p.Y(n),g.colors.teal);
      const x=Math.cbrt(n);
      point(g,p.point(x,n),pair(x,n),g.colors.warn,12,-9);
      tex(g,405,224,"y=x^3");
      return "因为立方曲线严格递增，水平线与它恰好相交一次。横坐标 "+math("\\sqrt[3]{"+n+"}\\approx"+unit(x))+"。";
    });

  model("bisection","把零点始终夹在异号端点之间","点图上方的端点或二分次数修改。下方放大显示每次二分留下的区间。","二分次数",
    {min:0,max:20,start:2},(g,n,style,{left,right})=>{
      const f=style?x=>x*x*x+x-1:x=>x*x-2;
      const a=f(left),b=f(right),domain=[left,right];
      tex(g,103,28,"a="+unit(left));g.editor(42,5,122,33,"left","修改原区间左端");
      tex(g,260,28,"n="+n);g.editor(199,5,122,33,"n","修改二分次数");
      tex(g,417,28,"b="+unit(right));g.editor(356,5,122,33,"right","修改原区间右端");
      const boundary=(x,y)=>{
        tex(g,144,90,"a="+left);tex(g,376,90,"b="+right);
        tex(g,144,144,"f(a)="+unit(x));tex(g,376,144,"f(b)="+unit(y));
      };
      if(left>=right) {
        boundary(a,b);
        return "现在左端不小于右端。换成按从小到大排列的两个端点再试。";
      }
      if(a===0||b===0||Math.sign(a)===Math.sign(b)) {
        boundary(a,b);
        return a===0||b===0?"已经在端点找到零点 "+math(a===0?left:right)+"。":
          "两端值同号，当前不满足异号二分的条件。改变区间，观察两端值是否可以异号。";
      }
      const [lo,hi]=bracket(f,...domain,n),[z0,z1]=bracket(f,...domain,44);
      if(lo===hi) {
        boundary(a,b);
        return "某一步中点恰好是零点 "+math(decimal(lo))+"。";
      }
      intervalZoom(g,...domain,lo,hi,(z0+z1)/2);
      const signs=a<0?["小于零","大于零"]:["大于零","小于零"];
      return math("f(a)\\approx"+decimal(f(lo)))+" "+signs[0]+"，"+math("f(b)\\approx"+decimal(f(hi)))+" "+signs[1]+
        "。取中点 "+math(decimal((lo+hi)/2))+"，误差至多 "+math("("+unit(right-left)+")\\cdot2^{-"+(n+1)+"}")+"。";
    });
  cases("bisection","待求零点的函数",[math("x^2-2"),math("x^3+x-1")]);
  tune("bisection",[parameter("left","原区间左端",-3,3,mode=>mode?0:1,.05),
    parameter("right","原区间右端",-3,3,mode=>mode?1:2,.05)]);

  model("irrational-exponent","让两个有理指数逐步夹住无理指数","增加十进制位数。上方是幂值的原尺度，下方放大目前两个幂值组成的区间。","保留的十进制位数",
    {min:0,max:8,start:2},(g,n,style)=>{
      const k=10**n,x=Math.SQRT2,a=style?.5:2;
      const lower=Math.floor(x*k)/k,upper=lower+1/k;
      const values=[a**lower,a**upper].sort((u,v)=>u-v);
      intervalZoom(g,...(style?[.25,.5]:[2,4]),...values,a**x);
      return "两个指数为 "+math(lower.toFixed(n))+" 与 "+math(upper.toFixed(n))+"。它们夹住 "+math("\\sqrt2")+"。"
        +(style?"底数小于一，幂值顺序反转。":"底数大于一，幂值顺序保持。")
        +" 随着位数增加，幂值之间的距离缩短。";
    });
  cases("irrational-exponent","底数",[math("2"),math("\\frac12")]);

  model("amgm","固定矩形周长，改变长和宽","拖动矩形右上角。两边之和保持十，右侧对照当前面积和最大面积。","第一条边的长度",
    {min:1,max:9,start:3,step:.25},(g,n)=>{
      const m=10-n,k=19,left=90,bottom=199;
      g.rect(left,bottom-m*k,n*k,m*k,paint.teal);
      g.path([[left,bottom],[left+5*k,bottom],[left+5*k,bottom-5*k],[left,bottom-5*k]],g.colors.accent,2,true);
      g.handle(left+n*k,bottom-m*k,g.colors.warn);
      tex(g,left+n*k/2,222,unit(n));tex(g,left-17,bottom-m*k/2,unit(m));
      tex(g,374,80,"a+b=10");
      tex(g,374,125,"ab="+unit(n*m));
      tex(g,374,168,"\\sqrt{ab}\\approx"+unit(Math.sqrt(n*m)));
      return n===5?"两边相同，矩形成为紫框的正方形。此时面积等于最大面积 "+math(25)+"。":
        "面积 "+math(unit(n*m))+" 小于紫框正方形的面积 "+math(25)+"。等号需要两边相等。";
    });
  models.amgm.drag=(x,y)=>((x-90)/19+10+(y-199)/19)/2;

  model("angle-rotation","转过整圈后继续计角","橙箭头是终边。每绕完一圈，就在内侧留下一圈轨迹标记。","带方向的转角",
    {min:-360,max:720,start:240,step:30},(g,n)=>{
      const o=[166,120],t=radians(n),dir=Math.sign(n)||1;
      line(g,[62,120],[271,120],g.colors.muted);
      line(g,[166,224],[166,15],g.colors.muted);
      const turns=Math.floor(Math.abs(n)/360);
      for(let i=0;i<turns;i++)arc(g,o,35+12*i,0,dir*2*Math.PI,g.colors.teal);
      arc(g,o,35+12*turns,0,dir*(Math.abs(t)%(2*Math.PI)),g.colors.accent,2.6);
      g.arrow(o,polar(o,96,t),g.colors.warn,2.7,10);
      tex(g,390,95,"\\alpha="+n+"^\\circ");
      tex(g,390,146,((n%360+360)%360)+"^\\circ\\quad\\text{同终边}");
      return "实际转角 "+math(n+"^\\circ")+"。每加减 "+math("360^\\circ")+"，终边方向不变。";
    });

  model("unit-circle","跟随单位圆上的横、纵坐标","沿圆拖动点，或填入角度。青线是横坐标，橙线是纵坐标。","有向角度",
    {min:-180,max:360,start:30,step:1},(g,n,style)=>{
      const o=[171,120],r=88,a=radians(n),c=Math.cos(a),s=Math.sin(a),p=polar(o,r,a);
      g.line(70,120,271,120);g.line(171,20,171,220);circle(g,o,r);
      line(g,o,[p[0],120],g.colors.teal);
      line(g,[p[0],120],p,g.colors.warn);
      g.arrow(o,p,g.colors.accent,2.3);arc(g,o,29,0,a,g.colors.accent,1.8);
      point(g,p,"P",g.colors.warn);
      g.handle(...p,g.colors.warn);
      if(style) {
        const t=style===1?2*a:Math.PI-a;
        const q=polar(o,r,t);
        g.arrow(o,q,g.colors.teal,2);
        point(g,q,"Q",g.colors.teal,0,20);
      }
      tex(g,369,69,"\\cos\\theta\\approx"+unit(c),"start");
      tex(g,369,116,"\\sin\\theta\\approx"+unit(s),"start");
      tex(g,369,163,Math.abs(c)<1e-9?"\\tan\\theta\\ \\text{未定义}":"\\tan\\theta\\approx"+unit(s/c),"start");
      return "当前角 "+math(n+"^\\circ")+"。正弦取纵坐标，余弦取横坐标。"
        +(Math.abs(c)<1e-9?"横坐标为零，不能形成正切。":"两坐标的商 "+math("\\sin\\theta/\\cos\\theta")+" 等于正切。")
        +(style===1?" 青箭头对应二倍角。":style===2?" 青箭头对应补角。":"");
    });
  cases("unit-circle","终边",[math("\\theta"),math("\\theta,\\ 2\\theta"),math("\\theta,\\ \\pi-\\theta")]);
  tune("unit-circle",[],(x,y,_start,{n})=>{
    const degrees=Math.atan2(120-y,x-171)*180/Math.PI;
    return degrees+360*Math.round((n-degrees)/360);
  });

  model("sine-transform","分别调整振幅、频率和相位","同时改变振幅、角频率、初相和中线。以灰色的基本正弦作为参照。","振幅 "+math("A"),
    {min:0,max:3,start:1,step:.05},(g,A,style,{w,phaseDegrees,offset})=>{
      const phase=radians(phaseDegrees),p=axes(g,[-3*Math.PI,3*Math.PI],[-5,5]);
      p.curve(Math.sin,g.colors.muted);
      p.curve(x=>offset+A*Math.sin(w*x+phase));
      p.tickX(-Math.PI,"-\\pi");p.tickX(0,"0");p.tickX(Math.PI,"\\pi");
      const period=2*Math.PI/w,start=-phase/w+Math.ceil((-3*Math.PI+phase/w)/period)*period,end=start+period;
      if(A>0&&end<=3*Math.PI){
        g.line(p.X(start),p.Y(-4.3),p.X(end),p.Y(-4.3),g.colors.teal);
        g.dot(p.X(start),p.Y(-4.3),g.colors.teal,3.3);g.dot(p.X(end),p.Y(-4.3),g.colors.teal,3.3);
      }
      return A===0?"振幅为零，图像变成水平直线，任一正数都是周期，没有最小正周期。":
        "振幅 "+math(unit(A))+"，最小正周期 "+math("\\frac{2\\pi}{"+unit(w)+"}")+"，相位 "+
        math(phaseDegrees+"^\\circ")+"，中线 "+math("y="+unit(offset))+"。";
    });
  cases("sine-transform","参数预设",["基本正弦","缩短周期","相位移动","抬高中线"]);
  tune("sine-transform",[parameter("w","角频率 "+math("\\omega"),.25,4,mode=>mode===1?2:1,.05),
    parameter("phaseDegrees","初相（度）",-180,180,mode=>mode===2?90:0,1),
    parameter("offset","中线高度",-2,2,mode=>mode===3?1:0,.05)]);
  models["sine-transform"].casePresets=true;

  model("tangent-graph","观察正切如何沿一支靠近竖直边界","橙点始终位于中间一支。两个空缺处是正切没有定义的边界。","横坐标的度数",
    {min:-89,max:89,start:45},(g,n)=>{
      const p=axes(g,[-Math.PI,Math.PI],[-6,6]);
      for(const [left,right] of [[-Math.PI,-Math.PI/2],[-Math.PI/2,Math.PI/2],[Math.PI/2,Math.PI]])p.curve(Math.tan,g.colors.accent,left+.001,right-.001);
      for(const x of [-Math.PI/2,Math.PI/2])g.line(p.X(x),24,p.X(x),201,g.colors.warn,true);
      p.tickX(-Math.PI/2,"-\\pi/2");p.tickX(Math.PI/2,"\\pi/2");
      const x=radians(n),y=Math.tan(x),edge=Math.sign(y)*5.65;
      if(Math.abs(y)>6)g.arrow(p.point(x,edge*.8),p.point(x,Math.sign(y)*6),g.colors.warn,2,6);
      g.handle(...p.point(x,Math.abs(y)>6?edge:y),g.colors.warn);
      return math("\\tan "+n+"^\\circ\\approx"+unit(y))+"。"
        +(Math.abs(y)>6?"箭头表示取值超出图框。沿水平方向拖动标记，可以继续靠近边界。":"在中间一支上，横坐标增大时正切严格增大。");
    });
  models["tangent-graph"].drag=x=>360*(x-48)/424-180;

  model("sequence-terms","沿序号读一个个离散项","选择生成规则。增加已显示的项数，观察前后各项的变化。","显示到第几项",
    {min:1,max:24,start:5},(g,n,style)=>{
      const f=style===1?i=>2+3*(i-1):style===2?i=>(-1)**i:i=>1/i;
      const yRange=style===1?[0,76]:style===2?[-1.5,1.5]:[-.15,1.12];
      const p=axes(g,[0,25],yRange);
      for(let i=1;i<=n;i++){
        g.line(p.X(i),p.Y(0),p.X(i),p.Y(f(i)),g.colors.muted,true);
        p.dot(i,f(i),i===n?g.colors.warn:g.colors.accent,4);
      }
      for(const x of [1,6,12,18,24])p.tickX(x);
      return "第 "+math(n)+" 项为 "+math(style===0?"\\frac1{"+n+"}\\approx"+decimal(f(n)):f(n))+"。"
        +(style===0?"其到零的距离随下标增大而缩小。":style===1?"每项比上一项增加 "+math(3)+"。":"各项交替取两个值。");
    });
  cases("sequence-terms","生成规则",[math("a_n=1/n"),math("a_1=2,\\ a_{n+1}=a_n+3"),math("a_n=(-1)^n")]);

  model("arithmetic-sum","将阶梯倒过来补成整齐的长方形","底部为原来的等差阶梯。加上反序排列的另一份后，每列高度相同。","累加项数",
    {min:1,max:10,start:4},(g,n)=>{
      const start=2,d=1,last=start+(n-1)*d,height=start+last,bottom=195,unitY=12,grid=44;
      for(let i=0;i<n;i++) {
        const a=start+i;
        g.rect(38+i*grid,bottom-a*unitY,grid-2,a*unitY,g.colors.pale);
        g.rect(38+i*grid,bottom-height*unitY,grid-2,(height-a)*unitY,paint.teal);
        tex(g,59+i*grid,216,String(a));
      }
      tex(g,398,28,"2S_"+(n<10?n:"{"+n+"}")+"="+n+"\\cdot"+height);
      return "每列高度都是 "+math(height)+"，共有 "+math(n)+" 列。紫色部分只取一份，和为 "+math(n*height/2)+"。";
    });

  model("geometric-sum","把等比部分和画出实际趋近过程","改变公比，观察趋近、交替和不收敛。正公比小于一时，还可用面积直观看到剩余部分。","累加项数",
    {min:1,max:24,start:3},(g,n,style,{q,a})=>{
      const start=47,width=425,total=k=>q===1?a*k:a*(1-q**k)/(1-q);
      if(q<=0||q>=1) {
        const points=Array.from({length:n+1},(_,i)=>[i,total(i)]);
        const max=Math.max(1,...points.map(p=>p[1])),min=Math.min(0,...points.map(p=>p[1]));
        const p=axes(g,[0,24],[min-.12*max,max*1.12]);
        p.paths(points);
        points.forEach(([x,y])=>p.dot(x,y,x===n?g.colors.warn:g.colors.accent,3.5));
        if(Math.abs(q)<1)p.curve(()=>a/(1-q),g.colors.teal);
        return "取首项 "+math(a)+"，公比 "+math(q)+"，当前部分和为 "+math(decimal(total(n)))+"。"
          +(Math.abs(q)<1?"部分和趋向 "+math(decimal(a/(1-q)))+"。":"这组非零首项的部分和不收敛。");
      }
      let filled=0;
      g.rect(start,79,width,63,"#f1edf8");
      for(let i=1;i<=n;i++){
        const portion=(1-q)*q**(i-1);
        g.rect(start+filled*width,79,portion*width,63,i%2?g.colors.pale:paint.teal);
        if(portion*width>42)tex(g,start+(filled+portion/2)*width,117,unit(a*q**(i-1)));
        filled+=portion;
      }
      g.arrow([start+filled*width,184],[start+filled*width,146],g.colors.warn,2.2);
      const limit=a/(1-q);
      tex(g,start,160,"0");tex(g,start+width,160,decimal(limit));
      tex(g,260,218,"S_{"+n+"}=\\frac{"+a+"(1-("+q+")^{"+n+"})}{1-"+q+"}");
      return "当前和约为 "+math(decimal(total(n)))+"，离极限 "+math(decimal(limit))+" 还有 "+
        math(decimal(limit*q**n))+"。每一步未填部分都乘同一个公比。";
    });
  cases("geometric-sum","公比预设",[math("\\frac12"),math("\\frac34")]);
  tune("geometric-sum",[parameter("q","公比 "+math("q"),-1.5,1.5,mode=>mode?.75:.5,.01),
    parameter("a","首项 "+math("a_1"),.05,5,mode=>mode?.25:.5,.05)]);
  models["geometric-sum"].casePresets=true;

  model("derivative","让割线从两侧靠近切线","拖动基点，设置初始步长并逐次减半。切换取样方向可以比较左右差商。","步长减半次数",
    {min:0,max:18,start:1},(g,n,style,{x0,initial})=>{
      const cusp=style>=2,direction=style%2?-1:1,h=direction*initial*2**(-n);
      const f=cusp?Math.abs:x=>x*x,y0=f(x0),y1=f(x0+h);
      const slope=(y1-y0)/h;
      const tangent=cusp?(x0===0?null:Math.sign(x0)):2*x0;
      const p=axes(g,[-3.5,3.5],[-1,10]);
      p.curve(f);
      if(tangent!==null)p.curve(x=>y0+tangent*(x-x0),g.colors.teal);
      p.curve(x=>y0+slope*(x-x0),g.colors.warn);
      p.dot(x0+h,y1,g.colors.warn,5);g.handle(...p.point(x0,y0),g.colors.ink,"x0");
      tex(g,145,221,"h="+(direction<0?"-":"")+(initial===1?"":initial+"\\cdot")+"2^{-"+n+"}");
      tex(g,376,221,"\\text{差商}="+decimal(slope));
      return tangent===null?"基点在折角。当前侧的斜率是 "+math(slope)+"，换到另一侧可比较两边的差商。":
        "割线斜率约为 "+math(decimal(slope))+"，与青色切线斜率 "+math(tangent)+" 的差的绝对值约为 "+
        math(decimal(Math.abs(slope-tangent)))+"。";
    });
  cases("derivative","曲线与取样方向",[
    math("x^2")+" 右侧",math("x^2")+" 左侧",math("|x|")+" 右侧",math("|x|")+" 左侧"
  ]);
  tune("derivative",[parameter("x0","基点 "+math("x_0"),-2.4,2.4,mode=>mode>=2?0:1,.05),
    parameter("initial","初始步长",.05,1.5,1,.05)],
    x=>({x0:(x-48)*7/424-3.5}));

  model("derivative-sign","把导数的符号和曲线的升降对起来","移动橙点，检查其处的切线。下方分段颜色显示导数的符号。","取点横坐标",
    {min:-2,max:2,start:-1.5,step:.25},(g,n,style)=>{
      const f=style?x=>x**3:x=>x**3-3*x;
      const df=style?x=>3*x*x:x=>3*x*x-3;
      const p=axes(g,[-2.2,2.2],[-4.7,4.7],[52,17,470,181]);
      p.curve(f);
      p.curve(x=>f(n)+df(n)*(x-n),g.colors.warn);
      p.dot(n,f(n),g.colors.warn,5.4);
      const marks=style?[-2.2,0,2.2]:[-2.2,-1,1,2.2];
      for(let i=1;i<marks.length;i++) {
        const a=marks[i-1],b=marks[i],m=(a+b)/2;
        g.line(p.X(a)+2,218,p.X(b)-2,218,df(m)>0?g.colors.teal:g.colors.accent);
        tex(g,p.X(m),210,df(m)>0?"+":"-");
        if(i<marks.length-1)tex(g,p.X(b),236,unit(b));
      }
      return math("f'("+unit(n)+")="+unit(df(n)))+"。"
        +(df(n)>0?"当前局部沿图象上升。":df(n)<0?"当前局部沿图象下降。":
          style?"这个驻点两侧导数都为正，不能作为极值点。":"这个驻点两侧的导数符号相反。");
    });
  cases("derivative-sign","函数",[math("x^3-3x"),math("x^3")]);

  model("dominoes","区分起始成立与传递成立","将验证推进到下一项。打开断点后，起始依然成立，但从中间某项无法推到下一项。","检查到第几项",
    {min:1,max:12,start:4},(g,n,style)=>{
      const end=style?Math.min(n,5):n;
      for(let i=1;i<=12;i++){
        const x=38+(i-1)*40;
        g.rect(x,95,28,48,i<=end?paint.teal:g.colors.pale);
        tex(g,x+14,124,String(i));
        if(i<12)g.arrow([x+29,118],[x+40,118],style&&i===5?g.colors.warn:g.colors.muted,1.4,5);
        g.hotspot(x-2,87,32,63,String(i),"验证到第 "+i+" 项");
      }
      tex(g,261,183,"P(1)\\quad\\text{与}\\quad P(k)\\Rightarrow P(k+1)");
      return style&&n>5?"在第五项处断开。前五项能得到，第六项没有从上一项推出。":
        "目前从第一项检查到 "+math(n)+"。一般证明还要覆盖任意允许的 "+math("k")+"，图上画出的有限项仅用于展示传递方式。";
    });
  cases("dominoes","传递",["每步成立","第五步后断开"]);
  models.dominoes.pick=key=>({n:Number(key)});

  const vectorOrigin=[252,119],vectorScale=26;
  model("vector-add","首尾相接或从共同起点读向量","两支箭头都可拖动。观察它们首尾相接的结果，切换到减法时从一支的终点连到另一支。","青箭头方向（度）",
    {min:-180,max:180,start:60,step:1},(g,n,style,{ax,ay,length})=>{
      const O=vectorOrigin,A=[O[0]+vectorScale*ax,O[1]-vectorScale*ay],B=polar(O,vectorScale*length,radians(n));
      const C=[A[0]+B[0]-O[0],A[1]+B[1]-O[1]];
      g.arrow(O,A,g.colors.accent,2.8);g.arrow(O,B,g.colors.teal,2.8);
      const label=([x,y],value,dy=0)=>tex(g,x,y+dy,value);
      label(lerp(O,A,.54),"\\mathbf a",17);label(lerp(O,B,.62),"\\mathbf b",-11);
      const bx=(B[0]-O[0])/vectorScale,by=(O[1]-B[1])/vectorScale;
      if(style) {
        g.arrow(B,A,g.colors.warn,2.7);
        label(lerp(B,A,.5),"\\mathbf a-\\mathbf b",-11);
      } else {
        line(g,B,C,g.colors.muted,true);g.arrow(A,C,g.colors.teal,2);
        g.arrow(O,C,g.colors.warn,2.7);
        label(C,"\\mathbf a+\\mathbf b",-9);
      }
      g.handle(...A,g.colors.accent,"a");
      g.handle(...B,g.colors.teal,"b");
      const sign=style?-1:1;
      return math("\\mathbf a="+pair(ax,ay))+"，"+math("\\mathbf b\\approx"+pair(bx,by))+"。"+
        math((style?"\\mathbf a-\\mathbf b":"\\mathbf a+\\mathbf b")+"\\approx"+pair(ax+sign*bx,ay+sign*by))+"。";
    });
  cases("vector-add","查看",["向量和","向量差"]);
  tune("vector-add",[parameter("ax","紫箭头横分量",-2.5,2.5,2.5),parameter("ay","紫箭头纵分量",-2,2,0),
    parameter("length","青箭头长度",0,2,1.8)],(x,y,_start,{name,n})=>{
      const ax=(x-vectorOrigin[0])/vectorScale,ay=(vectorOrigin[1]-y)/vectorScale;
      if(name==="a")return {ax,ay};
      const length=Math.hypot(ax,ay);
      return {length,n:length?Math.atan2(ay,ax)*180/Math.PI:n};
    });

  model("vector-scale","按数乘调长度和方向","灰色箭头是原向量。倍数穿过零时，橙箭头变为反向。","数乘的倍数",
    {min:-3,max:3,start:-1,step:.25},(g,n)=>{
      const a=[260,125],b=[318,102],end=lerp(a,b,n);
      line(g,lerp(a,b,-3.4),lerp(a,b,3.4),g.colors.muted,true);
      g.arrow(a,b,g.colors.muted,2.2);
      g.arrow(a,end,g.colors.warn,3);
      point(g,a,"O",g.colors.ink,0,23);
      if(n!==0)tex(g,end[0],end[1]-11,"\\lambda\\mathbf a");
      return "倍数为 "+math(unit(n))+"。"
        +(n===0?"结果是零向量。":n<0?"橙箭头相对于灰箭头反向。":"橙箭头相对于灰箭头同向。")+
        " 长度乘上 "+math("\\lvert\\lambda\\rvert="+unit(Math.abs(n)))+"。";
    });

  model("vector-dot","把一个向量投到另一向量的方向","分别调整两支箭头的长度和夹角。橙色投影的方向决定数量积的正负。","两向量夹角",
    {min:0,max:180,start:60,step:1},(g,n,style,{aLength,bLength})=>{
      const o=[161,174],t=radians(n),a=[161+36*aLength,174],b=polar(o,36*bLength,t),h=[b[0],o[1]];
      line(g,[53,174],[320,174],g.colors.muted);
      g.arrow(o,a,g.colors.accent,2.8);
      g.arrow(o,b,g.colors.teal,2.8);
      line(g,b,h,g.colors.muted,true);
      g.arrow(o,h,g.colors.warn,2.2);
      arc(g,o,31,0,t,g.colors.accent,1.7);
      tex(g,382,70,"\\lvert\\mathbf a\\rvert="+aLength+",\\ \\lvert\\mathbf b\\rvert="+bLength);
      tex(g,382,121,"\\cos\\theta\\approx"+unit(Math.cos(t)));
      tex(g,382,172,"\\mathbf a\\cdot\\mathbf b\\approx"+unit(aLength*bLength*Math.cos(t)));
      g.handle(...b,g.colors.teal,"b");
      g.handle(...a,g.colors.accent,"a");
      return "青色箭头在紫色方向上的有向投影约为 "+math(unit(bLength*Math.cos(t)))+"。用这个数乘紫向量的模得到数量积。";
    });
  tune("vector-dot",[parameter("aLength","紫箭头长度",.25,3.5,3,.05),
    parameter("bLength","青箭头长度",.25,3.5,2.5,.05)],(x,y,_start,{name})=>name==="a"?{aLength:(x-161)/36}:
    {n:Math.atan2(Math.max(0,174-y),x-161)*180/Math.PI,bLength:Math.hypot(x-161,174-y)/36});

  model("vector-basis","用两种方向拼出一个平面向量","紫色方向的系数固定，沿青方向的倍数可调。比较标准基底和一组斜基底。","青色方向的系数",
    {min:-3,max:3,start:1.5,step:.5},(g,n,style)=>{
      const p=axes(g,[-5,7],[-4.5,4.5],[121,15,409,231]);
      const o=p.point(0,0),a=p.point(2,0),e=style?1:0,b=p.point(e*n,n),c=p.point(2+e*n,n);
      g.arrow(o,a,g.colors.accent,2.4);g.arrow(o,b,g.colors.teal,1.9);
      g.arrow(a,c,g.colors.teal,2.4);g.arrow(o,c,g.colors.warn,2.7);
      tex(g,61,63,"\\mathbf e_1=(1,0)");
      tex(g,61,106,"\\mathbf e_2=("+e+",1)");
      tex(g,454,74,"(2+"+e+"t,t)");
      return math("2\\mathbf e_1+"+unit(n)+"\\mathbf e_2="+pair(2+e*n,n))+"。斜基底的系数一般不等于直角坐标分量。";
    });
  cases("vector-basis","基底",["标准基底","斜基底"]);

  model("complex-plane","把实部和虚部投到两条轴上","直接拖动复数点，也可编辑实部和虚部。青箭头随之显示共轭复数。","实部",
    {min:-4,max:4,start:2,step:.1},(g,n,style,{b})=>{
      const p=plot(g,[-5,5],[-5,5],[151,13,369,231]);
      const o=p.point(0,0),z=p.point(n,b),c=p.point(n,-b);
      g.arrow(o,z,g.colors.accent,2.7);g.arrow(o,c,g.colors.teal,2.2);
      line(g,c,z,g.colors.muted,true);
      point(g,z,"z",g.colors.warn,11,-9);point(g,c,"\\overline z",g.colors.teal,13,23);
      g.handle(...z,g.colors.warn,"z");
      g.text(412,p.Y(0)+5,"实轴");g.text(261,13,"虚轴");
      tex(g,427,63,"z="+unit(n)+(b?signed(b)+"i":""));
      tex(g,427,181,"|z|\\approx"+unit(Math.hypot(n,b)));
      return "紫箭头的横、纵投影分别为实部与虚部。对实轴反射得到青色共轭，两个复数的模相同。";
    });
  cases("complex-plane","虚部预设",[math("2"),math("-2")]);
  tune("complex-plane",[parameter("b","虚部",-4,4,mode=>mode?-2:2)],
    (x,y)=>({n:(x-260)/21.8,b:(122-y)/21.8}));
  models["complex-plane"].casePresets=true;

  model("complex-multiply","用缩放与旋转读复数乘法","固定紫色起点复数。改变所乘复数的方向，观察橙箭头转过多少角。","乘数的辐角",
    {min:-180,max:180,start:90,step:15},(g,n,style)=>{
      const r=style?1.6:1,o=[208,119],a=Math.PI/6,b=radians(n),s=50;
      g.line(82,119,332,119);g.line(208,17,208,224);
      circle(g,o,s,g.colors.muted);
      g.arrow(o,polar(o,s,a),g.colors.accent,2.8);
      g.arrow(o,polar(o,r*s,b),g.colors.teal,2.4);
      g.arrow(o,polar(o,r*s,a+b),g.colors.warn,2.8);
      const mark=polar(o,r*s,a+b);
      tex(g,mark[0],mark[1]-9,"zw");
      tex(g,418,78,"|zw|="+unit(r));
      tex(g,418,127,"\\arg(zw)\\equiv"+(30+n)+"^\\circ");
      return "由紫箭头到橙箭头，长度乘 "+math(unit(r))+"、方向转 "+math(n+"^\\circ")+"。青箭头表示乘数。";
    });
  cases("complex-multiply","乘数的模",[math("1"),math("1.6")]);

  const spaceProjection = (x,y,z) => [160+44*x+24*y, 193-14*y-34*z];
  function box(g, x, y, z, P, mode=0) {
    const layer = h => [[0,0,h],[x,0,h],[x,y,h],[0,y,h]].map(v=>P(...v));
    const base=layer(0),top=layer(z);
    g.path(base,g.colors.teal,1.8,true,paint.teal);
    g.path(top,g.colors.accent,2.2,true,"rgba(93,80,181,.12)");
    base.forEach((p,i)=>line(g,p,top[i],mode===1&&i===0?g.colors.warn:g.colors.ink,i===3));
    if(mode===0) {
      line(g,base[0],base[1],g.colors.warn);
      line(g,top[0],top[1],g.colors.warn);
    } else if(mode===1) {
      line(g,base[0],base[1],g.colors.teal);
      line(g,base[0],base[3],g.colors.teal);
    } else {
      line(g,base[0],base[1],g.colors.warn);
      line(g,base[2],top[2],g.colors.accent);
    }
    return {base,top};
  }

  model("space-box","在长方体上找线、面与空间方向","分别改变长、宽、高，再切换高亮的棱，核对平行、垂直和异面关系。","深度",
    {min:1,max:5,start:3,step:.1},(g,n,style,{width,height})=>{
      const {base,top}=box(g,width,n,height,spaceProjection,style);
      point(g,base[0],"A",g.colors.ink,0,19);
      point(g,base[1],"B",g.colors.ink,8,22);
      if(style===2) {
        point(g,base[2],"C",g.colors.accent,13,13);point(g,top[2],"C'",g.colors.accent,13,2);
        return "橙色底棱 "+math("AB")+" 与对侧紫色竖棱 "+math("CC'")+" 不共面，是异面直线。";
      }
      point(g,top[0],"A'",g.colors.accent,0,-8);
      if(style===1)return "竖棱 "+math("AA'")+" 同时垂直于底面内两条相交的棱，所以与平面垂直。";
      point(g,top[1],"B'",g.colors.accent,-5,-9);
      return "红色顶棱 "+math("A'B'")+" 平行于底面内的 "+math("AB")+"，且没有进入底面。";
    });
  cases("space-box","标记",["平行","垂直","异面"]);
  tune("space-box",[parameter("width","宽度",1,4,3),parameter("height","高度",1,3.2,3)]);

  const xyz=["x","y","z"],planes=[[0,1],[0,2],[1,2]],origin3=[0,0,0];
  const sAdd=(a,b)=>a.map((v,i)=>v+b[i]);
  const sSub=(a,b)=>a.map((v,i)=>v-b[i]);
  const sScale=(a,b)=>a.map(v=>v*b);
  const sDot=(a,b)=>sum(a.map((v,i)=>v*b[i]));
  const sCross=([x,y,z],[p,q,r])=>[y*r-z*q,z*p-x*r,x*q-y*p];
  const triple=(a,b,c)=>sDot(sCross(a,b),c);
  const coord=p=>"("+p.map(unit).join(",")+")";
  const viewRight=[410,117],viewScale=19;
  function separatePointHandles(points,left,right) {
    if(points.length!==2||distance(...points)>=24)return points;
    const center=Math.max(left+13,Math.min(right-13,(points[0][0]+points[1][0])/2));
    return [[center-13,points[0][1]],[center+13,points[1][1]]];
  }
  function spatial(key,title,prompt,objects,construction,extra=[]) {
    const active=objects[1][0];
    const canDragOverview=key==="space-vector";
    const axisKey=(name,i)=>name===active&&i===2?"n":name.toLowerCase()+xyz[i];
    const fieldLabel=(name,i)=>math(xyz[i]+"_{"+name+"}");
    const palette3=["accent","warn","teal","ink"];
    model(key,title,prompt,fieldLabel(active,2),{min:-4,max:4,start:objects[1][1][2],step:.25},
      (g,n,mode,values)=>{
        const data={...values,n};
        const points=Object.fromEntries(objects.map(([name])=>[name,xyz.map((_,i)=>data[axisKey(name,i)])]));
        const tones=Object.fromEntries(objects.map(([name],i)=>[name,g.colors[palette3[i]]]));
        const scene=construction(points,values,tones,g.colors);
        const extent=Math.max(5.2,...Object.values(points).flat().map(Math.abs),...(scene.extraPoints||[]).flat().map(Math.abs));
        const scale=5.2/extent,angle=radians(values.viewAngle),c=Math.cos(angle),s=Math.sin(angle);
        const project=([x,y,z])=>[145+scale*19*(c*x-s*y),117+scale*(9*(s*x+c*y)-16*z)];
        const [u,v]=planes[mode];
        const flat=p=>[viewRight[0]+viewScale*p[u],viewRight[1]-viewScale*p[v]];
        const base=[[-4,-4,0],[4,-4,0],[4,4,0],[-4,4,0]];
        g.path(base.map(project),g.colors.muted,1.1,true,"rgba(38,122,120,.06)");
        for(let i=0;i<3;i++) {
          const end=xyz.map((_,j)=>i===j?4.9:0);
          g.arrow(project(sScale(end,-1)),project(end),g.colors.muted,1.15,6);
          const p=project(end);
          tex(g,p[0]+5,p[1]-7,xyz[i]);
        }
        const bottom=viewRight[1]+4*viewScale,top=viewRight[1]-4*viewScale;
        const west=viewRight[0]-4*viewScale,east=viewRight[0]+4*viewScale;
        g.rect(west,top,east-west,bottom-top,"rgba(255,255,255,.52)");
        for(let k=-4;k<=4;k++) {
          const x=viewRight[0]+k*viewScale,y=viewRight[1]+k*viewScale;
          g.line(x,top,x,bottom,k?g.colors.pale:g.colors.muted);
          g.line(west,y,east,y,k?g.colors.pale:g.colors.muted);
        }
        g.line(300,37,300,202,g.colors.pale);
        tex(g,east+9,viewRight[1]+7,xyz[u]);tex(g,viewRight[0],top-9,xyz[v]);
        function render(projection,overview) {
          const polygon=(verts,tone,fill)=>g.path(verts.map(projection),tone,1.4,true,fill);
          const segment=(a,b,tone,dash)=>line(g,projection(a),projection(b),tone,dash);
          const arrow=(a,b,tone,width=2.4)=>g.arrow(projection(a),projection(b),tone,width);
          scene.draw({polygon,segment,arrow},overview);
        }
        render(project,true);render(flat,false);
        function markObjects(projection,editable,left,right,suffix) {
          const pointsOnScreen=objects.map(([name])=>projection(points[name]));
          const handles=editable?separatePointHandles(pointsOnScreen,left,right):pointsOnScreen;
          objects.forEach(([name],i)=>{
            const p=pointsOnScreen[i],handle=handles[i],tone=tones[name];
            if(!editable||distance(p,handle)>0)g.dot(...p,tone,3.3);
            if(editable) {
              if(distance(p,handle)>0)line(g,p,handle,tone,true);
              g.handle(...handle,tone,name+suffix);
            }
            tex(g,handle[0]+7,Math.max(top+3,handle[1]-8),name,"start");
          });
        }
        markObjects(project,canDragOverview,20,280,"-overview");
        markObjects(flat,true,west,east,"");
        tex(g,410,221,xyz[u]+xyz[v]+"\\text{ 投影}");
        return scene.feedback;
      });
    const fields=objects.flatMap(([name,_initial,group])=>xyz.map((axis,i)=>{
      if(axisKey(name,i)==="n")return null;
      return {...parameter(axisKey(name,i),fieldLabel(name,i),-4,4,_initial[i],.25),group};
    }).filter(Boolean));
    const range=models[key];
    range.primaryGroup=objects[1][2];
    range.actionText=canDragOverview?"左图可沿水平面拖动。右图可以换一个投影，再拖动字母点。":"拖动右图的字母点。切换投影可改另一组坐标。";
    cases(key,"编辑平面",[math("xy"),math("xz"),math("yz")]);
    tune(key,[...fields,...extra,{...parameter("viewAngle","观察方向（度）",-180,180,-30,5),group:"观察"}],
      (x,y,start,{name,choice,initial})=>{
        const from=field=>field==="n"?initial.n:initial.values[field];
        const deltaX=x-start.x,deltaY=y-start.y;
        if(name?.endsWith("-overview")) {
          const id=name.slice(0,-9),angle=radians(initial.values.viewAngle);
          const c=Math.cos(angle),s=Math.sin(angle);
          const u=axisKey(id,0),v=axisKey(id,1);
          const horizontal=deltaX/19,vertical=deltaY/9;
          return {[u]:from(u)+c*horizontal+s*vertical,[v]:from(v)-s*horizontal+c*vertical};
        }
        if(!objects.some(entry=>entry[0]===name))return;
        const [u,v]=planes[choice].map(i=>axisKey(name,i));
        return {[u]:from(u)+deltaX/viewScale,[v]:from(v)-deltaY/viewScale};
      });
  }

  const ends=[["A",[0,0,0],"起点"],["B",[2,2,2],"终点"]];
  spatial("space-vector","抓住起点和终点，拼出空间位移","两幅图上的起点和终点都能拖动。左图显示三段分位移和合成箭头。",ends,({A,B},_values,tones,colors)=>{
    const dx=sSub(B,A),first=[B[0],A[1],A[2]],second=[B[0],B[1],A[2]];
    return {draw({arrow},overview){
      if(overview) {
        arrow(A,first,colors.accent,1.7);
        arrow(first,second,colors.teal,1.7);
        arrow(second,B,colors.warn,1.7);
      }
      arrow(A,B,colors.ink);
    },feedback:"起点 "+math("A="+coord(A))+"，终点 "+math("B="+coord(B))+"。逐坐标相减得到 "
      +math("\\overrightarrow{AB}="+coord(dx))+"，长度约为 "+math(unit(Math.hypot(...dx)))+"。"};
  });

  const directions=[["U",[2,1,1],"紫色向量"],["V",[1,2,2],"橙色向量"]];
  const weights=[
    {...parameter("a","紫向量倍数 "+math("s"),-2,2,1,.25),group:"线性组合"},
    {...parameter("b","橙向量倍数 "+math("t"),-2,2,1,.25),group:"线性组合"}
  ];
  spatial("space-vector-ops","移动两个向量再拼首尾","拖动两个箭头的端点，还可以单独改变两个倍数。",directions,({U,V},{a,b},tones,colors)=>{
    const first=sScale(U,a),second=sScale(V,b),result=sAdd(first,second);
    return {extraPoints:[first,result],draw({arrow},overview){
      arrow(origin3,U,tones.U,1.5);arrow(origin3,V,tones.V,1.5);
      if(overview){arrow(origin3,first,tones.U);arrow(first,result,tones.V);arrow(origin3,result,colors.ink);}
    },feedback:math("s\\mathbf u+t\\mathbf v="+coord(first)+"+"+coord(second)+"="+coord(result))+"。试着让一个倍数为负或把合成箭头变成零。"};
  },weights);

  spatial("space-dot","用两支可转动的箭头比较夹角","拖动两端的字母点，试着让向量平行、垂直或变成零。",directions,({U,V},_values,tones)=>{
    const value=sDot(U,V),length=Math.hypot(...U)*Math.hypot(...V);
    const theta=length?Math.acos(Math.min(1,Math.max(-1,value/length)))*180/Math.PI:0;
    return {draw({arrow}){arrow(origin3,U,tones.U);arrow(origin3,V,tones.V);},
      feedback:math("\\mathbf u="+coord(U)+",\\ \\mathbf v="+coord(V)+",\\ \\mathbf u\\cdot\\mathbf v="+unit(value))+"。"
        +(length?"夹角约为 "+math(unit(theta)+"^\\circ")+"。":"零向量的数量积为零。此时没有可以比较的夹角。")};
  });

  const planeObjects=[["U",[3,0,0],"紫色方向"],["V",[0,2,0],"橙色方向"],["W",[1,2,1],"青色方向"]];
  spatial("space-coplanar","把第三支箭头放到前两支张成的平面上","三个端点都能动。尝试使第三支箭头落进紫橙两支箭头张成的平面。",planeObjects,({U,V,W},_values,tones,colors)=>{
    const cross=sCross(U,V),area=Math.hypot(...cross),D=triple(U,V,W),spanEnd=sAdd(U,V);
    return {extraPoints:[spanEnd],draw({arrow,polygon},overview){
      if(area&&overview)polygon([origin3,U,spanEnd,V],colors.teal,"rgba(38,122,120,.17)");
      arrow(origin3,U,tones.U);arrow(origin3,V,tones.V);arrow(origin3,W,tones.W);
    },feedback:!area?"紫色与橙色的方向线性相关，三向量共面。这两支箭头只张成至多一维的空间。":
      "三向量的混合积为 "+math(unit(D))+"。"+(D===0?"第三支箭头在紫、橙两支箭头张成的平面内。":"第三支箭头离开了紫、橙两支箭头张成的平面。")};
  });

  spatial("space-basis-edit","搭出一组基底，再放入待表示的向量","移动前三支向量。再动黑色目标，比较各分量的系数。",[
    ...planeObjects,["P",[2,1,2],"目标向量"]
  ],({U,V,W,P},_values,tones)=>{
    const D=triple(U,V,W);
    const a=D?triple(P,V,W)/D:0,b=D?triple(U,P,W)/D:0,c=D?triple(U,V,P)/D:0;
    return {draw({arrow}){for(const [name,value] of [["U",U],["V",V],["W",W],["P",P]])arrow(origin3,value,tones[name]);},
      feedback:"三个方向的混合积为 "+math(unit(D))+"。"+(D?
        "它们构成基底，目标向量的三个系数约为 "+math(coord([a,b,c]))+"。":"三个方向共面，无法用它们作空间的一组基底。")};
  });

  spatial("space-line","用两个可移动的点确定直线","拖动任一端点。改变沿直线走的倍数，检查方向向量如何定位新点。",ends,({A,B},{t},_tones,colors)=>{
    const d=sSub(B,A),from=sAdd(A,sScale(d,-1.25)),to=sAdd(A,sScale(d,2.3)),sample=sAdd(A,sScale(d,t));
    return {extraPoints:[from,to,sample],draw({arrow,segment},overview){
      if(overview)segment(from,to,colors.muted,true);
      arrow(A,B,colors.accent);
      if(overview)arrow(A,sample,colors.warn,2);
    },feedback:Math.hypot(...d)?math("\\vec v=B-A="+coord(d)+",\\quad A+t\\vec v="+coord(sample))+"。把它放大或反向，仍给出同一条直线。":
      "两点重合，此时差向量为零。移开任一点即可确定唯一的直线。"};
  },[{...parameter("t","沿直线的倍数 "+math("t"),-2,2,1.5,.25),group:"取点"}]);

  function normalExperiment(key,title,describe) {
    spatial(key,title,"拖动紫色法向量端点和橙色测试点。换一个投影可以修改高度。",
      [["N",[0,0,2],"法向量端点"],["Q",[2,1,3],"测试点"]],({N,Q},_values,tones,colors)=>{
        const norm=Math.hypot(...N);
        if(!norm)return {draw({arrow}){arrow(origin3,Q,tones.Q);},feedback:"法向量为零。请先拖开紫点，为平面指定一个非零方向。"};
        const normal=sScale(N,1/norm),anchor=Math.abs(normal[2])>.8?[1,0,0]:[0,0,1];
        let a=sCross(normal,anchor);a=sScale(a,3/Math.hypot(...a));
        const b=sCross(normal,a),vertices=[sSub(a,b),sAdd(a,b),sSub(b,a),sScale(sAdd(a,b),-1)];
        const directed=sDot(normal,Q),h=sSub(Q,sScale(normal,directed));
        return {extraPoints:[h,...vertices],draw({arrow,polygon,segment},overview){
          if(overview)polygon(vertices,colors.teal,"rgba(38,122,120,.15)");
          arrow(origin3,N,tones.N);arrow(origin3,Q,tones.Q);
          segment(Q,h,colors.warn,true);
        },feedback:describe(N,Q,directed,h)};
      });
  }
  normalExperiment("plane-normal","转动法向量，观察平面随之改变",(N,Q,directed,h)=>
    math("\\mathbf n="+coord(N))+"。虚线落在这个方向上，橙点投影到平面得到 "+math("H="+coord(h))+"。过原点的平面内向量与紫色箭头垂直。");
  normalExperiment("space-plane-angle","改变空间方向与平面的夹角",(N,Q,directed)=>{
    const length=Math.hypot(...Q);
    return length?"线面角的正弦约为 "+math(unit(Math.abs(directed)/length))+"，角度约为 "
      +math(unit(Math.asin(Math.min(1,Math.abs(directed)/length))*180/Math.PI)+"^\\circ")+"。"
      :"橙色方向为零，未确定一条直线。拖动橙点后可以比较夹角。";
  });
  normalExperiment("space-plane-distance","改变点和平面，测量真正的垂距",(N,Q,directed,h)=>
    "垂足 "+math("H="+coord(h))+"。橙色点在所选法向的有向位移约为 "+math(unit(directed))+"，垂直距离约为 "+math(unit(Math.abs(directed)))+"。");

  model("projection","同一几何对象在不同方向的投影","选择正投影的观察方向，或比较固定点光源和竖直平行光。拖动控制立体的高度。","高度",
    {min:1,max:4,start:2,step:.25},(g,n,style)=>{
      if(style===5) {
        const degrees=30*(n-1),theta=radians(degrees),length=145;
        const o=[129,185],p=polar(o,length,theta),h=[p[0],o[1]];
        line(g,[72,185],[454,185],g.colors.muted);
        line(g,o,p,g.colors.accent);line(g,o,h,g.colors.teal);
        if(degrees>0)g.arrow(p,h,g.colors.warn,1.6);
        arc(g,o,33,0,theta,g.colors.accent,1.7);
        point(g,p,"P",g.colors.warn,9,-8);point(g,h,"H",g.colors.teal,5,22);
        tex(g,393,94,"\\theta="+unit(degrees)+"^\\circ");
        tex(g,393,145,n===4?"L\\cos\\theta=0":"L\\cos\\theta\\approx"+unit(4*Math.cos(theta)));
        return "杆的方向逐渐竖直。把两端沿垂直方向投到地面，测得影长 "+math(unit(4*Math.cos(theta)))+
          (n===4?"，投影缩成一点。":"。");
      }
      if(style>=3) {
        const floor=188,x=224,H=34*n,base=[x,floor],pointTop=[x,floor-H];
        g.line(59,floor,472,floor);line(g,base,pointTop,g.colors.accent);
        if(style===3){
          for(const a of [x-40,x,x+40])g.arrow([a,48],[a,floor-4],g.colors.warn,1.6);
          point(g,base,"P",g.colors.teal,0,24);
          return "光线平行且垂直于投影面。竖直杆每一点投到同一个底点，正投影为一个点。";
        }
        const source=[75,30], shadow=[75+(x-75)*158/(158-H),floor];
        const direction=lerp(source,shadow,Math.min(1,386/(shadow[0]-75)));
        g.arrow(source,direction,g.colors.warn,1.9);
        line(g,base,[Math.min(461,shadow[0]),floor],g.colors.teal);
        point(g,source,"S",g.colors.warn,0,-9);
        const length=(shadow[0]-x)/34;
        return "投射线从同一光源出发。杆顶和光源的连线指向影端，影长约为 "+math(unit(length))+
          (shadow[0]>461?"，影端超出图框。":"。");
      }
      const P=(x,y,z)=>[71+34*x+17*y,173-13*y-27*z];
      box(g,4,2,n,P);
      const lengths=[[4,n],[2,n],[4,2]][style],left=298,bottom=175,u=32;
      g.rect(left,bottom-lengths[1]*u,lengths[0]*u,lengths[1]*u,paint.teal);
      tex(g,left+lengths[0]*u/2,203,unit(lengths[0]));
      tex(g,left+lengths[0]*u+20,bottom-lengths[1]*u/2,unit(lengths[1]));
      const name=["主视图","左视图","俯视图"][style];
      return name+"保留 "+math(unit(lengths[0])+"\\times"+unit(lengths[1]))+" 的两维尺寸。改变高度时，观察哪一个方向的投影不变。";
    });
  cases("projection","查看",["主视图","左视图","俯视图","平行光","点光源","线段正投影"]);

  model("solid-volume","比较截面、体积和缩放","调整高度或半径。可比较等底等高的柱锥，或沿锥体取与底平行的截面。","高度或半径档位",
    {min:1,max:5,start:3,step:.25},(g,n,style)=>{
      const baseY=198, topY=198-31*n;
      const oval=(x,y,r,color,fill)=>g.path(span(0,2*Math.PI,62).map(t=>[x+r*Math.cos(t),y+Math.sin(t)*r/4]),color,1.7,true,fill);
      if(style===1) {
        const radius=18*n,o=[172,121];
        circle(g,o,radius,g.colors.accent,g.colors.pale);
        oval(o[0],o[1],radius,g.colors.muted,"none");
        line(g,o,[o[0]+radius,o[1]],g.colors.warn);
        tex(g,366,89,"S=4\\pi r^2");
        tex(g,366,144,"V=\\frac{4\\pi r^3}{3}");
        return "半径为 "+math(unit(n))+" 时，面积为 "+math(unit(4*n*n)+"\\pi")+"，体积约为 "+math(unit(4*n**3/3)+"\\pi")+"。";
      }
      const radius=65;
      if(style===2) {
        const c=175, apex=[c,37],f=n/5;
        const bottom=[c,baseY],cutY=apex[1]+f*(baseY-apex[1]);
        oval(c,baseY,radius,g.colors.accent,g.colors.pale);
        line(g,[c-radius,baseY],apex,g.colors.accent);line(g,apex,[c+radius,baseY],g.colors.accent);
        oval(c,cutY,f*radius,g.colors.teal,paint.teal);
        tex(g,390,92,"r_{\\text{截}}/r_{\\text{底}}="+unit(f));
        tex(g,390,149,"S_{\\text{截}}/S_{\\text{底}}="+unit(f*f));
        return "青色平行截面与底面相似，半径按到锥顶的高度比例缩放，面积按比例的平方缩放。";
      }
      const x=144,w=359;
      oval(x,baseY,radius,g.colors.accent,g.colors.pale);
      g.rect(x-radius,topY,2*radius,baseY-topY,"rgba(93,80,181,.13)");
      line(g,[x-radius,baseY],[x-radius,topY],g.colors.accent);
      line(g,[x+radius,baseY],[x+radius,topY],g.colors.accent);
      oval(x,topY,radius,g.colors.accent,g.colors.pale);
      oval(w,baseY,radius,g.colors.teal,paint.teal);
      g.path([[w-radius,baseY],[w,topY],[w+radius,baseY]],g.colors.teal,2,true,"rgba(38,122,120,.12)");
      tex(g,x,228,"V=Sh");tex(g,w,228,"V=Sh/3");
      return "底面积相同且垂直高度都为 "+math(unit(n))+"。圆柱体积始终是圆锥体积的三倍。";
    });
  cases("solid-volume","立体",["等底等高的柱与锥","球","锥体的平行截面"]);

  model("slope","让方向角和高宽比相互对应","转动过定点的直线。垂直时没有水平增量，斜率没有定义。","倾斜角",
    {min:0,max:175,start:45,step:5},(g,n)=>{
      const p=axes(g,[-5,5],[-4,4],[129,12,389,220]), t=radians(n),center=p.point(0,0);
      lineThrough(g,center,t,102,g.colors.accent);
      arc(g,center,36,0,t,g.colors.warn,2);
      const a=polar(center,82,t),h=[a[0],center[1]];
      line(g,a,h,g.colors.teal,true);line(g,center,h,g.colors.teal,true);
      point(g,a,null,g.colors.warn);
      tex(g,445,83,"\\alpha="+n+"^\\circ");
      tex(g,445,138,n===90?"k\\ \\text{未定义}":"k\\approx"+unit(Math.tan(t)));
      return n===90?"横向增量为零，直线垂直于横轴，斜率不存在。":
        "斜率等于有向纵增量除以有向横增量，也等于 "+math("\\tan\\alpha")+"。";
    });

  model("line-distance","沿法向量计算垂直距离","移动橙点的横坐标。另一模式画过橙点的平行线，使同一个线段表示两线距离。","橙点的横坐标",
    {min:-4,max:5,start:3,step:.25},(g,n,style)=>{
      const p=axes(g,[-6,6],[-5,5],[130,13,382,223]),y=2;
      const a=[n,y],scale=(n+y-1)/2,h=[n-scale,y-scale];
      p.curve(x=>1-x);
      if(style)p.curve(x=>n+y-x,g.colors.teal);
      line(g,p.point(...a),p.point(...h),g.colors.warn,true);
      point(g,p.point(...a),"Q",g.colors.warn,10,-9);point(g,p.point(...h),"H",g.colors.teal,0,21);
      tex(g,436,75,"x+y=1");
      tex(g,436,155,"d\\approx"+unit(Math.abs(n+y-1)/Math.SQRT2));
      return "斜线的法向量是 "+math("(1,1)")+"，从橙点沿此方向到垂足。分子的绝对值为 "+math(unit(Math.abs(n+y-1)))+"，再除以 "+math("\\sqrt2")+"。";
    });
  cases("line-distance","距离",["点到直线","平行线之间"]);

  model("circle-equation","改变圆心，读标准式与距离约束","横向移动圆心。橙点与圆心的距离始终等于半径。","圆心的横坐标",
    {min:-3,max:3,start:1,step:.5},(g,n)=>{
      const p=axes(g,[-6,6],[-5,5],[120,14,360,214]),o=p.point(n,1),r=2;
      circle(g,o,r*20,g.colors.accent,"rgba(93,80,181,.1)");
      const xy=p.point(n+1.2,2.6);
      line(g,o,xy,g.colors.warn);point(g,o,"C",g.colors.ink,0,18);point(g,xy,"P",g.colors.warn,8,-7);
      tex(g,431,75,"C="+pair(n,1));
      tex(g,431,117,"r=2");
      return "圆上点满足 "+math("(x-("+unit(n)+"))^2+(y-1)^2=4")+"。圆心在 "+math(pair(n,1))+"，半径为 "+math(2)+"。";
    });

  model("ellipse","让两段绷紧的线确定椭圆","拖动改变焦点的间距，长半轴固定。换追踪点检查两段线总长。","半焦距",
    {min:0,max:4.75,start:3,step:.25},(g,n,style)=>{
      const a=5,b=Math.sqrt(25-n*n),p=axes(g,[-6,6],[-5.7,5.7],[54,14,282,231]);
      const angle=(style?2.12:.82),x=a*Math.cos(angle),y=b*Math.sin(angle);
      const samples=span(0,2*Math.PI,146).map(t=>[a*Math.cos(t),b*Math.sin(t)]);
      p.paths(samples);line(g,p.point(-n,0),p.point(x,y),g.colors.teal);
      line(g,p.point(n,0),p.point(x,y),g.colors.teal);
      point(g,p.point(-n,0),"F_1",g.colors.ink,-8,20);point(g,p.point(n,0),"F_2",g.colors.ink,9,20);
      point(g,p.point(x,y),"P",g.colors.warn);
      tex(g,395,62,"e="+unit(n/a));
      tex(g,395,104,"b\\approx"+unit(b));
      tex(g,395,159,"PF_1+PF_2=10");
      return "两焦点距中心 "+math(unit(n))+"，点到它们的距离和为 "+math(10)+"。"
        +(n===0?"焦点合并，图形成为圆。":"焦点越分开，短半轴越短。");
    });
  cases("ellipse","追踪的点",["右上方","左上方"]);

  model("hyperbola","读出距离差和渐近误差","移动右支上的点。虚线是渐近线，绿线是点到焦点的线段。","右支点的横坐标",
    {min:2,max:9,start:3,step:.25},(g,n,style)=>{
      const a=2,b=style?1:2,c=Math.hypot(a,b),p=axes(g,[-9.5,9.5],[-9.5,9.5],[75,14,283,222]);
      const fn=x=>(b/a)*Math.sqrt(x*x-a*a),y=fn(n);
      p.curve(x=>b*x/a,g.colors.muted);
      p.curve(x=>-b*x/a,g.colors.muted);
      for(const sign of [-1,1])for(const [lo,hi] of [[-9.5,-a],[a,9.5]])p.curve(x=>sign*fn(x),g.colors.accent,lo,hi);
      for(const focus of [-c,c])line(g,p.point(focus,0),p.point(n,y),g.colors.teal);
      p.dot(-c,0,g.colors.teal);p.dot(c,0,g.colors.teal);p.dot(n,y,g.colors.warn,5);
      tex(g,398,83,"|PF_1-PF_2|=4");
      tex(g,398,142,"y_{\\text{线}}-y_{\\text{点}}\\approx"+unit(b*n/a-y));
      return "距离差的绝对值保持 "+math(4)+"。增大横坐标时，点到渐近线的竖直差缩小。";
    });
  cases("hyperbola","短半轴参数",[math("b=2"),math("b=1")]);

  model("parabola-focus","同时量点到焦点与准线的距离","移动橙点。两条青线段分别指向焦点与准线的垂足。","橙点的纵坐标",
    {min:-5,max:5,start:2,step:.25},(g,n)=>{
      const p=axes(g,[-2,7],[-5.5,5.5],[101,15,272,224]),x=n*n/4;
      p.paths(span(-5.25,5.25,120).map(y=>[y*y/4,y]));
      g.line(p.X(-1),18,p.X(-1),217,g.colors.muted,true);
      line(g,p.point(1,0),p.point(x,n),g.colors.teal);
      line(g,p.point(-1,n),p.point(x,n),g.colors.teal);
      point(g,p.point(1,0),"F",g.colors.ink,2,19);point(g,p.point(x,n),"P",g.colors.warn,9,-8);
      tex(g,388,75,"y^2=4x");
      tex(g,388,130,"d(P,l)=PF="+unit(x+1));
      tex(g,388,182,"l\\colon x=-1");
      return "点 "+math(pair(x,n))+" 到焦点和准线的距离都为 "+math(unit(x+1))+"。用这个等距条件可以反推曲线方程。";
    });

  function choose(n,k) {
    if(k<0||k>n)return 0;
    let result=1;
    for(let i=1;i<=Math.min(k,n-k);i++) result=result*(n-i+1)/i;
    return Math.round(result);
  }
  function cell(g,x,y,w,h,contents,fill) {
    g.rect(x,y,w-2,h-2,fill);
    tex(g,x+(w-2)/2,y+(h-2)/2+5,contents);
  }
  function bars(g, probs, maxY, active, accent=g.colors.accent) {
    const left=65,right=462,bottom=193,top=30;
    const width=(right-left)/probs.length;
    g.line(left-11,bottom,right+11,bottom,g.colors.muted);
    g.line(left-11,bottom,left-11,top,g.colors.muted);
    tex(g,left-12,top-9,"p_k");
    probs.forEach((p,k)=>{
      const x=left+k*width, height=(bottom-top)*p/maxY;
      g.rect(x+width*.12,bottom-height,width*.76,height,k===active?g.colors.warn:accent);
      tex(g,x+width/2,213,String(k));
    });
    tex(g,right+12,213,"k");
  }

  model("sets","在四个区块中核对元素归属","先选一个集合运算，移动游标到另一个元素。只给符合该运算的元素格着色。","检查的元素",
    {min:1,max:8,start:3},(g,n,style)=>{
      const A=new Set([1,2,3,4]),B=new Set([3,4,5,6]);
      const positions=[[150,122],[150,161],[225,122],[225,161],[299,122],[299,161],[375,122],[375,161]];
      const filter=[i=>A.has(i)&&B.has(i),i=>A.has(i)||B.has(i),i=>!A.has(i),i=>A.has(i),i=>false][style];
      g.rect(92,50,328,150,"#f6f3fa");
      circle(g,[184,127],68,g.colors.accent,"rgba(93,80,181,.12)");
      circle(g,[264,127],68,g.colors.teal,"rgba(38,122,120,.14)");
      tex(g,150,83,"A");tex(g,297,83,"B");tex(g,395,83,"U");
      for(let i=1;i<=8;i++){
        const [x,y]=positions[i-1];
        if(filter(i))g.dot(x,y,g.colors.pale,12);
        if(i===n)circle(g,[x,y],12,g.colors.warn);
        tex(g,x,y+5,String(i));
      }
      const setNotation=["A\\cap B","A\\cup B","\\complement_U A","A","\\varnothing"][style];
      const output=Array.from({length:8},(_,i)=>i+1).filter(filter);
      tex(g,255,219,setNotation+"="+(output.length?"\\{"+output.join(",")+"\\}":"\\varnothing"));
      return "所选元素 "+math(n)+" "+(A.has(n)?"属于":"不属于")+"集合 "+math("A")+"，"+(B.has(n)?"属于":"不属于")+"集合 "+math("B")+"。"
        +(style===3?"子集关系取决于被包含集合的每个元素是否也在另一个集合里。":"");
    });
  cases("sets","选出的集合",[math("A\\cap B"),math("A\\cup B"),math("\\complement_U A"),math("A"),math("\\varnothing")]);

  model("implications","用反例检查条件能否推出结论","逐行检查条件和结论的真假。找出条件为真、结论为假的一行，即可否定这个蕴含。","检查的行",
    {min:1,max:5,start:3},(g,n,style)=>{
      const values=[-2,-1,0,1,2],rows=values.map(x=>[x,style===1?x*x===1:x>1,style===1?x===1:x>0]);
      const statement=style===1?["x^2=1","x=1"]:["x>1","x>0"];
      const [p,q]=style===2?statement.slice().reverse():statement;
      tex(g,104,36,"x");tex(g,220,36,p);tex(g,327,36,q);tex(g,433,36,"p\\Rightarrow q");
      rows.forEach(([x,left,right],i)=>{
        const a=style===2?right:left,b=style===2?left:right;
        const y=49+i*34, color=i===n-1?paint.teal:"#f2eef9";
        cell(g,74,y,61,31,String(x),color);
        cell(g,183,y,75,31,a?"1":"0",color);
        cell(g,290,y,75,31,b?"1":"0",color);
        cell(g,396,y,75,31,a&&!b?"0":"1",a&&!b?paint.red:color);
        g.hotspot(74,y,397,31,String(i+1),"检查 x = "+x+" 的一行");
      });
      g.handle(50,64.5+(n-1)*34,g.colors.warn,"row");
      const [x,left,right]=rows[n-1],a=style===2?right:left,b=style===2?left:right;
      return math("x="+x)+" 时条件"+(a?"成立":"不成立")+"、结论"+(b?"成立":"不成立")+"。"
        +(a&&!b?"这一行是所写蕴含的反例。":"检查整条蕴含时，继续寻找有条件成立而结论不成立的例子。");
    });
  cases("implications","比较",[math("x>1\\Rightarrow x>0"),math("x^2=1\\Rightarrow x=1"),math("x>0\\Rightarrow x>1")]);
  models.implications.drag=(_x,y)=>1+(y-64.5)/34;
  models.implications.pick=name=>({n:Number(name)});
  models.implications.actionText="上下拖动左侧的点，或直接点选一行。依次读条件、结论和蕴含的真值。";

  model("quantifiers","在有限论域数出见证和反例","点图里的阈值进行修改。青色格是满足条件的元素，橙色格是反例。","阈值",
    {min:0,max:6,start:3},(g,n,style)=>{
      const values=[1,2,3,4,5],f=x=>style?x>=n:x<n;
      values.forEach((x,i)=>{
        const left=54+85*i;
        cell(g,left,87,69,57,String(x),f(x)?paint.teal:paint.gold);
        tex(g,left+33,169,f(x)?"P(x)":"\\neg P(x)");
      });
      const count=values.filter(f).length;
      tex(g,262,214,"P(x)\\colon x"+(style?"\\ge":"<")+n);
      g.editor(184,189,156,37,"n","修改谓词中的阈值");
      return "满足条件的有 "+math(count)+" 个。全称命题"+(count===values.length?"为真":"为假")+"，存在命题"+(count?"为真":"为假")+
        "。全称命题为假时，任意一个橙格都能作为反例。";
    });
  cases("quantifiers","谓词",[math("x<a"),math("x\\ge a")]);

  model("count-grid","区分任选一类与连续做两步","点上方的两类选项数分别修改，再切换两种计数规则。","第二类选项数",
    {min:1,max:6,start:4},(g,n,style,{first})=>{
      tex(g,157,30,"|A|="+first);g.editor(103,7,108,32,"first","修改第一类选项数");
      tex(g,363,30,"|B|="+n);g.editor(309,7,108,32,"n","修改第二类选项数");
      if(style===0){
        for(let i=1;i<=first;i++)cell(g,65+(i-1)*57,68,50,46,"A_"+i,g.colors.pale);
        for(let i=1;i<=n;i++)cell(g,65+(i-1)*57,140,50,46,"B_"+i,paint.teal);
        return "任选第一类或第二类之一，每个格就是一种完整做法。共有 "+math(first+"+"+n+"="+(first+n))+" 种。";
      }
      for(let a=1;a<=first;a++)for(let b=1;b<=n;b++)
        cell(g,61+(b-1)*62,49+(a-1)*44,59,40,pair(a,b),a%2?g.colors.pale:paint.teal);
      return "每一格记录先选 "+math("A")+" 中一项，再选 "+math("B")+" 中一项。每行有 "+math(n)+" 格，共 "+math(first+"\\cdot"+n+"="+(first*n))+" 格。";
    });
  cases("count-grid","计数规则",["任选一类","各选一种"]);
  tune("count-grid",[parameter("first","第一类选项数",1,4,3,1)]);

  model("permutation-choice","在格子里区分有序和无序取两件","对角线代表同一元素被取了两次。只保留上半边时，每对无序组合只数一次。","不同对象数",
    {min:2,max:7,start:4},(g,n,style)=>{
      for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){
        if(i===j||style&&i>j)continue;
        const text=style?"\\{"+i+","+j+"\\}":pair(i,j);
        cell(g,62+(j-1)*52,22+(i-1)*28,51,27,text,style?paint.teal:g.colors.pale);
      }
      const total=style?choose(n,2):n*(n-1);
      tex(g,462,55,"n="+n);g.editor(420,30,84,36,"n","修改不同对象数");
      tex(g,466,103,style?"C_{"+n+"}^{2}":"A_{"+n+"}^{2}");
      tex(g,466,141,String(total));
      return style?"交换两件的位置不给新结果。上半表中每格是一个组合，共 "+math(total)+" 个。":
        "两个位置的先后顺序有区别。从 "+math(n)+" 个取两个，有 "+math(n+"\\cdot"+(n-1)+"="+total)+" 种排列。";
    });
  cases("permutation-choice","是否区分先后",["有序排列","无序组合"]);

  model("pascal-triangle","从上一行两格生成下一行","增加行数，读出最下面一行，它也是同次二项展开式的系数。","二项式次数",
    {min:1,max:7,start:4},(g,n)=>{
      for(let i=0;i<=n;i++)for(let j=0;j<=i;j++){
        const x=259+(j-i/2)*44,y=13+i*26,highlight=i===n||i===n-1&&(j===0||j===1);
        cell(g,x-19,y,38,24,String(choose(i,j)),highlight?paint.teal:g.colors.pale);
      }
      return "第 "+math(n)+" 次展开的系数是 "+math(Array.from({length:n+1},(_,i)=>choose(n,i)).join(","))+
        "，合计 "+math("2^{"+n+"}="+2**n)+"。内部的一格等于上行相邻两格之和。";
    });

  const diceOutcomes = Array.from({length:36},(_,i)=>[Math.floor(i/6)+1,i%6+1]);
  function diceGrid(g, highlighted) {
    for(const [a,b] of diceOutcomes) {
      cell(g,101+(a-1)*54,22+(b-1)*32,52,30,pair(a,b),highlighted(a,b));
    }
  }
  model("event-space","把等可能结果放在一张格图中","两个坐标代表两枚骰子。改变点数和门槛，数出事件中的有序结果。","点数和的下限",
    {min:2,max:12,start:8},(g,n,style)=>{
      const A=(a,b)=>a+b>=n, B=a=>a%2===0;
      const inEvent=style?(a,b)=>A(a,b)||B(a):A;
      diceGrid(g,(a,b)=>A(a,b)&&B(a)?paint.teal:inEvent(a,b)?g.colors.pale:"#f5f3f8");
      const selected=diceOutcomes.filter(([a,b])=>inEvent(a,b)).length;
      const overlap=diceOutcomes.filter(([a,b])=>A(a,b)&&B(a)).length;
      tex(g,258,225,style?"P(A\\cup B)=\\frac{"+selected+"}{36}":"P(A)=\\frac{"+selected+"}{36}");
      return "样本空间共有 "+math(36)+" 个等可能结果。着色的 "+math(selected)+" 个满足所选事件，"
        +(style?"其中 "+math(overlap)+" 个同时满足两条条件，合并时只计一次。":"每格计算一次。");
    });
  cases("event-space","取结果",["点数和达到门槛","点数和达门槛或第一枚为偶数"]);

  model("conditioning","给定条件后重新数分母","忽略不满足已知条件的灰格。青色同时满足条件和目标，紫色只满足条件。","目标点数和的下限",
    {min:3,max:12,start:8},(g,n,style)=>{
      const given=(a,b)=>style?b>=4:a%2===0;
      const wanted=(a,b)=>a+b>=n;
      diceGrid(g,(a,b)=>given(a,b)?(wanted(a,b)?paint.teal:g.colors.pale):"#f3f1f7");
      const all=diceOutcomes.filter(([a,b])=>given(a,b)).length;
      const keep=diceOutcomes.filter(([a,b])=>given(a,b)&&wanted(a,b)).length;
      tex(g,261,226,"P(B\\mid A)=\\frac{"+keep+"}{"+all+"}");
      return "先用已知条件把分母缩到 "+math(all)+" 格。再从这些格中数出 "+math(keep)+" 个达到门槛的结果。";
    });
  cases("conditioning","已知条件",["第一枚是偶数","第二枚至少为四"]);

  model("independence","用四格频数检验独立性","点选任一格修改其中的结果数，比较交概率和两个边际概率的乘积。","同时发生的结果数",
    {min:0,max:20,start:2},(g,n,_style,{onlyA,onlyB,neither})=>{
      const data=[[n,onlyA],[onlyB,neither]],total=n+onlyA+onlyB+neither;
      const a=n+onlyA,b=n+onlyB;
      const labels=["同时发生","只发生事件 A","只发生事件 B","两者均未发生"];
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){
        const x=160+102*j,y=66+64*i,k=2*i+j;
        cell(g,x,y,100,61,String(data[i][j]),k===0?paint.teal:g.colors.pale);
        g.editor(x+3,y+3,94,55,["n","onlyA","onlyB","neither"][k],"修改"+labels[k]+"的结果数");
      }
      tex(g,208,53,"B");tex(g,310,53,"B^c");
      tex(g,133,101,"A");tex(g,133,165,"A^c");
      if(!total)return "四个格子都为空。增加至少一个结果，才能计算概率。";
      tex(g,260,222,"P(A\\cap B)=\\frac{"+n+"}{"+total+"},\\quad P(A) P(B)=\\frac{"+a+"}{"+total+"}\\cdot\\frac{"+b+"}{"+total+"}");
      return "四格合计 "+math(total)+" 个结果。"+(n*total===a*b?"交概率等于边际概率的乘积，事件相互独立。":"交概率与边际概率的乘积不同，事件不独立。");
    });
  tune("independence",[parameter("onlyA","只发生事件 A 的结果数",0,20,8,1),parameter("onlyB","只发生事件 B 的结果数",0,20,8,1),
    parameter("neither","两者均未发生的结果数",0,20,2,1)]);

  model("probability-tree","沿树枝相乘，按结果合并","点带框的分支概率直接修改。点任一终点，查看该路径上两次选择的概率乘积。","甲线所占百分比",
    {min:0,max:100,start:60,step:1},(g,n,style,{firstRate,secondRate,path})=>{
      const p=n/100,alpha=firstRate/100,beta=secondRate/100;
      const origin=[64,118],a=[222,65],b=[222,170],outs=[[397,35],[397,94],[397,144],[397,203]];
      const stems=[[origin,a,p,0,"n"],[origin,b,1-p,1],
        [a,outs[0],alpha,0,"firstRate"],[a,outs[1],1-alpha,1],[b,outs[2],beta,2,"secondRate"],[b,outs[3],1-beta,3]];
      stems.forEach(([u,v,value,i,key],index)=>{
        const selected=index<2?Math.floor(path/2)===i:path===i;
        g.arrow(u,v,selected?g.colors.teal:g.colors.muted,selected?2.8:1.6);
        const mid=lerp(u,v,.55);
        tex(g,mid[0],mid[1]-9,unit(100*value)+"\\%");
        if(key)g.editor(mid[0]-35,mid[1]-31,70,29,key,["修改甲线产量占比","修改甲线次品率","修改乙线次品率"][index===0?0:index===2?1:2]);
      });
      for(const [node,label] of [[origin,"\\Omega"],[a,"A_1"],[b,"A_2"]])point(g,node,label,g.colors.accent,0,-13);
      outs.forEach((o,i)=>{
        point(g,o,i%2?"B^c":"B",i%2?g.colors.teal:g.colors.warn,25,4);
        g.hotspot(o[0]-10,o[1]-16,62,32,String(i),"查看"+(i<2?"甲线":"乙线")+(i%2?"合格品":"次品")+"路径");
      });
      const first=p*alpha,second=(1-p)*beta,total=first+second;
      const product=path<2?p:1-p,rate=[alpha,1-alpha,beta,1-beta][path];
      return "所选路径概率为 "+math(unit(product)+"\\cdot "+unit(rate)+"\\approx "+decimal(product*rate))+"。甲线次品贡献 "+math(decimal(first))+"，乙线贡献 "+math(decimal(second))+"，合计 "+math(decimal(total))+"。"+
        (total?"只保留次品时，来自甲线的比例约为 "+math(unit(first/total))+"。":"次品事件概率为零，不能以它为条件计算来自哪条线的概率。");
    });
  tune("probability-tree",[parameter("firstRate","甲线次品率（%）",0,100,2,.1),
    parameter("secondRate","乙线次品率（%）",0,100,5,.1),parameter("path","当前路径",0,3,0,1)]);
  models["probability-tree"].pick=key=>({path:Number(key)});

  function outcomeStream(seed) {
    const xs=[];
    let state=seed>>>0;
    for(let i=0;i<630;i++){
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      xs.push(state/4294967296);
    }
    return xs;
  }
  model("frequency-run","看累计频率在参考值附近来回波动","输入试验次数与单次成功率。保持种子不变时，每次只是在同一串随机数里取更长的前缀。","试验次数",
    {min:1,max:630,start:120},(g,count,style,{chance,seed})=>{
      const p=axes(g,[0,630],[0,1]),xs=outcomeStream(seed),probability=chance/100;
      let heads=0;
      const track=xs.slice(0,count).map((u,i)=>[i+1,(heads+=u<probability?1:0)/(i+1)]);
      g.line(p.X(0),p.Y(probability),p.X(630),p.Y(probability),g.colors.teal,true);
      p.paths(track,g.colors.accent,2);
      p.dot(count,heads/count,g.colors.warn,5.5);
      p.tickX(0);p.tickX(300);p.tickX(600);
      tex(g,101,Math.max(14,p.Y(probability)-9),"p="+unit(probability),"start");
      return "累计 "+math(count)+" 次，事件发生 "+math(heads)+" 次，频率为 "+math("\\frac{"+heads+"}{"+count+"}\\approx"+unit(heads/count))+
        "。参考概率为 "+math(probability)+"。";
    });
  cases("frequency-run","模拟路径",["第一条","第二条","第三条"]);
  tune("frequency-run",[parameter("chance","参考概率（%）",0,100,50,.1),
    parameter("seed","随机种子",0,4294967295,mode=>[24,321,11755][mode],1)]);
  models["frequency-run"].casePresets=true;

  const sampleBase=[1.2,4.6,3.3,5.1,6.7,2.2,7.1,5.4,8.3,3.8,5.7,6.5,2.8,5.2,4.9,9.1,5.5,6.2,4.2,7.3];
  model("sample-histogram","从一批观测到直方图面积","增加纳入的样本。切换组距和纵轴口径，观察柱高与每组占比的关系。","纳入的观测数量",
    {min:5,max:20,start:12},(g,n,style)=>{
      const edges=style===2?[0,4,6,8,10]:[0,2,4,6,8,10];
      const counts=edges.slice(1).map((b,i)=>sampleBase.slice(0,n).filter(x=>x>=edges[i]&&x<b).length);
      const p=axes(g,[0,10],style?[0,.36]:[0,10],[64,25,463,192]);
      counts.forEach((count,i)=>{
        const a=edges[i],b=edges[i+1],height=style?count/n/(b-a):count;
        const top=p.Y(height);
        g.rect(p.X(a)+1,top,p.X(b)-p.X(a)-2,192-top,i%2?paint.teal:g.colors.pale);
        if(count>0)tex(g,(p.X(a)+p.X(b))/2,top-8,String(count));
      });
      edges.forEach(edge=>p.tickX(edge));
      return "每柱上方的数是频数，依次为 "+math(counts.join(","))+"。"
        +(style?"纵轴是频率除以组距，面积之和为 "+math(1)+"。":"此图各组宽度相同，可以直接用频数作柱高。");
    });
  cases("sample-histogram","纵轴与组距",["频数、等组距","频率密度、等组距","频率密度、不等组距"]);

  const median = values => (values[Math.floor((values.length-1)/2)]+values[Math.floor(values.length/2)])/2;
  model("data-center","移动极端值，并排比较多个统计量","改变一项观测。参考线给出平均数和中位数，也可以显示方差或四分位数。","可变的观测值",
    {min:5,max:30,start:12},(g,n,style)=>{
      const values=[1,2,3,3,4,5,6,n].sort((a,b)=>a-b);
      const mean=sum(values)/values.length, m=median(values);
      const variance=sum(values.map(x=>(x-mean)**2))/values.length;
      const q1=median(values.slice(0,4)),q3=median(values.slice(4));
      const x=a=>62+416*a/31;
      g.line(x(0),158,x(31),158,g.colors.muted);
      for(const tick of [0,5,10,15,20,25,30])tex(g,x(tick),182,String(tick));
      const stacks=new Map();
      values.forEach(v=>{
        const h=stacks.get(v)||0;
        g.dot(x(v),147-12*h,v===n?g.colors.warn:g.colors.accent,4.7);
        stacks.set(v,h+1);
      });
      if(style===1) {
        g.rect(x(q1),100,x(q3)-x(q1),22,paint.teal);
        line(g,[x(q1),111],[x(values[0]),111],g.colors.teal);
        line(g,[x(q3),111],[x(values.at(-1)),111],g.colors.teal);
        g.line(x(m),100,x(m),122,g.colors.accent);
        tex(g,381,70,"Q_1="+unit(q1)+",\\ Q_3="+unit(q3));
        return "四分位数依据排序位置计算。将高端值继续增大时，中间一半数据的边界 "+math(pair(q1,q3))+" 保持不变。";
      }
      g.line(x(mean),92,x(mean),156,g.colors.teal,true);
      g.line(x(m),92,x(m),156,g.colors.accent,true);
      tex(g,144,77,"\\bar x="+unit(mean));
      tex(g,292,77,"M="+unit(m));
      if(style===2) {
        for(const v of values)line(g,[x(mean),206],[x(v),206],g.colors.warn,true);
        tex(g,386,230,"s^2\\approx"+unit(variance));
        return "离差平方和为 "+math(unit(variance*values.length))+"，除以观测个数得到方差 "+
          math(unit(variance))+"。极差为 "+math(n-1)+"。";
      }
      return "均值为 "+math(unit(mean))+"，中位数为 "+math(unit(m))+"，众数需按堆叠点数判断。移动高端值，比较均值和中位数的变化。";
    });
  cases("data-center","统计量",["平均数与中位数","四分位数","方差与极差"]);

  function binomial(n,p) {
    return Array.from({length:n+1},(_,k)=>choose(n,k)*p**k*(1-p)**(n-k));
  }
  model("discrete-distribution","将随机变量的取值和概率画为柱","两次独立试验中，每次成功机会相同。调整概率，观察各次数的分布和均值。","每次成功的百分比",
    {min:10,max:90,start:50,step:5},(g,n)=>{
      const p=n/100, probs=binomial(2,p);
      bars(g,probs,1,1);
      tex(g,257,30,"E(X)="+unit(2*p)+"\\quad D(X)="+unit(2*p*(1-p)));
      return "取值 "+math("0,1,2")+" 的概率依次为 "+math(probs.map(decimal).join(","))+"。这些概率相加为 "+math(1)+"。";
    });

  model("binomial-distribution","让固定成功率决定次数分布","自由搭配试验次数和单次成功率，对照均值、方差和最高的柱。","每次成功的百分比",
    {min:0,max:100,start:50,step:1},(g,n,style,{count:m})=>{
      const p=n/100,probs=binomial(m,p);
      const mode=probs.indexOf(Math.max(...probs));
      bars(g,probs,1,mode);
      tex(g,265,31,"E(X)="+unit(m*p)+"\\quad D(X)="+unit(m*p*(1-p)));
      return "共 "+math(m)+" 次独立试验。橙柱标记一个最可能的成功次数 "+math(mode)+"，其概率约为 "+math(decimal(probs[mode]))+"。";
    });
  cases("binomial-distribution","试验次数预设",[math("10"),math("3"),math("1")]);
  tune("binomial-distribution",[parameter("count","试验次数",1,24,mode=>[10,3,1][mode],1)]);
  models["binomial-distribution"].casePresets=true;

  model("hypergeometric-school","比较不放回抽样下的命中数","固定总体中有四件目标品、六件普通品。调整抽取数量，观察可取的命中数和概率。","抽取件数",
    {min:1,max:9,start:3},(g,n)=>{
      const probs=Array.from({length:5},(_,k)=>choose(4,k)*choose(6,n-k)/choose(10,n));
      const mode=probs.indexOf(Math.max(...probs));
      bars(g,probs,1,mode);
      tex(g,261,30,"N=10,\\ M=4,\\ n="+n);
      const min=Math.max(0,n-6),max=Math.min(n,4);
      return "命中数只能在 "+math(min)+" 和 "+math(max)+" 之间（含两端），以组合数计算。一个最可能的结果是 "+math(mode)+" 件。";
    });

  function normalCentral(k) {
    const parts=128,h=k/parts;
    let weighted=1+Math.exp(-k*k/2);
    for(let i=1;i<parts;i++)weighted+=(i%2?4:2)*Math.exp(-((i*h)**2)/2);
    return 2*h*weighted/(3*Math.sqrt(2*Math.PI));
  }
  model("normal-school","把概率读成钟形曲线下的面积","选择改变标准差或扩大中心区间。图中阴影始终表示指定范围内的概率。","区间或尺度档位",
    {min:1,max:6,start:2},(g,n,style)=>{
      const sigma=style?.55+n*.23:1,k=style?1:n/2;
      const p=axes(g,[-6,6],[0,.55]);
      const pdf=x=>Math.exp(-((x/sigma)**2)/2)/(sigma*Math.sqrt(2*Math.PI));
      const a=-k*sigma,b=k*sigma;
      const points=span(a,b,83).map(x=>p.point(x,pdf(x)));
      g.path([p.point(a,0),...points,p.point(b,0)],g.colors.teal,1.5,true,paint.teal);
      p.curve(pdf);
      p.tickX(a,"-"+unit(k)+"\\sigma");p.tickX(b,unit(k)+"\\sigma");
      const pct=100*normalCentral(k);
      tex(g,383,53,"\\sigma="+unit(sigma));
      return "暗青色边界内的概率约为 "+math(unit(pct)+"\\%")+"。"+
        (style?"宽度随标准差变化，但同样数量的标准差仍覆盖相同概率。":"扩大区间后，更多密度面积被计入。");
    });
  cases("normal-school","调整",["中心区间边界","标准差"]);

  const xyBase=[[1,2],[2,4],[3,3.5],[4,6],[5,6.5],[6,8]];
  function regression(data) {
    const mx=sum(data.map(([x])=>x))/data.length,my=sum(data.map(([,y])=>y))/data.length;
    const xx=sum(data.map(([x])=>(x-mx)**2)),yy=sum(data.map(([,y])=>(y-my)**2));
    const xy=sum(data.map(([x,y])=>(x-mx)*(y-my)));
    const beta=xy/xx;
    return {mx,my,alpha:my-beta*mx,beta,r:xy/Math.sqrt(xx*yy)};
  }
  model("scatter-school","看同一组横坐标下的点云形状","调整最后一个观测。可切换为下降直线或曲线型点云，比较相关系数。","可变观测档位",
    {min:1,max:10,start:8,step:.5},(g,n,style)=>{
      const data=xyBase.map(([x,y],i)=>[x,style===2?(x-3.5)**2*(.6+.07*n)+1:style===1?10-.8*x+(i===5?(n-5)*.35:0):i===5?n:y]);
      const {r,alpha,beta}=regression(data);
      const p=axes(g,[0,7],[0,11]);
      p.curve(x=>alpha+beta*x,g.colors.teal);
      data.forEach(([x,y],i)=>p.dot(x,y,i===5&&style!==2?g.colors.warn:g.colors.accent,5));
      tex(g,394,218,"r\\approx"+unit(r));
      return "当前线性相关系数约为 "+math(unit(r))+"。"
        +(style===2?"散点呈明显的曲线关系，线性相关系数却接近零。":"靠近非水平直线时，相关系数的绝对值会变大。");
    });
  cases("scatter-school","点云模式",["上升趋势","下降趋势","对称曲线"]);

  model("regression-school","比较候选斜率的残差平方和","青线是最佳拟合，紫线经过样本中心。调整紫线斜率，观察每点到线的竖直残差。","相对最佳斜率的改变量",
    {min:-1,max:1,start:.5,step:.05},(g,n)=>{
      const {mx,my,alpha,beta}=regression(xyBase),p=axes(g,[0,7],[0,11]);
      const f=x=>my+(beta+n)*(x-mx);
      p.curve(x=>alpha+beta*x,g.colors.teal);
      p.curve(f,g.colors.accent);
      let loss=0;
      for(const [x,y] of xyBase){
        p.dot(x,y,g.colors.ink,4.2);
        g.line(p.X(x),p.Y(y),p.X(x),p.Y(f(x)),g.colors.warn,true);
        loss+=(y-f(x))**2;
      }
      p.dot(mx,my,g.colors.teal,4.7);
      tex(g,263,222,"\\sum e_i^2\\approx"+unit(loss));
      return "竖直橙色线是残差。当前斜率约为 "+math(unit(beta+n))+"，残差平方和约为 "+math(unit(loss))+"。"
        +(n===0?"两线重合，达到最小值。":"把改变量调到零，即可比较最小残差平方和。");
    });

  model("contingency-school","让边际总数固定，只调整内部计数","点任一观察频数修改，其他格随之调整。切换期望频数可比较独立假设下的计数。","左上格的计数",
    {min:5,max:35,start:25},(g,n,style)=>{
      const current=[[n,50-n],[40-n,10+n]],expected=[20,30];
      let statistic=0;
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){
        const count=current[i][j], e=expected[j];
        statistic+=(count-e)**2/e;
        const x=140+104*j,y=59+59*i;
        cell(g,x,y,102,57,String(style?e:count),count===e?paint.teal:Math.abs(count-e)>=9?paint.gold:g.colors.pale);
        if(!style)g.editor(x+3,y+3,96,51,["n","topRight","bottomLeft","bottomRight"][2*i+j],"修改第 "+(i+1)+" 行第 "+(j+1)+" 列的观测频数");
      }
      if(style) {
        tex(g,84,35,"\\text{左上实测}="+n);g.editor(15,12,136,34,"n","修改左上观测频数");
      }
      tex(g,190,49,"B=1");tex(g,294,49,"B=0");
      tex(g,104,91,"A=1");tex(g,104,150,"A=0");
      tex(g,376,91,"50");tex(g,376,150,"50");
      tex(g,190,195,"40");tex(g,294,195,"60");
      tex(g,379,195,"100");
      tex(g,263,225,"\\chi^2\\approx"+unit(statistic));
      return "独立假设下，左上角的期望频数为 "+math("50\\cdot40/100=20")+"。实际值越偏离期望，统计量越大。当前值约为 "+math(unit(statistic))+"。";
    });
  cases("contingency-school","表中读数",["观测频数","独立时的期望频数"]);
  models["contingency-school"].editors=[
    {key:"topRight",label:"右上观测频数",min:15,max:45,step:1,read:({n})=>50-n,patch:value=>({n:50-value})},
    {key:"bottomLeft",label:"左下观测频数",min:5,max:35,step:1,read:({n})=>40-n,patch:value=>({n:40-value})},
    {key:"bottomRight",label:"右下观测频数",min:15,max:45,step:1,read:({n})=>10+n,patch:value=>({n:value-10})}
  ];

  model("half-turn","用中点核对旋转半周后的对应点","绕固定中心转半周。移动原来的点，检查原点与对应点的连线都被中心平分。","原图沿中心移动的幅度",
    {min:0,max:6,start:3},(g,n)=>{
      const o=[260,124],triangle=[[281+18*n,64],[332+18*n,93],[281+18*n,112]];
      const reflected=triangle.map(([x,y])=>[2*o[0]-x,2*o[1]-y]);
      g.path(triangle,g.colors.accent,2.4,true,g.colors.pale);
      g.path(reflected,g.colors.teal,2.4,true,paint.teal);
      triangle.forEach((p,i)=>line(g,p,reflected[i],g.colors.warn,true));
      point(g,triangle[0],"P",g.colors.accent);point(g,reflected[0],"P'",g.colors.teal,0,21);
      point(g,o,"O",g.colors.warn,0,24);
      return "从 "+math("P")+" 到 "+math("P'")+" 的连线经过 "+math("O")+"，而且 "+math("OP=OP'")+"。每一对对应点都满足同样的中点关系。";
    });

  model("cyclic-quad","比较圆内接四边形的一对对角","沿圆移动顶点。两个着色的角所对弧加起来绕圆一周。","顶点的圆周位置",
    {min:65,max:165,start:110,step:5},(g,n)=>{
      const o=[176,117],r=91;
      const vertices=[12,n,193,290].map(a=>polar(o,r,radians(a)));
      circle(g,o,r);
      g.path(vertices,g.colors.accent,2.4,true,g.colors.pale);
      const [A,B,C,D]=vertices;
      const angle=(V,U,W)=>{
        const a=[U[0]-V[0],U[1]-V[1]],b=[W[0]-V[0],W[1]-V[1]];
        return Math.acos((a[0]*b[0]+a[1]*b[1])/(Math.hypot(...a)*Math.hypot(...b)))*180/Math.PI;
      };
      vertices.forEach((p,i)=>point(g,p,"ABCD"[i],i%2?g.colors.ink:g.colors.warn,0, i===3?18:-9));
      tex(g,394,73,"\\angle A="+unit(angle(A,B,D))+"^\\circ");
      tex(g,394,125,"\\angle C="+unit(angle(C,B,D))+"^\\circ");
      tex(g,394,172,"\\angle A+\\angle C=180^\\circ");
      return "两角对着同样两个端点 "+math("B,D")+" 之间的不同圆弧。两段弧合成整周，所以两角互补。";
    });

  model("nth-root-family","让方幂曲线决定实根个数","调节水平线的高度。换用奇次或偶次幂，检查交点数是否不同。","幂的目标值",
    {min:-12,max:16,start:4},(g,n,style)=>{
      const degree=[2,3,4][style],p=axes(g,[-4.3,4.3],[-13,17]);
      p.curve(x=>x**degree);
      g.line(p.X(-4.3),p.Y(n),p.X(4.3),p.Y(n),g.colors.teal);
      const root=Math.sign(n)*Math.abs(n)**(1/degree);
      const even=degree%2===0;
      if(!even||n>=0)p.dot(root,n,g.colors.warn,5);
      if(even&&n>0)p.dot(-root,n,g.colors.warn,5);
      const count=even?n>0?2:n===0?1:0:1;
      tex(g,168,223,"y=x^{"+degree+"}");
      tex(g,386,223,"y="+n);
      return "横线与方幂曲线有 "+math(count)+" 个交点，按交点横坐标读取实方根。"
        +(even&&n>0?"写根式 "+math("\\sqrt["+degree+"]{"+n+"}")+" 时选择其中的正根。":"");
    });
  cases("nth-root-family","方幂次数",["2","3","4"].map(math));

  model("dihedral","垂直截交棱后测量二面角","拖动打开一页。左图是折页的直观图，右图是在垂直于公共棱的平面内观察。","折页张开的度数",
    {min:20,max:175,start:75,step:5},(g,n)=>{
      const P=(x,y,z)=>[56+61*x+28*y,172-14*y-34*z];
      const a=P(0,0,0),b=P(3,0,0),c=Math.cos(radians(n))*1.7,s=Math.sin(radians(n))*1.7;
      g.path([a,b,P(3,1.7,0),P(0,1.7,0)],g.colors.teal,1.5,true,paint.teal);
      g.path([a,b,P(3,c,s),P(0,c,s)],g.colors.accent,1.7,true,"rgba(93,80,181,.21)");
      const mid=P(1.5,0,0);
      line(g,mid,P(1.5,1.7,0),g.colors.teal);
      line(g,mid,P(1.5,c,s),g.colors.accent);
      line(g,a,b,g.colors.ink);
      const o=[412,156],theta=radians(n);
      g.arrow(o,polar(o,74,0),g.colors.teal,2.3);
      g.arrow(o,polar(o,74,theta),g.colors.accent,2.3);
      arc(g,o,28,0,theta,g.colors.warn);
      tex(g,414,202,n+"^\\circ");
      return "在同一垂直于棱的截面里，青、紫射线分别落在两个半平面上。两线夹角 "+math(n+"^\\circ")+" 是二面角的平面角。";
    });

  model("stat-charts","为不同问题选择统计图","拖动第一组的数量。切换后比较组间数量、各部分所占比例，或带日期的变化。","第一项观测量",
    {min:2,max:12,start:5},(g,n,style)=>{
      const counts=[n,7,4],labels=["A","B","C"],colors=[g.colors.accent,g.colors.teal,g.colors.warn];
      if(style===1) {
        const total=sum(counts),o=[178,121],radius=86;
        let start=0;
        counts.forEach((count,i)=>{
          const end=start+count*2*Math.PI/total;
          g.path([o,...span(start,end,30).map(t=>polar(o,radius,t))],colors[i],1.8,true,[g.colors.pale,paint.teal,paint.gold][i]);
          tex(g,372,65+i*50,labels[i]+"\\colon "+count+"/"+total);
          start=end;
        });
        return "第一部分占比 "+math("\\frac{"+n+"}{"+total+"}")+"，圆心角约为 "+math(unit(360*n/total)+"^\\circ")+"。三个扇形合起来表示整体。";
      }
      const p=plot(g,[0,4],[0,13],[66,21,465,196]);
      if(style===2) {
        const data=[[1,n],[2,7],[3,4],[4,10]];
        p.paths(data,g.colors.accent,2.5);
        data.forEach(([x,y])=>{p.dot(x,y,g.colors.teal,4.8);p.tickX(x);});
        return "折线按日期连接每天的观测。移动第一天的数值，观察最初一段的变化方向。";
      }
      counts.forEach((count,i)=>{
        const x=i+1,left=p.X(x-.27),top=p.Y(count);
        g.rect(left,top,p.X(x+.27)-left,196-top,colors[i]);
        tex(g,p.X(x),top-8,String(count));p.tickX(x,labels[i]);
      });
      return "柱高表示各类别的数量。直接比较柱高，就能读出哪一类更常出现。";
    });
  cases("stat-charts","图表",["条形图","扇形图","折线图"]);

  model("weighted-data","改变权重，让平均值向一端移动","两项分数固定。用橙点表示总评，调整右侧分数的权重。","右侧分数所占百分比",
    {min:0,max:100,start:70,step:5},(g,n)=>{
      const x=v=>80+360*(v-55)/45,y=146,mean=60*(1-n/100)+95*n/100;
      g.line(x(55),y,x(100),y);
      g.line(x(60),y,x(95),y,g.colors.teal);
      point(g,[x(60),y],"60",g.colors.teal,0,23);
      point(g,[x(95),y],"95",g.colors.teal,0,23);
      g.arrow([x(mean),84],[x(mean),y-6],g.colors.warn,2.7);
      g.dot(x(mean),y,g.colors.warn,5);
      tex(g,x(mean),69,"\\bar x="+unit(mean));
      tex(g,260,222,"\\frac{"+(100-n)+"\\cdot60+"+n+"\\cdot95}{100}");
      return "右侧分数权重为 "+math(n+"\\%")+"。权重越大，加权平均数越接近右侧分数。";
    });
  window.AtlasTextbookModels = {...window.AtlasTextbookModels, ...models};
})();

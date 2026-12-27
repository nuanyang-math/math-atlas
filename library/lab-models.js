(() => {
  "use strict";

  const M=AtlasLabMath;
  const tex=String.raw;
  const m=value=>"\\("+value+"\\)";
  const exact=value=>M.tex(M.parse(value));
  const pair=([x,y])=>tex`\left(${exact(x)},${exact(y)}\right)`;
  const item=(key,label,min,max,step,start,group)=>({key,label,min,max,step,start,group});
  const cases=pairs=>pairs.map(([value,label])=>({value,label}));
  const left=48,right=474;

  function fractionExtent(a,{b,c,d}) {
    return Math.max(2,Math.ceil(a/b),Math.ceil(c/d));
  }
  const fraction={
    title:"在同一条数轴上分单位一", caseLabel:"分法",
    cases:cases([["equal","平均分"],["unequal","不平均分"]]),
    parameter:"上条取几份",min:0,max:24,start:1,primaryGroup:"上条纸带",
    parameters:[item("b","上条每单位的份数",1,12,1,2,"上条纸带"),
      item("c","下条取几份",0,24,1,2,"下条纸带"),item("d","下条每单位的份数",1,12,1,4,"下条纸带")],
    actionText:"拖动纸带端点来取份数。点图中的「再平分」同时改变总份数和取出的份数。",
    drag(x,y,start,{name,initial}) {
      if(initial.choice==="unequal")return null;
      const {b,d}=initial.values,units=(x-left)*fractionExtent(initial.n,initial.values)/(right-left);
      return name==="bottom"?{c:units*d}:{n:units*b};
    },
    pick(name,{n,values:{b,c,d}}) {
      if(name==="top-split"&&b<=6&&n<=12)return {n:2*n,b:2*b};
      if(name==="bottom-split"&&d<=6&&c<=12)return {c:2*c,d:2*d};
      return null;
    },
    draw(g,a,choice,{b,c,d}) {
      const {accent,ink,muted,teal,pale}=g.colors;
      if(choice==="unequal") {
        const x=n=>left+(right-left)*n/8;
        for(const [y,cuts,label] of [[38,[0,2,4,6,8],"四等份"],[116,[0,1,2,5,8],"大小不等的四份"]]) {
          g.text(left,y-11,label,"start");
          for(let i=0;i<4;i++)g.rect(x(cuts[i]),y,x(cuts[i+1])-x(cuts[i])-1,30,i<2?accent:pale);
          g.line(left,y+31,right,y+31,ink);
        }
        for(const n of [0,2,4,8])g.text(x(n),194,m(M.tex(M.q(BigInt(n),8n))));
        return "上条涂了四等份中的两份，长度为 "+m(tex`\tfrac12`)+"。下条也涂两块，长度只有 "+m(tex`\tfrac14`)+"。";
      }
      const span=fractionExtent(a,{b,c,d});
      const x=v=>left+(right-left)*v/span;
      for(const [y,num,den,key] of [[58,a,b,"top"],[132,c,d,"bottom"]]) {
        const color=key==="top"?accent:ink;
        g.rect(left,y,right-left,25,pale);
        g.rect(left,y,x(num/den)-left,25,color)?.setAttribute("opacity",".72");
        for(let i=0;i<=span*den;i++)g.line(x(i/den),y,x(i/den),y+25,i%den===0?ink:teal);
        g.text(left,y-12,m(tex`\frac{${num}}{${den}}`),"start",color);
        if(den<=6&&num<=12) {
          g.text(right-5,y-12,"再平分","end",color);
          g.hotspot(right-79,y-37,84,33,key+"-split",key==="top"?"将上条每份再平分":"将下条每份再平分");
        }
        g.handle(x(num/den),y+14,color,key);
      }
      g.arrow([left,192],[right+12,192],ink);
      for(let i=0;i<=span;i++)if(i%Math.ceil(span/8)===0||i===span) {
        g.line(x(i),187,x(i),197,muted);g.text(x(i),218,m(i));
      }
      const sign=a*d-c*b;
      return "同一单位下，"+m(tex`\frac{${a}}{${b}}${sign===0?"=":sign>0?">":"<"}\frac{${c}}{${d}}`)+
        "。把每条纸带都划为 "+m(b*d)+" 等份，分别涂 "+m(a*d)+" 份和 "+m(c*b)+" 份。";
    }
  };

  function rightTransform(a,height,offset) {
    const points=[[0,0],[a,0],[offset,height]];
    const vertices=points.flatMap((point,i)=>outsideSquare(point,points[(i+1)%3]));
    const xs=vertices.map(v=>v[0]),ys=vertices.map(v=>v[1]);
    const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    const unit=Math.min(400/(x1-x0),184/(y1-y0));
    return {unit,x:260-unit*(x0+x1)/2,y:120+unit*(y0+y1)/2,width:unit*(x1-x0)};
  }
  function outsideSquare(from,to) {
    const [x,y]=from,[u,v]=to;
    return [from,to,[u+v-y,v-u+x],[x+v-y,y-u+x]];
  }
  function rearrange(g,a,b,separate) {
    const {ink,accent,pale}=g.colors,S=a+b,s=180/S;
    const map=([x,y])=>[164+s*x,210-s*y];
    const fill=(points,color,alpha=1)=>{
      g.path(points.map(map),ink,1.4,true,color)?.setAttribute("fill-opacity",alpha);
    };
    const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
    fill(rect(0,0,S,S),pale);
    let triangles=[];
    if(separate) {
      for(const [x,y,w,h] of [[0,a,a,b],[a,0,b,a]]) {
        const [p,q,r,t]=rect(x,y,w,h);
        triangles.push([p,q,t],[q,r,t]);
      }
      for(const [x,y,e,letter] of [[0,0,a,"a"],[a,a,b,"b"]]) {
        fill(rect(x,y,e,e),accent,.16);
        if(e*s>33)g.text(...map([x+e/2,y+e/2]),m(letter+"^2"));
      }
    } else {
      let triangle=[[0,0],[a,0],[0,b]];
      for(let i=0;i<4;i++) {
        triangles.push(triangle);triangle=triangle.map(([x,y])=>[S-y,x]);
      }
      g.text(...map([S/2,S/2]),m("c^2"));
    }
    for(const triangle of triangles)fill(triangle,accent,.43);
    g.text(254,19,m(tex`a+b=${exact(S)}`));
    g.text(410,112,m(tex`a=${exact(a)}`));g.text(410,141,m(tex`b=${exact(b)}`));
    return separate?"同一外框中移开四个全等直角三角形，留下两块正方形。":"同一外框中移开四个全等直角三角形，留下一个正方形。对照两种拼法以比较剩余面积。";
  }
  const pythagoras={
    title:"三边正方形与面积拼图",caseLabel:"约束与拼法",
    compactFrame({n,choice,values,viewport}) {
      if (choice==="one"||choice==="two") return [110,0,360,240];
      const {width}=rightTransform(n,values.height,choice==="free"?values.offset:0);
      const w=Math.max(260,Math.ceil(width)+44);
      return [260-w/2,0,w,viewport[3]];
    },
    cases:cases([["right","保持直角"],["free","解除直角"],["one","拼图 · 一个余方"],["two","拼图 · 两个余方"]]),
    parameter:"底边长度",min:1,max:6,step:.25,start:4,primaryGroup:"三角形坐标",
    parameters:[item("height","顶点高度",1,6,.25,3,"三角形坐标"),
      item("offset","解除约束后的横向偏移",-3,3,.25,1,"三角形坐标")],
    actionText:"拖动底边右端和顶点。解除直角后，顶点可左右移动。拼图使用同样长度的两条直角边。",
    drag(x,y,start,{name,initial}) {
      if(!["right","free"].includes(initial.choice))return null;
      const {height,offset}=initial.values;
      const p=rightTransform(initial.n,height,initial.choice==="free"?offset:0);
      return name==="base"?{n:(x-p.x)/p.unit}:{height:(p.y-y)/p.unit,
        ...(initial.choice==="free"?{offset:(x-p.x)/p.unit}:{})};
    },
    draw(g,a,choice,{height,offset}) {
      if(choice==="one"||choice==="two")return rearrange(g,a,height,choice==="two");
      const x=choice==="free"?offset:0,y=height;
      const {accent,ink,muted,pale}=g.colors;
      const frame=rightTransform(a,y,x),map=([x,y])=>[frame.x+frame.unit*x,frame.y-frame.unit*y];
      const points=[[0,0],[a,0],[x,y]],names=["a","c","b"],area=[a*a,(a-x)**2+y*y,x*x+y*y];
      for(let i=0;i<3;i++) {
        const square=outsideSquare(points[i],points[(i+1)%3]);
        const path=g.path(square.map(map),i===1?accent:muted,1.8,true,i===1?accent:pale);
        if(i===1)path?.setAttribute("fill-opacity",".19");
        const center=[0,1].map(axis=>square.reduce((sum,p)=>sum+p[axis],0)/4);
        g.text(...map(center),m(tex`${names[i]}^2=${exact(area[i])}`));
      }
      g.path(points.map(map),ink,2.5,true,pale);
      if(x===0)g.path([[0,.45],[.45,.45],[.45,0]].map(map),ink,1.2);
      g.handle(...map(points[1]),ink,"base");g.handle(...map(points[2]),accent,"tip");
      return m(tex`a^2+b^2-c^2=2ax=${exact(2*a*x)}`)+"。"+
        (x===0?"原点两边互相垂直，面积差为零。":x>0?"原点夹角为锐角，两邻边方形面积之和大于对边方形面积。":"原点夹角为钝角，两邻边方形面积之和小于对边方形面积。");
    }
  };

  const derivative={
    title:"沿曲线移动割线的两个端点",caseLabel:"函数",
    cases:cases([["square",m("f(x)=x^2")],["absolute",m("f(x)=|x|")]]),
    parameter:"基点 "+m("a"),min:-2,max:2,step:.125,start:0,primaryGroup:"曲线上两点",
    parameters:[item("h","有向间隔 "+m("h"),-2,2,.125,1.25,"曲线上两点")],
    actionText:"拖动起点与动点，可以从正方向或负方向逼近。两点重合时，差商没有值。",
    drag(x,y,start,{name,initial}) {
      const value=(x-260)/52;
      return name==="base"?{n:value,h:initial.n+initial.values.h-Math.min(2,Math.max(-2,Math.round(value*8)/8))}:{h:value-initial.n};
    },
    draw(g,a,choice,{h}) {
      const {accent,ink,muted,pale}=g.colors;
      const absolute=choice==="absolute",f=absolute?Math.abs:x=>x*x;
      const p=(x,y)=>[260+52*x,194-9*y];
      const b=a+h,y=f(a),z=f(b),dy=z-y;
      const slope=h?dy/h:null;
      const tangent=absolute?(a?Math.sign(a):null):2*a;
      g.arrow(p(-4.4,0),p(4.45,0),muted);g.arrow(p(0,-2.5),p(0,19),muted);
      for(const x of [-4,-2,0,2,4]) {
        g.line(...p(x,-.45),...p(x,.45),muted);g.text(...p(x,-2),m(x));
      }
      g.text(...p(4.55,0),m("x"));g.text(...p(.28,18.5),m("y"));
      if(tangent!==null) {
        const ts=[-1.45,1.45].map(t=>p(a+t,y+tangent*t));
        g.line(...ts[0],...ts[1],muted,true);
      }
      g.path(Array.from({length:129},(_,i)=>p((i-64)/16,f((i-64)/16))),ink,2.3);
      if(h) {
        g.path([p(a,y),p(b,y),p(b,z)],muted,1.3,true,pale)?.setAttribute("fill-opacity",".25");
        const extend=Math.min(.42,3/(1+Math.abs(slope)))*Math.sign(h);
        g.line(...p(a-extend,y-extend*slope),...p(b+extend,z+extend*slope),accent);
      }
      g.handle(...p(a,y),ink,"base");
      g.handle(...p(b,z),accent,"moving");
      const read=m(tex`a=${exact(a)},\quad h=${exact(h)}`)+"。";
      const rate=tangent===null?"此处左斜率为 "+m("-1")+"，右斜率为 "+m("1")+"。两者不一致，导数不存在。":
        "虚线是已由解析式得到的切线，斜率为 "+m(exact(tangent))+"。";
      return read+(h?"当前割线斜率 "+m(tex`\frac{f(a+h)-f(a)}{h}=${M.tex(M.div(M.parse(dy),M.parse(h)))}`)+"。":
        "两点重合，分母为零，差商未定义。")+rate;
    }
  };

  const matrices={stretch:[2,1,0,-1],rotation:[0,-1,1,0],shear:[1,1,0,1],projection:[1,0,0,0],scalar:[2,0,0,2]};
  const matrixKeys=["a","b","c","d"];
  const matrixLabel=tex`\begin{pmatrix}a&b\\c&d\end{pmatrix}`;
  function eigenReading(result) {
    const {trace,det,discriminant,scalar,matches,lambda,zeroVector,cross,image}=result;
    const values=M.realEigenvalues(result);
    const root=value=>value.exact?M.tex(value.exact):
      tex`\frac{${M.tex(value.trace)}${value.sign<0?"-":"+"}\sqrt{${M.tex(value.discriminant)}}}{2}`;
    const roots=discriminant.n<0n?"没有实特征值。":!discriminant.n?
      ("重复实根 "+m(tex`\lambda=${M.tex(M.div(trace,M.two))}`)+"。"+(scalar?"这是数量矩阵，每个非零向量都是特征向量。":"该矩阵的特征方向只有一条直线。")):
      ("两个实特征值 "+m(tex`\lambda_1=${root(values[0])},\quad\lambda_2=${root(values[1])}`)+"。");
    const message=zeroVector?"零向量不能成为特征向量。":matches?"当前向量是特征向量，"+m(tex`\lambda=${M.tex(lambda)}`)+"。"+
      (lambda.n===0n?"它被映到零向量。":lambda.n<0n?"变换后方向反转。":"变换后与原向量同向。"):
      "当前向量不是特征向量。"+m(tex`\det[v,Av]=${M.tex(cross)}\ne0`)+"。";
    return m(tex`Av=\left(${image.map(M.tex).join(",")}\right)`)+"。"+message+roots+
      m(tex`\operatorname{tr}A=${M.tex(trace)},\ \det A=${M.tex(det)},\ \Delta=${M.tex(discriminant)}`)+"。";
  }
  const eigen={
    title:"编辑矩阵并拖动特征方向",caseLabel:"矩阵起点",casePresets:true,
    cases:cases([["stretch","实根与翻向"],["rotation","四分之一转"],["shear","重根与剪切"],
      ["projection","投影与零根"],["scalar","数量矩阵"]]),
    parameter:"向量横坐标",min:-2,max:2,step:.125,start:1,primaryGroup:"输入向量",
    parameters:[item("y","向量纵坐标",-2,2,.125,1,"输入向量"),...matrixKeys.map((key,i)=>
      item(key,"矩阵项 "+m(key),-20,20,.01,choice=>matrices[choice][i],"矩阵 "+m(matrixLabel))),
      {...item("directions","特征方向",0,1,1,0,"图形观察"),options:[[0,"先自行寻找"],[1,"标出实特征方向"]]}],
    actionText:"拖动左图向量的端点。点击图中的矩阵项或在精确输入框修改它，右图网格随整个平面一起变化。",
    drag(x,y){return {n:(x-137)/35,y:(120-y)/35};},
    draw(g,x,choice,values) {
      const {accent,ink,muted,teal}=g.colors;
      const y=values.y,[a,b,c,d]=matrixKeys.map(k=>values[k]);
      const input=([x,y])=>[137+35*x,120-35*y];
      const transform=([x,y])=>[a*x+b*y,c*x+d*y];
      const scale=Math.min(35,39/Math.max(1,Math.abs(a)+Math.abs(b),Math.abs(c)+Math.abs(d)));
      const output=([x,y])=>[385+scale*x,120-scale*y];
      for(const [map,label] of [[input,"输入平面"],[output,"变换后（跨图比例可不同）"]]) {
        g.arrow(map([-2.25,0]),map([2.32,0]),muted);
        g.arrow(map([0,-2.25]),map([0,2.32]),muted);
        g.text(map([0,0])[0],230,label);
      }
      for(let i=-1;i<=1;i++)for(const line of [[[i,-1],[i,1]],[[-1,i],[1,i]]]) {
        g.line(...input(line[0]),...input(line[1]),teal);
        g.line(...output(transform(line[0])),...output(transform(line[1])),muted);
      }
      const result=M.eigen([a,b,c,d].map(M.parse),[x,y].map(M.parse));
      const image=result.image.map(M.approximate);
      if(values.directions&&!result.scalar) {
        for(const root of M.realEigenvalues(result)) {
          const lambda=root.exact?M.approximate(root.exact):
            (M.approximate(root.trace)+root.sign*Math.sqrt(M.approximate(root.discriminant)))/2;
          const row1=[a-lambda,b],row2=[c,d-lambda];
          const length1=Math.hypot(...row1),length2=Math.hypot(...row2);
          const row=length1>=length2?row1:row2,length=Math.max(length1,length2);
          if(!length)continue;
          const direction=[-row[1]/length,row[0]/length];
          g.line(...input(direction.map(v=>-2.02*v)),...input(direction.map(v=>2.02*v)),muted,true);
        }
      }
      g.arrow(input([0,0]),input([x,y]),accent,3);g.handle(...input([x,y]),accent);
      if(image.every(v=>v===0))g.dot(...output([0,0]),ink);
      else g.arrow(output([0,0]),output(image),ink,3);
      if(result.matches)g.line(...output([-x*.83,-y*.83]),...output([x*.83,y*.83]),accent,true);
      g.text(49,30,m(tex`v=${pair([x,y])}`),"start");
      g.text(493,30,m(tex`Av=\left(${result.image.map(M.tex).join(",")}\right)`),"end");
      g.path([[224,88],[215,88],[215,151],[224,151]],muted,1.2);
      g.path([[295,88],[304,88],[304,151],[295,151]],muted,1.2);
      for(let i=0;i<4;i++) {
        const px=237+43*(i%2),py=110+29*Math.floor(i/2),key=matrixKeys[i];
        g.text(px,py,m(exact(values[key])));
        g.editor(px-21,py-18,42,25,key,"编辑矩阵项 "+key);
      }
      return eigenReading(result)+(values.directions&&result.discriminant.n>=0n&&!result.scalar?"左图虚线近似标出实特征方向。":"");
    }
  };

  window.AtlasLabModels={fraction,pythagoras,derivative,eigen};
})();

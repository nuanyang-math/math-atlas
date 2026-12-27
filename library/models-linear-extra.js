(() => {
  "use strict";
  const previous=window.AtlasModels.byBook.linear;
  const math=tex=>"\\("+tex+"\\)";
  const pi=Math.PI;
  const value=x=>String(Number(x.toFixed(4)));
  function smallError(x){
    if(x===0||x>=.001)return value(x);
    const exponent=Math.floor(Math.log10(x));
    return value(x/10**exponent)+"\\times10^{"+exponent+"}";
  }
  const model=(title,prompt,parameter,min,max,start,draw)=>({title,prompt,parameter,min,max,start,step:1,draw});
  function label(g,x,y,tex,color=g.colors.ink,anchor="middle"){g.text(x,y,math(tex),anchor,color);}
  function points(from,to,n,callback){return Array.from({length:n+1},(_,k)=>callback(from+(to-from)*k/n));}
  function arrow(g,start,end,color){
    const [x,y]=end,dx=x-start[0],dy=y-start[1],len=Math.hypot(dx,dy);
    if(len<2){g.dot(x,y,color,3);return;}
    const c=dx/len,s=dy/len,h=Math.min(6,len*.4);
    g.path([start,end],color,2.5);
    g.path([[x-h*c+2.8*s,y-h*s-2.8*c],end,[x-h*c-2.8*s,y-h*s+2.8*c]],color,2.1);
  }
  function chart(g,x0,x1,y0,y1,left,right,top,bottom){
    const X=x=>left+(right-left)*(x-x0)/(x1-x0),Y=y=>bottom-(bottom-top)*(y-y0)/(y1-y0);
    g.line(left,Y(0),right,Y(0),g.colors.muted);g.line(X(0),top,X(0),bottom,g.colors.muted);
    return {X,Y,pt:(x,y)=>[X(x),Y(y)]};
  }
  function trajectory(g,plot,n,fn,col){
    const pts=Array.from({length:n+1},(_,k)=>plot.pt(k,fn(k)));
    if(pts.length>1)g.path(pts,col,2.4);
    g.dot(...pts.at(-1),col,4);
  }
  const part=(r,n)=>r===1?n+1:(1-r**(n+1))/(1-r);
  const matrix=(a,b,c,d)=>"\\begin{pmatrix}"+[a,b].join("&")+"\\\\"+[c,d].join("&")+"\\end{pmatrix}";
  const changeBasis=model("同一个部分和，换基后是什么矩阵？","逐项累加两个一阶对角块，再用同一换基矩阵还原。","部分和最高幂",0,12,2,(g,n)=>{
    const D=chart(g,0,12,0,2.13,39,239,40,176);
    for(const limit of [2,2/3])g.line(D.X(0),D.Y(limit),D.X(12),D.Y(limit),g.colors.muted,true);
    trajectory(g,D,n,k=>part(.5,k),g.colors.accent);
    trajectory(g,D,n,k=>part(-.5,k),g.colors.teal);
    label(g,136,205,"k=0,\\ldots,"+n);
    const s=part(.5,n),t=part(-.5,n);
    g.text(366,39,"对角基中的部分和","middle",g.colors.ink);
    label(g,366,79,matrix(value(s),0,0,value(t)),g.colors.accent);
    g.text(366,128,"原基中的部分和","middle",g.colors.ink);
    label(g,366,170,matrix(value(s),value(t-s),0,value(t)),g.colors.teal);
    return "令 "+math("D=\\operatorname{diag}(1/2,-1/2),\\ P="+matrix(1,1,0,1))+"，并令 "+math("A=PDP^{-1}")+"。图中系数保留至四位小数。对每个有限 "+math("n")+" 都有 "+math("S_n(A)=P S_n(D)P^{-1}")+"，其中 "+math("S_n(X)=\\sum_{k=0}^nX^k")+"。紫、绿两条部分和分别趋近二与三分之二，故换基后的右上元素趋近"+math("-4/3")+"。";
  });
  const radiusSeries=model("同一级数，三种谱半径","将三组矩阵同时增加一项，比较部分和在收敛圆内、外和圆周上的行为。","部分和最高幂",0,12,2,(g,n)=>{
    const p=chart(g,0,12,0,26,57,451,34,174);
    const values=[.5,1,1.1],colors=[g.colors.teal,g.colors.accent,g.colors.warn];
    values.forEach((r,i)=>{trajectory(g,p,n,k=>part(r,k),colors[i]);label(g,105+i*148,211,"r="+value(r),colors[i]);});
    label(g,465,p.Y(0)+4,"0",g.colors.muted);label(g,465,p.Y(20)+4,"20",g.colors.muted);
    return "比较 "+math("A_r=\\operatorname{diag}(r,1/4)")+" 的几何级数，标量收敛半径为一。图画第一对角元 "+math("\\sum_{k=0}^n r^k")+"，三个当前值依次约为 "+math(values.map(r=>value(part(r,n))).join(",\\ "))+"。第二对角元在三例中都收敛。边界 "+math("r=1")+" 对本级数发散，一般幂级数在边界须单独判断。";
  });
  const spectralRadius=model("谱半径小于一，矩阵幂立即缩小吗？","观察一个不可对角化矩阵反复作用在第二个基向量上的结果。","矩阵幂次",0,12,1,(g,n)=>{
    const p=chart(g,-.18,2.2,-.14,1.12,67,419,34,184);
    const state=k=>k===0?[0,1]:[2*k*(.5**(k-1)),.5**k],trail=Array.from({length:n+1},(_,k)=>p.pt(...state(k)));
    if(n)g.path(trail,g.colors.teal,2);
    trail.forEach((pt,i)=>g.dot(...pt,i===n?g.colors.warn:g.colors.teal,i===n?5:2.8));
    const [x,y]=state(n);arrow(g,p.pt(0,0),p.pt(x,y),g.colors.accent);
    label(g,260,219,"A="+matrix("1/2",2,0,"1/2")+",\\quad v_n=A^ne_2");
    return "唯一特征值为 "+math("1/2")+"，故 "+math("\\rho(A)=1/2")+"。当前 "+math("v_"+n+"\\approx("+value(x)+","+value(y)+")")+"，而 "+math("\\rho(A^{"+n+"})=2^{-"+n+"}")+"。早期向量可先伸长；对正次数，非对角元 "+math("2n(1/2)^{n-1}")+" 最终也趋零。";
  });

  // Columns are images of the standard basis; angles below are ordinary Cartesian angles.
  const I=[[1,0],[0,1]],diag=(a,b)=>[[a,0],[0,b]];
  function rotate(theta){const c=Math.cos(theta),s=Math.sin(theta);return [[c,s],[-s,c]];}
  function apply(A,v){return [A[0][0]*v[0]+A[1][0]*v[1],A[0][1]*v[0]+A[1][1]*v[1]];}
  function multiply(A,B){return [apply(A,B[0]),apply(A,B[1])];}
  function conjugate(V,D,Vt){return multiply(V,multiply(D,Vt));}
  const V=rotate(-pi/6),Vt=rotate(pi/6),U=rotate(pi/3),sigma=diag(2,.75),A=multiply(U,multiply(sigma,Vt));
  const circle=points(0,2*pi,84,t=>[Math.cos(t),Math.sin(t)]);
  function frame(g,cx,caption,T,arrows,scale=36){
    const cy=108,pt=v=>[cx+scale*v[0],cy-scale*v[1]];
    g.line(cx-87,cy,cx+87,cy,g.colors.muted);g.line(cx,cy-81,cx,cy+81,g.colors.muted);
    const outline=circle.map(v=>pt(apply(T,v)));
    g.path(circle.map(pt),g.colors.muted,1.1,true);
    g.path(outline,g.colors.accent,2.3,true,"none");
    for(const [vec,col] of arrows)arrow(g,pt([0,0]),pt(vec),col);
    g.text(cx,215,caption,"middle",g.colors.ink);
  }
  const singularVectors=model("沿哪个输入方向能碰到椭圆的主轴？","转动单位输入向量，比较像的长度与两个奇异值。","相对第一右奇异向量的角度（十五度一格）",0,24,3,(g,n)=>{
    const theta=n*pi/12,v=apply(V,[Math.cos(theta),Math.sin(theta)]),z=apply(A,v),length=Math.hypot(...z);
    frame(g,136,"单位输入",I,[[v,g.colors.teal]]);
    frame(g,381,"输入向量的像",A,[[z,g.colors.teal]]);
    return "设 "+math("A=R_{60^\\circ}\\operatorname{diag}(2,3/4)R_{30^\\circ}")+"。输入相对第一右奇异向量的夹角为 "+math((n*15)+"^\\circ")+"，伸缩比 "+math("\\|Av\\|\\approx"+value(length))+"。"+(n%6===0?"此时输入是右奇异向量，取 "+math("u=Av/\\|Av\\|")+"，同时满足 "+math("A^{\\mathsf T}u=\\|Av\\|v")+"。":"此时输入偏离两个主轴，伸缩比在两个奇异值之间；这根向量不是奇异向量。");
  });
  const singularDecomp=model("把同一个椭圆变换拆成三步","绿色和红色箭头最初分别指向标准基，逐步观察它们如何移动。","已施行的变换数",0,3,0,(g,n)=>{
    const stages=[I,Vt,multiply(sigma,Vt),A],T=stages[n],names=["初始单位圆","转入右奇异基","沿两轴伸缩","转到输出方向"];
    frame(g,136,"原始单位圆",I,[[I[0],g.colors.teal],[I[1],g.colors.warn]]);
    frame(g,381,names[n],T,[[T[0],g.colors.teal],[T[1],g.colors.warn]]);
    const txt=["还没有施行变换。","对输入向量施行的第一步是 "+math("V^{\\mathsf T}=R_{30^\\circ}")+"。单位圆仍是圆，但两根箭头都逆时针转了三十度。","再施行 "+math("\\Sigma=\\operatorname{diag}(2,3/4)")+"。此时椭圆轴平行于坐标轴，半轴长就是两个奇异值。","最后施行 "+math("U=R_{60^\\circ}")+"。椭圆与箭头一起旋转，其半轴长度保持不变。"];
    return math("A=U\\Sigma V^{\\mathsf T}")+" 的矩阵因子从右至左作用。"+txt[n];
  });
  const polar=model("先沿正交方向伸缩，再作一次整体旋转","前六格在主轴上逐步施加伸缩，后六格只旋转所得椭圆。","变换进度",0,12,6,(g,n)=>{
    const s=Math.min(1,n/6),theta=Math.max(0,n-6)*pi/12,P=conjugate(V,diag(1+s,1-s/4),Vt),T=multiply(rotate(theta),P);
    const v1=V[0],v2=V[1];
    frame(g,136,"原始主轴方向",I,[[v1,g.colors.teal],[v2,g.colors.warn]]);
    frame(g,381,n<6?"伸缩进行中":n===6?"完成正定因子":"旋转伸缩后的图形",T,[[apply(T,v1),g.colors.teal],[apply(T,v2),g.colors.warn]]);
    if(n<=6)return "两根箭头方向保持不变，当前长度分别为 "+math(value(1+s))+" 与 "+math(value(1-s/4))+"。当第六格完成时，当前矩阵为正定因子 "+math("P=V\\operatorname{diag}(2,3/4)V^{\\mathsf T}=(A^{\\mathsf T}A)^{1/2}")+"。";
    return "固定伸缩因子 "+math("P")+" 后，已经整体旋转 "+math((n-6)*15+"^\\circ")+"，两半轴长度未改变。最终 "+math("A=QP,\\quad Q=UV^{\\mathsf T}=R_{90^\\circ}")+"。这里 "+math("A")+" 可逆，正交因子也唯一。";
  });
  const positiveRoot=model("同一正交基里，半轴长度怎样开平方？","改变第二个特征值，包括把它降到零，比较平方根与原算子的像。","第二个根特征值（每格四分之一）",0,6,3,(g,n)=>{
    const b=n/4,S=conjugate(V,diag(1.5,b),Vt),T=multiply(S,S);
    frame(g,136,"平方根的像",S,[[apply(S,V[0]),g.colors.teal],[apply(S,V[1]),g.colors.warn]],31);
    frame(g,381,"原算子的像",T,[[apply(T,V[0]),g.colors.teal],[apply(T,V[1]),g.colors.warn]],31);
    return "在公共正交特征基里，"+math("S")+" 的特征值为 "+math("3/2,\\ "+value(b))+"，逐项平方后得到 "+math("T=S^2")+" 的特征值 "+math("9/4,\\ "+value(b*b))+"。"+(n===0?"第二条主轴缩为零，两幅单位圆的像都退化成线段。":"两条主轴长度取非负平方根给出唯一半正定平方根；允许负根会失去这个唯一性结论。");
  });
  const matrixSequence=model("矩阵的每个位置都在趋近吗？","增加项号，比较三个非零误差分量和整矩阵的误差范数。","项号",1,18,3,(g,n)=>{
    const p=chart(g,0,18,-1.15,1.15,44,233,34,181);
    const a=Array.from({length:n},(_,i)=>p.pt(i+1,1/(i+1)));
    const b=Array.from({length:n},(_,i)=>p.pt(i+1,(-1)**(i+1)/(i+1)));
    if(n>1){g.path(a,g.colors.accent,2.4);g.path(b,g.colors.teal,2);}
    g.dot(...a.at(-1),g.colors.accent,4);g.dot(...b.at(-1),g.colors.teal,4);
    const d=1/n,z=(-1)**n*d;
    g.text(370,44,"当前矩阵","middle",g.colors.ink);
    label(g,370,85,matrix(value(1+d),value(z),0,value(2-d)),g.colors.accent);
    g.text(370,139,"极限矩阵","middle",g.colors.ink);
    label(g,370,177,matrix(1,0,0,2),g.colors.teal);
    label(g,137,213,"n="+n);
    return "逐项考察 "+math("A_n-L="+matrix("1/n","(-1)^n/n",0,"-1/n"))+"。紫线对应左上误差，绿线对应右上误差，右下误差是紫线的相反数。三个分量都趋零，且 "+math("\\|A_n-L\\|_{\\mathrm F}=\\sqrt3/n\\approx"+value(Math.sqrt(3)/n))+"。";
  });
  const matrixPowerDefinition=model("矩阵指数的部分和落在哪里？","每一步只添一项，观察同一个向量在矩阵部分和下的像。","部分和最高幂",0,10,2,(g,n)=>{
    const p=chart(g,0,1.18,-.09,1.15,55,237,30,179);
    let real=1,imag=0,fac=1;const trail=[p.pt(real,imag)];
    for(let j=1;j<=n;j++){
      fac*=j;const i=j%4;
      if(i===0)real+=1/fac;if(i===1)imag+=1/fac;if(i===2)real-=1/fac;if(i===3)imag-=1/fac;
      trail.push(p.pt(real,imag));
    }
    const target=p.pt(Math.cos(1),Math.sin(1));
    g.dot(...target,g.colors.teal,6);if(n)g.path(trail,g.colors.accent,2);
    g.dot(...trail.at(-1),g.colors.warn,3.5);
    g.text(370,44,"当前部分和","middle",g.colors.ink);
    label(g,370,88,matrix(value(real),value(-imag),value(imag),value(real)),g.colors.accent);
    label(g,370,157,"S_"+n+"=\\sum_{k=0}^{"+n+"}\\frac{A^k}{k!}");
    label(g,148,215,"S_ne_1");
    return "取 "+math("A="+matrix(0,-1,1,0))+"，其平方为负单位矩阵。矩阵幂级数按矩阵逐项相加，奇次项贡献正弦部分，偶次项贡献余弦部分。左图红点是当前第一列，绿点为 "+math("(\\cos1,\\sin1)")+"。当前点到目标的距离约为 "+math(smallError(Math.hypot(real-Math.cos(1),imag-Math.sin(1))))+"。";
  });
  const overrides=new Map([
    ["lin-t-7-8-1",changeBasis],["lin-t-7-8-2",radiusSeries],["lin-d-354-269",spectralRadius],
    ["lin-d-9-9-1",singularVectors],["lin-t-9-9-2",singularDecomp],["lin-t-9-8-4",polar],
    ["lin-t-9-8-3",positiveRoot]
  ]);
  window.AtlasModels.byBook.linear=(entry,chapter)=>{
    if(/^矩阵(?:序列|数列).*?(?:极限|收敛)/.test(entry.title))return matrixSequence;
    if(entry.title==="矩阵幂级数" || entry.title==="矩阵指数")return matrixPowerDefinition;
    return overrides.get(entry.id)||previous(entry,chapter);
  };
})();

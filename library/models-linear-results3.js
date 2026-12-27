(() => {
  "use strict";
  const prior=window.AtlasModels.byBook.linear;
  const math=s=>"\\("+s+"\\)";
  const label=(g,x,y,s,color)=>g.text(x,y,math(s),"middle",color);
  const show=x=>String(Math.round(x*100)/100);
  const make=(title,prompt,parameter,min,max,start,step,draw)=>({title,prompt,parameter,min,max,start,step,draw});
  const mat=(a,b,c,d)=>"\\begin{pmatrix}"+[a,b].join("&")+"\\\\"+[c,d].join("&")+"\\end{pmatrix}";
  function axes(g,scale=34,cx=147,cy=124) {
    g.line(18,cy,282,cy,g.colors.muted);g.line(cx,23,cx,220,g.colors.muted);
    const point=(x,y)=>[cx+scale*x,cy-scale*y];
    const vector=(x,y,color)=>{const p=point(x,y);g.line(cx,cy,...p,color);g.dot(...p,color,5);};
    return {point,vector};
  }
  const orthog=make("在正交方向上改变一个向量","让纵向向量缩短至零，再比较两个向量能张成几个方向。","纵向倍数",0,3,2,0.5,(g,t)=>{
    const a=axes(g,30);a.vector(2,0,g.colors.teal);a.vector(0,t,g.colors.accent);
    label(g,384,72,"u=(2,0),\\ v=(0,"+show(t)+")");
    label(g,384,125,"(u,v)=0");label(g,384,178,"\\dim\\langle u,v\\rangle="+(t===0?1:2));
    return t===0?"纵向向量已变成零。虽然两者内积仍为零，这组向量线性相关。":"两个向量都非零并且互相正交，所以线性无关，正好张成二维空间。它们无需是单位向量。";
  });
  const perpSpan=make("垂直轴与水平面","在水平面上沿一列格点移动向量，比较它与固定竖轴的内积。","水平坐标",-3,3,1,1,(g,t)=>{
    const p=(x,y,z)=>[163+27*x+16*y,132+7*x-11*y-30*z];
    g.path([p(-3,-2,0),p(3,-2,0),p(3,2,0),p(-3,2,0)],g.colors.muted,1.3,true,g.colors.pale);
    const origin=p(0,0,0),v=p(t,1,0),w=p(0,0,3);g.line(...origin,...w,g.colors.teal);g.dot(...w,g.colors.teal,5);
    g.line(...origin,...v,g.colors.accent);g.dot(...v,g.colors.accent,5);
    label(g,387,72,"u=(0,0,3)");label(g,387,124,"v=("+t+",1,0)");label(g,387,180,"(u,v)=0");
    return "水平向量总是前两条坐标轴的线性组合。竖轴同时垂直这两个生成元，所以与整个平面正交。竖轴与水平面在三维空间中构成正交直和。";
  });
  const bessel=make("投影能记录多少平方长度","保留同一横向投影，改变垂直残量。","垂直分量",-3,3,2,1,(g,t)=>{
    const a=axes(g,28);a.vector(2,t,g.colors.accent);a.vector(2,0,g.colors.teal);g.line(...a.point(2,0),...a.point(2,t),g.colors.warn,true);
    label(g,388,68,"\\|Py\\|^2=4");label(g,388,122,"\\|y-Py\\|^2="+t*t);label(g,388,180,"\\|y\\|^2="+(4+t*t));
    return "取 "+math("y=(2,"+t+")")+"，投影到横轴。分解中的两分量垂直，因而两平方长相加。"+(t===0?"残量为零，贝塞尔不等式取等。":"残量非零，贝塞尔不等式严格。");
  });
  const projection=make("投影放在内积的哪一边","固定一个向量的纵坐标并移动另一个向量。","第二向量的纵坐标",-3,3,1,1,(g,t)=>{
    const a=axes(g,28);a.vector(2,2,g.colors.teal);a.vector(-1,t,g.colors.accent);
    g.line(...a.point(2,2),...a.point(2,0),g.colors.teal,true);g.line(...a.point(-1,t),...a.point(-1,0),g.colors.accent,true);
    label(g,387,70,"a=(2,2),\\ b=(-1,"+t+")");
    label(g,387,124,"(Pa,b)=-2");label(g,387,178,"(a,Pb)=-2");
    return "投影到横轴后，只保留两个向量的横向分量。纵坐标怎么改变，两边的内积都等于 "+math("2\\cdot(-1)=-2")+"。";
  });
  const adjoint=make("追踪一个不变子空间的正交补","在保持横轴不变的三角矩阵中，改变非对角元。","非对角元",-3,3,2,1,(g,t)=>{
    const a=axes(g,28);a.vector(t,2,g.colors.accent);a.vector(0,2,g.colors.teal);
    label(g,384,58,"T="+mat(1,t,0,2));label(g,384,133,"Te_2=("+t+",2)");label(g,384,182,"T^*e_2=(0,2)");
    return "横轴对 "+math("T")+" 不变。它的正交补是纵轴，"+math("T^*e_2")+" 始终在纵轴。两矩阵的特征值都是一与二。"+(t===0?"此时原算子也保持纵轴。":"此时原算子会把纵轴向横向推开。");
  });
  const definite=make("沿单位圆检验二次型的符号","横向系数固定为一，改变纵向系数。","纵向特征值",-3,3,1,1,(g,t)=>{
    const x=k=>30+256*k/(2*Math.PI),y=v=>121-v*23,pts=[];
    for(let j=0;j<=96;j++){const a=j*Math.PI/48;pts.push([x(a),y(Math.cos(a)**2+t*Math.sin(a)**2)]);}
    g.line(22,y(0),293,y(0),g.colors.muted);g.path(pts,g.colors.accent,2.6);
    label(g,52,194,"0");label(g,159,194,"\\pi");label(g,277,194,"2\\pi");
    label(g,399,71,"q=x^2+("+t+")y^2");label(g,399,129,"\\lambda_1=1,\\ \\lambda_2="+t);
    return "曲线是单位方向 "+math("(\\cos\\theta,\\sin\\theta)")+" 上的二次型值。"+(t>0?"全部方向的值严格为正，故正定。":t===0?"最低值为零，故半正定而非正定。":"曲线跨过零，在不同方向有正有负，故不定。");
  });
  const normalNorm=make("旋转与伴随把单位向量送往哪里","比较旋转及其反向旋转作用于同一输入的结果。","旋转角（度）",0,180,45,15,(g,t)=>{
    const a=axes(g,68),r=t*Math.PI/180,x=Math.cos(r),y=Math.sin(r);
    const circle=Array.from({length:65},(_,i)=>a.point(Math.cos(Math.PI*i/32),Math.sin(Math.PI*i/32)));g.path(circle,g.colors.muted,1);
    a.vector(x,y,g.colors.accent);a.vector(x,-y,g.colors.teal);
    label(g,386,76,"T=R_{"+t+"^\\circ}");label(g,386,129,"T^*=R_{-"+t+"^\\circ}");label(g,386,183,"\\|Te_1\\|=\\|T^*e_1\\|=1");
    return "旋转算子正规，其伴随是逆向旋转。两支箭头始终落在同一单位圆上；角度一般不同。";
  });
  const normalEigen=make("一条复特征线上的两个特征值","在第一条复坐标轴上改变特征值，观察伴随将它映到哪里。","特征值的虚部",-2,2,1,1,(g,t)=>{
    const a=axes(g,38);a.vector(1,t,g.colors.accent);a.vector(1,-t,g.colors.teal);
    const z="1+("+t+")i",zc="1-("+t+")i";label(g,393,66,"T=\\operatorname{diag}(\\lambda,3)");label(g,393,120,"Te_1=("+z+")e_1");label(g,393,174,"T^*e_1=("+zc+")e_1");
    return "左图把第一特征线识别为复平面。对角算子正规，原算子和伴随在同一特征方向相乘的标量关于实轴对称。另一特征线由 "+math("e_2")+" 生成，与之正交。";
  });
  const eigenSpaces=make("两条特征线何时构成正交直和","保持两个特征值，移动第二条特征线。","第二方向的横坐标",-2,2,1,.5,(g,t)=>{
    const a=axes(g,45);a.vector(1,0,g.colors.teal);a.vector(t,1,g.colors.accent);
    label(g,391,64,"T="+mat(1,show(t),0,2));label(g,391,137,"v_1=e_1,\\ v_2=("+show(t)+",1)");
    label(g,391,189,"(v_1,v_2)="+show(t));
    return t===0?"两条特征线彼此正交且张成全空间，所以该算子正规。":"它们仍张成全空间，故算子可对角化。但特征线不垂直，故其直和不正交，该算子不正规。";
  });
  const triangle=make("上三角矩阵的正规性检验","改变超对角元，比较矩阵首行和首列的平方长度。","超对角元",-3,3,2,1,(g,t)=>{
    label(g,142,101,"A="+mat(1,t,0,2));
    label(g,385,70,"\\|Ae_1\\|^2=1");label(g,385,127,"\\|A^*e_1\\|^2="+(1+t*t));
    label(g,385,181,"\\|A^*e_1\\|^2-\\|Ae_1\\|^2="+t*t);
    return t===0?"超对角元为零，矩阵为对角阵，因而正规。":"第一行的平方长度严格大于第一列，已与正规性矛盾。";
  });
  const schur=make("在旋转基下读出舒尔三角形","将一个固定的非对角三角矩阵写在不同的标准正交基下。","基的角度（度）",0,180,45,15,(g,t)=>{
    const r=t*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
    const m=mat(show(c*c-c*s+2*s*s),show(c*c-c*s),show(-s*s-s*c),show(s*s+s*c+2*c*c));
    label(g,144,105,"A="+m);label(g,383,105,"Q^*AQ="+mat(1,1,0,2));label(g,260,186,"Q=R_{"+t+"^\\circ}");
    return "右侧上三角阵固定，对角元一与二是特征值。左侧按 "+math("A=Q\\,(Q^*AQ)\\,Q^*")+" 构造，反向换基便能恢复上三角形。非零的超对角元表明所示标准正交基并未将其对角化。";
  });
  const quarter=make("用四分之一圈产生等长正交对","改变输入方向，由固定的九十度旋转产生第二个方向。","输入角度（度）",0,360,30,15,(g,t)=>{
    const a=axes(g,68),r=t*Math.PI/180,x=Math.cos(r),y=Math.sin(r);
    a.vector(x,y,g.colors.teal);a.vector(-y,x,g.colors.accent);
    label(g,387,67,"u=Jv,\\quad J^2=-I");label(g,387,120,"J^*v=-u,\\quad J^*u=v");label(g,387,175,"(u,v)=0");
    return "两向量均长一，且始终成直角。继续转九十度会将 "+math("u")+" 送到 "+math("-v")+"，伴随则按相反方向旋转。";
  });
  const normalBlock=make("二维实块的旋转与伸缩","固定实部，改变与四分之一圈旋转相乘的系数。","旋转部分系数",-3,3,1,1,(g,t)=>{
    const a=axes(g,27);a.vector(1,t,g.colors.accent);a.vector(1,-t,g.colors.teal);
    label(g,392,58,"T=I+("+t+")J");label(g,392,112,"Te_1=(1,"+t+")");label(g,392,173,"T^*e_1=(1,"+(-t)+")");
    return "令 "+math("J^2=-I")+" 且 "+math("J^*=-J")+"。两种顺序相乘都得 "+math("T^*T=TT^*="+(1+t*t)+"I")+"，故该实块正规。"+(t===0?"系数为零时只剩恒等算子，不再给出不可约二次块。":"这个块的共轭复特征值实部为一，虚部为所选系数及其相反数。");
  });
  const kernel=make("把向量分到互素多项式的核中","观察对角算子在两条坐标轴上分别满足哪一个一次方程。","向量的第一坐标",-2,2,1,.5,(g,t)=>{
    const a=axes(g,45);a.vector(t,1,g.colors.muted);a.vector(t,0,g.colors.accent);a.vector(0,1,g.colors.teal);
    label(g,390,63,"T=\\operatorname{diag}(2,3)");label(g,390,119,"("+show(t)+",0)\\in\\ker(T-2I)");label(g,390,174,"(0,1)\\in\\ker(T-3I)");
    return "横轴的向量被 "+math("T-2I")+" 消去，纵轴的向量被 "+math("T-3I")+" 消去。两个多项式互素，选中分量的内积始终为零。";
  });
  const skew=make("逐个开关实反对称二维块","固定一个非零旋转块，改变另一个块的系数。","第二块系数",-2,2,1,1,(g,t)=>{
    const rank=t===0?2:4;label(g,136,75,"J="+mat(0,-1,1,0));label(g,384,75,"A=\\operatorname{diag}(J,"+t+"J)");
    label(g,260,137,"\\operatorname{rank}A="+rank);label(g,260,194,"\\sigma(A)=\\{i,-i,("+t+")i,("+(-t)+")i\\}");
    return t===0?"第二块整体为零，失去两个独立方向，秩降为二。":"两个块各有一对纯虚特征值，并贡献两个独立方向，所以总秩为四。";
  });
  const spectralProjector=make("让插值函数只留下一个谱分量","在三个不同特征值中选择要保留的一项。","特征值编号",1,3,2,1,(g,n)=>{
    const values=[1,2,4],v=[3,1,2];
    for(let i=0;i<3;i++){const x=108+151*i,col=i===n-1?g.colors.accent:g.colors.muted;
      label(g,x,51,"\\lambda="+values[i],col);g.line(x,139,x,139-v[i]*20,col);g.dot(x,139-v[i]*20,col,5);
      label(g,x,186,"f("+values[i]+")="+(i===n-1?1:0),col);}
    return "柱长是三个原特征分量的坐标。插值多项式在选中的 "+math("\\lambda="+values[n-1])+" 处取一，在另外两点取零，所以 "+math("f(T)")+" 只保留第 "+math(n)+" 个坐标。";
  });
  const conjugatePoly=make("用谱投影拼出伴随","在实系数和纯虚系数之间调整一个复对角元。","第一特征值的虚部",-2,2,1,1,(g,t)=>{
    const a=axes(g,37);a.vector(1,t,g.colors.accent);a.vector(1,-t,g.colors.teal);
    label(g,386,65,"\\lambda_1=1+("+t+")i");label(g,386,120,"\\lambda_2=3");label(g,386,175,"p(\\lambda_j)=\\overline{\\lambda_j}");
    return "在两个不同谱点做拉格朗日插值，取 "+math("p(z)=\\overline{\\lambda_1}(z-3)/(\\lambda_1-3)+3(z-\\lambda_1)/(3-\\lambda_1)")+"。于是 "+math("p(T)")+" 在两条特征线上分别乘上相应的共轭特征值，恰好是伴随。";
  });
  const rectSVD=make("从三维输入到二维输出","在输入空间换用同一组右基，调节第二个输出的长度；第三个方向始终在核内。","第二输出的伸缩系数",0,3,1,1,(g,t)=>{
    const vals=[3,t,0],x=k=>105+150*k;
    ["e_2","e_1","e_3"].forEach((s,i)=>{label(g,x(i),49,s);g.line(x(i),68,x(i),128,vals[i]?g.colors.teal:g.colors.muted);label(g,x(i),163,i===0?"3e_1":i===1?t+"e_2":"0");});
    return "矩阵 "+math("A=\\begin{pmatrix}0&3&0\\\\"+t+"&0&0\\end{pmatrix}")+" 的右基按 "+math("e_2,e_1,e_3")+" 排列后成为矩形对角阵。"+(t===0?"只有一个正奇异值三，故秩为一。":"两个正奇异值为 "+math("3,"+t)+"，故秩为二。");
  });
  const source=(title,id)=>prior({title, id, kind:"定理",number:""},{title:"内积空间"});
  const gram=source("施密特正交化","lin-t-9-2-1");
  const isometry=source("正交变换与酉变换","lin-d-9-4-2");
  const basis=isometry;
  const spectral=source("实对称阵和埃尔米特阵的谱定理","lin-t-9-5-3");
  const matrixRoot=source("半正定平方根","lin-t-9-8-3");
  const matrixPolar=source("极分解","lin-t-9-8-4");
  const normalPoly=normalBlock,rotationBlock=normalBlock;
  const byId=new Map();
  for(const [model,keys] of [
    [orthog,"L9.2.1 C9.2.1"],
    [perpSpan,"L9.2.2 L9.2.3"],
    [gram,"C9.2.2"],
    [projection,"P9.2.1"],
    [bessel,"P9.2.2"],
    [adjoint,"P9.3.1"],
    [isometry,"P9.4.1 C9.4.1"],
    [basis,"L9.5.1"],
    [spectral,"C9.5.1 C9.5.2"],
    [definite,"C9.5.3"],
    [normalNorm,"L9.6.1"],
    [normalEigen,"P9.6.1"],
    [triangle,"L9.6.2"],
    [schur,"C9.6.1"],
    [eigenSpaces,"P9.6.2"],
    [normalPoly,"L9.7.1"],
    [kernel,"L9.7.2"],
    [quarter,"L9.7.3"],
    [rotationBlock,"L9.7.4"],
    [skew,"C9.7.1"],
    [spectralProjector,"L9.8.1"],
    [conjugatePoly,"C9.8.1"],
    [matrixRoot,"C9.8.2"],
    [matrixPolar,"C9.8.3"],
    [rectSVD,"C9.9.1"]
  ]) {
    for(const key of keys.split(" ")) {
      const type={L:"lemma",P:"prop",C:"cor"}[key[0]];
      byId.set("lin-"+type+"-"+key.slice(1).replaceAll(".","-"),model);
    }
  }
  window.AtlasModels.byBook.linear=(entry,chapter)=>byId.get(entry.id)||prior(entry,chapter);
})();

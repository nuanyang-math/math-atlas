(() => {
  "use strict";

  const math = value => "\\(" + value + "\\)";
  function model(title, prompt, parameter, min, max, start, draw) {
    return {title, prompt, parameter, min, max, step:1, start, draw};
  }
  function gcd(a,b) {
    while (b) [a,b]=[b,a%b];
    return a;
  }
  function residue(x,m) {return ((x%m)+m)%m;}
  function tiles(g, values, selected, left=24, y=105, width=474) {
    const gap=3, cell=width/values.length;
    values.forEach((value,i)=>{
      const on=selected(value,i), xx=left+i*cell;
      g.rect(xx,y,cell-gap,38,on?g.colors.pale:"#f2f2f7");
      if (on) g.line(xx+2,y+37,xx+cell-gap-2,y+37,g.colors.accent);
      g.text(xx+(cell-gap)/2,y+25,math(value),"middle",on?g.colors.accent:g.colors.muted);
    });
  }
  function label(g,x,y,formula,color) {g.text(x,y,math(formula),"middle",color);}
  function note(g,y,content){g.text(260,y,content,"middle",g.colors.ink);}
  function cycle(g,m,selected,edges=[]) {
    const cx=256,cy=120,r=80;
    const point=i=>[cx+r*Math.sin(2*Math.PI*i/m),cy-r*Math.cos(2*Math.PI*i/m)];
    for(const [a,b] of edges) {
      if(a!==b)g.path([point(a),point(b)],g.colors.teal,2);
    }
    for(let i=0;i<m;i++){
      const [x,y]=point(i);
      g.dot(x,y,selected.includes(i)?g.colors.accent:g.colors.muted,selected.includes(i)?6:3);
      label(g,cx+(x-cx)*1.24,cy+(y-cy)*1.24+5,String(i),selected.includes(i)?g.colors.accent:g.colors.muted);
    }
  }
  const strings=model("连接相同的字母","改变重复次数，同时观察字符串和它的长度。","连接次数",0,8,3,(g,n)=>{
    label(g,260,42,"a^"+n+"="+(n?"a".repeat(n):"\\varepsilon"));
    if(n) tiles(g,Array(n).fill("a"),()=>true,Math.max(30,260-22*n),76,44*n);
    else note(g,106,"空串");
    g.line(260,130,260,166,g.colors.teal);
    label(g,260,199,"\\ell(a^"+n+")="+n,g.colors.teal);
    return "追加一个字母，串长就加一。空串是连接单位元，长度为 "+math(0)+"。长度映射把这个单字母生成的幺半群与非负整数加法幺半群对应起来。";
  });
  const matrices=model("矩阵怎样改变单位方格","改变对角元素，观察面积与可逆性。","横向倍数",-2,3,1,(g,n)=>{
    const x=a=>244+60*a,y=b=>154-58*b;g.line(64,154,459,154);g.line(244,181,244,46);
    g.path([[x(0),y(0)],[x(1),y(0)],[x(1),y(1)],[x(0),y(1)]],g.colors.muted,2,true);
    g.path([[x(0),y(0)],[x(n),y(0)],[x(n),y(1)],[x(0),y(1)]],g.colors.accent,3,true,"#e2dff5");
    label(g,260,33,"A=\\operatorname{diag}("+n+",1)");
    label(g,260,216,"\\det A="+n);
    return n===0?"方格被压成一条线，行列式为零，矩阵没有乘法逆元。":(n===1?"行列式为一，矩阵既属于一般线性群，也属于特殊线性群。":"该矩阵可逆，但行列式不等于一，因此不属于特殊线性群。")+" 逆矩阵是 "+math("A^{-1}=\\operatorname{diag}("+ (n===1?"1":"1/("+n+")") +",1)")+"。";
  });
  const cyclic=model("在十二个余数间重复加法","改变加数，观察首次回到零之前经过哪些位置。","加数",0,11,4,(g,n)=>{
    const orbit=[0];let v=n%12;while(v!==0){orbit.push(v);v=(v+n)%12;}
    cycle(g,12,orbit,orbit.map((k,i)=>[k,orbit[(i+1)%orbit.length]]));
    return "从 "+math(0)+" 每次加 "+math(n)+"，共经过 "+math(orbit.length)+" 个不同余数后回到起点。这个数既是元素的阶，也是它生成的子群的阶。";
  });
  const cosets=model("同一取模结果有哪些原像","上行是模十二的剩余类，下行是模四的像。","代表元",0,11,5,(g,n)=>{
    const r=n%4,all=Array.from({length:12},(_,i)=>i);note(g,30,"模十二的原像");
    tiles(g,all,v=>v%4===r,18,41,484);note(g,125,"模四的像");
    tiles(g,[0,1,2,3],v=>v===r,160,142,200);
    label(g,260,214,"["+n+"]_{12}\\longmapsto["+r+"]_{4}");
    return "被标出的三个原像组成核的一个陪集。核为 "+math("\\{[0],[4],[8]\\}")+"。把每个陪集压成一点，得到四个点，与像一一对应。这一取模映射也保持乘法和单位元。";
  });
  const permutations=model("追踪三个元素的置换","沿每条线从上到下读出一个输入的像。","置换编号",1,6,3,(g,n)=>{
    const perms=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]],p=perms[n-1],x=i=>105+(i-1)*155;
    for(let i=1;i<=3;i++) {
      const col=[g.colors.accent,g.colors.teal,g.colors.warn][i-1];
      label(g,x(i),39,i,col);g.dot(x(i),57,col,5);g.dot(x(i),159,g.colors.ink,4);label(g,x(i),190,i);
      g.path([[x(i),62],[x(p[i-1]),155]],col,2.5);
    }
    let v=1;const seen=[];while(!seen.includes(v)){seen.push(v);v=p[v-1];}
    return "这个置换的双行表示为 "+math("\\begin{pmatrix}1&2&3\\\\"+p.join("&")+"\\end{pmatrix}")+"。重复作用于 "+math(1)+" 得到轨道 "+math("\\{"+seen.join(",")+"\\}")+"。";
  });
  const inner=model("共轭怎样搬动一次对换","用三角形旋转去共轭对换，追踪那一对标签。","旋转次数",0,2,1,(g,n)=>{
    const p=i=>(i+n)%3+1,a=p(0),b=p(1);
    const pos=[[260,52],[166,171],[354,171]];
    g.path(pos,g.colors.muted,2,true);
    g.path([pos[a-1],pos[b-1]],g.colors.teal,5);
    pos.forEach(([x,y],i)=>{g.dot(x,y,g.colors.accent,7);label(g,x+(i===1?-19:i===2?19:0),y+(i===0?-15:23),i+1);});
    return "令 "+math("g=(123)^{"+n+"}")+"。共轭把原来的对换 "+math("(12)")+" 移到 "+math("g(12)g^{-1}=("+a+b+")")+"；被交换的是原标签在这次旋转下的像。";
  });
  const residueCell=482/12;
  const units=model("在整数模环中寻找逆元","选一个剩余类，看哪些乘数能让乘积模十二余一。","剩余类",0,11,5,(g,n)=>{
    const all=Array.from({length:12},(_,i)=>i),inv=all.filter(v=>(n*v)%12===1);
    note(g,28,"上行为乘数，下行为各乘数与 "+n+" 相乘后模十二的余数");
    tiles(g,all,v=>inv.includes(v),19,61,482);
    tiles(g,all.map(v=>n*v%12),v=>v===1,19,115,482);
    for(const v of all)g.hotspot(19+v*residueCell,61,residueCell-3,38,String(v),"选择剩余类 "+v);
    g.handle(19+(n+.5)*residueCell-1.5,46,g.colors.warn,"residue");
    label(g,260,204,"\\gcd("+n+",12)="+gcd(n,12));
    if(inv.length)return math("["+n+"]"+"["+inv[0]+"]=[1]")+"，所以是单位。";
    if(!n)return "零乘任何元素仍是零，不能得到单位元。零因子的定义另外要求元素本身非零。";
    const z=12/gcd(n,12);return "找不到乘法逆元。例如 "+math("["+n+"]["+z+"]=[0]")+"，而这两个因子都非零。";
  });
  units.drag=x=>(x-19+1.5)/residueCell-.5;
  units.pick=name=>({n:Number(name)});
  units.actionText="左右拖动表上方的点，或点选上行的数。下行出现 1 时，它上方的乘数就是所选数的逆元。";
  const ideals=model("一个元素生成哪些倍数","在模十二的环中把生成元换一个，观察理想和商环。","生成元",0,11,4,(g,n)=>{
    const d=gcd(n,12),all=Array.from({length:12},(_,i)=>i),hit=all.filter(v=>v%d===0);
    note(g,39,"生成理想中出现的余数");tiles(g,all,v=>hit.includes(v),20,65,480);
    label(g,260,151,"("+n+")=\\{"+hit.join(",")+"\\}");
    label(g,260,204,"R/("+n+")\\cong\\mathbb Z/"+d+"\\mathbb Z");
    if(d===1)return "理想包含单位元，等于全环，故不是素理想或极大理想。";
    return "商环有 "+math(d)+" 个元素。"+([2,3].includes(d)?"商环是域，这个理想既是极大理想也是素理想。":"商环有零因子，所以这个理想不是素理想，也不是极大理想。");
  });
  const euclideanFirst={key:"first",label:"第一个整数",min:1,max:99,step:1,start:48};
  function euclideanInputs(g,first,second) {
    label(g,174,37,"a="+first);g.editor(123,13,102,35,"first","修改第一个整数");
    label(g,346,37,"b="+second);g.editor(295,13,102,35,"n","修改第二个整数");
  }
  const euclid=model("从带余除法读出公因数","分别点选两个整数，比较完整的余数下降过程。","第二个整数",1,99,18,(g,n,_choice,{first})=>{
    let a=first,b=n;
    const steps=[];
    while(b){const q=Math.floor(a/b),r=a%b;steps.push(a+"="+q+"\\cdot"+b+"+"+r);[a,b]=[b,r];}
    euclideanInputs(g,first,n);
    steps.forEach((line,i)=>label(g,260,70+i*Math.min(26,117/Math.max(1,steps.length-1)),line));
    label(g,260,222,"\\gcd("+first+","+n+")="+a,g.colors.teal);
    return "最后一个非零余数为 "+math(a)+"。因此整数理想 "+math("("+first+","+n+")=("+a+")")+"。最小公倍数的正代表为 "+math(first*n/a)+"。";
  });
  euclid.parameters=[euclideanFirst];
  const fractions=model("同时放大分子与分母","让两张分式卡片表示同一个局部化元素。","放大指数",0,6,2,(g,n)=>{
    const p=2**n;
    label(g,125,82,"\\frac{3}{2}");label(g,395,82,"\\frac{"+(3*p)+"}{"+(2*p)+"}");
    g.path([[168,70],[345,70]],g.colors.teal);label(g,260,47,"\\times\\frac{2^{"+n+"}}{2^{"+n+"}}");
    label(g,260,153,"3\\cdot"+(2*p)+"="+(3*p)+"\\cdot 2");
    return "在 "+math("\\mathbb Z[1/2]")+" 中这些分式属于同一个等价类。可用的分母是二的非负整数次幂。允许所有非零整数作分母才得到完整的有理数域。";
  });
  const factor=model("追踪整数的素因子","把每一个素因子作为独立的一块，比较分解。","整数",2,30,18,(g,n)=>{
    let rest=n;const factors=[];
    for(let p=2;p*p<=rest;p++){while(rest%p===0){factors.push(p);rest/=p;}}
    if(rest>1)factors.push(rest);
    label(g,260,51,n+"="+factors.join("\\cdot"));
    tiles(g,factors,()=>true,80,80,360);
    const v=factors.filter(p=>p===2).length;
    label(g,260,176,"v_2("+n+")="+v,g.colors.teal);
    return (factors.length===1?"这个正整数是素数。":"这个正整数有非平凡分解。")+"统一选取正的素数代表后，重排不会产生新的本质分解。";
  });
  const quadratic=model("在二次整数环中查看范数","高亮一个格点，读出相应代数整数与范数。","格点编号",0,14,8,(g,n)=>{
    const a=n%5-2,b=Math.floor(n/5)-1;
    for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)g.dot(260+60*i,98-39*j,i===a&&j===b?g.colors.accent:g.colors.muted,i===a&&j===b?7:3);
    label(g,260,180,"a="+a+",\\quad b="+b);
    label(g,260,211,"N(a+b\\sqrt{-5})=a^2+5b^2="+(a*a+5*b*b));
    return "格点代表 "+math("a+b\\sqrt{-5}")+" 的整数系数。范数无法取三，因为 "+math("b\\ne0")+" 时范数至少五，而整数平方不等于三。";
  });
  const gauss=model("哪些高斯整数是单位？","选一个格点，比较它与原点的距离平方。","格点编号",0,24,13,(g,n)=>{
    const a=n%5-2,b=Math.floor(n/5)-2,norm=a*a+b*b;
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)g.dot(260+38*i,100-32*j,a===i&&b===j?g.colors.teal:g.colors.muted, i===a&&j===b?7:3);
    label(g,260,213,"N("+a+(b<0?"":"+")+b+"i)="+norm);
    return norm===1?"这个高斯整数是单位，共轭给出它的逆。":"只有范数为一的四个格点是单位；当前格点的范数为 "+math(norm)+"。";
  });
  const field=model("四元域上的平方映射","沿连线观察哪些元素被平方固定，哪些元素互换。","元素编号",0,3,2,(g,n)=>{
    const v=["0","1","\\alpha","1+\\alpha"],sq=[0,1,3,2],x=i=>66+i*129;
    for(let i=0;i<4;i++){
      const col=i===n?g.colors.accent:g.colors.muted;
      label(g,x(i),48,v[i],col);label(g,x(i),174,v[i],i===sq[n]?g.colors.teal:g.colors.muted);
      g.line(x(i),65,x(sq[i]),139,col,i!==n);
    }
    label(g,260,218,"\\alpha^2+\\alpha+1=0");
    return "在 "+math("\\mathbb F_2[\\alpha]/(\\alpha^2+\\alpha+1)")+" 中，"+math("("+v[n]+")^2="+v[sq[n]])+"。"+(n<2?"当前元素属于二元素域，被平方映射固定。":"当前元素和它的平方是同一不可约二次多项式的两个根。");
  });
  const formal=model("截断后哪些系数已经稳定？","延长几何级数的截断，观察乘积中最先还未稳定的系数。","截断次数",0,8,3,(g,n)=>{
    const indices=Array.from({length:10},(_,i)=>i);
    note(g,32,"上行是次数，下行是乘积系数");
    tiles(g,indices,i=>i<=n,15,47,493);
    tiles(g,indices.map(i=>i===0?1:i===n+1?-1:0),(_,i)=>i<=n,15,106,493);
    label(g,260,195,"(1-x)\\sum_{j=0}^{"+n+"}x^j=1-x^{"+(n+1)+"}");
    return "乘积与 "+math(1)+" 在零次至 "+math(n)+" 次的系数相同。第 "+math(n+1)+" 次系数暂为 "+math(-1)+"，再添一项它就变为零并稳定。固定任何次数后都能这样验证形式幂级数恒等式。";
  });
  function binomial(n,i){let c=1;for(let j=1;j<=i;j++)c=c*(n-j+1)/j;return c;}
  const polynomial=model("读一个多项式的系数","增大二项式幂次，比较支撑、次数和最高次项。","幂次",0,6,3,(g,n)=>{
    const cs=Array.from({length:n+1},(_,i)=>binomial(n,i)),peak=Math.max(...cs),w=400/cs.length;
    label(g,260,32,"(1+x)^{"+n+"}");
    cs.forEach((v,i)=>{const xx=60+w*(i+.5),h=85*v/peak;
      g.rect(xx-w*.28,155-h,w*.56,h,i===n?g.colors.teal:g.colors.pale);
      label(g,xx,148-h,v);label(g,xx,185,"x^{"+i+"}");
    });
    return "非零系数出现在 "+math("0\\le i\\le "+n)+" 的所有次数上。次数为 "+math(n)+"，首项系数是 "+math(1)+"。再乘 "+math("1+x")+" 时，相邻的两个系数相加。";
  });
  const multi=model("按指数定位二元单项式","改变总次数，观察展开式支撑如何落在一条斜线上。","总次数",1,5,3,(g,n)=>{
    const X=i=>147+41*i,Y=j=>177-25*j;
    for(let i=0;i<=5;i++)for(let j=0;j<=5;j++)g.dot(X(i),Y(j),i+j===n?g.colors.accent:g.colors.muted,i+j===n?6:2);
    for(let i=0;i<=5;i++){label(g,X(i),199,i);label(g,122,Y(i)+4,i);}
    label(g,389,183,"i");label(g,145,27,"j");
    return "每个高亮点 "+math("(i,j)")+" 都对应 "+math("(x+y)^{"+n+"}")+" 中的单项式 "+math("x^iy^j")+"，满足 "+math("i+j="+n)+"，其系数为 "+math("\\binom{"+n+"}{i}")+"。";
  });
  const content=model("分离系数的共同因子","对相同的本原多项式换一个整数倍。","正整数倍",1,8,3,(g,n)=>{
    label(g,260,47,"f="+(2*n)+"x^2+"+(3*n)+"x+"+n);
    tiles(g,[n,3*n,2*n],()=>true,95,68,330);
    label(g,260,155,"\\operatorname{cont}(f)=\\gcd("+n+","+(3*n)+","+(2*n)+")="+n);
    label(g,260,206,"f/"+n+"=2x^2+3x+1");
    return "统一选择正的容量。除去 "+math(n)+" 后，系数的最大公因数为一。所得本原多项式仍可分解为 "+math("(2x+1)(x+1)")+"。";
  });
  const linear=model("两个向量张成多大空间？","拖动第二个向量的纵坐标，看它何时落在第一个向量的直线上。","第二个纵坐标",0,4,2,(g,n)=>{
    const o=[160,166],p=[218,137],q=[276,166-n*29];
    g.line(80,166,436,166,g.colors.muted);g.line(160,193,160,23,g.colors.muted);
    g.line(115,188,411,40,g.colors.muted,true);
    g.path([o,p],g.colors.accent,3);g.path([o,q],g.colors.teal,3);
    g.dot(...p,g.colors.accent,5);g.dot(...q,g.colors.teal,6);
    label(g,185,119,"u");label(g,296,q[1]+9,"v");
    label(g,260,216,"u=(1,1),\\quad v=(2,"+n+"),\\quad\\det(u,v)="+(n-2));
    return n===2?"此时 "+math("v=2u")+"，两个向量线性相关，仅张成一个一维子空间。":"行列式非零，两个向量线性无关，构成 "+math("\\mathbb Q^2")+" 的一组基。每个有理坐标向量都有唯一的线性组合表达。";
  });
  const extension=model("平方根的幂需要多少个基向量？","把平方根的各次幂化成有理数与平方根的线性组合。","幂次",0,9,3,(g,n)=>{
    const a=n%2===0?2**(n/2):0,b=n%2?2**((n-1)/2):0;
    label(g,260,47,"\\alpha=\\sqrt{2},\\quad \\alpha^2=2");
    note(g,94,"在有理基上的坐标");tiles(g,[a,b],(_,i)=>i===n%2,145,110,230);
    label(g,260,202,"\\alpha^{"+n+"}="+a+"+"+b+"\\alpha");
    return "关系 "+math("\\alpha^2=2")+" 把高次幂化回 "+math("1,\\alpha")+" 的有理张成。"+math("x^2-2")+" 在有理数域上无根，因此它是最小多项式，扩张次数恰好为二。";
  });
  const rational=model("同一有理函数的两种分式","移动取值点，观察代表式分母为零的情形。","取值点",-2,4,2,(g,n)=>{
    label(g,260,50,"f=\\frac{(x-2)(x+1)}{x-2}=\\frac{x+1}{1}");
    g.line(85,115,435,115,g.colors.muted);for(let i=-2;i<=4;i++){let x=95+(i+2)*55;g.dot(x,115,i===n?g.colors.accent:g.colors.muted,i===n?7:3);label(g,x,150,i);}
    label(g,260,205,"x="+n+",\\quad x+1="+(n+1));
    return n===2?"在给定点，左侧代表式分母为零，不能直接代入。既约代表式的值为 "+math(3)+"。两个分式作为有理函数仍然相等。":"两个代表式都可以在此处代入，均得 "+math(n+1)+"。它们作为分式域元素相等，由交叉相乘得到多项式恒等式。";
  });
  const derivative=model("特征三中的形式导数","对单项式逐次求一阶导数，检查系数何时消失。","单项式次数",1,9,3,(g,n)=>{
    label(g,260,56,"f(x)=x^{"+n+"}");
    tiles(g,Array.from({length:n},()=>1),()=>true,65,83,390);
    label(g,260,180,"f'(x)="+(n%3===0?"0":n%3+"x^{"+(n-1)+"}"));
    return "形式求导的系数为 "+math(n)+" 在 "+math("\\mathbb F_3")+" 中的像，即 "+math(n%3)+"。"+(n%3===0?"虽有正次数，导数却是零。":"当前导数非零。")+(n>=2?"原多项式的零点零是重根。":"原多项式的零点零是单根。");
  });
  const product=model("逐坐标计算直积","同时看一个整数在两个小环中的像。","整数代表",0,5,4,(g,n)=>{
    for(let a=0;a<2;a++)for(let b=0;b<3;b++){
      const x=160+95*b,y=76+54*a,on=n%2===a&&n%3===b;
      g.dot(x,y,on?g.colors.accent:g.colors.muted,on?7:3);
      label(g,x,y+24,"("+a+","+b+")");
    }
    label(g,260,211,"["+n+"]_6\\longmapsto(["+(n%2)+"]_2,["+(n%3)+"]_3)");
    return "逐次加一时，两个坐标各自循环。六个参数值给出六个不同的有序对。这一对应同时保持逐坐标加法、乘法和单位元。";
  });
  const powers=model("检查模七非零类的连乘轨道","选一个底数，读它回到一所需的最小正指数。","底数",1,6,3,(g,n)=>{
    const orbit=[];let x=1;do{x=x*n%7;orbit.push(x);}while(x!==1);
    note(g,48,"依次列出各正次幂");tiles(g,orbit,(_,i)=>i===orbit.length-1,60,78,400);
    label(g,260,171,n+"^{"+orbit.length+"}\\equiv 1\\pmod 7");
    return "乘法阶为 "+math(orbit.length)+"，整除 "+math("\\varphi(7)=6")+"，所以 "+math(n+"^6\\equiv1\\pmod 7")+"。"+(orbit.length===6?"所有非零剩余类均被走到，该数是模七的原根。":"没有走遍全部非零类，该数不是模七的原根。");
  });
  const wilson=model("把模七的阶乘逐项累乘","查看各项与其逆元如何抵消。","阶乘上限",1,6,6,(g,n)=>{
    const xs=Array.from({length:n},(_,i)=>i+1),r=xs.reduce((a,b)=>a*b%7,1);
    tiles(g,xs,v=>v===1||v===6,55,69,410);label(g,260,155,n+"!\\equiv"+r+"\\pmod{7}");
    return n===6?"逆元配对为 "+math("2\\cdot4\\equiv3\\cdot5\\equiv1\\pmod7")+"。剩下两个自逆元 "+math("1,-1")+"，故完整的乘积是 "+math("-1")+"。":"目前是部分乘积。威尔逊定理讨论的是从一到 "+math("7-1")+" 的完整乘积。";
  });
  const isomorphisms=model("沿两层商映射寻找同一条纤维","在模十二、模六、模三三层同步追踪同一个整数。","代表元",0,11,4,(g,n)=>{
    [12,6,3].forEach((m,i)=>{
      const all=Array.from({length:m},(_,k)=>k);
      g.text(15,37+66*i,math("\\mathbb Z/"+m),"start");
      tiles(g,all,v=>v===n%m,81,13+i*66,422);
    });
    label(g,260,223,"["+n+"]_{12}\\longmapsto["+(n%6)+"]_6\\longmapsto["+(n%3)+"]_3");
    return "直接取模三与连续两次取商所得的像相同。第一步的核是 "+math("\\{0,6\\}")+"，复合映射的核是 "+math("\\{0,3,6,9\\}")+"。后者在模六中的像为 "+math("\\{0,3\\}")+"，再对它取商得到模三。";
  });
  const secondIso=model("子群投影后哪些元素合并？","将模十二的偶数子群投到模三，对照核与交。","偶数代表的半值",0,5,2,(g,n)=>{
    const h=2*n,r=h%3;
    note(g,30,"偶数子群中的原像");tiles(g,[0,2,4,6,8,10],v=>v%3===r,72,49,376);
    note(g,126,"模三中的像");tiles(g,[0,1,2],v=>v===r,145,145,230);
    return "取 "+math("H=(2),\\ K=(3)\\subset\\mathbb Z/12\\mathbb Z")+"。投影限制到偶数子群后，核为 "+math("H\\cap K=\\{0,6\\}")+"。偶数覆盖模三的全部余数，故 "+math("H/(H\\cap K)\\cong(H+K)/K")+"，两边均有三个元素。";
  });
  const idealOps=model("比较两个整数理想的和与积","固定第一个生成元，看第二个生成元何时与它互素。","第二个生成元",1,12,9,(g,n)=>{
    const d=gcd(6,n);label(g,260,47,"I=(6),\\qquad J=("+n+")");
    label(g,260,104,"I+J=(\\gcd(6,"+n+"))=("+d+")");
    label(g,260,159,"IJ=("+6*n+"),\\qquad I\\cap J=("+6*n/d+")");
    return d===1?"理想的和是整个整数环，两理想互素。此时积等于交。":"理想的和是真理想，因两个生成元都被 "+math(d)+" 整除。乘积包含在交中，在这个整数例子中是严格包含。";
  });
  const localization=model("哪些分母可在素理想处倒置？","在整数环的素理想 "+math("(2)")+" 处观察分母。","候选分母",1,12,5,(g,n)=>{
    note(g,41,"奇数恰是理想补集");tiles(g,Array.from({length:12},(_,i)=>i+1),i=>i%2===1,20,65,480);
    label(g,260,162,"\\frac{1}{"+n+"}\\ "+(n%2?"\\in":"\\notin")+"\\ \\mathbb Z_{(2)}");
    return n%2?"分母是奇数，属于乘法子集 "+math("\\mathbb Z\\setminus(2)")+"，因此可以在该局部化中作分母。":"这个分母是偶数，且分子为一，无法约去因子二。它的倒数不能由奇分母整分式表示。";
  });
  const klein=model("四元群中反复相加","选四个有序对之一，计算它与自身之和。","元素编号",0,3,2,(g,n)=>{
    const a=n%2,b=Math.floor(n/2),xs=["(0,0)","(1,0)","(0,1)","(1,1)"];
    tiles(g,xs,(_,i)=>i===n,52,69,416);
    label(g,260,165,xs[n]+"+"+xs[n]+"=(0,0)");
    return n===0?"零元的阶是一。":"两个坐标分别模二相加。当前元素非零且加两次回到零，阶为二。三个非零元都如此，所以这个四元群不循环。";
  });
  const characteristic=model("重复加一何时归零？","比较模数与单位元的加法阶。","模数",1,10,5,(g,n)=>{
    const all=Array.from({length:n},(_,i)=>i);cycle(g,n,all,all.map(i=>[i,(i+1)%n]));
    return n===1?"模一的环只有零元，加法零元与乘法单位元相同。其特征是一，它不是域。":"在 "+math("\\mathbb Z/"+n+"\\mathbb Z")+" 中："+math(n+"\\cdot1=0")+"，更小的正整数倍都非零。"+([2,3,5,7].includes(n)?"该模数为素数，所以这个环是域。":"该模数是合数，所以这个环有非零零因子。");
  });
  const rooted=model("在单位圆上读出旋转的阶","选十二次单位根，追踪其正整数次幂。","辐角的十二分数",0,11,3,(g,n)=>{
    const orbit=[];let k=0;do{orbit.push(k);k=(k+n)%12;}while(k);
    cycle(g,12,orbit,orbit.map((i,j)=>[i,orbit[(j+1)%orbit.length]]));
    return "图上的编号 "+math("j")+" 对应单位根 "+math("e^{2\\pi i j/12}")+"。当前单位根的乘法阶为 "+math(orbit.length)+"，即回到顶点零的最小正步数。";
  });
  const noether=model("逐次向整数理想添加生成元","从由三十二生成的理想出发，反复加入较小的二次幂。","追加次数",0,7,2,(g,n)=>{
    const d=2**Math.max(0,5-n);
    tiles(g,[32,16,8,4,2,1],v=>v===d,48,58,424);
    label(g,260,166,"I_{"+n+"}=("+d+")");
    return n>=5?"链已到达整个整数环，再加入任意整数都无法扩大。":"本次理想由 "+math(d)+" 生成。下一步加入 "+math(d/2)+"，理想严格扩大。图展示一条具体升链，一般的升链条件还需对任意升链证明。";
  });
  const matrixAdd=model("一个矩阵的加法逆元","同一位置上读出两个矩阵的相反数。","左上元素",-3,3,2,(g,n)=>{
    label(g,260,57,"A=\\begin{pmatrix}"+n+"&1\\\\0&-1\\end{pmatrix}");
    label(g,260,123,"-A=\\begin{pmatrix}"+(-n)+"&-1\\\\0&1\\end{pmatrix}");
    label(g,260,194,"A+(-A)=0");
    return "矩阵逐项相加，四个位置上的值都抵消。零矩阵在矩阵加法群中是单位元。";
  });
  const trivial=model("只含一个元素的群运算","反复作用于唯一元素，查看轨道。","乘法次数",0,5,2,(g,n)=>{
    label(g,260,56,"G=\\{e\\}");
    g.dot(260,104,g.colors.accent,8);
    label(g,260,172,"e^{"+n+"}=e");
    return "空积与任何正次幂都是唯一的群元素。它是单位元，也是自己的逆元。";
  });
  const translation=model("左乘如何给出置换","在模四加法群中给每个输入加上同一个余数。","平移量",0,3,1,(g,n)=>{
    for(let i=0;i<4;i++){
      const xx=85+i*116,yy=85+((i+n)%4)*116;
      label(g,xx,44,i);g.line(xx,60,yy,150,i===0?g.colors.accent:g.colors.muted);
      label(g,xx,180,i);
    }
    return "本次左平移 "+math("x\\mapsto x+"+n)+" 的逆是加 "+math(residue(-n,4))+"。只有零平移固定零，所以在这个左正则作用中，零的稳定化子是平凡子群。";
  });
  const subgroup=model("把一个子群的指示灯移到陪集","模十二的全部代表元按模三结果分层。","代表元",0,11,2,(g,n)=>{
    const r=n%3;
    for(let i=0;i<3;i++){
      const values=[i,i+3,i+6,i+9];tiles(g,values,()=>i===r,100,20+i*58,320);
    }
    label(g,260,220,"[G:H]=12/4=3");
    return "四个元素的子群 "+math("H=\\{0,3,6,9\\}")+" 产生三个互不相交的陪集。所选代表 "+math(n)+" 所在行是 "+math(n+"+H")+"。在这个阿贝尔群中它也是右陪集。";
  });
  const fieldTwo=model("用两个元素完成加法与乘法","查看一个输入怎样作用于二元域中的每个元素。","固定输入",0,1,1,(g,n)=>{
    label(g,260,40,"a="+n+"\\in\\mathbb F_2");
    g.text(40,94,"加","start");tiles(g,[n,(n+1)%2],()=>true,114,69,310);
    g.text(40,152,"乘","start");tiles(g,[0,n],()=>true,114,128,310);
    return "每行从左到右依次与零、一运算。二元域中 "+math("1+1=0")+"。其非零元素只有一，它也是自己的乘法逆元。";
  });
  const signedPowers=model("沿同一轮换正走或倒走","从零开始，每个正步骤加五，每个负步骤减五。","有符号指数",-5,5,-2,(g,n)=>{
    const step=n<0?-5:5;
    const visited=Array.from({length:Math.abs(n)+1},(_,i)=>residue(i*step,12));
    const end=visited[visited.length-1];
    cycle(g,12,[end],visited.slice(1).map((v,i)=>[visited[i],v]));
    return "在模十二加法群中，整数倍 "+math(n+"\\cdot[5]=["+end+"]")+"。"+(n<0?"负次数表示先取逆元。这里一步使用加法逆元 "+math("[-5]=[7]")+"。":n===0?"零次对应群的单位元，即加法零元。":"正次数表示重复作同一群运算。");
  });
  const associates=model("整数中的相伴关系","在整数轴上移动，查看相伴类的两个符号代表。","整数",-9,9,-4,(g,n)=>{
    const all=Array.from({length:19},(_,i)=>i-9),x=k=>260+23*k;
    g.line(45,106,475,106);
    all.forEach(k=>{let on=Math.abs(k)===Math.abs(n);g.dot(x(k),106,on?g.colors.accent:g.colors.muted,on?6:2);if(on||k===0)label(g,x(k),139,k);});
    label(g,260,201,"("+n+")=("+(-n)+")");
    if(n===0)return "两个零当然生成同一零理想。按本讲义约定，相伴关系只对非零元素定义，所以这个位置不在本条定义的范围内。";
    return "整数环的单位为 "+math("\\pm1")+"，所以与 "+math(n)+" 相伴的正负代表生成同一主理想。这两个不同的整数彼此整除。";
  });
  const subfield=model("添加一个元素后生成哪个子域？","在四元域中选取一个元素，查看从素域出发所得的闭包。","添加的元素编号",0,3,2,(g,n)=>{
    const v=["0","1","\\alpha","1+\\alpha"],inside=n<=1?[0,1]:[0,1,2,3];
    note(g,33,"点选要添加的元素");tiles(g,v,(_,i)=>inside.includes(i),57,55,406);
    v.forEach((_,i)=>{
      const x=57+i*101.5;
      if(i===n)g.line(x+4,97,x+94,97,g.colors.warn);
      g.hotspot(x,55,98,38,String(i),["添加零","添加一","添加 α","添加一加 α"][i]);
    });
    label(g,260,145,"\\alpha^2=1+\\alpha");
    label(g,260,197,"\\mathbb F_2("+v[n]+")="+(n<=1?"\\mathbb F_2":"\\mathbb F_4"));
    return n<=1?"选取的元素已在素域中，加法、乘法与对非零元取逆都不会把它们带出素域。":"由于 "+math("\\alpha+(1+\\alpha)=1")+"，添加任意一个素域之外的元素就能得到另一个。生成子域因此是整个四元域。这里它也等于包含单位元的生成子环。";
  });
  subfield.pick=key=>({n:Number(key)});
  const modular=model("同余把整数分成哪些类？","在整数数轴上选择代表，追踪所有同模四的点。","代表元",-4,8,3,(g,n)=>{
    const all=Array.from({length:17},(_,i)=>i-6),x=i=>36+28*i;
    g.line(24,106,496,106);
    all.forEach((k,i)=>{const same=residue(k-n,4)===0;g.dot(x(i),106,same?g.colors.accent:g.colors.muted,k===n?8:same?5:2);if(same||k===0)label(g,x(i),140,k);});
    label(g,260,200,"["+n+"]_4=["+residue(n,4)+"]_4");
    return "两点的差能被 "+math(4)+" 整除时同余。高亮点是同一个同余类在当前窗口中的代表，这个类还向两侧无限延伸。";
  });
  const totient=model("从一列整数中数出单位","选择模数，将所有和模数互素的代表标出来。","模数",2,14,12,(g,n)=>{
    const values=Array.from({length:n},(_,i)=>i+1),units=values.filter(k=>gcd(k,n)===1);
    tiles(g,values,k=>units.includes(k),18,67,484);
    label(g,260,168,"\\varphi("+n+")="+units.length);
    return "每个高亮的类都恰有一个乘法逆元，未标出的类都没有。因此单位群的元素个数是 "+math(units.length)+"。";
  });
  const orbitStabilizer=model("用重排计算子集的轨道与稳定化子","选择三元素集合的一个子集，再由六个置换计算像。","子集掩码",0,7,1,(g,n)=>{
    const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
    const mask=k=>k.toString(2).padStart(3,"0");
    const images=perms.map(p=>{let k=0;p.forEach((v,i)=>{if(n&(1<<i))k|=1<<v;});return k;});
    const orbit=new Set(images),stab=images.filter(k=>k===n).length,all=Array.from({length:8},(_,i)=>mask(i));
    note(g,33,"高亮其轨道内的全部子集");tiles(g,all,(_,i)=>orbit.has(i),30,55,460);
    label(g,260,151,"s="+mask(n)+",\\quad|\\operatorname{Orb}(s)|="+orbit.size);
    label(g,260,203,"|S_3|="+orbit.size+"\\cdot"+stab);
    return "三个二进制位表示三个元素是否入选，置换重排这些位。实际逐一计算六个置换，其中 "+math(stab)+" 个保持原子集不动，共得到 "+math(orbit.size)+" 个不同的像。";
  });
  const bezout=model("从公因数恢复整数线性组合","在图里修改两个正整数，用扩展欧几里得算法找到一对系数。","第二个整数",1,99,18,(g,n,_choice,{first})=>{
    let a=first,b=n,u=1,v=0,r=0,s=1;
    while(b){const k=Math.floor(a/b);[a,b]=[b,a-k*b];[u,r]=[r,u-k*r];[v,s]=[s,v-k*s];}
    euclideanInputs(g,first,n);
    label(g,260,96,"\\gcd("+first+","+n+")="+a);
    label(g,260,151,first+"\\cdot("+u+")+"+n+"\\cdot("+v+")="+a);
    label(g,260,205,first+"\\mathbb Z+"+n+"\\mathbb Z="+a+"\\mathbb Z");
    return "所示整数系数给出一份裴蜀见证。乘以任意整数便可得到公因数的任意倍数；而任一线性组合都被这个公因数整除。";
  });
  bezout.parameters=[euclideanFirst];
  const eisenstein=model("逐条检验艾森斯坦条件","只改常数项，检查素数二能否判定多项式不可约。","常数项",1,15,2,(g,n)=>{
    label(g,260,41,"f(x)=x^3+4x+"+n+",\\quad p=2");
    label(g,260,91,"2\\nmid1,\\qquad 2\\mid0,\\qquad 2\\mid4");
    label(g,260,139,"2"+(n%2?"\\nmid":"\\mid")+n+",\\qquad 4"+(n%4?"\\nmid":"\\mid")+n);
    return n%4===2?"三项要求全部成立。艾森斯坦判别法给出该多项式在有理数域上不可约。":"常数项"+(n%2?"没有被二整除":"已经被四整除")+"，因此素数二不能给出这个判别。还需要其他方式判断可约性。";
  });
  const reducible=model("能否拆成两个非单位因子？","选正整数，检验讲义定义与通常的不可约元约定。","待分解的整数",1,24,1,(g,n)=>{
    const divisors=[];for(let k=2;k*k<=n;k++)if(n%k===0)divisors.push(k);
    label(g,260,48,"x="+n);note(g,92,"两个正的非单位因子");
    if(divisors.length){const d=divisors[0];label(g,260,150,n+"="+d+"\\cdot"+(n/d));}
    else note(g,150,"没有这样的分解");
    if(n===1)return "整数一是单位，不能分成两个非单位之积。按本讲义约定，它列在不可约一侧；通常的不可约元定义排除单位。";
    return divisors.length?"已经找到两个非单位因子，所选整数可约。":"所选整数是素数。它不是单位，每个分解都含单位，满足这里和通常约定的不可约条件。";
  });
  const numberGroups=model("加法与乘法怎样取逆","在有理数中选择一个整数，再比较两种运算。","所选整数",-4,4,2,(g,n)=>{
    const x=k=>260+45*k;
    g.line(52,92,467,92);
    for(let k=-4;k<=4;k++) {
      g.dot(x(k),92,k===n?g.colors.accent:k===-n?g.colors.teal:g.colors.muted,k===n||k===-n?6:2);
      label(g,x(k),120,k);
    }
    label(g,260,47,"("+n+")+("+-n+")=0");
    if(n===0){note(g,181,"零没有乘法逆元");return "在加法群中，零的逆仍是零。零与任一有理数相乘都是零，因此它不在非零有理数的乘法群中。";}
    const reciprocal=Math.abs(n)===1?String(n):(n<0?"-":"")+"\\frac{1}{"+Math.abs(n)+"}";
    label(g,260,183,"("+n+")\\cdot\\left("+reciprocal+"\\right)=1",g.colors.teal);
    return "加法取相反数，使和为零；乘法取非零有理数的倒数，使积为一。当所选整数的绝对值大于一时，这个倒数是非整数的有理数。";
  });
  const projection=model("选一项，查看整个投影原像","方格横坐标取模三，纵坐标取模二。选择第一坐标。","第一坐标",0,2,1,(g,n)=>{
    for(let a=0;a<3;a++) {
      const x=120+140*a;
      if(a===n)g.rect(x-43,34,86,114,g.colors.pale);
      for(let b=0;b<2;b++) {
        const y=61+59*b;
        label(g,x,y,"("+a+","+b+")",a===n?g.colors.accent:g.colors.muted);
      }
      g.line(x,155,x,172,a===n?g.colors.teal:g.colors.muted);
      label(g,x,198,a);
    }
    return "两点 "+math("("+n+",0),("+n+",1)")+" 共享第一坐标，故投影的每个纤维有两个元素。第一坐标为零的那一列是投影的核。";
  });
  const squareSymmetries=model("正方形的八个对称","依次比较四种旋转与四种反射，看编号顶点去了哪里。","变换编号",0,7,1,(g,n)=>{
    const mapped=i=>residue(n<4?i+n:n-4-i,4);
    function square(cx,after) {
      const pts=Array.from({length:4},(_,i)=>[cx+68*Math.sin(i*Math.PI/2),116-68*Math.cos(i*Math.PI/2)]);
      g.path(pts,g.colors.muted,2,true);
      for(let i=0;i<4;i++) {
        const [x,y]=pts[after?mapped(i):i];
        g.dot(x,y,i===0?g.colors.accent:g.colors.teal,i===0?7:4);
        label(g,cx+(x-cx)*1.26,116+(y-116)*1.26+5,i+1);
      }
    }
    square(130,false);square(385,true);
    return (n<4?"所选变换是顺时针旋转 "+math((90*n)+"^\\circ")+"。":"所选变换是反射。")+"顶点 "+math("1")+" 到 "+math(mapped(0)+1)+"，顶点 "+math("2")+" 到 "+math(mapped(1)+1)+"。相邻边和对角线的长度均保持。";
  });
  const evaluatePolynomial=model("在抛物线上读取多项式的像","选一个整数，读取函数值，并比较先分解再取值的结果。","代入值",-3,3,2,(g,n)=>{
    const x=a=>260+a*61,y=b=>167-14*b;
    g.line(x(-3.4),y(0),x(3.4),y(0),g.colors.muted);g.line(x(0),y(-2),x(0),y(9),g.colors.muted);
    const ps=Array.from({length:61},(_,i)=>{const a=-3+i/10;return [x(a),y(a*a-1)];});
    g.path(ps,g.colors.teal,2);
    g.line(x(n),y(0),x(n),y(n*n-1),g.colors.accent,true);g.dot(x(n),y(n*n-1),g.colors.accent,6);
    label(g,260,218,"f("+n+")=("+n+"-1)("+n+"+1)="+(n*n-1));
    return "代入 "+math("x="+n)+" 后，两因子的值是 "+math(n-1)+" 与 "+math(n+1)+"。它们的积等于抛物线 "+math("y=x^2-1")+" 在该点的纵坐标。";
  });
  const coefficientMap=model("把系数逐个映到剩余类","改变模数，比较多项式取模前后的三个系数。","模数",2,7,3,(g,n)=>{
    const cs=[2,4,6],target=cs.map(v=>v%n);
    for(let i=0;i<3;i++) {
      const x=118+i*143;
      label(g,x,39,"x^{"+i+"}");
      label(g,x,87,cs[i]);
      g.line(x,99,x,135,g.colors.muted);
      label(g,x,169,"\\overline{"+target[i]+"}",target[i]===0?g.colors.warn:g.colors.teal);
    }
    const degree=target.reduce((r,x,i)=>x!==0?i:r,-1);
    return "将 "+math("6x^2+4x+2")+" 的每个系数模 "+math(n)+"。"+(degree<0?"全部系数都变为零，结果是零多项式。":"取模后最高的非零系数在 "+math("x^{"+degree+"}")+" 项，次数为 "+math(degree)+"。");
  });
  const tower=model("把两层基相乘","选择四种基元素乘积，组成有理数域上的一组基。","基元素编号",1,4,2,(g,n)=>{
    const i=(n-1)%2,j=Math.floor((n-1)/2),v=[["1","\\sqrt2"],["i","i\\sqrt2"]];
    label(g,260,40,"\\mathbb Q\\ \\subset\\ \\mathbb Q(\\sqrt2)\\ \\subset\\ \\mathbb Q(\\sqrt2,i)");
    for(let b=0;b<2;b++)for(let a=0;a<2;a++) {
      const x=140+a*145,y=69+b*53;
      g.rect(x,y,99,43,i===a&&j===b?g.colors.pale:"#f2f2f7");label(g,x+50,y+29,v[b][a],i===a&&j===b?g.colors.accent:g.colors.muted);
    }
    return "选中的基元素是 "+math(v[j][i])+"。第一层基为 "+math("\\{1,\\sqrt2\\}")+"，第二层基为 "+math("\\{1,i\\}")+"。每层取一个再相乘，得到四个总基元素，故总扩张次数是四。";
  });
  const embedPermutation=model("怎样添上两个固定字母","切换三个字母上的置换，查看它在五个字母上的标准延拓。","置换编号",1,6,3,(g,n)=>{
    const perms=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];
    const p=[...perms[n-1],4,5],x=i=>65+97*(i-1);
    for(let i=1;i<=5;i++) {
      const color=i>3?g.colors.teal:g.colors.accent;
      label(g,x(i),42,i,color);label(g,x(i),193,i,color);
      g.line(x(i),60,x(p[i-1]),161,color);
    }
    return "前三个字母的像依次是 "+math(perms[n-1].join(","))+"。新添的 "+math("4,5")+" 始终各自固定。从前五个字母上的这个置换读回前三个字母的作用，就能还原原置换。";
  });
  const composePermutation=model("从右向左追踪置换乘积","选定一个输入，跟踪两次换位后的输出。","输入字母",1,3,2,(g,n)=>{
    const tau=[1,3,2],sigma=[2,1,3],x=i=>159+123*(i-1),k=tau[n-1],h=sigma[k-1];
    for(let i=1;i<=3;i++){
      g.line(x(i),58,x(tau[i-1]),107,i===n?g.colors.accent:g.colors.muted);
      g.line(x(i),129,x(sigma[i-1]),179,i===k?g.colors.accent:g.colors.muted);
    }
    [[44,n],[124,k],[203,h]].forEach(([y,sel])=>{for(let i=1;i<=3;i++)label(g,x(i),y,i,i===sel?g.colors.accent:g.colors.muted);});
    label(g,62,87,"(2\\,3)");label(g,62,160,"(1\\,2)");
    return "在 "+math("(1\\,2)(2\\,3)")+" 中，从右侧换位开始，所选字母的路径为 "+math(n+"\\mapsto"+k+"\\mapsto"+h)+"。";
  });
  const matrixUnits=model("两种顺序乘矩阵单位","依次选择单位矩阵项，比较它在指定矩阵左边或右边的乘积。","矩阵项编号",0,3,1,(g,n)=>{
    const i=Math.floor(n/2)+1,j=n%2+1;
    const left=j===2?"E_{"+i+"1}":"0",right=i===1?"E_{2"+j+"}":"0";
    label(g,260,48,"A=E_{"+i+j+"},\\qquad B=E_{21}");
    label(g,260,110,"AB="+left,g.colors.accent);label(g,260,166,"BA="+right,g.colors.teal);
    return "矩阵单位满足 "+math("E_{ij}E_{k\\ell}=\\delta_{jk}E_{i\\ell}")+"。只有中间两个下标相同时乘积才非零。两种次序"+(left===right?"在所选情形下相等。":"在所选情形下给出不同的矩阵。");
  });
  const dividePolynomial=model("除以一次因子时的余式","用不同的一次因子去除同一个二次多项式。","一次因子的根",-3,3,1,(g,n)=>{
    label(g,143,45,"f=x^2+1");
    label(g,364,45,"g=x-("+n+")");g.editor(291,21,146,38,"n","修改一次因子的根");
    label(g,260,104,"q=x+("+n+"),\\qquad r="+(n*n+1),g.colors.teal);
    label(g,260,168,"x^2+1=(x-("+n+"))(x+("+n+"))+"+(n*n+1));
    return "消去二次项和一次项后，剩下常数 "+math(n*n+1)+"。该常数也是 "+math("f("+n+")")+"，次数小于除式的次数一。";
  });
  const byKey=new Map();
  function assign(definition, keys) {
    keys.split(/\s+/).forEach(key=>byKey.set(key,definition));
  }
  assign(strings,"D1.1 D1.2 D1.3 D1.4 D1.5 D1.6 D1.7");
  assign(units,"D1.8 D1.38 D2.1 D2.2 D2.3 D2.18");
  assign(totient,"U8");
  assign(cyclic,"D1.9 D1.10 D1.13 D1.20 D1.21 D1.23 D1.24 D1.25 D1.26");
  assign(signedPowers,"D1.22");
  assign(matrices,"D1.11 D1.12");
  assign(cosets,"D1.14 D1.15 D1.16 D1.17 T1.2 D1.29 U5 D2.9 D2.11 D2.12 T2.1 D2.21");
  assign(modular,"D1.36 D1.37");
  assign(product,"D1.18 D1.19 D2.8");
  assign(subgroup,"D1.27 D1.28 T1.1 U4");
  assign(secondIso,"T1.3 T2.2");
  assign(isomorphisms,"T1.4 T2.3");
  assign(permutations,"D1.30 D1.31 D1.34 D5.1 D5.2");
  assign(inner,"D1.32 D1.33");
  assign(euclid,"D1.35 D2.25 D2.28 D2.30 D2.31 D2.32 D2.36");
  assign(powers,"T1.5 U19");
  assign(wilson,"T1.6");
  assign(field,"D2.4 D2.5 D4.1 D4.2 D4.7 D4.8 D4.23");
  assign(subfield,"D4.3 D4.4 D2.6 D2.7");
  assign(ideals,"D2.10 D2.13 D2.14 D2.19 D2.20");
  assign(idealOps,"D2.15 D2.16 D2.17");
  assign(fractions,"D2.22 D2.23 D2.24");
  assign(characteristic,"D2.26 D4.5 D4.6 U9");
  assign(factor,"D2.33 D2.35 U11");
  assign(reducible,"D2.27");
  assign(associates,"D2.29");
  assign(quadratic,"D2.34 D2.37");
  assign(fieldTwo,"D3.1");
  assign(polynomial,"D3.2 D3.4 D3.5 D3.6 U18");
  assign(formal,"D3.3 U14");
  assign(multi,"D3.7 D3.8 D3.9");
  assign(content,"D3.10");
  assign(linear,"D4.10 D4.11 D4.12 D4.13 D4.14 D4.15 D4.16 U15");
  assign(extension,"D4.9 D4.17 D4.18 D4.19 D4.20 D4.21 U16 U17");
  assign(rational,"D4.22");
  assign(derivative,"D4.24 U20");
  assign(trivial,"U1");
  assign(matrixAdd,"U2");
  assign(rooted,"U3");
  assign(translation,"U6");
  assign(klein,"U7");
  assign(localization,"U10");
  assign(noether,"U12");
  assign(gauss,"U13");
  assign(subgroup,"P1.32");
  assign(orbitStabilizer,"P1.47");
  assign(bezout,"L1.6");
  assign(powers,"P1.54");
  assign(product,"P2.24 P2.25");
  assign(factor,"P2.40");
  assign(content,"P3.10");
  assign(eisenstein,"P3.13");
  assign(strings,"U21");
  assign(numberGroups,"U22");
  assign(units,"U23");
  assign(projection,"U24");
  assign(inner,"U25 U27");
  assign(permutations,"U26");
  assign(squareSymmetries,"U28");
  assign(cosets,"U29 U30");
  assign(evaluatePolynomial,"U31");
  assign(coefficientMap,"U32");
  assign(subfield,"U33");
  assign(field,"U34");
  assign(tower,"U35");
  assign(embedPermutation,"U36 U39");
  assign(idealOps,"U37");
  assign(composePermutation,"U38");
  assign(matrixUnits,"U40");
  assign(dividePolynomial,"L3.3");
  const kinds={"定义":"D","定理":"T","命题":"P","引理":"L"};
  window.AtlasModels.byBook.abstract=(entry)=>{
    const key=entry.number
      ? kinds[entry.kind]+entry.number
      : "U"+entry.id.split("-").pop();
    return byKey.get(key);
  };
})();

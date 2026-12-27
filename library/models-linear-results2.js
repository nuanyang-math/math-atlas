(() => {
  "use strict";
  const previous = window.AtlasModels.byBook.linear;
  const tex = value => "\\(" + value + "\\)";
  const model = (title,prompt,parameter,min,max,start,draw) => ({title,prompt,parameter,min,max,start,step:1,draw});
  const power = (base,k) => k===0?"1":k===1?base:base+"^{"+k+"}";
  function rows(g,items) {
    const gap=Math.min(52,178/items.length);
    items.forEach(([label,value],i)=>{
      const y=44+gap*i;
      g.rect(25,y-18,468,gap-6,i%2===0?g.colors.pale:"#f7f8fb");
      g.text(43,y+5,label,"start",g.colors.ink);
      g.text(473,y+5,tex(value),"end",i===items.length-1?g.colors.teal:g.colors.accent);
    });
  }
  const degree=model("改变首项系数，追踪次数","把系数从负调到正，比较多项式相乘和相加时最高次数来自哪里。","一次项系数",-2,2,1,(g,t)=>{
    const top=t===0?0:1, degProduct=2+top, degSum=t===-1?0:1;
    rows(g,[["第一个多项式","f=x^2+1"],["第二个多项式","g="+t+"x+1"],["乘积次数","\\deg(fg)=2+"+top+"="+degProduct],["与一次式相加","\\deg(g+x)="+degSum]]);
    return "当 "+tex("t="+t)+" 时，"+tex("g=tx+1")+" 的次数为 "+tex(top)+"，乘积次数等于两次数之和。"+(t===-1?"此时另一次加法中一次项恰好抵消，和是常数一。":"在另一次加法中，一次项系数为 "+tex(t+1)+"。");
  });
  const divisors=model("逐层拆开三个多项式的因子","固定一个一次因式，改变它在第二个多项式中的重数，比较两个积、最大公因式和最小公倍式。","第二个重数",0,4,1,(g,n)=>{
    const list=[["第一个式子",2],["第二个式子",n],["最大公因式",Math.min(2,n)],["最小公倍式",Math.max(2,n)]];
    list.forEach(([label,k],i)=>{const y=43+46*i;g.text(23,y,label,"start");for(let j=0;j<k;j++)g.rect(144+j*39,y-16,28,23,i<2?g.colors.accent:g.colors.teal);g.text(464,y,tex(power("(x-1)",k)),"end");});
    return tex("f=(x-1)^2,\\ g=(x-1)^{"+n+"}")+"。公因式的指数取小值 "+tex(Math.min(2,n))+"；公倍式取大值 "+tex(Math.max(2,n))+"。两指数之和与原乘积次数同为 "+tex(n+2)+"。";
  });
  const coprime=model("把两个一次因子的根移到一起","比较两个各自整除同一多项式的因式；观察它们的乘积是否仍能整除，以及除去最大公因式后还剩什么。","第二个根",-2,2,-1,(g,t)=>{
    const same=t===1, lin=t===0?"x":t<0?"x+"+(-t):"x-"+t;
    rows(g,[["两个因子","u=x-1,\\quad v="+lin],["最小公倍式",same?"h=x-1":"h=(x-1)("+lin+")"],["共同部分",same?"\\gcd(u,v)=x-1":"\\gcd(u,v)=1"],["去除共同部分",same?"u/d=v/d=1":"u/d=x-1,\\quad v/d="+lin]]);
    return same?"两根重合。两个因子分别整除 "+tex("h=x-1")+"，它们的乘积却不整除它。":"两根不同，两个因式互素，最小公倍式就是它们的乘积。若 "+tex("u\\mid vq")+"，结论是 "+tex("u\\mid q")+"。";
  });
  const primitive=model("模一个素数检查本原乘积","选择素数，逐项查看乘积系数的剩余类。只要有一项留下，乘积就不会在这个素数下全消失。","所选素数的序号",1,5,1,(g,k)=>{
    const p=[2,3,5,7,11][k-1];rows(g,[["模数","p="+p],["两个本原因式","(2x+1)(3x+2)"],["乘积","6x^2+7x+2"],["系数的余数","("+[6,7,2].map(a=>a%p).join(",")+")"]]);
    return "当前模 "+tex(p)+"，至少一个系数非零。一般地，两个本原多项式在每个素数下分别非零，域上的多项式环无零因子，故其乘积在每个素数下仍非零。";
  });
  const evaluation=model("在二维取值网格寻找非零点","固定第一坐标为二，移动第二坐标；比较两个多项式是否相等及公因子在哪些点可按数值消去。","第二坐标",-3,3,0,(g,t)=>{
    for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
      const x=125+30*i,y=119-25*j;
      g.dot(x,y,(i*i-j*j)===0?g.colors.warn:g.colors.pale,(i===2&&j===t)?8:3);
      if(i===2&&j===t)g.dot(x,y,g.colors.accent,4);
    }
    g.text(255,66,tex("F=(x-y)(x+y)"),"start");g.text(255,113,tex("(x,y)=(2,"+t+")"),"start");g.text(255,159,tex("F(2,"+t+")="+(4-t*t)),"start");
    return "橙点上两因子的乘积为零。当前取值 "+tex(4-t*t)+(4-t*t===0?" 是零，单看这一点不能判定形式多项式为零。":" 非零，足以说明这个多项式不恒等于零，也说明两个因子都是非零多项式。");
  });
  const samples=model("加上一个新的取值条件","用两个二次以下函数比较若干取样点。当第三个不同取样点加入，原先未区分的两式是否仍一致？","采样点数",1,3,1,(g,n)=>{
    const vals=[0,1,2]; const x=t=>67+148*t,y=t=>169-51*t;
    g.line(x(-.15),y(0),x(2.25),y(0),g.colors.teal);
    const coords=Array.from({length:51},(_,i)=>{const a=-.08+i*.044;return [x(a),y(a*(a-1))];});g.path(coords,g.colors.accent,2.8);
    for(const a of vals.slice(0,n)){g.dot(x(a),y(0),g.colors.teal,6);g.dot(x(a),y(a*(a-1)),g.colors.warn,4);g.text(x(a),193,tex(a));}
    return "两条曲线是 "+tex("f=0,\\ g=x(x-1)")+"。"+(n<3?"在所选 "+tex(n)+" 个点仍无法区分它们。":"第三个点给出 "+tex("f(2)=0,\\ g(2)=2")+"。若在三个不同点都同值，两个二次以下多项式必然恒等。");
  });
  const newton=model("用初等对称式逐项恢复根的幂和","固定两个根为一和二，递推幂和，再与直接乘方逐项比较。","幂次",1,7,2,(g,k)=>{
    const s=j=>1+2**j;
    rows(g,[["根的和与积","e_1=3,\\ e_2=2"],["上一幂和","s_{"+(k-1)+"}="+s(k-1)],["当前幂和","1^{"+k+"}+2^{"+k+"}="+s(k)],["递推核对",k===1?"s_1=e_1":k===2?"s_2=e_1s_1-2e_2":"s_{"+k+"}=3s_{"+(k-1)+"}-2s_{"+(k-2)+"}"]]);
    return "取 "+tex("f=(x-1)(x-2)")+"，对应导数除法 "+tex("x^{"+(k+1)+"}f'/f")+" 的多项式商从 "+tex("2x^{"+k+"}")+" 开始，常数项为本次幂和 "+tex(s(k))+"。";
  });
  const resultant=model("移动线性因子，观察结式","固定一个二次多项式，使一次因子的根穿过它的两个根，追踪结式是否为零。","一次因子的根",-3,3,0,(g,a)=>{
    const x=t=>254+t*65;g.line(x(-3.4),118,x(3.4),118,g.colors.muted);[-3,-2,-1,0,1,2,3].forEach(i=>g.text(x(i),150,tex(i)));
    [-1,1].forEach(z=>g.dot(x(z),118,g.colors.teal,8));g.line(x(a),69,x(a),111,g.colors.accent);g.dot(x(a),68,g.colors.accent,6);
    const r=a*a-1;g.text(255,202,tex("R(x^2-1,x-a)=a^2-1="+r));
    return tex("a="+a)+"。"+(r===0?"线性因子与固定二次式有共同根，这时结式为零，最大公因式非常数。":"线性因子的根与两个绿点均不同，结式非零，两个多项式互素。");
  });
  const spectralMap=model("对特征值施加同一个函数","在三个操作中选择一个，前后两行追踪同一条特征方向的伸缩系数。","函数编号",1,3,1,(g,k)=>{
    const rule=["x^2","x-2","1/x"][k-1], vals=[-2,1,2], out=vals.map(v=>k===1?v*v:k===2?v-2:1/v);
    vals.forEach((a,i)=>{const x=90+i*166;g.dot(x,64,g.colors.accent,7);g.line(x,72,x,149,g.colors.pale);g.dot(x,157,g.colors.teal,7);g.text(x,44,tex(a));g.text(x,188,tex(out[i]));});g.text(254,114,tex("h(x)="+rule));
    return "三列分别追踪三个特征向量。"+(k===3?"原矩阵可逆，逆矩阵在相同方向使用倒数。":k===1?"平方将两个不同的特征值映到同一个数四，需保留两份。":"平移矩阵算子为 "+tex("A-2I")+"，特征值二对应的方向现在被送为零。");
  });
  const annihilation=model("对同一若尔当块试验不同多项式","比较试验多项式在特征值处是否为零，以及它能否让整个矩阵变为零。","候选多项式编号",1,4,2,(g,k)=>{
    const polys=["1","x-1","(x-1)^2","(x-1)^2(x+1)"], sq=k>=3;
    rows(g,[["固定矩阵","J=I+N,\\quad N^2=0,\\quad N\\ne0"],["候选多项式","q="+polys[k-1]],["代入特征值","q(1)="+(k===1?1:0)],["代入矩阵","q(J)="+(k===1?"I":k===2?"N":"0")]]);
    return sq?"这个多项式也是零化多项式，能被极小多项式 "+tex("(x-1)^2")+" 整除。":k===2?"候选式在特征值一处为零，但在矩阵处得到非零幂零块，需要再增加一个因子。":"常数多项式一代入得到单位矩阵，在特征值一处也不为零。";
  });
  const block=model("改变若尔当链的长度","同一特征值有两个块。一块固定为一维，拖动另一块的链长，核对重数、极小多项式和对角化。","第一块的阶数",1,5,2,(g,n)=>{
    for(let j=0;j<n;j++){const x=60+78*j;g.dot(x,65,g.colors.accent,8);if(j)g.line(x-9,65,x-67,65,g.colors.accent);g.text(x,44,tex("e_"+(j+1)));}
    g.dot(60,123,g.colors.teal,8);g.text(91,128,"独立的一阶块","start");
    g.text(250,183,tex("\\chi_A="+power("(x-1)",n+1)+",\\quad m_A="+power("(x-1)",n)));
    return "块为 "+tex("J_{"+n+"}(1)\\oplus J_1(1)")+"。两条链贡献两维特征空间；特征值一的代数重数是 "+tex(n+1)+"。"+(n===1?"两块都是一阶，矩阵可对角化。":"第一块的非对角部分需要 "+tex(n)+" 次方才消失，因此该矩阵不能对角化。");
  });
  const eigenbasis=model("在两个特征方向之间移动向量","固定对角变换，改变候选向量的方向，观察它张成的子空间是否不变。","横向与竖向分量的分配",0,4,1,(g,n)=>{
    const a=(4-n)/4,b=n/4,x=v=>106+129*v,y=v=>190-73*v;
    g.line(32,y(0),476,y(0),g.colors.pale);g.line(x(0),23,x(0),208,g.colors.pale);
    g.line(x(0),y(0),x(a),y(b),g.colors.teal);g.dot(x(a),y(b),g.colors.teal,6);g.line(x(0),y(0),x(a),y(2*b),g.colors.accent);g.dot(x(a),y(2*b),g.colors.accent,5);
    g.text(332,62,tex("T=\\operatorname{diag}(1,2)"));g.text(332,114,tex("v=("+a+","+b+")"));
    return n===0||n===4?"输入落在一个特征空间中，像仍在原直线。两根坐标轴对应不同特征值，其直和张成平面。":"两坐标分量非零，在不同特征值下伸缩不同。像离开原直线，此直线不构成不变子空间。";
  });
  const equivalence=model("逐步化简多项式矩阵并核对不变因子","从具有单位差的两个对角元出发完成行列运算，观察一阶行列式因子和二阶行列式因子。","初等变换步数",0,4,0,(g,k)=>{
    const mats=[["x","0","0","x+1"],["x","0","x","x+1"],["x","-x","x","1"],["1","x","-x","x"],["1","0","0","x(x+1)"]];
    const labels=["原始对角阵","第二行加第一行","第二列减第一列","交换两行，再交换两列","用单位主元清空第一行与列"];
    const [a,b,c,d]=mats[k];rows(g,[["当前矩阵","\\begin{pmatrix}"+a+"&"+b+"\\\\"+c+"&"+d+"\\end{pmatrix}"],["一阶行列式因子","D_1=1"],["二阶行列式因子","D_2=x(x+1)"],["首一不变因子","1,\\ x(x+1)"]]);
    return labels[k]+"。"+(k===4?"已得到首一且相邻整除的对角法式。":"各步均为在多项式环上可逆的初等变换，两个行列式因子始终不变。");
  });
  const factors=model("由对角项提取因子并重排","改变同一不可约因式在第二个对角项中的指数，由各阶子式的最大公因式恢复法式。","第二对角项的指数",0,4,1,(g,n)=>{
    const lo=Math.min(2,n),hi=Math.max(2,n);
    rows(g,[["给定对角项","x^2,\\ "+power("x",n)],["行列式因子","D_1="+power("x",lo)+",\\quad D_2="+power("x",n+2)],["法式的两项",power("x",lo)+",\\ "+power("x",hi)],["非单位初等因子",n===0?"x^2":"x^2,\\ "+power("x",n)]]);
    return "阶数固定为二。交换两对角项不影响相抵类。最小指数 "+tex(lo)+" 给出一阶行列式因子；总指数 "+tex(n+2)+" 给出满阶行列式因子。";
  });
  const commute=model("沿第一算子的特征方向检验交换性","第一个算子沿坐标轴分别缩放。改变第二个算子的非对角项，检查交换性与公共特征向量。","第二个算子的非对角项",-2,2,0,(g,t)=>{
    rows(g,[["第一个算子","A=\\operatorname{diag}(1,2)"],["第二个算子","B=\\begin{pmatrix}3&"+t+"\\\\0&4\\end{pmatrix}"],["取同一输入","ABe_2=("+t+",8)"],["交换顺序","BAe_2=("+2*t+",8)"]]);
    return t===0?"两个对角阵交换，两条坐标轴组成公共特征向量基。":"两个矩阵各有两个不同特征值，各自均可对角化，但它们的交换子在第二基向量上非零，因此不能共用特征向量基。";
  });
  const division=model("左右提出同一个特征矩阵","固定两个通常不交换的数值矩阵，比较左右除法留下的常矩阵。","非对角系数",-2,2,1,(g,t)=>{
    rows(g,[["给定矩阵","B=\\operatorname{diag}(1,2),\\ C="+t+"E_{12}"],["被除式","M(\\lambda)=\\lambda C"],["左侧提出除式","R=BC="+t+"E_{12}"],["右侧提出除式","T=CB="+2*t+"E_{12}"]]);
    return "在第一种展开 "+tex("M=(\\lambda I-B)C+BC")+" 中，余项次序为 "+tex("BC")+"。另一种展开把除式放在右边，所以余项为 "+tex("CB")+"。";
  });
  const cancel=model("比较恒等与在公因子零点同值","移动输入，比较两个乘积的值，以及仅凭这一点能否确定被乘多项式相同。","输入值",-2,3,1,(g,n)=>{
    const x=t=>253+67*t,y=t=>158-19*t;g.line(75,y(0),477,y(0),g.colors.muted);
    const path=fn=>Array.from({length:61},(_,i)=>{const t=-2+i/12;return [x(t),y(fn(t))];});
    g.path(path(t=>(t-1)*t),g.colors.teal,2.3);g.path(path(t=>(t-1)*(t+1)),g.colors.accent,2.3);
    g.dot(x(n),y((n-1)*n),g.colors.teal,5);g.dot(x(n),y((n-1)*(n+1)),g.colors.accent,4);
    return "比较 "+tex("(x-1)x")+" 与 "+tex("(x-1)(x+1)")+"。"+(n===1?"当前两积恰好同为零，虽然两个被乘式不同。一点同值不构成恒等。":"两积在当前点的差为 "+tex(1-n)+"，说明它们不恒等。非零公因子乘在两侧，只有原式恒等才能得到乘积恒等。");
  });
  const leading=model("沿字典序寻找乘积首项","改变第二个变元的幂，比较总次数最高项和字典序首项。","第二个变元的幂",1,6,3,(g,n)=>{
    rows(g,[["两多项式","f=x+y^{"+n+"},\\quad g=xy+1"],["字典序","x\\succ y"],["两首项之积","x\\cdot xy=x^2y"],["展开后的各项","x^2y+x+xy^{"+(n+1)+"}+y^{"+n+"}"]]);
    return "不论 "+tex("n="+n)+" 如何改变，首项始终为 "+tex("x^2y")+"，因为其 "+tex("x")+" 指数是唯一最大的。总次数最多的项则还要比较两变量指数之和。";
  });
  const squarefree=model("剥离因子的额外重数","改变零根的重数，通过导数和最大公因式保留每个根恰好一份。","零根的重数",1,6,3,(g,n)=>{
    rows(g,[["多项式","f="+power("x",n)+"(x-1)^2"],["它与导数的公因式","d="+power("x",n-1)+"(x-1)"],["除去重复部分","f/d=x(x-1)"],["保留下来的不同根","0,\\ 1"]]);
    return "原式中零根出现 "+tex(n)+" 次，一出现两次。导数使每种重复因子的指数降低一，故商在两个原根上都只有一重。";
  });
  const companion=model("为首一二次式生成友矩阵","改变常数项，把友矩阵作用两次，查看原多项式如何零化它，同时读出不变因子。","常数项",-3,3,1,(g,a)=>{
    rows(g,[["首一多项式","f=x^2+"+(a<0?"("+a+")":a)],["相应友矩阵","F=\\begin{pmatrix}0&1\\\\"+(-a)+"&0\\end{pmatrix}"],["作用两次","F^2="+(-a)+"I"],["不变因子","1,\\ f"]]);
    return "矩阵 "+tex("F")+" 含有恒为一的非对角项，不是纯量阵。"+tex("F^2+"+(a<0?"("+a+")":a)+"I=0")+"，故极小多项式恰为这个二次式。";
  });
  const domain=model("比较实数域与复数域能看到的特征根","改变实矩阵的参数，检查能否在实数域内得到通常的若尔当型。","参数",-3,3,-1,(g,n)=>{
    const rad=Math.sqrt(Math.abs(n)),round=v=>Number(v.toFixed(3)), x=v=>154+50*v,y=v=>126-48*v;g.line(37,y(0),271,y(0),g.colors.muted);g.line(x(0),24,x(0),218,g.colors.muted);
    [-1,1].forEach(sign=>g.dot(x(n<0?0:sign*rad),y(n<0?sign*rad:0),sign===1?g.colors.accent:g.colors.teal,6));
    g.text(296,58,tex("A=\\begin{pmatrix}0&"+n+"\\\\1&0\\end{pmatrix}"),"start");g.text(296,119,tex("\\chi_A=x^2-("+n+")"),"start");g.text(296,178,n<0?"仅在复数域分裂":"实数域内分裂","start");
    return n<0?"特征值为非实数 "+tex("\\pm "+round(rad)+"i")+"，普通若尔当对角元不能都取实数。":n===0?"唯一特征值零属于实数域，矩阵是阶数二的幂零变换，可以选出实若尔当基。":"两个特征值 "+tex("\\pm "+round(rad))+" 都为实数，实数域中即可取到两支独立特征向量。";
  });
  const similarity=model("扩大数域后复查相似性","在实矩阵的三个候选之间切换，比较特征多项式、极小多项式和相似条件。","第二个实矩阵编号",1,3,1,(g,k)=>{
    const b=["\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}","I_2","\\operatorname{diag}(1,2)"][k-1];
    rows(g,[["固定实矩阵","A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}"],["另一个实矩阵","B="+b],["特征多项式相同",k<3?"\\chi_A=\\chi_B":"\\chi_A\\ne\\chi_B"],["极小多项式相同",k===1?"m_A=m_B":"m_A\\ne m_B"]]);
    return k===1?"交换两条坐标轴便将两个矩阵互换。此相似矩阵已经是实的，在复数域中也可用。":"这对实矩阵的多项式不变量已经不同，允许换基矩阵带复系数仍不能让它们相似。";
  });
  const rules={};
  function bind(which,ids){for(const id of ids.split(" "))rules[id]=which;}
  bind(degree,"L5.1.1 P5.1.1 P5.1.2 L5.8.1");
  bind(divisors,"P5.2.1 L5.3.1 C5.3.3 C5.3.4 C5.3.6 P5.4.1");
  bind(coprime,"C5.3.1 C5.3.2 C5.3.5 L5.4.1 C5.4.1 L5.10.1");
  bind(primitive,"L5.7.1");
  bind(evaluation,"P5.8.1 C5.8.1 L5.8.2 P5.8.2");
  bind(samples,"C5.5.1");
  bind(newton,"L5.9.1 P5.9.1");
  bind(resultant,"C5.2.1 C5.10.1 L5.10.2");
  bind(spectralMap,"P6.1.1 P6.1.3");
  bind(annihilation,"P6.1.2 L6.3.1 P6.3.1 P6.3.2 L6.3.2 C6.3.1 C6.3.2 C6.3.3");
  bind(block,"L6.2.1 P6.3.3 L7.6.1 L7.6.3 C7.6.1 C7.6.2 C7.6.4");
  bind(eigenbasis,"C6.2.1 C6.2.2 C6.2.3 C7.6.3");
  bind(division,"L7.1.1");
  bind(equivalence,"L7.2.1 C7.2.1 C7.3.2 C7.3.3");
  bind(factors,"C7.2.2 L7.3.1 C7.3.1 L7.4.2 L7.6.2");
  bind(commute,"L7.7.1");
  bind(cancel,"C5.1.1");
  bind(leading,"L5.8.1");
  bind(squarefree,"P5.4.1");
  bind(companion,"L7.4.1");
  bind(domain,"C7.6.5");
  bind(similarity,"C7.3.4");
  const alias={};
  function reuse(title,ids){for(const key of ids.split(" "))alias[key]=title;}
  reuse("多项式的根","C5.1.1");
  reuse("实系数多项式的共轭根","L5.5.1 C5.6.1 C5.6.2 C5.6.3 C5.7.1 C5.7.2 C5.10.2");
  reuse("用不变因子判相似","C7.3.4");
  reuse("弗罗贝尼乌斯块","L7.4.1");
  reuse("若尔当标准型","C7.6.5");
  const letter={命题:"P",引理:"L",推论:"C"};
  window.AtlasModels.byBook.linear=(entry,ch)=>{
    if(!entry.id.startsWith("lin-prop-")&&!entry.id.startsWith("lin-cor-")&&!entry.id.startsWith("lin-lemma-"))return previous(entry,ch);
    const key=letter[entry.kind]+entry.number;
    if(rules[key])return rules[key];
    if(alias[key])return previous({...entry,title:alias[key]},ch);
    return previous(entry,ch);
  };
})();

(() => {
  "use strict";

  const prior = window.AtlasModels.byBook.abstract;
  const assigned = new Map();
  const math = s => "\\(" + s + "\\)";
  const mod = (x,n) => (x%n+n)%n;
  const gcd = (a,b) => b ? gcd(b,a%b) : a;
  const model = (title,prompt,parameter,min,max,start,draw) => ({title,prompt,parameter,min,max,start,step:1,draw});
  const label = (g,y,tex) => g.text(260,y,math(tex));

  function bind(value, codes) {
    for (const code of codes.split(" ")) {
      const kind=code[0]==="P"?"prop":"lemma";
      assigned.set("abstract-"+kind+"-2-"+Number(code.slice(1)),value);
    }
  }
  function existing(kind,number) {
    return prior({kind,number,id:"abstract-example-"+number});
  }
  const definitions = n => existing("定义","2."+n);
  const oldUnnumbered = n => prior({kind:"定义",number:"",id:"abstract-prose-"+n});

  const signs = model("把正负号移过乘号","固定第二因子，改变第一个因子，分别计算两种加负号的结果。","第一因子",-5,5,3,(g,n)=>{
    const a=n,b=3,rows=[["ab",a*b],["(-a)b",-a*b],["(-a)(-b)",a*b],["a\\cdot0",0]],X=v=>262+9*v;
    rows.forEach(([expr,v],i)=>{const y=43+45*i;g.text(80,y+5,math(expr));g.line(X(-16),y,X(16),y);
      g.line(X(0),y-5,X(0),y+5,g.colors.ink);g.dot(X(v),y,g.colors.accent,4.4);g.text(446,y+5,math(v));});
    return "当前 "+math("a="+a+",\\ b=3")+"。一个负号将乘积取相反数，两个负号又将其变回；乘零总落在原点。";
  });
  bind(signs,"P1");
  bind(oldUnnumbered(9),"P2");
  bind(oldUnnumbered(40),"P6");

  const residues=model("模数改变后，非零类能否相乘为零？","选择模数。格点的行列是两个非零代表元，深色格表示它们相乘为零。","模数",2,12,6,(g,n)=>{
    const dim=n-1,side=Math.min(134,dim*27),cell=side/dim,x0=251-side/2,y0=36;
    let hits=0,example;
    for(let a=1;a<n;a++)for(let b=1;b<n;b++){
      const zero=(a*b)%n===0;if(zero){hits++;example ||= [a,b];}
      g.rect(x0+(a-1)*cell,y0+(dim-b)*cell,cell-1,cell-1,zero?g.colors.accent:g.colors.pale);
    }
    g.text(x0-11,y0+side-2,math("1"),"end");
    if(n>2)g.text(x0-11,y0+10,math(n-1),"end");
    label(g,209,"R=\\mathbb Z/"+n+"\\mathbb Z");
    return hits?"例如 "+math("["+example[0]+"]["+example[1]+"]=[0]")+"，但两个因子都是非零类。该模数为合数，其商环不是域也不是整环。":
      "没有一组非零类乘成零。当前模数为素数，每个非零类都有乘法逆元，所得商环是域。";
  });
  bind(residues,"P3 P20 P21 P22 P32 P33 L7 L8 L9 L12 L13");

  const generated=model("在整数模环里生成倍数理想","改变模十二的生成元，用有限多个整数倍列出它的理想，并检验是否含一。","生成元",0,11,4,(g,n)=>{
    const d=gcd(12,n);
    for(let k=0;k<12;k++){
      const x=52+37*k,yes=k%d===0;g.dot(x,102,yes?g.colors.accent:g.colors.pale,9);g.text(x,140,math(k));
    }
    label(g,45,"R=\\mathbb Z/12\\mathbb Z,\\qquad I=(["+n+"])");
    return d===1?"生成元与十二互素，整数倍遍历全部类，理想包含一并等于整个环。":
      "图中入选的余类恰为 "+math(d)+" 的倍数，每个整数倍仍在理想内。这个真理想不含母环单位元。";
  });
  bind(generated,"P7 P10 P11 P29 L2");
  bind(definitions(6),"P4 L1");
  bind(definitions(8),"P5 L4");
  bind(oldUnnumbered(29),"P8 P19 L3");
  bind(definitions(11),"P9 P23");
  bind(definitions(15),"P12 P13 P14 P15 P18 P34 P35 L5 L6 L17");
  bind(existing("引理","1.6"),"P17");
  bind(definitions(23),"P26 P27 P28");
  bind(oldUnnumbered(10),"L10");
  bind(oldUnnumbered(12),"P44");
  bind(definitions(29),"L15 L16");
  bind(definitions(33),"P37 P38 P39 L18 L21");
  bind(definitions(34),"L19 L20 L22 L23 P47 P48 P49");
  bind(definitions(36),"P42");
  bind(definitions(5),"P30 P43");

  const idealOrder=model("理想包含为什么与生成元整除反向？","两行分别标出可整除的正整数，观察第二行是否完全落在第一行内。","第二个生成元",1,12,6,(g,n)=>{
    for(const [y,a] of [[84,3],[151,n]]){
      g.text(39,y+4,math("("+a+")"));
      for(let k=1;k<=18;k++){const x=70+23*k;g.dot(x,y,k%a===0?g.colors.accent:g.colors.pale,k%a===0?5.5:2.5);}
    }
    label(g,213,"I=3\\mathbb Z,\\quad J="+n+"\\mathbb Z");
    return n%3===0?"三整除当前生成元，因此它的所有倍数都是三的倍数，"+math("J\\subseteq I")+"。":
      "当前生成元本身就在第二个理想中，却不在第一个理想中，因此 "+math("J\\nsubseteq I")+"。";
  });
  bind(idealOrder,"L11 L14");
  const nested=model("把嵌套理想先求和还是先取交？","固定一个理想，再让另两个理想保持包含关系，比较两种运算次序。","整数参数",1,9,3,(g,n)=>{
    const a=6,j=2*n,k=n,lcm=(a,b)=>a*b/gcd(a,b),left=lcm(a,gcd(j,k)),right=gcd(lcm(a,j),lcm(a,k));
    label(g,48,"I=(6),\\quad J=("+j+"),\\quad K=("+k+")");
    label(g,111,"I\\cap(J+K)=("+left+")");
    label(g,176,"(I\\cap J)+(I\\cap K)=("+right+")");
    return "当前 "+math("J\\subseteq K")+"，因为 "+math(k)+" 整除 "+math(j)+"。所以两边都等于 "+math("I\\cap K")+"。";
  });
  bind(nested,"P16");
  const primePid=model("整数环的非零素理想留下多少层？","让一个正整数生成理想；每个可整除该整数的数给出一个包含它的主理想。","生成元",2,15,7,(g,n)=>{
    const ds=[];for(let d=1;d<=n;d++)if(n%d===0)ds.push(d);
    ds.forEach((d,i)=>{const x=60+(400/(ds.length-1))*i;g.dot(x,104,i===0?g.colors.teal:g.colors.accent,5);g.text(x,143,math("("+d+")"));});
    label(g,42,"("+n+")\\subseteq(d)\\quad\\Longleftrightarrow\\quad d\\mid "+n);
    return ds.length===2?"只出现单位理想与原理想。这一整数例子中，生成元为素数，非零素理想同时极大。":
      "图中存在真因数。它生成一个严格位于原理想与整个整数环之间的理想。";
  });
  bind(primePid,"P31");
  const gcdCounterexample=model("在缺少一次幂的环中寻找最小公倍数","候选单项式在不同次数上移动。两行分别检验它是否被两个已知公倍数整除。","候选次数",0,8,5,(g,n)=>{
    const inRing=k=>k===0||k>=2,common=inRing(n-2)&&inRing(n-3),d5=inRing(5-n),d6=inRing(6-n);
    label(g,42,"R=k[t^2,t^3],\\quad a=t^2,\\quad b=t^3");
    [["t^2\\mid t^n,\\ t^3\\mid t^n",common],["t^n\\mid t^5",d5],["t^n\\mid t^6",d6]].forEach(([tex,ok],i)=>{
      const y=82+40*i;g.text(273,y,math(tex),"end");g.dot(307,y-4,ok?g.colors.teal:g.colors.warn,5);g.text(335,y,ok?"成立":"不成立","start");});
    label(g,213,"n="+n);
    return "指数集合为 "+math("\\{0,2,3,4,\\ldots\\}")+"。除法要求次数差还在该集合。若有最小公倍数，它必整除 "+math("t^5")+"，因而在多项式环里只能是常数倍单项式；三个条件没有共同的解。";
  });
  bind(gcdCounterexample,"P36");

  function hierarchy(withDivision) {
    const kinds=["域","主理想整环","唯一分解整环","最大公因数整环","整环","交换环","环"];
    if(withDivision) kinds.splice(1,0,"欧几里得整环");
    return model("沿环的结构链向下检查","选择较强的一项，查看沿标准蕴含关系能推出哪些性质。","起始层",1,kinds.length,2,(g,n)=>{
      const step=188/(kinds.length-1),x=126;
      kinds.forEach((name,i)=>{const y=25+step*i;
        if(i<kinds.length-1)g.line(x,y+5,x,y+step-5,g.colors.muted);
        g.dot(x,y,i+1>=n?g.colors.teal:g.colors.pale,4);
        g.text(149,y+4,name,"start",i+1>=n?g.colors.ink:g.colors.muted);});
      g.text(386,109,math("\\Longrightarrow"));g.text(386,141,"从上向下");
      return "当前选的是"+kinds[n-1]+"，从这一层向下的结论都成立。仅知道较弱一层的性质时，不可将箭头一律倒过来。";
    });
  }
  bind(hierarchy(false),"P41");
  bind(hierarchy(true),"P45");

  const gaussianDivision=model("把商舍入到最近高斯整数","固定除数，移动被除数的实部，同时比较精确商和最近格点。","被除数的实部",-4,4,2,(g,n)=>{
    const a=n,b=3,c=2,d=1,den=5,x=(a*c+b*d)/den,y=(b*c-a*d)/den,qx=Math.round(x),qy=Math.round(y),
      rx=a-(c*qx-d*qy),ry=b-(c*qy+d*qx),origin=[246,149],unit=40,at=(u,v)=>[origin[0]+unit*u,origin[1]-unit*v];
    for(let i=-2;i<=3;i++)for(let j=-1;j<=3;j++)g.dot(...at(i,j),g.colors.pale,3);
    g.line(...at(x,y),...at(qx,qy),g.colors.warn);g.dot(...at(qx,qy),g.colors.teal,5);g.dot(...at(x,y),g.colors.accent,3.5);
    label(g,221,"N(r)="+(rx*rx+ry*ry)+",\\qquad N(2+i)=5");
    return "取 "+math("z="+n+"+3i")+" 与 "+math("w=2+i")+"，把商的实部、虚部分别舍入最近整数。所得 "+math("q="+qx+(qy<0?"":"+")+qy+"i")+" 给出 "+math("z=qw+r")+" 和 "+math("N(r)<N(w)")+"。";
  });
  bind(gaussianDivision,"P46");

  window.AtlasModels.byBook.abstract = (entry,chapter) => assigned.get(entry.id) || prior(entry,chapter);
})();

(() => {
  "use strict";
  const prior = window.AtlasModels.byBook.abstract;
  const routes = new Map();
  const math = text => "\\(" + text + "\\)";
  const label = (g,x,y,formula,color) => g.text(x,y,math(formula),"middle",color);
  function model(title,prompt,parameter,min,max,start,draw) {
    return {title,prompt,parameter,min,max,start,step:1,draw};
  }
  const degreeSum=model("最高项在什么时候消失","给两个二次式相加，改变第二个式子的二次项系数。","二次项系数",-2,2,-1,(g,n)=>{
    const coeff=n+1, maxDegree=coeff===0?1:2;
    label(g,260,47,"f=x^2+x,\\qquad g=("+n+")x^2+1");
    label(g,260,103,"f+g=("+coeff+")x^2+x+1",g.colors.accent);
    label(g,260,167,"\\deg(f+g)="+maxDegree);
    return coeff===0?"两个最高项恰好互相抵消，只有一次项与常数项留下。":"二次项系数之和不为零，所以结果仍为二次多项式。";
  });
  const degreeProduct=model("追踪乘积的最高次项","将固定的二次项乘以不同次数的单项式。","第二因子次数",0,5,1,(g,n)=>{
    label(g,260,49,"f=2x^2,\\qquad g=3x^{"+n+"}");
    label(g,260,105,"fg=6x^{"+(2+n)+"}",g.colors.accent);
    label(g,260,166,"\\deg(fg)=2+"+n+"="+(2+n));
    return "系数在整数环中相乘得到非零的六。把两串形式变量连在一起，指数相加产生乘积的次数。";
  });
  const nonprincipal=model("用原点同时检验二元理想","考察 x、y 生成理想中的整数系数线性组合。","系数",-3,3,1,(g,n)=>{
    label(g,260,47,"h(x,y)=("+n+")x+y");
    const pts=[];for(let x=-3;x<=3.01;x+=0.05){const y=-n*x;if(Math.abs(y)<=2.2)pts.push([260+36*x,124-27*y]);}
    g.line(107,124,412,124,g.colors.muted);g.line(260,62,260,184,g.colors.muted);
    g.path(pts,g.colors.teal,2);g.dot(260,124,g.colors.accent,6);
    label(g,260,216,"h(0,0)=0");
    return "图中是当前多项式的零点直线，它总经过原点。更一般，"+math("A(x,y)x+B(x,y)y")+" 在原点也必为零，所以常数一不在该理想中。又因两变量没有非单位公因子，该理想不能为主。";
  });
  const polyFactors=model("对比因子的重数","把一个固定总次数的多项式写成两个首一线性因子的幂。","第一个因子的重数",0,5,2,(g,n)=>{
    label(g,260,44,"f=3(x-1)^{"+n+"}(x+1)^{"+(5-n)+"}");
    for(let i=0;i<5;i++){const on=i<n,x=80+73*i;g.rect(x,85,64,47,on?g.colors.pale:"#e3f3ef");label(g,x+32,115,on?"x-1":"x+1",on?g.colors.accent:g.colors.teal);}
    label(g,260,177,"\\deg f="+n+"+"+(5-n)+"=5");
    return "每个色块表示一个首一不可约因子。调整重数改变多项式；同一多项式的这些色块在重新排序后仍表示相同的因子分解。";
  });
  const cubic=model("将立方根的幂化回三个坐标","每凑够三个相同的立方根，就替换成一个二。","幂次",0,10,5,(g,n)=>{
    const q=Math.floor(n/3),r=n%3,v=[0,0,0];v[r]=2**q;
    label(g,260,42,"\\alpha=\\sqrt[3]{2},\\qquad \\alpha^3=2");
    label(g,260,104,"\\alpha^{"+n+"}=2^{"+q+"}\\alpha^{"+r+"}");
    label(g,260,169,"("+v.join(",")+")",g.colors.accent);
    return "按基 "+math("1,\\alpha,\\alpha^2")+" 排列，当前幂化成 "+math("2^{"+q+"}\\alpha^{"+r+"}")+"。每三步回到同一坐标方向，系数再乘二。";
  });
  const inversePoly=model("模二次关系计算逆元","在有理系数的商域中选择一个一次式。","常数项",-3,3,1,(g,n)=>{
    const d=n*n-2;
    label(g,260,42,"x^2\\equiv2\\pmod{x^2-2}");
    label(g,260,98,"("+n+"+x)("+n+"-x)\\equiv "+d);
    label(g,421,42,"a="+n);g.editor(382,17,78,38,"n","修改一次式的常数项");
    label(g,260,163,"("+n+"+x)^{-1}=\\frac{"+n+"-x}{"+d+"}",g.colors.accent);
    return "两共轭式相乘后的常数为 "+math(d)+"，非零可除。将等式代入 "+math("x=\\sqrt2")+" 就得到同一元素在二次扩域里的逆。";
  });
  const frobPower=model("连续平方在四元域中怎样移动元素","观察平方迭代对四个元素的作用。","平方次数",1,6,1,(g,n)=>{
    const v=["0","1","\\alpha","\\alpha+1"],p=n%2?[0,1,3,2]:[0,1,2,3],x=i=>87+115*i;
    for(let i=0;i<4;i++){
      label(g,x(i),53,v[i]);label(g,x(i),174,v[i]);
      g.line(x(i),69,x(p[i]),144,i<2?g.colors.muted:g.colors.teal);
    }
    return "取 "+math("\\alpha^2=\\alpha+1")+"。当前映射是 "+math("a\\mapsto a^{"+(2**n)+"}")+"。"+(n%2?"两个非素域元素互换。":"四个元素全部回到自身。");
  });
  function gcd(a,b){while(b){const r=a%b;a=b;b=r;}return a;}
  const divisorPhi=model("按最大公因数分组计数","颜色相同的层给出与所选整数有指定最大公因数的全部数。","整数",1,16,12,(g,n)=>{
    const ds=Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
    ds.forEach((d,i)=>{const count=Array.from({length:n},(_,j)=>j+1).filter(a=>gcd(a,n)===n/d).length;
      const y=34+i*30;label(g,102,y,"\\varphi("+d+")");for(let j=0;j<count;j++)g.dot(170+24*j,y-4,g.colors.teal,5);label(g,446,y,String(count));});
    return "第 "+math("d")+" 行（左侧给出 "+math("\\varphi(d)")+"）统计满足 "+math("\\gcd(a,"+n+")="+n+"/d")+" 的整数。所有行的点数之和为 "+math(n)+"。";
  });
  const rootBound=model("逐个添加不同根","在实数域内，每添加一个新的一次因子就新增一个实根。","不同根数",1,6,3,(g,n)=>{
    const x=k=>72+72*k;g.line(49,108,471,108,g.colors.muted);
    for(let k=0;k<6;k++){g.dot(x(k),108,k<n?g.colors.accent:g.colors.muted,k<n?6:2);label(g,x(k),142,k);}
    label(g,260,54,"f_n(x)=\\prod_{k=0}^{n-1}(x-k)");
    label(g,260,199,"\\deg f_{"+n+"}="+n);
    return "当前选择的一次因子的根互异，故不同根数与次数都等于 "+math(n)+"，达到了次数上界。把已有因子再乘一次只增加重数。";
  });
  const splitMap=model("分裂域同构如何交换根","选择 x²+1 的一个复根，作为域同构下虚数单位的像。","根的选择",0,1,0,(g,n)=>{
    const from=["i","-i"],to=n?["-i","i"]:from;
    for(let i=0;i<2;i++){const x=151+i*214;
      label(g,x,47,from[i]);g.line(x,65,151+(n?1-i:i)*214,138,g.colors.teal);label(g,x,170,from[i]);}
    return "固定实数域，令 "+math("i\\mapsto "+to[0])+"。因这仍是 "+math("x^2+1")+" 的根，存在对应的实域自同构。"+(n?"该映射是复共轭。":"该映射是恒等映射。");
  });
  const custom = {degreeSum,degreeProduct,nonprincipal,polyFactors,cubic,inversePoly,frobPower,divisorPhi,rootBound,splitMap};
  function existing(code){
    if(custom[code])return custom[code];
    if(code[0]==="U")return prior({id:"abstract-prose-"+code.slice(1),kind:"定义",number:""});
    const k={D:["定义","def"],L:["引理","lemma"],T:["定理","theorem"]}[code[0]],number=code.slice(1);
    return prior({id:"abstract-"+k[1]+"-"+number.replace(".","-"),kind:k[0],number});
  }
  for(const [proxy,keys] of [
    ["D3.5","L3.1 P3.1"],
    ["degreeSum","P3.2"],
    ["degreeProduct","P3.3 L3.2 L3.6"],
    ["U31","P3.4"],
    ["U32","P3.5"],
    ["D3.9","P3.6"],
    ["L3.3","P3.7 L3.4"],
    ["polyFactors","L3.5 P3.11 P3.12"],
    ["nonprincipal","P3.8 P3.9 L3.10"],
    ["D3.10","L3.7 L3.8 L3.9"],
    ["D4.1","L4.1"],
    ["U39","P4.1"],
    ["U29","L4.2"],
    ["D4.3","P4.2"],
    ["D4.4","P4.3"],
    ["D4.5","L4.3 L4.4 P4.4"],
    ["U33","P4.5 P4.6 P4.16 L4.8"],
    ["D4.7","P4.7 L4.5 P4.8"],
    ["D4.9","L4.6 P4.9"],
    ["D4.12","P4.10"],
    ["D4.15","P4.11 P4.13"],
    ["D4.14","P4.12"],
    ["D4.16","P4.14"],
    ["U35","P4.15 L4.7 P4.20"],
    ["D4.19","P4.17"],
    ["U16","L4.9"],
    ["cubic","L4.10"],
    ["U17","P4.18 L4.11 L4.12 P4.19 L4.15"],
    ["inversePoly","L4.13 L4.14"],
    ["D4.22","P4.21 P4.22"],
    ["frobPower","L4.16 L4.17 P4.23 L4.21"],
    ["divisorPhi","L4.18"],
    ["rootBound","L4.19"],
    ["T1.5","P4.24"],
    ["D4.24","L4.20"],
    ["splitMap","P4.25 L4.22"],
    ["D4.23","P4.26"],
    ["D5.1","P5.1"],
    ["U36","L5.1"]
  ]) {
    const resolved=existing(proxy);
    for(const key of keys.split(" "))routes.set("abstract-"+(key[0]==="P"?"prop":"lemma")+"-"+key.slice(1).replace(".","-"),resolved);
  }
  window.AtlasModels.byBook.abstract=(entry,chapter)=>routes.get(entry.id)||prior(entry,chapter);
})();

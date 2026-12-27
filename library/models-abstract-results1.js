(() => {
  "use strict";
  const previous=window.AtlasModels.byBook.abstract;
  const m=x=>"\\("+x+"\\)";
  const mod=(a,n)=>(a%n+n)%n;
  const model=(title,prompt,parameter,min,max,start,draw)=>({title,prompt,parameter,min,max,start,step:1,draw});
  const reverse=model("在五个余数间来回翻译","在上行选一个输入，沿线查看乘二的像，再检验乘三能否送回原点。","输入的标准代表元",0,4,1,(g,n)=>{
    const x=i=>58+99*i;
    for(let i=0;i<5;i++){
      const j=2*i%5;
      g.line(x(i),70,x(j),163,i===n?g.colors.accent:g.colors.pale);
      g.dot(x(i),70,i===n?g.colors.accent:g.colors.muted,5);
      g.dot(x(j),163,i===n?g.colors.teal:g.colors.muted,5);
      g.text(x(i),50,m(i));g.text(x(j),191,m(j));
    }
    const y=2*n%5;
    return m("f([x])=[2x]")+" 在模五加法群上保持加法。"+m("2\\cdot3\\equiv1\\pmod5")+"，所以逆规则为乘三。当前 "+m("["+n+"]\\mapsto["+y+"]\\mapsto["+n+"]")+"。";
  });
  const cancel=model("以相反顺序撤销两次交换","对三个标签先后执行两个对换，再依次撤销，检查是否回到自己的起点。","追踪的标签",1,3,1,(g,n)=>{
    const swap=(v,i,j)=>v===i?j:v===j?i:v;
    const pos=(k,v)=>[48+k*102,54+(v-1)*62];
    const states=[n];let s=n;
    const moves=[[1,2],[2,3],[2,3],[1,2]];
    g.text(48,23,"输入");
    moves.forEach(([i,j],k)=>{g.text(150+102*k,23,m("("+i+j+")"));s=swap(s,i,j);states.push(s);});
    for(let k=0;k<moves.length;k++)for(let v=1;v<=3;v++){
      const [i,j]=moves[k],next=swap(v,i,j);
      g.line(...pos(k,v),...pos(k+1,next),v===states[k]?g.colors.accent:g.colors.pale);
    }
    for(let k=0;k<states.length;k++)for(let v=1;v<=3;v++){
      g.dot(...pos(k,v),v===states[k]?g.colors.warn:g.colors.muted,v===states[k]?6:3);
    }
    g.text(254,219,m(states.join("\\longrightarrow")));
    return "从左到右依次是前两次操作和两次撤销。后做的对换先撤销，紫线最后回到 "+m(n)+"；对每个输入如此，整个复合就是恒等置换。";
  });
  const determinant=model("追踪两个面积因子的乘积","固定第一个变换为水平方向伸长两倍，让第二个变换上下伸缩。对比复合与两次单独的行列式。","纵向伸缩倍数",-2,2,1,(g,n)=>{
    const px=v=>85+70*v,py=v=>126-43*v;
    g.line(32,126,296,126,g.colors.muted);g.line(85,25,85,223,g.colors.muted);
    g.path([[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>[px(x),py(y)]),g.colors.muted,2,true);
    g.path([[0,0],[2,0],[2,n],[0,n]].map(([x,y])=>[px(x),py(y)]),n<0?g.colors.warn:g.colors.accent,2.5,true,"none");
    g.handle(px(2),py(n),g.colors.accent);
    g.text(337,61,m("\\det A=2"),"start");g.text(337,112,m("\\det B="+n),"start");
    g.text(337,164,m("\\det(BA)="+2*n),"start",g.colors.teal);
    return n===0?"此时第二个矩阵把方形压扁，行列式为零，已离开一般线性群。":"两矩阵都可逆。复合的有向面积因子 "+m(2*n)+" 等于两个因子 "+m("2\\cdot("+n+")")+" 的乘积。";
  });
  determinant.drag=(_x,y)=>(126-y)/43;
  const subgroupProduct=model("一张加法表里有多少种分解？","枚举模十二中两个子群的每一对输入，数出给定和在表中出现的次数。","选定的和",0,11,2,(g,r)=>{
    const H=[0,3,6,9],K=[0,2,4,6,8,10];let count=0;
    H.forEach((h,i)=>{
      g.text(65,76+39*i,m(h));
      K.forEach((k,j)=>{
        const v=(h+k)%12,active=v===r;count+=Number(active);
        if(i===0)g.text(119+58*j,39,m(k));
        g.rect(94+58*j,52+39*i,49,34,active?g.colors.accent:g.colors.pale);
        g.text(118+58*j,74+39*i,m(v),"middle",active?"white":g.colors.ink);
      });
    });
    return "行标是 "+m("H=\\langle[3]\\rangle")+"，列标是 "+m("K=\\langle[2]\\rangle")+"。所选的 "+m("["+r+"]")+" 有 "+m(count)+" 种分解，正好是交集 "+m("\\{[0],[6]\\}")+" 的大小。故和集共有 "+m("4\\cdot6/2=12")+" 个不同元素。";
  });
  const indexChain=model("同一余数经过两层分组","在模二十四中选择元素，比较模二与模六的陪集。相同奇偶性的大组内还有三种细分。","所选余数",0,23,9,(g,n)=>{
    for(let i=0;i<24;i++){
      const x=51+69*(i%6),y=51+44*Math.floor(i/6);
      const col=i%6===n%6?g.colors.teal:i%2===n%2?g.colors.pale:"#f4f3f8";
      g.rect(x,y,52,33,col);g.text(x+26,y+21,m(i),"middle",i%6===n%6?"white":g.colors.ink);
      if(i===n)g.dot(x+45,y+6,g.colors.warn,3);
    }
    return "取 "+m("G=\\mathbb Z/24\\mathbb Z,\\ H=\\langle[2]\\rangle,\\ K=\\langle[6]\\rangle")+"。选中元素的粗陪集同奇偶，含十二点；其中一个细陪集同余模六，含四点。因此 "+m("[G:K]=6=2\\cdot3")+"。";
  });
  const clock=model("在无限循环群的整数坐标上走步","改变步长，比较从零出发的整数倍。可达点在两边无限延伸。","每步移动的距离",-4,4,2,(g,n)=>{
    const X=j=>260+j*18;g.line(X(-12),119,X(12),119,g.colors.muted);
    for(let i=-12;i<=12;i++){
      const active=n===0?i===0:i%n===0;
      g.dot(X(i),119,active?g.colors.accent:g.colors.pale,active?5:3);
      if(i%4===0)g.text(X(i),150,m(i));
    }
    g.text(260,64,m("\\langle "+n+"\\rangle="+(n===0?"\\{0\\}":Math.abs(n)+"\\mathbb Z")));
    return n===0?"零步长只生成零子群。":Math.abs(n)===1?"步长的绝对值是一，每个整数都是这一步长的整数倍，因而它生成整个无限循环群。":"所有可达点都是 "+m(Math.abs(n))+" 的倍数，图中的区间只截取整个子群的一段；一步的位置无法到达。";
  });
  const pick=new Map();
  function assign(items,target){for(const item of items.split(" "))pick.set(item,target);}
  assign("P1","abstract-prose-21");assign("P2 P3 P4 P5","abstract-def-1-3");
  assign("P6 P16 P17",reverse);assign("P7 L1","abstract-prose-23");assign("P8","abstract-prose-22");assign("P9",cancel);
  assign("P10 P11 P21 P24 P25 P26 P27 P30 P31 P51","abstract-def-1-21");
  assign("P12","abstract-def-1-12");assign("P14",determinant);
  assign("P13 P22 P23","abstract-def-1-22");assign("P15","abstract-def-1-15");assign("P18 P19","abstract-def-1-18");
  assign("P20","abstract-prose-24");assign("P28 P29",clock);
  assign("L2 L3 P33 P38 P39 P40 P49 P50","abstract-def-1-27");
  assign("P34",indexChain);assign("P35",subgroupProduct);assign("P36 P37","abstract-prose-5");
  assign("L4 P42 P43","abstract-def-1-32");assign("P41","abstract-prose-6");
  assign("P44 P45 P46 L5","abstract-prop-1-47");assign("P48","abstract-prose-28");
  assign("P52","abstract-def-1-37");assign("P53","abstract-def-1-38");
  assign("L7","abstract-prop-1-54");assign("P55","abstract-thm-1-6");
  window.AtlasModels.byBook.abstract=(entry,chapter)=>{
    const match=/^abstract-(prop|lemma)-1-(\d+)$/.exec(entry.id);
    const target=match&&pick.get((match[1]==="prop"?"P":"L")+match[2]);
    if(!target)return previous(entry,chapter);
    if(typeof target!=="string")return target;
    const source=chapter.entries.find(item=>item.id===target);
    return previous(source,chapter);
  };
})();

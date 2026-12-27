(() => {
  "use strict";
  const {math,number,decimal,span,plot,circle,diagram}=AtlasPlots;
  const models=Object.create(null);
  function add(key,title,prompt,parameter,range,draw) {
    models[key]=diagram(title,prompt,parameter,range,draw);
  }
  const parameter=(key,label,min,max,start,step=.1)=>({key,label,min,max,start,step});
  function tune(key,...parameters) {
    models[key].parameters=parameters;
  }
  const {forLesson}=AtlasCourseModels;
  models.remainders=forLesson("abstract","abstract-def-1-36").number;
  models["newton-error"]=forLesson("analysis1","analysis1-5-22").numerical;
  models["slope-direction"]=forLesson("ode","initial-value").dynamics;

  function binomial(n,k) {
    let value=1;
    for(let i=1;i<=k;i++) value=value*(n+1-i)/i;
    return value;
  }
  function uniform(seed) {
    return ()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return (seed+.5)/4294967296;
    };
  }
  const density=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
  const fmt=(x,digits=4)=>number(x,digits);
  const tex=(g,x,y,t,align)=>g.text(x,y,math(t),align);
  function vertexArrow(g,[x,y],[u,v],color,radius) {
    const scale=(radius+3)/Math.hypot(u-x,v-y);
    const dx=(u-x)*scale,dy=(v-y)*scale;
    g.arrow([x+dx,y+dy],[u-dx,v-dy],color,2.4,12);
  }

  function divisionRows(a,b) {
    const rows=[];
    while(b) {
      rows.push([a,b,Math.floor(a/b),a%b]);
      [a,b]=[b,a%b];
    }
    return rows;
  }
  add("euclid","把除数与余数送进下一行","点图中上方的整数更换输入。每一步用上一行的除数和余数继续计算。",
    "已计算的轮数",{min:1,max:20,start:1},(g,n,style,{first,second})=>{
      const rows=divisionRows(first,second);
      const end=Math.min(n,rows.length),visible=rows.slice(Math.max(0,end-4),end);
      tex(g,113,29,"a="+first);g.editor(47,6,132,33,"first","修改第一个整数");
      tex(g,260,29,"b="+second);g.editor(194,6,132,33,"second","修改第二个整数");
      tex(g,413,29,"\\text{轮数}="+end);g.editor(347,6,132,33,"rounds","选择除法轮数");
      g.text(81,62,"被除数");g.text(201,62,"除数");g.text(317,62,"商");g.text(435,62,"余数");
      visible.forEach((row,i)=>{
        const y=95+i*34;
        if(i===visible.length-1)g.rect(30,y-20,459,33,g.colors.pale);
        row.forEach((v,j)=>tex(g,[81,201,317,435][j],y,v));
        if(i<visible.length-1)g.arrow([435,y+5],[214,y+17],g.colors.teal,1.5,5);
      });
      const [u,v,q,r]=rows[end-1];
      return "第 "+math(end)+" 轮 "+math(u+"="+q+"\\cdot "+v+"+"+r)+"。"
        +(r?"下一轮比较 "+math(v+"\\text{ 与 }"+r)+" 的公因数。":"算法已结束，最大公因数是 "+math(v)+"。");
    });
  tune("euclid",parameter("first","第一个整数",1,9999,252,1),parameter("second","第二个整数",1,9999,198,1));
  const divisionRounds=({values:{first,second}})=>divisionRows(first,second).length;
  models.euclid.editors=[{key:"rounds",label:"已计算的轮数",min:1,max:divisionRounds,step:1,
    read:state=>Math.min(state.n,divisionRounds(state)),patch:n=>({n})}];
  add("quadratic-residues","在余数轮上检验平方","修改模数和目标整数。所选整数先化成余数，左侧显示哪些剩余类的平方与它同余。",
    "目标整数",{min:-24,max:24,start:5},(g,n,style,{m})=>{
      const goal=(n%m+m)%m;
      const p=(c,i)=>[c+74*Math.sin(i*2*Math.PI/m),115-74*Math.cos(i*2*Math.PI/m)];
      const roots=Array.from({length:m},(_,i)=>i).filter(i=>i*i%m===goal);
      for(const c of [140,380])circle(g,[c,115],74);
      for(let i=0;i<m;i++){
        const [x,y]=p(140,i),[u,v]=p(380,i);
        g.dot(x,y,roots.includes(i)?g.colors.teal:g.colors.muted,roots.includes(i)?5:2.5);
        g.dot(u,v,i===goal?g.colors.warn:g.colors.muted,i===goal?5:2.5);
        tex(g,140+(x-140)*1.27,119+(y-115)*1.27,i);
        tex(g,380+(u-380)*1.27,119+(v-115)*1.27,i);
      }
      g.arrow([228,115],[290,115],g.colors.accent);
      g.text(140,223,"平方前");g.text(380,223,"平方后的余数");
      const oddPrime=m>2&&Array.from({length:Math.floor(Math.sqrt(m))-1},(_,i)=>i+2).every(d=>m%d!==0);
      return math("x^2\\equiv "+goal+"\\pmod{"+m+"}")+" 的解类为 "+(roots.length?math(roots.join(",")):"空集")+"。"
        +(oddPrime?"对应勒让德符号为 "+math(goal===0?0:roots.length?1:-1)+"。":"");
    });
  tune("quadratic-residues",parameter("m","模数",2,23,11,1));
  add("continued","让渐近分数交替靠近平方根","每次多保留一层，比较折线标出的误差绝对值。",
    "保留到第几项",{min:0,max:8,start:1},(g,n)=>{
      const p=plot(g,[0,8],[-7,0],[65,22,460,191]);
      let a=1,b=1,previousA=1,previousB=0;
      const points=[];
      for(let i=0;i<=n;i++){
        points.push([i,Math.log10(Math.abs(a*a-2*b*b)/(b*b*(a/b+Math.SQRT2)))]);
        if(i<n)[a,previousA,b,previousB]=[2*a+previousA,a,2*b+previousB,b];
      }
      for(const t of [0,2,4,6,8])p.tickX(t);
      p.paths(points);
      points.forEach(([i,e])=>p.dot(i,e,i===n?g.colors.warn:g.colors.accent,4));
      tex(g,62,15,"\\log_{10}|p_n/q_n-\\sqrt2|");
      return "当前渐近分数是 "+math("\\frac{"+a+"}{"+b+"}")+"，位于 "+math("\\sqrt2")+" 的"
        +(n%2?"上方":"下方")+"，误差约为 "+math(decimal(Math.abs(a/b-Math.SQRT2)))+"。";
    });

  add("choice-grid","把每一步选择排成行与列","第一步固定四种选择，第二步选择数可调。每个交点对应一个完整结果。",
    "第二步选项数",{min:1,max:6,start:3},(g,n)=>{
      for(let i=1;i<=4;i++)for(let j=1;j<=n;j++) {
        const x=90+54*j,y=38+34*i;
        g.rect(x-19,y-14,38,28,i%2?g.colors.pale:"#dad0f3");
        tex(g,x,y+5,"("+i+","+j+")");
      }
      g.text(110,30,"第二步");g.text(57,112,"第一步");
      return "每一行都有 "+math(n)+" 个有序结果，共 "+math("4\\cdot "+n+"="+(4*n))+" 个。";
    });
  add("permutation-grid","删去重复选同一对象的对角线","两次选择来自同一批对象，先看完整方阵，再剔除两个位置重复的情况。",
    "对象数",{min:2,max:6,start:4},(g,n)=>{
      for(let i=0;i<n;i++)for(let j=0;j<n;j++)g.dot(143+38*j,29+35*i,i===j?g.colors.warn:g.colors.teal,8);
      g.text(437,83,"绿色可用");
      g.text(437,121,"红色重复");
      return "允许重复有 "+math(n+"^2")+" 种。排除 "+math(n)+" 个对角点后，不重复两位排列数为 "+math(n+"("+(n-1)+")="+n*(n-1))+"。";
    });
  add("convolution-grid","沿总次数对应的斜线找乘积","第一个多项式为一加一次项加二次项，第二个为一加两倍的一次项。",
    "要读的总次数",{min:0,max:3,start:2},(g,n)=>{
      let total=0;
      for(let i=0;i<=2;i++)for(let j=0;j<=1;j++){
        const x=163+85*j,y=68+50*i;
        if(i+j===n){total+=j+1;g.rect(x-31,y-24,62,35,g.colors.pale);}
        tex(g,x,y,(j+1)+"x^{"+(i+j)+"}");
      }
      tex(g,367,129,"[x^{"+n+"}](AB)="+total);
      return "框中所有项的次数都为 "+math(n)+"，相加得到对应系数 "+math(total)+"。";
    });
  add("set-count","调整两名单的重合人数","点两个圆中任一区域的数字，分别改变只属于一侧和同时属于两侧的人数。",
    "重合人数",{min:0,max:12,start:3},(g,n,_case,{left,right})=>{
      const a=left+n,b=right+n;
      circle(g,[199,117],86,g.colors.accent,"#8273d840");circle(g,[321,117],86,g.colors.teal,"#60adaa40");
      tex(g,159,81,"|A|="+a);tex(g,361,81,"|B|="+b);
      [[159,left,"left","只属于甲集合的人数"],[260,n,"n","交集人数"],[361,right,"right","只属于乙集合的人数"]].forEach(([x,value,key,label])=>{
        tex(g,x,124,value);g.editor(x-22,99,44,39,key,"修改"+label);
      });
      tex(g,260,222,"|A\\cup B|="+a+"+"+b+"-"+n+"="+(left+right+n));
      return "中间的 "+math(n)+" 人在两边各记过一次，所以相加后减掉一份即可。";
    });
  tune("set-count",parameter("left","只属于甲集合的人数",0,12,5,1),parameter("right","只属于乙集合的人数",0,12,3,1));
  add("pascal","逐行长出二项式系数","调节显示的行数。每个内部值由上一行相邻的两个值相加。",
    "最后一行的次数",{min:0,max:8,start:4},(g,n)=>{
      for(let i=0;i<=n;i++)for(let j=0;j<=i;j++){
        const x=260+(j-i/2)*47,y=27+23*i;
        if(i===n)g.rect(x-18,y-15,36,20,g.colors.pale);
        tex(g,x,y,binomial(i,j));
      }
      return "最后一行给出了 "+math("(a+b)^{"+n+"}")+" 的系数，从 "+math("a^{"+n+"}")+" 到 "+math("b^{"+n+"}")+"。";
    });
  add("recurrence","按更新规则生成数列","初值为二。每推进一格，用上一项乘二再加一。",
    "显示至第几项",{min:0,max:7,start:2},(g,n)=>{
      const p=plot(g,[0,7],[0,410],[54,20,465,186]);
      for(const k of span(0,7,7))p.tickX(k);
      for(let k=0;k<=n;k++)p.dot(k,3*2**k-1,k===n?g.colors.warn:g.colors.accent,4.8);
      return math("a_"+n+"="+(3*2**n-1))+"。下一项是 "+math("2\\cdot "+(3*2**n-1)+"+1="+(3*2**(n+1)-1))+"。";
    });

  const vertices=[[87,73],[168,160],[244,74],[343,159],[434,65]];
  const edges=[[0,1],[1,2],[3,4],[2,3],[0,2],[2,4],[0,3],[0,4],[1,3],[1,4]];
  const edgeOn=(n,state,i)=>state["edge"+i]===-1?i<n:state["edge"+i]===1;
  add("graph-edges","自由连边，观察图的结构","点一下线段中间的标记可加边或删边，也可在参数区单独设置每条边。虚线是当前未连接的边。",
    "按顺序加入的边数",{min:0,max:edges.length,start:3},(g,n,style,state)=>{
      const degree=Array(5).fill(0),parts=[0,1,2,3,4];
      let grouping=5,count=0;
      edges.forEach(([a,b],i)=>{
        const on=edgeOn(n,state,i);
        g.line(...vertices[a],...vertices[b],on?g.colors.accent:"#d0cae0",!on);
        if(!on)return;
        count++;
        degree[a]++;degree[b]++;
        if(parts[a]!==parts[b]){
          const from=parts[b],to=parts[a];
          parts.forEach((group,j)=>{if(group===from)parts[j]=to;});
          grouping--;
        }
      });
      edges.forEach(([a,b],i)=>{
        const [x,y]=vertices[a], [u,v]=vertices[b],on=edgeOn(n,state,i);
        const ratio=i%2===0?.39:.62;
        g.handle(x+(u-x)*ratio,y+(v-y)*ratio,on?g.colors.teal:"#b5adca","edge"+i);
      });
      vertices.forEach(([x,y],i)=>{g.dot(x,y,g.colors.accent,7);tex(g,x,y-17,"d("+String.fromCharCode(97+i)+")="+degree[i]);});
      g.text(260,218,count>5-grouping?"已出现圈":"当前没有圈");
      return "有 "+math(count)+" 条边，度数和为 "+math(2*count)+"，连通分支数为 "+math(grouping)+"。";
    });
  tune("graph-edges",...edges.map(([a,b],i)=>({...parameter("edge"+i,"边 "+math(String.fromCharCode(97+a,97+b)),-1,1,-1,1),
    options:[[-1,"按顺序"],[1,"连接"],[0,"断开"]]})));
  models["graph-edges"].pick=(name,{n,values})=>({[name]:edgeOn(n,values,Number(name.slice(4)))?0:1});
  add("graph-walk","沿四边形一条边一条边地走","点顶点更换起点，点一条边走到那里。留意什么时候回到起点。",
    "已走的边数",{min:0,max:4,start:2},(g,n,_case,{origin})=>{
      const v=[[133,57],[358,57],[358,174],[133,174]];
      const vertex=i=>String.fromCharCode(97+i%4);
      for(let i=0;i<4;i++){
        g.line(...v[i],...v[(i+1)%4]);
        tex(g,v[i][0],v[i][1]+(i<2?-14:21),vertex(i));
        g.dot(...v[i],i===origin?g.colors.warn:g.colors.accent,5);
      }
      for(let i=0;i<n;i++)vertexArrow(g,v[(origin+i)%4],v[(origin+i+1)%4],i+1===n?g.colors.warn:g.colors.teal,5);
      v.forEach(([x,y],i)=>{
        const [u,w]=v[(i+1)%4];
        g.hotspot(x-15,y-15,30,30,"vertex"+i,"从顶点 "+vertex(i)+" 起步");
        const horizontal=y===w;
        g.hotspot(horizontal?Math.min(x,u)+27:x-15,horizontal?y-15:Math.min(y,w)+27,
          horizontal?Math.abs(u-x)-54:30,horizontal?30:Math.abs(w-y)-54,"edge"+i,"走到边 "+vertex(i)+vertex(i+1));
      });
      const path=Array.from({length:n+1},(_,i)=>vertex(origin+i)).join("\\to ");
      return math(path)+" 共经过 "+math(n)+" 条边。"+(n===4?"起点只在末尾重复，这构成一个圈。":"当前顶点互不重复。");
    });
  tune("graph-walk",parameter("origin","起点",0,3,0,1));
  models["graph-walk"].pick=(key,{values:{origin}})=>key.startsWith("vertex")
    ?{origin:Number(key.slice(6)),n:0}:{n:1+(Number(key.slice(4))-origin+4)%4};
  add("matching","为左右两组配对且不共用顶点","绿色的边形成当前匹配。继续增加配对，直到左右没有未配点。",
    "配对数量",{min:0,max:3,start:1},(g,n)=>{
      const L=i=>[140,54+63*i],R=i=>[376,54+63*i];
      for(let i=0;i<3;i++)for(let j=0;j<3;j++)g.line(...L(i),...R(j),"#c9c4dd");
      for(let i=0;i<n;i++)g.arrow(L(i),R(i),g.colors.teal,3,0);
      for(let i=0;i<3;i++){
        g.dot(...L(i),i<n?g.colors.teal:g.colors.muted,7);
        g.dot(...R(i),i<n?g.colors.teal:g.colors.muted,7);
        tex(g,111,L(i)[1]+5,"u_"+(i+1));tex(g,405,R(i)[1]+5,"v_"+(i+1));
      }
      return "当前匹配覆盖 "+math(2*n)+" 个顶点，剩余 "+math(6-2*n)+" 个未配。"+(n===3?"此时它是完美匹配。":"");
    });
  add("coloring","用不同数量的颜色涂五边形","红色的边表示两端同色冲突，观察需要增加到几种颜色。",
    "允许的颜色数",{min:1,max:3,start:2},(g,n)=>{
      const points=Array.from({length:5},(_,i)=>[260+85*Math.sin(i*2*Math.PI/5),113-85*Math.cos(i*2*Math.PI/5)]);
      const colors=["#695aba","#267a78","#a84f2c"];
      const paint=points.map((_,i)=>n===3&&i===4?2:i%n);
      let bad=0;
      points.forEach((p,i)=>{
        const next=(i+1)%5,clash=paint[i]===paint[next];
        if(clash)bad++;
        g.line(...p,...points[next],clash?g.colors.warn:g.colors.muted);
      });
      points.forEach(([x,y],i)=>{g.dot(x,y,colors[paint[i]],12);g.text(x,y+5,math(paint[i]+1),"middle","white");});
      return "当前有 "+math(bad)+" 条冲突边。"+(bad?"沿五边形交替用两色，在闭合处仍会冲突。":"三种颜色已能正常着色。");
    });

  add("dice-events","在两骰结果格上重新选分母","绿色或紫色格满足点数和的门槛；紫色格还要求第一颗骰子为偶数。",
    "点数和门槛",{min:3,max:12,start:7},(g,n)=>{
      let total=0,hit=0;
      for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){
        const x=139+30*j,y=16+30*i,inside=i+j>=n,even=i%2===0;
        if(inside)total++;
        if(inside&&even)hit++;
        g.rect(x,y,26,26,inside?(even?"#b2a5e8":"#8accc1"):"#e1dfeb");
      }
      for(let k=1;k<=6;k++){tex(g,182+(k-1)*30,38,k);tex(g,151,35+k*30,k);}
      g.text(425,112,"满足门槛");tex(g,425,136,total);
      g.text(425,164,"其中第一颗为偶数");tex(g,425,188,hit);
      return "等可能的格子共 "+math(36)+" 个。给定点数和至少为 "+math(n)+" 后，条件概率为 "+math("\\frac{"+hit+"}{"+total+"}")+"。";
    });
  add("binomial","调节成功率并重画概率质量柱","独立修改试验次数和成功率。比较期望位置、分布宽度和每根柱子的概率。",
    "单次成功概率",{min:0,max:1,step:.01,start:.5},(g,p,style,{count})=>{
      const graph=plot(g,[-.65,count+.65],[0,1],[60,25,476,191]);
      const width=Math.min(38,.72*(graph.X(1)-graph.X(0)));
      for(let k=0;k<=count;k++){
        const y=binomial(count,k)*p**k*(1-p)**(count-k);
        g.rect(graph.X(k)-width/2,graph.Y(y),width,graph.Y(0)-graph.Y(y),"#b5a7ed");
        if(k%Math.ceil(count/12)===0||k===count)graph.tickX(k);
      }
      g.line(graph.X(count*p),graph.Y(0),graph.X(count*p),26,g.colors.teal,true);
      return math("X\\sim\\mathrm{Bin}("+count+","+fmt(p)+")")+"。虚线标出 "+math("\\mathbb E X="+fmt(count*p))
        +"，方差为 "+math("\\operatorname{Var}(X)="+fmt(count*p*(1-p)))+"。";
    });
  tune("binomial",parameter("count","独立试验次数",1,40,10,1));
  add("density","移动积分上限并读取阴影面积","密度在零到二分之一之间恒为二。蓝色区域表示从零累积到门槛的概率。",
    math("t"),{min:0,max:.5,step:.025,start:.25},(g,n)=>{
      const p=plot(g,[-.15,.68],[0,2.4],[59,24,467,191]);
      g.rect(p.X(0),p.Y(2),p.X(n)-p.X(0),p.Y(0)-p.Y(2),"#c5b7ee");
      g.path([p.point(-.15,0),p.point(0,0),p.point(0,2),p.point(.5,2),p.point(.5,0),p.point(.68,0)]);
      p.tickX(0);p.tickX(.5);tex(g,49,p.Y(2)+4,"2");
      return "概率由面积给出，"+math("P(X\\le "+fmt(n)+")=2\\cdot "+fmt(n)+"="+fmt(2*n))+"。";
    });
  add("cdf","把取值门槛扫过阶梯","用公平骰子的点数。填色点表示这一点已经计入概率。",
    math("x"),{min:0,max:7,step:.25,start:2.25},(g,n)=>{
      const p=plot(g,[0,7],[0,1.13],[51,25,473,194]);
      for(let k=0;k<=6;k++){
        const value=k/6;
        g.line(...p.point(k,value),...p.point(k+1,value),g.colors.accent);
        g.dot(...p.point(k,value),g.colors.accent,3.4);
        if(k<6){g.dot(...p.point(k+1,value),g.colors.accent,3.4);g.dot(...p.point(k+1,value),"white",2.1);}
        p.tickX(k);
      }
      const k=Math.min(6,Math.floor(n)),y=k/6;
      g.line(...p.point(n,0),...p.point(n,y),g.colors.teal,true);
      p.dot(n,y,g.colors.warn,5);
      return "当前计入 "+math(k)+" 个点数，所以 "+math("F("+fmt(n)+")="+k+"/6")+"。";
    });
  add("normal-curve","用均值与标准差设置正态密度","试着改变均值、标准差及阴影覆盖的标准差倍数，观察曲线下的面积。",
    "标准差",{min:.4,max:2.5,step:.05,start:1},(g,s,style,{mean,width})=>{
      const p=plot(g,[-16,16],[0,1.13],[50,21,471,192]);
      const curve=x=>density((x-mean)/s)/s,a=mean-width*s,b=mean+width*s;
      const nodes=span(a,b,60).map(x=>p.point(x,curve(x)));
      g.path([p.point(a,0),...nodes,p.point(b,0)],g.colors.pale,0,true,"#c9bbef");
      p.curve(curve);
      for(const x of [mean-2*s,mean,mean+2*s])p.tickX(x);
      const bins=240,step=2*width/bins;
      const mass=step*Array.from({length:bins},(_,i)=>density(-width+step*(i+.5))).reduce((a,b)=>a+b,0);
      return math("X\\sim N("+fmt(mean)+","+fmt(s*s)+")")+"。区间 "+math("["+fmt(a)+","+fmt(b)+"]")+
        " 的概率约为 "+math(fmt(mass,6))+"。";
    });
  tune("normal-curve",parameter("mean","均值",-6,6,0),parameter("width","阴影半宽（标准差倍数）",.1,3.8,1));
  add("law-large","扩大样本后读频率与理论值","试验概率和随机种子可编辑。使用相同的种子逐次增加样本，或换一个种子比较另一条路径。",
    "样本量",{min:1,max:2000,start:20},(g,n,style,{chance,seed})=>{
      const range=Math.max(320,Math.ceil(n/200)*200),p=plot(g,[0,range],[0,1],[55,25,473,194]),draw=uniform(seed);
      g.line(...p.point(0,chance),...p.point(range,chance),g.colors.teal,true);
      const points=[],gap=Math.max(1,Math.floor(n/280));
      let hits=0;
      for(let i=1;i<=n;i++) {
        if(draw()<chance)hits++;
        if(i%gap===0||i===1||i===n)points.push([i,hits/i]);
      }
      p.paths(points);
      p.dot(n,hits/n,g.colors.warn,4.5);
      for(const x of span(0,range,4))p.tickX(x);
      return "当前成功频率为 "+math(fmt(hits/n))+"，模型值 "+math("p="+fmt(chance))+
        "。样本均值的方差是 "+math("p(1-p)/n\\approx"+decimal(chance*(1-chance)/n))+"。";
    });
  tune("law-large",parameter("chance","成功概率",0,1,.6,.01),parameter("seed","随机种子",0,4294967295,62049,1));
  add("clt","让标准化的二项分布靠近钟形","调节投币次数。将每个概率柱的面积画成该点的质量，再叠放标准正态密度。",
    "独立投币次数",{min:2,max:50,step:2,start:6},(g,n)=>{
      const p=plot(g,[-4,4],[0,.52],[55,21,473,192]);
      const width=2/Math.sqrt(n);
      for(let k=0;k<=n;k++){
        const x=(k-n/2)*width,y=binomial(n,k)/2**n/width;
        const lo=Math.max(-4,x-width/2),hi=Math.min(4,x+width/2);
        if(lo<hi)g.rect(p.X(lo),p.Y(y),p.X(hi)-p.X(lo)-.1,p.Y(0)-p.Y(y),"#c5b6eb");
      }
      p.curve(density,g.colors.teal);
      for(const x of [-4,-2,0,2,4])p.tickX(x);
      return "当前柱形对应 "+math("Z=(S_n-n/2)/(\\sqrt{n}/2)")+"，相邻位置间距为 "+math(fmt(width))+"。";
    });
  add("markov","看晴天与雨天概率如何随转移改变","晴天仍晴概率为五分之四，雨天转晴概率为十分之三。最初一定为晴。",
    "已经过的转移次数",{min:0,max:12,start:2},(g,n)=>{
      const sunny=.6+.4*.5**n;
      tex(g,129,38,"P(\\text{晴})="+fmt(sunny));
      tex(g,391,38,"P(\\text{雨})="+fmt(1-sunny));
      g.rect(90,169-106*sunny,77,106*sunny,"#a894eb");
      g.rect(354,169-106*(1-sunny),77,106*(1-sunny),"#a2d3d0");
      g.arrow([178,90],[343,90],g.colors.accent);g.arrow([343,128],[178,128],g.colors.teal);
      tex(g,260,81,"0.2");tex(g,260,151,"0.3");
      return "一步更新把晴天概率 "+math("p")+" 变为 "+math("0.8p+0.3(1-p)=0.3+0.5p")+"。反复更新后趋于 "+math("0.6")+"。";
    });

  const sampleRandom=uniform(48572);
  const normal=()=>Math.sqrt(-2*Math.log(sampleRandom()))*Math.cos(2*Math.PI*sampleRandom());
  const samples=Array.from({length:32},()=>Array.from({length:24},normal));
  const mean=(row,n)=>row.slice(0,n).reduce((sum,value)=>sum+value,0)/n;
  add("sample-mean","重复抽样，比较样本均值的散布","每行点来自同样大小的一组独立正态样本。改变每组大小，绿色虚线仍在总体均值处。",
    "每组样本量",{min:2,max:24,step:2,start:4},(g,n)=>{
      const X=v=>276+97*v;
      const res=samples.map(row=>mean(row,n));
      g.line(X(0),37,X(0),192,g.colors.teal,true);
      g.line(51,193,488,193);
      for(const x of [-2,-1,0,1,2])tex(g,X(x),217,x);
      res.forEach((v,i)=>g.dot(X(v),57+(i%7)*18,g.colors.accent,4.4));
      tex(g,275,26,"\\mu=0");
      return "点是 "+math(32)+" 次重复的样本均值。理论上的抽样标准差是 "+math("1/\\sqrt{"+n+"}\\approx "+fmt(1/Math.sqrt(n)))+"。";
    });
  add("likelihood","改变成功次数寻找似然峰","十次独立试验中固定成功次数，令横坐标走遍可能的成功概率。",
    "成功次数",{min:0,max:10,start:4},(g,n)=>{
      const p=plot(g,[0,1],[0,1.13],[63,24,468,193]);
      const best=n/10;
      const L=z=>z**n*(1-z)**(10-n);
      p.curve(x=>L(x)/L(best));
      g.line(p.X(best),p.Y(0),p.X(best),p.Y(1),g.colors.teal,true);
      p.dot(best,1,g.colors.warn,5);
      for(const x of [0,.25,.5,.75,1])p.tickX(x);
      tex(g,220,21,"L(p)/\\max_u L(u)");
      return "这里 "+math("L(p)=p^{"+n+"}(1-p)^{"+(10-n)+"}")+"，最高点在 "+math("\\widehat p="+fmt(best))+"。";
    });
  add("intervals","一批批画出置信区间","纵向排列最近八次抽样。覆盖真值的区间用青色，错过的用红色。",
    "完成的抽样批数",{min:1,max:32,start:6},(g,n)=>{
      const band=1.96/4,X=x=>260+172*x;
      const means=samples.slice(0,n).map(row=>mean(row,16));
      const covers=v=>Math.abs(v)<=band;
      g.line(X(0),28,X(0),189,g.colors.ink,true);tex(g,260,22,"\\mu=0");
      means.slice(-8).forEach((v,i)=>{
        const color=covers(v)?g.colors.teal:g.colors.warn,y=43+18*i;
        g.line(X(v-band),y,X(v+band),y,color);
        g.dot(X(v),y,color,4.5);
      });
      g.line(55,193,465,193);
      for(const v of [-1,-.5,0,.5,1])tex(g,X(v),215,v);
      return "已经画过的 "+math(n)+" 个区间中，"+math(means.filter(covers).length)+" 个覆盖 "+math("\\mu=0")+"。每组独立抽取 "+math(16)+" 个观测。";
    });
  function gaussianTail(z){
    return span(z,8,200).reduce((sum,x,i,all)=>sum+(i===0||i===all.length-1?.5:1)*density(x),0)*(8-z)/200;
  }
  add("test-tail","移动拒绝门槛，比较两类错判","紫线是零分布，青线是给定备择下的分布。右尾紫色与左尾青色对应不同错误。",
    "右尾临界值",{min:0,max:3,step:.05,start:1.65},(g,z)=>{
      const p=plot(g,[-4,5], [0,.48],[56,23,470,193]);
      const tint=(l,r,fn,color)=>g.path([p.point(l,0),...span(l,r,65).map(x=>p.point(x,fn(x))),p.point(r,0)],color,0,true,color);
      const alt=x=>density(x-1.8);
      tint(z,5,density,"#cabcfa");tint(-4,z,alt,"#bde0d9");
      p.curve(density);p.curve(alt,g.colors.teal);
      g.line(p.X(z),p.Y(0),p.X(z),26,g.colors.warn,true);
      for(const x of [-4,-2,0,2,4])p.tickX(x);
      const alpha=gaussianTail(z),beta=gaussianTail(1.8-z);
      return "在 "+math("H_0:Z\\sim N(0,1)")+" 下，右尾概率约为 "+math(fmt(alpha))
        +"。在 "+math("H_1:Z\\sim N(1.8,1)")+" 下，未拒绝的概率约为 "+math(fmt(beta))+"。";
    });
  add("predicate-table","看哪些对象使谓词成立","论域是一到四。改变谓词的门槛，观察全称句与存在句分别什么时候为真。",
    math("t"),{min:0,max:5,start:2},(g,n)=>{
      const count=Math.min(n,4);
      for(let i=1;i<=4;i++){
        const x=63+94*i;
        g.dot(x,105,i<=n?g.colors.teal:g.colors.muted,23);
        g.text(x,110,math(i),"middle","white");
      }
      tex(g,260,50,"P(x)=(x\\le "+n+")");
      g.text(260,172,"亮色的点满足谓词");
      return math("\\forall x\\,P(x)")+" 为"+(count===4?"真":"假")+"，"
        +math("\\exists x\\,P(x)")+" 为"+(count?"真":"假")+"。当前有 "+math(count)+" 个见证。";
    });
  add("quantifier-order","比较逐行选证人与选同一列","点列表头选择固定的见证，或修改论域元素数，再比较两种量词顺序。",
    "论域元素数",{min:1,max:5,start:3},(g,n,_case,{witness})=>{
      const column=Math.min(n,witness);
      for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){
        const x=102+47*j,y=15+39*i;
        g.rect(x,y,39,33,i===j?g.colors.accent:j===column?"#f2d9df":g.colors.pale);
        g.text(x+19,y+22,math(i===j?1:0),"middle",i===j?"white":g.colors.ink);
        if(i===1) {
          tex(g,x+19,40,j);
          g.hotspot(x,19,39,28,String(j),"固定第 "+j+" 列");
        }
      }
      tex(g,415,78,"R(x,y):x=y");
      tex(g,415,122,"|D|="+n);g.editor(369,99,92,34,"n","修改论域的元素数");
      return "每行都有一个真格，所以 "+math("\\forall x\\exists y\\,R(x,y)")+" 为真。"
        +"固定第 "+math(column)+" 列时，"+(n===1?"该列全真。":"它只能满足一行。每列都只有一个真格，反过来的量词顺序为假。");
    });
  tune("quantifier-order",parameter("witness","固定的列",1,5,1,1));
  models["quantifier-order"].pick=key=>({witness:Number(key)});

  add("flow-roots","看参数穿过平衡点出现的门槛","比较速度曲线的零与下方相线的箭头，向右表示状态增大。",
    math("r"),{min:-1.2,max:1.6,step:.1,start:.7},(g,r)=>{
      const p=plot(g,[-2.2,2.2],[-5,2],[61,20,465,148]);
      const f=x=>r-x*x;
      p.curve(f);
      const zeros=r>0?[-Math.sqrt(r),Math.sqrt(r)]:r===0?[0]:[];
      for(const x of zeros){
        p.dot(x,0,g.colors.warn,4.8);
        g.dot(p.X(x),198,g.colors.warn,5);
      }
      g.line(61,198,465,198);
      for(const x of [-1.9,-1.4,-.9,-.4,0,.4,.9,1.4,1.9]){
        const v=f(x);
        if(Math.abs(v)<.02)continue;
        const a=p.X(x),dx=11*Math.sign(v);
        g.arrow([a-dx,198],[a+dx,198],g.colors.teal,1.6,5);
      }
      tex(g,396,31,"\\dot x="+fmt(r)+"-x^2");
      return r<0?"速度处处为负，没有平衡点。":r===0?"两个根在原点合并。状态从右侧接近零，从左侧远离零。":
        "相线的左根排斥附近状态，右根 "+math("\\sqrt r\\approx"+fmt(Math.sqrt(r)))+" 吸引附近状态。";
    });
  add("pitchfork","跟随参数找三条平衡支","实线表示稳定支，虚线表示失稳的零支。红色游标标出当前参数。",
    math("r"),{min:-1,max:1.55,step:.05,start:.45},(g,r)=>{
      const p=plot(g,[-1,1.6],[-1.4,1.4],[57,21,473,193]);
      g.line(...p.point(-1,0),...p.point(0,0),g.colors.teal);
      g.line(...p.point(0,0),...p.point(1.6,0),g.colors.warn,true);
      for(const sign of [-1,1])p.curve(x=>sign*Math.sqrt(x),g.colors.teal,0,1.6);
      g.line(p.X(r),21,p.X(r),193,g.colors.warn,true);
      for(const t of [-1,0,1])p.tickX(t);
      return r<=0?"只有零平衡点。"+(r===0?"临界点要从三次项判断稳定性。":""):
        "零支不稳定，另外产生 "+math("x_*=\\pm\\sqrt r\\approx\\pm "+fmt(Math.sqrt(r)))+" 两个稳定平衡点。";
    });
  function arrows(g,p,field) {
    for(const x of span(-1.5,1.5,8))for(const y of span(-1.5,1.5,8)){
      const [u,v]=field(x,y);
      const [cx,cy]=p.point(x,y),a=p.X(x+u)-cx,b=p.Y(y+v)-cy;
      const length=Math.hypot(a,b);
      if(length<1e-9)continue;
      g.arrow([cx-8*a/length,cy-8*b/length],[cx+8*a/length,cy+8*b/length],g.colors.muted,1.3,5);
    }
  }
  add("phase-spiral","调特征值实部，看轨迹向内或向外","平面箭头指出时间增加时的流动方向。绿色和紫色从不同初值出发。",
    math("a"),{min:-.8,max:.8,step:.05,start:-.25},(g,a)=>{
      const p=plot(g,[-1.8,1.8],[-1.8,1.8],[155,18,365,228]);
      arrows(g,p,(x,y)=>[a*x-y,x+a*y]);
      for(const [phase,radius,tone] of [[0,1.28,g.colors.accent],[2,.62,g.colors.teal]]){
        p.paths(span(0,13,141).map(t=>[radius*Math.exp(a*t)*Math.cos(t+phase),radius*Math.exp(a*t)*Math.sin(t+phase)]),tone);
      }
      p.dot(0,0,g.colors.warn,5);
      tex(g,424,83,"\\lambda="+fmt(a)+"\\pm i");
      return a<0?"指数因子逐渐变小，轨道螺旋趋向原点。":a>0?"指数因子增长，非零轨道螺旋远离原点。":"实部为零，线性系统给出同心闭轨线。";
    });
  add("hopf","看一个稳定圆从原点长出来","调参数。两条轨迹从不同半径出发，比较它们最后趋向原点还是同一个圆。",
    math("\\mu"),{min:-.7,max:1.5,step:.05,start:.65},(g,u)=>{
      const p=plot(g,[-1.8,1.8],[-1.8,1.8],[152,18,362,228]);
      arrows(g,p,(x,y)=>[(u-x*x-y*y)*x-y,x+(u-x*x-y*y)*y]);
      for(const [start,a,color] of [[.3,0,g.colors.accent],[1.6,1,g.colors.teal]]){
        const z0=start*start;
        p.paths(span(0,15,172).map(t=>{
          const r=Math.sqrt(u===0?z0/(1+2*z0*t):u*z0/(z0+(u-z0)*Math.exp(-2*u*t)));
          return [r*Math.cos(t+a),r*Math.sin(t+a)];
        }),color,1.9);
      }
      if(u>0)circle(g,p.point(0,0),p.X(Math.sqrt(u))-p.X(0),g.colors.warn);
      tex(g,414,72,u>0?"r_*=\\sqrt\\mu":"r_*=0");
      return u>0?"从内外两侧出发都趋向红色圆，半径为 "+math(fmt(Math.sqrt(u)))+"。":"轨迹趋向原点，此参数下没有非零周期圆。";
    });
  add("logistic","沿蛛网走，跟踪 Logistic 迭代","改映射参数，或拖动横轴上的初值点。每对竖线、横线完成一轮迭代。",
    "迭代轮数",{min:1,max:60,start:5},(g,n,style,{r,initial})=>{
      const p=plot(g,[0,1],[0,1],[157,20,367,230]);
      const f=x=>r*x*(1-x);
      p.curve(f);p.curve(x=>x,g.colors.muted);
      let x=initial,sum=0;
      for(let i=0;i<n;i++){
        const y=f(x);
        sum+=Math.log(Math.abs(r*(1-2*x)));
        g.line(...p.point(x,i?x:0),...p.point(x,y),g.colors.teal);
        g.line(...p.point(x,y),...p.point(y,y),g.colors.teal);
        x=y;
      }
      p.dot(x,x,g.colors.warn,4.8);
      g.handle(...p.point(initial,0),g.colors.accent,"initial");
      tex(g,422,50,"r="+fmt(r));tex(g,422,92,"x_"+n+"\\approx"+fmt(x));
      return "当前有限步平均对数伸缩是 "+math(Number.isFinite(sum)?fmt(sum/n):"-\\infty")+"。逐步增大迭代轮数，可观察这个平均量的变化。";
    });
  models.logistic.caseLabel="映射参数预设";
  models.logistic.casePresets=true;
  models.logistic.cases=[2.4,3.2,3.9].map(value=>({label:math(value),value}));
  tune("logistic",parameter("r","映射参数 "+math("r"),0,4,choice=>choice,.01),
    parameter("initial","初值 "+math("x_0"),0,1,.217,.001));
  models.logistic.drag=x=>({initial:(x-157)/210});

  add("simple-oscillator","调高固有角频率，比较一圈所需时间","初位移为一，初速度为零。紫线是随时间的位移。",
    "固有角频率",{min:.5,max:3,step:.1,start:1},(g,w)=>{
      const p=plot(g,[0,13],[-1.25,1.25],[60,26,467,186]);
      p.curve(t=>Math.cos(w*t));
      const period=2*Math.PI/w;
      g.line(...p.point(period,-1),...p.point(period,1),g.colors.teal,true);
      for(const [x,label] of [[0,"0"],[Math.PI,"\\pi"],[2*Math.PI,"2\\pi"],[3*Math.PI,"3\\pi"]])p.tickX(x,label);
      return math("x(t)=\\cos("+fmt(w)+"t)")+"，从起始峰值到下一次同相峰值用时 "+math("T=2\\pi/\\omega_0\\approx"+fmt(period))+"。";
    });
  add("bisection","把零点夹在可自选的区间","修改初始区间和目标平方值。每步检验中点，上下两条线显示原区间和当前区间。",
    "二分次数",{min:0,max:20,start:2},(g,n,style,{left,right,target})=>{
      let a=left,b=right;
      const f=x=>x*x-target;
      [[91,"a="+fmt(left),"left","修改原区间左端"],[202,"b="+fmt(right),"right","修改原区间右端"],
        [319,"x^2="+fmt(target),"target","修改目标平方值"],[433,"n="+n,"n","修改二分次数"]].forEach(([x,value,key,label])=>{
        tex(g,x,28,value);g.editor(x-52,5,104,33,key,label);
      });
      if(a>=b||Math.sign(f(a))===Math.sign(f(b))||f(a)===0||f(b)===0) {
        tex(g,147,77,"a="+fmt(a));tex(g,371,77,"b="+fmt(b));
        tex(g,147,133,"f(a)="+fmt(f(a)));tex(g,371,133,"f(b)="+fmt(f(b)));
        if(a>=b)return "左端需要小于右端。";
        if(f(a)===0||f(b)===0)return "端点 "+math(f(a)===0?a:b)+" 已经是零点。";
        return "两端值同号。修改区间，先让它们异号。";
      }
      const sign=Math.sign(f(a));
      const root=sign<0?Math.sqrt(target):-Math.sqrt(target);
      for(let i=0;i<n;i++){
        const m=(a+b)/2;
        if(f(m)===0) {
          tex(g,260,118,"m="+fmt(m));
          return "在第 "+math(i+1)+" 轮找到精确为零的中点。";
        }
        if(Math.sign(f(m))===sign)a=m;
        else b=m;
      }
      const X=x=>67+390*(x-left)/(right-left);
      g.line(X(left),82,X(right),82);g.line(X(a),82,X(b),82,g.colors.accent);
      g.dot(X(a),82,g.colors.teal,3.8);g.dot(X(b),82,g.colors.warn,3.8);
      tex(g,X(left),111,fmt(left));tex(g,X(right),111,fmt(right));g.dot(X(root),82,g.colors.ink,2.3);
      g.text(260,141,"当前区间放大");
      g.line(69,174,457,174,g.colors.accent);
      g.dot(69,174,g.colors.teal,4.5);g.dot(457,174,g.colors.warn,4.5);
      g.dot(69+388*(root-a)/(b-a),174,g.colors.ink,5);
      tex(g,69,211,fmt(a,9));tex(g,457,211,fmt(b,9));
      return "两端仍异号，当前区间宽度约为 "+math(decimal(b-a))+"。中点误差不超过 "+math(decimal((b-a)/2))+"。";
    });
  tune("bisection",parameter("left","原区间左端",-4,4,1,.05),parameter("right","原区间右端",-4,4,2,.05),
    parameter("target","目标平方值",.1,9,2,.05));
  add("trapezoids","用越来越细的梯形逼近曲线面积","修改积分端点和网格数量，看折线近似如何随区间改变。",
    "等分数",{min:1,max:48,start:3},(g,n,style,{left,right})=>{
      tex(g,111,28,"a="+fmt(left));g.editor(50,5,122,34,"left","修改积分左端");
      tex(g,260,28,"n="+n);g.editor(199,5,122,34,"n","修改等分数");
      tex(g,409,28,"b="+fmt(right));g.editor(348,5,122,34,"right","修改积分右端");
      if(left>=right){
        tex(g,260,119,"a="+fmt(left)+",\\quad b="+fmt(right));
        return "在这个面积演示里，取左端小于右端。";
      }
      const h=(right-left)/n;
      const p=plot(g,[left,right],[0,Math.max(left**2,right**2)*1.13],[56,52,466,190]);
      let estimate=0;
      for(let i=0;i<n;i++){
        const l=left+h*i,r=left+h*(i+1);
        g.path([p.point(l,0),p.point(l,l*l),p.point(r,r*r),p.point(r,0)],g.colors.accent,1,true,"#d9d1f0");
        estimate+=h*(l*l+r*r)/2;
      }
      p.curve(x=>x*x,g.colors.teal);
      p.tickX(left);p.tickX(right);
      const exact=(right**3-left**3)/3;
      return "梯形值约为 "+math(fmt(estimate,7))+"，积分值约为 "+math(fmt(exact,7))+
        "。此例的误差为 "+math("\\frac{(b-a)^3}{6n^2}\\approx"+decimal((right-left)**3/(6*n*n)))+"。";
    });
  tune("trapezoids",parameter("left","积分左端",-3,3,0,.1),parameter("right","积分右端",-3,3,1,.1));
  add("interpolation","增加节点看插值曲线贴近已知函数","绿色是原函数，紫色是通过每个采样点的多项式。",
    "节点个数",{min:2,max:7,start:3},(g,n)=>{
      const p=plot(g,[-1.35,1.35],[-1.55,1.55],[61,20,468,192]);
      const fn=x=>Math.sin(2.2*x),nodes=span(-1,1,n-1);
      const reconstructed=x=>nodes.reduce((sum,xj,j)=>sum+fn(xj)*nodes.reduce((basis,xk,k)=>k===j?basis:basis*(x-xk)/(xj-xk),1),0);
      p.curve(fn,g.colors.teal);
      p.curve(reconstructed,g.colors.accent);
      nodes.forEach(x=>p.dot(x,fn(x),g.colors.warn,4.2));
      for(const x of [-1,0,1])p.tickX(x);
      const v=.5;
      return math(n)+" 个节点确定次数至多 "+math(n-1)+" 的多项式。在 "+math("x=1/2")+" 处，插值约 "+math(fmt(reconstructed(v)))+"，函数值约 "+math(fmt(fn(v)))+"。";
    });
  add("euler-ode","缩小步长，让折线逼近指数解","改初值、方程系数和积分时间，再增加步数。青线是精确解，紫线是欧拉折线。",
    "到终点的步数",{min:1,max:80,start:4},(g,n,style,{rate,initial,end})=>{
      const h=end/n,exact=t=>initial*Math.exp(rate*t),path=span(0,end,n).map((x,i)=>[x,initial*(1+rate*h)**i]);
      const ys=[0,exact(0),exact(end),...path.map(p=>p[1])];
      const low=Math.min(...ys),high=Math.max(...ys),pad=Math.max(.1,(high-low)*.08);
      const p=plot(g,[0,end],[low-pad,high+pad],[56,24,466,193]);
      p.curve(exact,g.colors.teal);
      p.paths(path,g.colors.accent,2.4);
      p.dot(end,path.at(-1)[1],g.colors.warn,5);
      p.tickX(0);p.tickX(end/2);p.tickX(end);
      return math("h="+fmt(end)+"/"+n)+"。欧拉终值约 "+math(decimal(path.at(-1)[1]))+
        "，精确解终值约 "+math(decimal(exact(end)))+"，误差约 "+math(decimal(Math.abs(exact(end)-path.at(-1)[1])))+"。";
    });
  tune("euler-ode",parameter("rate","方程系数 "+math("a"),-3,3,1),
    parameter("initial","初值",-2,2,1),parameter("end","积分终点",.2,2,1));
  add("finite-difference","将左右采样点同时挪向中心","图示四次函数在原点附近的三个采样点。每格把步长减半。",
    "步长减半次数",{min:0,max:10,start:1},(g,n)=>{
      const h=2**(-n);
      const p=plot(g,[-1.08,1.08],[0,1.38],[54,20,466,191]);
      p.curve(x=>x**4);
      for(const x of [-h,0,h]){
        g.line(...p.point(x,0),...p.point(x,x**4),g.colors.teal,true);
        p.dot(x,x**4,g.colors.warn,4.8);
      }
      p.tickX(-1);p.tickX(0);p.tickX(1);
      return math("h=2^{-"+n+"}")+"。对 "+math("f(x)=x^4")+"，中心差分为 "+math("2h^2="+decimal(2*h*h))
        +"，真实二阶导数为零。";
    });
  const convexCenters=[138,382],convexRadius=89;
  add("convex-set","让同一段连线穿过圆盘与圆环","拖动任一幅图的绿色端点，改变线段。拖动线段上的点，检查凸组合是否进入右边的孔。",
    math("t"),{min:-.15,max:1.15,step:.025,start:.5},(g,t,_case,{a,b})=>{
      const u=a+(b-a)*t,r=convexRadius,y=113;
      for(const [i,x] of convexCenters.entries()){
        circle(g,[x,y],r,g.colors.accent,"#ded5f5");
        if(i)circle(g,[x,y],r*.42,g.colors.warn,"#f4f1fa");
        g.line(x+r*a,y,x+r*b,y,g.colors.ink,true);
        g.line(x+r*a,y,x+r*a,y-22,g.colors.teal,true);
        g.line(x+r*b,y,x+r*b,y+22,g.colors.teal,true);
        g.handle(x+r*a,y-22,g.colors.teal,"a"+i);
        g.handle(x+r*b,y+22,g.colors.teal,"b"+i);
        g.handle(x+r*u,y,i&&Math.abs(u)<.42?g.colors.warn:g.colors.accent,"t"+i);
      }
      g.text(138,224,"圆盘");g.text(382,224,"圆环");
      return "游标表示 "+math("(1-t)x+ty")+"。"+(t<0||t>1?"这里是线段外推。":"这里是线段上的凸组合。")
        +(Math.abs(u)<.42?"圆环的游标进入孔内，给出不凸的见证。":"当前游标未进入圆环的孔。");
    });
  tune("convex-set",parameter("a","左端点横坐标",-.98,-.43,-.78,.01),parameter("b","右端点横坐标",.43,.98,.78,.01));
  models["convex-set"].drag=(x,_y,_start,{name,values:{a,b}})=>{
    const key=name[0],value=(x-convexCenters[Number(name[1])])/convexRadius;
    return key==="t"?{n:(value-a)/(b-a)}:{[key]:value};
  };
  add("convex-function","同时比较弦与切线","沿两固定端点之间移动取样点。看函数值、弦上的高度与该点处切线的位置。",
    "凸组合系数",{min:0,max:1,step:.025,start:.5},(g,t)=>{
      const x=3*t-1,fx=x*x,sec=1+3*t;
      const p=plot(g,[-1.8,2.3],[-1,5.3],[56,21,467,191]);
      p.curve(x=>x*x,g.colors.accent);
      p.curve(y=>fx+2*x*(y-x),g.colors.teal);
      g.line(...p.point(-1,1),...p.point(2,4),g.colors.warn);
      g.line(...p.point(x,fx),...p.point(x,sec),g.colors.muted,true);
      p.dot(x,fx,g.colors.accent,5);p.dot(x,sec,g.colors.warn,5);
      p.tickX(-1);p.tickX(0);p.tickX(2);
      return "曲线值为 "+math(fmt(fx))+"，弦值是 "+math(fmt(sec))
        +"。两者差 "+math("9t(1-t)="+fmt(sec-fx))+"。青色切线给曲线的下界。";
    });
  add("linear-program","改变可行域和目标方向","设置约束线的两个截距，以及两个目标系数。读出哪些顶点最优，或让整条边都取到最优。",
    "目标系数 "+math("c_1"),{min:-4,max:4,step:.1,start:2.7},(g,a,style,{b,xMax,yMax})=>{
      const p=plot(g,[0,6.5],[0,6.5],[69,26,456,193]);
      const vertices=[[0,0],[xMax,0],[0,yMax]];
      g.path(vertices.map(s=>p.point(...s)),g.colors.teal,2,true,"#cce7e0");
      const scores=vertices.map(([x,y])=>Number((a*x+b*y).toFixed(7)));
      const value=Math.max(...scores);
      if(b)p.curve(x=>(value-a*x)/b,g.colors.warn);
      else if(a)g.line(...p.point(value/a,0),...p.point(value/a,6.5),g.colors.warn);
      const best=vertices.filter((_,i)=>scores[i]===value);
      best.forEach(v=>p.dot(...v,g.colors.warn,5));
      p.tickX(0);p.tickX(xMax);
      return "目标 "+math(fmt(a)+"x"+(b<0?"":"+")+fmt(b)+"y")+" 的最大值为 "+math(fmt(value))+"。"+
        (best.length===3?"目标恒为零，整个可行域最优。":best.length===2?"两个红点之间的整条边都最优。":
          "红点 "+math("("+best[0].join(",")+")")+" 是最优点。");
    });
  tune("linear-program",parameter("b","目标系数 "+math("c_2"),-4,4,2),
    parameter("xMax","横截距",.5,6,4),parameter("yMax","纵截距",.5,6,4));
  add("integral-program","比较连续最优与格点最优","三角形允许所有实点，紫色小点是允许的整数点。移动系数改变最大化的方向。",
    math("a"),{min:.25,max:3,step:.05,start:1.4},(g,a)=>{
      const p=plot(g,[0,3.1],[0,3.05],[69,25,456,194]);
      g.path([p.point(0,0),p.point(2.5,0),p.point(0,2.5)],g.colors.teal,1.9,true,"#dcefea");
      for(let i=0;i<=2;i++)for(let j=0;i+j<=2;j++)p.dot(i,j,g.colors.accent,4.5);
      p.curve(x=>2.5*Math.max(a,1)-a*x,g.colors.warn);
      for(const k of [0,1,2,3])p.tickX(k);
      return "最大化 "+math(fmt(a)+"x+y")+"。线性松弛的最优值为 "+math(fmt(2.5*Math.max(a,1)))
        +"，整数最优值为 "+math(fmt(2*Math.max(a,1)))+"。";
    });
  add("kkt","把不受限的最小点移过边界","目标是平方距离。只允许横坐标非负，橙点表示最优可行点。",
    math("a"),{min:-1.5,max:1.5,step:.1,start:-.6},(g,a)=>{
      const p=plot(g,[-2.15,2.2],[0,8],[53,25,468,193]);
      g.rect(p.X(0),25,p.X(2.2)-p.X(0),168,"#dceee6");
      p.curve(x=>(x-a)**2);
      const x=Math.max(a,0),l=-2*Math.min(a,0);
      p.dot(a,0,g.colors.muted,3.5);p.dot(x,(x-a)**2,g.colors.warn,5);
      g.line(...p.point(0,0),...p.point(0,8),g.colors.teal,true);
      for(const k of [-2,-1,0,1,2])p.tickX(k);
      return math("x_*="+fmt(x)+",\\quad\\lambda_*="+fmt(l))+"。"+(a<0?"边界激活且乘子为正。":"无约束最小点可行，因此可取零乘子。");
    });
  add("gradient-descent","在椭圆等值线间逐步向低处走","从左上角出发，固定步长。每格增加一次梯度更新，观察目标的下降。",
    "迭代轮数",{min:0,max:18,start:3},(g,n)=>{
      const p=plot(g,[-3.4,5.3],[-3.5,1.65],[49,17,477,222],false);
      for(const c of [1,4,9,16]){
        g.path(span(0,2*Math.PI,80).map(a=>p.point(1+Math.sqrt(c)*Math.cos(a),-1+.5*Math.sqrt(c)*Math.sin(a))),g.colors.muted,1,true);
      }
      const points=Array.from({length:n+1},(_,i)=>[1-3*.6**i,-1+1.5*(-.6)**i]);
      p.paths(points,g.colors.accent,2.6);
      points.forEach(([x,y],i)=>p.dot(x,y,i===n?g.colors.warn:g.colors.accent,3.7));
      p.dot(1,-1,g.colors.teal,4);
      return "在目标 "+math("(x-1)^2+4(y+1)^2")+" 上，当前值约为 "+math(decimal(18*.36**n))+"。";
    });
  add("network-flow","在两条路之间分配同一股流","点箭头旁的数字改变这条路的流量。下方和上方的流量加起来始终为五。",
    "上路流量",{min:0,max:5,start:2},(g,n)=>{
      const s=[73,121],a=[244,55],b=[244,185],t=[438,121];
      for(const [from,to,value,key] of [[s,a,n,"n"],[a,t,n,"n"],[s,b,5-n,"lower"],[b,t,5-n,"lower"]]){
        g.arrow(from,to,value?g.colors.accent:g.colors.muted,value?2+value*.3:1.2);
        const x=(from[0]+to[0])/2,y=(from[1]+to[1])/2-13;
        tex(g,x,y,value);g.editor(x-19,y-19,38,28,key,"修改"+(key==="n"?"上":"下")+"方路线的流量");
      }
      [s,a,b,t].forEach(([x,y],i)=>{
        g.dot(x,y,g.colors.teal,14);
        g.text(x,y+5,math(["s","u","v","t"][i]),"middle","white");
      });
      return "源点总流出与汇点总流入都是 "+math(n+"+"+(5-n)+"=5")+"。中转点流入等于流出。";
    });
  models["network-flow"].editors=[{key:"lower",label:"下路流量",min:0,max:5,step:1,read:({n})=>5-n,patch:value=>({n:5-value})}];

  add("prime-sieve","逐轮划去合数","点带框的素数，筛到使用它的这一轮。点第一格回到刚开始。",
    "划除轮数",{min:0,max:4,start:1},(g,n)=>{
      const primes=[2,3,5,7];
      for(let k=1;k<=60;k++){
        const x=42+(k-1)%10*48,y=29+Math.floor((k-1)/10)*35;
        const crossed=k===1||primes.slice(0,n).some(p=>k>p&&k%p===0);
        if(crossed) g.rect(x-18,y-15,36,27,"#e5e2ec");
        else if(primes.slice(0,n).includes(k)) g.rect(x-18,y-15,36,27,"#c9e8e1");
        tex(g,x,y+4,k);
        if(crossed) g.line(x-11,y-4,x+11,y-4,g.colors.warn);
        if(k===1||primes.includes(k))g.hotspot(x-19,y-16,38,30,String(primes.indexOf(k)+1),k===1?"回到开始":"筛到因子 "+k);
      }
      return n===0?"先划去 "+math(1)+"。每一轮保留用来筛的素数。":
        "当前已经处理 "+math(primes.slice(0,n).join(","))+"。"+(n===4
          ?"剩下的都是素数，因为六十以内的合数必有一个不超过 "+math(String.raw`\sqrt{60}`) +" 的素因子。"
          :"剩下的数还需要经过后续几轮。");
    });
  models["prime-sieve"].pick=key=>({n:Number(key)});

  add("linear-congruence","检验每个剩余类是否为解","点等式两侧的数修改。点击下方任一剩余类，可以把它的余数送到等式右边。",
    "右端的余数",{min:0,max:11,start:4},(g,b,_case,{a})=>{
      const hits=[];
      const gcd=(x,y)=>y?gcd(y,x%y):x,d=gcd(a,12);
      tex(g,154,29,a+"x");g.editor(108,6,92,34,"a","修改同余式的系数");
      tex(g,217,29,"\\equiv");
      tex(g,274,29,b);g.editor(240,6,68,34,"n","修改右端余数");
      tex(g,360,29,"\\pmod{12}");
      for(let x=0;x<12;x++){
        const u=64+x%6*78,y=83+Math.floor(x/6)*83,r=a*x%12;
        if(r===b){g.rect(u-32,y-25,64,68,"#d1eae3");hits.push(x);}
        tex(g,u,y,"x="+x);g.arrow([u,y+6],[u,y+23],g.colors.muted,1.3,4);
        tex(g,u,y+39,r);
        g.hotspot(u-32,y-22,64,69,String(x),"选用 "+x+" 对应的余数 "+r);
      }
      return math("\\gcd("+a+",12)="+d)+"。"
        +(hits.length?"它整除右端，得到 "+math(hits.length)+" 个解类 "+math(hits.join(","))+"。":"它无法整除右端，所以无解。");
    });
  tune("linear-congruence",parameter("a","同余式的系数",1,24,8,1));
  models["linear-congruence"].pick=(key,{values:{a}})=>({n:a*Number(key)%12});

  add("crt-stripes","用两道余数筛找同一个数","紫色表示第一条同余，青色表示第二条同余。读出上下两排同时点亮的列。",
    "模七的余数",{min:0,max:6,start:3},(g,r)=>{
      const X=x=>29+13.3*x;
      const answer=Array.from({length:35},(_,x)=>x).find(x=>x%5===2&&x%7===r);
      for(let x=0;x<35;x++){
        const a=x%5===2,b=x%7===r;
        g.dot(X(x),65,a?g.colors.accent:g.colors.muted,a?4:1.5);
        g.dot(X(x),117,b?g.colors.teal:g.colors.muted,b?4:1.5);
        if(x%5===0||x===34)tex(g,X(x),175,x);
      }
      g.line(X(answer),48,X(answer),163,g.colors.warn,true);
      tex(g,X(answer),215,answer);
      return math(String.raw`x\equiv 2\pmod5`) +" 与 "+math(String.raw`x\equiv `+r+String.raw`\pmod7`)
        +" 在一个共同周期中只交于 "+math(answer)+"。每加 "+math(35)+" 又得到一个解。";
    });

  add("ferrers","在同一张格图里数行与列","沿对角线转置方格。比较转置前的最大部件与转置后的部件数。",
    "选择拆分",{min:1,max:4,start:1},(g,n)=>{
      const parts=[[6,3,1],[5,4,1],[4,3,2,1],[3,3,2,2]][n-1];
      const transpose=Array.from({length:parts[0]},(_,i)=>parts.filter(p=>p>i).length);
      for(const [i,partition] of [parts,transpose].entries()){
        const left=i?320:65;
        partition.forEach((r,j)=>{
          for(let k=0;k<r;k++)g.rect(left+k*24,38+j*24,21,21,i?"#acd8ce":"#c5b8ee");
        });
        tex(g,left+65,206,partition.join("+"));
      }
      g.arrow([241,101],[294,101],g.colors.teal);
      return "转置保留方格总数 "+math(10)+"。左图的最长行长度是 "+math(parts[0])+"，等于右图的行数。";
    });

  add("necklace-orbits","在旋转前后寻找不改变的涂色","四个位置用两种颜色。改变旋转的格数，同一圈上的位置必须同色。",
    "旋转格数",{min:0,max:3,start:1},(g,n)=>{
      const positions=[[168,54],[326,54],[326,168],[168,168]];
      const labels=Array(4).fill(-1);
      let cycles=0;
      for(let i=0;i<4;i++){
        if(labels[i]>=0)continue;
        let j=i;
        do {labels[j]=cycles;j=(j+n)%4;} while(j!==i);
        cycles++;
      }
      const tones=[g.colors.accent,g.colors.teal,g.colors.warn,g.colors.ink];
      positions.forEach((p,i)=>{
        const q=positions[(i+n)%4];
        if(n){
          const [x,y]=p,[u,v]=q;
          g.arrow([x+(u-x)*.18,y+(v-y)*.18],[x+(u-x)*.81,y+(v-y)*.81],tones[labels[i]],1.6);
        }
      });
      positions.forEach(([x,y],i)=>{g.dot(x,y,tones[labels[i]],9);tex(g,x,y-15,i+1);});
      return "这次旋转把位置分成 "+math(cycles)+" 个循环，保持不变的涂色数为 "+math("2^{"+cycles+"}="+2**cycles)
        +"。四次旋转的固定数平均为 "+math(String.raw`(16+2+4+2)/4=6`)+"。";
    });

  add("hamming-spheres","比较收到的字与两个合法码字","合法码字只有全零和全一。逐位改成一，看接收字离哪个码字更近。",
    "改成一的位数",{min:0,max:5,start:2},(g,n)=>{
      const rows=[0,n,5];
      for(const [j,bits] of rows.entries()){
        g.text(42,52+j*67,["码字","接收字","码字"][j],"start");
        for(let k=0;k<5;k++){
          const x=156+k*69,y=47+j*67;
          g.rect(x-22,y-20,44,38,(k<bits)===(k<n)?"#d1eae3":"#ffe0df");tex(g,x,y+5,k<bits?1:0);
        }
      }
      return "到全零码字的距离为 "+math(n)+"，到全一码字的距离为 "+math(5-n)
        +"。两个合法码字相距 "+math(5)+"，因此以各自为中心、半径 "+math(2)+" 的纠错范围互不重叠。";
    });

  add("graph-cut","删一条边，重新寻找可达顶点","连边被删除后画成红色虚线。颜色为从第一个顶点能否沿边到达。",
    "删除第几条边",{min:0,max:7,start:2},(g,n)=>{
      const vertices=[[71,111],[176,44],[176,184],[344,184],[344,44],[450,111]];
      const edges=[[0,1],[1,2],[2,0],[2,3],[3,4],[4,5],[5,3]];
      const known=new Set([0]);
      for(let k=0;k<vertices.length;k++){
        edges.forEach(([a,b],i)=>{
          if(i+1===n)return;
          if(known.has(a))known.add(b);
          if(known.has(b))known.add(a);
        });
      }
      edges.forEach(([a,b],i)=>{
        const [x,y]=vertices[a],[u,v]=vertices[b],removed=i+1===n;
        g.line(x,y,u,v,removed?g.colors.warn:g.colors.muted,removed);
        tex(g,(x+u)/2+(i===1?-18:i===4?17:0),(y+v)/2+(i===3?-13:0),"e_{"+(i+1)+"}");
      });
      vertices.forEach(([x,y],i)=>{g.dot(x,y,known.has(i)?g.colors.teal:g.colors.accent,10);tex(g,x,y+28,"v_{"+(i+1)+"}");});
      return "从 "+math("v_1")+" 可以到达 "+math(known.size)+" 个顶点。"
        +(known.size<6?"连通分量数从一变为二，删除的边是桥。":"当前图仍连通。"+(n?"这条边可以绕行。":"请选择一条边删除。"));
    });

  add("cut-capacity","移动割的边界，比较流量上界","按所选割分组。只加从源点一侧指向另一侧的边容量。",
    "选择源点侧",{min:0,max:3,start:0},(g,n)=>{
      const points=[[68,112],[257,45],[257,177],[451,112]],names=["s","u","v","t"];
      const arcs=[[0,1,3],[0,2,2],[1,2,1],[1,3,2],[2,3,3]];
      const side=[true,Boolean(n&1),Boolean(n&2),false];
      const crossing=arcs.filter(([a,b])=>side[a]&&!side[b]);
      for(const arc of arcs){
        const [a,b,c]=arc,[x,y]=points[a],[u,v]=points[b],tone=crossing.includes(arc)?g.colors.warn:g.colors.muted;
        g.arrow([x+(u-x)*.11,y+(v-y)*.11],[u+(x-u)*.11,v+(y-v)*.11],tone,2.7);
        tex(g,(x+u)/2+(a===1&&b===2?18:0),(y+v)/2-11,c);
      }
      points.forEach(([x,y],i)=>{g.dot(x,y,side[i]?g.colors.accent:g.colors.teal,11);tex(g,x,y+30,names[i]);});
      const c=crossing.map(a=>a[2]),sum=c.reduce((a,b)=>a+b,0);
      return "红箭头从源点侧跨向汇点侧，割容量为 "+math(c.join("+")+"="+sum)
        +"。通过割的净流量至多等于此容量。";
    });

  add("empirical-cdf","跨过一个样本，累计比例就跳一次","移动门槛，数已经落在门槛左边并包含端点的观测值。",
    "门槛",{min:0,max:8,start:3},(g,t)=>{
      const data=[1,2,2,4,6,7],n=data.length;
      const F=x=>data.filter(v=>v<=x).length/n;
      const p=plot(g,[0,8],[0,1.12],[62,17,482,192]);
      for(let i=0;i<8;i++)p.paths([[i,F(i)],[i+1,F(i)]],g.colors.accent);
      [...new Set(data)].forEach(x=>p.dot(x,F(x),g.colors.accent,4));
      for(let i=0;i<=8;i++)p.tickX(i);
      g.line(p.X(t),p.Y(0),p.X(t),p.Y(F(t)),g.colors.warn,true);
      p.dot(t,F(t),g.colors.warn,6);
      return math("F_n("+t+")="+data.filter(v=>v<=t).length+"/"+n)
        +"。同值的两个观测同时计数，所以在 "+math(2)+" 处一次跳高 "+math("2/6")+"。";
    });

  add("least-squares-residual","比较直线与观测点之间的竖直距离","固定截距，调节斜率。细线是残差，越长时对平方和的影响越大。",
    "斜率",{min:0,max:2,start:1,step:.1},(g,b)=>{
      const data=[[0,.4],[1,1.4],[2,3.2],[3,3.4],[4,5.3]],p=plot(g,[0,4],[0,9],[53,20,483,194]);
      const f=x=>.5+b*x;
      let sum=0;
      p.curve(f,g.colors.accent);
      for(const [x,y] of data){
        g.line(p.X(x),p.Y(y),p.X(x),p.Y(f(x)),g.colors.warn);
        p.dot(x,y,g.colors.teal,4.5);sum+=(y-f(x))**2;
      }
      [0,1,2,3,4].forEach(x=>p.tickX(x));
      return "模型为 "+math(String.raw`\hat y=0.5+`+number(b)+"x")
        +"，竖直残差的平方和为 "+math(number(sum,3))+"。改变斜率可以使它更小。";
    });

  add("subtractive-loss","让两个近似数靠近，再观察减法","比较逐个舍入再相减，与先算精确差的结果。",
    "两数相差的十进制位",{min:2,max:9,start:4},(g,n,_case,{a,digits})=>{
      const delta=10**(-n),b=a-delta;
      const approx=Number((Number(a.toFixed(digits))-Number(b.toFixed(digits))).toFixed(digits));
      tex(g,120,42,"a="+number(a,5));g.editor(51,18,138,34,"a","修改第一个数");
      tex(g,262,42,"b=a-10^{-"+n+"}");g.editor(196,18,132,34,"n","修改两数相差的位数");
      tex(g,412,42,"\\text{舍入至}"+digits+"\\text{位小数}");g.editor(337,18,150,34,"digits","修改舍入精度");
      tex(g,260,95,String.raw`a-b=10^{-`+n+"}");
      g.rect(55,117,410,59,g.colors.pale);
      tex(g,260,152,String.raw`\mathrm{fl}(a)-\mathrm{fl}(b)=`+decimal(approx));
      tex(g,260,213,String.raw`\frac{|\mathrm{fl}(a)-\mathrm{fl}(b)-(a-b)|}{|a-b|}\approx `+number(Math.abs(approx-delta)/delta,3));
      return "两数原有的舍入误差可能与精确差相当。即使输入各自的相对误差很小，也可能无法从其舍入值恢复有效的差。";
    });
  tune("subtractive-loss",parameter("a","第一个数",-10,10,1.23456,.00001),parameter("digits","保留的小数位数",0,9,4,1));

  add("runge-error","比较两类节点的插值误差","同时增加两组节点。重点看区间两端的误差，纵轴取对数以同时显示大小差别。",
    "节点数",{min:4,max:16,start:8},(g,n)=>{
      const f=x=>1/(1+25*x*x);
      const uniform=Array.from({length:n},(_,j)=>2*j/(n-1)-1);
      const cosine=uniform.map((_,j)=>Math.cos(Math.PI*(j+.5)/n));
      const error=(xs,x)=>{
        const value=xs.reduce((sum,u,i)=>sum+f(u)*xs.reduce((p,v,j)=>i===j?p:p*(x-v)/(u-v),1),0);
        return Math.log10(Math.max(1e-5,Math.abs(value-f(x))));
      };
      const p=plot(g,[-1,1],[-5,2],[59,19,483,190]);
      p.curve(x=>error(uniform,x),g.colors.warn);p.curve(x=>error(cosine,x),g.colors.teal);
      [-1,0,1].forEach(x=>p.tickX(x));
      tex(g,326,24,String.raw`\log_{10}|p(x)-f(x)|`);
      return "红线使用等距节点，青线使用切比雪夫节点。"
        +"误差小于 "+math(String.raw`10^{-5}`)+" 的读数放在图底。增加次数时，节点的位置会改变区间端部的误差。";
    });

  add("jacobi-path","交替更新两条方程给出的坐标","一次迭代的两个新坐标都从上一轮读取。绿点是两条直线的交点。",
    "迭代次数",{min:0,max:12,start:2},(g,n)=>{
      const p=plot(g,[0,2],[0,2],[67,20,462,192]);
      p.curve(x=>4-3*x,g.colors.muted);p.curve(x=>(5-x)/4,g.colors.teal);
      const points=[[0,0]];
      for(let k=0;k<n;k++){
        const [x,y]=points.at(-1);points.push([(4-y)/3,(5-x)/4]);
      }
      p.paths(points,g.colors.accent);
      points.forEach(([x,y],i)=>p.dot(x,y,i===n?g.colors.warn:g.colors.accent,i===n?5:2.6));
      p.dot(1,1,g.colors.teal,4);
      const [x,y]=points.at(-1);
      return "第 "+math(n)+" 步得到 "+math("("+number(x,5)+","+number(y,5)+")")
        +"，到解 "+math("(1,1)")+" 的无穷范数误差是 "+math(decimal(Math.max(Math.abs(x-1),Math.abs(y-1))))+"。";
    });

  add("eigen-ratio","每次乘矩阵后重新归一化","起点的两个分量都非零。在同一单位圆上观察方向如何转向主特征向量。",
    "乘矩阵次数",{min:0,max:12,start:1},(g,n)=>{
      const center=[257,116],radius=86;
      circle(g,center,radius);g.arrow([140,116],[391,116],g.colors.muted);
      g.arrow([257,216],[257,16],g.colors.muted);
      for(let k=0;k<=n;k++){
        const x=3**k,len=Math.hypot(x,1);
        g.arrow(center,[center[0]+radius*x/len,center[1]-radius/len],k===n?g.colors.warn:g.colors.accent,k===n?3:1.2);
      }
      tex(g,410,113,String.raw`e_1`);tex(g,276,20,String.raw`e_2`);
      return "第 "+math(n)+" 轮的方向与 "+math("(3^{"+n+"},1)")+" 相同，纵横分量之比 "
        +math("3^{-"+n+"}")+" 趋于零。";
    });

  add("armijo-backtrack","缩短试探步，直到达到足够下降","起点固定在二，方向取负梯度。比较试探点的函数值与允许的上界。",
    "步长减半的次数",{min:0,max:7,start:0},(g,n)=>{
      const f=x=>x*x,p=plot(g,[-6,3],[0,37],[59,18,482,194]);
      const alpha=2**(1-n),x=2-4*alpha,bound=4-4*alpha;
      p.curve(f,g.colors.accent);p.dot(2,4,g.colors.teal,5);
      p.dot(x,f(x),g.colors.warn,6);
      g.line(p.X(x),p.Y(0),p.X(x),p.Y(f(x)),g.colors.warn,true);
      p.paths([[-2,0],[2,4]],g.colors.teal,1.6);
      return math(String.raw`\alpha=`+number(alpha,6))+" 时，"+math("f(2-4\\alpha)="+number(f(x),6))
        +"，Armijo 上界为 "+math(number(bound,6))+"。"+(f(x)<=bound?"这一步达到足够下降。":"试探值大于上界，需要缩短步长。");
    });

  add("soft-threshold","在零点两侧试不同的输入","上图画输入与近端更新的关系。黄色区间内，绝对值惩罚把输入更新到零。",
    "输入",{min:-3,max:3,start:2,step:.25},(g,v)=>{
      const t=x=>Math.sign(x)*Math.max(Math.abs(x)-1,0);
      const p=plot(g,[-3,3],[-2.5,2.5],[57,17,485,191]);
      g.rect(p.X(-1),17,p.X(1)-p.X(-1),174,"#efddba77");
      p.curve(t,g.colors.accent);p.dot(v,t(v),g.colors.warn,5);
      [-3,-1,0,1,3].forEach(x=>p.tickX(x));
      return "取 "+math("v="+number(v))+" 时，"+math(String.raw`\frac12(x-v)^2+|x|`)
        +" 的唯一极小点是 "+math("x="+number(t(v)))+"。";
    });

  add("inventory-cost","调节每次订货量，比较两笔成本","增大批量会减少订货次数，同时提高平均库存。分析哪种批量使总成本最小。",
    "订货量",{min:10,max:100,start:40,step:5},(g,q)=>{
      const order=x=>2400/x,holding=x=>x/2,total=x=>order(x)+holding(x);
      const p=plot(g,[10,100],[0,300],[61,17,488,189]);
      p.curve(order,g.colors.warn);p.curve(holding,g.colors.teal);p.curve(total,g.colors.accent);
      p.dot(q,total(q),g.colors.accent,6);
      [10,40,70,100].forEach(x=>p.tickX(x));
      return "订货成本 "+math(number(order(q),2))+"，持有成本 "+math(number(holding(q),2))
        +"，合计 "+math(number(total(q),2))+"。两项分别随批量减小与增大。";
    });

  add("planar-k4","同一组邻接关系的两种画法","切换第四个顶点的位置。核对边集保持不变，观察是否还存在边内部相交。",
    "画法",{min:1,max:2,start:1},(g,k)=>{
      const points=[[126,55],[394,55],[394,178],k===1?[126,178]:[307,96]];
      for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
        const crossing=k===1&&((i===0&&j===2)||(i===1&&j===3));
        g.line(...points[i],...points[j],crossing?g.colors.warn:g.colors.accent);
      }
      points.forEach(([x,y],i)=>{
        g.dot(x,y,g.colors.teal,8);tex(g,x+(i<2?0:18),y+(i<2?-19:26),"v_{"+(i+1)+"}");
      });
      if(k===1){g.dot(260,116.5,g.colors.warn,5);g.text(294,129,"交叉点");}
      return k===1?"红线在边的内部相交。交叉点没有被列作顶点。"
        :"现在每两条边只可能在共同端点相遇，得到 "+math("K_4")+" 的平面嵌入。共有三个有界面和一个外部面。";
    });

  add("bernstein-approximation","让多项式逼近带折角的曲线","紫线是按二项概率加权的多项式。增加次数，看折角附近的误差如何缩小。",
    "多项式次数",{min:1,max:30,start:3},(g,n)=>{
      const f=x=>Math.abs(2*x-1);
      const B=x=>Array.from({length:n+1},(_,j)=>f(j/n)*binomial(n,j)*x**j*(1-x)**(n-j)).reduce((a,b)=>a+b,0);
      const p=plot(g,[0,1],[0,1.15],[49,18,478,194]);
      p.curve(f,g.colors.teal);p.curve(B,g.colors.accent);
      [0,.5,1].forEach(x=>p.tickX(x));
      p.dot(.5,B(.5),g.colors.warn,5);
      return "在折角 "+math("x=1/2")+"，原函数值为零，当前多项式值为 "+math(number(B(.5),5))
        +"。在整个区间，误差由 "+math(String.raw`1/\sqrt{n}`) +" 统一控制。";
    });

  add("chebyshev-amplitude","在相邻极值之间观察交替振荡","调节多项式次数，青点为零点，红点为同等绝对高度的极值。",
    "次数",{min:1,max:10,start:4},(g,n)=>{
      const p=plot(g,[-1,1],[-1.28,1.28],[55,17,478,192]);
      p.curve(x=>Math.cos(n*Math.acos(x)),g.colors.accent);
      for(let j=0;j<=n;j++){
        p.dot(Math.cos(Math.PI*j/n),(-1)**j,g.colors.warn,4);
        if(j<n)p.dot(Math.cos(Math.PI*(j+.5)/n),0,g.colors.teal,4);
      }
      [-1,0,1].forEach(x=>p.tickX(x));
      return "图中是 "+math("T_{"+n+"}")+"，共有 "+math(n)+" 个零点与 "+math(n+1)
        +" 个交替极值。将它乘 "+math("2^{1-"+n+"}")+" 可把首项系数归一为一。";
    });

  add("sequence-oscillation","迭代固定点两侧的读数","每一步使用同一个更新函数。试不同斜率，看扰动衰减、保持或增长。",
    "迭代次数",{min:0,max:8,start:4},(g,n,slope)=>{
      const p=plot(g,[0,8],[-3,5],[57,22,460,191]),x0=2;
      const values=Array.from({length:n+1},(_,k)=>[k,1+slope**k*(x0-1)]);
      p.paths([[0,1],[8,1]],g.colors.teal,1.6);p.paths(values,g.colors.accent);
      values.forEach(([k,x])=>p.dot(k,x,k===n?g.colors.warn:g.colors.accent,4.2));
      [0,2,4,6,8].forEach(x=>p.tickX(x));
      return math("x_{"+n+"}-1=("+slope+")^{"+n+"}("+x0+"-1)")
        +"。当前误差的绝对值是 "+math(number(Math.abs(values.at(-1)[1]-1),5))+"。";
    });
  models["sequence-oscillation"].caseLabel="固定点处斜率";
  models["sequence-oscillation"].cases=[.5,-.5,-1,1.15].map(value=>({value,label:math(value)}));

  add("simplex-pivot","看两个基变量谁先碰到零","拖动进入变量。两条线从各自的当前值出发，向零移动。橙色虚线标出可行步长上界。",
    "进入变量的增量",{min:0,max:5,start:2,step:.25},(g,t)=>{
      const p=plot(g,[0,5],[-4.2,6.5],[58,20,478,191]);
      p.curve(x=>6-2*x,g.colors.accent);p.curve(x=>5-x,g.colors.teal);
      p.dot(t,6-2*t,g.colors.accent,5);p.dot(t,5-t,g.colors.teal,5);
      g.line(p.X(3),28,p.X(3),191,g.colors.warn,true);
      [0,1,2,3,4,5].forEach(x=>p.tickX(x));
      return math("s_1=6-2t="+number(6-2*t)+",\\quad s_2=5-t="+number(5-t))
        +"。"+(t>3?"第一个基变量已为负，这一步不可行。":t===3?"第一个基变量先为零，可以换基。":"两个基变量目前都严格为正。");
    });

  add("transport-grid","变动一个格，沿闭回路补偿","点选任一运输单元格改运量。其他三格沿闭回路调整，行和与列和保持不变。",
    "左上运量",{min:0,max:4,start:2},(g,x)=>{
      const table=[[x,4-x],[5-x,1+x]];
      g.text(363,40,"供给");g.text(93,190,"需求");
      table.forEach((row,i)=>{
        row.forEach((v,j)=>{
          const left=151+j*99,top=51+i*62;
          g.rect(left,top,90,54,i===j?"#c7e8df":"#ded7f5");
          tex(g,left+45,top+33,v);
          g.editor(left+3,top+3,84,48,["n","topRight","bottomLeft","bottomRight"][2*i+j],"修改第 "+(i+1)+" 行第 "+(j+1)+" 列运量");
        });
        tex(g,363,83+i*62,i?6:4);
      });
      tex(g,196,190,5);tex(g,295,190,5);
      return math("x_{11}="+x)+" 时，右上、左下、右下依次是 "+math([4-x,5-x,1+x].join(","))
        +"。任意移动一格，行和始终为 "+math("4,6")+"，列和始终为 "+math("5,5")+"。";
    });
  models["transport-grid"].editors=[
    {key:"topRight",label:"右上运量",min:0,max:4,step:1,read:({n})=>4-n,patch:value=>({n:4-value})},
    {key:"bottomLeft",label:"左下运量",min:1,max:5,step:1,read:({n})=>5-n,patch:value=>({n:5-value})},
    {key:"bottomRight",label:"右下运量",min:1,max:5,step:1,read:({n})=>1+n,patch:value=>({n:value-1})}
  ];

  add("dp-table","按容量分列，逐件填写最优值","每一行增加一件物品。选定容量和当前阶段，比较不装这件与装这件两种选择。",
    "考虑的物品数",{min:0,max:3,start:2},(g,n,capacity)=>{
      const weights=[2,3,4],values=[3,4,5],rows=[Array(8).fill(0)];
      for(let i=0;i<n;i++){
        const before=rows.at(-1),w=weights[i],v=values[i];
        rows.push(before.map((value,c)=>c<w?value:Math.max(value,v+before[c-w])));
      }
      g.text(63,30,"容量","end");
      for(let c=0;c<=7;c++)tex(g,97+c*52,31,c);
      rows.forEach((row,i)=>{
        const y=55+i*42;
        tex(g,53,y+20,"i="+i);
        row.forEach((val,c)=>{
          const x=97+c*52;
          g.rect(x-22,y,44,34,i===n&&c===capacity?"#bce5d9":g.colors.pale);
          tex(g,x,y+23,val);
        });
      });
      if(n===0)return "没有可装物品，每一容量的最大价值都是零。";
      const prev=rows[n-1][capacity],w=weights[n-1],v=values[n-1];
      return "第 "+math(n)+" 件重 "+math(w)+"、价值 "+math(v)+"。不装时读上一行的 "+math(prev)+"。"
        +(capacity<w?"当前容量装不下。":"装入时读剩余容量 "+math(capacity-w)+" 的格，得到 "+math(v+"+"+rows[n-1][capacity-w])+"。")
        +"本格取 "+math(rows[n][capacity])+"。";
    });
  models["dp-table"].caseLabel="当前容量";
  models["dp-table"].cases=[1,3,5,6,7].map(value=>({value,label:math(value)}));

  add("project-float","调整并行工作，观察关键路径切换","较长支路决定工期。经过红边的支路当前没有时差。",
    "下方首段耗时",{min:2,max:7,start:3},(g,n)=>{
      const top=5,bottom=n+1,finish=Math.max(top,bottom);
      const points=[[76,108],[260,49],[260,173],[438,108]];
      const names=["s","a","b","t"];
      for(const [i,j,d] of [[0,1,3],[1,3,2],[0,2,n],[2,3,1]]){
        const [x,y]=points[i],[u,v]=points[j],length=i===1||j===1?top:bottom;
        const tone=length===finish?g.colors.warn:g.colors.accent;
        g.arrow([x+(u-x)*.08,y+(v-y)*.08],[u+(x-u)*.1,v+(y-v)*.1],tone,2.5);
        tex(g,(x+u)/2,(y+v)/2+(length===top&&j!==2&&i!==2?-16:22),d);
      }
      points.forEach(([x,y],i)=>{g.dot(x,y,g.colors.teal,8);tex(g,x,y+(i===2?27:-16),names[i]);});
      return "上方支路总长 "+math(top)+"，下方总长 "+math(bottom)+"。工期取较长者 "+math(finish)
        +"，上方和下方可用时差分别是 "+math(finish-top)+ " 与 "+math(finish-bottom)+"。";
    });

  add("matrix-game","调节行方概率，读取最坏列的支付","青线和紫线对应列方分别固定两列时的期望。红点选择较低的支付。",
    "第一行的概率",{min:0,max:1,start:.25,step:.05},(g,p)=>{
      const f=x=>3*x-1,h=x=>2-3*x;
      const fig=plot(g,[0,1],[-1.1,2.2],[60,21,479,194]);
      fig.curve(f,g.colors.teal);fig.curve(h,g.colors.accent);
      fig.curve(x=>Math.min(f(x),h(x)),g.colors.warn,0,1,2.6);
      fig.dot(p,Math.min(f(p),h(p)),g.colors.warn,6);
      [0,.5,1].forEach(x=>fig.tickX(x));
      return "两列的期望支付是 "+math(number(f(p))+"\\text{ 与 }"+number(h(p)))
        +"，最坏情况下能保证 "+math(number(Math.min(f(p),h(p))))+"。在两条线相交时保证值最大。";
    });

  add("sperner-mesh","缩小三色小三角形的位置范围","边界点只能选所属面允许的颜色。加密网格，观察三个颜色相遇的区域。",
    "每条边的等分数",{min:2,max:11,start:3},(g,n)=>{
      const start=[108,199],end=[424,199],top=[266,22];
      const point=([i,j])=>[
        start[0]+((end[0]-start[0])*i+(top[0]-start[0])*j)/n,
        start[1]+((end[1]-start[1])*i+(top[1]-start[1])*j)/n
      ];
      const colorIndex=([i,j])=>{
        const indices=[n-i-j,i,j];
        return indices.indexOf(Math.max(...indices));
      };
      const shades=[g.colors.accent,g.colors.teal,g.colors.warn];
      const cells=[];
      for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
        cells.push([[i,j],[i+1,j],[i,j+1]]);
        if(i+j+2<=n)cells.push([[i+1,j],[i,j+1],[i+1,j+1]]);
      }
      const witnesses=cells.filter(cell=>new Set(cell.map(colorIndex)).size===3);
      const chosen=new Set(witnesses);
      for(const cell of cells){
        const hit=chosen.has(cell);
        g.path(cell.map(point),hit?g.colors.ink:"#b7aed2",hit?1.8:.7,true,hit?"#eed3a3":"none");
      }
      for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)g.dot(...point([i,j]),shades[colorIndex([i,j])],2.7);
      const center=[(start[0]+end[0]+top[0])/3,(start[1]+end[1]+top[1])/3];
      g.dot(...center,g.colors.ink,3);
      return "标色取最大的重心坐标。三色小三角形有 "+math(witnesses.length)+" 个。"
        +"单元边长缩为原边的 "+math("1/"+n)+"。以形心为不动点的收缩映射中，这种标色可用来追踪不动点。";
    });

  add("cdf-limit","扩大样本，比较整条经验阶梯与真实分布","两条线使用同一尺度。随着样本变多，比较最大竖直距离。",
    "样本量的倍增次数",{min:0,max:6,start:2},(g,k)=>{
      const n=4*2**k,draw=uniform(51);
      const data=Array.from({length:n},draw).sort((a,b)=>a-b);
      const p=plot(g,[0,1],[0,1.07],[59,19,478,190]);
      p.curve(x=>x,g.colors.teal);
      let previous=0,distance=0,where=0,bottom=0,top=0;
      for(const [i,x] of data.entries()){
        const low=i/n,high=(i+1)/n;
        p.paths([[previous,low],[x,low],[x,high]],g.colors.accent,1.3);
        for(const edge of [low,high]){
          const delta=Math.abs(edge-x);
          if(delta>distance){distance=delta;where=x;bottom=Math.min(edge,x);top=Math.max(edge,x);}
        }
        previous=x;
      }
      p.paths([[previous,1],[1,1]],g.colors.accent,1.3);
      g.line(p.X(where),p.Y(bottom),p.X(where),p.Y(top),g.colors.warn);
      [0,.5,1].forEach(x=>p.tickX(x));
      return "青线是均匀分布的累计概率，紫线使用前 "+math(n)+" 个观测。最大竖直距离约为 "
        +math(number(distance,4))+"。收敛定理允许有限阶段的误差反复变大或变小。";
    });

  const prefixSymbols=["\\to","\\neg","p","q"];
  add("logic-prefix","从左到右检查尚缺多少个子式","点上方的符号换一个，点下方的序号决定读到哪里。检查是否恰好在末尾填满。",
    "已读符号数",{min:0,max:4,start:2},(g,n,_variant,values)=>{
      const symbols=Array.from({length:4},(_,i)=>prefixSymbols[values["token"+i]]);
      let open=1,firstClosed=0;
      for(let k=0;k<n;k++){
        const symbol=symbols[k];
        open+=(symbol==="\\to"?2:symbol==="\\neg"?1:0)-1;
        if(open===0&&!firstClosed)firstClosed=k+1;
      }
      symbols.forEach((symbol,i)=>{
        const x=106+i*103;
        const tone=firstClosed&&i>=firstClosed?"#f7d8db":i<n?g.colors.pale:"#fff";
        g.rect(x-36,45,72,57,tone);
        tex(g,x,80,symbol);
        g.editor(x-36,45,72,57,"token"+i,"修改第 "+(i+1)+" 个符号");
        tex(g,x,130,i+1);g.hotspot(x-29,108,58,31,String(i+1),"读到第 "+(i+1)+" 个符号");
      });
      tex(g,260,157,"\\text{空位数}= "+open);
      if(firstClosed&&firstClosed<4)return "第 "+math(firstClosed)+" 个符号后已经填满。余下符号无法并入同一个公式。";
      return firstClosed?"恰好在末尾填满，得到一个合式公式。":"仍需填 "+math(Math.max(0,open))+" 个子式。";
    });
  models["logic-prefix"].caseLabel="选择符号串";
  models["logic-prefix"].cases=[
    {label:math("\\to\\,\\neg\\,p\\,q"),value:0},
    {label:math("\\neg\\,p\\,\\to\\,q"),value:1}
  ];
  tune("logic-prefix",...Array.from({length:4},(_,i)=>({...parameter("token"+i,"第 "+(i+1)+" 个符号",0,3,
    variant=>variant===1?[1,2,0,3][i]:i,1),options:[[0,"蕴涵"],[1,"否定"],[2,"变元 p"],[3,"变元 q"]]})));
  models["logic-prefix"].pick=key=>({n:Number(key)});
  models["logic-prefix"].casePresets=true;

  add("godel-encoder","把符号编号送到不同的素因数上","增加所读符号。每个符号的正整数编号成为对应素因子的指数。",
    "编码的符号数",{min:0,max:4,start:2},(g,n)=>{
      const codes=[2,1,3,1],primes=[2,3,5,7];
      const factors=primes.slice(0,n).map((p,i)=>p**codes[i]);
      const value=factors.reduce((a,b)=>a*b,1);
      for(let i=0;i<4;i++){
        const x=102+i*105;
        g.rect(x-33,41,66,48,i<n?"#c9e8e1":g.colors.pale);
        tex(g,x,73,codes[i]);
        if(i<n){g.arrow([x,96],[x,133],g.colors.teal,1.8);tex(g,x,160,primes[i]+"^{"+codes[i]+"}");}
      }
      tex(g,260,216,"N="+value);
      return (n?"分解 "+math(value)+" 后依序读取指数 "+math(codes.slice(0,n).join(","))+"，就能还原前缀。"
        :"空序列用空积 "+math(1)+" 编码。");
    });

  add("barrier-path","缩小障碍参数，观察点沿可行侧趋近边界","边界在零。试更小的参数，比较子问题的最优点与约束问题的极限解。",
    "参数减半次数",{min:0,max:11,start:2},(g,n)=>{
      const mu=2**(-n);
      const X=x=>63+396*x;
      g.line(X(0),84,X(1),84,g.colors.accent);g.line(X(0),48,X(0),132,g.colors.teal,true);
      g.dot(X(0),84,g.colors.teal,5);g.dot(X(mu),84,g.colors.warn,5);
      tex(g,X(0),115,0);tex(g,X(1),115,1);
      for(let i=0;i<=n;i++){
        const x=455-33*i;
        g.rect(x-10,171,21,23,i===n?"#e9aa8c":g.colors.pale);
        tex(g,x,190,i);
      }
      g.text(62,185,"次数","end");
      return math("x_\\mu=\\mu=2^{-"+n+"}="+decimal(mu))
        +"。每个子问题的解都严格为正，与边界的距离每轮减半，极限为零。";
    });

  add("hall-neighbors","选一组左侧顶点，数出它们所有不同邻居","依次改变选中的左点集合。边线加亮表示当前需要纳入的右侧候选。",
    "选择子集",{min:1,max:7,start:3},(g,mask)=>{
      const edges=[[0,0],[1,0],[2,1],[2,2]];
      const left=Array.from({length:3},(_,i)=>Boolean(mask&(1<<i)));
      const neighbors=new Set(edges.filter(([i])=>left[i]).map(([,j])=>j));
      const Y=i=>54+63*i;
      edges.forEach(([i,j])=>g.line(144,Y(i),375,Y(j),left[i]?g.colors.accent:"#c7c3d5"));
      left.forEach((used,i)=>{
        g.dot(144,Y(i),used?g.colors.accent:g.colors.muted,8);
        tex(g,116,Y(i)+4,"x_"+(i+1));
      });
      left.forEach((_,j)=>{
        g.dot(375,Y(j),neighbors.has(j)?g.colors.teal:g.colors.muted,8);
        tex(g,405,Y(j)+4,"y_"+(j+1));
      });
      const size=left.filter(Boolean).length;
      return "选中的集合大小 "+math("|S|="+size)+"，其中不同邻居共 "+math("|N(S)|="+neighbors.size)+"。"
        +(neighbors.size<size?"选中了一个违反 Hall 条件的子集，左侧不可能全部配对。":"这一组通过。还需检查其他子集。");
    });

  add("fibonacci-addition","从前两张卡片合出下一张","点上方的初值改变起点，点紫色卡片的下标跳到任意一步。比较同一条递推怎样生成不同的数列。",
    "下标",{min:2,max:12,start:4},(g,n,_case,{first,second})=>{
      const values=[first,second],letter=first===0&&second===1?"F":"u";
      while(values.length<=n)values.push(values.at(-1)+values.at(-2));
      tex(g,156,31,letter+"_{0}="+first);g.editor(98,8,116,32,"first","修改第一项初值");
      tex(g,364,31,letter+"_{1}="+second);g.editor(306,8,116,32,"second","修改第二项初值");
      const positions=[107,260,413];
      for(let i=0;i<3;i++){
        const j=n-2+i,x=positions[i];
        g.rect(x-54,53,108,80,i<2?"#cce8e2":g.colors.pale);
        tex(g,x,83,letter+"_{"+j+"}");
        tex(g,x,112,values[j]);
        if(i===2)g.editor(x-51,57,102,72,"n","查看另一个下标");
      }
      tex(g,184,100,"+");tex(g,336,100,"=");
      tex(g,260,183,values[n-2]+"+"+values[n-1]+"="+values[n]);
      return "每次把相邻两项相加得到下一项。前两个值确定后，后面不再需要额外选择。";
    });
  tune("fibonacci-addition",parameter("first","下标为零的初值",-9,9,0,1),parameter("second","下标为一的初值",-9,9,1,1));

  add("rational-circle","转动过基点的直线，追踪另一个圆上交点","每档斜率是有理数。读出第二交点的两个精确有理坐标。",
    "斜率分子的值",{min:-8,max:8,start:2},(g,k)=>{
      const t=k/4,d=16+k*k,u=16-k*k,v=8*k;
      const origin=[263,115],r=80,X=x=>origin[0]+r*x,Y=y=>origin[1]-r*y;
      circle(g,origin,r,g.colors.accent);
      g.line(131,115,397,115);g.line(263,24,263,206);
      g.line(X(-1),Y(0),X(u/d),Y(v/d),g.colors.teal);
      g.dot(X(-1),Y(0),g.colors.accent,6);g.dot(X(u/d),Y(v/d),g.colors.warn,6);
      tex(g,X(-1)-14,106,"A","end");tex(g,X(u/d)+15,Y(v/d)+5,"P","start");
      tex(g,260,225,"t="+k+"/4");
      return "斜率为 "+math(number(t,2))+"，另一交点精确坐标是 "+math("("+u+"/"+d+","+v+"/"+d+")")
        +"。横、纵坐标的平方和为一。";
    });

  add("projection-support","把圆外的点移向圆盘的边界","青线经过投影点。橙色虚线始终放在投影点与圆外点的中间。观察两条线何时重合。",
    "横坐标",{min:1,max:2.5,step:.05,start:1.8},(g,x)=>{
      const origin=[185,116],radius=72;
      const X=t=>origin[0]+t*radius;
      circle(g,origin,radius,g.colors.accent,"#e4ddf7");
      g.line(X(-1.35),116,X(2.85),116,g.colors.muted);
      g.line(X(1),24,X(1),197,g.colors.teal);
      if(x>1)g.line(X((1+x)/2),24,X((1+x)/2),197,g.colors.warn,true);
      g.dot(X(1),116,g.colors.teal,5);
      g.handle(X(x),116,g.colors.warn);
      tex(g,X(1),216,"p=(1,0)");
      tex(g,X(x),98,"u");
      return x>1
        ?"投影的横坐标是 "+math(1)+"，外点的横坐标是 "+math(fmt(x))+"。取 "+math("x_1="+fmt((1+x)/2))+"，两侧都有严格间距。"
        :"外点已经移到边界。此时直线 "+math("x_1=1")+" 支撑圆盘，严格间距缩为零。";
    });
  models["projection-support"].drag=x=>(x-185)/72;

  add("subgradient-slope","试着用一条直线托住绝对值曲线","两条图线都经过原点。改变橙色直线斜率，观察什么时候整条橙线位于紫线下方。",
    "直线斜率",{min:-2,max:2,step:.1,start:1.4},(g,m)=>{
      const p=plot(g,[-2,2],[-4.3,4.3],[59,24,471,198]);
      p.curve(x=>Math.abs(x),g.colors.accent);
      p.curve(x=>m*x,Math.abs(m)>1?g.colors.warn:g.colors.teal);
      p.dot(0,0,g.colors.ink,4);
      g.handle(...p.point(1.75,1.75*m),g.colors.warn);
      [-2,-1,0,1,2].forEach(x=>p.tickX(x));
      tex(g,448,15,"f(x)=|x|","end");
      const t=m>0?1:-1;
      return Math.abs(m)>1
        ?math("g="+fmt(m))+" 不满足支撑条件。代入 "+math("x="+t)+"，直线值 "+math(fmt(m*t))+" 高于函数值 "+math(1)+"。"
        :math("g="+fmt(m))+" 满足支撑条件，因为 "+math("gx\\le |g|\\,|x|\\le |x|")+" 对所有实数成立。";
    });
  models["subgradient-slope"].drag=(_x,y)=>((198-y)*8.6/174-4.3)/1.75;

  add("gradient-objective-rates","逐步比较目标误差与理论上界","对固定的二次目标执行梯度法。切换曲率，对比当前误差与按强凸参数给出的上界。",
    "迭代次数",{min:0,max:22,step:1,start:4},(g,k,m=1)=>{
      const L=8,step=1/L;
      const q=1-m*step;
      const values=Array.from({length:k+1},(_,i)=>[i,(m*q**(2*i)+(i===0?L:0))/2]);
      const initial=values[0][1];
      const p=plot(g,[0,22],[-15,1],[61,24,471,198]);
      p.paths(Array.from({length:23},(_,i)=>[i,Math.log10(initial*q**i)]),g.colors.teal,1.6);
      p.paths(values.map(([i,v])=>[i,Math.log10(v)]),g.colors.accent,2.5);
      const error=values[k][1];
      p.dot(k,Math.log10(error),g.colors.warn,5);
      [0,5,10,15,20].forEach(x=>p.tickX(x));
      tex(g,66,16,"\\log_{10}(f(x_k)-f^*)","start");
      return "紫线为实际误差 "+math(decimal(error))+"。青线取 "+math("q^k(f(x_0)-f^*)")+
        "，其中 "+math("q=1-m/L="+fmt(q))+"。紫线始终处在上界以下。";
    });
  models["gradient-objective-rates"].caseLabel="最小曲率";
  models["gradient-objective-rates"].cases=[.5,1,2,4].map(value=>({value,label:math("m="+value)}));

  add("steepest-quadratic-rate","改变二次目标的曲率比，比较精确线搜索的下降","每轮求负梯度直线上真正最低的点。青线是定理给出的误差上界，紫线是计算结果。",
    "迭代次数",{min:0,max:22,step:1,start:4},(g,k,m=1)=>{
      const L=8;
      const q=((L-m)/(L+m))**2;
      let x=1/m,y=1.25/L,step=0;
      const error=()=> (m*x*x+L*y*y)/2;
      const initial=error(),readings=[[0,Math.log10(initial)]];
      for(let i=1;i<=k;i++){
        const a=m*x,b=L*y;
        step=(a*a+b*b)/(m*a*a+L*b*b);
        x-=step*a;
        y-=step*b;
        readings.push([i,Math.log10(error())]);
      }
      const p=plot(g,[0,22],[-24,1],[61,24,471,198]);
      p.paths(Array.from({length:23},(_,i)=>[i,Math.log10(initial*q**i)]),g.colors.teal,1.6);
      p.paths(readings,g.colors.accent,2.5);
      const [last,logError]=readings[k];
      g.handle(...p.point(last,Math.max(-23.5,Math.min(.5,logError))),g.colors.warn);
      [0,5,10,15,20].forEach(i=>p.tickX(i));
      tex(g,66,16,"\\log_{10}(f(x_k)-f_*)","start");
      return "条件数为 "+math("\\kappa="+fmt(L/m))+"，每一步误差至多保留 "+math(fmt(q))+" 倍。"+
        (k?"当前精确步长为 "+math(fmt(step))+"，误差为 "+math(decimal(error()))+"。":"向右拖动橙点，开始精确线搜索。");
    });
  models["steepest-quadratic-rate"].caseLabel="最小曲率";
  models["steepest-quadratic-rate"].cases=models["gradient-objective-rates"].cases;
  models["steepest-quadratic-rate"].drag=x=>22*(x-61)/410;

  add("penalty-distance","看二次罚与绝对值罚怎样逼近约束","目标在横坐标一处最低，等式约束要求横坐标为零。加大两种罚权，分别读出最小点。",
    "罚权加倍次数",{min:0,max:10,step:1,start:1},(g,n)=>{
      const weight=2**(n-2);
      const minimizers=[1/(1+weight),Math.max(0,1-weight)];
      const X=x=>84+370*x;
      g.line(X(0),31,X(0),184,g.colors.teal,true);
      [77,154].forEach((y,i)=>{
        const x=minimizers[i];
        g.line(X(0),y,X(1),y,g.colors.muted);
        g.dot(X(0),y,g.colors.teal,4);
        g.dot(X(x),y,g.colors.warn,6);
        g.text(X(0),y-18,i?"绝对值罚":"二次罚","start");
        tex(g,467,y-18,number(x,4),"end");
      });
      tex(g,X(0),211,0);tex(g,X(1),211,1);
      return math("\\mu="+number(weight))+" 时，二次罚解为 "+math("1/(1+\\mu)")+"，趋向零。绝对值罚解为 "+
        math("\\max\\{0,1-\\mu\\}")+"，罚权达到一后即可满足等式。";
    });

  add("prime-power-lift","把一个根的七种代表逐一提升","从模七的一个根开始。当前模数乘七后，检查属于原根类的七个候选，橙格给出成功的提升。",
    "当前模数的指数",{min:1,max:5,step:1,start:1},(g,k)=>{
      const target=2;
      let root=3;
      for(let j=1;j<k;j++){
        const modulus=7**j;
        root=Array.from({length:7},(_,i)=>root+i*modulus).find(x=>(x*x-target)%(7*modulus)===0);
      }
      const modulus=7**k,next=7*modulus;
      const choices=Array.from({length:7},(_,j)=>root+j*modulus);
      const remainders=choices.map(x=>(x*x-target)%next);
      const win=remainders.indexOf(0);
      tex(g,66,26,"x\\equiv "+root+"\\pmod{"+modulus+"}","start");
      g.text(42,101,"候选");
      g.text(42,148,"余数");
      choices.forEach((x,i)=>{
        const u=94+62*i;
        g.rect(u-28,59,56,106,i===win?"#f3dfc4":g.colors.pale);
        tex(g,u,103,x);
        tex(g,u,151,remainders[i]);
      });
      tex(g,260,213,"x^2-2\\equiv 0\\pmod{"+next+"}");
      return "七个候选的余数恰有一个零。唯一提升是 "+math(choices[win])+
        "。此例每轮仍有 "+math("2x\\not\\equiv0\\pmod7")+"，所以可以继续提升。";
    });

  const primesForCounting=Array.from({length:255},(_,i)=>i+2)
    .filter(n=>Array.from({length:Math.floor(Math.sqrt(n))-1},(_,j)=>j+2).every(d=>n%d!==0));
  add("prime-count-scales","把三种素数统计换到同一个尺度","紫线是素数计数乘上对数再除以横坐标，青线只累计素数的对数，橙线还累计素数幂。后两条累计值再除以横坐标。",
    "统计到的整数",{min:2,max:256,step:1,start:43},(g,n)=>{
      const rows=[];
      let count=0,theta=0,psi=0,primeIndex=0;
      const weights=new Map();
      for(const prime of primesForCounting){
        for(let power=prime;power<=n;power*=prime)weights.set(power,Math.log(prime));
      }
      for(let x=2;x<=n;x++){
        if(primesForCounting[primeIndex]===x){primeIndex++;count++;theta+=Math.log(x);}
        psi+=weights.get(x)||0;
        rows.push([x,count*Math.log(x)/x,theta/x,psi/x]);
      }
      const p=plot(g,[2,256],[0,1.5],[55,24,473,189]);
      const curves=[g.colors.accent,g.colors.teal,g.colors.warn];
      g.line(...p.point(2,1),...p.point(256,1),g.colors.muted,true);
      for(const [i,color] of curves.entries()){
        p.paths(rows.map(row=>[row[0],row[i+1]]),color,1.8);
        p.dot(n,rows.at(-1)[i+1],color,3.5);
      }
      [2,64,128,192,256].forEach(i=>p.tickX(i));
      tex(g,111,16,"\\pi(x)\\ln(x)/x");tex(g,260,16,"\\vartheta(x)/x");tex(g,405,16,"\\psi(x)/x");
      return math("\\pi("+n+")="+count)+"，归一化后的三个读数为 "+
        math(rows.at(-1).slice(1).map(v=>fmt(v,3)).join(",\\;"))+
        "。素数幂只给橙线增加额外权重。";
    });

  add("circle-lattice-count","扩大整数半径，数圆里的格点","只给圆盘上或内部的整点着色。把格点计数和半径相同的圆盘面积放在一起比较。",
    "圆的半径",{min:1,max:14,step:1,start:4},(g,r)=>{
      const center=[156,111],scale=6.4;
      circle(g,center,r*scale,g.colors.accent,"#e5def6");
      g.line(54,111,258,111);g.line(156,12,156,210);
      let count=0;
      for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++){
        if(x*x+y*y>r*r)continue;
        count++;
        g.dot(center[0]+x*scale,center[1]-y*scale,g.colors.teal,1.7);
      }
      const area=Math.PI*r*r;
      g.text(320,58,"格点个数","start");
      tex(g,467,59,count,"end");
      g.text(320,109,"圆盘面积","start");
      tex(g,467,110,fmt(area,2),"end");
      g.text(320,160,"计数除以面积","start");
      tex(g,467,161,fmt(count/area,4),"end");
      tex(g,156,226,"x^2+y^2\\le "+r+"^2");
      return "圆盘内和边界上一共有 "+math(count)+" 个格点；计数与面积的比约为 "+math(fmt(count/area,4))+
        "。相对误差趋零允许有限半径的比值在一上下波动。";
    });

  add("directed-reachability","选一个起点，沿箭头找可达顶点","切换图的连边方式，再换起点。青色顶点可以从橙色起点沿箭头到达。",
    "起点编号",{min:1,max:4,step:1,start:2},(g,n,variant)=>{
      const examples=[[[0,1],[0,2],[1,3],[2,3]],[[0,1],[1,2],[2,3]],[[0,1],[1,2],[2,3],[3,0]]];
      const arcs=examples[variant];
      const reachable=start=>{
        const seen=new Set([start]),queue=[start];
        for(const u of queue)for(const [a,b] of arcs){
          if(a===u&&!seen.has(b)){seen.add(b);queue.push(b);}
        }
        return seen;
      };
      const positions=variant===0?[[100,112],[260,48],[260,175],[420,112]]:[[155,48],[365,48],[365,175],[155,175]];
      const reached=reachable(n-1);
      for(const [a,b] of arcs)vertexArrow(g,positions[a],positions[b],reached.has(a)?g.colors.teal:g.colors.muted,12);
      positions.forEach(([x,y],i)=>{
        const color=i===n-1?g.colors.warn:reached.has(i)?g.colors.teal:g.colors.muted;
        g.dot(x,y,color,12);g.text(x,y+5,math(i+1),"middle","#fff");
      });
      return "从 "+math(n)+" 出发能到达 "+math("\\{"+[...reached].sort().map(i=>i+1).join(",")+"\\}")+
        "。"+["去掉箭头后全图连通，但顶点二与三之间的可达性需逐对检查。",
          "有向链上早出现的点能到达后面的点，反向未必可达。",
          "图形成有向圈，换到任一起点仍可到达全体。"][variant];
    });
  models["directed-reachability"].caseLabel="切换边的方向结构";
  models["directed-reachability"].cases=[
    {value:0,label:"分叉与汇合"},{value:1,label:"有向链"},{value:2,label:"有向圈"}
  ];

  add("fleury-tour","走完一条边就将它从可选清单移出","两个三角形共享一个顶点。沿算法选出的顺序前进，留意每条边只被使用一次。",
    "已走的边数",{min:0,max:6,step:1,start:1},(g,k)=>{
      const positions=[[260,115],[103,55],[103,177],[417,55],[417,177]];
      const walk=[0,1,2,0,3,4,0];
      const current=walk[k];
      for(let i=0;i<6;i++){
        const a=positions[walk[i]],b=positions[walk[i+1]];
        if(i<k)vertexArrow(g,a,b,g.colors.teal,12);
        else g.line(...a,...b,i===k?g.colors.accent:g.colors.muted);
      }
      positions.forEach(([x,y],i)=>{
        g.dot(x,y,i===current?g.colors.warn:g.colors.accent,12);
        g.text(x,y+5,math("v_"+(i+1)),"middle","#fff");
      });
      const visited=walk.slice(0,k+1).map(i=>"v_"+(i+1)).join("\\to ");
      return math(visited)+"。已经走过 "+math(k)+" 条不同边。"+(k===6
        ?"回到起点并用完全部边，得到欧拉回路。"
        :"紫线是下一条将走的边。青箭头记录已用边的方向。");
    });

  add("triangulated-degree-sum","每次在三角面里加一个顶点","给新顶点接上面上的三个顶点。数各点的度，再看总差怎样变化。",
    "插入的顶点数",{min:0,max:6,step:1,start:1},(g,k)=>{
      const positions=[[63,186],[256,31],[449,186],[256,126]];
      const edges=[[0,1],[1,2],[2,0],[0,3],[1,3],[2,3]];
      const faces=[[0,1,3],[1,2,3],[2,0,3]];
      for(let i=0;i<k;i++){
        const [a,b,c]=faces.shift();
        const coords=[positions[a],positions[b],positions[c]];
        const vertex=positions.length;
        positions.push([coords.reduce((total,pos)=>total+pos[0],0)/3,coords.reduce((total,pos)=>total+pos[1],0)/3]);
        for(const j of [a,b,c])edges.push([j,vertex]);
        faces.push([a,b,vertex],[b,c,vertex],[c,a,vertex]);
      }
      const degrees=positions.map(()=>0);
      for(const [a,b] of edges){
        g.line(...positions[a],...positions[b],b===positions.length-1&&k?g.colors.teal:g.colors.muted);
        degrees[a]++;degrees[b]++;
      }
      positions.forEach(([x,y],i)=>{
        g.dot(x,y,i===positions.length-1&&k?g.colors.warn:g.colors.accent,9);
        g.text(x,y+5,math(degrees[i]),"middle","white");
      });
      const total=degrees.reduce((sum,degree)=>sum+6-degree,0);
      tex(g,261,217,"\\sum_{v\\in V}(6-d(v))="+total);
      return "新顶点度数为三，使总差增加三。它的三个邻居的度各加一，使总差减少三。"+
        "当前有 "+math(positions.length)+" 个顶点，带符号总差仍为 "+math(total)+"。";
    });

  add("latin-square-overlay","叠两个拉丁方，逐格读有序对","按行读取有序对。改变第二个拉丁方以后，找出哪一格最先出现重复。",
    "已读取的格数",{min:1,max:9,step:1,start:4},(g,n,variant)=>{
      const pairs=Array.from({length:9},(_,i)=>{
        const row=Math.floor(i/3),col=i%3;
        return [(row+col)%3,(row+(variant===0?2:1)*col)%3].join(",");
      });
      const seen=new Set();
      let duplicates=0;
      pairs.forEach((pair,i)=>{
        const x=75+75*(i%3),y=51+56*Math.floor(i/3);
        const duplicate=i<n&&seen.has(pair);
        if(i<n)seen.add(pair);
        if(duplicate)duplicates++;
        g.rect(x-33,y-20,66,48,duplicate?"#f4d6d7":i<n?"#d4eae5":g.colors.pale);
        tex(g,x,y+10,"("+pair+")");
        g.hotspot(x-33,y-20,66,48,String(i+1),"读到第 "+(i+1)+" 格");
      });
      g.text(384,51,"不同有序对");
      tex(g,384,86,seen.size);
      g.text(384,132,"重复格数");
      tex(g,384,166,duplicates);
      return "已读 "+math(n)+" 格，出现 "+math(seen.size)+" 种有序对。"+
        (duplicates?"已有重对，因此两个拉丁方不正交。":n===9?"九格的有序对两两不同，因此两方正交。":"目前没有重复，继续读完九格再下结论。");
    });
  models["latin-square-overlay"].caseLabel="第二个方阵";
  models["latin-square-overlay"].pick=key=>({n:Number(key)});
  models["latin-square-overlay"].cases=[
    {value:0,label:"换过列的方阵"},{value:1,label:"与第一方阵相同"}
  ];

  add("single-bit-syndrome","翻转一位，再按列读出错误位置","下排是接收到的字。它的综合由所有为一的位置对应的校验列异或得到。改变翻转位置，看结果对应哪一列。",
    "翻转位（零为不翻转）",{min:0,max:7,step:1,start:3},(g,n)=>{
      const sent=[1,0,1,1,0,1,0];
      const bits=sent.map((b,i)=>i+1===n?1-b:b);
      const syndrome=bits.reduce((value,b,i)=>b?value^(i+1):value,0);
      const column=j=>j.toString(2).padStart(3,"0");
      sent.forEach((bit,i)=>{
        const x=97+59*i,y=73;
        g.rect(x-23,y-31,46,119,i+1===n?"#f3d9c0":g.colors.pale);
        tex(g,x,y-10,column(i+1));
        tex(g,x,y+29,bit);
        tex(g,x,y+70,bits[i]);
      });
      g.text(40,65,"校验列");
      g.text(40,104,"发出");
      g.text(40,145,"收到");
      tex(g,261,207,"Hr=("+column(syndrome).split("").join(",")+")^T");
      return "收到字的综合为 "+math(column(syndrome))+"。"+
        (syndrome?"它等于第 "+math(syndrome)+" 列，在至多一位错误的假设下，可把这一位翻回。":"它为零，收到的字通过校验。");
    });

  add("truth-table-normal-form","逐行把真值表翻译成范式","点中间的真值切换真假，点左侧的赋值查看到这一行的翻译。可切换两种主范式。",
    "已检查的行数",{min:0,max:4,step:1,start:2},(g,n,variant,values)=>{
      const rows=[[0,0],[0,1],[1,0],[1,1]],cnf=variant===1;
      const clause=(p,q)=>[(cnf?p:!p)?"\\neg P":"P",(cnf?q:!q)?"\\neg Q":"Q"].join(cnf?"\\lor ":"\\land ");
      const terms=[];
      ["P","Q","f(P,Q)"].forEach((x,i)=>tex(g,[75,126,207][i],24,x));
      g.text(381,24,cnf?"排除该行的析取项":"选中该行的合取项");
      rows.forEach(([p,q],i)=>{
        const y=63+45*i,truth=values["truth"+i];
        const selected=(cnf?!truth:truth)&&i<n;
        if(i<n)g.rect(47,y-23,428,34,selected?"#d9ece7":g.colors.pale);
        tex(g,75,y,p);tex(g,126,y,q);tex(g,207,y,truth?1:0);
        g.hotspot(48,y-24,107,36,"row"+i,"检查到第 "+(i+1)+" 行");
        g.hotspot(175,y-24,64,36,"truth"+i,"切换第 "+(i+1)+" 行的真值");
        if(selected){
          const term=clause(p,q);terms.push(term);tex(g,378,y,term);
        }
      });
      if(!terms.length)return "已读 "+math(n)+" 行。"+(n===4?"全部行都已检查，空"+(cnf?"合取等于 ":"析取等于 ")+math(cnf?1:0)+"。":"暂时没有要保留的项。");
      const result=terms.map(term=>"("+term+")").join(cnf?"\\land ":"\\lor ");
      return "已收集的式子为 "+math(result)+"。"+(n===4?"四行都已检查，得到完整范式。":"继续检查余下各行。");
    });
  models["truth-table-normal-form"].caseLabel="目标范式";
  models["truth-table-normal-form"].cases=[
    {value:0,label:"主析取范式"},{value:1,label:"主合取范式"}
  ];
  tune("truth-table-normal-form",...[1,1,0,1].map((value,i)=>parameter("truth"+i,"第 "+(i+1)+" 行的真值",0,1,value,1)));
  models["truth-table-normal-form"].pick=(key,{values})=>key.startsWith("row")?{n:1+Number(key.slice(3))}:{[key]:1-values[key]};

  add("shifted-inverse-iteration","移位靠近哪个特征值，就放大哪个分量","从两个分量相等的向量出发。每步先解移位方程，再把新向量归一化。比较绿色目标轴与当前橙色方向。",
    "迭代次数",{min:0,max:10,step:1,start:2},(g,k,shift)=>{
      const a=1/(1-shift),b=1/(3-shift);
      const center=[172,111],radius=77;
      const target=Math.abs(a)>Math.abs(b)?0:Math.abs(a)<Math.abs(b)?1:-1;
      const direction=(i)=>{
        const x=a**i,y=b**i,scale=Math.hypot(x,y);
        return [x/scale,y/scale];
      };
      const Point=([x,y])=>[center[0]+radius*x,center[1]-radius*y];
      circle(g,center,radius,g.colors.muted);
      g.line(...Point([-1,0]),...Point([1,0]),target===0?g.colors.teal:g.colors.muted);
      g.line(...Point([0,-1]),...Point([0,1]),target===1?g.colors.teal:g.colors.muted);
      for(let i=0;i<k;i++)g.dot(...Point(direction(i)),g.colors.accent,3);
      g.arrow(center,Point(direction(k)),g.colors.warn,2.6);
      tex(g,274,115,"e_1","start");tex(g,177,24,"e_2","start");
      tex(g,391,55,"A=\\operatorname{diag}(1,3)");
      tex(g,391,106,"\\sigma="+fmt(shift));
      const [x,y]=direction(k);
      tex(g,391,157,"v_{"+k+"}\\approx("+fmt(x,3)+","+fmt(y,3)+")");
      if(target<0)return "移位到两个特征值的距离相同，两个分量的绝对值每轮保持相等，方向无法收敛到其中一条特征轴。";
      const minor=Math.abs(target===0?y:x),major=Math.abs(target===0?x:y);
      return "当前次要分量与主要分量的绝对比约为 "+math(decimal(minor/major))+"。"+
        math("\\sigma="+fmt(shift))+" 更靠近特征值 "+math(target===0?1:3)+"，方向逐步贴近对应的特征轴。";
    });
  models["shifted-inverse-iteration"].caseLabel="移位值";
  models["shifted-inverse-iteration"].cases=[0,2,2.8].map(value=>({value,label:math(value)}));

  add("normal-sample-projection","沿均值轴或残差轴移动两个观测","同一张图把两次观测作为坐标。选择移动方向，观察哪个统计量改变，哪个保持固定。",
    "沿轴移动的距离",{min:-1.8,max:1.8,step:.1,start:.8},(g,t,variant)=>{
      const a=variant===0?t:.6,b=variant===0?1:t;
      const p=plot(g,[-3.1,3.1],[-3.1,3.1],[55,17,240,202]);
      const axes=[[1,1],[1,-1]],values=[a,b];
      const coordinate=(direction,length)=>direction.map(d=>d*length/Math.SQRT2);
      const z=[(a+b)/Math.SQRT2,(a-b)/Math.SQRT2];
      axes.forEach((axis,i)=>{
        const point=coordinate(axis,values[i]);
        g.line(...p.point(...coordinate(axis,-3.8)),...p.point(...coordinate(axis,3.8)),i?g.colors.teal:g.colors.accent);
        g.line(...p.point(...point),...p.point(...z),g.colors.muted,true);
        p.dot(...point,i?g.colors.teal:g.colors.accent,4);
      });
      p.dot(...z,g.colors.warn,6);
      tex(g,252,117,"Z_1");tex(g,161,31,"Z_2");
      g.text(372,51,"标准化后的均值方向");
      tex(g,382,82,"a=(Z_1+Z_2)/\\sqrt2="+fmt(a,2));
      g.text(372,132,"标准化后的残差方向");
      tex(g,382,163,"b=(Z_1-Z_2)/\\sqrt2="+fmt(b,2));
      return "在两次标准正态观测中，均值为 "+math("a/\\sqrt2")+"，样本方差为 "+math("b^2="+fmt(b*b,3))+
        "。两条正交轴下的标准正态联合密度可以拆成两个单变量密度。";
    });
  models["normal-sample-projection"].caseLabel="移动方向";
  models["normal-sample-projection"].cases=[
    {value:0,label:"均值轴"},{value:1,label:"残差轴"}
  ];

  window.AtlasTextbookModels=models;
})();

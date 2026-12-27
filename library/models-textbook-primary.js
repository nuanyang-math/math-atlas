(() => {
  "use strict";

  const {math:m,number:num,span,plot,circle,diagram}=AtlasPlots;
  const models=Object.create(null);
  const unit=(value,name)=>num(value)+"\\,\\text{"+name+"}";
  const write=(g,x,y,value,anchor="middle",color=g.colors.ink)=>g.text(x,y,m(value),anchor,color);
  const field=(key,label,min,max,start,step=1)=>({key,label,min,max,start,step});
  const palette={lavender:"#e8e2f9",mint:"#d7eee7",peach:"#f8e5bd",rose:"#f6dce0"};
  const sum=values=>values.reduce((a,b)=>a+b,0);
  const less=(a,b)=>a<b?"<":a>b?">":"=";
  const rad=d=>d*Math.PI/180;
  const polar=([x,y],r,angle)=>[x+r*Math.cos(angle),y-r*Math.sin(angle)];
  function add(key,title,prompt,parameter,range,draw,{parameters=[],cases,caseLabel,drag,pick}={}) {
    const model=diagram(title,prompt,parameter,range,draw);
    if(parameters.length)model.parameters=parameters;
    if(cases) {
      model.caseLabel=caseLabel;
      model.cases=cases.map((label,value)=>({label,value}));
    }
    if(drag)model.drag=drag;
    if(pick)model.pick=pick;
    models[key]=model;
  }

  function drawDots(g,n,left,top,columns,color,{gap=27,radius=7}={}) {
    for(let i=0;i<n;i++)g.dot(left+(i%columns)*gap,top+Math.floor(i/columns)*gap,color,radius);
  }
  add("p-count","给两组物品逐个配对","点两排里的空位添圆点，点已有的圆点从那里收回。上下同一列的圆点可以配对。","紫点数量",
    {min:0,max:15,start:7},(g,a,choice,{b})=>{
      const left=72,gap=25,paired=Math.min(a,b);
      for(let i=0;i<paired;i++)g.line(left+i*gap,82,left+i*gap,137,g.colors.muted,true);
      drawDots(g,a,left,73,15,g.colors.accent,{gap});
      drawDots(g,b,left,146,15,g.colors.teal,{gap});
      for(const [key,count,y] of [["n",a,73],["b",b,146]])for(let i=0;i<15;i++){
        const x=left+i*gap;
        if(i>=count)g.dot(x,y,"#d0c9e5",2.7);
        g.hotspot(x-9,y-11,18,22,key+"-"+i,(key==="n"?"紫点":"绿点")+"调到 "+(i<count?i:i+1)+" 个");
      }
      write(g,260,206,a+less(a,b)+b);
      const difference=Math.abs(a-b);
      return "配成 "+m(paired)+" 对。"+(a===b?"两组都没有剩下，数量一样多。":
        (a>b?"紫色":"绿色")+"还有 "+m(difference)+" 个没配上，所以这一组多 "+m(difference)+" 个。");
    },{parameters:[field("b","绿点数量",0,15,5)],pick:(name,{n,values})=>{
      const [key,index]=name.split("-"),i=Number(index);
      const count=key==="n"?n:values.b;
      return {[key]:i<count?i:i+1};
    }});

  add("p-ordinal","从不同的一端给同一排编号","点击一个圆点，再切换从左数或从右数。","从左往右的位置",
    {min:1,max:8,start:3},(g,n,right)=>{
      for(let i=1;i<=8;i++) {
        const x=52+(i-1)*59;
        g.handle(x,117,i===n?g.colors.warn:g.colors.accent,String(i));
        write(g,x,154,right?9-i:i);
      }
      g.arrow(right?[465,75]:[55,75],right?[55,75]:[465,75],g.colors.teal);
      return "从"+(right?"右":"左")+"端数，橙点排第 "+m(right?9-n:n)+"。整排一共有 "+m(8)+" 个点。";
    },{caseLabel:"从哪一端数",cases:["从左数","从右数"],pick:name=>({n:Number(name)})});

  function tenFrame(g,x,y,start,filled,colorFor) {
    for(let i=0;i<10;i++) {
      const left=x+(i%5)*35,top=y+Math.floor(i/5)*36;
      g.rect(left,top,32,33,"#fff");
      if(start+i<filled)g.dot(left+16,top+16,colorFor(start+i),10);
    }
  }
  function frameInputs(g,a,b,subtract) {
    write(g,154,47,a);g.editor(100,23,108,37,"n","修改第一个数");
    write(g,260,47,subtract?"-":"+");
    write(g,366,47,b);g.editor(312,23,108,37,"b","修改第二个数");
  }
  function frameModel(key,maximum,start,initial) {
    add(key,"在十格框里摆加减法","改动两个数，观察哪些圆点被补入、划掉或留在第二框。","第一个数",
      {min:0,max:maximum,start},(g,a,operation,{b})=>{
        frameInputs(g,a,b,operation);
        if(operation&&b>a) {
          tenFrame(g,72,74,0,Math.min(a,10),()=>g.colors.accent);
          tenFrame(g,269,74,10,a,()=>g.colors.accent);
          write(g,260,199,a+"<"+b);
          return "框里只有 "+m(a)+" 个。请先加一些圆点，或把要拿走的数量调小。";
        }
        const total=operation?a-b:a+b,shown=operation?a:total;
        const tone=i=>operation?(i<total?g.colors.accent:g.colors.muted):(i<a?g.colors.accent:g.colors.teal);
        tenFrame(g,72,74,0,shown,tone);tenFrame(g,269,74,10,shown,tone);
        if(operation)for(let i=total;i<a;i++) {
          const at=(i%10),x=(i<10?72:269)+(at%5)*35+16,y=90+Math.floor(at/5)*36;
          g.line(x-8,y+8,x+8,y-8,g.colors.warn);
        }
        write(g,260,192,a+(operation?"-":"+")+b+"="+total);
        if(operation)return "灰点表示拿走的 "+m(b)+" 个，还留下 "+m(total)+" 个。";
        if(a<10&&total>=10)return "先把 "+m(a)+" 补到 "+m(10)+"，用去绿点 "+m(10-a)+" 个，还剩 "+m(total-10)+" 个。";
        return "紫点有 "+m(a)+" 个，绿点有 "+m(b)+" 个，合起来共有 "+m(total)+" 个。";
      },{caseLabel:"运算",cases:["合起来","拿走一些"],parameters:[field("b","第二个数",0,maximum,initial)]});
  }
  frameModel("p-five",5,3,2);
  frameModel("p-ten",10,6,4);

  add("p-bridge","先补满一框，再看差几个","在凑十加法和退位减法间切换。看第一框放满后，第二框的圆点怎样参加运算。","第一个数",
    {min:6,max:18,start:9},(g,a,operation,{b})=>{
      const isSub=operation===1;
      frameInputs(g,a,b,isSub);
      if(isSub&&b>a || !isSub&&a+b>20) {
        write(g,260,111,a+(isSub?"-":"+")+b);
        return isSub?"框里的圆点不够拿。把第二个数调小，再比较。":"两框最多放二十个圆点。把任一输入调小就能看到完整摆法。";
      }
      const n=isSub?a-b:a+b;
      const tone=i=>isSub?(i<n?g.colors.accent:g.colors.muted):(i<a?g.colors.accent:g.colors.teal);
      tenFrame(g,72,74,0,isSub?a:n,tone);tenFrame(g,269,74,10,isSub?a:n,tone);
      if(isSub)for(let i=n;i<a;i++) {
        const x=(i<10?72:269)+(i%5)*35+16,y=90+Math.floor((i%10)/5)*36;
        g.line(x-8,y+8,x+8,y-8,g.colors.warn);
      }
      write(g,260,195,a+(isSub?"-":"+")+b+"="+n);
      if(isSub&&a>=10&&n<10)return "先从框外的一位拿走 "+m(a-10)+" 个，再从满框拿走 "+m(10-n)+" 个，留下 "+m(n)+" 个。";
      if(!isSub&&a<10&&n>=10)return "把绿点分成 "+m(10-a)+" 个和 "+m(n-10)+" 个，先凑成 "+m(10)+"，再并上剩余的。";
      return "图中的运算结果为 "+m(n)+"。试试改变第二个数，看看什么时候要跨过整十。";
    },{caseLabel:"运算",cases:["凑十加法","退位减法"],parameters:[field("b","第二个数",0,9,6)]});

  function placeValue(key,max,start,labels,step=1) {
    const decimals=Math.round(-Math.log10(step));
    add(key,"同一个数字放在不同数位","点选任意数位上的数字，只改单独这一位。对照每一列表示多少个这样的计数单位。","数值",
      {min:0,max,start,step},(g,value)=>{
        const digits=String(Math.round(value/step)).padStart(labels.length,"0").split("");
        const gap=Math.min(76,436/labels.length),left=(520-gap*labels.length)/2;
        labels.forEach((label,i)=>{
          const x=left+i*gap;
          g.rect(x+2,58,gap-4,97,i%2?"#fff":palette.lavender);
          g.text(x+gap/2,81,label);
          write(g,x+gap/2,129,digits[i]);
          g.editor(x+4,100,gap-8,43,"digit"+i,"修改"+label+"的数字");
        });
        const terms=digits.flatMap((digit,i)=>{
          const power=labels.length-1-i-decimals;
          return digit==="0"?[]:[num(Number(digit)*10**power)];
        });
        const groups=[Math.floor(value/1e8),Math.floor(value/1e4)%10000,value%10000];
        const groupTerms=groups.flatMap((entry,i)=>entry?[num(entry)+["\\text{亿}","\\text{万}",""][i]]:[]);
        write(g,260,204,num(value)+"="+((labels.length>8?groupTerms:terms).join("+")||"0"));
        return "从相应数位读出每个数字的值，再把各位的值相加。"+(digits.includes("0")?"含零的数位没有该位的计数单位，写数时要保留占位。":"把一个数字移到左边一位，表示的单位扩大到十倍。");
      });
    models[key].editors=labels.map((label,i)=>{
      const power=10**(labels.length-1-i),units=value=>Math.round(value/step);
      const read=({n})=>Math.floor(units(n)/power)%10;
      const rest=state=>units(state.n)-read(state)*power;
      return {key:"digit"+i,label:label+"的数字",min:0,max:state=>Math.min(9,Math.floor((units(max)-rest(state))/power)),
        step:1,read,patch:(value,state)=>({n:(rest(state)+value*power)*step})};
    });
  }
  placeValue("p-place-20",20,16,["十位","个位"]);
  placeValue("p-place-100",100,46,["百位","十位","个位"]);
  placeValue("p-place-10000",10000,3078,["万位","千位","百位","十位","个位"]);
  placeValue("p-place-large",999999999999,30102048,["千亿","百亿","十亿","亿","千万","百万","十万","万","千","百","十","个"]);
  placeValue("p-place-tenth",19.9,3.4,["十位","个位","十分位"],.1);
  placeValue("p-place-decimal",99.999,6.207,["十位","个位","十分位","百分位","千分位"],.001);

  function additionColumns(key,max,start,second,step=1) {
    const scale=Math.round(1/step),places=String(scale).length-1;
    add(key,"把相同数位对齐再计算","分别输入两个数。调节加减及数值，检查哪一列要进位或借位。","第一个数",
      {min:0,max,start,step},(g,a,op,{b})=>{
        if(op&&a<b) {
          write(g,160,114,num(a));g.editor(101,90,118,37,"n","修改被减数");
          write(g,260,114,"<");
          write(g,360,114,num(b));g.editor(301,90,118,37,"b","修改减数");
          return "在这一页研究结果为零或正数的减法。请让被减数不小于减数。";
        }
        const x=Math.round(a*scale),y=Math.round(b*scale),z=op?x-y:x+y;
        const width=Math.max(String(x).length,String(y).length,String(z).length,places+1);
        const digits=value=>String(value).padStart(width,"0").split("").map(Number);
        const A=digits(x),B=digits(y),Z=digits(z),left=260-22*(width-1);
        const X=j=>left+44*j+(places&&j>=width-places?14:0);
        let incoming=0,changes=0;
        for(let j=width-1;j>=0;j--) {
          if(incoming)write(g,X(j),38,op?"-1":"1","middle",g.colors.warn);
          incoming=op?Number(A[j]-B[j]-incoming<0):Number(A[j]+B[j]+incoming>=10);
          changes+=incoming;
          write(g,X(j),80,A[j]);write(g,X(j),120,B[j]);write(g,X(j),184,Z[j]);
        }
        if(places)for(const ypos of [80,120,184])write(g,X(width-places)-29,ypos,".");
        write(g,left-40,120,op?"-":"+");
        g.line(left-52,138,X(width-1)+20,138,g.colors.ink);
        g.editor(left-25,56,X(width-1)-left+50,35,"n","修改竖式上方的数");
        g.editor(left-25,96,X(width-1)-left+50,35,"b","修改竖式下方的数");
        return m(num(a)+(op?"-":"+")+num(b)+"="+num(z/scale))+"。"+(changes?
          "橙色小数字记录"+(op?"从左边一位借来一单位后的调整。":"向左边一位进一。"):
          "这一组算例各位都可以直接算。");
      },{caseLabel:"运算",cases:["加法","减法"],parameters:[field("b","第二个数",0,max,second,step)]});
  }
  additionColumns("p-columns-100",99,58,27);
  additionColumns("p-columns-10000",9999,1438,786);
  additionColumns("p-columns-decimal",99.99,6.38,2.77,.01);

  add("p-array","把每组一样多的物品排成行","改变行数和每行的数量。交换两者，比较总量。","行数",
    {min:1,max:9,start:3},(g,rows,choice,{cols})=>{
      const cell=17,width=cols*cell,height=rows*cell,origin=[170-width/2,108-height/2];
      drawDots(g,rows*cols,...origin,cols,g.colors.accent,{gap:cell,radius:5.5});
      write(g,390,101,rows+"\\times "+cols+"="+rows*cols);
      write(g,390,146,cols+"\\times "+rows+"="+rows*cols);
      return "每行 "+m(cols)+" 个，一共 "+m(rows)+" 行，可以把 "+m(cols)+" 重复加 "+m(rows)+" 次，也可以用乘法计数。";
    },{parameters:[field("cols","每行个数",1,9,5)]});

  add("p-sharing","摆出每份一样多的分法","改变总数和除数。选按份数分或按每份的数量分。","物品总数",
    {min:0,max:45,start:17},(g,total,grouping,{divisor})=>{
      const quotient=Math.floor(total/divisor),remainder=total%divisor;
      const groups=grouping?quotient:divisor,each=grouping?divisor:quotient;
      const shown=Math.min(groups,12),box=groups<=6?66:34,start=70;
      write(g,158,26,"\\text{总数}="+total);g.editor(90,4,136,32,"n","修改物品总数");
      write(g,373,26,"\\text{除数}="+divisor);g.editor(305,4,136,32,"divisor","修改除数");
      for(let i=0;i<shown;i++) {
        const x=start+(i%6)*(groups<=6?68:66),y=42+Math.floor(i/6)*62;
        g.rect(x-box/2+13,y,box,57,i%2?palette.mint:palette.lavender);
        write(g,x+13,y+33,each);
      }
      if(groups>shown)g.text(462,174,"其余各组相同","end");
      g.text(52,183,"剩下","start");
      drawDots(g,remainder,105,180,9,g.colors.warn,{gap:19,radius:5});
      write(g,350,205,total+"="+divisor+"\\times "+quotient+"+"+remainder);
      return "可以分成 "+m(groups)+" 份，每份 "+m(each)+" 个。"+(remainder?
        "还剩 "+m(remainder)+" 个。余数小于除数 "+m(divisor)+"。":"刚好分完，余数为 "+m(0)+"。");
    },{caseLabel:"要先知道什么",cases:["分成几份","每份几个"],parameters:[field("divisor","除数",1,9,4)]});

  add("p-partial-product","拆成整十与个位两部分再乘","每次只看乘数的一个数位。调节两个因数，观察所有部分积怎样合并。","第一个因数",
    {min:10,max:999,start:24},(g,a,choice,{b})=>{
      const ones=b%10,tens=b-ones,sizes=[a*tens,a*ones],total=sum(sizes);
      const W=358,L=81,cut=total?sizes[0]*W/total:0;
      g.rect(L,85,cut,66,palette.mint);g.rect(L+cut,85,W-cut,66,palette.lavender);
      if(cut>=80)write(g,L+cut/2,122,a+"\\times "+tens);
      if(W-cut>=80)write(g,L+(W+cut)/2,122,a+"\\times "+ones);
      write(g,260,186,a+"\\times "+b+"="+sizes[0]+"+"+sizes[1]+"="+total);
      return "第二个因数的整十部分是 "+m(tens)+"，个位部分是 "+m(ones)+"。分别乘，再把两部分的积相加。";
    },{parameters:[field("b","第二个因数",1,99,13)]});

  add("p-division-steps","从最高位开始试商","输入被除数和除数。每一行显示带到下一位的数与留下的余数。","被除数",
    {min:0,max:9999,start:852},(g,a,choice,{b})=>{
      const digits=String(a).split("").map(Number);
      let remainder=0;
      write(g,164,37,a);g.editor(104,13,120,34,"n","修改被除数");
      write(g,260,37,"\\div");
      write(g,356,37,b);g.editor(296,13,120,34,"b","修改除数");
      digits.forEach((d,i)=>{
        const current=10*remainder+d,q=Math.floor(current/b);
        remainder=current%b;
        const y=78+i*38;
        write(g,51,y,"\\text{第}"+(i+1)+"\\text{位}","start");
        write(g,256,y,current+"="+b+"\\times "+q+"+"+remainder);
        write(g,426,y,"\\text{商位 }"+q);
      });
      return "商为 "+m(Math.floor(a/b))+"，余数为 "+m(remainder)+"。某一位不够商 "+m(1)+" 时，中间的商位要写 "+m(0)+" 占位。";
    },{parameters:[field("b","除数",1,99,4)]});

  add("p-round","在两个整单位之间找最近的数","改变原数和保留到的数位。看原数在两个候选数之间更靠近谁。","原数",
    {min:0,max:99999,start:364},(g,n,choice,{power})=>{
      const step=10**power,lo=Math.floor(n/step)*step,hi=lo+step;
      const X=v=>76+368*(v-lo)/step,x=X(n),snap=Math.round(n/step)*step;
      g.line(76,125,444,125);g.line(260,83,260,153,g.colors.muted,true);
      g.dot(76,125,g.colors.teal,5);g.dot(444,125,g.colors.teal,5);g.dot(x,125,g.colors.warn,7);
      write(g,76,158,lo);write(g,444,158,hi);write(g,x,78,n);
      return "以 "+m(step)+" 为一个单位，四舍五入得到 "+m(snap)+"。位于正中间时，取较大的候选数。";
    },{parameters:[{...field("power","保留到哪一位",1,4,1),options:[[1,"十位"],[2,"百位"],[3,"千位"],[4,"万位"]]}]});

  add("p-negative","在同一条数轴上读正数、零与负数","拖动橙点比较它与零的关系。试试互为相反数的两个位置。","数轴上的点",
    {min:-10,max:10,start:-3},(g,n)=>{
      const X=v=>260+20*v;
      g.arrow([42,122],[479,122],g.colors.muted);
      for(let i=-10;i<=10;i++) {
        g.line(X(i),117,X(i),127,g.colors.muted);
        if(i%5===0)write(g,X(i),153,i);
      }
      g.handle(X(n),122,g.colors.warn);
      write(g,X(n),83,n);
      return n===0?"橙点在原点。零把正数和负数分开。":m(n)+(n>0?" 在零的右边，是正数。":" 在零的左边，是负数。");
    },{drag:x=>(x-260)/20});

  add("p-ruler","长度要读两个端点的差","拖动两端的圆点。观察物体没有从零开始时怎样读长度。","橙色端点的刻度",
    {min:0,max:16,start:9,step:.5},(g,end,choice,{start})=>{
      const X=v=>52+26*v;
      g.rect(51,110,418,57,palette.peach);
      for(let i=0;i<=32;i++) {
        g.line(X(i/2),110,X(i/2),i%2?121:131,g.colors.muted);
        if(i%4===0)write(g,X(i/2),150,i/2);
      }
      g.line(X(start),89,X(end),89,g.colors.accent);
      g.handle(X(start),89,g.colors.teal,"start");g.handle(X(end),89,g.colors.warn,"end");
      const length=Math.abs(end-start);
      write(g,260,204,unit(length,"厘米"));
      return "右边刻度减去左边刻度，"+m(Math.max(start,end)+"-"+Math.min(start,end)+"="+length)+"。所以物体长度是 "+m(unit(length,"厘米"))+"。";
    },{parameters:[field("start","另一端的刻度",0,16,2,.5)],drag:(x,y,origin,state)=>({[state.name==="start"?"start":"n"]:(x-52)/26})});

  add("p-clock","钟面上的分针推着时针往前走","两根指针都能拖动。拖绿针改分钟，拖紫针改小时。","分钟",
    {min:0,max:59,start:30},(g,minute,choice,{hour})=>{
      const O=[159,119],R=87;
      circle(g,O,R,g.colors.muted,"#fff");
      for(let i=0;i<60;i++)g.line(...polar(O,i%5===0?R-10:R-4,Math.PI/2-rad(6*i)),...polar(O,R-2,Math.PI/2-rad(6*i)));
      for(let k=1;k<=12;k++) {
        const [x,y]=polar(O,64,Math.PI/2-rad(30*k));
        write(g,x,y+5,k);
      }
      const time=polar(O,42,Math.PI/2-rad(30*(hour+minute/60))),tip=polar(O,75,Math.PI/2-rad(6*minute));
      g.arrow(O,time,g.colors.accent,4,9);g.arrow(O,tip,g.colors.teal,2.7,9);
      g.handle(...time,g.colors.accent,"hour");g.handle(...tip,g.colors.teal,"minute");
      write(g,365,105,hour+":"+String(minute).padStart(2,"0"));
      g.text(365,148,"短针读小时，长针读分钟");
      return "分针从十二经过 "+m(minute)+" 小格。"+(minute?
        "时针已经过了 "+m(hour)+"，还在前往下一个整点。":"短针正对 "+m(hour)+"，现在是整点。");
    },{parameters:[field("hour","小时",1,12,7)],drag:(x,y,_start,{name,n})=>{
      const angle=Math.atan2(x-159,119-y)/(2*Math.PI);
      if(name==="hour")return {hour:(Math.round(12*angle-n/60)+12)%12||12};
      return {n:(Math.round(60*angle)+60)%60};
    }});

  add("p-duration","把经过时间分段读","点上方的开始时间修改，再拖动橙色终点。试试经过午夜。","经过的分钟数",
    {min:0,max:270,start:85},(g,elapsed,choice,{hour,minute})=>{
      const start=60*hour+minute,end=start+elapsed;
      const text=t=>Math.floor((t%1440)/60)+":"+String(t%60).padStart(2,"0");
      const left=78,right=440,X=n=>left+(right-left)*n/270;
      g.arrow([left,122],[right+10,122],g.colors.muted);
      g.line(left,122,X(elapsed),122,g.colors.teal);
      for(let t=Math.ceil(start/60)*60;t<end;t+=60) {
        const x=X(t-start);
        if(x>left+31&&x<right-32) {
          g.line(x,113,x,131,g.colors.muted);
          write(g,x,156,text(t));
        }
      }
      g.dot(left,122,g.colors.accent);g.handle(X(elapsed),122,g.colors.warn);
      g.text(170,42,"开始时间");
      write(g,245,42,hour);g.editor(216,18,58,35,"hour","修改开始的小时");
      write(g,289,42,":");
      write(g,331,42,String(minute).padStart(2,"0"));g.editor(302,18,58,35,"minute","修改开始的分钟");
      write(g,X(elapsed),93,text(end));write(g,260,199,unit(elapsed,"分"));
      return "从 "+m(text(start))+" 出发，经过 "+m(unit(elapsed,"分"))+"，到 "+(end>=1440?"第二天的 ":"")
        +m(text(end))+"。遇到跨整点，可以先算到整点的时间，再算余下的时段。";
    },{parameters:[field("hour","开始的小时（24时制）",0,23,9),field("minute","开始的分钟",0,59,35)],drag:x=>270*(x-78)/362});

  add("p-money","用元角分核对买东西的零钱","改动付款额和价格，观察钱够不够，以及找回的钱可以怎样表示。","付款（分）",
    {min:0,max:3500,start:1000},(g,paid,choice,{price})=>{
      const left=paid-price,display=n=>Math.floor(n/100)+"\\text{元} "+Math.floor(n/10)%10+"\\text{角} "+n%10+"\\text{分}";
      [["付出",paid],["价格",price],[left>=0?"找回":"还差",Math.abs(left)]].forEach(([label,amount],i)=>{
        const x=27+i*159;
        g.rect(x,72,151,79,[palette.lavender,palette.mint,palette.peach][i]);
        g.text(x+75,97,label);write(g,x+75,129,display(amount));
        if(i<2)g.editor(x+3,75,145,73,i?"price":"n",i?"修改价格（分）":"修改付款（分）");
      });
      return left>=0?"先统一换成分。付出的 "+m(unit(paid,"分"))+" 减去价钱 "+m(unit(price,"分"))+"，找回 "+m(display(left))+"。"
        :"付的钱小于价钱，还差 "+m(display(-left))+"。";
    },{parameters:[field("price","价格（分）",0,3500,685)]});

  const gridX=n=>67+44*n,gridY=n=>191-29*n;
  add("p-grid","在方格里选一个位置","拖动橙点，或者分别指定列与行。浅色虚线延伸到标尺。","第几列",
    {min:0,max:8,start:4},(g,n,choice,{row})=>{
      for(let i=0;i<=8;i++){
        g.line(gridX(i),gridY(5),gridX(i),gridY(0));
        write(g,gridX(i),gridY(0)+23,i);
      }
      for(let j=0;j<=5;j++){
        g.line(gridX(0),gridY(j),gridX(8),gridY(j));
        write(g,gridX(0)-22,gridY(j)+5,j);
      }
      g.line(gridX(0),gridY(row),gridX(n),gridY(row),g.colors.teal,true);
      g.line(gridX(n),gridY(0),gridX(n),gridY(row),g.colors.teal,true);
      g.handle(gridX(n),gridY(row),g.colors.warn);
      write(g,453,91,"("+n+","+row+")");
      return "先读左边数过去的列号 "+m(n)+"，再读下面数上来的行号 "+m(row)+"，可写成 "+m("("+n+","+row+")")+"。交换两个号码时，位置可能改变。";
    },{parameters:[field("row","第几行",0,5,2)],drag:(x,y)=>({n:(x-67)/44,row:(191-y)/29})});

  add("p-compass","用起点、方向和距离定位","拖动目标，或者分别改变相对于正北顺时针转过的角度与距离。","从正北顺时针转过的角度",
    {min:0,max:360,start:35},(g,n,choice,{distance})=>{
      const O=[177,122],angle=Math.PI/2-rad(n),end=polar(O,distance*9,angle);
      for(const [name,theta] of [["东",0],["北",Math.PI/2],["西",Math.PI],["南",-Math.PI/2]]) {
        const [x,y]=polar(O,98,theta);
        g.line(...O,...polar(O,81,theta));g.text(x,y+4,name);
      }
      g.arrow(O,end,g.colors.accent);g.handle(...end,g.colors.warn);
      const a=n%360,angleWord=d=>m(d+"^\\circ");
      const direction=a%90===0?["正北","正东","正南","正西"][a/90]:
        a<90?"北偏东 "+angleWord(a):a<180?"南偏东 "+angleWord(180-a):
          a<270?"南偏西 "+angleWord(a-180):"北偏西 "+angleWord(360-a);
      write(g,395,94,n+"^\\circ");
      write(g,395,142,unit(distance*100,"米"));
      return "目标在起点的"+direction+"方向，距离为 "+m(unit(distance*100,"米"))+"。选择另一个出发点时，要重新描述目标的位置。";
    },{parameters:[field("distance","距离（每单位为百米）",1,9,6)],drag:(x,y)=>({
      n:(Math.atan2(x-177,122-y)*180/Math.PI+360)%360,distance:Math.hypot(x-177,y-122)/9
    })});

  const shapeCases=["长方形","正方形","三角形","圆","平行四边形"];
  add("p-shapes","移动边或改变图形的大小","选一种图形，再改尺寸。观察哪些边或角的特征始终相同。","横向尺寸",
    {min:2,max:10,start:6},(g,width,shape,{height})=>{
      const w=width*15,h=height*15,l=173-w/2,b=178;
      const color=g.colors.accent;
      if(shape===3) {
        circle(g,[173,108],w/2,color,palette.lavender);
        g.line(173-w/2,108,173+w/2,108,g.colors.teal,true);
      } else {
        const top=b-(shape===1?w:h);
        const points=shape===2?[[l,b],[l+w,b],[l+w*.37,top]]:
          [[l,b],[l+w,b],[l+w+(shape===4?40:0),top],[l+(shape===4?40:0),top]];
        g.path(points,color,2.4,true,palette.lavender);
        points.forEach(([x,y])=>g.dot(x,y,g.colors.teal,3.2));
      }
      g.text(388,90,shapeCases[shape]);g.text(388,133,["四个直角","四边一样长","三个顶点","没有角","两对相对边平行"][shape]);
      return ["两组相对边分别等长，而且四个角都是直角。","四条边一样长，四个角都是直角。",
        "三条边首尾相接围成封闭图形，绿色点标记三个顶点。","紫色轮廓是闭合的曲线，横向虚线是一条直径。",
        "两条横边互相平行，另外两条斜边也互相平行。"][shape];
    },{caseLabel:"平面图形",cases:shapeCases,parameters:[field("height","纵向尺寸",2,8,4)]});

  add("p-rect","方格计数与外边界计数","改变长和宽，分别核对边界经过多少条单位边、里面铺了多少格。","长或边长",
    {min:1,max:13,start:7},(g,w,shape,{height})=>{
      const h=shape?w:height,step=12.5,x=74,y=204;
      g.rect(x,y-h*step,w*step,h*step,palette.lavender);
      for(let j=1;j<w;j++)g.line(x+j*step,y-h*step,x+j*step,y);
      for(let j=1;j<h;j++)g.line(x,y-j*step,x+w*step,y-j*step);
      g.path([[x,y],[x+w*step,y],[x+w*step,y-h*step],[x,y-h*step]],g.colors.accent,3,true);
      write(g,380,94,shape?"4\\times "+w+"="+4*w:"2\\times("+w+"+"+h+")="+2*(w+h));
      write(g,380,148,w+"\\times "+h+"="+w*h);
      return "沿紫色外边界数单位长度，得周长 "+m(2*(w+h))+"。一行有 "+m(w)+" 格，共 "+m(h)+" 行，得面积 "+m(w*h)+" 个单位面积。";
    },{caseLabel:"图形",cases:["长方形","正方形"],parameters:[field("height","长方形的宽",1,13,4)]});

  function box(g,x,y,w,h,dx,dy) {
    g.path([[x,y],[x+w,y],[x+w+dx,y-dy],[x+dx,y-dy]],g.colors.muted,1.4,true,palette.mint);
    g.path([[x+w,y],[x+w+dx,y-dy],[x+w+dx,y+h-dy],[x+w,y+h]],g.colors.muted,1.4,true,palette.peach);
    g.path([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],g.colors.muted,1.4,true,palette.lavender);
  }
  function oval(g,origin,rx,ry,fill="none",stroke=g.colors.muted) {
    g.path(span(0,2*Math.PI,40).map(t=>[origin[0]+rx*Math.cos(t),origin[1]+ry*Math.sin(t)]),stroke,1.6,true,fill);
  }
  function cylinder(g,x,top,bottom,r) {
    const flatten=r*.23;
    oval(g,[x,bottom],r,flatten,palette.mint);
    g.rect(x-r,top,2*r,bottom-top,palette.mint);
    g.line(x-r,top,x-r,bottom);g.line(x+r,top,x+r,bottom);
    oval(g,[x,top],r,flatten,palette.lavender);
  }
  add("p-solid","立体图形有哪些面","切换立体图形，改变尺寸后对照露在外面的面和边。","模型的大小",
    {min:3,max:9,start:6},(g,n,shape)=>{
      const r=n*7;
      if(shape===0||shape===1)box(g,143-r,81,2*r,shape===1?2*r:1.28*r,.46*r,.37*r);
      else if(shape===2)cylinder(g,164,67,190,r);
      else {
        circle(g,[164,121],r,g.colors.accent,palette.lavender);
        oval(g,[164,121],r,r*.32,"none",g.colors.teal);
      }
      g.text(366,101,["长方体","正方体","圆柱","球"][shape]);
      g.text(366,148,["六个平面","六个一样的正方形面","两个圆形底面","一整片曲面"][shape]);
      return ["对面的两个面一样大，沿棱拼接。","六个面都是同样大小的正方形。","上下圆形底面一样大，侧面弯曲。",
        "球面没有接起来的直边，图上的横向椭圆表示球面上的一条圆周。"][shape];
    },{caseLabel:"立体图形",cases:["长方体","正方体","圆柱","球"]});

  add("p-views","把同一堆小方块从三面投影","改变一座塔的高度，对照前面、右面和上面分别能看到哪些方格。","中间一摞的高度",
    {min:0,max:5,start:3},(g,n,choice,{far})=>{
      const h=[[2,1],[n,0],[1,far]],sets=[new Set(),new Set(),new Set()];
      h.forEach((column,x)=>column.forEach((height,y)=>{
        if(height)sets[0].add(x+","+y);
        for(let z=0;z<height;z++) {
          sets[1].add(x+","+z);
          sets[2].add(y+","+z);
        }
      }));
      for(let y=1;y>=0;y--)for(let x=0;x<3;x++)for(let z=0;z<h[x][y];z++) {
        box(g,51+29*x+11*y,162-21*z-7*y,28,20,11,7);
      }
      sets.forEach((projection,i)=>{
        const x0=216+i*95;
        g.text(x0+20,63,["上面","前面","右面"][i]);
        for(const square of projection) {
          const [col,row]=square.split(",").map(Number);
          g.rect(x0+17*col,179-17*row,15,15,[palette.lavender,palette.mint,palette.peach][i]);
        }
      });
      return "每种视图只数投影格子。前后位置不同的小方块，从前面看可能重合。堆高一层也可能保持从上面看到的轮廓。";
    },{parameters:[field("far","最右后方一摞的高度",0,5,2)]});

  add("p-box","按层数小正方体","改变长、宽和高。每一层的小正方体数由底面决定。","层数或高",
    {min:1,max:6,start:3},(g,h,shape,{length,width})=>{
      const a=shape?h:length,b=shape?h:width;
      for(let y=b-1;y>=0;y--)for(let x=0;x<a;x++)for(let z=0;z<h;z++) {
        box(g,55+22*x+8*y,173-18*z-6*y,21,17,8,6);
      }
      write(g,365,74,a+"\\times "+b+"="+a*b);
      write(g,365,121,a+"\\times "+b+"\\times "+h+"="+a*b*h);
      write(g,365,171,"2\\times("+a*b+"+"+a*h+"+"+b*h+")="+2*(a*b+a*h+b*h));
      return "一层有 "+m(a*b)+" 块，共 "+m(h)+" 层，所以体积为 "+m(a*b*h)+" 个单位体积。外面六个面的面积合计 "+m(2*(a*b+a*h+b*h))+" 个单位面积。";
    },{caseLabel:"物体",cases:["长方体","正方体"],parameters:[field("length","长方体的长",1,6,5),field("width","长方体的宽",1,6,3)]});

  add("p-lines","比较线段、射线和直线","切换三种线，移动其中一个标记点。箭头表示仍可沿这个方向延伸。","点的横向位置",
    {min:2,max:9,start:6},(g,n,style)=>{
      const A=[112,118],B=[147+n*25,118],L=[42,118],R=[478,118];
      if(style===0)g.line(...A,...B,g.colors.accent);
      else {
        g.arrow(A,R,g.colors.accent);
        if(style===2)g.arrow(A,L,g.colors.accent);
      }
      g.dot(...A,g.colors.teal);g.handle(...B,g.colors.warn);
      write(g,A[0],153,"A");write(g,B[0],153,"B");
      return ["线段有两个端点，只有从起点到终点的一段。","射线从一个端点出发，可以沿一个方向延伸。",
        "直线可以向两个方向延伸。图上选了两个点来标记同一条直线。"][style];
    },{caseLabel:"种类",cases:["线段","射线","直线"],drag:x=>(x-147)/25});

  add("p-angle","只看两条边张开的程度","拖动橙色端点改变角度，也可以单独改动画在纸上的边长。","角度（度）",
    {min:0,max:180,start:65},(g,degree,choice,{length})=>{
      const C=[199,171],A=polar(C,121,0),B=polar(C,length,rad(degree));
      g.arrow(C,A,g.colors.accent);g.arrow(C,B,g.colors.teal);
      if(degree)g.path(span(0,rad(degree),38).map(t=>polar(C,43,t)),g.colors.warn,2);
      g.dot(...C,g.colors.accent,4);g.handle(...B,g.colors.warn);
      write(g,399,91,degree+"^\\circ");
      const type=degree===0?"零角":degree<90?"锐角":degree===90?"直角":degree<180?"钝角":"平角";
      g.text(397,136,type);
      return "两条射线共有同一个端点，当前张开的角是 "+m(degree+"^\\circ")+"。只改变画出的边长，角度保持原值。";
    },{parameters:[field("length","图上橙色边的长度",58,145,106)],drag:(x,y)=>({
      n:Math.max(0,Math.min(180,Math.atan2(171-y,x-199)*180/Math.PI)),length:Math.hypot(x-199,171-y)
    })});

  add("p-line-pair","移动两条直线比较方向","以一条直线为参照。切换平行或垂直，并调节相对位置。","位置",
    {min:-4,max:4,start:2},(g,n,relation)=>{
      const y=123;
      g.arrow([80,y],[430,y],g.colors.accent);
      if(relation===0)g.arrow([80,y+18*n],[430,y+18*n],g.colors.teal);
      if(relation===1) {
        const x=260+35*n;
        g.arrow([x,200],[x,37],g.colors.teal);
        g.path([[x,y-16],[x+16,y-16],[x+16,y]],g.colors.warn,1.8);
      }
      return relation===1?"两条直线相交成直角。因此这是两条互相垂直的直线。":
        n?"两条直线方向一样，却没有交点。之间的垂直距离始终相同。":"两条直线重合。把绿色线移开才得到两条不同的平行线。";
    },{caseLabel:"位置关系",cases:["平行方向","垂直"]});

  const board=(g,fn)=>{
    const p=plot(g,[-7,7],[-4,4],[84,24,434,212]);
    for(let x=-7;x<=7;x++)g.line(p.X(x),24,p.X(x),212,g.colors.pale);
    for(let y=-4;y<=4;y++)g.line(84,p.Y(y),434,p.Y(y),g.colors.pale);
    return fn(p);
  };
  const originalTriangle=[[-2,0],[-.5,2],[.5,-1]];
  add("p-move","整组顶点一起平移","改变水平和竖直步数。对照紫色的原图和绿色的像。","横向格数",
    {min:-4,max:5,start:3},(g,n,choice,{dy})=>board(g,p=>{
      const image=originalTriangle.map(([x,y])=>[x+n,y+dy]);
      g.path(originalTriangle.map(a=>p.point(...a)),g.colors.accent,2,true,palette.lavender);
      g.path(image.map(a=>p.point(...a)),g.colors.teal,2,true,"none");
      g.arrow(p.point(...originalTriangle[0]),p.point(...image[0]),g.colors.warn);
      return "每个顶点沿同样的方向移动同样的格数。对应边的方向、长度和各个角的大小都保持相同。";
    }),{parameters:[field("dy","纵向格数",-3,2,1)]});

  add("p-mirror","在折痕两侧寻找对应点","拖动橙点或移动折痕，数两边各隔几格。","折痕到起点的横向格数",
    {min:-2,max:2,start:0},(g,n,choice,{x,y})=>board(g,p=>{
      g.line(p.X(n),26,p.X(n),211,g.colors.accent,true);
      g.line(...p.point(x,y),...p.point(2*n-x,y),g.colors.muted,true);
      g.dot(...p.point(2*n-x,y),g.colors.teal,6);g.handle(...p.point(x,y),g.colors.warn);
      return "两个对应点之间的线段垂直于折痕。两点各距折痕 "+m(Math.abs(x-n))+" 格。点落在折痕上时，对折后位置保持原样。";
    }),{parameters:[field("x","橙点横向位置",-3,3,-2),field("y","橙点纵向位置",-3,3,1)],
    drag:(x,y)=>({x:(x-259)/25,y:(118-y)/23.5})});

  add("p-rotate","绕同一个中心按角度转动","选择顺时针或逆时针再转一转。紫色原图与绿色像的对应点到中心一样远。","转过的角度（度）",
    {min:0,max:360,start:90,step:5},(g,n,clockwise)=>board(g,p=>{
      const theta=rad(n)*(clockwise?-1:1),c=Math.cos(theta),s=Math.sin(theta);
      const image=originalTriangle.map(([x,y])=>[x*c-y*s,x*s+y*c]);
      g.path(originalTriangle.map(a=>p.point(...a)),g.colors.accent,2,true,palette.lavender);
      g.path(image.map(a=>p.point(...a)),g.colors.teal,2,true,"none");
      g.dot(...p.point(0,0),g.colors.warn,5);
      return "绕橙点"+(clockwise?"顺":"逆")+"时针旋转 "+m(n+"^\\circ")+"。每条边和每个角与旋转前分别一样大。";
    }),{caseLabel:"旋转方向",cases:["逆时针","顺时针"]});

  add("p-calendar","把一个月的日期排进星期表","改变年份与月份。对照月初的第一天、总天数以及它在一周中的位置。","年份",
    {min:1896,max:2110,start:2024},(g,year,choice,{month})=>{
      const days=new Date(Date.UTC(year,month,0)).getUTCDate();
      const offset=(new Date(Date.UTC(year,month-1,1)).getUTCDay()+6)%7;
      const width=57,height=24,x0=60,y0=58;
      "一二三四五六日".split("").forEach((day,i)=>g.text(x0+i*width+26,47,"周"+day));
      for(let i=0;i<days;i++) {
        const index=offset+i,x=x0+(index%7)*width,y=y0+Math.floor(index/7)*height;
        g.rect(x,y,width-3,height-2,index%7>=5?palette.mint:"#fff");
        write(g,x+26,y+15,i+1);
      }
      return m(year)+" 年 "+m(month)+" 月有 "+m(days)+" 天。"+(month===2?"平年的二月有二十八天，闰年的二月有二十九天。":"每一行从星期一开始排。");
    },{parameters:[field("month","月份",1,12,2)]});

  const conversions=[
    ["米","厘米",100],["分","秒",60],["厘米","毫米",10],["分米","厘米",10],["千米","米",1000],
    ["千克","克",1000],["吨","千克",1000],["平方米","平方分米",100],["平方分米","平方厘米",100],
    ["公顷","平方米",10000],["平方千米","公顷",100],["升","毫升",1000],["立方分米","立方厘米",1000],["时","分",60]
  ];
  add("p-units","单位换了，实际大小仍一样","选择两种单位后改数量，比较同一个量的两种读数。","左边单位下的数值",
    {min:0,max:20,start:3,step:.1},(g,n,choice)=>{
      const [from,to,factor]=conversions[choice];
      g.rect(42,81,182,78,palette.lavender);g.rect(296,81,182,78,palette.mint);
      write(g,133,127,unit(n,from));
      g.editor(45,84,176,72,"n","修改"+from+"数");
      write(g,387,127,unit(n*factor,to));
      write(g,260,123,"=");
      return "每 "+m(unit(1,from))+" 可以写成 "+m(unit(factor,to))+"。两边测量的是同一个量，换成较小单位后，读数按进率相乘。";
    },{caseLabel:"单位",cases:conversions.map(([from,to])=>from+"换成"+to)});

  const fraction=(a,b)=>"\\frac{"+a+"}{"+b+"}";
  function fractionBar(g,top,a,b,extent,color) {
    const left=82,width=361/extent,step=width/b;
    for(let i=0;i<extent;i++) {
      g.rect(left+i*width,top,width-1,38,"#fff");
      const used=Math.min(1,Math.max(0,a/b-i));
      if(used>0)g.rect(left+i*width,top,width*used,38,color);
      if(step>=6)for(let j=1;j<b;j++)g.line(left+i*width+j*step,top,left+i*width+j*step,top+38,g.colors.muted);
      g.line(left+i*width,top-3,left+i*width,top+41,g.colors.ink);
    }
    g.line(left+extent*width,top-3,left+extent*width,top+41,g.colors.ink);
  }
  const fractionFields=[
    field("b","第一条的分母",1,12,6),field("c","第二条的分子",0,12,4),field("d","第二条的分母",1,12,6)
  ];
  add("p-fractions","用两条等长的单位纸带比较分数","分别调节两条分数的分子和分母。看每个整段分几份，着色取了几份。","第一条的分子",
    {min:0,max:12,start:2},(g,a,choice,{b,c,d})=>{
      const extent=Math.max(1,Math.ceil(a/b),Math.ceil(c/d));
      fractionBar(g,48,a,b,extent,palette.lavender);fractionBar(g,139,c,d,extent,palette.mint);
      write(g,42,74,fraction(a,b));write(g,42,165,fraction(c,d));
      write(g,260,222,fraction(a,b)+less(a*d,c*b)+fraction(c,d));
      return "两行单位整段同样长。"+(b===d?"分母相同，每格一样长，直接比较着色的格数。":
        "分母不同，单格大小可能不同。比较实际着色长度，或先把它们切成同样大小的格子。");
    },{parameters:fractionFields});

  function gcd(a,b) {
    while(b)[a,b]=[b,a%b];
    return Math.abs(a);
  }
  const simplify=(a,b)=>{
    const divisor=gcd(a,b);
    return b===divisor?String(a/divisor):fraction(a/divisor,b/divisor);
  };
  add("p-fraction-op","把分数变成相同的单位再合并","各自改分子和分母，切换加减。图中用同一种小格表示新的分数单位。","第一条的分子",
    {min:0,max:12,start:3},(g,a,op,{b,c,d})=>{
      const lcm=b*d/gcd(b,d),A=a*lcm/b,B=c*lcm/d,Z=op?A-B:A+B;
      const extent=Math.max(1,Math.ceil(Math.max(A,B,Z)/lcm));
      fractionBar(g,25,A,lcm,extent,palette.lavender);fractionBar(g,80,B,lcm,extent,palette.mint);
      if(Z>=0)fractionBar(g,135,Z,lcm,extent,palette.peach);
      write(g,260,217,fraction(a,b)+(op?"-":"+")+fraction(c,d)+"="+fraction(Z,lcm)+(gcd(Z,lcm)>1?"="+simplify(Z,lcm):""));
      return "通分后，每小格是 "+m(fraction(1,lcm))+"。"+(Z<0?"第一个分数较小，这组算式的差为负数。":
        "两份分别有 "+m(A)+" 格和 "+m(B)+" 格，运算得到 "+m(Z)+" 格，按需要可以约分为 "+m(simplify(Z,lcm))+"。");
    },{caseLabel:"运算",cases:["相加","相减"],parameters:fractionFields});

  add("p-fraction-product","用横竖着色的交叠表示分数乘积","分别改变两种颜色的份数，数出交叠的方格。","横向着色份数",
    {min:1,max:9,start:2},(g,a,choice,{unfilled,c,empty})=>{
      const b=a+unfilled,d=c+empty,L=103,T=35,W=295,H=159;
      g.rect(L,T,W,H,"#fff");
      for(let x=0;x<b;x++)for(let y=0;y<d;y++){
        const color=x<a&&y<c?palette.peach:x<a?palette.lavender:y<c?palette.mint:"#fff";
        g.rect(L+W*x/b,T+H*y/d,W/b-1,H/d-1,color);
      }
      write(g,260,222,fraction(a,b)+"\\times "+fraction(c,d)+"="+fraction(a*c,b*d));
      return "整图分成 "+m(b*d)+" 个同样大的小格。两种颜色相交处有 "+m(a*c)+" 格，表示一份比例再取另一份比例。";
    },{parameters:[field("unfilled","横向未着色份数",0,9,1),field("c","竖向着色份数",1,9,3),field("empty","竖向未着色份数",0,9,2)]});

  add("p-fraction-divide","用同一个分数单位数里面有几组","改动两个分数。把它们写成同分母后，比较各有多少份。","被除数的分子",
    {min:0,max:12,start:3},(g,a,choice,{b,c,d})=>{
      const l=b*d/gcd(b,d),A=a*l/b,B=c*l/d,extent=Math.max(1,Math.ceil(A/l),Math.ceil(B/l));
      fractionBar(g,51,A,l,extent,palette.lavender);fractionBar(g,134,B,l,extent,palette.mint);
      write(g,260,220,fraction(a,b)+"\\div "+fraction(c,d)+"="+A+"\\div "+B+"="+simplify(a*d,b*c));
      return "紫色长度有 "+m(A)+" 个同样的小格，每一个要分的绿段有 "+m(B)+" 个这样的格。商表示紫段长度相当于多少个绿段，允许不足一整组。";
    },{parameters:[
      field("b","被除数的分母",1,12,4),field("c","除数的分子",1,12,1),field("d","除数的分母",1,12,2)
    ]});

  add("p-factors","用不同的行列摆出同一个数","改变总格数，观察哪些行数能恰好排满。","自然数",
    {min:1,max:120,start:24},(g,n,choice,{test})=>{
      const pairs=[];
      write(g,260,28,"n="+n);g.editor(199,6,122,31,"n","修改总格数");
      for(let a=1;a*a<=n;a++)if(n%a===0)pairs.push([a,n/a]);
      pairs.forEach(([a,b],i)=>{
        const x=66+150*(i%3),y=59+43*Math.floor(i/3);
        g.rect(x,y-20,135,33,i%2?palette.mint:palette.lavender);
        write(g,x+67,y+2,a+"\\times "+b);
        g.hotspot(x,y-20,135,33,String(a),"试用 "+a+" 行摆放");
      });
      const r=n%test;
      write(g,144,180,"\\text{试用行数}="+test);g.editor(48,155,192,37,"test","输入想检查的因数");
      write(g,260,224,n+"="+test+"\\times "+Math.floor(n/test)+"+"+r);
      return "每个小卡片是一对整数因数。"+m(test)+(r?" 除这个数有余数，所以不是它的因数。":" 能整除这个数，所以是它的因数。");
    },{parameters:[field("test","想检查的因数",1,120,3)],pick:key=>({test:Number(key)})});

  add("p-divisibility","用关键数字检查能否整除","输入整数，切换除数。先猜结果，再对照余数。","要检查的整数",
    {min:0,max:9999,start:372},(g,n,choice)=>{
      const digits=String(n).split("").map(Number),divisor=[2,5,3][choice],r=n%divisor;
      const key=choice===2?sum(digits):digits.at(-1),origin=260-36*(digits.length-1);
      digits.forEach((digit,i)=>{
        const x=origin+72*i,selected=choice===2||i===digits.length-1;
        g.rect(x-29,53,58,55,selected?palette.lavender:"#fff");write(g,x,87,digit);
      });
      write(g,260,143,choice===2?digits.join("+")+"="+key:"\\text{个位}="+key);
      write(g,260,197,n+"="+divisor+"\\times "+Math.floor(n/divisor)+"+"+r);
      return "用"+(choice===2?"各位数字的和 ":"个位数字 ")+m(key)+" 检查。"+(r?"余数为 "+m(r)+"，这个数不能被 "+m(divisor)+" 整除。":
        "余数为零，这个数能被 "+m(divisor)+" 整除。");
    },{caseLabel:"试一试能否整除",cases:["除以2","除以5","除以3"]});

  add("p-common","用两排因数找共同的部分","改变两个数。对比公因数、最大公因数和最小公倍数。","第一个正整数",
    {min:1,max:60,start:18},(g,a,choice,{b})=>{
      const factors=n=>Array.from({length:n},(_,i)=>i+1).filter(k=>n%k===0);
      const f=gcd(a,b),l=a*b/f;
      const data=[factors(a),factors(b),factors(f)];
      [a,b,null].forEach((value,i)=>{
        const y=55+i*51;
        if(value!==null) {
          write(g,105,y,"\\text{"+(i?"第二个数":"第一个数")+"}="+value);
          g.editor(30,y-23,150,34,i?"b":"n","修改"+(i?"第二个数":"第一个数"));
        } else g.text(36,y,"共有的因数","start");
        write(g,494,y,data[i].join(",\\,"),"end",i===2?g.colors.teal:g.colors.ink);
      });
      write(g,260,221,"\\text{最大公因数}="+f+",\\quad\\text{最小公倍数}="+l);
      return "公因数同时整除 "+m(a)+" 与 "+m(b)+"。最小公倍数 "+m(l)+" 是它们共有的最小正倍数。";
    },{parameters:[field("b","第二个正整数",1,60,24)]});

  add("p-distribute","把一个长方形拆成两块再数","分别改两段的长和共同的宽，核对整块和分块的算式。","左边一块的长",
    {min:1,max:12,start:6},(g,b,choice,{a,c})=>{
      const s=12,L=71,T=198-a*s;
      g.rect(L,T,s*b,a*s,palette.lavender);g.rect(L+s*b,T,s*c,a*s,palette.mint);
      for(let i=0;i<=b+c;i++)g.line(L+i*s,T,L+i*s,T+s*a);
      for(let i=0;i<=a;i++)g.line(L,T+i*s,L+(b+c)*s,T+i*s);
      g.line(L+s*b,T,L+s*b,T+a*s,g.colors.accent);
      write(g,260,224,a+"\\times("+b+"+"+c+")="+a*b+"+"+a*c+"="+a*(b+c));
      return "两块的宽都是 "+m(a)+"。先加长再乘宽，或者先求两块的面积再合起来，总面积一样。";
    },{parameters:[field("a","共同的宽",1,10,5),field("c","右边一块的长",1,12,4)]});

  add("p-decimal-product","先看整数乘法，再确定积的小数位","分别改两个乘数，观察去掉小数点时各扩大了多少倍。","第一个乘数",
    {min:0,max:20,start:2.4,step:.01},(g,a,choice,{b})=>{
      const digits=value=>String(value).split(".")[1]?.length??0;
      const da=digits(a),db=digits(b),A=Math.round(a*10**da),B=Math.round(b*10**db);
      write(g,176,64,num(a));g.editor(114,41,124,34,"n","修改第一个乘数");
      write(g,260,64,"\\times");
      write(g,344,64,num(b));g.editor(282,41,124,34,"b","修改第二个乘数");
      g.arrow([260,78],[260,113],g.colors.teal);
      write(g,260,146,A+"\\times "+B+"="+A*B);g.arrow([260,162],[260,188],g.colors.accent);
      write(g,260,218,num(a)+"\\times "+num(b)+"="+num(A*B/10**(da+db)));
      return "两数分别乘了 "+m(10**da)+" 和 "+m(10**db)+"。整数积扩大为原积的 "+m(10**(da+db))+" 倍，按两个数的小数位数之和还原。";
    },{parameters:[field("b","第二个乘数",0,20,1.3,.01)]});

  add("p-decimal-division","把小数除数化成整数","改变被除数和除数。两个数按同一倍数变换，再观察商。","被除数",
    {min:0,max:50,start:7.2,step:.01},(g,a,choice,{b})=>{
      const power=String(b).split(".")[1]?.length??0,factor=10**power;
      const A=num(a*factor),B=num(b*factor),value=a/b,rounded=num(value,5);
      write(g,176,70,num(a));g.editor(114,45,124,36,"n","修改被除数");
      write(g,260,70,"\\div");
      write(g,344,70,num(b));g.editor(282,45,124,36,"b","修改除数");
      g.arrow([260,91],[260,137],g.colors.teal);
      write(g,260,167,A+"\\div "+B+"\\approx "+rounded);
      return "被除数和除数同乘 "+m(factor)+" 后，商保持相同。除不尽时可以继续求下一位，或者按需要取近似值。";
    },{parameters:[field("b","非零除数",.01,20,1.2,.01)]});

  add("p-balance","在两边加入或拿走同样的量","调整原有的两边数量与共同的增量，比较天平何时保持等量。","左盘原有数值",
    {min:0,max:15,start:5},(g,a,choice,{b,added})=>{
      const L=a+added,R=b+added,tilt=Math.sign(L-R)*25;
      g.path([[260,115],[240,199],[280,199]],g.colors.muted,2,true,palette.mint);
      g.line(93,106+tilt,427,106-tilt,g.colors.accent);
      for(const [x,y,value,color] of [[95,108+tilt,L,palette.lavender],[425,108-tilt,R,palette.peach]]) {
        g.line(x,y,x,y+38);g.rect(x-50,y+37,100,25,color);write(g,x,y+54,value);
      }
      write(g,260,42,"("+a+"+"+added+")"+less(L,R)+"("+b+"+"+added+")");
      return "两边加入同样的量后，两边的差仍为 "+m(Math.abs(a-b))+"。"+(a===b?"原来相等，现在仍相等。":"两边的大小关系保持相同。");
    },{parameters:[field("b","右盘原有数值",0,15,5),field("added","两边都加的数值",0,9,3)]});

  add("p-triangle","拖动顶点观察三角形的高和三个角","改动底、顶点横向位置和高。高的垂足也能落到底边的延长线上。","顶点横向位置",
    {min:-3,max:9,start:4,step:.25},(g,x,choice,{base,height})=>{
      const scale=18,A=[113,181],B=[113+scale*base,181],C=[113+scale*x,181-scale*height];
      g.line(46,181,307,181,g.colors.muted,true);
      g.path([A,B,C],g.colors.accent,2,true,palette.lavender);
      g.line(...C,C[0],181,g.colors.teal,true);g.handle(...C,g.colors.warn);
      const alpha=Math.atan2(height,x)*180/Math.PI,beta=Math.atan2(height,base-x)*180/Math.PI;
      const gamma=180-alpha-beta;
      write(g,400,70,num(alpha,1)+"^\\circ");
      write(g,400,106,num(beta,1)+"^\\circ");
      write(g,400,143,num(gamma,1)+"^\\circ");
      write(g,400,188,"\\text{内角和}=180^\\circ");
      return "从橙色顶点向底边所在直线作垂线，高为 "+m(height)+"。三个角的显示值已取近似，准确内角和为 "+m("180^\\circ")+"。";
    },{parameters:[field("base","底边长度",1,9,7,.25),field("height","高",1,8,5,.25)],
    drag:(x,y)=>({n:(x-113)/18,height:(181-y)/18})});

  add("p-triangle-sides","用三根长度可调的线段围三角形","改变三条边，试试两条最短边恰好等于最长边的情况。","第一边",
    {min:1,max:12,start:4},(g,a,choice,{b,c})=>{
      const [s,t,L]=[a,b,c].sort((a,b)=>a-b);
      [a,b,c].forEach((length,i)=>{
        const y=59+i*58,x=54+12*length,tone=[g.colors.accent,g.colors.teal,g.colors.warn][i];
        g.line(54,y,x,y,tone);g.handle(x,y,tone,["n","b","c"][i]);
        write(g,54,y+22,length,"start",tone);
      });
      if(s+t<=L) {
        const x=262,y=103,scale=17;
        g.line(x,y,x+scale*L,y,g.colors.accent);
        g.line(x,y+30,x+scale*s,y+30,g.colors.teal);
        g.line(x+scale*s,y+30,x+scale*(s+t),y+30,g.colors.warn);
        write(g,376,185,s+"+"+t+less(s+t,L)+L);
        return s+t===L?"两根短边首尾接上正好拉直，没有围出三角形。":"两条短边接上还够不到长边的另一端。";
      }
      const projection=(s*s+L*L-t*t)/(2*L),height=Math.sqrt(s*s-projection*projection),scale=15;
      g.path([[262,176],[262+L*scale,176],[262+projection*scale,176-height*scale]],g.colors.accent,2,true,palette.lavender);
      write(g,376,218,s+"+"+t+">"+L);
      return "两条较短边之和大于最长边，三条边能够围成三角形。"+(a===b&&b===c?"三条一样长，是等边三角形。":
        a===b||a===c||b===c?"有两条一样长的边，是等腰三角形。":"三条边长互不相同。");
    },{parameters:[field("b","第二边",1,12,4),field("c","第三边",1,12,6)],drag:(x,_y,_start,{name})=>({[name]:(x-54)/12})});

  add("p-polygon","从一个顶点把多边形分成三角形","增加边数，观察三角形子块与总角度同时变化。","边数",
    {min:3,max:12,start:5},(g,n)=>{
      const O=[162,117],points=Array.from({length:n},(_,i)=>polar(O,90,2*Math.PI*i/n+Math.PI/2));
      g.path(points,g.colors.accent,2,true,palette.lavender);
      for(let i=2;i<n-1;i++)g.line(...points[0],...points[i],g.colors.teal,true);
      g.dot(...points[0],g.colors.warn,6);
      write(g,382,111,"("+n+"-2)\\times180^\\circ="+((n-2)*180)+"^\\circ");
      return "从橙色点引出的对角线把图形分成 "+m(n-2)+" 个三角形，各三角形的内角加起来恰好是原图形的内角。";
    });

  add("p-polygon-area","比较底、高和实际覆盖的面积","改变底长与高，再切换图形。紫色表示原图形，虚线表示垂直的高。","下底或底的长度",
    {min:2,max:12,start:8},(g,n,shape,{height,top})=>{
      const s=15,L=75,Y=184,W=n*s,H=height*s,u=shape===2?top*s:shape===1?0:W;
      const offset=shape===2?22:35;
      const P=shape===1?[[L,Y],[L+W,Y],[L+offset,Y-H]]:[[L,Y],[L+W,Y],[L+offset+u,Y-H],[L+offset,Y-H]];
      g.path(P,g.colors.accent,2,true,palette.lavender);
      g.line(L+offset,Y,L+offset,Y-H,g.colors.teal,true);
      write(g,L+W/2,214,n);
      const label=shape===0?n+"\\times "+height:shape===1?fraction(n+"\\times "+height,2):fraction("("+top+"+"+n+")\\times "+height,2);
      const area=shape===0?n*height:shape===1?n*height/2:(top+n)*height/2;
      write(g,392,118,label+"="+area);
      return "高与底垂直，当前高为 "+m(height)+"。"+(shape===2&&top===n?"两底一样长，当前四边形是平行四边形。":
        shape===0?"割补后可以得到同底同高的长方形。":"取两块这样的图形并转向拼合，原面积是所得平行四边形面积的一半。");
    },{caseLabel:"图形",cases:["平行四边形","三角形","梯形"],parameters:[
      field("height","高",1,9,5),field("top","梯形上底",1,11,4)
    ]});

  add("p-grid-cover","把方格变细，收窄面积的范围","增加每边的格数。紫格完全在轮廓内，浅绿格和轮廓有交叠。","大方框每边的格数",
    {min:4,max:32,start:8},(g,n,choice,{width,height})=>{
      const O=[155,115],side=178,step=10/n,pixels=side/n;
      const expression=(x,y)=>(x/width)**2+(y/height)**2;
      const nearest=(a,b)=>a>0?a:b<0?b:0;
      let inside=0,touched=0;
      for(let i=0;i<n;i++)for(let j=0;j<n;j++){
        const x=-5+i*step,y=-5+j*step,nextX=x+step,nextY=y+step;
        const closest=expression(nearest(x,nextX),nearest(y,nextY));
        const farthest=expression(Math.max(Math.abs(x),Math.abs(nextX)),Math.max(Math.abs(y),Math.abs(nextY)));
        if(closest<=1)touched++;
        if(farthest<=1)inside++;
        g.rect(O[0]-side/2+i*pixels,O[1]-side/2+j*pixels,pixels-.55,pixels-.55,
          farthest<=1?palette.lavender:closest<=1?palette.mint:"#fff");
      }
      oval(g,O,width*side/10,height*side/10,"none",g.colors.accent);
      write(g,383,79,"\\text{整格数}="+inside);
      write(g,383,118,"\\text{接触格数}="+touched);
      write(g,383,171,simplify(inside*100,n*n)+"\\le S\\le "+simplify(touched*100,n*n));
      return "每小格的面积是 "+m(fraction(100,n*n))+"。实际面积至少覆盖 "+m(inside)+" 个整格，至多覆盖 "+m(touched)+" 个小格。继续细分，观察范围宽度变化。";
    },{parameters:[field("width","轮廓的横向半径",1,4.8,4.2,.1),field("height","轮廓的纵向半径",1,4.8,2.6,.1)]});

  add("p-classes","改变分类标准再数一遍","选择按形状、按颜色或先颜色再形状。增加或减少物品时重新核对总数。","物品数量",
    {min:0,max:21,start:12},(g,n,mode)=>{
      const items=Array.from({length:n},(_,i)=>({shape:i%3,tone:Math.floor(i/3)%2}));
      const names=mode===0?["圆","方块","三角形"]:mode===1?["紫色","青色"]:["紫圆","紫方","紫三角","青圆","青方","青三角"];
      const groups=names.map(()=>[]);
      write(g,260,24,"\\text{总数}="+n);g.editor(197,5,126,29,"n","修改物品总数");
      for(const item of items)groups[mode===0?item.shape:mode===1?item.tone:item.tone*3+item.shape].push(item);
      const width=448/names.length;
      groups.forEach((group,i)=>{
        const left=36+i*width;
        g.text(left+width/2,49,names[i]);
        group.forEach(({tone,shape},j)=>{
          const x=left+width/2+(j%2?9:-9),y=78+Math.floor(j/2)*19,color=tone?g.colors.teal:g.colors.accent;
          if(shape===0)g.dot(x,y,color,6);
          if(shape===1)g.rect(x-5,y-5,10,10,color);
          if(shape===2)g.path([[x-7,y+5],[x+7,y+5],[x,y-7]],color,1.1,true,color);
        });
        write(g,left+width/2,209,group.length);
      });
      return "按这个标准得到 "+m(groups.map(group=>group.length).join("+")+"="+n)+" 件。换标准可能改变分组，所有类别的总数保持相同。";
    },{caseLabel:"分类标准",cases:["形状","颜色","先颜色再形状"]});

  const dataFields=[field("b","第二类的数值",0,40,11),field("c","第三类的数值",0,40,5),field("d","第四类的数值",0,40,14)];
  const comparisonFields=[field("one","第二组的第一项",0,40,10),field("two","第二组的第二项",0,40,6),
    field("three","第二组的第三项",0,40,13),field("four","第二组的第四项",0,40,8)];
  function statisticsChart(key,style) {
    const many=["double","line"].includes(style),linear=style==="line",mean=style==="mean";
    const title=linear?"把按顺序记录的数据连起来":mean?"把四组的数量移多补少":"用同一把尺比较各类别";
    add(key,title,"改变各项读数，比较"+(linear?"点之间是上升、持平还是下降。":mean?"数据和平均线的距离。":"图柱的高度。"),
      "第一项数值",{min:0,max:40,start:8},(g,a,cases,state)=>{
        const first=[a,state.b,state.c,state.d],second=many&&(style==="double"||cases===1)?
          [state.one,state.two,state.three,state.four]:null;
        const upper=Math.max(10,Math.ceil(Math.max(...first,...(second||[]))/10)*10);
        const X=i=>124+i*99,Y=v=>181-127*v/upper;
        for(let tick=0;tick<=upper;tick+=upper/5){
          g.line(56,Y(tick),480,Y(tick),g.colors.muted,tick>0);
          write(g,43,Y(tick)+4,num(tick),"end");
        }
        const data=second?[first,second]:[first];
        data.forEach((values,j)=>{
          const color=j?g.colors.teal:g.colors.accent,offset=second&&!linear?(j?16:-16):0;
          if(linear)g.path(values.map((value,i)=>[X(i),Y(value)]),color,2.3);
          values.forEach((value,i)=>{
            const x=X(i)+offset,y=Y(value);
            if(linear)g.dot(x,y,color,4.2);
            else if(value>0)g.rect(x-(second?13:25),y,second?26:50,181-y,color);
            write(g,x,y-8,value,"middle",color);
          });
        });
        for(let i=0;i<4;i++)write(g,X(i),214,i+1);
        if(mean) {
          const average=sum(first)/4;
          g.line(56,Y(average),483,Y(average),g.colors.warn,true);
          return "把总数 "+m(sum(first))+" 平均分成四份，每份是 "+m(num(average))+"。高出平均线的量合起来正好补足低于它的量。";
        }
        if(second)return "紫色是第一组，绿色是第二组。两组使用同一刻度，合计分别为 "+m(sum(first))+" 与 "+m(sum(second))+"。";
        return "图中最大的一项是 "+m(Math.max(...first))+"，最小的一项是 "+m(Math.min(...first))+"，合计 "+m(sum(first))+"。";
      },{parameters:[...dataFields,...(many?comparisonFields:[])],...(linear?{caseLabel:"统计方式",cases:["一组数据","两组数据"]}:{})});
  }
  statisticsChart("p-bars","bars");
  statisticsChart("p-average","mean");
  statisticsChart("p-double-bars","double");
  statisticsChart("p-lines-stat","line");

  add("p-pie","把三类观测数据放到整圆上","自由改动三类数量。对照每一类的占比与扇形的张开程度。","第一类的数量",
    {min:0,max:30,start:12},(g,a,choice,{b,c})=>{
      const values=[a,b,c],total=sum(values);
      if(!total)return "目前三类的总数为零。请先为其中一类输入正数，才能计算各部分所占比例。";
      const center=[165,121],colors=[g.colors.accent,g.colors.teal,g.colors.warn];
      let previous=Math.PI/2;
      values.forEach((value,i)=>{
        const next=previous-2*Math.PI*value/total;
        if(value)g.path([center,...span(previous,next,60).map(angle=>polar(center,86,angle))],"#fff",2,true,colors[i]);
        previous=next;
        g.dot(318,71+47*i,colors[i],5);
        write(g,337,76+47*i,value+"/"+total+"\\approx "+num(100*value/total,1)+"\\%","start");
      });
      return "总量为 "+m(total)+"。圆心角按各类占比乘 "+m("360^\\circ")+" 计算。各类占比的准确值之和是 "+m("100\\%")+"。";
    },{parameters:[field("b","第二类的数量",0,30,17),field("c","第三类的数量",0,30,9)]});

  add("p-percent","把百分数放进百格纸","拖动百格纸上的标记改变着色格数。点下方的参照总量修改数值。","百分号前的数",
    {min:0,max:200,start:65},(g,percent,choice,{total})=>{
      for(let chart=0;chart<2;chart++)for(let i=0;i<100;i++) {
        const x=131+chart*140+(i%10)*11,y=48+Math.floor(i/10)*11;
        g.rect(x,y,9.6,9.6,i+chart*100<percent?(chart?palette.mint:g.colors.accent):"#fff");
      }
      const chart=percent>100?1:0,index=Math.max(0,percent-1-100*chart);
      g.handle(percent?136+chart*140+(index%10)*11:120,53+Math.floor(index/10)*11,g.colors.warn);
      write(g,136,202,num(total));g.editor(83,178,106,35,"total","修改参照总量");
      write(g,310,202,"\\times "+percent+"\\%="+num(total*percent/100));
      return percent>100?"每框有一百格。已经着色超过一个整框，表示相对参照量多 "+m((percent-100)+"\\%")+"。":
        "把参照量平均分成一百份，第一框中有 "+m(percent)+" 格着色。保持着色格数不变，仍可改变参照量。";
    },{parameters:[field("total","参照的总量",1,300,80)],drag:(x,y)=>{
      if(x<130)return 0;
      const chart=Number(x>=255),col=Math.min(9,Math.max(0,Math.floor((x-131-140*chart)/11)));
      const row=Math.min(9,Math.max(0,Math.floor((y-48)/11)));
      return chart*100+row*10+col+1;
    }});

  add("p-ratio","找出两个量之间保持不变的数","改一个量，并切换固定比值或固定乘积。看看另一量往哪个方向变化。","第一种量",
    {min:1,max:12,start:4},(g,x,kind,{k})=>{
      const formula=kind?"xy=k":"y=kx",f=kind?v=>k/v:v=>k*v;
      const maximum=kind?Math.max(60,k):Math.max(60,k*12);
      const p=plot(g,[1,12],[0,maximum],[57,31,452,183]);
      p.curve(f);p.dot(x,f(x),g.colors.warn,6);
      g.line(p.X(x),p.Y(f(x)),p.X(x),p.Y(0),g.colors.teal,true);
      for(const tick of new Set([1,x,12]))p.tickX(tick);
      write(g,34,35,num(maximum));write(g,377,54,formula);
      write(g,264,222,"x="+x+",\\quad y\\approx "+num(f(x)));
      return (kind?"两个量的乘积恒为 ":"用第二种量除以第一种量，所得比值恒为 ")+m(k)+"。"
        +(kind?"第一个量变大时，第二个量变小。":"改变第一个量的倍数，第二个量按同样倍数变化。");
    },{caseLabel:"维持的关系",cases:["比值不变","乘积不变"],parameters:[
      {...field("k","固定的比值或乘积",1,60,5),start:kind=>kind?48:5}
    ]});

  add("p-head-legs","保持头数，逐一替换比较腿数","改动动物总数，再改变兔子的只数，观察腿数每次怎样增加。","动物总数",
    {min:1,max:20,start:9},(g,n,choice,{rabbits})=>{
      const used=Math.min(n,rabbits);
      for(let i=0;i<n;i++){
        const x=60+(i%10)*44,y=63+Math.floor(i/10)*61;
        const isRabbit=i<used,tone=isRabbit?g.colors.teal:g.colors.accent;
        g.dot(x,y,tone,9);
        for(let j=0;j<(isRabbit?4:2);j++)g.line(x-9+j*(isRabbit?6:18),y+9,x-9+j*(isRabbit?6:18),y+22,tone);
      }
      const base=2*n,total=base+2*used;
      write(g,260,210,total+"="+base+"+2\\times "+used);
      return "紫色代表两条腿的鸡，绿色代表四条腿的兔。"+(rabbits>n?"兔子数超过总数，图上最多摆了 "+m(n)+" 只兔。":
        "全当鸡有 "+m(base)+" 条腿，换入 "+m(used)+" 只兔后多 "+m(total-base)+" 条腿。");
    },{parameters:[field("rabbits","想放入的兔子数",0,20,4)]});

  add("p-schedule","逐对清点参赛组合","增加队伍，选一支队伍查看它还有多少位未统计的对手。","队伍数",
    {min:2,max:10,start:5},(g,n,choice,{check})=>{
      const index=Math.min(n,check)-1,ans=n*(n-1)/2,points=Array.from({length:n},(_,k)=>polar([165,121],84,Math.PI/2-2*Math.PI*k/n));
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)g.line(...points[i],...points[j],i===index?g.colors.teal:g.colors.muted,i===index);
      points.forEach(([x,y],k)=>{g.dot(x,y,k===index?g.colors.warn:g.colors.accent,9);write(g,x,y+4,k+1,"middle","#fff");});
      write(g,380,100,n+"\\times("+n+"-1)\\div2="+ans);
      return "每条连线连接一对队伍。若每对只比赛一次，共 "+m(ans)+" 场。编号 "+m(index+1)+" 只需数较后编号的 "+m(n-index-1)+" 个对手，避免重复。";
    },{parameters:[field("check","查看编号",1,10,1)]});

  add("p-pigeon","把物品尽量平均地放进盒子","改变盒子个数和物品数。看在最均匀的摆法中，最大的那一堆有多少。","物品总数",
    {min:0,max:36,start:11},(g,n,choice,{boxes})=>{
      const q=Math.floor(n/boxes),r=n%boxes,w=424/boxes;
      for(let i=0;i<boxes;i++){
        const count=q+Number(i<r),x=48+i*w;
        g.rect(x,54,w-5,118,count>q?palette.peach:palette.lavender);
        write(g,x+(w-5)/2,118,count);
        write(g,x+(w-5)/2,155,"\\text{盒 }"+(i+1));
      }
      const maximum=Math.ceil(n/boxes);
      write(g,260,210,n+"="+boxes+"\\times "+q+"+"+r);
      return "最平均的摆法中，最大的盒子有 "+m(maximum)+" 件。任何其他摆法也总有一个盒子不少于这个数。";
    },{parameters:[field("boxes","盒子数",1,8,3)]});

  add("p-notify","一轮一轮通知新成员","按轮推进，也可以改变总人数。每一轮开始前已知道的人，各能通知一位新成员。","已进行轮数",
    {min:0,max:8,start:3},(g,n,choice,{people})=>{
      const X=i=>57+i*49,Y=count=>186-128*count/people;
      g.line(43,186,470,186);
      for(let i=0;i<=n;i++) {
        const count=Math.min(people,2**i),top=Y(count);
        g.rect(X(i),top,27,186-top,i===n?g.colors.teal:g.colors.accent);
        write(g,X(i)+14,top-7,count);
        write(g,X(i)+14,214,i);
      }
      const rounds=Math.ceil(Math.log2(people));
      return "第 "+m(n)+" 轮后已有 "+m(Math.min(people,2**n))+" 人得知。在这里从一人开始，让 "+m(people)+" 人都知道至少需要 "+m(rounds)+" 轮。";
    },{parameters:[field("people","计入最初一人的总人数",2,170,28)]});

  add("p-weigh","称两组后只看仍有可能的一组","假设只有一件物品较轻。点较轻的一盘，或点未称组表示两盘平衡。","待查物品数",
    {min:2,max:49,start:9},(g,n,result,{perPan})=>{
      const size=Math.min(perPan,Math.floor(n/2)),groups=[size,size,n-2*size],remaining=groups[result];
      write(g,146,39,"\\text{总件数}="+n);g.editor(64,16,164,35,"n","修改总件数");
      write(g,374,39,"\\text{每盘件数}="+size);g.editor(292,16,164,35,"panSize","修改每盘件数");
      groups.forEach((count,i)=>{
        const x=42+154*i;
        g.rect(x,67,132,100,i===result?palette.peach:palette.lavender);
        g.text(x+66,104,["左盘","右盘","未称组"][i]);
        write(g,x+66,142,count);
        g.hotspot(x,67,132,100,String(i),["左盘较轻","右盘较轻","两盘平衡"][i]);
      });
      if(!remaining)return "未称组是空组。若确实只有一个较轻的次品，左右各放同样数量时不可能平衡。";
      return "下一轮只需查看标出的 "+m(remaining)+" 件。第一轮候选最多会剩 "+m(Math.max(...groups))+" 件。";
    },{caseLabel:"第一次称量",cases:["左盘较轻","右盘较轻","两盘平衡"],
      parameters:[field("perPan","计划每盘件数",1,24,3)],pick:key=>({choice:Number(key)})});
  models["p-weigh"].editors=[{key:"panSize",label:"每盘件数",min:1,max:({n})=>Math.floor(n/2),step:1,
    read:({n,values})=>Math.min(values.perPan,Math.floor(n/2)),patch:value=>({perPan:value})}];

  const colorByCount=["#fff",palette.lavender,palette.mint,palette.peach];
  add("p-painted","按涂了几面给小方块分类","改变每条棱的小块数，切换要看哪一层。颜色深浅表示小块在外部露出几个面。","每条棱的小方块数",
    {min:2,max:9,start:4},(g,n,choice,{layer})=>{
      const z=Math.min(layer,n),face=Number(z===1||z===n),step=17,L=71,T=173-n*step;
      for(let x=1;x<=n;x++)for(let y=1;y<=n;y++){
        const k=face+Number(x===1||x===n)+Number(y===1||y===n);
        const l=L+(x-1)*step,t=T+(y-1)*step;
        g.rect(l,t,step-1,step-1,colorByCount[k]);write(g,l+8,t+11,k);
      }
      const middle=n-2,counts=[middle**3,6*middle**2,12*middle,8];
      counts.forEach((v,i)=>{
        g.rect(306,46+36*i,12,12,colorByCount[i]);
        write(g,328,57+36*i,i+"\\text{ 面}\\quad "+v+"\\text{ 块}","start");
      });
      return "显示第 "+m(z)+" 层。角上恰涂三面，棱中涂两面，面内涂一面，内部零面。四类合计 "+m(sum(counts))+" 块。";
    },{parameters:[field("layer","要看的层号",1,9,1)]});

  add("p-repeating","把长除法往后做一位","改变分子和分母，推进运算位数。对照已经写出的数字与此时的余数。","显示到小数点后第几位",
    {min:0,max:20,start:5},(g,n,choice,{a,b})=>{
      let remainder=a%b;
      const seen=new Map([[remainder,0]]);
      const digits=[];
      let cycle=null;
      for(let i=0;i<n;i++){
        const current=remainder*10;
        digits.push(Math.floor(current/b));
        remainder=current%b;
        if(!cycle&&remainder!==0&&seen.has(remainder))cycle=digits.slice(seen.get(remainder)).join("");
        if(!seen.has(remainder))seen.set(remainder,i+1);
      }
      const shown=Math.floor(a/b)+(digits.length?"."+digits.join(""):"");
      write(g,176,65,a);g.editor(116,41,120,35,"a","修改被除数");
      write(g,260,65,"\\div");
      write(g,344,65,b);g.editor(284,41,120,35,"b","修改除数");
      write(g,260,122,shown+(remainder?"\\ldots":""));
      write(g,260,175,"\\text{当前余数}="+remainder);
      write(g,260,219,"\\text{保留位数}="+n);g.editor(170,196,180,34,"n","修改保留的小数位数");
      return remainder===0?"余数已经变成零。现在写出的值就是准确的商。":cycle?
        "余数回到先前出现过的状态。循环节是 "+m(cycle)+"。继续计算会再次写出同样的一组数字。":
        "余数还有 "+m(remainder)+"。截断到这里，从准确商少了 "+m(fraction(remainder,b+"\\times 10^{"+n+"}"))+"。继续推进一位看下一位数字。";
    },{parameters:[field("a","被除数",1,36,1),field("b","除数",1,40,7)]});

  add("p-draw","在同一个袋子里反复摸球","点两种球改数量，点摸一次看频率怎样变。每次摸完都把球放回袋里。","摸球次数",
    {min:0,max:300,start:35},(g,n,choice,{purple,green,seed})=>{
      const total=purple+green;
      [["purple",purple,g.colors.accent,"紫球"],["green",green,g.colors.teal,"绿球"]].forEach(([key,count,tone,label],i)=>{
        const y=32+48*i;
        g.rect(383,y,117,35,i?palette.mint:palette.lavender);
        g.dot(400,y+17,tone,6);
        write(g,451,y+23,"\\text{"+label+"}\\;"+count);
        g.editor(383,y,117,35,key,"修改袋里的"+label+"数");
      });
      if(total&&n<300) {
        g.rect(383,129,117,37,"#fff");
        g.text(441,154,"摸一次");
        g.hotspot(383,129,117,37,"draw","摸一次并放回");
      }
      if(n>0) {
        g.text(441,202,"重新计数");
        g.hotspot(383,177,117,39,"reset","清空摸球次数");
      }
      const p=plot(g,[0,Math.max(5,n)],[0,1],[62,36,368,177]);
      write(g,35,41,1);write(g,35,180,0);
      if(!total)return "袋里没有球。点击右侧的紫球或绿球，放入至少一个球。";
      g.line(62,p.Y(purple/total),368,p.Y(purple/total),g.colors.teal,true);
      p.tickX(n);
      if(!n)return "目前还没有摸球。袋中紫球所占的比例是 "+m(fraction(purple,total))+"。";
      let hits=0,state=seed;
      const values=[];
      for(let i=0;i<n;i++){
        state=(Math.imul(1664525,state)+1013904223)>>>0;
        if(state/4294967296<purple/total)hits++;
        values.push([i+1,hits/(i+1)]);
      }
      p.paths(values);p.dot(...values.at(-1),g.colors.warn,5);
      return "摸了 "+m(n)+" 次，其中摸到紫球 "+m(hits)+" 次。"+(purple===0?"袋里没有紫球，所以摸到紫球不可能。":
        green===0?"袋中只有紫球，所以每次都摸到紫球。":"紫球占袋中球的 "+m(fraction(purple,total))+"，长时间的试验频率可以对照青色线。");
    },{parameters:[field("purple","袋里的紫球",0,9,3),field("green","袋里的绿球",0,9,6),field("seed","随机种子",0,9999,28)],
      pick:(key,{n})=>({n:key==="reset"?0:n+1})});

  add("p-tiling","看相接的角能否正好绕满一周","改动正多边形边数和拼接片数。角度总和怎样变化？","正多边形的边数",
    {min:3,max:8,start:6},(g,n,choice,{tiles})=>{
      const interior=180-360/n,C=[165,116],side=38;
      for(let k=0;k<tiles;k++){
        let point=C;
        const points=[point];
        for(let j=0;j<n-1;j++){
          point=polar(point,side,rad(k*interior+j*360/n));
          points.push(point);
        }
        g.path(points,g.colors.accent,1.8,true,[palette.lavender,palette.mint,palette.peach][k%3]+"bb");
      }
      g.dot(...C,g.colors.warn,4.5);
      const total=tiles*interior;
      write(g,396,78,"\\alpha\\approx "+num(interior,2)+"^\\circ");
      write(g,396,128,tiles+"\\alpha\\approx "+num(total,2)+"^\\circ");
      return Math.abs(total-360)<1e-8?"公共顶点处刚好拼满一周，可以再检查边与边是否能够连续重复。":
        total<360?"公共顶点处还留有空角，尝试换片数或图形。":"角度超过一周，围在同一个顶点的图形会重叠。";
    },{parameters:[field("tiles","接在同一个顶点的片数",2,6,3)]});

  add("p-net","把长方体的六个面展开","三对相对面用相同颜色标记。改变长、宽和高，核对表面积。","高或棱长",
    {min:1,max:9,start:3},(g,n,shape,{length,width})=>{
      const a=shape?n:length,b=shape?n:width,h=n,scale=Math.min(16,400/(2*(a+b)),180/(2*b+h));
      const left=260-scale*(a+b),top=115-scale*h/2;
      const strip=[[a,palette.lavender],[b,palette.peach],[a,palette.lavender],[b,palette.peach]];
      const region=(x,y,W,H,color)=>{
        g.rect(x,y,W*scale,H*scale,color);
        g.path([[x,y],[x+W*scale,y],[x+W*scale,y+H*scale],[x,y+H*scale]],g.colors.muted,1.3,true);
        if(W*scale>=37&&H*scale>=24)write(g,x+W*scale/2,y+H*scale/2+5,W+"\\times "+H);
      };
      let x=left;
      for(const [W,color] of strip){region(x,top,W,h,color);x+=W*scale;}
      region(left,top-b*scale,a,b,palette.mint);
      region(left,top+h*scale,a,b,palette.mint);
      write(g,260,222,"S=2("+a*b+"+"+a*h+"+"+b*h+")="+2*(a*b+a*h+b*h));
      return "六张面平铺后面积之和为 "+m(2*(a*b+a*h+b*h))+"。每种颜色对应一对相对面。";
    },{caseLabel:"立体图形",cases:["长方体","正方体"],parameters:[
      field("length","长方体的长",1,10,6),field("width","长方体的宽",1,10,4)
    ]});

  add("p-displacement","看完全浸没前后的量杯刻度","分别改初始水量和浸没物体的体积，核对水面增加的量。","物体体积（立方厘米）",
    {min:0,max:300,start:120},(g,n,choice,{initial})=>{
      const level=amount=>181-132*amount/700,after=initial+n;
      [[142,initial],[354,after]].forEach(([x,value],i)=>{
        g.rect(x-51,level(value),102,181-level(value),palette.mint);
        g.path([[x-51,49],[x-51,181],[x+51,181],[x+51,49]],g.colors.muted,2);
        for(let tick=0;tick<=700;tick+=100)g.line(x+36,level(tick),x+51,level(tick),g.colors.muted);
        if(i&&n>0) {
          const size=8+30*Math.sqrt(n/300);
          g.rect(x-size/2,179-size,size,size,palette.peach);
        }
        write(g,x,213,unit(value,"毫升"));
      });
      return "物体完全浸没后，量杯读数增加了 "+m(unit(after-initial,"毫升"))+"。若没有水溢出或被吸收，它对应物体的体积。";
    },{parameters:[field("initial","初始水量（毫升）",0,400,350)]});

  add("p-circle","从半径看圆的周长和面积","改动半径，增加边数或扇形数。观察内接多边形更贴近圆、扇形拼出的边更接近直线。","边数或扇形数",
    {min:4,max:64,start:12,step:2},(g,n,mode,{radius})=>{
      const O=[139,117],R=radius*(mode===2?7:9);
      circle(g,O,R,g.colors.teal,"#fff");
      if(mode===0) {
        g.line(...polar(O,R,Math.PI),...polar(O,R,0),g.colors.accent);
        g.line(...O,...polar(O,R,rad(52)),g.colors.warn);g.dot(...O,g.colors.ink);
        write(g,389,88,"r="+radius+",\\quad d="+2*radius);
        write(g,389,141,"C=2\\pi r="+2*radius+"\\pi");
        return "紫色线段经过圆心，是一条直径。橙色线段连接圆心与圆周，是一条半径。";
      }
      if(mode===1) {
        const pts=Array.from({length:n},(_,k)=>polar(O,R,Math.PI/2+2*Math.PI*k/n));
        g.path(pts,g.colors.accent,2,true,palette.lavender);
        const perimeter=2*n*radius*Math.sin(Math.PI/n);
        write(g,380,90,"\\text{折线长}\\approx "+num(perimeter,3));
        write(g,380,143,"\\text{圆周长}\\approx "+num(2*Math.PI*radius,3));
        return "内接多边形有 "+m(n)+" 条边，较细的折线更接近圆周。当前折线的长与圆周长相差约 "+m(num(2*Math.PI*radius-perimeter,4))+"。";
      }
      const half=Math.PI/n,r=R,chord=2*r*Math.sin(half),height=r*Math.cos(half),left=248,low=159;
      const slice=(center,middle,radius,tone)=>g.path([center,...span(middle-half,middle+half,12)
        .map(t=>polar(center,radius,t))],g.colors.muted,.9,true,tone);
      for(let i=0;i<n;i++)slice(O,2*Math.PI*i/n,R,i<n/2?palette.lavender:palette.mint);
      for(let k=0;k<n/2;k++) {
        slice([left+chord*(k+.5),low],Math.PI/2,r,palette.lavender);
        slice([left+chord*(k+1),low-height],-Math.PI/2,r,palette.mint);
      }
      write(g,372,211,"S=\\pi r^2="+radius*radius+"\\pi");
      return "相同的扇形交错拼排，图形的面积没有变。继续增加份数，拼出的长边更接近半个圆周，宽更接近半径。";
    },{caseLabel:"观察",cases:["半径与直径","周长的逼近","扇形拼面积"],parameters:[field("radius","半径",1,9,6)]});

  add("p-annulus","移动内外边界比较圆环覆盖的部分","分别改变两个圆的半径，观察相减后保留的区域。","外圆半径",
    {min:1,max:10,start:7},(g,R,choice,{inner})=>{
      const r=Math.min(inner,R);
      const center=[157,116];
      circle(g,center,8.6*R,g.colors.teal,palette.lavender);
      if(r)circle(g,center,8.6*r,g.colors.muted,"#fff");
      g.line(...center,...polar(center,R*8.6,0),g.colors.accent);
      g.line(...center,...polar(center,r*8.6,rad(62)),g.colors.warn);
      write(g,376,101,"\\pi("+R+"^2-"+r+"^2)");
      write(g,376,145,"="+(R*R-r*r)+"\\pi");
      return inner>R?"内半径超过外半径，图中把内圆限制在外圆以内。请调整半径以得到有宽度的圆环。":
        "紫色部分是外圆拿去内圆后剩余的面积，内外两圆的圆心重合。";
    },{parameters:[field("inner","内圆半径",0,10,4)]});

  add("p-sector","转动一条半径，形成不同扇形","改动圆心角与半径，比较所占比例。","圆心角（度）",
    {min:0,max:360,start:90},(g,n,choice,{r})=>{
      const O=[154,116],R=9*r;
      circle(g,O,R,g.colors.teal,"#fff");
      if(n)g.path([O,...span(0,rad(n),54).map(a=>polar(O,R,a))],g.colors.accent,1.8,true,palette.lavender);
      g.dot(...O,g.colors.warn,4);
      write(g,379,84,n+"^\\circ");
      write(g,379,123,fraction(n,360)+"="+simplify(n,360));
      return "扇形占整圆的比例是 "+m(simplify(n,360))+"。若保持角度不变，半径变大时，整个圆和扇形的面积都随之变大。";
    },{parameters:[field("r","半径",1,10,8)]});

  add("p-cylinder","用相同底面积和高比较圆柱、圆锥","分别改变底半径和高，切换两种立体或放在一起对照。","柱或锥的高",
    {min:1,max:10,start:6},(g,h,shape,{r})=>{
      const bottom=179,top=bottom-11*h,R=r*7,S=r*r,volume=S*h;
      if(shape===0||shape===2)cylinder(g,136,top,bottom,R);
      if(shape===1||shape===2){
        const x=shape===2?333:136;
        oval(g,[x,bottom],R,R*.23,palette.mint);
        g.path([[x-R,bottom],[x,top],[x+R,bottom]],g.colors.accent,2,true,palette.lavender);
        g.line(x,top,x,bottom,g.colors.teal,true);
      }
      if(shape===2) {
        write(g,136,217,"V_{\\text{柱}}="+volume+"\\pi");
        write(g,333,217,"V_{\\text{锥}}="+simplify(volume,3)+"\\pi");
      } else {
        write(g,382,90,"S_{\\text{底}}="+S+"\\pi");
        write(g,382,145,"V="+(shape===0?volume:simplify(volume,3))+"\\pi");
      }
      return "两种图形的底面积都为 "+m(S+"\\pi")+"，高为 "+m(h)+"。同底同高时，圆锥的体积等于圆柱体积的 "+m(fraction(1,3))+"。";
    },{caseLabel:"比较",cases:["圆柱","圆锥","同底同高一起看"],parameters:[field("r","底面半径",1,9,4)]});

  add("p-cylinder-net","把圆柱侧面展开成长方形","改变底半径和高，看展开图的两边分别怎样变化。","圆柱高",
    {min:1,max:10,start:7},(g,h,choice,{r})=>{
      const L=56,T=94,scale=3.6,w=2*Math.PI*r*scale,rr=r*scale;
      g.rect(L,T,w,h*scale,palette.lavender);
      circle(g,[L+w/2,T-rr],rr,g.colors.teal,palette.mint);
      circle(g,[L+w/2,T+h*scale+rr],rr,g.colors.teal,palette.mint);
      const lateral=2*r*h,surface=lateral+2*r*r;
      write(g,385,72,"\\text{长}="+2*r+"\\pi");
      write(g,385,112,"\\text{宽}="+h);
      write(g,385,153,"\\text{侧面积}="+lateral+"\\pi");
      write(g,385,193,"\\text{表面积}="+surface+"\\pi");
      return "长方形的长等于底面周长，宽等于圆柱高。圆柱的表面积还包括两个一样大的圆形底面。";
    },{parameters:[field("r","底面半径",1,9,4)]});

  add("p-scale","把图上距离换成真实距离","拖动图上长度的箭头端点，也可以点比例尺修改换算关系。","图上长度（厘米）",
    {min:.1,max:15,start:3,step:.1},(g,n,choice,{ratio})=>{
      const span=26*n,reality=n*ratio,scale=unit(reality/100,"米");
      g.arrow([74,69],[74+span,69],g.colors.accent);
      g.arrow([74,142],[74+span,142],g.colors.teal);
      g.handle(74+span,69,g.colors.accent);
      write(g,74+span/2,54,unit(n,"厘米"));
      write(g,74+span/2,124,scale);
      write(g,260,205,"\\text{比例尺 }1:"+ratio);
      g.editor(143,179,234,38,"ratio","修改比例尺后项");
      return "按尺寸比 "+m("1:"+ratio)+" 换算，实际是 "+m(unit(reality,"厘米"))+"，也就是 "+m(scale)+"。";
    },{parameters:[field("ratio","比例尺的后项",1,2000000,20000)],drag:x=>(x-74)/26});

  add("p-zoom","保持形状，按同一倍数改变长度","改变长、宽及缩放倍数，对比左右两幅同形状的图。","长度倍数",
    {min:.25,max:3,start:2,step:.25},(g,f,choice,{width,height})=>{
      const a=8*width,b=8*height;
      g.rect(125-a/2,127-b/2,a,b,palette.lavender);
      g.rect(367-a*f/2,127-b*f/2,a*f,b*f,palette.mint);
      write(g,125,221,width+"\\times "+height);
      write(g,367,221,num(width*f)+"\\times "+num(height*f));
      return "右图长度和周长变为原来的 "+m(num(f))+" 倍。两个方向同时缩放，面积变为原来的 "+m(num(f*f))+" 倍。";
    },{parameters:[field("width","原图的长",1,8,6),field("height","原图的宽",1,7,4)]});

  add("p-gear","前后齿轮和轮子一起转","调整前齿轮转数和前后齿数，比较两边的刻线位移与轮子路程。","前齿轮转数",
    {min:0,max:6,start:.5,step:.125},(g,n,choice,{front,rear,wheel})=>{
      const turned=n*front/rear,left=[136,110],right=[355,110];
      function gear(center,teeth,turns,tone){
        const R=teeth*.93,angle=-2*Math.PI*turns+Math.PI/2;
        circle(g,center,R,tone,"#fff");
        for(let i=0;i<teeth;i++){
          const t=angle+2*Math.PI*i/teeth;
          g.line(...polar(center,R-3,t),...polar(center,R+3,t),tone);
        }
        g.arrow(center,polar(center,R-6,angle),tone);
      }
      g.line(136,78,355,78,g.colors.muted,true);
      gear(left,front,n,g.colors.accent);gear(right,rear,turned,g.colors.teal);
      write(g,left[0],193,unit(n,"圈"));write(g,right[0],193,unit(turned,"圈"));
      return "后齿轮转数约为 "+m(num(turned,4))+" 圈。若同轴的后轮周长为 "+m(unit(wheel,"米"))+" 且不打滑，路程约 "+m(unit(turned*wheel,"米"))+"。";
    },{parameters:[field("front","前齿数",16,54,48),field("rear","后齿数",12,48,16),field("wheel","后轮周长（米）",1,3,2,.05)]});

  window.AtlasTextbookModels={...window.AtlasTextbookModels,...models};
})();

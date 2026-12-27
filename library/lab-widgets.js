(() => {
  "use strict";

  const {el}=AtlasBooks,{svgNode,drawing}=AtlasModels;
  const M=AtlasLabMath;
  const t=String.raw, m=value=>"\\("+value+"\\)";
  const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
  const button=(label,action)=>{
    const control=Object.assign(el("button",label,"study-button"),{type:"button"});
    control.onclick=action;
    return control;
  };
  function check(label,change) {
    const input=Object.assign(el("input"),{type:"checkbox"});
    input.onchange=()=>change(input.checked);
    const node=el("label",null,"study-check");node.append(input,el("span",label));
    return {node,input};
  }
  let labelNumber=0;
  function select(label,entries,changed) {
    const input=el("select");
    input.onchange=()=>changed(input.value);
    for(const [value,text] of entries)input.add(new Option(text,value));
    const node=el("label",null,"study-field"),name=el("span",label);
    name.id="lab-field-name-"+(++labelNumber);
    input.setAttribute("aria-labelledby",name.id);
    node.append(name,input);
    return {node,input};
  }
  function announce() {
    const status=el("p",null,"study-feedback");status.setAttribute("role","status");return status;
  }
  function figure(label) {
    const node=el("figure",null,"study-figure");
    const svg=svgNode("svg",{viewBox:"0 0 520 248",role:"img","aria-label":label});
    const caption=el("figcaption");node.append(svg,caption);
    return {node,svg,caption};
  }
  function limit() {
    const node=el("div",null,"study-lab limit-lab");
    const {node:plot,svg,caption}=figure("去心邻域、误差带、函数曲线及检验点，精确值见图下方");
    const formula=el("p",null,"study-dynamic-formula");
    const result=announce();
    const rules=el("p",null,"study-quantifiers");
    const trial=el("span",null,"study-dynamic-formula");
    const errors=announce();errors.hidden=true;
    let exact={epsilon:M.parse("1/4"),delta:M.one,point:M.parse("1/2")};
    let kind="square",reversed=false,center=false,closed=false,verdict=null,timer=0,halfCount=0,origin=null;
    let grab=null,windowScale={x:2,y:3};
    const pick=select("研究函数（中心与候选极限固定为零）",Object.entries(M.limits).map(([key,f])=>[key,f.label]),value=>{
      kind=value; invalidate();
    });
    const exactFields={};
    const fields=el("div",null,"study-fields");
    for(const [key,label] of [["epsilon","误差 "+m(t`\varepsilon`)],["delta","半径 "+m(t`\delta`)],["point","图中检验点 "+m("x")]]) {
      const input=Object.assign(el("input"),{type:"text",inputMode:"text",value:M.input(exact[key]),maxLength:160});
      const field=el("label",null,"study-field");field.append(el("span",label),input);
      exactFields[key]=input;fields.append(field);
      input.onchange=()=>readFields();
      input.onkeydown=event=>{if(event.key==="Enter"){event.preventDefault();readFields();}};
    }
    function readFields() {
      const update={};let problem="";
      for(const [key,input] of Object.entries(exactFields)) {
        try {
          const value=input.value===M.input(exact[key])?exact[key]:M.parse(input.value);
          if(key!=="point"&&value.n<=0n)throw new RangeError("误差和半径必须是正数。");
          update[key]=value;input.removeAttribute("aria-invalid");
        } catch(error) {
          input.setAttribute("aria-invalid","true");problem=error.message;
        }
      }
      errors.textContent=problem;errors.hidden=!problem;
      if(problem){pause();result.textContent="先修正输入，再检验邻域。";verdict=null;draw();return false;}
      const definitionChanged=["epsilon","delta"].some(key=>M.compare(update[key],exact[key]));
      if(definitionChanged||M.compare(update.point,exact.point)) {
        exact=update;
        if(definitionChanged)invalidate();
        else draw();
      }
      return true;
    }
    const changeRule=(name,value)=>{
      if(name==="reverse")reversed=value;
      if(name==="center")center=value;
      if(name==="closed")closed=value;
      invalidate();
    };
    const conditions=el("fieldset",null,"study-conditions");conditions.append(el("legend","修改定义条件"));
    const toggles=[check("交换前两个量词",v=>changeRule("reverse",v)),check("把中心点纳入检验",v=>changeRule("center",v)),
      check("把外边界也纳入检验",v=>changeRule("closed",v))];
    conditions.append(...toggles.map(x=>x.node));
    const controls=el("div",null,"study-controls");
    const forecast=select("先预测检验结果",[["","暂不选择"],["pass","会通过"],["fail","会有反例"]],
      ()=>result.querySelector(".study-forecast")?.remove());
    const run=button("用解析条件检验",()=>{
      pause();if(!readFields())return;
      verdict=M.limitCheck({kind,...exact,reversed,center,closed});
      result.dataset.outcome=verdict.ok?"pass":"fail";
      if(verdict.ok) {
        result.textContent=(reversed?"这个半径可应对任意正误差。":"这一对误差和半径有效。")+verdict.reason;
      } else {
        result.replaceChildren(el("strong","反例点 "+m("x="+verdict.xTex)+"。"),
          "输出误差 "+m(t`|f(x)|=${M.tex(verdict.y)}\ge\varepsilon=${M.tex(verdict.epsilon)}`)+"。"+verdict.reason);
      }
      if(forecast.input.value) {
        const match=forecast.input.value===result.dataset.outcome;
        result.append(el("span",match?"本次解析判定支持你的预测。":"本次解析判定与预测不同，请用上面的依据修正猜想。","study-forecast"));
      }
      draw();
    });
    const animation=el("div",null,"study-controls limit-animation");
    const speed=select("步进节奏",[["1200","慢"],["700","中"],["350","快"]],()=>{if(timer){pause();startWalk();}});
    speed.input.value="700";
    const play=button("播放半径折半",()=>timer?pause():startWalk());
    play.setAttribute("aria-pressed","false");
    const step=button("半径折半一步",()=>{pause();if(readFields()){origin??=exact.delta;half();}});
    const replay=button("回到折半起点",()=>{
      pause();if(!origin)return;
      exact.delta=origin;exactFields.delta.value=M.input(origin);halfCount=0;invalidate(false);
    });
    animation.append(step,play,replay,speed.node);
    function pause(){
      if(timer)clearInterval(timer);
      timer=0;play.textContent="播放半径折半";play.setAttribute("aria-pressed","false");
    }
    function startWalk(){
      if(!readFields())return;
      origin??=exact.delta;
      play.textContent="暂停折半";play.setAttribute("aria-pressed","true");
      timer=setInterval(half,Number(speed.input.value));
    }
    function half(){
      if(halfCount>=24){pause();result.textContent="已显示前二十四步。可以继续输入更小的半径。";return;}
      exact.delta=M.div(exact.delta,M.two);halfCount++;
      exactFields.delta.value=M.input(exact.delta);invalidate(false);
    }
    function invalidate(resetWalk=true) {
      if(resetWalk){pause();origin=null;halfCount=0;}
      verdict=null;delete result.dataset.outcome;
      result.textContent="调整误差带和邻域后，先预测，再用解析条件检验。";
      draw();
    }
    controls.append(run,button("复位实验",()=>restore({})));
    function draw() {
      const {x:oldX,y:oldY}=windowScale;
      const visibleE=verdict?.epsilon||exact.epsilon;
      const d=M.approximate(exact.delta),e=M.approximate(visibleE),inputX=M.approximate(exact.point);
      const f=M.limits[kind],baseY=f.center==="2"?2.35:1.3;
      const xMax=grab?oldX:clamp(d*1.7,1/128,12),yMax=grab?oldY:clamp(e*1.45,baseY,12);
      windowScale={x:xMax,y:yMax};
      const xScale=214/xMax,yScale=84/yMax;
      const p=(x,y)=>[260+x*xScale,119-y*yScale];
      const fit=(x,y)=>p(clamp(x,-xMax,xMax),clamp(y,-yMax,yMax));
      const frame=document.createDocumentFragment(),g=drawing(frame),{accent,ink,muted,pale}=g.colors;
      const visibleD=Math.min(xMax,d),plotE=Math.min(yMax,e);
      g.rect(p(-visibleD,0)[0],35,visibleD*xScale*2,168,pale);
      g.rect(46,p(0,plotE)[1],428,plotE*yScale*2,accent).setAttribute("opacity",".12");
      for(const sign of [-1,1]) {
        if(d<=xMax)g.line(...p(sign*d,-yMax),...p(sign*d,yMax),muted,!closed);
        if(e<=yMax)g.line(...p(-xMax,sign*e),...p(xMax,sign*e),accent,true);
      }
      g.arrow([38,119],[485,119],muted);g.arrow([260,212],[260,27],muted);
      g.text(494,123,m("x"));g.text(273,30,m("y"));
      const cutoff=kind==="oscillating"?Math.min(xMax,Math.max(.055,18/700*xMax)):
        ["jump","unbounded"].includes(kind)?xMax/1200:0;
      for(const side of [-1,1]) {
        let points=[];
        const flush=()=>{if(points.length>1)g.path(points,ink,2.3);points=[];};
        for(let i=0;i<=240;i++) {
          const x=side*(cutoff+(xMax-cutoff)*i/240);
          const y=i===0&&kind==="removable"?0:i===0&&kind==="constant"?0:M.limitValue(kind,x);
          if(y===null||Math.abs(y)>yMax){flush();continue;}
          points.push(p(x,y));
        }
        flush();
      }
      const holes=kind==="jump"?[-1,1]:["removable","constant"].includes(kind)?[0]:[];
      for(const y of holes)if(Math.abs(y)<=yMax) {
        const open=g.dot(...p(0,y),AtlasPalette.hex(AtlasPalette.paper),5);
        open.setAttribute("stroke",ink);open.setAttribute("stroke-width","1.6");
      }
      if(f.center!==undefined&&Math.abs(Number(f.center))<=yMax)g.dot(...p(0,Number(f.center)),ink,4);
      const y=M.limitValue(kind,inputX),pointUnderflows=inputX===0&&exact.point.n!==0n;
      if(Number.isFinite(inputX)&&Math.abs(inputX)<=xMax&&!pointUnderflows) {
        if(y!==null&&Math.abs(y)<=yMax){g.line(...p(inputX,0),...p(inputX,y),muted,true);g.dot(...p(inputX,y),accent,3.5);}
        g.handle(...fit(inputX,0),accent,"point");
      } else g.handle(...fit(inputX,0),accent,"point");
      g.handle(...fit(d,-yMax*.79),ink,"delta");
      g.handle(...fit(-xMax*.9,e),accent,"epsilon");
      const deltaLabel=M.tex(exact.delta),epsilonLabel=M.tex(visibleE);
      g.text(482,233,m(deltaLabel.length<=25?t`\delta=${deltaLabel}`:t`\delta`),"end",ink);
      g.text(42,233,m(epsilonLabel.length<=25?t`\varepsilon=${epsilonLabel}`:t`\varepsilon`),"start",accent);
      const provedPoint=verdict&&!verdict.ok;
      if(provedPoint) {
        const w=verdict.point,h=M.approximate(verdict.y);
        if(Math.abs(w)<=xMax&&h<=yMax&&(w!==0||verdict.x?.n===0n))g.dot(...p(w,h),g.colors.warn,6);
      }
      svg.replaceChildren(frame);
      formula.textContent=m(t`a=L=0,\quad f(x)=${f.formula}`);
      const quantifiers=reversed?t`\exists\delta>0\ \forall\varepsilon>0`:
        t`\forall\varepsilon>0\ \exists\delta>0`;
      const antecedent=(center?"":"0<")+"|x|"+(closed?"\\le":"<")+"\u03b4";
      rules.textContent=m(t`${quantifiers}\ \forall x\in D_f\ ( ${antecedent}\ \Rightarrow\ |f(x)|<\varepsilon )`);
      const inInput=(!center&&!exact.point.n)?false:(closed?M.compare(M.magnitude(exact.point),exact.delta)<=0:M.compare(M.magnitude(exact.point),exact.delta)<0);
      let yTex;
      if(!exact.point.n)yTex=f.center===undefined?null:String(f.center);
      else if(kind==="square")yTex=M.tex(M.square(exact.point));
      else if(kind==="removable")yTex=M.tex(exact.point);
      else if(kind==="constant")yTex="0";
      else if(kind==="jump")yTex=exact.point.n>0n?"1":"-1";
      else if(kind==="unbounded")yTex=M.tex(M.div(M.one,M.magnitude(exact.point)));
      else yTex=t`\sin\!\left(${M.tex(M.div(M.one,exact.point))}\right)`;
      trial.textContent="观察点 "+m("x="+M.tex(exact.point))+"，"+(yTex===null?"不在函数定义域。":
        m("f(x)="+yTex)+"，"+(inInput?"在当前检验邻域内。":"在当前检验邻域外。"));
      caption.textContent=(kind==="oscillating"?"零点附近过密的波动在图中留空。":"交叠阴影显示输入邻域和输出误差带。")+
        "可拖动误差、半径和检验点。判定覆盖所有允许的输入，依据下方解析检验。"+
        (d>xMax||e>yMax||Math.abs(inputX)>xMax||pointUnderflows?"部分值超出当前图窗或绘图精度，可查阅精确数值。":"")+
        (halfCount?" 已折半 "+m(halfCount)+" 次。":"");
    }
    function restore(saved) {
      pause();origin=null;halfCount=0;
      kind=Object.hasOwn(M.limits,saved.kind)?saved.kind:"square";
      reversed=saved.reversed===true;center=saved.center===true;closed=saved.closed===true;
      pick.input.value=kind;toggles.forEach((toggle,i)=>toggle.input.checked=[reversed,center,closed][i]);
      const defaults={epsilon:"1/4",delta:"1",point:"1/2"};
      forecast.input.value=["pass","fail"].includes(saved.forecast)?saved.forecast:"";
      for(const key of Object.keys(defaults)) {
        let text=typeof saved[key]==="string"?saved[key]:defaults[key];
        try {const value=M.parseSaved(text);if(key!=="point"&&value.n<=0n)throw new RangeError();exact[key]=value;}
        catch {text=defaults[key];exact[key]=M.parse(text);}
        exactFields[key].value=text;exactFields[key].removeAttribute("aria-invalid");
      }
      errors.hidden=true;invalidate();
    }
    svg.addEventListener("pointerdown",event=>{
      if(event.button!==0||grab)return;
      const matrix=svg.getScreenCTM();if(!matrix)return;
      const handle=AtlasModels.nearestTouchGrip(svg,event,matrix)||event.target.closest("[data-handle]");
      if(!handle)return;
      const inverse=matrix.inverse();
      const p=new DOMPoint(event.clientX,event.clientY).matrixTransform(inverse);
      grab={key:handle.dataset.handle,id:event.pointerId,inverse,
        dx:handle.cx.baseVal.value-p.x,dy:handle.cy.baseVal.value-p.y};
      svg.setPointerCapture(event.pointerId);event.preventDefault();pause();
    });
    svg.addEventListener("pointermove",event=>{
      if(grab?.id!==event.pointerId)return;
      const p=new DOMPoint(event.clientX,event.clientY).matrixTransform(grab.inverse);
      const x=(p.x+grab.dx-260)*windowScale.x/214,y=(119-p.y-grab.dy)*windowScale.y/84;
      const v=grab.key==="epsilon"?Math.max(windowScale.y/128,Math.min(windowScale.y,y)):
        grab.key==="delta"?Math.max(windowScale.x/128,Math.min(windowScale.x,x)):clamp(x,-windowScale.x,windowScale.x);
      const display=Number(v.toPrecision(4));
      if(exactFields[grab.key].value===String(display))return;
      exactFields[grab.key].value=display;readFields();
    });
    for(const event of ["pointerup","pointercancel","lostpointercapture"])svg.addEventListener(event,e=>{
      if(grab?.id===e.pointerId){grab=null;draw();}
    });
    document.addEventListener("visibilitychange",()=>{if(document.hidden)pause();});
    window.addEventListener("pagehide",pause);
    const scene=el("div",null,"limit-scene"),parameters=el("div",null,"limit-parameters");
    parameters.append(fields,errors,conditions,forecast.node,controls);
    scene.append(plot,parameters);
    node.append(pick.node,formula,scene,trial,rules,result,animation);
    restore({});
    return {node,restore,pause,snapshot:()=>({kind,reversed,center,closed,forecast:forecast.input.value,
      ...Object.fromEntries(Object.entries(exact).map(([k,v])=>[k,M.input(v)]))})};
  }

  const relationLabels={reflexive:"自反性",symmetric:"对称性",transitive:"传递性"};
  const groupLabels={closure:"封闭性",assoc:"结合律",identity:"双侧单位元",inverse:"双侧逆元",commute:"交换律"};
  const relText=([a,b,c],kind)=>{
    if(kind==="reflexive")return m(t`${a}\not\mathrel{R}${a}`)+"。";
    if(kind==="symmetric")return m(t`${a}\mathrel{R}${b}\ \text{但}\ ${b}\not\mathrel{R}${a}`)+"。";
    return m(t`${a}\mathrel{R}${b},\ ${b}\mathrel{R}${c}\ \text{但}\ ${a}\not\mathrel{R}${c}`)+"。";
  };
  function finite(algebra) {
    const node=el("div",null,"study-lab structure-lab");
    const result=announce(),evidence=el("ul",null,"study-evidence"),toolbar=el("div",null,"study-controls");
    const frame=el("div",null,"study-structure-view");
    const tableBox=el("div",null,"study-table-scroll");
    const diagram=algebra?null:figure("有限关系的有向图，每个箭头都与关系表的一个格子对应");
    const controls=el("fieldset",null,"study-conditions");
    const labels=algebra?groupLabels:relationLabels;
    const requirements=Object.fromEntries(Object.keys(labels).map(key=>[key,key!=="commute"]));
    const boxes={};
    let matrix;
    const initial=()=>algebra?M.groupTables.cyclic():M.grid(3,(a,b)=>a===b);
    const order=select("集合大小",[[1,"一个元素"],[2,"两个元素"],[3,"三个元素"],[4,"四个元素"]],value=>{
      const n=Number(value);
      matrix=M.grid(n,(a,b)=>algebra?(a+b)%n:a===b);replaceTable();
    });
    const presets=algebra?select("运算表示例",[["","选一个例子"],["cyclic","模四加法"],["klein","Klein 四元群"],
      ["symmetry","三个元素的置换"],["semigroup","取左元"],["monoid","有单位元但有元素不可逆"],
      ["nonassociative","各元素有逆但结合律失败"]],value=>{
      if(!value)return;matrix=M.groupTables[value]();replaceTable();
    }):null;
    if(presets)toolbar.append(presets.node);
    else toolbar.append(order.node);
    toolbar.append(button("复位实验",()=>restore({})));
    if(!algebra)toolbar.append(button("添加最少的关系，补成等价关系",()=>{
      matrix=M.equivalenceClosure(matrix);replaceTable();
    }));
    controls.append(el("legend",algebra?"要求运算满足":"要求关系满足"));
    for(const [key,label] of Object.entries(labels)) {
      boxes[key]=check(label,value=>{requirements[key]=value;update();});
      controls.append(boxes[key].node);
    }
    if(!algebra) {
      const independence=el("div",null,"study-controls");
      for(const [key,label] of Object.entries(labels))independence.append(button("只破坏"+label,()=>{
        matrix=M.smallRelationWitness(key);
        for(const name of Object.keys(requirements))boxes[name].input.checked=requirements[name]=name!==key;
        replaceTable();
      }));
      node.append(independence);
    }
    function replaceTable() {
      const n=matrix.length;
      if(!algebra)order.input.value=String(n);
      const table=el("table",null,"study-matrix"),head=el("thead"),row=el("tr"),body=el("tbody");
      table.append(el("caption",algebra?"行元素与列元素作运算。点击或按上下方向键修改结果。":"行元素到列元素的关系，点选格子增删对应边"),head,body);
      row.append(el("th",m(algebra?"\\star":"R")));
      for(let b=0;b<n;b++)row.append(Object.assign(el("th",m(b)),{scope:"col"}));
      head.append(row);
      for(let a=0;a<n;a++) {
        const line=el("tr");line.append(Object.assign(el("th",m(a)),{scope:"row"}));
        for(let b=0;b<n;b++) {
          const cell=el("td");
          const control=button("",()=>{
            matrix[a][b]=algebra?(matrix[a][b]+1)%(n+1):!matrix[a][b];
            if(algebra)presets.input.value="";
            paintCell(control,a,b);update();
          });
          if(algebra)control.addEventListener("keydown",event=>{
            if(!["ArrowUp","ArrowDown"].includes(event.key))return;
            event.preventDefault();matrix[a][b]=(matrix[a][b]+(event.key==="ArrowUp"?1:n))%(n+1);
            presets.input.value="";paintCell(control,a,b);update();
          });
          paintCell(control,a,b);cell.append(control);line.append(cell);
        }
        body.append(line);
      }
      tableBox.replaceChildren(table);update();
    }
    function paintCell(control,a,b) {
      const value=matrix[a][b],outside=value===matrix.length;
      const label=algebra?`${a} 与 ${b} 的结果${outside?"在集合外":value}`:`${a} 到 ${b}`;
      control.setAttribute("aria-label",label);control.dataset.row=a;control.dataset.column=b;
      control.textContent=algebra?m(outside?"\\times":value):m(value?"1":"0");
      if(!algebra)control.setAttribute("aria-pressed",String(value));
      else control.classList.toggle("outside",outside);
    }
    function drawRelation(classes) {
      const n=matrix.length,view=document.createDocumentFragment(),g=drawing(view),{accent,muted,ink,pale}=g.colors;
      const points=Array.from({length:n},(_,i)=>[260+142*Math.sin(i*2*Math.PI/n),119-74*Math.cos(i*2*Math.PI/n)]);
      for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(matrix[a][b]) {
        const p=points[a],q=points[b];
        if(a===b) {
          const x=p[0]+16,y=p[1]-8;
          const loop=g.dot(x,y,pale,11);loop.setAttribute("stroke",accent);loop.setAttribute("fill","none");
          g.arrow([x+11,y-4],[x+9,y+5],accent,1.8,6);
        } else {
          const distance=Math.hypot(q[0]-p[0],q[1]-p[1]);
          const ux=(q[0]-p[0])/distance,uy=(q[1]-p[1])/distance,k=matrix[b][a]?5:0;
          g.arrow([p[0]+ux*17-uy*k,p[1]+uy*17+ux*k],[q[0]-ux*18-uy*k,q[1]-uy*18+ux*k],muted,2.3,10);
        }
      }
      points.forEach(([x,y],i)=>{g.dot(x,y,ink,15);g.text(x,y+5,m(i),"middle",AtlasPalette.hex(AtlasPalette.paper));});
      diagram.svg.replaceChildren(view);
      diagram.caption.textContent=classes?"等价类及其划分 "+m(classes.map(c=>"\\{"+c.join(",")+"\\}").join("\\ ,\\ "))+"。":
        "自环对应自反，双向箭头对应成对的对称关系，沿两条箭头可检查是否有要求的捷径。";
    }
    function update() {
      evidence.replaceChildren();
      let outcomes,isOriginal,classified="";
      if(algebra) {
        const test=M.group(matrix),outside=!!test.outside;
        const operation=(a,b)=>`${a}\\star${b}`;
        const triple=test.assoc?.triple;
        const missing=test.inverses?.indexOf(null)??-1;
        const pair=test.commute;
        outcomes={
          closure:outside?[false,m(operation(...test.outside))+" 的结果在集合外。"]:[true,"每个格的结果都在集合内。"],
          assoc:outside?[null,"先把运算表补成封闭的二元运算。"]:triple?[false,m(t`(${triple[0]}\star${triple[1]})\star${triple[2]}=${test.assoc.left}\ne${test.assoc.right}=${triple[0]}\star(${triple[1]}\star${triple[2]})`)+"。"]:[true,"所有三元组都通过。"],
          identity:outside?[null,"运算尚未定义完整。"]:test.identity===null?[false,"没有哪一个元素能使相应行和列都复现表头。"]:[true,"单位元是 "+m(test.identity)+"。"],
          inverse:test.inverses===null?[null,"要先找到双侧单位元，才有相对于它的逆元。"]:missing>=0?[false,"元素 "+m(missing)+" 的行与列没有可同时返回单位元的同一配对。"]:
            [true,"每个元素都有双侧逆元。对每个元素列出一个逆元配对 "+m(test.inverses.map((v,i)=>"("+i+","+v+")").join(",\\ "))+"。"],
          commute:outside?[null,"运算尚未定义完整。"]:pair?[false,m(t`${operation(...pair)}=${matrix[pair[0]][pair[1]]}\ne${matrix[pair[1]][pair[0]]}=${operation(pair[1],pair[0])}`)+"。"]:[true,"两两交换次序后结果都相等。"]
        };
        isOriginal=test.isGroup;
        if(!outside&&!test.assoc&&!isOriginal)classified=test.identity===null?"它构成一个半群。":"它构成一个幺半群。";
      } else {
        const {failures,classes}=M.relation(matrix);
        outcomes=Object.fromEntries(Object.entries(failures).map(([key,value])=>[key,value?[false,relText(value,key)]:[true,"所有相关元素组都通过。"]]));
        isOriginal=!!classes;drawRelation(classes);
      }
      let meets=true;
      for(const [key,[ok,detail]] of Object.entries(outcomes)) {
        if(requirements[key]&&ok!==true)meets=false;
        const item=el("li");
        item.dataset.outcome=ok===true?"pass":ok===false?"fail":"unknown";
        item.append(el("strong",labels[key]+" · "+(ok===true?"成立":ok===false?"失败":"待前提满足")),
          requirements[key]?" ":"（当前不要求） ",detail);
        evidence.append(item);
      }
      result.textContent=(meets?"当前对象通过所有勾选条件。":"当前对象尚未通过所有勾选条件。")+
        (isOriginal?(algebra?"它是群。":"它是等价关系。"):(algebra?"原群定义还有条件未满足。":"原等价关系定义还有条件未满足。"))+classified;
    }
    function restore(saved) {
      const v=saved.matrix;
      const valid=Array.isArray(v)&&v.length>=1&&v.length<=(algebra?6:4)&&v.every(row=>Array.isArray(row)&&row.length===v.length&&
        row.every(x=>algebra?Number.isInteger(x)&&x>=0&&x<=v.length:typeof x==="boolean"));
      matrix=valid?v.map(row=>row.slice()):initial();
      if(presets)presets.input.value=valid?"":"cyclic";
      for(const key of Object.keys(requirements)) {
        boxes[key].input.checked=requirements[key]=typeof saved.requirements?.[key]==="boolean"?saved.requirements[key]:key!=="commute";
      }
      replaceTable();
    }
    frame.append(tableBox);if(diagram)frame.append(diagram.node);
    node.prepend(toolbar,frame,controls);node.append(result,evidence);
    restore({});
    return {node,restore,snapshot:()=>({matrix:matrix.map(row=>row.slice()),requirements:{...requirements}})};
  }

  function mount(key) {
    if(window.AtlasCustomLabs&&window.AtlasCustomLabs[key])return window.AtlasCustomLabs[key]();
    if(key==="limit")return limit();
    if(key==="relation"||key==="group")return finite(key==="group");
    const model=AtlasLabModels[key];
    if(!model)throw new Error("找不到这个数学实验");
    const graph=AtlasModels.explore(model,"study-"+key);
    graph.layout.classList.add("study-graph");
    return {node:graph.layout,pause:graph.pause,snapshot:()=>{
      const {n,choice,values}=graph.state();return {n,choice,...values};
    },restore:inputs=>graph.change(inputs)};
  }
  window.AtlasLabWidgets={mount};
})();

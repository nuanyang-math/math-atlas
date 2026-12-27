(() => {
  "use strict";

  const {el}=AtlasBooks;
  const {math}=AtlasPlots;
  const {displayName,forLesson}=AtlasBranches;
  const formulas=AtlasFormulaActivities;
  const methods={
    analysis:"参数与趋近",algebra:"算例推演",geometry:"图形构造",topology:"变形与边界",
    number:"整数与余数",discrete:"离散结构",probability:"频率模拟",statistics:"重复抽样",
    logic:"条件检验",dynamics:"方向场与解",numerical:"迭代与误差",optimization:"目标与约束"
  };
  const primaryMethods={
    analysis:"看变化",algebra:"动手算",geometry:"动手画",number:"摆一摆",discrete:"试试分组",
    probability:"重复试验",statistics:"读图表",logic:"检查条件"
  };
  const graphOrder=["topology","geometry","number","discrete","probability","statistics","logic","optimization","dynamics","numerical","analysis"];
  const tableRules={
    "validity":{
      variables:["P","Q"],meaning:"找出蕴含与后件同时为真、前件却为假的一行。",
      columns:[["P\\to Q",([p,q])=>!p||q],["(P\\to Q)\\land Q",([p,q])=>(!p||q)&&q]]
    },
    "negation":{
      variables:["P"],meaning:"点选一行，观察同一分句取反后的真值。",
      columns:[["\\neg P",([p])=>!p]]
    },
    "conjunction":{
      variables:["P","Q"],meaning:"选择赋值，比较什么时候两个条件同时成立。",
      columns:[["P\\land Q",([p,q])=>p&&q]]
    },
    "disjunction":{
      variables:["P","Q"],meaning:"选择两个真值，比较相容的或与排他的或。",
      columns:[["P\\lor Q",([p,q])=>p||q],["P\\oplus Q",([p,q])=>p!==q]]
    },
    "material-implication":{
      variables:["P","Q"],meaning:"比较正向与反向蕴含，找出让它们不同的一行。",
      columns:[["P\\to Q",([p,q])=>!p||q],["Q\\to P",([p,q])=>!q||p]]
    },
    "biconditional":{
      variables:["P","Q"],meaning:"尝试两者均真、均假与一真一假，检查双条件。",
      columns:[["P\\leftrightarrow Q",([p,q])=>p===q]]
    },
    "tautology":{
      variables:["P"],meaning:"逐行检验同一个分句和它的否定组成的两种式子。",
      columns:[["P\\lor\\neg P",()=>true],["P\\land\\neg P",()=>false]]
    },
    "propositional-contradiction":{
      variables:["P"],meaning:"依次令变元真与假，核对是否存在让合取式成立的一行。",
      columns:[["\\neg P",([p])=>!p],["P\\land\\neg P",()=>false]]
    },
    "propositional-semantic-consequence":{
      variables:["P","Q"],meaning:"前提同时为真时，检查结论的值。再比较删去第一个前提后的情况。",
      columns:[["P\\to Q",([p,q])=>!p||q],["P\\land(P\\to Q)",([p,q])=>p&&q]]
    },
    "nand-connective":{
      variables:["P","Q"],meaning:"选两种输入，先看合取是否成立，再将输出取反。",
      columns:[["P\\land Q",([p,q])=>p&&q],["P\\uparrow Q",([p,q])=>!(p&&q)]]
    },
    "nor-connective":{
      variables:["P","Q"],meaning:"依次试零个、一个和两个真输入。",
      columns:[["P\\lor Q",([p,q])=>p||q],["P\\downarrow Q",([p,q])=>!(p||q)]]
    },
    "satisfiability":{
      variables:["P","Q"],meaning:"寻找两个公式同时为真的赋值。",
      columns:[["P\\lor Q",([p,q])=>p||q],["\\neg P",([p])=>!p]]
    },
    "logical-equivalence":{
      variables:["P","Q"],meaning:"比较先取或再否定，与分别否定再取且。",
      columns:[["\\neg(P\\lor Q)",([p,q])=>!(p||q)],["\\neg P\\land\\neg Q",([p,q])=>!p&&!q]],
      compare:true
    },
    "analysis1-1-4":{
      variables:["p","q"],meaning:"在表中选一行。用两个集合的成员关系分别判断并集和交集。",
      columns:[["p\\lor q",([p,q])=>p||q],["p\\land q",([p,q])=>p&&q]]
    },
    "analysis1-1-5":{
      variables:["p"],meaning:"选择一个全集内的元素。用它是否属于原集合来判断是否属于补集。",
      columns:[["\\neg p",([p])=>!p]]
    },
    "analysis1-1-25":{
      variables:["p","q","r"],meaning:"每行表示一个元素在三个集合中的归属。比较分配律左右两列。",
      columns:[["p\\lor(q\\land r)",([p,q,r])=>p||(q&&r)],
        ["(p\\lor q)\\land(p\\lor r)",([p,q,r])=>(p||q)&&(p||r)]],
      compare:true
    },
    "analysis1-1-26":{
      variables:["p","q"],meaning:"逐行比较“先取并，再取补”和“各自取补，再取交”。",
      columns:[["\\neg(p\\lor q)",([p,q])=>!(p||q)],["\\neg p\\land\\neg q",([p,q])=>!p&&!q]],
      compare:true
    },
    "analysis1-1-28":{
      variables:["P","Q"],meaning:"选一组真假值。找出什么情况下正向蕴含成立，而反向蕴含失败。",
      columns:[["P\\Rightarrow Q",([p,q])=>!p||q],["Q\\Rightarrow P",([p,q])=>!q||p],
        ["P\\Leftrightarrow Q",([p,q])=>p===q]]
    }
  };

  function plan(source,entry,sourceIndex,original,activity) {
    const authored=AtlasCourseModels.forLesson(source,entry.id);
    const branches=forLesson(source,entry,sourceIndex);
    const formulaBranch=activity&&(branches.includes("algebra")?"algebra":branches[0]);
    const order=AtlasBooks.info[source]?.direction==="logic"
      ? ["logic",...graphOrder.filter(branch=>branch!=="logic")]
      : graphOrder;
    const originalBranch=original&&order.find(branch=>branches.includes(branch)&&!authored[branch]&&branch!==formulaBranch&&
      (branch!=="analysis"||(!authored.dynamics&&!authored.optimization)));
    return branches.map(branch=>{
      if(branch===formulaBranch&&activity.derive) return {branch,activity,type:"formula"};
      const model=authored[branch]||(branch===originalBranch?original:null);
      if(model) return {branch,model,type:"graph"};
      if(branch===formulaBranch) return {branch,activity,type:"formula"};
      if(branch==="logic"&&tableRules[entry.id]) return {branch,type:"truth"};
      if(["analysis","numerical"].includes(branch)&&(originalBranch||Object.keys(authored).length)) {
        return {branch,type:"readings"};
      }
      return {branch,type:"case"};
    });
  }

  function button(label,kind="") {
    return Object.assign(el("button",label,kind),{type:"button"});
  }
  function board(title,prompt,node,snapshot) {
    return {node,title,prompt,snapshot};
  }
  function sampleText(text) {
    return el("p",text,"course-example");
  }
  function sentences(text) {
    const rows=[];
    let line="";
    for(const part of text.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|[。！？；])/u)) {
      line+=part;
      if(/^[。！？；]$/.test(part)) {
        rows.push(line.trim());
        line="";
      }
    }
    if(line.trim()) rows.push(line.trim());
    return rows;
  }
  function exampleBoard(entry,branch) {
    const isAlgebra=branch==="algebra";
    const title=isAlgebra?"代入具体算例":"对照条件与实例";
    const prompt=isAlgebra?"沿着同一个算例检查每一步用到的运算和条件。":"先从算例找出满足的条件，再核对条件失效时会发生什么。";
    const frame=el("div",null,"course-working");
    const strip=el("div",null,"course-working-controls");
    const heading=el("strong","算例");
    const advance=button("展开下一步","course-emphasis");
    const list=el("ol",null,"course-example-steps");
    list.setAttribute("aria-live","polite");
    const rows=sentences(entry.example||entry.statement).map(line=>el("li",line));
    let shown=1;
    function reveal() {
      rows.forEach((row,i)=>{row.hidden=i>=shown;});
      advance.textContent=shown<rows.length?"展开下一步":"从第一步重看";
    }
    strip.append(heading);
    if(rows.length>1) {
      strip.append(advance);
      advance.addEventListener("click",()=>{
        shown=shown<rows.length?shown+1:1;
        reveal();
      });
    }
    list.append(...rows);
    reveal();
    frame.append(strip,list);
    for(const [name,text] of [["核对所用条件",entry.statement],["检查边界情形",entry.pitfall]]) {
      if(!text)continue;
      const detail=el("details",null,"course-case-note");
      detail.append(el("summary",name),sampleText(text));
      frame.append(detail);
    }
    return board(title,prompt,frame,()=>sampleText(entry.example||entry.statement));
  }

  function truthBoard(entry) {
    const rule=tableRules[entry.id];
    const frame=el("div",null,"course-working");
    const wrapper=el("div",null,"course-table-scroll");
    const table=el("table",null,"course-truth");
    const head=el("thead"),body=el("tbody");
    const headings=el("tr");
    headings.append(el("th","选择"));
    for(const title of [...rule.variables,...rule.columns.map(([title])=>title)]) {
      headings.append(el("th",math(title)));
    }
    head.append(headings);table.append(head,body);wrapper.append(table);
    const status=el("p",null,"course-observation");
    status.setAttribute("role","status");
    const states=[];
    const binary=value=>value?1:0;
    let selected=0,feedback="";
    for(let i=0;i<2**rule.variables.length;i++){
      const inputs=rule.variables.map((_,j)=>Boolean(i & (1<<(rule.variables.length-j-1))));
      const values=rule.columns.map(([,evaluate])=>evaluate(inputs));
      const row=el("tr"),cell=el("td");
      const radio=Object.assign(el("input"),{type:"radio",name:"course-truth-row"});
      radio.setAttribute("aria-label","第 "+(i+1)+" 行");
      cell.append(radio);row.append(cell);
      for(const value of [...inputs,...values])row.append(el("td",math(binary(value))));
      radio.addEventListener("change",()=>select(i));
      row.addEventListener("click",()=>{
        radio.checked=true;
        select(i);
      });
      body.append(row);
      states.push({row,radio,inputs,values});
    }
    function select(index) {
      states[selected].row.classList.remove("is-selected");
      selected=index;
      const {row,radio,inputs,values}=states[index];
      row.classList.add("is-selected");radio.checked=true;
      const given=rule.variables.map((v,j)=>v+"="+binary(inputs[j])).join(",\\ ");
      const outcomes=rule.columns.map(([name],j)=>"("+name+")="+binary(values[j])).join(",\\ ");
      feedback="这一行取 "+math(given)+"，得到 "+math(outcomes)+"。"
        +(rule.compare?"左右两式在这一行取值相同。":"");
      status.textContent=feedback;
    }
    select(0);
    frame.append(wrapper,status);
    return board("逐行核对条件与结论",rule.meaning,frame,()=>sampleText(feedback));
  }

  function graphBoard(spec,index) {
    const {model}=spec;
    const graph=AtlasModels.explore(model,index===0?"graph-parameter":"graph-parameter-"+spec.branch);
    return {
      ...graph,
      ...board(AtlasPalette.text(model.title),AtlasPalette.text(model.prompt),graph.layout,graph.snapshot),
      model
    };
  }

  function readingBoard(graph,branch) {
    const {model,range}=graph;
    const frame=el("div",null,"course-working course-readings");
    const strip=el("div",null,"course-working-controls");
    const label=el("label",null,"graph-number");
    const value=Object.assign(el("input"),{type:"number",min:range.min,max:range.max,step:range.step});
    label.append(el("span",AtlasPalette.text(model.parameter)),value);
    const buttons=el("div",null,"course-reading-buttons");
    const decrease=button("向前一格"),increase=button("向后一格","course-emphasis");
    const note=el("p",null,"course-observation");
    note.setAttribute("role","status");
    let feedback="";
    function refresh(state) {
      const {n,choice,values}=state;
      const fixed=model.fixedInputs?.(state);
      value.value=n;
      value.disabled=Boolean(fixed&&"n" in fixed);
      feedback=AtlasModels.read(model,n,choice,values);
      note.replaceChildren(AtlasModels.feedbackText(feedback));
      decrease.disabled=value.disabled||n<=range.min;
      increase.disabled=value.disabled||n>=range.max;
    }
    decrease.onclick=()=>graph.shift(-1);
    increase.onclick=()=>graph.shift(1);
    value.onchange=()=>graph.change({n:value.valueAsNumber});
    graph.node.addEventListener("atlas-parameter",event=>refresh(event.detail));
    refresh(graph.state());
    buttons.append(decrease,increase);
    strip.append(label,buttons);
    frame.append(strip,note);
    return board(branch==="numerical"?"逐步核对计算结果":"改变参数，核对计算结果",
      "输入数值或逐格调整。这里会与图形同步更新。",
      frame,()=>sampleText(feedback));
  }

  function create(specs,entry,preferred,source) {
    const level=AtlasBooks.info[source]?.level;
    const node=el("div",null,"course-experiment");
    const content=el("div",null,"course-views");
    const tabs=el("div",null,"course-methods");
    if(specs.length>1){
      tabs.setAttribute("role","tablist");
      tabs.setAttribute("aria-label","同一知识点的表现形式");
      node.append(tabs);
    }
    node.append(content);
    const graphs=new Map();
    for(const spec of specs.filter(spec=>spec.type==="graph")) {
      graphs.set(spec.branch,graphBoard(spec,graphs.size));
    }
    const reference=graphs.get("optimization")||graphs.values().next().value;
    const modes=specs.map(spec=>{
      const {branch,type,activity}=spec;
      let workspace;
      if(type==="graph")workspace=graphs.get(branch);
      else if(type==="formula") {
        const work=formulas.create(activity);
        workspace=board(activity.title,activity.prompt,work.element,()=>formulas.sample(work.current()));
      } else if(type==="truth")workspace=truthBoard(entry);
      else if(type==="readings")workspace=readingBoard(reference,branch);
      else workspace=exampleBoard(entry,branch);
      const panel=el("section",null,"course-view");
      const title=el("h2",workspace.title);
      const description=el("p",workspace.prompt,"course-view-prompt");
      panel.id="course-view-"+branch;
      panel.dataset.branch=branch;panel.dataset.format=type;
      panel.append(title,description,workspace.node);
      content.append(panel);
      const tab=button(null);
      if(specs.length>1){
        tab.id="course-method-"+branch;
        tab.append(el("span",displayName(branch,level)),el("small",level==="primary"?(primaryMethods[branch]||methods[branch]):methods[branch]));
        tab.setAttribute("role","tab");
        tab.setAttribute("aria-controls",panel.id);
        panel.setAttribute("role","tabpanel");
        panel.setAttribute("aria-labelledby",tab.id);
        tab.addEventListener("click",()=>activate(branch,true));
        tabs.append(tab);
      }
      const intro=()=>{
        if(type==="graph") return AtlasModels.illustration(spec.model);
        if(type==="formula") {
          const first=activity.derive
            ?activity.derive(...activity.parameters.map(field=>field.value))
            :activity.cases[0];
          const opening=formulas.equation(first.given);
          opening.classList.add("formula-opening");
          return opening;
        }
        return sampleText(entry.example||entry.statement);
      };
      return {branch,tab,panel,workspace,intro,snapshot:()=>workspace.snapshot()};
    });
    const live=specs.find(spec=>spec.type==="formula"&&spec.activity.derive);
    const initial=(live&&modes.find(mode=>mode.branch===live.branch))||modes.find(mode=>mode.panel.dataset.format==="graph")||modes[0];
    let active;
    function activate(branch,updateUrl) {
      const selected=modes.find(mode=>mode.branch===branch)||initial;
      if(active===selected)return;
      active?.workspace.pause?.();
      for(const mode of modes){
        const on=mode===selected;
        mode.panel.hidden=!on;
        mode.tab.setAttribute("aria-selected",String(on));
        mode.tab.tabIndex=on?0:-1;
      }
      active=selected;
      if(updateUrl){
        const url=new URL(location.href);
        url.searchParams.set("view",selected.branch);
        history.replaceState(history.state,"",url);
      }
    }
    tabs.addEventListener("keydown",event=>{
      if(!event.target.matches("[role=tab]"))return;
      const index=modes.indexOf(active),count=modes.length;
      const keys={ArrowRight:(index+1)%count,ArrowLeft:(index+count-1)%count,Home:0,End:count-1};
      if(!Object.hasOwn(keys,event.key))return;
      event.preventDefault();
      const mode=modes[keys[event.key]];
      activate(mode.branch,true);
      mode.tab.focus({preventScroll:true});
    });
    window.addEventListener("popstate",()=>activate(new URLSearchParams(location.search).get("view")));
    activate(preferred);
    return {node,intro:()=>active.intro(),snapshot:()=>active.snapshot()};
  }

  window.AtlasCourseExperiments={plan,create};
})();

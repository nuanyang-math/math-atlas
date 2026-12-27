(() => {
  "use strict";
  const {el,topic,load}=AtlasBooks;
  const data=window.AtlasK12Drills=Object.create(null);
  const tex=source=>source.replace(/«([^»]+)»/g,(_,m)=>"\\("+m+"\\)");
  const tiers=["基础","变式","综合"];
  function register(manuscript) {
    for(const section of manuscript.trim().split(/\n(?=[a-z0-9]+\/)/)) {
      const [header,...lines]=section.split(/\r?\n/);
      const [route,remedialRoute]=header.split(" ");
      data[route]={drills:lines.filter(Boolean).map((line,i)=>{
        const [stem,answer,...checkpoints]=line.split("¦");
        return {tier:tiers[i],type:"input",stem,answer:answer.split("|"),checkpoints,
          explain:checkpoints.join("。")+"。",remedialRoute,
          remedialReason:"回看这里的前置知识，再重做本题。"};
      })};
    }
  }
  // A sourced step uses the paper's mathematical data. Keep the independent
  // third exercise available for practice without attributing it to the paper.
  function exams(papers,manuscript) {
    for(const line of manuscript.trim().split(/\r?\n/)){
      const [route,id,number,stem,answer,...checkpoints]=line.split("¦");
      const pack=data[route];
      const [name,url]=papers[id];
      if(!pack||pack.practice||!number||!url||checkpoints.length<2)throw Error("真题来源有误 "+route);
      pack.practice=pack.drills[2];
      pack.drills[2]={...pack.practice,tier:"真题",stem,answer:answer.split("|"),checkpoints,
        explain:checkpoints.join("。")+"。",reference:{name,number,url}};
    }
  }
  const clean=value=>String(value).normalize("NFKC").trim().toLowerCase().replace(/\s/g,"").replace(/−/g,"-").replace(/[。．]$/,"");
  function rational(text) {
    const parts=text.replace(/÷/g,"/").split("/");
    if(parts.length>2||!parts.every(part=>/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(part)))return null;
    const value=Number(parts[0])/Number(parts[1]??1);
    return Number.isFinite(value)?value:null;
  }
  function matches(input,answers) {
    const answer=clean(input),number=rational(answer);
    return Boolean(answer)&&answers.some(value=>{
      const expected=clean(value);
      if(answer===expected)return true;
      const exact=rational(expected);
      return number!==null&&exact!==null&&Math.abs(number-exact)<=1e-10*Math.max(1,Math.abs(exact));
    });
  }
  function create({drills,practice},route) {
    const group=el("section",null,"drill-pack");
    group.append(el("h3","三题分层练习"));
    const nav=el("div",null,"drill-tabs");
    const heading=el("h4",null);
    const reference=el("p",null,"drill-reference");
    const form=el("form");
    const label=el("label",null,"drill-answer");
    const input=Object.assign(el("input"),{type:"text",maxLength:80,required:true,autocomplete:"off"});
    label.append(el("span","你的答案"),input);
    const submit=Object.assign(el("button","核对","study-button"),{type:"submit"});
    form.append(label,submit);
    const result=el("p",null,"drill-result");
    result.setAttribute("role","status");
    const remedy=el("p");
    const fold=el("details",null,"topic-disclosure");
    fold.append(el("summary","采分步骤与解析"));
    const steps=el("ol");
    fold.append(steps);
    const done=el("p",null,"drill-complete");
    done.hidden=true;
    done.setAttribute("role","status");
    const extra=el("details",null,"topic-disclosure");
    if(practice){
      const solution=el("details");
      const practiceSteps=el("ol");
      practiceSteps.append(...practice.checkpoints.map(step=>el("li",tex(step))));
      solution.append(el("summary","查看解法"),practiceSteps,el("p","参考答案为 "+practice.answer[0]));
      extra.append(el("summary","再练一道综合题"),el("p",tex(practice.stem)),solution);
    }
    group.append(nav,reference,heading,form,result,remedy,fold,done,extra);
    const state=drills.map(()=>({answer:"",passed:false,checked:false,show:false}));
    let selected=0;
    const tabs=drills.map((item,index)=>{
      const tab=Object.assign(el("button",item.tier),{type:"button"});
      tab.onclick=()=>{selected=index;render();};
      nav.append(tab);
      return tab;
    });
    let revision=0;
    async function feedback() {
      const version=++revision;
      const index=selected,{passed,checked}=state[index],item=drills[index];
      result.dataset.result=checked?(passed?"pass":"retry"):"";
      result.textContent=checked?(passed?"答对了":"再核对一下条件和运算。"):"";
      remedy.replaceChildren();
      if(checked&&!passed&&item.remedialRoute) {
        const [book,id]=item.remedialRoute.split("/");
        const data=await load(book).catch(()=>null);
        if(version!==revision||!data)return;
        const lesson=data.chapters.flatMap(ch=>ch.entries).find(entry=>entry.id===id);
        if(lesson)remedy.append(item.remedialReason+" ",Object.assign(el("a",lesson.title),{href:topic(book,lesson)+"#definition"}));
      }
    }
    function render() {
      const item=drills[selected];
      tabs.forEach((tab,i)=>tab.setAttribute("aria-pressed",String(i===selected)));
      reference.replaceChildren();
      extra.hidden=!item.reference||!practice;
      if(item.reference){
        const {name,number,url}=item.reference;
        reference.append("真题拆解 · ",Object.assign(el("a",name+" · "+number),{href:url,target:"_blank",rel:"noopener noreferrer"}));
      }
      heading.textContent=tex(item.stem);
      input.value=state[selected].answer;
      steps.replaceChildren(...item.checkpoints.map(step=>el("li",tex(step))));
      fold.open=state[selected].show;
      feedback();
    }
    fold.addEventListener("toggle",()=>{state[selected].show=fold.open;});
    input.oninput=()=>{
      const current=state[selected];
      current.answer=input.value;
      if(!current.checked)return;
      current.checked=current.passed=false;
      done.hidden=true;
      feedback();
    };
    form.onsubmit=event=>{
      event.preventDefault();
      const current=state[selected];
      current.passed=matches(input.value,drills[selected].answer);
      current.checked=true;
      done.hidden=!state.every(item=>item.passed);
      if(!done.hidden){
        const saved=route&&AtlasStudyState.update(route,{drillsPassed:true});
        done.textContent=saved?"本课 3 题全部通过，已记录在本机。":"本课 3 题全部通过。";
      }
      feedback();
    };
    render();
    return group;
  }
  window.AtlasDrillUI={register,exams,create,matches};
})();

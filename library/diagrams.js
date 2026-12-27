(() => {
  "use strict";
  const ns="http://www.w3.org/2000/svg";
  const {el}=AtlasBooks;
  const {colors,hex,paper,tone,text:plotText}=AtlasPalette;
  function svgNode(tag,attributes) {
    const node=document.createElementNS(ns,tag);
    for (const [key,value] of Object.entries(attributes)) {
      node.setAttribute(key,key==="fill"||key==="stroke"?tone(value):key==="aria-label"?plotText(value):value);
    }
    return node;
  }
  function feedbackText(message) {
    const fragment=document.createDocumentFragment();
    const parts=message.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|大于或等于|小于或等于|严格大于|严格小于|恰好等于|不超过|不大于|不小于|大于|小于|超过|等于)/g);
    parts.forEach((part,i)=>{
      if(i%2===0 || part.startsWith("\\")) fragment.append(part);
      else {
        const term=el("strong",part,"graph-comparison");
        if(["严格大于","大于","超过","大于或等于"].includes(part)) term.classList.add("graph-greater");
        fragment.append(term);
      }
    });
    return fragment;
  }
  function drawing(target, interactive=true) {
    const add=(tag,attrs) => {const node=svgNode(tag,attrs);target.append(node);return node;};
    return {
      colors,
      line(x1,y1,x2,y2,color=colors.muted,dashed=false) {
        return add("line",{x1,y1,x2,y2,stroke:color,"stroke-width":1.7,"stroke-dasharray":dashed?"5 4":"none"});
      },
      arrow([x1,y1],[x2,y2],color=colors.accent,width=2,head=8) {
        const dx=x2-x1,dy=y2-y1,length=Math.hypot(dx,dy);
        if(length<1)return;
        const ux=dx/length,uy=dy/length,h=Math.min(head,length*.55),half=h*.56;
        const bx=x2-h*ux,by=y2-h*uy;
        const vector=add("g",{class:"vector-arrow",stroke:color});
        vector.append(
          svgNode("line",{x1,y1,x2:bx,y2:by,"stroke-width":width,"stroke-linecap":"round"}),
          svgNode("polygon",{points:[x2+","+y2,(bx-half*uy)+","+(by+half*ux),(bx+half*uy)+","+(by-half*ux)].join(" "),fill:color,stroke:"none"})
        );
        return vector;
      },
      dot(x,y,color=colors.accent,radius=4.5) {return add("circle",{cx:x,cy:y,r:radius,fill:color});},
      handle(x,y,color=colors.warn,name="n") {
        const moving=color===colors.warn;
        if(!interactive)return add("circle",{cx:x,cy:y,r:4.5,fill:moving?colors.yellow:color});
        add("circle",{cx:x,cy:y,r:5.2,fill:moving?colors.yellow:color,stroke:moving?colors.ink:hex(paper),"stroke-width":1.6});
        return add("circle",{cx:x,cy:y,r:22,fill:"transparent",class:"atlas-drag-handle","data-handle":name,"aria-hidden":"true"});
      },
      hotspot(x,y,width,height,name,label) {
        if(!interactive)return;
        return add("rect",{x,y,width,height,rx:3,class:"atlas-drag-handle atlas-choice-target",
          fill:"transparent","data-handle":name,"aria-label":label});
      },
      editor(x,y,width,height,key="n",label) {
        if(!interactive)return;
        const attributes={x,y,width,height,rx:4,class:"atlas-inline-target",fill:"transparent","data-edit":key};
        if(label)attributes["aria-label"]=label;
        return add("rect",attributes);
      },
      path(points,color=colors.accent,width=2.7,closed=false,fill="none") {
        const coords=points.map(([x,y])=>x.toFixed(2)+","+y.toFixed(2)).join(" ");
        return add(closed?"polygon":"polyline",{points:coords,stroke:color,fill,"stroke-width":width,"stroke-linejoin":"round","stroke-linecap":"round"});
      },
      rect(x,y,w,h,fill=colors.pale) {return add("rect",{x,y,width:w,height:h,fill});},
      text(x,y,message,anchor="middle",color=colors.ink) {
        const node=add("text",{x,y,fill:color,"text-anchor":anchor});
        node.textContent=plotText(message);return node;
      }
    };
  }
  const originalView=[0,0,520,240];
  const tex=value=>"\\("+value+"\\)";
  const round=value=>Number(value.toFixed(10));
  const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
  const primary=model=>({key:"n",label:model.parameter,min:model.min??1,max:model.max??20,step:model.step??1,start:model.start});
  const initialValue=(parameter,choice)=>typeof parameter.start==="function"?parameter.start(choice):parameter.start??parameter.min;
  const isDiscrete=parameter=>Boolean(parameter.options)||(Number.isInteger(parameter.min)&&Number.isInteger(parameter.step)&&parameter.step>=1);
  function decimalsOf(step) {
    if(!Number.isFinite(step)||step<=0)return 0;
    const text=String(step);
    if(text.includes("e-"))return Number(text.split("e-")[1]);
    const dot=text.indexOf(".");
    return dot<0?0:text.length-dot-1;
  }
  function fineStepOf(parameter) {
    if(isDiscrete(parameter))return parameter.step;
    const span=Number.isFinite(parameter.max)&&Number.isFinite(parameter.min)?Math.abs(parameter.max-parameter.min):0;
    if(!(span>0))return parameter.step;
    const raw=span/300;
    const unit=10**Math.floor(Math.log10(raw));
    const ratio=raw/unit;
    const nice=(ratio<2?1:ratio<5?2:5)*unit;
    const floor=Math.min(parameter.step,0.005);
    return Number(Math.max(floor,Math.min(parameter.step,nice)).toPrecision(2));
  }
  function cleanValue(value,step) {
    const places=Math.min(4,Math.max(decimalsOf(step),0));
    const fixed=Number(value.toFixed(places));
    return Object.is(fixed,-0)?0:fixed;
  }
  function normalise(parameter,value,fallback) {
    if(!Number.isFinite(value))return fallback;
    if(parameter.unboundedAbove && value>Number.MAX_SAFE_INTEGER)return fallback;
    const s=fineStepOf(parameter);
    const stepped=parameter.min+Math.round((value-parameter.min)/s)*s;
    const bounded=clamp(stepped,parameter.min,parameter.unboundedAbove?Infinity:parameter.max);
    return isDiscrete(parameter)?round(bounded):cleanValue(bounded,s);
  }
  function constrain(model,state) {
    if(!model.fixedInputs)return state;
    for(const [key,value] of Object.entries(model.fixedInputs(state))) {
      if(key==="n")state.n=value;
      else state.values[key]=value;
    }
    return state;
  }
  function defaults(model,choice=model.defaultCase??model.cases?.[0]?.value) {
    const range=primary(model);
    return constrain(model,{
      n:normalise(range,initialValue(range,choice),range.min),
      choice,
      values:Object.fromEntries((model.parameters||[]).map(p=>[p.key,initialValue(p,choice)])),
      viewport:originalView.slice()
    });
  }
  function makeFigure(model) {
    const figure=el("figure",null,"textbook-figure");
    const svg=svgNode("svg",{viewBox:"0 0 520 240",role:"img","aria-label":model.title});
    const caption=el("figcaption");
    const readout=el("p");
    const label=el("strong",plotText(model.title));
    figure.append(svg,caption);
    caption.append(label,readout);
    return {figure,svg,caption,label,readout};
  }
  // Keep small SVG grips reachable within 22 CSS pixels of the fingertip,
  // independent of the model's coordinate system or zoom.
  function nearestTouchGrip(svg,event,screen) {
    if (event.pointerType !== "touch") return null;
    let nearest = 22, result = null;
    for (const grip of svg.querySelectorAll("circle.atlas-drag-handle")) {
      const point = new DOMPoint(grip.cx.baseVal.value,grip.cy.baseVal.value).matrixTransform(screen);
      const distance = Math.hypot(point.x-event.clientX,point.y-event.clientY);
      if (distance <= nearest) { result=grip; nearest=distance; }
    }
    return result;
  }
  function fitFigure(svg,model,state) {
    const compact = model.compactFrame && state.viewport.every((v,i)=>v===originalView[i])
      && matchMedia("(max-width: 600px)").matches;
    const frame = compact ? model.compactFrame(state) : state.viewport;
    svg.setAttribute("viewBox",frame.join(" "));
  }
  function paint(picture,model,state,interactive=true) {
    const scene=document.createDocumentFragment();
    const feedback=model.draw(drawing(scene,interactive),state.n,state.choice,state.values);
    picture.readout.replaceChildren(feedbackText(plotText(feedback)));
    picture.svg.replaceChildren(scene);
    fitFigure(picture.svg,model,state);
  }
  function illustration(model,state=defaults(model)) {
    const picture=makeFigure(model);
    paint(picture,model,state,false);
    return picture.figure;
  }
  const button=(label,css)=>Object.assign(el("button",label,css),{type:"button"});
  function numericField(parameter,id,change) {
    const root=el("label",null,"graph-number");
    const label=el("span",plotText(parameter.label));
    label.id=id+"-label";
    const input=el(parameter.options?"select":"input");
    input.id=id;
    if(parameter.options) {
      for(const [value,text] of parameter.options)input.add(new Option(plotText(text),value));
      if(change)input.onchange=()=>change(Number(input.value));
    } else {
      const fineStep=fineStepOf(parameter);
      Object.assign(input,{type:"number",inputMode:isDiscrete(parameter)?"numeric":"decimal",
        min:parameter.min,max:parameter.unboundedAbove?"":parameter.max,step:fineStep});
      if(change) {
        input.onchange=()=>change(input.valueAsNumber);
        input.addEventListener("keydown",event=>{
          if(event.key==="Enter"){event.preventDefault();input.blur();}
        });
      }
    }
    root.append(label,input);
    return {root,label,input};
  }

  function explore(model,sliderId) {
    const range=primary(model), extra=model.parameters||[];
    const {min,max,step}=range;
    const fineStep=fineStepOf(range);
    const discrete=isDiscrete(range);
    let state=defaults(model), pinned=null, reference=null, timer=0;
    let gesture=null, lastGrip=null, spaceHeld=false;
    let frame=0, pending=null, editor=null, guideDismissed=false;
    const automatic=AtlasGraphInteraction.create(model,range,normalise,colors);
    const autoMarkers=new Map();
    const picture=makeFigure(model);
    const {figure,svg,label}=picture;
    figure.classList.add("interactive-figure");
    label.hidden=true;
    const layout=el("div",null,"graph-comparison-layout");
    const controls=el("div",null,"graph-controls");
    const parameters=new Map([range,...extra,...(model.editors||[])].map(parameter=>[parameter.key,parameter]));
    const guide=el("p",null,"graph-action-guide");
    const dismissGuide=()=>{
      if(guideDismissed)return;
      guideDismissed=true;
      guide.classList.add("is-dismissed");
    };
    const stage=el("div",null,"graph-stage");
    stage.append(svg,guide);
    figure.prepend(stage);

    const field=numericField(range,sliderId+"-value",n=>{dismissGuide();change({n});});
    const slider=Object.assign(el("input"),{type:"range",id:sliderId,min,max,step:fineStep});
    slider.setAttribute("aria-labelledby",field.label.id);
    slider.oninput=()=>{dismissGuide();change({n:slider.valueAsNumber});};

    const play=button("播放","graph-play");
    play.setAttribute("aria-pressed","false");
    const compare=button("对照","graph-util-btn graph-pin");
    compare.setAttribute("aria-pressed","false");
    compare.setAttribute("aria-label","固定当前图作对照");
    const swap=button("交换","graph-util-btn graph-swap");
    swap.hidden=true;
    const reset=button("复位","graph-util-btn graph-reset");
    reset.setAttribute("aria-label","复位参数");
    const undo=button("撤销","graph-util-btn");
    const redo=button("重做","graph-util-btn");
    const zoomOut=button("−","graph-util-btn");
    const zoomIn=button("+","graph-util-btn");
    const home=button("还原图窗","graph-util-btn");
    for(const [control,name,ratio] of [[zoomOut,"缩小",1.35],[zoomIn,"放大",1/1.35]]) {
      control.title=name;
      control.setAttribute("aria-label",name);
      control.onclick=()=>zoom(ratio);
    }
    home.onclick=()=>view(...originalView.slice(0,3));

    const primaryBar=el("div",null,"graph-bar-primary");
    const sliderGroup=el("div",null,"graph-slider-group");
    if(!model.primaryGroup) {
      sliderGroup.append(field.label,slider,field.input,play);
    } else {
      const sliderLabel=el("span",plotText(range.label),"graph-slider-label");
      sliderLabel.id=sliderId+"-slider-label";
      slider.setAttribute("aria-labelledby",sliderLabel.id);
      sliderGroup.append(sliderLabel,slider,play);
    }
    primaryBar.append(sliderGroup);

    const caseInputs=new Map();
    if(model.cases) {
      const choices=el("div",null,"graph-choices");
      choices.setAttribute("role","radiogroup");
      const options=el("div",null,"tex-options");
      const caseTitle=el("span",plotText(model.caseLabel),"graph-choices-label");
      caseTitle.id=sliderId+"-case-label";
      choices.setAttribute("aria-labelledby",caseTitle.id);
      choices.append(caseTitle,options);
      for(const option of model.cases) {
        const item=el("label");
        const radio=Object.assign(el("input"),{type:"radio",name:sliderId+"-case"});
        caseInputs.set(option.value,radio);
        radio.onchange=()=>change({choice:option.value});
        item.append(radio,el("span",plotText(option.label)));options.append(item);
      }
      primaryBar.append(choices);
    }

    const utilityActions=el("div",null,"graph-bar-utility");
    utilityActions.append(undo,redo,compare,swap,reset);
    if(model.viewBounds)utilityActions.prepend(zoomOut,zoomIn,home);
    primaryBar.append(utilityActions);
    controls.append(primaryBar);

    const extraFields=new Map(),objectGroups=new Map();
    if(extra.length) {
      const named=extra.some(parameter=>parameter.group);
      const extraWrap=el("div",null,named?"graph-object-groups":"graph-input-group");
      function group(name) {
        if(!objectGroups.has(name)) {
          const tuning=el("fieldset",null,"graph-tuning");
          const grid=el("div",null,"graph-number-grid");
          tuning.append(el("legend",plotText(name)),grid);
          extraWrap.append(tuning);
          objectGroups.set(name,grid);
        }
        return objectGroups.get(name);
      }
      for(const parameter of extra) {
        const item=numericField(parameter,sliderId+"-"+parameter.key,value=>change({[parameter.key]:value}));
        extraFields.set(parameter.key,item.input);
        group(parameter.group||"其他参数").append(item.root);
      }
      if(model.primaryGroup)group(model.primaryGroup).append(field.root);
      if(extra.length>4&&!named) {
        const details=el("details",null,"graph-more-params");
        details.append(el("summary","更多参数"),extraWrap);
        controls.append(details);
      } else {
        controls.append(extraWrap);
      }
    }

    figure.append(controls);
    layout.append(figure);

    function pause() {
      clearInterval(timer);timer=0;
      if(playStart) {
        const before=playStart;
        playStart=null;
        remember(before);
      }
      closeEditor();
      play.textContent="播放";
      play.setAttribute("aria-pressed","false");
    }
    function sameInputs(a,b) {
      return a.n===b.n&&a.choice===b.choice&&extra.every(p=>a.values[p.key]===b.values[p.key]);
    }
    // One edit per drag or playback, independent of the render frame rate.
    const past=[],future=[];
    let sliderStart=null,playStart=null;
    function syncTools() {
      undo.disabled=!past.length&&!playStart;
      redo.disabled=!future.length||Boolean(playStart);
      if(!model.viewBounds)return;
      zoomOut.disabled=state.viewport[2]>=viewBounds()[2]-.001;
      zoomIn.disabled=state.viewport[2]<=130;
      home.disabled=state.viewport.every((v,i)=>v===originalView[i]);
    }
    function remember(before) {
      if(!sameInputs(before,state)) {
        if(past.length>=40)past.shift();
        past.push(before);
        future.length=0;
      }
      syncTools();
    }
    function restore(from,to) {
      if(gesture)return;
      pause();
      if(!from.length)return;
      to.push(state);
      state=from.pop();
      update();
    }
    undo.onclick=()=>restore(past,future);
    redo.onclick=()=>restore(future,past);
    function closeEditor() {
      if(!editor)return;
      const form=editor;
      editor=null;
      form.remove();
    }
    function activateTarget(target) {
      const key=target.dataset.edit;
      if(key) {
        const parameter=parameters.get(key);
        if(!parameter)return;
        pause();
        const form=el("form",null,"graph-inline-editor");
        const limits=typeof parameter.max==="function"?{...parameter,max:parameter.max(state)}:parameter;
        const inlineField=numericField(limits,sliderId+"-inline");
        inlineField.input.required=true;
        inlineField.input.value=parameter.read?parameter.read(state):key==="n"?state.n:state.values[key];
        const submit=Object.assign(el("button","应用"),{type:"submit"});
        const cancel=button("取消");
        const buttons=el("div",null,"graph-inline-actions");
        buttons.append(cancel,submit);
        form.append(inlineField.root,buttons);
        figure.append(form);
        editor=form;
        const area=figure.getBoundingClientRect(),origin=target.getBoundingClientRect();
        const x=origin.left+origin.width/2-area.left-form.offsetWidth/2;
        form.style.left=clamp(x,4,Math.max(4,figure.clientWidth-form.offsetWidth-4))+"px";
        const svgArea=svg.getBoundingClientRect();
        const below=origin.bottom-area.top+4;
        const above=origin.top-area.top-form.offsetHeight-4;
        form.style.top=Math.max(4,below+form.offsetHeight<=svgArea.bottom-area.top?below:above)+"px";
        const index=[...svg.querySelectorAll("[data-edit]")].indexOf(target);
        const returnFocus=()=>svg.querySelectorAll("[data-edit]")[index]?.focus({preventScroll:true});
        cancel.onclick=()=>{closeEditor();returnFocus();};
        form.addEventListener("keydown",event=>{
          if(event.key==="Escape"){event.preventDefault();closeEditor();returnFocus();}
        });
        form.onsubmit=event=>{
          event.preventDefault();
          const value=parameter.options?Number(inlineField.input.value):inlineField.input.valueAsNumber;
          if(!Number.isFinite(value)){inlineField.input.focus();return;}
          change(parameter.patch?parameter.patch(value,state):{[key]:value});
          returnFocus();
        };
        inlineField.input.focus({preventScroll:true});
        if(!parameter.options)inlineField.input.select();
        return;
      }
      const name=target.dataset.handle,patch=model.pick?.(name,state);
      if(!patch)return;
      const restore=document.activeElement===target;
      change(patch);
      if(restore)[...svg.querySelectorAll(".atlas-choice-target")].find(node=>node.dataset.handle===name)?.focus({preventScroll:true});
    }
    function addObjectHandles() {
      const native=Boolean((model.drag||model.pick)&&svg.querySelector(".atlas-drag-handle"));
      const held=gesture?.mark;
      let markers=[];
      if(!native)markers=held?automatic.positions(state,gesture.markers):automatic.measure(state);
      autoMarkers.clear();
      const names=[colors.warn,colors.teal,colors.accent];
      markers.forEach((item,index)=>{
        const {here}=item,key="@"+index,stroke=names[index];
        svg.append(svgNode("circle",{cx:here.x,cy:here.y,r:6.5,fill:hex(paper),stroke,"stroke-width":2.4,
          class:"graph-control-ring"}));
        svg.append(svgNode("circle",{cx:here.x,cy:here.y,r:22,fill:"transparent",class:"atlas-drag-handle",
          "data-handle":key,"aria-hidden":"true"}));
        autoMarkers.set(key,item);
      });
      const nativeDragCircles=native&&model.drag?svg.querySelectorAll("circle.atlas-drag-handle").length:0;
      const hasDrag=(native&&model.drag)||markers.length>0;
      const hasDirectDrag=(!native&&markers.length===1)||(native&&Boolean(model.drag)&&nativeDragCircles===1);
      svg.classList.toggle("has-graph-handles",Boolean(hasDrag));
      svg.classList.toggle("has-direct-drag",Boolean(hasDirectDrag));
      svg.classList.toggle("has-graph-picks",Boolean(native&&model.pick));
      const edits=[...svg.querySelectorAll(".atlas-inline-target")].filter(node=>parameters.has(node.dataset.edit));
      const picks=model.pick?[...svg.querySelectorAll(".atlas-choice-target")]:[];
      const targets=[...edits,...picks];
      svg.setAttribute("role",targets.length?"group":"img");
      svg.classList.toggle("has-graph-edits",edits.length>0);
      for(const target of targets) {
        target.setAttribute("tabindex","0");
        target.setAttribute("role","button");
        if(!target.hasAttribute("aria-label"))target.setAttribute("aria-label","修改图中数值");
      }
      layout.dataset.manipulation=native||edits.length?"objects":markers.length?"tracked":"choices";
      const dragGuide=hasDirectDrag?"点击或拖动图上任意位置移动标记":hasDrag?"拖动图中的标记":"";
      const clickGuide=edits.length&&picks.length?"点击边框修改数值或切换对象":
        edits.length?"点选带边框的数值修改":model.pick?"点击图中标记切换对象":"";
      const action=typeof model.actionText==="function"?model.actionText(state.choice):model.actionText;
      const instruction=plotText(action)||(dragGuide&&clickGuide?dragGuide+" · "+clickGuide:dragGuide||clickGuide||"");
      guide.hidden=!instruction;
      if(guide.textContent!==instruction)guide.textContent=instruction;
    }
    function update() {
      paint(picture,model,state);
      addObjectHandles();
      slider.value=state.n;
      field.input.value=state.n;
      const fixed=model.fixedInputs?.(state)||{};
      field.input.disabled=slider.disabled="n" in fixed;
      play.disabled="n" in fixed;
      if(model.cases)layout.dataset.graphCase=state.choice;
      for(const [key,input] of extraFields) {
        input.value=state.values[key];
        input.disabled=key in fixed;
      }
      for(const [value,input] of caseInputs)input.checked=state.choice===value&&presetMatches(state);
      syncTools();
      layout.dispatchEvent(new CustomEvent("atlas-parameter",{detail:state}));
    }
    if (model.compactFrame) {
      matchMedia("(max-width: 600px)").addEventListener("change", () => fitFigure(svg,model,state));
    }
    function commit(patch) {
      const n=normalise(range,patch.n,state.n);
      const choice=caseInputs.has(patch.choice)?patch.choice:state.choice;
      const values={...state.values};
      for(const p of extra) {
        const resetForCase=choice!==state.choice&&typeof p.start==="function"&&
          (model.casePresets||initialValue(p,state.choice)!==initialValue(p,choice));
        values[p.key]=normalise(p,patch[p.key],resetForCase?initialValue(p,choice):values[p.key]);
      }
      const updated=constrain(model,{...state,n,values,choice});
      if(sameInputs(state,updated)) {
        field.input.value=state.n;
        for(const [key,input] of extraFields)input.value=state.values[key];
        for(const [value,input] of caseInputs)input.checked=state.choice===value&&presetMatches(state);
        return;
      }
      state=updated;
      update();
    }
    function change(patch) {
      pause();
      const before=state;
      commit(patch);
      if(!sliderStart)remember(before);
    }
    slider.addEventListener("pointerdown",()=>{pause();sliderStart=state;});
    const finishSlider=()=>{
      if(sliderStart)remember(sliderStart);
      sliderStart=null;
    };
    for(const event of ["change","lostpointercapture","blur","pointercancel"])slider.addEventListener(event,finishSlider);
    const shift=direction=>change({n:state.n+direction*step});
    play.onclick=()=>{
      if(timer){pause();return;}
      dismissGuide();
      playStart=state;
      const start=state.n>=max?min:state.n;
      commit({n:start});
      if(start>=max){pause();return;}
      play.textContent="暂停";play.setAttribute("aria-pressed","true");
      const jump=discrete?step:Math.max(fineStep,Number(((max-min)/110).toPrecision(2)));
      const intervalMs=discrete?420:40;
      timer=setInterval(()=>{
        const nextVal=state.n+jump;
        commit({n:Math.min(nextVal,max)});
        if(state.n>=max)pause();
      },intervalMs);
    };
    const viewBounds=()=>model.viewBounds?.(state)??originalView;
    function view(x,y,w) {
      closeEditor();
      const [left,top,worldWidth,worldHeight]=viewBounds();
      w=Math.min(w,worldWidth);
      const h=w*240/520;
      const viewport=[clamp(x,left,left+worldWidth-w),clamp(y,top,top+worldHeight-h),w,h];
      state={...state,viewport};
      fitFigure(svg,model,state);
      syncTools();
    }
    function zoom(multiplier,pivot) {
      const [x,y,width,height]=state.viewport;
      const w=clamp(width*multiplier,130,viewBounds()[2]);
      const h=w*240/520;
      const fx=pivot?clamp((pivot.x-x)/width,0,1):.5;
      const fy=pivot?clamp((pivot.y-y)/height,0,1):.5;
      view(x+(width-w)*fx,y+(height-h)*fy,w);
    }
    reset.onclick=()=>{
      pause();
      const before=state;
      state=defaults(model);
      remember(before);
      update();
    };

    function snapshot() {
      return illustration(model,state);
    }
    function presetMatches(variant) {
      return !model.casePresets||extra.every(p=>typeof p.start!=="function"||variant.values[p.key]===initialValue(p,variant.choice));
    }
    function showReference() {
      reference?.remove();
      if(pinned) {
        reference=illustration(model,pinned);
        reference.classList.add("graph-reference");
        const option=model.cases?.find(c=>c.value===pinned.choice);
        reference.querySelector("figcaption strong").textContent="对照图";
        const readings=[model.parameter+" "+tex(pinned.n)];
        if(option&&presetMatches(pinned))readings.push(option.label);
        for(const p of extra) {
          const value=pinned.values[p.key];
          readings.push(p.label+" "+(p.options?.find(option=>option[0]===value)?.[1]??tex(value)));
        }
        reference.querySelector("figcaption").append(el("p",plotText(readings.join("　")),"graph-reference-values"));
        layout.append(reference);
      }
      layout.classList.toggle("has-reference",Boolean(pinned));
      label.hidden=!pinned;
      label.textContent="当前图像";
      swap.hidden=!pinned;
      compare.setAttribute("aria-pressed",String(Boolean(pinned)));
      compare.textContent=pinned?"移除":"对照";
      compare.setAttribute("aria-label",pinned?"移除对照图":"固定当前图作对照");
    }
    compare.onclick=()=>{
      pause();
      pinned=pinned?null:state;
      showReference();
    };
    swap.onclick=()=>{
      if(!pinned)return;
      pause();
      [state,pinned]=[pinned,state];
      remember(pinned);
      update();showReference();
    };

    const at=(event,transform)=>new DOMPoint(event.clientX,event.clientY).matrixTransform(transform);
    svg.addEventListener("wheel",event=>{
      if(!event.ctrlKey&&!event.metaKey)return;
      event.preventDefault();
      const screen=svg.getScreenCTM();
      const pivot=screen?at(event,screen.inverse()):null;
      zoom(event.deltaY>0?1.15:1/1.15,pivot);
    },{passive:false});
    svg.addEventListener("dblclick",event=>{
      if(event.target.closest(".atlas-choice-target,.atlas-inline-target"))return;
      if(!state.viewport.every((v,i)=>v===originalView[i]))view(...originalView.slice(0,3));
    });
    const onKeyDown=event=>{if(event.code==="Space")spaceHeld=true;};
    const onKeyUp=event=>{if(event.code==="Space")spaceHeld=false;};
    window.addEventListener("keydown",onKeyDown);
    window.addEventListener("keyup",onKeyUp);

    svg.addEventListener("pointerdown",event=>{
      const panIntent=(event.button===1||(event.button===0&&spaceHeld))&&state.viewport[2]<viewBounds()[2]-0.5;
      if(!panIntent&&event.target.closest(".atlas-choice-target,.atlas-inline-target"))return;
      if(gesture||(!panIntent&&event.button!==0))return;
      closeEditor();
      const screen=svg.getScreenCTM();
      if(!screen)return;
      const inverse=screen.inverse(),start=at(event,inverse);
      let handle=panIntent?null:event.target.closest(".atlas-drag-handle");
      let direct=false;
      if (!panIntent && !handle && (model.drag || autoMarkers.size > 1)) {
        handle=nearestTouchGrip(svg,event,screen);
      }
      if(!panIntent&&!handle) {
        const nativeCircles=model.drag?[...svg.querySelectorAll("circle.atlas-drag-handle")]:[];
        if(!model.drag&&autoMarkers.size===1) {
          handle=svg.querySelector('circle.atlas-drag-handle[data-handle="@0"]');
          direct=Boolean(handle);
        } else if(model.drag&&nativeCircles.length===1) {
          handle=nativeCircles[0];
          direct=true;
        }
      }
      if(!panIntent&&!handle)return;
      if(!direct&&handle?.localName==="circle"&&(model.drag||autoMarkers.size)) {
        const distanceTo=grip=>Math.hypot(start.x-grip.cx.baseVal.value,start.y-grip.cy.baseVal.value);
        let nearest=distanceTo(handle);
        for(const grip of svg.querySelectorAll("circle.atlas-drag-handle")) {
          const distance=distanceTo(grip);
          const tied=Math.abs(distance-nearest)<1e-7;
          if((!tied&&distance<nearest) || (tied&&grip.dataset.handle===lastGrip)){nearest=distance;handle=grip;}
        }
      }
      const mark=handle&&autoMarkers.get(handle.dataset.handle);
      if(!panIntent&&!(mark||model.drag||model.pick))return;
      if(!panIntent&&model.pick&&!model.drag&&handle&&!mark) {
        event.preventDefault();
        const patch=model.pick(handle.dataset.handle,state);
        if(patch)change(patch);
        return;
      }
      event.preventDefault();pause();dismissGuide();
      const anchor=handle?.localName==="circle"?{x:handle.cx.baseVal.value,y:handle.cy.baseVal.value}:start;
      let bounds=null;
      if(handle&&!panIntent) {
        lastGrip=handle.dataset.handle;
        if(model.keepHandleInView) {
          const rect=svg.getBoundingClientRect();
          bounds={min:new DOMPoint(rect.left,rect.top).matrixTransform(inverse),
            max:new DOMPoint(rect.right,rect.bottom).matrixTransform(inverse)};
        }
      }
      const before=state;
      gesture={id:event.pointerId,name:handle?.dataset.handle,pan:panIntent,direct,viewport:state.viewport,
        inverse,start,last:start,anchor,bounds,mark,markers:[...autoMarkers.values()],before};
      svg.setPointerCapture(event.pointerId);
      svg.classList.add("dragging");
      if(direct) {
        let x=start.x,y=start.y;
        if(bounds){x=clamp(x,bounds.min.x,bounds.max.x);y=clamp(y,bounds.min.y,bounds.max.y);}
        const patch=mark?automatic.drag(mark,x,y,before):
          model.drag(x,y,anchor,{...state,name:gesture.name,initial:before});
        if(Number.isFinite(patch))commit({n:patch});
        else if(patch&&typeof patch==="object")commit(patch);
      }
    });
    const selectable=".atlas-choice-target[tabindex],.atlas-inline-target[tabindex]";
    svg.addEventListener("click",event=>{
      if(event.target.matches(selectable))activateTarget(event.target);
    });
    svg.addEventListener("keydown",event=>{
      if(!["Enter"," "].includes(event.key)||event.repeat||!event.target.matches(selectable))return;
      event.preventDefault();
      activateTarget(event.target);
    });
    figure.addEventListener("focusout",event=>{
      if(editor&&editor.contains(event.target)&&!editor.contains(event.relatedTarget))closeEditor();
    });
    function move(p) {
      if(!gesture||gesture.last.x===p.x&&gesture.last.y===p.y)return;
      gesture.last=p;
      if(gesture.pan) {
        const [x,y,w]=gesture.viewport;
        view(x+gesture.start.x-p.x,y+gesture.start.y-p.y,w);
      } else {
        const {mark,start,anchor,bounds,direct}=gesture;
        let x=direct?p.x:anchor.x+p.x-start.x, y=direct?p.y:anchor.y+p.y-start.y;
        if(bounds){x=clamp(x,bounds.min.x,bounds.max.x);y=clamp(y,bounds.min.y,bounds.max.y);}
        const patch=mark
          ? automatic.drag(mark,direct?p.x:mark.here.x+p.x-start.x,direct?p.y:mark.here.y+p.y-start.y,gesture.before)
          : model.drag(x,y,anchor,{...state,name:gesture.name,initial:gesture.before});
        if(Number.isFinite(patch))commit({n:patch});
        else if(patch&&typeof patch==="object")commit(patch);
      }
    }
    svg.addEventListener("pointermove",event=>{
      if(gesture?.id!==event.pointerId)return;
      pending=at(event,gesture.inverse);
      if(!frame)frame=requestAnimationFrame(()=>{
        frame=0;
        if(pending)move(pending);
        pending=null;
      });
    });
    const release=event=>{
      if(!gesture||event.pointerId!==gesture.id)return;
      if(frame)cancelAnimationFrame(frame);
      if(event.type==="pointerup")move(at(event,gesture.inverse));
      frame=0;pending=null;
      const {before,mark}=gesture;
      gesture=null;
      svg.classList.remove("dragging");
      remember(before);
      if(!sameInputs(before,state)&&mark)update();
    };
    for(const event of ["pointerup","pointercancel","lostpointercapture"])svg.addEventListener(event,release);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)pause();});
    window.addEventListener("pagehide",pause);
    const panel=document.getElementById("experiment");
    if(panel)new MutationObserver(()=>{if(panel.hidden)pause();})
      .observe(panel,{attributes:true,attributeFilter:["hidden"]});
    update();
    return {layout,snapshot,pause,shift,change,state:()=>state,range};
  }
  const silent={colors};
  for (const key of ["line","arrow","dot","handle","hotspot","editor","path","rect","text"]) silent[key]=()=>{};
  function read(model,n,choice=model.defaultCase??model.cases?.[0]?.value,values=defaults(model,choice).values) {
    return plotText(model.draw(silent,n,choice,values));
  }
  window.AtlasModels={byBook:{},illustration,explore,read,feedbackText,drawing,svgNode,nearestTouchGrip};
})();

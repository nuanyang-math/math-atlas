(() => {
  "use strict";

  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
  const isDiscrete=parameter=>Boolean(parameter.options)||(Number.isInteger(parameter.min)&&Number.isInteger(parameter.step)&&parameter.step>=1);

  // Draw into a lightweight reader so older diagrams can expose the actual
  // points they render. Text and invisible or clipped coordinates aren't targets.
  function scenePoints(model,state,colors) {
    const result=new Map(),counts=new Map(),last=new Map();
    function anchor(type,tone,x,y,weight) {
      const channel=type+":"+tone,index=counts.get(channel)||0;
      counts.set(channel,index+1);
      if(!Number.isFinite(x)||!Number.isFinite(y)||x<16||x>504||y<16||y>224)return;
      const point={x,y,weight:weight+(tone===colors.warn?25:tone===colors.teal?10:tone===colors.accent?8:0)};
      result.set(channel+":"+index,point);
      if(type==="dot"||type==="tip")last.set(channel+":last",point);
    }
    const capture={
      colors,
      dot(x,y,tone=colors.accent){anchor("dot",tone,x,y,25);},
      handle(x,y,tone=colors.warn){anchor("dot",tone,x,y,35);},
      hotspot(){},editor(){},
      arrow(from,to,tone=colors.accent){anchor("tip",tone,...to,23);},
      line(x,y,u,v,tone=colors.muted){
        anchor("end",tone,u,v,7);
        anchor("start",tone,x,y,6);
        anchor("middle",tone,(x+u)/2,(y+v)/2,4);
      },
      path(points,tone=colors.accent,width,closed){
        if(!points.length)return;
        for(const [i,fraction] of (closed?[0,.25,.5,.75]:[0,.25,.5,.75,1]).entries()) {
          const point=points[Math.round(fraction*(points.length-1))];
          if(point)anchor("path"+i,tone,...point,closed?12:9);
        }
      },
      rect(x,y,w,h,tone=colors.pale){
        anchor("top",tone,x+w/2,y,14);
        anchor("corner",tone,x+w,y,13);
        anchor("side",tone,x+w,y+h/2,10);
      },
      text(){}
    };
    model.draw(capture,state.n,state.choice,state.values);
    for(const [key,point] of last)result.set(key,{...point,weight:point.weight+2});
    return result;
  }

  function samples(parameter,current,normalise,maxSamples=33) {
    const discrete=isDiscrete(parameter);
    const count=discrete
      ? Math.min(Math.round((parameter.max-parameter.min)/parameter.step),maxSamples-1)
      : Math.max(1,maxSamples-1);
    if(count<=0)return [current];
    return [...new Set([
      current,
      ...Array.from({length:count+1},(_,i)=>normalise(parameter,parameter.min+(parameter.max-parameter.min)*i/count,current))
    ])].sort((a,b)=>a-b);
  }

  function traceFor(key,frames) {
    return frames.map(({value,points})=>{
      const spot=points.get(key);
      return spot?{value,x:spot.x,y:spot.y}:null;
    });
  }
  function boundsOf(trace) {
    const points=trace.filter(Boolean);
    if(points.length<2)return 0;
    return Math.hypot(
      Math.max(...points.map(p=>p.x))-Math.min(...points.map(p=>p.x)),
      Math.max(...points.map(p=>p.y))-Math.min(...points.map(p=>p.y))
    );
  }

  function seek(mark,point,current) {
    const {trace,parameter}=mark;
    const discrete=isDiscrete(parameter);
    let best=Infinity,result=current;
    function check(x,y,value) {
      const bias=Math.abs(value-current)/Math.max(parameter.step,parameter.max-parameter.min);
      const score=(point.x-x)**2+(point.y-y)**2+2*bias;
      if(score<best) {best=score;result=value;}
    }
    for(let i=0;i<trace.length;i++) {
      const a=trace[i];
      if(!a)continue;
      check(a.x,a.y,a.value);
      const b=trace[i+1];
      if(!b||(discrete&&Math.abs(b.value-a.value)<=parameter.step*1.00001))continue;
      const dx=b.x-a.x,dy=b.y-a.y,length=dx*dx+dy*dy;
      if(length<.01)continue;
      const t=clamp(((point.x-a.x)*dx+(point.y-a.y)*dy)/length,0,1);
      check(a.x+t*dx,a.y+t*dy,a.value+t*(b.value-a.value));
    }
    return result;
  }

  function valueOf(state,key) {
    return key==="n"?state.n:state.values[key];
  }
  function setValue(state,key,value) {
    return key==="n"?{...state,n:value}:{...state,values:{...state.values,[key]:value}};
  }

  function create(model,range,normalise,colors) {
    const parameters=[range,...(model.parameters||[])].filter(p=>!p.options&&p.min<p.max&&p.key!=="seed");
    // One cached set of sampled positions per input, invalidated by changes
    // to the other inputs. The drag itself can use the same trace throughout.
    const cache=new Map();
    function framesFor(parameter,state,live) {
      const current=valueOf(state,parameter.key);
      const signature=JSON.stringify([
        state.choice,parameter.key==="n"?null:state.n,
        ...Object.entries(state.values).filter(([key])=>key!==parameter.key)
      ]);
      const previous=cache.get(parameter.key);
      if(previous?.signature===signature) {
        if(previous.frames.some(frame=>frame.value===current))return previous.frames;
        return [...previous.frames,{value:current,points:live}].sort((a,b)=>a.value-b.value);
      }
      const frames=samples(parameter,current,normalise,parameters.length>4?17:33).map(value=>({
        value,points:value===current?live:scenePoints(model,setValue(state,parameter.key,value),colors)
      }));
      cache.set(parameter.key,{signature,frames});
      return frames;
    }
    function measure(state) {
      const live=scenePoints(model,state,colors),ranked=[];
      for(const parameter of parameters.slice(0,7)) {
        const frames=framesFor(parameter,state,live);
        for(const [key,here] of live) {
          const trace=traceFor(key,frames),coverage=trace.filter(Boolean).length/trace.length,span=boundsOf(trace);
          if(coverage<.65||span<13)continue;
          const regular=Boolean(trace.find((p,i)=>p&&trace[i+1]&&distance(p,trace[i+1])>1));
          if(!regular)continue;
          const score=here.weight+Math.min(span,110)*.28+coverage*14+(parameter.key==="n"?4:0);
          ranked.push({key,parameter,here,trace,score});
        }
      }
      ranked.sort((a,b)=>b.score-a.score);
      const markers=[];
      for(const item of ranked) {
        if(markers.some(used=>item.parameter.key===used.parameter.key||distance(used.here,item.here)<25))continue;
        markers.push(item);
        if(markers.length>=3)break;
      }
      return markers;
    }
    return {
      measure,
      positions:(state,markers)=>{
        const current=scenePoints(model,state,colors);
        return markers.map(marker=>({...marker,here:current.get(marker.key)})).filter(marker=>marker.here);
      },
      drag(mark,x,y,state){
        return {[mark.parameter.key]:seek(mark,{x,y},valueOf(state,mark.parameter.key))};
      }
    };
  }

  window.AtlasGraphInteraction={create,scenePoints,seek,samples,isDiscrete};
})();

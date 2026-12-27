(() => {
  "use strict";
  const ns="http://www.w3.org/2000/svg",turn=Math.PI*2;
  const {edgeRoutes,hash,unit,overviewBounds}=AtlasUniverseLayout;
  const {view,project,inTargetPlane,initialAngles,depthOpacity,pan,orbit,zoomAt,fitPoints,shortestAngle,aimAngles}=AtlasUniverseCamera;
  const svg=(tag,attrs={})=>{
    const element=document.createElementNS(ns,tag);
    for(const [key,value] of Object.entries(attrs))element.setAttribute(key,value);
    return element;
  };
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const overviewFade=zoom=>clamp((1.65-zoom)/.52,0,1);
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const plain=text=>String(text||"").replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g,"公式");
  const macro=node=>node.nodeType==="domain"||node.nodeType==="universe";
  const branch=node=>["subdomain","chapter","research_field","stage"].includes(node.nodeType)||node.crossTheme;

  const PALETTES = {
    dark: {
      isDark: true,
      paper: "#0E2356",
      bgInner: "#1A429A",
      bgOuter: "#09173B",
      ink: "#E8F0FC",
      accent: "#F6C324",
      prereq: "#38D9A9",
      future: "#F6C324",
      semester: "#F6C324",
      stage: {
        primary: "#7DD3FC",
        junior: "#54A0FF",
        senior: "#9BB8FF",
        university: "#E2ECFA",
        graduate_research: "#E8D58E"
      },
      domainGlow: {
        algebra: "rgba(125,211,252,0.11)",
        analysis: "rgba(246,195,36,0.10)",
        geometry: "rgba(96,165,250,0.12)",
        stochastic: "rgba(147,197,253,0.10)",
        discrete: "rgba(56,217,169,0.09)",
        logic: "rgba(196,181,253,0.10)",
        applied: "rgba(251,191,36,0.09)",
        computing: "rgba(56,189,248,0.10)",
        physics: "rgba(165,180,252,0.10)",
        interdisciplinary: "rgba(253,224,71,0.09)"
      },
      edgeDefault: "#8FB2EA",
      edgeTaxonomy: "#6E95D6",
      edgeResearch: "#E5C158",
      labelHalo: "#0C1F4E"
    },
    light: {
      isDark: false,
      paper: "#F1F7F0",
      bgInner: "#F5FAF4",
      bgOuter: "#E7F0E6",
      ink: "#1A429A",
      accent: "#F6C324",
      prereq: "#148066",
      future: "#C99200",
      semester: "#D99B00",
      stage: {
        primary: "#4B86DB",
        junior: "#2D62C4",
        senior: "#1A429A",
        university: "#0E2966",
        graduate_research: "#55688F"
      },
      domainGlow: {
        algebra: "rgba(26,66,154,0.06)",
        analysis: "rgba(246,195,36,0.09)",
        geometry: "rgba(45,98,196,0.065)",
        stochastic: "rgba(75,134,219,0.06)",
        discrete: "rgba(20,128,102,0.06)",
        logic: "rgba(26,66,154,0.055)",
        applied: "rgba(201,146,0,0.07)",
        computing: "rgba(45,98,196,0.06)",
        physics: "rgba(14,41,102,0.055)",
        interdisciplinary: "rgba(246,195,36,0.08)"
      },
      edgeDefault: "#2B56B3",
      edgeTaxonomy: "#4E73BD",
      edgeResearch: "#C99200",
      labelHalo: "#F1F7F0"
    }
  };

  function readTheme() {
    return document.body.dataset.theme === "light" ? PALETTES.light : PALETTES.dark;
  }

  function nodeShape(node, r) {
    if (!node.particle || node.educationStage === "graduate_research" || node.nodeType === "research_field" || node.nodeType === "research_topic" || node.nodeType === "interdisciplinary_topic") {
      return r > 1.3 ? 3 : 0;
    }
    if (["theorem", "property", "idea"].includes(node.nodeType)) return r > 1.45 ? 1 : 0;
    if (["method", "model", "application", "formula"].includes(node.nodeType)) return r > 1.55 ? 2 : 0;
    return 0;
  }

  function bubble(ctx,x,y,r) {ctx.beginPath();ctx.arc(x,y,r,0,turn);}

  function mount(canvas,mini,scaleOut,callbacks) {
    const glSurface=document.getElementById("universe-webgl");
    const labels=document.getElementById("universe-stars");
    const tooltip=document.getElementById("universe-tooltip");
    const context=canvas.getContext("2d");
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const animated=new Map(),labelNodes=new Map(),edgesFor=new Map(),incidentLines=new Map();
    const childrenOf=new Map(),parentsOf=new Map();
    const touches=new Map(),activeGroup=new Set();
    let lite=false,active="math",hovered="",scene=null,positions=new Map(),screen=[],neighbors=new Set(),direction=new Map(),subjectNodes=new Set();
    let W=1,H=1,dpr=1,camera={x:0,y:0,z:0,zoom:1,...initialAngles},miniFrame,frame=0,dragStart=null,panAnimation=null;
    let cameraView,panMode=false,dragButton=0,gl=null,lines=null,edgeState="",routes=new Map();
    let lastRatio=0,lastPointer=null,skipClick=false,pickGrid=new Map();
    let theme=readTheme();
    const CELL=34;
    const getView=()=>view(camera,W,H,scene?.bounds||overviewBounds);

    function useWebGL() {
      gl?.dispose?.();
      try {
        gl=AtlasUniverseWebGL.create(glSurface,{
          onLost(){
            glSurface.hidden=true;
            canvas.dataset.renderer="canvas2d-perspective";
            window.AtlasSite?.toast?.("三维画布已自动切换至兼容模式，可继续流畅浏览","info");
            schedule();
          },
          onRestored(){
            glSurface.hidden=false;
            canvas.dataset.renderer="webgl2";
            lines=null;
            schedule();
          }
        });
      }
      catch(error){console.warn("数学星图改用透视兼容模式。",error);gl=null;}
      const ready=Boolean(gl&&!gl.isLost?.());
      glSurface.hidden=!ready;
      canvas.dataset.renderer=ready?"webgl2":"canvas2d-perspective";
      lines=null;schedule();
    }
    function relative(clientX,clientY) {
      const rect=canvas.getBoundingClientRect();
      return {x:clientX-rect.left,y:clientY-rect.top};
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
    function updateTheme() {
      theme=readTheme();
      lines=null;
      if(scene)miniMap();
      schedule();
    }
    function setCamera(next,smooth=false,duration=600) {
      const target={...camera,...next};
      if(smooth&&!motion.matches&&!lite)panAnimation={from:{...camera},next:target,since:performance.now(),duration};
      else {panAnimation=null;camera=target;}
      hideTooltip();schedule();
    }
    function fit() {
      if(!scene)return;
      const b=scene.bounds||overviewBounds;
      setCamera({x:b.x+b.w/2,y:b.y+b.h/2,z:0,zoom:1,...initialAngles},true,650);
    }
    function center(id=active) {
      const point=positions.get(id);
      if(point)setCamera({x:point.x,y:point.y,z:point.z,...aimAngles(point,camera)},true,560);
    }
    function glance(id) {
      const point=positions.get(id);
      if(!point)return;
      const fraction=.24;
      setCamera({x:camera.x+(point.x-camera.x)*fraction,y:camera.y+(point.y-camera.y)*fraction,
        z:camera.z+(point.z-camera.z)*fraction},true,460);
    }
    function locate(id,minRatio) {
      const point=positions.get(id);if(!point)return;
      const ratio=minRatio??(macro(point.node)?1.85:branch(point.node)?2.45:3.45);
      const angles=aimAngles(point,camera);
      setCamera({x:point.x,y:point.y,z:point.z,zoom:ratio,...angles},true,640);
    }
    function fitNodes(ids) {
      const points=ids.map(id=>positions.get(id)).filter(Boolean);
      if(points.length)setCamera(fitPoints(camera,points,W,H,scene.bounds,true),true,680);
    }
    function zoom(multiplier,pointer=null) {
      panAnimation=null;
      zoomAt(camera,getView(),multiplier,pointer);
      hideTooltip();schedule();
    }
    function resize() {
      const rect=canvas.getBoundingClientRect();
      W=Math.max(1,rect.width);H=Math.max(1,rect.height);
      dpr=Math.min(window.devicePixelRatio||1,lite?1.25:2);
      for(const surface of [canvas,glSurface]) {
        surface.width=Math.ceil(W*dpr);surface.height=Math.ceil(H*dpr);
      }
      context.setTransform(dpr,0,0,dpr,0,0);
      cameraView=getView();schedule();
    }

    function drawPositions(now) {
      const projected=new Map(),visible=[];
      pickGrid=new Map();
      const ratio=camera.zoom;
      const multiplier=clamp(Math.pow(ratio,.28),.65,2.25);
      const fade=overviewFade(ratio);
      const roleMap=scene.roleMap;
      const hasRoles=Boolean(roleMap&&roleMap.size);
      const evolutionSet=scene.evolutionSet;
      for(const point of positions.values()) {
        let opacity=1;
        const effect=animated.get(point.id);
        if(effect) {
          const time=clamp((now-effect.since)/460,0,1),ease=1-(1-time)**3;
          opacity=.15+.85*ease;
          if(time===1)animated.delete(point.id);
        }
        const world=[point.x,point.y,point.z];
        const screenPoint=project(cameraView,...world);
        const [x,y,depth]=screenPoint||[NaN,NaN,Infinity];
        const node=point.node;
        const isEvo=Boolean(evolutionSet?.has(point.id));
        const role=roleMap?.get(point.id)||"";
        const chosen=(point.id===active&&active!=="math")||point.id===hovered;
        const near=neighbors.has(point.id),special=macro(node),big=branch(node),onSubject=subjectNodes.has(point.id);
        const partOfDirection=direction.has(point.id);
        const depthScale=clamp(cameraView.distance/depth,.49,2.3);
        const baseSize=node.nodeType==="domain"?4.8+unit(point.id,"size")*1.4:
          big?1.9+unit(point.id,"size")*1.35:.85+unit(point.id,"size")**1.8*1.35;
        const roleBoost=isEvo?2.5:role==="semester"?2.1:role==="prereq"||role==="future"?1.45:0;
        const r=point.shown?(baseSize*multiplier+(point.explicit&&!special?1.65:0)+(chosen?1.9:0)+roleBoost)*depthScale:0;

        let quiet=false;
        if(hasRoles) {
          quiet=!role&&!isEvo&&!chosen&&!special;
        } else {
          quiet=active!=="math"&&!chosen&&!near&&!onSubject&&!partOfDirection&&!activeGroup.has(point.id);
        }
        const attention=isEvo||chosen||role==="semester"?1:
          role==="prereq"||role==="future"?.95:
          quiet?(special?.45:hasRoles?.18:point.explicit?.48:.26):
          point.explicit||special||onSubject?.98:big?.88:.82;
        const fine=ratio<1.35&&!big&&!special&&!point.explicit&&!chosen&&!role&&!isEvo ? .72+.28*unit(point.id,"intensity") : 1;
        const shade=chosen||special||point.explicit||role||isEvo?0:fade*.56;
        const face=1-shade*(1-depthOpacity(dot(cameraView.toward,world)));
        const alpha=clamp(opacity*attention*fine*clamp(depthScale,.55,1)*face,0,1);
        const shape=nodeShape(node,r);
        const ring=chosen?1.0:isEvo?.92:role==="semester"?.65:role==="prereq"||role==="future"?.48:special?.46:near&&point.explicit?.34:0;

        let sphereColor=theme.stage[node.educationStage]||theme.ink;
        if(special) sphereColor=theme.isDark?"#F1F7F0":"#1A429A";
        if(role==="semester") sphereColor=theme.semester;
        if(role==="prereq") sphereColor=theme.prereq;
        if(role==="future") sphereColor=theme.future;
        if(isEvo||chosen) sphereColor=theme.accent;

        const mark={...point,x,y,world,depth,r,chosen,near,special,big,onSubject,isEvo,role,opacity,alpha,shape,ring,sphereColor,quiet,
          inside:x>=-40&&x<=W+40&&y>=-40&&y<=H+40};
        projected.set(point.id,mark);
        if(mark.inside) {
          visible.push(mark);
          if(mark.shown) {
            const cx=Math.floor(x/CELL),cy=Math.floor(y/CELL);
            const k=cx+","+cy;
            let bucket=pickGrid.get(k);
            if(!bucket){bucket=[];pickGrid.set(k,bucket);}
            bucket.push(mark);
          }
        }
      }
      return {projected,visible};
    }

    function buildEdges(projected,pano) {
      const background=[],grouped=[],highlighted=[],mainline=[],optional=[];
      const linked=new Set();
      incidentLines.clear();
      const focused=active!=="math",followingPath=scene.pathAnchor===active;
      const roleMap=scene.roleMap,hasRoles=Boolean(roleMap&&roleMap.size);
      const evoSet=scene.evolutionSet;
      for(const edge of scene.edges) {
        const source=projected.get(edge.source),target=projected.get(edge.target);
        if(!source||!target)continue;
        const incident=focused&&(edge.target===active||edge.source===active);
        const isEvoEdge=Boolean(edge.evolution||(evoSet&&evoSet.has(edge.source)&&evoSet.has(edge.target)&&edge.detail));
        const hot=isEvoEdge||edge.mainline||incident||(followingPath&&edge.detail);
        const inGroup=focused&&activeGroup.has(edge.source)&&activeGroup.has(edge.target);
        const sRole=roleMap?.get(edge.source),tRole=roleMap?.get(edge.target);
        const inSemester=hasRoles&&(sRole==="semester"||tRole==="semester")&&(sRole||tRole);
        const semantic=edge.family!=="taxonomy";
        const reference=edge.family==="citation",shared=edge.relationType==="co_cited_with";
        const omit=lite&&!hot&&!inGroup&&!inSemester&&!edge.detail&&shared&&hash(edge.id)%2!==0;
        const curves=routes.get(edge.id);
        const crowded=focused&&incident&&neighbors.size>14;
        let alpha=isEvoEdge?.98:edge.mainline?.94:hot?(semantic?(crowded?.82:.95):.68):
          inSemester?.78:edge.detail?.76:
          edge.backbone?.42:!semantic?.18:reference?shared?.12:.22:edge.family==="support"?.42:.50;
        const fade=!hot&&!edge.detail&&!inSemester;
        if(pano&&fade&&!inGroup) {
          const [x,y,z]=source.world,[u,v,w]=target.world;
          const chord=Math.hypot(x-u,y-v,z-w);
          alpha*=1-.46*clamp((chord-180)/620,0,1);
        }
        if((focused||hasRoles)&&!hot&&!inGroup&&!inSemester)alpha*=hasRoles?.09:.13;
        alpha*=Math.min(source.opacity,target.opacity);

        let stroke=theme.edgeDefault;
        if(!semantic) stroke=theme.edgeTaxonomy;
        if(edge.family==="research") stroke=theme.edgeResearch;
        if(inSemester) {
          stroke=(sRole==="prereq"||tRole==="prereq")?theme.prereq:(sRole==="future"||tRole==="future")?theme.future:theme.accent;
        }
        if(hot&&(isEvoEdge||edge.mainline||followingPath)) stroke=theme.accent;

        const width=isEvoEdge?3.4:edge.mainline?2.85:hot?(semantic?(crowded?2.0:2.55):1.55):
          inSemester?2.05:edge.detail||edge.backbone?1.75:!semantic?.82:reference?shared?.72:1.0:1.3;
        const pulse=Boolean(isEvoEdge||(followingPath&&edge.detail)||(edge.mainline&&focused));
        const item={edge,curves,hot,semantic,stroke,alpha,width,fade:fade&&!inGroup&&!inSemester,pulse};
        for(const end of [edge.source,edge.target]) {
          let list=incidentLines.get(end);
          if(!list){list=[];incidentLines.set(end,list);}
          if(list.length<18)list.push(item);
        }
        (omit?optional:isEvoEdge||edge.mainline?mainline:hot||inSemester?highlighted:inGroup?grouped:background).push(item);
        if(!omit){linked.add(edge.source);linked.add(edge.target);}
      }
      for(const line of optional) {
        const {source,target}=line.edge;
        if(linked.has(source)&&linked.has(target))continue;
        background.push(line);linked.add(source);linked.add(target);
      }
      return background.concat(grouped,highlighted,mainline);
    }

    function projectCurve(line,t) {
      const scaled=t*line.curves.length,index=Math.min(Math.floor(scaled),line.curves.length-1);
      const u=scaled-index,s=1-u,weights=[s**3,3*s*s*u,3*s*u*u,u**3];
      const point=[0,1,2].map(axis=>line.curves[index].reduce((sum,end,i)=>sum+end[axis]*weights[i],0));
      return project(cameraView,...point);
    }
    function paintEdge(line,centerDepth,fade,overrideStroke=null,overrideWidth=null,overrideAlpha=null) {
      const steps=lite?4:7,segments=steps*line.curves.length;
      const middle=fade&&line.fade?projectCurve(line,.5):null;
      const face=middle?1-fade*(1-depthOpacity(centerDepth-middle[2])):1;
      context.globalAlpha=overrideAlpha??(line.alpha*face);
      context.strokeStyle=overrideStroke||line.stroke;
      context.lineWidth=overrideWidth||line.width;
      context.lineCap="round";
      context.beginPath();
      let drawing=false;
      for(let i=0;i<=segments;i++) {
        const point=projectCurve(line,i/segments);
        if(!point){drawing=false;continue;}
        if(drawing)context.lineTo(point[0],point[1]);
        else context.moveTo(point[0],point[1]);
        drawing=true;
      }
      context.stroke();
    }

    function drawDomainNebulae(projected,ratio) {
      if(lite||ratio>2.8)return;
      const strength=clamp((2.8-ratio)/1.6,0,1);
      context.save();
      for(const point of projected.values()) {
        if(point.node.nodeType!=="domain"||!point.inside)continue;
        const glow=theme.domainGlow[point.domain];
        if(!glow)continue;
        const rad=clamp(88*Math.pow(ratio,.38),64,155);
        const grad=context.createRadialGradient(point.x,point.y,4,point.x,point.y,rad);
        grad.addColorStop(0,glow);
        grad.addColorStop(1,"rgba(0,0,0,0)");
        context.globalAlpha=strength;
        context.fillStyle=grad;
        context.beginPath();
        context.arc(point.x,point.y,rad,0,turn);
        context.fill();
      }
      context.restore();
    }

    function drawHoverOverlay(projected) {
      if(!hovered||hovered===active)return;
      const hPoint=projected.get(hovered);
      if(!hPoint||!hPoint.inside)return;
      const list=incidentLines.get(hovered)||[];
      context.save();
      for(const line of list) {
        paintEdge(line,0,0,theme.accent,Math.max(1.8,line.width+0.6),0.78);
      }
      context.globalAlpha=0.95;
      context.strokeStyle=theme.accent;
      context.lineWidth=1.8;
      bubble(context,hPoint.x,hPoint.y,hPoint.r+4.5);
      context.stroke();
      context.restore();
    }

    function drawEdges(projected,ratio,paint) {
      if(paint) {
        const centerDepth=cameraView.distance+dot(cameraView.toward,cameraView.target);
        const fade=overviewFade(ratio);
        for(const line of lines) {
          const source=projected.get(line.edge.source),target=projected.get(line.edge.target);
          if(source?.inside||target?.inside)paintEdge(line,centerDepth,fade);
        }
      }
      const labelsOn=[];
      for(const line of lines) {
        const {edge,hot,semantic,stroke,alpha}=line;
        const source=projected.get(edge.source),target=projected.get(edge.target);
        if(semantic&&(hot&&ratio>=1.85||edge.detail&&ratio>=2.2||edge.evolution)) {
          const before=target?.inside&&edge.direction!=="none"&&projectCurve(line,.92);
          const after=source?.inside&&edge.direction==="both"&&projectCurve(line,.08);
          if(before)drawArrow(before[0],before[1],target,stroke,Math.max(alpha,0.85));
          if(after)drawArrow(after[0],after[1],source,stroke,Math.max(alpha,0.85));
          if((edge.evolution||(hot&&(!subjectNodes.size||edge.mainline)))&&labelsOn.length<10) {
            const point=projectCurve(line,.5);
            if(point)labelsOn.push({x:point[0],y:point[1],label:edge.label});
          }
        }
      }
      if(labelsOn.length) {
        context.font="600 11px sans-serif";context.textAlign="center";context.lineJoin="round";
        context.strokeStyle=theme.labelHalo;context.fillStyle=theme.accent;context.lineWidth=3.5;context.globalAlpha=0.96;
        for(const edge of labelsOn) {
          context.strokeText(edge.label,edge.x,edge.y-7);context.fillText(edge.label,edge.x,edge.y-7);
        }
      }
    }
    function drawArrow(x,y,target,shade,opacity) {
      const angle=Math.atan2(target.y-y,target.x-x),head=6,tx=target.x-Math.cos(angle)*(target.r+4.5),ty=target.y-Math.sin(angle)*(target.r+4.5);
      context.beginPath();context.moveTo(tx-Math.cos(angle-.5)*head,ty-Math.sin(angle-.5)*head);
      context.lineTo(tx,ty);context.lineTo(tx-Math.cos(angle+.5)*head,ty-Math.sin(angle+.5)*head);
      context.strokeStyle=shade;context.globalAlpha=opacity;context.lineWidth=1.4;context.stroke();
    }
    function star(p) {
      const {x,y,r,chosen,special,alpha,shape}=p;
      context.globalAlpha=alpha;
      context.fillStyle=p.sphereColor;
      context.strokeStyle=p.sphereColor;
      context.lineWidth=special?1.2:Math.max(.9,r*.33);
      if(shape===1) {
        context.beginPath();context.moveTo(x,y-r);context.lineTo(x+r*.85,y);
        context.lineTo(x,y+r);context.lineTo(x-r*.85,y);context.closePath();context.fill();
      }else if(shape===2) {
        context.fillRect(x-r*.68,y-r*.68,r*1.36,r*1.36);
      }else {
        bubble(context,x,y,r);
        if(shape===3) context.stroke();
        else context.fill();
      }
      if(p.ring>0) {
        context.globalAlpha=alpha*p.ring;context.lineWidth=chosen?1.5:1.0;
        context.strokeStyle=theme.isDark?theme.accent:theme.ink;
        bubble(context,x,y,r+2.8);context.stroke();
      }
    }
    function makeLabel(item) {
      const element=document.createElement("button");
      element.type="button";element.className="universe-node";
      element.dataset.id=item.id;element.dataset.type=item.node.nodeType;
      const copy=document.createElement("span");copy.className="universe-star-name";element.append(copy);
      element.addEventListener("click",event=>{if(!event.detail)callbacks.select(item.id);});
      labels.append(element);
      const entry={element,copy,caption:null};labelNodes.set(item.id,entry);return entry;
    }
    function syncLabels(visible,ratio) {
      const threshold=ratio<1.35?0:ratio<2.2?1:ratio<3.2?2:3;
      const hasRoles=Boolean(scene.roleMap&&scene.roleMap.size);
      const priority=item=>
        item.chosen?(item.id===active?135:128):
        item.isEvo?122:
        item.role==="semester"?112:
        item.onSubject?108:
        item.node.nodeType==="domain"?98:
        item.role==="prereq"||item.role==="future"?94:
        item.explicit?(item.big?88:78):
        item.near?60:item.big?38:10;
      const focused=active!=="math"&&threshold>=1;
      const focusedBranch=scene.branchRoot===active;
      const candidates=visible.filter(item=>item.shown&&(!focused||!item.quiet||item.isEvo||item.role)&&item.x>=-2&&item.x<=W+2&&item.y>=-2&&item.y<=H+2&&
        (item.chosen||item.isEvo||item.role||item.onSubject||item.explicit||item.node.nodeType==="domain"||
          (focusedBranch&&item.near)||
          (threshold>=1&&item.big&&(item.node.researchLevel===1||item.node.nodeType==="subdomain"||item.node.nodeType==="chapter"))||
          (threshold>=2&&(item.big||item.near))||(threshold>=3&&item.r>1.65)));
      candidates.sort((a,b)=>priority(b)-priority(a)||b.r-a.r||hash(a.id)-hash(b.id));
      const boxes=[],show=new Set();
      // In a compact viewport prioritize selection over colliding labels.
      const compact=W<540||H<380;
      const max=hasRoles||scene.evolutionSet?.size ? (W<540?18:32) :
        threshold===0?(W<460?10:13):lite?20:threshold===1?26:threshold===2?40:54;
      for(const item of candidates) {
        if(show.size>=max)break;
        const caption=(item.onSubject&&item.node.subjectLabel)||item.node.name||item.id,font=item.special?12.5:11;
        const estimated=Math.min(ratio>=3.2?260:item.special?130:158,caption.length*font*(compact?1.12:.9)+16);
        const branchNeighbor=item.onSubject||item.isEvo||item.role||item.node.nodeType==="domain"||(focusedBranch&&item.near);
        const halfHeight=branchNeighbor?9:10;
        let left=item.x+estimated+item.r+18>W;
        const bounds=onLeft=>{
          const x=onLeft?item.x-estimated-item.r-12:item.x+item.r+10;
          return [x,item.y-halfHeight,x+estimated,item.y+halfHeight];
        };
        const overlaps=box=>boxes.some(other=>box[0]<other[2]+4&&box[2]+4>other[0]&&box[1]<other[3]+2&&box[3]+2>other[1]);
        let box=bounds(left);
        const force=item.id===active||(!compact&&(item.chosen||item.isEvo||item.node.nodeType==="domain"));
        if(overlaps(box)||(compact&&(box[0]<0||box[2]>W))) {
          const opposite=bounds(!left);
          if(opposite[0]>=0&&opposite[2]<=W&&!overlaps(opposite)) {
            left=!left;box=opposite;
          } else if(!force) {
            continue;
          }
        }
        const entry=labelNodes.get(item.id)||makeLabel(item);
        if(entry.caption!==caption) {
          entry.copy.textContent=caption;
          entry.element.setAttribute("aria-label",plain(caption));entry.caption=caption;
        }
        const {element}=entry;
        if(compact)entry.copy.style.maxWidth=Math.max(24,(left?item.x:W-item.x)-item.r-13)+"px";
        else entry.copy.style.removeProperty("max-width");
        element.style.transform="translate3d("+item.x.toFixed(1)+"px,"+item.y.toFixed(1)+"px,0)";
        element.style.setProperty("--star-radius",item.r.toFixed(1)+"px");
        element.classList.toggle("label-left",left);
        element.classList.toggle("label-quiet",item.quiet);
        element.classList.toggle("label-full",item.chosen||item.isEvo);
        element.classList.toggle("label-evolution",Boolean(item.isEvo));
        element.classList.toggle("label-role-semester",item.role==="semester");
        element.classList.toggle("label-role-prereq",item.role==="prereq");
        element.classList.toggle("label-role-future",item.role==="future");
        element.setAttribute("aria-pressed",String(item.id===active));
        show.add(item.id);boxes.push(box);
      }
      for(const [id,entry] of labelNodes)if(!show.has(id)) {
        entry.element.remove();labelNodes.delete(id);
      }
    }
    function paintMiniFrame() {
      if(!miniFrame)return;
      const corners=[[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2]];
      miniFrame.setAttribute("points",corners.map(([x,y])=>inTargetPlane(cameraView,x,y).slice(0,2).join(",")).join(" "));
    }
    function draw(now=performance.now()) {
      frame=0;if(!scene)return;
      if(panAnimation) {
        const {from,next,since,duration=600}=panAnimation,time=clamp((now-since)/duration,0,1),ease=1-(1-time)**3;
        for(const key of ["x","y","z","zoom"])camera[key]=from[key]+(next[key]-from[key])*ease;
        if(typeof next.yaw==="number") camera.yaw=from.yaw+shortestAngle(from.yaw,next.yaw)*ease;
        if(typeof next.pitch==="number") camera.pitch=from.pitch+(next.pitch-from.pitch)*ease;
        if(time===1)panAnimation=null;
      }
      cameraView=getView();
      const ratio=camera.zoom,animating=animated.size>0,{projected,visible}=drawPositions(now);
      const glReady=Boolean(gl&&!gl.isLost?.());
      // Hovered is intentionally excluded from edgeState so pointer movement never re-uploads WebGL edge VBOs!
      const state=[active,ratio<1.3,lite,scene.roleVersion||0,scene.evolutionKey||""].join("|");
      if(!lines||state!==edgeState||animating) {
        lines=buildEdges(projected,ratio<1.3);edgeState=state;
        if(glReady)gl.setEdges(lines);
      }
      screen=visible.filter(item=>item.shown).sort((a,b)=>b.depth-a.depth);
      canvas.dataset.visibleStars=String(screen.length);
      context.clearRect(0,0,W,H);
      drawDomainNebulae(projected,ratio);
      const glDrawn=glReady&&gl.draw(cameraView,dpr,screen,lite,theme.ink,overviewFade(ratio),now/1000,theme.isDark);
      drawEdges(projected,ratio,!glDrawn);
      if(!glDrawn)for(const point of screen)star(point);
      drawHoverOverlay(projected);
      context.globalAlpha=1;
      syncLabels(visible,ratio);
      paintMiniFrame();
      canvas.dataset.angle=camera.yaw.toFixed(3)+","+camera.pitch.toFixed(3);
      const level=Math.round(ratio*100);
      if(level!==lastRatio){
        if(scaleOut) scaleOut.value=level+"%";
        canvas.dataset.zoom=String(level);
        canvas.dataset.lod=ratio<1.35?"全景星域":ratio<2.2?"学科分支":ratio<3.2?"概念星座":"微观关系";
        lastRatio=level;
      }
      const needsPulse=Boolean(gl?.hasPulse?.()&&!motion.matches&&!lite);
      if(animated.size||panAnimation||needsPulse)schedule();
    }
    function miniMap() {
      if(!mini)return;
      const b=scene.bounds;
      mini.setAttribute("viewBox",[b.x,b.y,b.w,b.h].join(" "));
      const marks=svg("g");
      for(const point of scene.positions) {
        if(!point.shown||!macro(point.node)&&!point.explicit&&hash(point.id)%9!==0)continue;
        marks.append(svg("circle",{cx:point.x,cy:point.y,r:macro(point.node)?13:point.explicit?7:4,
          fill:theme.isDark?"#9BB8FF":theme.ink,opacity:macro(point.node)?.9:.45,"data-id":point.id}));
      }
      miniFrame=svg("polygon",{class:"universe-minimap-window"});
      mini.replaceChildren(marks,miniFrame);
    }
    function highlight(id) {
      active=id;neighbors=new Set(edgesFor.get(id)||[]);
      direction=new Map();
      if(id!=="math") {
        direction.set(id,0);
        for(const [key,depth] of direction)if(depth<3) {
          for(const child of childrenOf.get(key)||[])if(!direction.has(child))direction.set(child,depth+1);
        }
        let ancestor=id;
        for(let depth=-1;depth>=-6;depth--) {
          const parents=parentsOf.get(ancestor);
          if(!parents?.size)break;
          const origin=positions.get(ancestor)?.origin;
          ancestor=parents.has(origin)?origin:parents.values().next().value;
          if(direction.has(ancestor))break;
          direction.set(ancestor,depth);
        }
      }
      activeGroup.clear();
      const group=positions.get(id)?.node;
      if(group&&(group.nodeType==="domain"||branch(group))) {
        for(const point of positions.values()) {
          if(direction.get(point.id)>0||callbacks.isMember(group,point.node))activeGroup.add(point.id);
        }
      }
      schedule();
    }
    function render(next,id,reset=false) {
      const old=positions;
      scene=next;positions=new Map(next.positions.map(item=>[item.id,item]));edgesFor.clear();childrenOf.clear();parentsOf.clear();lines=null;
      subjectNodes=new Set(next.subjectPath);
      if(routes.size!==next.edges.length||next.edges.some(edge=>!routes.has(edge.id)))routes=edgeRoutes(positions,next.edges);
      for(const link of next.edges) {
        for(const [a,b] of [[link.source,link.target],[link.target,link.source]]) {
          if(!edgesFor.has(a))edgesFor.set(a,new Set());
          edgesFor.get(a).add(b);
        }
      }
      for(const link of next.opened) {
        if(!positions.has(link.source)||!positions.has(link.target))continue;
        if(!childrenOf.has(link.source))childrenOf.set(link.source,new Set());
        childrenOf.get(link.source).add(link.target);
        if(!parentsOf.has(link.target))parentsOf.set(link.target,new Set());
        parentsOf.get(link.target).add(link.source);
      }
      for(const key of animated.keys())if(!positions.has(key))animated.delete(key);
      if(old.size&&!reset&&!motion.matches&&!lite)for(const item of next.positions)if(!old.has(item.id)&&item.explicit) {
        animated.set(item.id,{since:performance.now()});
      }
      miniMap();highlight(id);
      if(reset)fit();
    }
    function pick(point,radius=9) {
      let hit=null,halo=null,front=Infinity,distance=Infinity;
      const cx=Math.floor(point.x/CELL),cy=Math.floor(point.y/CELL);
      for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++) {
        const bucket=pickGrid.get((cx+dx)+","+(cy+dy));
        if(!bucket)continue;
        for(const item of bucket) {
          const d=(point.x-item.x)**2+(point.y-item.y)**2;
          if(d<=item.r**2) {
            const surface=item.depth-Math.sqrt(item.r**2-d)*item.depth/cameraView.focal;
            if(surface<front){front=surface;hit=item;}
          }else if(d<distance&&d<=(item.r+radius)**2){distance=d;halo=item;}
        }
      }
      return hit||halo;
    }
    function hideTooltip() {tooltip.hidden=true;lastPointer=null;if(hovered){hovered="";schedule();}}
    function updateTooltip(point) {
      const hit=pick(point,6);
      if(!hit){hideTooltip();return;}
      if(hovered!==hit.id){
        hovered=hit.id;
        const heading=document.createElement("strong");heading.textContent=hit.node.name;
        const english=document.createElement("small");english.lang="en";english.textContent=hit.node.nameEn||"";
        const copy=document.createElement("small");
        copy.textContent=[callbacks.domainName(hit.domain),callbacks.stageName(hit.node.educationStage)].filter(Boolean).join(" · ");
        const summary=document.createElement("p");summary.textContent=hit.node.descriptionShort||"";
        tooltip.replaceChildren(heading,...(english.textContent?[english]:[]),copy,...(summary.textContent?[summary]:[]));schedule();
      }
      tooltip.hidden=false;
      tooltip.style.left=clamp(point.x+14,10,Math.max(10,W-tooltip.offsetWidth-10))+"px";
      tooltip.style.top=clamp(point.y+16,10,Math.max(10,H-tooltip.offsetHeight-10))+"px";
    }

    function exportCard({title="数学星图",subtitle="从小学到前沿研究的三维数学星图",badges=[]}={}) {
      // Force one synchronous draw so WebGL buffer is fresh.
      draw(performance.now());
      const outW=1600,outH=1000;
      const card=document.createElement("canvas");
      card.width=outW;card.height=outH;
      const g=card.getContext("2d");

      // Background matching current theme
      const bgGrad=g.createRadialGradient(outW*0.5,outH*0.46,40,outW*0.5,outH*0.5,outW*0.68);
      bgGrad.addColorStop(0,theme.bgInner);
      bgGrad.addColorStop(1,theme.bgOuter);
      g.fillStyle=bgGrad;
      g.fillRect(0,0,outW,outH);

      // Subtle celestial framing rings
      g.save();
      g.strokeStyle=theme.isDark?"rgba(241,247,240,0.08)":"rgba(26,66,154,0.08)";
      g.lineWidth=1.2;
      g.beginPath();g.arc(outW/2,outH*0.47,360,0,turn);g.stroke();
      g.beginPath();g.arc(outW/2,outH*0.47,490,0,turn);g.stroke();
      g.restore();

      // Composite live WebGL + 2D overlay scaled cleanly into card viewport
      const padX=60,padY=92,boxW=outW-padX*2,boxH=outH-245;
      const scale=Math.min(boxW/Math.max(1,W),boxH/Math.max(1,H));
      const drawW=W*scale,drawH=H*scale;
      const ox=padX+(boxW-drawW)/2,oy=padY+(boxH-drawH)/2;
      if(gl&&!glSurface.hidden) g.drawImage(glSurface,0,0,glSurface.width,glSurface.height,ox,oy,drawW,drawH);
      g.drawImage(canvas,0,0,canvas.width,canvas.height,ox,oy,drawW,drawH);

      // Draw visible star labels onto card
      g.save();
      g.font='600 16px "Noto Sans SC","Microsoft YaHei",sans-serif';
      g.textBaseline="middle";
      for(const [id,entry] of labelNodes) {
        const elRect=entry.element.getBoundingClientRect();
        const surfRect=canvas.getBoundingClientRect();
        const lx=ox+(elRect.left+elRect.width/2-surfRect.left)*scale;
        const ly=oy+(elRect.top+elRect.height/2-surfRect.top)*scale;
        if(lx<padX+12||lx>outW-padX-12||ly<padY+12||ly>padY+boxH-12)continue;
        const text=plain(entry.caption||"");
        const isHot=entry.element.classList.contains("label-evolution")||entry.element.getAttribute("aria-pressed")==="true";
        g.lineWidth=4;g.strokeStyle=theme.labelHalo;
        g.fillStyle=isHot?theme.accent:(theme.isDark?"#F1F7F0":"#1A429A");
        g.strokeText(text,lx+10,ly);
        g.fillText(text,lx+10,ly);
      }
      g.restore();

      // Minimalist gallery frame (subtle hairline border, no heavy yellow bars)
      g.strokeStyle=theme.isDark?"rgba(241,247,240,0.16)":"rgba(26,66,154,0.16)";
      g.lineWidth=1;
      g.strokeRect(32,32,outW-64,outH-64);

      // Subtle brand mark top-left
      g.fillStyle=theme.isDark?"rgba(241,247,240,0.92)":"#1A429A";
      g.fillRect(58,56,30,30);
      g.fillStyle=theme.isDark?"#0E2356":"#F1F7F0";
      g.font='700 18px "Noto Serif SC","Songti SC",serif';
      g.textAlign="center";g.textBaseline="middle";
      g.fillText("数",73,72);

      g.textAlign="left";
      g.fillStyle=theme.isDark?"#F1F7F0":"#101E3A";
      g.font='650 18px "Noto Serif SC","Songti SC",serif';
      g.fillText("数学图志 · 数学星图",100,68);
      g.fillStyle=theme.isDark?"rgba(241,247,240,0.58)":"rgba(16,30,58,0.58)";
      g.font='400 12px Georgia,serif';
      g.fillText("MATH ATLAS",100,85);

      // Quiet bottom title bar
      const footY=outH-144;
      g.fillStyle=theme.isDark?"rgba(9,23,59,0.78)":"rgba(250,253,249,0.90)";
      g.fillRect(33,footY,outW-66,111);
      g.strokeStyle=theme.isDark?"rgba(241,247,240,0.12)":"rgba(26,66,154,0.12)";
      g.beginPath();g.moveTo(33,footY);g.lineTo(outW-33,footY);g.stroke();

      g.fillStyle=theme.isDark?"#F1F7F0":"#101E3A";
      g.font='700 28px "Noto Serif SC","Songti SC",serif';
      g.fillText(plain(title).slice(0,30),60,footY+40);

      g.fillStyle=theme.isDark?"rgba(226,236,250,0.74)":"rgba(16,30,58,0.68)";
      g.font='450 16px "Noto Sans SC","Microsoft YaHei",sans-serif';
      g.fillText(plain(subtitle).slice(0,64),60,footY+78);

      g.textAlign="right";
      const particleCount=window.AtlasUniverseNetwork?.points.length;
      const countLabel=particleCount&&particleCount.toLocaleString("zh-CN")+" 个数学节点";
      const metaText=[...badges.slice(0,2),countLabel].filter(Boolean).join(" · ");
      g.fillStyle=theme.isDark?"rgba(226,236,250,0.6)":"rgba(16,30,58,0.55)";
      g.font='500 14px "Noto Sans SC","Microsoft YaHei",sans-serif';
      g.fillText(metaText,outW-60,footY+60);

      const dataUrl=card.toDataURL("image/png");
      const a=document.createElement("a");
      a.href=dataUrl;
      a.download="数学星图名片-"+plain(title).replace(/[\\/:*?"<>|\s]+/g,"").slice(0,18)+".png";
      document.body.append(a);a.click();a.remove();
      return dataUrl;
    }

    const eye=event=>relative(event.clientX,event.clientY);
    const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
    const span=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    const clickSlop=4;
    const surface=canvas.parentElement;
    let pickedForClick=null;
    const inMinimap=event=>Boolean(mini&&mini.contains(event.target));
    surface.addEventListener("pointerdown",event=>{
      pickedForClick=null;
      if(inMinimap(event)||![0,1,2].includes(event.button)||touches.size>=2)return;
      const point=eye(event);
      if(!touches.size){
        skipClick=false;dragButton=event.button;
        dragStart={...point,label:event.target.closest(".universe-node")?.dataset.id,
          blank:dragButton===2&&event.target===canvas&&!pick(point,8)};
      }
      touches.set(event.pointerId,point);
      if(touches.size===2)skipClick=true;
      canvas.focus({preventScroll:true});canvas.setPointerCapture(event.pointerId);hideTooltip();
      if(event.button!==0)event.preventDefault();
    });
    surface.addEventListener("pointermove",event=>{
      const point=eye(event);
      if(!touches.has(event.pointerId)) {
        if(inMinimap(event)){hideTooltip();return;}
        if(event.pointerType!=="touch") {
          if(!lastPointer)requestAnimationFrame(()=>{if(lastPointer){updateTooltip(lastPointer);lastPointer=null;}});
          lastPointer=point;
        }
        return;
      }
      const previous=[...touches.values()],old=touches.get(event.pointerId);
      touches.set(event.pointerId,point);
      if(!skipClick&&span(dragStart,point)>clickSlop)skipClick=true;
      if(!skipClick)return;
      panAnimation=null;canvas.classList.add("is-panning");
      if(touches.size===2) {
        const next=[...touches.values()],a=mid(...previous),b=mid(...next);
        zoom(span(...next)/Math.max(1,span(...previous)),a);
        pan(camera,getView(),a.x-b.x,a.y-b.y);
      }else if(panMode||dragButton!==0||event.shiftKey)pan(camera,getView(),old.x-point.x,old.y-point.y);
      else orbit(camera,point.x-old.x,point.y-old.y);
      schedule();
    });
    function release(event) {
      if(!touches.has(event.pointerId))return;
      touches.delete(event.pointerId);
      if(touches.size)return;
      canvas.classList.remove("is-panning");
      if(skipClick||event.type!=="pointerup")return;
      const point=eye(event);
      if(dragButton===2&&event.button===2&&dragStart.blank&&span(dragStart,point)<=clickSlop&&
        document.elementFromPoint(event.clientX,event.clientY)===canvas&&!pick(point,8)) {
        callbacks.exitFocus();
      }else if(dragButton===0) {
        const hit=pick(point,event.pointerType==="touch"?22:8);
        pickedForClick=dragStart?.label||hit?.id;
      }
    }
    for(const type of ["pointerup","pointercancel","lostpointercapture"])surface.addEventListener(type,release);
    // Open the inspector only after the browser has assigned this tap's click target.
    // On touch screens the drawer may cover the pixel that was just tapped.
    surface.addEventListener("click",event=>{
      const id=pickedForClick;
      pickedForClick=null;
      if(event.detail&&id)callbacks.select(id);
    });
    surface.addEventListener("pointerleave",hideTooltip);
    surface.addEventListener("contextmenu",event=>{if(!inMinimap(event))event.preventDefault();});
    surface.addEventListener("dblclick",event=>{
      if(skipClick||inMinimap(event))return;
      const hit=pick(eye(event));
      const id=dragStart?.label||hit?.id;
      if(id)callbacks.focus(id);else zoom(1.42,eye(event));
    });
    surface.addEventListener("wheel",event=>{
      if(inMinimap(event))return;
      event.preventDefault();zoom(Math.exp(clamp(-event.deltaY*.0018,-.5,.5)),eye(event));
    },{passive:false});
    canvas.addEventListener("keydown",event=>{
      const move={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
      if(move){
        panAnimation=null;
        if(event.shiftKey)orbit(camera,move[0]*47,move[1]*47);
        else pan(camera,getView(),move[0]*57,move[1]*57);
        schedule();
      }
      else if(event.key==="+"||event.key==="=")zoom(1.23);
      else if(event.key==="-")zoom(1/1.23);
      else if(event.key==="0"||event.key==="Home")fit();
      else return;
      event.preventDefault();hideTooltip();
    });
    if(mini) {
      mini.addEventListener("click",event=>{
        const transform=mini.getScreenCTM();
        if(!transform)return;
        const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(transform.inverse());
        setCamera({x:point.x,y:point.y},true,460);
      });
      mini.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();center();}});
    }
    const observer=new ResizeObserver(resize);observer.observe(canvas);
    useWebGL();resize();
    return {render,highlight,fit,fitNodes,focus:locate,glance,center:()=>center(),zoom,updateTheme,exportCard,
      panMode(enabled){panMode=enabled;},
      performance(value){lite=value;resize();},
      focusNode:id=>labelNodes.get(id)?.element.focus({preventScroll:true})};
  }
  window.AtlasUniverseCanvas={mount};
})();

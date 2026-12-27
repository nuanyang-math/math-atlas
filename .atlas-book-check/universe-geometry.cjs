"use strict";

const norm = vector => Math.hypot(...vector);
const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const subtract = (a,b) => a.map((x,i) => x-b[i]);
const sum = (a,b,k=1) => a.map((x,i) => x+k*b[i]);
const scale = (vector,k) => vector.map(x => x*k);
const between = (a,b,t) => sum(a,subtract(b,a),t);
const normalize = vector => scale(vector,1/(norm(vector)||1));
const pairKey = (a,b) => a<b ? a+"\0"+b : b+"\0"+a;
const limit = (value,min,max) => Math.min(max,Math.max(min,value));
const quarter = value => Math.round(value*4)/4;

function scatter(id) {
  let seed = 2166136261;
  for (const char of id) seed = Math.imul(seed ^ char.charCodeAt(0),16777619);
  return [0,1,2].map(() => {
    seed = (Math.imul(seed,1664525)+1013904223)|0;
    return (seed>>>0)/4294967296*2-1;
  });
}

function octree(points, masses) {
  const low = [...points[0]], high = [...low];
  for (const point of points) for (let i=0;i<3;i++) {
    low[i] = Math.min(low[i],point[i]); high[i] = Math.max(high[i],point[i]);
  }
  const cell = (x,y,z,half) => ({x,y,z,half,mass:0,sx:0,sy:0,sz:0,index:-1,children:null});
  const root = cell(...between(low,high,.5),Math.max(...subtract(high,low))/2+.01);
  function insert(body, index, depth) {
    const [x,y,z] = points[index], mass = masses[index];
    body.mass += mass; body.sx += mass*x; body.sy += mass*y; body.sz += mass*z;
    if (body.index<0 && !body.children) { body.index=index; return; }
    if (depth===22) return;
    const place = (id, [X,Y,Z]) => {
      const ix = X>=body.x, iy = Y>=body.y, iz = Z>=body.z;
      const key = +ix+2*iy+4*iz, half = body.half/2;
      const next = body.children[key] ??= cell(body.x+(ix?half:-half),body.y+(iy?half:-half),body.z+(iz?half:-half),half);
      insert(next,id,depth+1);
    };
    if (!body.children) {
      body.children = new Array(8);
      place(body.index,points[body.index]);
    }
    place(index,points[index]);
  }
  points.forEach((_,index) => insert(root,index,0));
  return root;
}

function repel(body, index, point, force, strength) {
  if (!body.children && body.index===index) return;
  const [x,y,z] = point, {mass,half} = body;
  const dx=x-body.sx/mass, dy=y-body.sy/mass, dz=z-body.sz/mass;
  const distance = dx*dx+dy*dy+dz*dz;
  const contains = Math.abs(x-body.x)<=half && Math.abs(y-body.y)<=half && Math.abs(z-body.z)<=half;
  if (!body.children || (!contains && 6.2*half*half<distance)) {
    const amount = strength*mass/(distance+6)**1.5;
    force[0] += dx*amount; force[1] += dy*amount; force[2] += dz*amount;
    return;
  }
  for (const child of body.children) if (child) repel(child,index,point,force,strength);
}

function relax(points, masses, springs, config) {
  if (points.length<2) return points;
  const velocities = points.map(() => [0,0,0]), forces = points.map(() => [0,0,0]);
  for (let step=0;step<config.iterations;step++) {
    const tree = octree(points,masses);
    const cooling = 1-step/config.iterations;
    for (const [index,point] of points.entries()) {
      const force = forces[index], anchor = config.anchors?.[index];
      for (let axis=0;axis<3;axis++) {
        force[axis] = -point[axis]*config.gravity + (anchor ? (anchor[axis]-point[axis])*config.tethers[index] : 0);
      }
      repel(tree,index,point,force,config.repulsion);
    }
    for (const [a,b,weight,rest] of springs) {
      const delta = subtract(points[b],points[a]), distance = norm(delta)||1;
      const gain = limit(weight*(distance-rest),-13,22)/distance;
      for (let axis=0;axis<3;axis++) {
        forces[a][axis] += delta[axis]*gain;
        forces[b][axis] -= delta[axis]*gain;
      }
    }
    for (const [index,point] of points.entries()) {
      const velocity = velocities[index], force = forces[index];
      for (let axis=0;axis<3;axis++) velocity[axis] = velocity[axis]*.56+force[axis]*(.06+.17*cooling);
      const pace = Math.min(1,(.38+7.5*cooling)/(norm(velocity)||1));
      for (let axis=0;axis<3;axis++) point[axis] += velocity[axis]*pace;
    }
  }
  return points;
}

const relationStrength = {
  prerequisite_of:4.6, implies:5.3, equivalent_to:5.2, generalizes:3.9, specializes:3.9,
  uses_method_from:4.5, extends:3.6, converse_of:3.4, analogous_to:1.6, shares_idea_with:1.7,
  related_to:2.1, research_foundation:3.1, research_tool:3.4, research_extension:2.6,
  research_application:2.9, interdisciplinary_link:2.8
};

function evidenceLinks(model, citations) {
  const links = new Map();
  function add(a,b,weight) {
    if (a===b || !model.nodes.get(a)?.particle || !model.nodes.get(b)?.particle) return;
    const key = pairKey(a,b), existing = links.get(key);
    if (!existing || weight>existing.weight) {
      const [first,second] = key.split("\0");
      links.set(key,{a:first,b:second,weight});
    }
  }
  for (const record of model.edgeMap.values()) {
    if (record.family==="taxonomy" || record.family==="support") continue;
    add(record.source,record.target,relationStrength[record.relationType]||2.4);
  }
  for (const [a,b,kind,count,witnesses] of citations) {
    const direct = kind==="cited_in", proof = witnesses.some(([,label])=>label==="推理");
    add(a,b,(direct ? proof?2.55:1.85 : .73)+Math.min(direct?.6:1.35,.39*Math.log2(count)));
  }
  return [...links.values()].sort((left,right) => {
    const a=pairKey(left.a,left.b), b=pairKey(right.a,right.b);
    return a<b ? -1 : a===b ? 0 : 1;
  });
}

function layout(model, links, core) {
  const sites = new Map(), home = new Map();
  const register = (id, owner) => {
    if (!sites.has(id)) sites.set(id,{index:sites.size,id,owner,size:0,domain:model.nodes.get(id)?.domain});
    return sites.get(id);
  };
  for (const node of core) {
    const domain = "d:"+node.domain, parent = model.nodes.get(node.primaryParentId);
    register(domain,"");
    const site = node.nodeType==="domain" || node.nodeType==="subdomain" || node.researchLevel===1 ||
      node.researchLevel===2 || node.crossTheme ? node.id : parent?.id.startsWith("ch:") ? parent.id :
      model.ancestry(node.id).find(item=>item.researchLevel===2)?.id || domain;
    const owner = site===domain ? "" : site.startsWith("ch:") && parent?.primaryParentId?.startsWith("course:") ?
      parent.primaryParentId : node.researchLevel>=2 ?
        model.ancestry(node.id).find(item=>item.researchLevel===1)?.id || domain : domain;
    if (owner && owner!==site) register(owner,domain);
    const group = register(site,owner===site?"":owner);
    group.size++;
    home.set(node.id,group);
  }
  const groups = [...sites.values()];
  const springs = [], siteEvidence = new Map(), domainEvidence = new Map();
  for (const {a,b,weight} of links) {
    const source=home.get(a),target=home.get(b);
    if (!source || !target || source===target) continue;
    const key=pairKey(source.id,target.id);
    siteEvidence.set(key,(siteEvidence.get(key)||0)+weight);
    if (source.domain!==target.domain && source.domain && target.domain) {
      const domains=pairKey(source.domain,target.domain);
      domainEvidence.set(domains,(domainEvidence.get(domains)||0)+weight);
    }
  }
  const domainIds = groups.filter(group=>group.id.startsWith("d:")).map(group=>group.domain);
  const domainIndex = new Map(domainIds.map((id,i)=>[id,i]));
  const domainSprings = [...domainEvidence].map(([pair,weight])=>{
    const [a,b]=pair.split("\0").map(id=>domainIndex.get(id));
    const evidence=Math.log1p(weight);
    return [a,b,.13+.05*evidence,105+97/(1+evidence)];
  });
  const domainPositions=relax(domainIds.map(id=>scale(scatter(id+"/domain"),175)),domainIds.map(()=>1),domainSprings,
    {iterations:180,repulsion:7900,gravity:.017});
  const domainAnchors=groups.map(group=>domainPositions[domainIndex.get(group.domain)]||[0,0,0]);
  for (const [pair,weight] of siteEvidence) {
    const [a,b]=pair.split("\0").map(id=>sites.get(id));
    const same=a.domain===b.domain;
    springs.push([a.index,b.index,.036+.062*Math.log1p(weight),same?44+53/(1+Math.log1p(weight)):86]);
  }
  // Catalogue membership is a weak layout constraint for sparsely documented
  // passages. These springs have no corresponding stroke in the overview.
  for (const group of groups) {
    const owner=sites.get(group.owner);
    if (owner && group!==owner) {
      springs.push([owner.index,group.index,group.id.startsWith("ch:")?.1:.066,
        group.id.startsWith("ch:")?63:85]);
    }
  }
  const sitePoints=relax(domainAnchors.map((p,i)=>sum(p,scatter(groups[i].id),77)),
    groups.map(item=>.75+Math.min(2.6,Math.sqrt(item.size)*.16)),springs,
    {iterations:205,repulsion:930,gravity:.006,anchors:domainAnchors,
      tethers:groups.map(group=>group.id.startsWith("d:")?.109:.058)});
  const pointIndex = new Map(core.map((node,index)=>[node.id,index]));
  const pressure = new Float64Array(core.length);
  for (const {a,b,weight} of links) {
    if (pointIndex.has(a)&&pointIndex.has(b)) {
      pressure[pointIndex.get(a)] += weight; pressure[pointIndex.get(b)] += weight;
    }
  }
  const connections = [];
  for (const {a,b,weight} of links) {
    const left=pointIndex.get(a),right=pointIndex.get(b);
    if (left===undefined || right===undefined) continue;
    const cap = (1+.013*Math.max(pressure[left],pressure[right]))**.43;
    connections.push([left,right,.083*weight/cap,19+19/(1+weight)]);
  }
  for (const [branch,members] of model.branchMembers) {
    const a=pointIndex.get(branch);
    if (a===undefined) continue;
    for (const id of members) {
      const b=pointIndex.get(id);
      if (b!==undefined) connections.push([a,b,.08,34]);
    }
  }
  const anchors=core.map(node=>sitePoints[home.get(node.id).index]);
  return relax(anchors.map((point,index)=>sum(point,scatter(core[index].id),11)),
    core.map((_,index)=>1+Math.min(.9,Math.sqrt(pressure[index])*.036)),connections,
    {iterations:135,repulsion:31,gravity:.00065,anchors,
      tethers:core.map((node,index)=>node.nodeType==="domain"?.16:.113/(1+.009*pressure[index]))});
}

function orient(points) {
  const average=scale(points.reduce((a,b)=>sum(a,b),[0,0,0]),1/points.length);
  const relative=points.map(point=>subtract(point,average));
  const covariance=[0,1,2].map(i=>[0,1,2].map(j=>relative.reduce((s,p)=>s+p[i]*p[j],0)));
  function axis(start,skip) {
    let current=start;
    for (let i=0;i<28;i++) {
      const next=covariance.map(row=>dot(row,current));
      current=normalize(skip?sum(next,skip,-dot(next,skip)):next);
    }
    return current;
  }
  const x=axis([1,.72,.38]),y=axis([.31,1,.53],x);
  const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
  const output=relative.map(point=>[dot(point,x),dot(point,y),dot(point,z)]);
  const min=[0,1,2].map(i=>Math.min(...output.map(p=>p[i])));
  const max=[0,1,2].map(i=>Math.max(...output.map(p=>p[i])));
  const center=between(min,max,.5);
  const axes=[1190,867,595].map((extent,i)=>extent/(max[i]-min[i]||1));
  return output.map(point=>point.map((value,i)=>quarter((value-center[i])*axes[i])));
}

function percentileScale(values, balance=.7) {
  const sorted=[...values].sort((a,b)=>a-b), bins=20;
  const cuts=Array.from({length:bins+1},(_,i)=>sorted[Math.round(i/bins*(sorted.length-1))]);
  return value=>{
    const min=cuts[0],max=cuts[bins];
    const linear=limit((value-min)/(max-min||1),0,1);
    let i=0;
    while(i<bins-1&&value>cuts[i+1])i++;
    const part=limit((value-cuts[i])/(cuts[i+1]-cuts[i]||1),0,1);
    return (1-balance)*linear+balance*(i+part)/bins;
  };
}

function brainShape(points) {
  const axes=[.77,.79,.76].map((balance,axis)=>percentileScale(points.map(point=>point[axis]),balance));
  const sphericalAxis=(along,across,depth)=>along*Math.sqrt(1-.5*(across**2+depth**2)+across**2*depth**2/3);
  return point=>{
    const [x,y,z]=axes.map((axis,i)=>2*axis(point[i])-1);
    // The cube-to-ball map treats all axes equally and keeps the interior populated.
    const ball=[sphericalAxis(x,y,z),sphericalAxis(y,z,x),sphericalAxis(z,x,y)];
    const radius=norm(ball);
    const twist=.22*ball[1]+.18*Math.sin(3*ball[1]-2.4*ball[2]);
    const direction=normalize([ball[0]*Math.cos(twist)-ball[2]*Math.sin(twist),
      ball[1],ball[0]*Math.sin(twist)+ball[2]*Math.cos(twist)]);
    const [u,v,w]=direction;
    // Shallow folds are strongest at the cortex. Their phases are continuous in
    // three dimensions, so the outline stays connected through an entire orbit.
    const bendA=3.8*v-2.6*w,bendB=2.8*u+3.3*w;
    const major=10.2*u+7.4*v+1.7*w+3.1*Math.sin(bendA)+1.8*Math.sin(bendB);
    const minor=11.2*w-6.3*v+4.3*u+2.6*Math.sin(2.5*u-v);
    const groove=(.5+.5*Math.cos(major))**5, crease=(.5+.5*Math.cos(minor))**4;
    const surface=.044*Math.sin(3.4*v+1.4*w)+.036*Math.cos(5.2*u-2.8*w)-.138*groove-.047*crease;
    // Move material toward the ridges along the tangent gradient of the phase.
    // Stars and relationship curves share this warp, including nearby bundles.
    const gradient=[10.2+5.04*Math.cos(bendB),7.4+11.78*Math.cos(bendA),
      1.7-8.06*Math.cos(bendA)+5.94*Math.cos(bendB)];
    const tangent=sum(gradient,direction,-dot(gradient,direction));
    const slide=.98*radius**2*Math.sin(major)/(dot(tangent,tangent)+8);
    const [i,j,k]=normalize(sum(direction,tangent,slide));
    const distance=457*radius*(1+.42*(1-radius**2))*(1+radius**3*surface);
    return [1.028*i,.987*j,k].map(component=>quarter(distance*component));
  };
}

function brainRoutes(source,links,project) {
  const original=new Map(bundle(source,links).map(([a,b,path])=>[pairKey(a,b),path]));
  return links.map(({a,b})=>{
    const path=original.get(pairKey(a,b));
    const knots=path?Array.from({length:path.length/3},(_,i)=>path.slice(i*3,i*3+3)):
      [.25,.5,.75].map(t=>between(source.get(a),source.get(b),t));
    return [a,b,knots.flatMap(project)];
  });
}

function bundle(positions, links) {
  const routes=[], cells=new Map(), spacing=82;
  for (const link of links) {
    const a=positions.get(link.a),b=positions.get(link.b);
    if (!a || !b) continue;
    const delta=subtract(b,a), length=norm(delta);
    if (length<22) continue;
    const middle=between(a,b,.5), key=middle.map(x=>Math.floor(x/spacing));
    const record={...link,start:a,end:b,length,middle,key,direction:scale(delta,1/length)};
    routes.push(record);
    if (!cells.has(key.join(","))) cells.set(key.join(","),[]);
    cells.get(key.join(",")).push(record);
  }
  for (const route of routes) {
    const [x,y,z]=route.key, candidates=[];
    for (let X=x-1;X<=x+1;X++) for (let Y=y-1;Y<=y+1;Y++) for (let Z=z-1;Z<=z+1;Z++) {
      for (const other of cells.get(X+","+Y+","+Z)||[]) {
        if (other===route) continue;
        const lengthRatio=Math.min(route.length,other.length)/Math.max(route.length,other.length);
        if (lengthRatio<.4) continue;
        const cosine=dot(route.direction,other.direction);
        if (Math.abs(cosine)<.76) continue;
        const reach=Math.min(124,21+.56*Math.min(route.length,other.length));
        const mid=norm(subtract(route.middle,other.middle));
        if (mid>=reach) continue;
        const same=cosine>=0;
        const endpoint=(norm(subtract(route.start,same?other.start:other.end))+
          norm(subtract(route.end,same?other.end:other.start)))*.5;
        const compatibility=(1-mid/reach)*(1-Math.min(.9,endpoint/(reach*1.82)))*
          (Math.abs(cosine)-.61)*Math.sqrt(lengthRatio);
        if (compatibility>.026) candidates.push({other,compatibility});
      }
    }
    route.neighbors=candidates.sort((a,b)=>b.compatibility-a.compatibility).slice(0,25);
    route.support=route.neighbors.reduce((total,item)=>total+item.compatibility,0);
  }
  const tracks=new Map();
  for (const lead of [...routes].sort((a,b)=>b.support-a.support)) {
    if (tracks.has(lead)) continue;
    const followers=lead.neighbors.filter(({other,compatibility})=>compatibility>.046&&!tracks.has(other));
    if (followers.length<3) continue;
    const group=[lead,...followers.map(({other})=>other)];
    let start=[0,0,0],end=[0,0,0];
    for (const route of group) {
      const forward=dot(lead.direction,route.direction)>0;
      start=sum(start,forward?route.start:route.end);
      end=sum(end,forward?route.end:route.start);
    }
    start=scale(start,1/group.length);end=scale(end,1/group.length);
    const delta=subtract(end,start),length=norm(delta),direction=scale(delta,1/(length||1));
    const middle=between(start,end,.5),normal=sum(middle,direction,-dot(middle,direction));
    const bow=scale(normalize(norm(normal)>2?normal:[-direction[1],direction[0],0]),Math.min(82,.19*length));
    const track={start,end,delta,bow};
    for (const route of group) tracks.set(route,track);
  }
  return routes.map(route=>{
    const neighbors=route.neighbors,track=tracks.get(route);
    const {start,end,middle,direction,length}=route;
    const transverse=vector=>sum(vector,direction,-dot(vector,direction));
    const sharedMiddle=scale(neighbors.reduce((center,{other})=>sum(center,other.middle),middle),
      1/(neighbors.length+1));
    const axis=direction.reduce((index,component,i)=>Math.abs(component)>Math.abs(direction[index])?i:index,0);
    const sign=Math.sign(direction[axis])||1;
    const outward=transverse(sharedMiddle);
    const away=normalize(norm(outward)>2?outward:[-sign*direction[1],sign*direction[0],0]);
    const bow=scale(away,Math.min(neighbors.length?59:32,(neighbors.length?.16:.075)*length));
    // Attraction acts within slices perpendicular to the original edge. A
    // common stretch can narrow into a ribbon without reversing or merging
    // endpoint positions.
    const slice=track?[1/6,1/3,.5,2/3,5/6]:[.25,.5,.75];
    const knots=slice.map(t=>{
      const straight=between(start,end,t);
      if (track) {
        const speed=dot(track.delta,direction);
        const u=dot(subtract(straight,track.start),direction)/speed;
        if (u>0 && u<1) {
          const guide=sum(between(track.start,track.end,u),track.bow,4*u*(1-u));
          const shift=transverse(subtract(guide,straight)), ease=Math.sin(Math.PI*t)**.42;
          const amount=Math.min(.94*ease,.49*length/(norm(shift)||1))*Math.min(1,10*Math.min(u,1-u));
          return sum(straight,shift,amount);
        }
      }
      let shift=[0,0,0],weight=.065+.92*(neighbors[0]?.compatibility||0);
      for (const {other,compatibility} of neighbors) {
        const speed=other.length*dot(other.direction,direction);
        const u=dot(subtract(straight,other.start),direction)/speed;
        if (u<=0 || u>=1) continue;
        const factor=compatibility*Math.min(1,8*Math.min(u,1-u));
        shift=sum(shift,subtract(between(other.start,other.end,u),straight),factor);
        weight+=factor;
      }
      shift=scale(transverse(shift),Math.sin(Math.PI*t)**.52/weight);
      const offset=scale(shift,Math.min(.95,.27*length/(norm(shift)||1)));
      return sum(sum(straight,offset),bow,4*t*(1-t));
    });
    return [route.a,route.b,knots.flat().map(quarter)];
  });
}

function compile(model,citations) {
  const particles=[...model.nodes.values()].filter(node=>node.particle);
  const core=particles.filter(node=>!node.contentUnit || node.nodeType==="concept");
  const links=evidenceLinks(model,citations);
  const cloud=orient(layout(model,links,core));
  const project=brainShape(cloud),source=new Map(core.map((node,index)=>[node.id,cloud[index]]));
  for (const node of particles) if (!source.has(node.id)) {
    const parent=source.get(node.primaryParentId)||source.get("d:"+node.domain);
    const point=sum(parent,scatter(node.id),12);
    source.set(node.id,point);
  }
  const points=[...source].sort(([a],[b])=>a<b?-1:a===b?0:1).map(([id,coords])=>[id,...project(coords)]);
  const index=new Map(points.map(([id],i)=>[id,i]));
  const paths=brainRoutes(source,links,project).map(([a,b,control])=>[index.get(a),index.get(b),...control]);
  return {points,paths,links:links.length};
}

module.exports = {compile,bundle,relax};

(() => {
  "use strict";
  const galaxies={
    algebra:{x:-293,y:-26,z:54},
    analysis:{x:-56,y:-202,z:-34},
    geometry:{x:142,y:-111,z:-172},
    stochastic:{x:309,y:54,z:82},
    discrete:{x:-194,y:16,z:12},
    logic:{x:246,y:-128,z:-123},
    applied:{x:150,y:83,z:-51},
    computing:{x:-85,y:207,z:-166},
    physics:{x:-328,y:73,z:142},
    interdisciplinary:{x:279,y:194,z:105}
  };
  const overviewBounds={x:-550,y:-550,w:1100,h:1100};
  const pair=(a,b)=>a<b?a+"\0"+b:b+"\0"+a;
  const xyz=({x,y,z})=>[x,y,z];
  const network=window.AtlasUniverseNetwork;
  const coordinates=new Map(network?.points.map(([id,x,y,z])=>[id,{x,y,z}]));
  const compiledRoutes=new Map(network?.paths.map(([a,b,...values])=>[
    pair(network.points[a][0],network.points[b][0]),values
  ]));
  const relationRank={logic:7,method:6,general:5,research:4,inter:4,idea:3,support:3,citation:2,taxonomy:0};

  function hash(value) {
    let h=2166136261;
    for(const char of value)h=Math.imul(h^char.charCodeAt(0),16777619);
    return h>>>0;
  }
  const unit=(seed,salt)=>hash(seed+"/"+salt)/4294967296;
  function treeEdge(source,target,secondary=false) {
    return {id:"branch:"+source+"→"+target,source,target,relationType:secondary?"belongs_to":"contains",
      label:secondary?"相关分类":"主要分类",family:"taxonomy",direction:"none"};
  }
  function branchCurve(start,end) {
    const delta=end.map((value,i)=>value-start[i]),length=Math.hypot(...delta);
    const along=delta.map(value=>value/(length||1));
    const middle=start.map((value,i)=>value+delta[i]/2);
    const projected=middle.reduce((total,value,i)=>total+value*along[i],0);
    const outward=middle.map((value,i)=>value-projected*along[i]);
    const strength=Math.min(35,length*.21)/(Math.hypot(...outward)||1);
    const point=t=>start.map((value,i)=>value+t*delta[i]+strength*outward[i]);
    return [start,point(.29),point(.68),end];
  }
  function offsetLandmark(position,id) {
    const angle=2*Math.PI*unit(id,"angle"),z=2*unit(id,"height")-1,r=Math.sqrt(1-z*z);
    return {x:position.x+15*r*Math.cos(angle),y:position.y+15*r*Math.sin(angle),z:position.z+15*z};
  }
  function arc(from,to,edge) {
    const start=xyz(from), end=xyz(to);
    if(edge.family==="taxonomy")return [branchCurve(start,end)];
    const guide=compiledRoutes.get(pair(edge.source,edge.target));
    if(!guide)return [branchCurve(start,end)];
    const knots=[];
    for(let i=0;i<guide.length;i+=3)knots.push(guide.slice(i,i+3));
    if(edge.source>edge.target)knots.reverse();
    knots.unshift(start);knots.push(end);
    // Each control knot defines a shared tangent for its two neighboring segments.
    // The first and last points are the only graph nodes anywhere on this path.
    const tangents=knots.map((point,i)=>{
      const before=knots[Math.max(0,i-1)],after=knots[Math.min(knots.length-1,i+1)];
      return point.map((_,axis)=>(after[axis]-before[axis])/(i===0||i===knots.length-1?3:6));
    });
    return knots.slice(1).map((end,index)=>{
      const start=knots[index];
      return [start,start.map((x,i)=>x+tangents[index][i]),end.map((x,i)=>x-tangents[index+1][i]),end];
    });
  }
  function edgeRoutes(positions,edges) {
    return new Map(edges.map(edge=>[edge.id,arc(positions.get(edge.source),positions.get(edge.target),edge)]));
  }
  function create(model,catalog=[]) {
    const placed=new Map(),seedNodes=new Set(),expansions=new Map();
    function put(node,position,origin=null) {
      if(!placed.has(node.id))placed.set(node.id,{id:node.id,node,domain:node.domain||"analysis",...position,origin});
      return placed.get(node.id);
    }
    const location=id=>coordinates.get(id)||placed.get(id);
    const average=(ids,fallback,offset=0,id="")=>{
      const points=ids.map(location).filter(Boolean);
      return Object.fromEntries(["x","y","z"].map(axis=>[axis,(points.length?
        points.reduce((value,p)=>value+p[axis],0)/points.length:fallback[axis])+offset*(2*unit(id,axis)-1)]));
    };
    function reveal(node,parentId) {
      if(placed.has(node.id))return placed.get(node.id);
      const parent=location(parentId)||location(node.primaryParentId)||location("d:"+node.domain)||location("d:analysis");
      const stored=coordinates.get(node.id);
      if(stored)return put(node,stored,parentId);
      const neighbors=model.relations(node.id).filter(edge=>edge.family!=="taxonomy").map(edge=>model.other(edge,node.id));
      const children=model.children(node.id).map(child=>child.id);
      const position=average(children.length?children:neighbors,parent,node.particle?17:0,node.id);
      return put(node,node.particle?position:offsetLandmark(position,node.id),parentId);
    }
    function seed(node,position,origin=null) {
      seedNodes.add(node.id);
      return position?put(node,position,origin):reveal(node,origin);
    }
    for(const [key,{x,y,z}] of Object.entries(galaxies)) {
      const id="d:"+key;
      seed(model.nodes.get(id),coordinates.get(id)||{x,y,z});
    }
    seed(model.nodes.get("math"),{x:0,y:0,z:0});
    for(const [domain,groups] of catalog)for(const [id,,,members,owner] of groups) {
      const parent=model.nodes.get(owner);
      if(parent?.particle)seed(parent,null,"d:"+domain);
      const center=average(members.map(([member])=>member),location(owner)||location("d:"+domain));
      seed(model.nodes.get(id),offsetLandmark(center,id),owner);
      for(const [member] of members)if(!model.branchMemberIds.has(member))seed(model.nodes.get(member),null,id);
    }
    for(const node of model.nodes.values())if(node.nodeType==="idea"||model.subjectOverview.has(node.id))seed(node,null,node.primaryParentId);
    function seedResearch() {
      for(const node of model.nodes.values())if(node.researchLevel&&node.domain)seed(node,null,node.primaryParentId);
    }
    function attach(parentId,children) {
      if(!children.length)return;
      if(!expansions.has(parentId))expansions.set(parentId,new Set());
      const members=expansions.get(parentId);
      for(const node of children) {
        if(node.id===parentId)continue;
        reveal(node,parentId);
        members.add(node.id);
      }
    }
    function reach(pins,focus=null) {
      const visible=new Set([...seedNodes,...pins]),explicit=new Set(pins),opened=[];
      if(focus)visible.add(focus);
      const queue=[...visible];
      for(let index=0;index<queue.length;index++) {
        const source=queue[index];
        for(const target of expansions.get(source)||[]) {
          if(source!=="math")opened.push(treeEdge(source,target,!model.isPrimaryChild(source,target)));
          explicit.add(target);
          if(!visible.has(target)){visible.add(target);queue.push(target);}
        }
      }
      return {visible,explicit,opened};
    }
    function detach(parentId,childId,pins=[]) {
      const members=expansions.get(parentId);
      if(!childId){expansions.delete(parentId);return;}
      members?.delete(childId);
      if(!members?.size)expansions.delete(parentId);
      if(!reach(pins).opened.some(edge=>edge.target===childId))expansions.delete(childId);
    }
    function scene({pins=[],overlay=[],relations="",branchRoot=null,branchLimit=12,previewBranches=false,
      allow=()=>true,allowContext=allow}={}) {
      const {visible,explicit,opened}=reach(pins,branchRoot),positions=new Map();
      const taxonomy=model.relationTypes[relations]?.[1]==="taxonomy";
      const branchChildren=new Set(),branchEdges=[],landmarks=new Set();
      const trail=relations?[]:model.subjectPath(branchRoot);
      const subjectPath=trail.every(node=>allowContext(node,node.domain))?trail:[];
      if(branchRoot&&placed.has(branchRoot)) {
        landmarks.add(branchRoot);
        const related=relations&&!taxonomy?new Set(model.relations(branchRoot)
          .filter(edge=>edge.relationType===relations).map(edge=>model.other(edge,branchRoot))):null;
        const eligible=model.branchChildren(branchRoot).map(node=>({node,link:treeEdge(branchRoot,node.id,!model.isPrimaryChild(branchRoot,node.id))}))
          .filter(({node,link})=>allow(node,node.domain)&&(!related||related.has(node.id))&&(!taxonomy||link.relationType===relations));
        const expandedChildren=expansions.get(branchRoot);
        for(const [index,{node,link}] of eligible.entries()) {
          if(index>=branchLimit&&!expandedChildren?.has(node.id))continue;
          if(previewBranches&&!visible.has(node.id)) {
            reveal(node,branchRoot);
            visible.add(node.id);
          }
          if(!visible.has(node.id)||(!node.particle&&!previewBranches&&!taxonomy&&!explicit.has(node.id)))continue;
          branchChildren.add(node.id);
          landmarks.add(node.id);
          branchEdges.push(link);
        }
        for(const link of opened)if(branchChildren.has(link.source)&&(!relations||taxonomy)) {
          landmarks.add(link.target);
          branchEdges.push(link);
        }
      }
      for(const id of visible) {
        const set=placed.get(id);
        if(!set)continue;
        const node=model.nodes.get(id);
        if(allow(node,set.domain))positions.set(id,{...set,node,shown:node.particle||landmarks.has(id),explicit:explicit.has(id)});
      }
      const includes=new Set([...positions.values()].filter(item=>item.shown).map(item=>item.id));
      const edges=new Map(),linked=new Set();
      function add(link,detail=false,showBranch=false) {
        if(link.family==="taxonomy"&&!taxonomy&&!showBranch || relations&&relations!==link.relationType ||
          !includes.has(link.source)||!includes.has(link.target))return;
        const key=pair(link.source,link.target),previous=edges.get(key);
        if(!previous || detail || !previous.detail&&relationRank[link.family]>relationRank[previous.family]) {
          edges.set(key,{...link,detail,mainline:link.mainline||previous?.mainline});
          linked.add(link.source);linked.add(link.target);
        }else if(link.mainline)previous.mainline=true;
      }
      function showContext(node) {
        if(includes.has(node.id))return;
        const point=placed.get(node.id)||reveal(node,node.primaryParentId);
        positions.set(node.id,{...point,node,shown:true,explicit:explicit.has(node.id)});
        includes.add(node.id);
      }
      function connectMembership(parent,child) {
        const record=treeEdge(parent.id,child.id,!model.isPrimaryChild(parent.id,child.id));
        if(relations&&relations!==record.relationType)return;
        showContext(parent);showContext(child);
        add({...record,coverage:true},false,true);
      }
      for(const node of subjectPath)showContext(node);
      for(const link of model.edgeMap.values())add(link);
      for(const link of overlay)add(link,true);
      if(taxonomy) {
        for(const id of includes) {
          for(const parent of model.parentIds.get(id)||[]) {
            if(includes.has(parent))add(treeEdge(parent,id,!model.isPrimaryChild(parent,id)));
          }
        }
        for(const link of opened)add(link);
      }
      for(const link of branchEdges)add(link,false,true);
      if(!branchRoot&&!relations)for(const id of model.subjectOverview) {
        const parent=model.subjectPath(id).at(-2);
        if(!parent)continue;
        const record=treeEdge(parent.id,id,!model.isPrimaryChild(parent.id,id));
        add({...record,backbone:true},false,true);
      }
      for(let index=1;index<subjectPath.length;index++) {
        const parent=subjectPath[index-1],child=subjectPath[index];
        const record=treeEdge(parent.id,child.id,!model.isPrimaryChild(parent.id,child.id));
        add({...record,mainline:true},false,true);
      }
      if(!relations||taxonomy) {
        const candidates=[...includes].map(id=>model.nodes.get(id));
        // Fill gaps with recorded classifications. Prefer an actual branch for an unlinked domain.
        for(const node of candidates)if(!linked.has(node.id)&&node.nodeType!=="domain") {
          const parents=[...(model.parentIds.get(node.id)||[])].map(id=>model.nodes.get(id));
          const eligible=parents.filter(parent=>parent&&allowContext(parent,parent.domain)&&
            (!relations||relations===(model.isPrimaryChild(parent.id,node.id)?"contains":"belongs_to")));
          const chapter=!relations&&eligible.find(candidate=>candidate.id===node.primaryParentId&&candidate.nodeType==="chapter");
          const parent=chapter||eligible.find(candidate=>includes.has(candidate.id))||eligible[0];
          if(parent)connectMembership(parent,node);
        }
        for(const node of candidates)if(!linked.has(node.id)&&node.nodeType==="domain"&&(!relations||relations==="contains")) {
          const children=model.children(node.id).filter(child=>allowContext(child,child.domain));
          let child=children.find(candidate=>includes.has(candidate.id));
          if(!child) {
            for(const candidate of candidates) {
              if(candidate.domain!==node.domain||candidate===node)continue;
              const parent=model.ancestry(candidate.id)[2];
              if(parent&&children.includes(parent)){child=parent;break;}
            }
          }
          if(child)connectMembership(node,child);
          else {
            const root=model.nodes.get("math");
            if(allowContext(root,root.domain))connectMembership(root,node);
          }
        }
      }
      for(const id of includes)if(!linked.has(id))positions.get(id).shown=false;
      return {bounds:overviewBounds,positions:[...positions.values()],edges:[...edges.values()],opened,branchRoot,subjectPath:subjectPath.map(node=>node.id),
        branchChildren:[...branchChildren].filter(id=>linked.has(id))};
    }
    return {placed,seedNodes,seedResearch,reveal,attach,detach,scene,
      has:(id,pins=[])=>reach(pins).visible.has(id),children:id=>expansions.get(id)||new Set()};
  }
  window.AtlasUniverseLayout={create,galaxies,arc,edgeRoutes,treeEdge,hash,unit,overviewBounds,relationRank};
})();

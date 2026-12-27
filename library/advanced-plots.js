(() => {
  "use strict";
  const math=source=>"\\("+source+"\\)";
  const number=(v,digits=4)=>String(Number(v.toFixed(digits)));
  function decimal(v) {
    if(!v || Math.abs(v)>=0.0001)return number(v,6);
    const [a,e]=v.toExponential(3).split("e");
    return number(Number(a),3)+"\\cdot 10^{"+Number(e)+"}";
  }
  const span=(lo,hi,count)=>Array.from({length:count+1},(_,i)=>lo+(hi-lo)*i/count);
  function plot(g,xRange,yRange,bounds=[54,25,480,192],withAxes=true) {
    const [xmin,xmax]=xRange,[ymin,ymax]=yRange,[left,top,right,bottom]=bounds;
    const X=x=>left+(right-left)*(x-xmin)/(xmax-xmin);
    const Y=y=>bottom-(bottom-top)*(y-ymin)/(ymax-ymin);
    const point=(x,y)=>[X(x),Y(y)];
    function paths(points,tone=g.colors.accent,width=2.5) {
      let part=[];
      for(const [x,y] of points) {
        const inside=Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin-1e-8&&x<=xmax+1e-8&&y>=ymin-1e-8&&y<=ymax+1e-8;
        if(inside)part.push(point(x,y));
        else if(part.length){g.path(part,tone,width);part=[];}
      }
      if(part.length)g.path(part,tone,width);
    }
    function tickX(x,label=number(x)) {
      g.line(X(x),bottom-3,X(x),bottom+3);
      g.text(X(x),bottom+20,math(label));
    }
    function dot(x,y,tone,radius){if(x>=xmin&&x<=xmax&&y>=ymin&&y<=ymax)g.dot(...point(x,y),tone,radius);}
    const curve=(fn,tone=g.colors.accent,x0=xmin,x1=xmax,width=2.5)=>paths(span(x0,x1,144).map(x=>[x,fn(x)]),tone,width);
    if(withAxes){
      g.line(left,Y(Math.max(ymin,Math.min(0,ymax))),right,Y(Math.max(ymin,Math.min(0,ymax))));
      g.line(X(Math.max(xmin,Math.min(0,xmax))),top,X(Math.max(xmin,Math.min(0,xmax))),bottom);
    }
    return {point,X,Y,curve,paths,tickX,dot,bounds};
  }
  function arrow(g,a,b,color=g.colors.teal) {
    const [x,y]=b,angle=Math.atan2(y-a[1],x-a[0]),length=Math.min(7,Math.hypot(y-a[1],x-a[0])*.35);
    if(length<.5)return;
    g.line(...a,...b,color);
    g.path([[x-length*Math.cos(angle-.5),y-length*Math.sin(angle-.5)],b,[x-length*Math.cos(angle+.5),y-length*Math.sin(angle+.5)]],color,1.7);
  }
  function circle(g,center,radius,tone=g.colors.muted,fill="none") {
    const [cx,cy]=center;
    g.path(span(0,2*Math.PI,80).map(a=>[cx+radius*Math.cos(a),cy-radius*Math.sin(a)]),tone,1.8,true,fill);
  }
  function diagram(title,prompt,parameter,{min=0,max=20,start=min,step=1}={},draw) {
    return {title,prompt,parameter,min,max,start,step,draw};
  }
  function resolver(book,models) {
    AtlasModels.byBook[book]=entry=>{
      if(!Object.hasOwn(models,entry.model))throw new Error("缺少实验 · "+book+" · "+entry.id+" · "+entry.model);
      return models[entry.model];
    };
  }
  window.AtlasPlots={math,number,decimal,span,plot,arrow,circle,diagram,resolver};
})();

(() => {
  "use strict";
  const page = document.body.dataset.concept;
  const ink = "var(--sv-ink)", mid = "var(--sv-mid)", axis = "var(--sv-axis)";
  const note = "var(--sv-note)", alert = "var(--sv-alert)", paper = "var(--sv-paper)";
  const warning = "var(--sv-warn-area)", area = "var(--sv-area)";
  const math = value => "\\(" + value + "\\)";
  const scale = (min, max) => value => 20 + 320 * (value-min)/(max-min);
  const line = (x, y, toX, toY, color = axis, weight = 1.2, dashed = false) =>
    '<line x1="'+x+'" y1="'+y+'" x2="'+toX+'" y2="'+toY+'" stroke="'+color+'" stroke-width="'+weight+'" stroke-linecap="round"'+(dashed?' stroke-dasharray="3 3"':'')+'/>';
  const label = (x, y, value, color = note, anchor = "middle") =>
    '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color+'">'+math(value)+'</text>';
  const wash = (x, y, width, height, color) =>
    '<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" fill="'+color+'"/>';
  const dot = (x, y, solid = true, color = ink, radius = 4.5) =>
    '<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="'+(solid?color:paper)+'" stroke="'+color+'" stroke-width="1.8"/>';
  const baseline = y => line(13,y,347,y)+line(347,y,342,y-3)+line(347,y,342,y+3);
  const tick = (x, y, value) => line(x,y-3,x,y+4) + label(x,y+20,value);
  const ruler = (x, y, name, color = ink, offset = 0) =>
    line(x,y-21,x,y+5,color,1.4,true) + label(x+offset,y-26,name,color);
  const segment = (left, right, y, openLeft = false, openRight = true) =>
    line(left,y,right,y,mid,4.5) + dot(left,y,!openLeft) + dot(right,y,!openRight);
  const bandTick = (x, x2, y, value) =>
    line(x,y,x2,y,ink) + line(x,y-3,x,y+3,ink) + line(x2,y-3,x2,y+3,ink) + label((x+x2)/2,y-6,value,ink);

  function readings(y, candidate, moreLabels = true) {
    const x = scale(-3,4.5);
    let s = wash(x(candidate),y-13,340-x(candidate),26,warning) + baseline(y);
    for (const v of [-2,1,3]) {
      s += dot(x(v),y,true,v>candidate?alert:ink);
      if (moreLabels) s += label(x(v),y+20,v===-2?"-2":v);
    }
    return s + ruler(x(candidate),y,"M = "+candidate);
  }
  function parabola(up) {
    const x = t => 26+75*t, height = 144;
    const y = v => up ? 115-25*(v-5.7) : 124-16*v;
    const lo = up ? 0.25 : 0, hi = up ? 3.75 : 4;
    const points = [];
    for (let i=0;i<=80;i++) {
      const t=lo+(hi-lo)*i/80;
      points.push(x(t).toFixed(2)+","+y(6+(up?1:-1)*(t-2)**2).toFixed(2));
    }
    let s = line(18,124,340,124) + line(19,123,19,11) + label(337,139,"t") +
      label(23,12,"x",note,"start") +
      line(20,y(6),330,y(6),ink,1.3,true) + label(329,y(6)-6,"x = 6",ink,"end") +
      '<polyline points="'+points.join(" ")+'" fill="none" stroke="'+mid+'" stroke-width="3.1" stroke-linecap="round"/>' +
      line(x(2),y(6)+6,x(2),123,axis,1,true) + dot(x(2),y(6)) + tick(x(2),124,"2");
    if (up) s += wash(15,114,8,8,paper) + line(15,119,23,115,axis) + line(15,123,23,119,axis) +
      dot(x(3),y(7),true,alert) + line(x(3),y(7)+6,x(3),123,axis,1,true) +
      tick(x(3),124,"3") + label(x(3)-8,y(7)-9,"(3, 7)",alert,"end");
    else s += label(x(2),y(6)-8,"(2, 6)",ink);
    return {height:height+4, s};
  }
  function fractionRow(factor) {
    const x = scale(0.42*factor,1.08*factor), y=51;
    let s = baseline(y) + ruler(x(factor),y,factor===1?"M = 1":"s = 3") +
      dot(x(factor),y,false,axis,4.8);
    for (const n of [1,2,3,4,5,6,7,8,10,12,15,20,30,50]) {
      const at=x(factor*n/(n+1));
      s+=dot(at,y,true,ink,n<=5?3.3:2);
    }
    s+= label(x(factor/2),y+21,factor===1?"\\frac{1}{2}":"\\frac{3}{2}") +
      label(x(2*factor/3),y+21,factor===1?"\\frac{2}{3}":"2") + label(x(factor),y+21,String(factor));
    return {height:82,s};
  }
  function upper(section) {
    if(section==="question") return {height:84,s:readings(47,2),
      caption:"设阈值为 \\(2\\,{}^{\\circ}\\mathrm{C}\\)，右侧浅色区域是会触发提示的温度。三个读数中有一个落入其中。"};
    if(section==="definition") return {height:137,s:readings(39,3)+readings(103,2.5),
      caption:"上图的 \\(3\\) 与界线重合，仍满足 \\(x\\le M\\)。下图只移动界线，同一个点便成了越界的见证。"};
    if(section==="reason") return {...parabola(false),
      caption:"曲线给出 \\(x=6-(t-2)^2\\)。最高点与水平线 \\(x=6\\) 相接，两侧的函数值都落在界线以下。"};
    if(section==="boundary") return {...parabola(true),
      caption:"纵轴局部放大。改成加号后，\\((2,6)\\) 仍在曲线上。沿曲线走到 \\(t=3\\)，读出的值 \\(7\\) 已经穿过水平界线。"};
    return {...fractionRow(1),caption:"图中抽取了一些分式。越靠后的点越接近 \\(1\\)，但每一个点与 \\(1\\) 仍有正距离。"};
  }

  function sup(section) {
    const x = scale(-0.2,3.3), y=51;
    if(section==="question") return {height:86,s:baseline(y)+segment(x(0),x(2),y)+
      ruler(x(1),y,"\\text{候选 }1",alert)+ruler(x(3),y,"\\text{候选 }3")+label(x(0),73,"0")+label(x(2),73,"2"),
      caption:"候选值 \\(1\\) 会漏掉右边的一段。候选值 \\(3\\) 能挡住全体元素，但它与集合之间还留着空隙。"};
    if(section==="definition") {
      const sx=scale(1.36,2.12), a=sx(1.6), b=sx(1.8), c=sx(2);
      return {height:99,s:wash(a,40,c-a,26,area)+baseline(57)+line(14,57,c,57,mid,4)+
        ruler(a,57,"s-\\varepsilon")+dot(c,57,false)+dot(b,57)+label(b,82,"x",ink)+label(c,82,"s")+
        bandTick(a,c,16,"\\varepsilon"),
        caption:"以 \\([0,2)\\) 为例，\\(s=2\\)。把宽 \\(\\varepsilon\\) 的带贴在 \\(s\\) 左侧，其中必须能找到集合中的 \\(x\\)，且 \\(x\\) 严格超过左边界。"};
    }
    if(section==="reason") {
      const sx=scale(1.972,2.006), a=sx(1.98), b=sx(1.99), c=sx(2);
      return {height:88,s:baseline(48)+wash(a,36,c-a,24,area)+line(14,48,c,48,mid,4)+
        dot(c,48,false)+dot(b,48)+tick(a,48,"1.98")+label(b,69,"1.99",ink)+label(c,69,"2")+
        bandTick(a,c,23,"\\varepsilon=0.02"),
        caption:"局部放大右端点。取 \\(x=1.99\\)，就有 \\(2-0.02<x<2\\)，同时 \\(x\\) 仍在原集合里。"};
    }
    if(section==="boundary"){
      const sx=scale(0.64,2.73), a=sx(1.5), b=sx(1.75), c=sx(2), d=sx(2.25), e=sx(2.5);
      let s=baseline(38)+line(13,38,c,38,mid,4)+dot(c,38,false)+ruler(a,38,"s = 1.5",alert)+
        dot(b,38,true,alert)+label(b,58,"1.75",alert)+label(c,58,"2");
      s+=wash(d,86,e-d,23,warning)+baseline(102)+line(13,102,c,102,mid,4)+dot(c,102,false)+
        bandTick(d,e,80,"\\varepsilon")+label(c,123,"2")+label(d,123,"2.25")+label(e,123,"2.5");
      return {height:133,s,caption:"上行有一点超过了候选值 \\(1.5\\)。下行虽没有点超过 \\(2.5\\)，但候选值左侧宽 \\(0.25\\) 的带内没有集合元素。"};
    }
    return {...fractionRow(3),caption:"\\(\\frac{3n}{n+1}\\) 给出一串离散的点。选择更大的 \\(n\\)，能让点落入更靠近 \\(3\\) 的范围。"};
  }

  function maximum(section) {
    if(section==="question") {
      const x=scale(1.987,2.002);const y=53;
      return {height:88,s:baseline(y)+line(14,y,x(2),y,mid,4)+dot(x(2),y,false)+
        dot(x(1.99),y)+dot(x(1.999),y,true,alert)+label(x(1.99),y+21,"1.99")+
        ruler(x(1.999),y,"1.999",alert,-4)+label(x(2),y+21,"2"),
        caption:"放大 \\([0,2)\\) 的右端。\\(1.999\\) 比 \\(1.99\\) 更靠右，两个点都取得到。空心的 \\(2\\) 仍在集合外。"};
    }
    if(section==="definition") {
      const x=scale(-.25,2.8), y=50;
      return {height:87,s:baseline(y)+segment(x(0),x(2),y,false,false)+
        ruler(x(2),y,"a = 2")+ruler(x(2.5),y,"2.5",alert)+label(x(0),y+20,"0")+label(x(2),y+20,"2"),
        caption:"在 \\([0,2]\\) 中，\\(2\\) 被实心点取到，且右边没有别的集合元素。把候选值换成 \\(2.5\\)，就失去了属于集合这一条。"};
    }
    const x=scale(-1.35,1.85), y=48;
    if(section==="reason") return {height:87,s:baseline(y)+segment(x(-1),x(1),y,true,true)+
      dot(x(1.5),y)+ruler(x(1.5),y,"\\text{孤立点}")+label(x(-1),y+22,"-1")+label(x(1),y+22,"1")+
      label(x(1.5),y+22,"\\frac{3}{2}",ink),
      caption:"在 \\((-1,1)\\cup\\{\\frac{3}{2}\\}\\) 中，右侧的孤立点属于集合，且整个开区间都位于它左侧。"};
    if(section==="boundary") {
      const sx=scale(-.05,1.07), row=52;
      return {height:94,s:baseline(row)+line(13,row,sx(1),row,mid,4)+dot(sx(1),row,false)+
        dot(sx(.5),row)+dot(sx(.75),row,true,alert)+label(sx(.5),row+21,"x = 0.5")+
        ruler(sx(.75),row,"y = 0.75",alert)+label(sx(1),row+21,"1"),
        caption:"移去孤立点后，放大剩余区间的右端。选 \\(x=0.5\\)，它与 \\(1\\) 的中点 \\(0.75\\) 仍能被选到，而且更大。"};
    }
    const sx=scale(-1.1,1.75), row=51;
    let s=baseline(row);
    for(let n=1;n<=12;n++) s+=dot(sx((n%2?-1:1)+1/n),row,true,n===2?alert:ink,n===2?5:3);
    s+=ruler(sx(1.5),row,"a_2=\\frac{3}{2}",alert)+tick(sx(-1),row,"-1")+tick(sx(0),row,"0")+tick(sx(1),row,"1");
    return {height:83,s,caption:"交替数列的前 \\(12\\) 项。奇数项落在 \\(0\\) 或其左侧，偶数项中最右侧的点由第二项取到。"};
  }

  const illustrations = {"upper-bound":upper, supremum:sup, maximum};
  if (!Object.hasOwn(illustrations,page)) return;
  for (const section of ["question","definition","reason","boundary","transfer"]) {
    const parent=document.getElementById(section);
    if (!parent || parent.querySelector(".set-visual")) continue;
    const {height,s,caption} = illustrations[page](section);
    const figure=document.createElement("figure"), figcaption=document.createElement("figcaption");
    figure.className="set-visual";
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 360 "+height);
    svg.setAttribute("role","img");
    figcaption.id = "figure-caption-" + section;
    svg.setAttribute("aria-labelledby", figcaption.id);
    svg.innerHTML=s;
    figcaption.textContent=caption;
    figure.append(svg,figcaption);
    if (section==="transfer" && parent.querySelector("details")) parent.querySelector("details").append(figure);
    else if (section==="question") parent.append(figure);
    else if (section==="boundary" && parent.querySelector("details")) parent.querySelector("details").before(figure);
    else {
      const body=parent.querySelector(".theorem") || parent.querySelector("p");
      if (body) body.after(figure);
      else parent.append(figure);
    }
  }
})();

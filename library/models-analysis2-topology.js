(() => {
  "use strict";

  const previous = window.AtlasModels.byBook.analysis2;
  const models = new Map();
  const math = value => "\\(" + value + "\\)";
  const num = value => String(Number(value.toFixed(3)));
  const model = (title, prompt, parameter, min, max, start, draw) =>
    ({title, prompt, parameter, min, max, start, step: 1, draw});

  function ellipse(g, x, y, r, color, fill = "none", dashed = false, weight = 2) {
    const points = Array.from({length: 80}, (_, i) => {
      const angle = i * Math.PI / 40;
      return [x + r * Math.cos(angle), y - r * Math.sin(angle)];
    });
    const outline = g.path(points, color, weight, true, fill);
    if (dashed) outline?.setAttribute("stroke-dasharray", "5 4");
  }

  function marker(g, x, y, color, included) {
    g.dot(x, y, color, 5);
    if (!included) g.dot(x, y, "white", 2.9);
  }

  function arrow(g, a, b, color) {
    g.line(...a, ...b, color);
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
    if (!len) return;
    const u = dx / len, v = dy / len;
    g.path([[b[0] - 9*u + 3*v, b[1] - 9*v - 3*u], b,
      [b[0] - 9*u - 3*v, b[1] - 9*v + 3*u]], color, 2);
  }

  models.set("u11-1-euclidean", model("位置加上一段位移", "改变平移倍数，同时读出水平和竖直方向的坐标。",
    "位移倍数", -2, 3, 1, (g,n) => {
      const p = (x,y) => [205 + 30*x, 126 - 23*y];
      const a = [-1,1], b = [-1 + 2*n, 1 + n];
      const [cx,cy] = p(0,0);
      g.line(39,cy,460,cy);g.line(cx,18,cx,193);
      g.line(p(...b)[0],cy,...p(...b),g.colors.teal,true);
      arrow(g,p(...a),p(...b),g.colors.accent);
      g.dot(...p(...a),g.colors.teal,4);g.dot(...p(...b),g.colors.accent,4);
      g.text(260,221,math("a+tv=(-1,1)"+(n<0?"":"+")+n+"(2,1)=("+b.join(",")+")"));
      return "从 "+math("a=(-1,1)")+" 出发，取位移 "+math("tv")+"。两个坐标分别加上 "+math(num(2*n))+" 和 "+math(num(n))+"。";
    }));

  models.set("u11-1-inner-product", model("转动一个向量，内积怎样变号？", "比较两个向量之间的夹角与水平投影。",
    "夹角（每格十五度）", 0, 12, 4, (g,n) => {
      const angle = Math.PI*n/12, cx = 244, cy = 139, scale = 85;
      const x = cx + scale*Math.cos(angle), y = cy - scale*Math.sin(angle);
      g.line(cx-110,cy,cx+123,cy);
      g.line(x,cy,x,y,g.colors.muted,true);
      arrow(g,[cx,cy],[cx+scale,cy],g.colors.teal);
      arrow(g,[cx,cy],[x,y],g.colors.accent);
      g.dot(cx,cy,g.colors.ink,3);
      g.text(260,210,math("\\theta="+15*n+"^\\circ,\\quad \\langle u,v\\rangle=4\\cos\\theta"));
      return "两个向量长度都为 "+math("2")+"。紫色向量在绿色方向上的投影分量为 "+math("2\\cos\\theta")+"。"+
        (n<6?"当前投影向右，内积为正。":n===6?"投影为零，两个向量正交。":"当前投影向左，内积为负。");
    }));

  models.set("u11-1-norm", model("移动端点，比较向量的长短", "纵坐标固定，改变横坐标后，用勾股关系计算长度。",
    "横坐标（每格二分之一）", -6, 6, 3, (g,n) => {
      const x = n/2, cx = 255, cy = 158, scale = 46, px = cx + scale*x, py = cy-scale;
      g.line(cx,cy-72,cx,cy+16);g.line(cx-150,cy,cx+150,cy);
      g.line(px,cy,px,py,g.colors.teal,true);g.line(cx,cy,px,cy,g.colors.teal);
      arrow(g,[cx,cy],[px,py],g.colors.accent);g.dot(px,py,g.colors.accent,4);
      g.text(260,38,math("v=("+num(x)+",1)"));
      g.text(260,216,math("\\|v\\|=\\sqrt{"+num(x*x)+"+1}\\approx "+num(Math.hypot(x,1))));
      return "水平、竖直位移的平方相加得到 "+math("\\|v\\|^2="+num(x*x+1))+"。换成相反的横坐标，长度相同。";
    }));

  const localPoints = {
    "u11-1-interior": ["能否找到一个完全在盘内的邻域？", .5, "内点"],
    "u11-1-exterior-point": ["能否找到一个与圆盘分离的邻域？", 1.5, "外点"],
    "u11-1-boundary-point": ["圆周上的邻域为什么总能遇到两侧？", 1, "边界点"]
  };
  for (const [id,[title,d,kind]] of Object.entries(localPoints)) {
    models.set(id,model(title, "紫色区域是闭单位圆盘，绿色虚线标出测试点的开邻域。逐步缩小半径。", "半径缩小步数", 1, 8, 1, (g,n) => {
      const r = 1/n, cx = 201, cy = 112, scale = 78, px = cx + scale*d;
      ellipse(g,cx,cy,scale,g.colors.accent,g.colors.pale);
      g.line(cx-scale-31,cy,px+scale+12,cy,g.colors.muted);
      ellipse(g,px,cy,scale*r,g.colors.teal,"none",true);
      g.dot(px,cy,g.colors.ink,3.5);
      if (kind === "边界点") {
        g.dot(px-scale*r/2,cy,g.colors.accent,3.2);g.dot(px+scale*r/2,cy,g.colors.warn,3.2);
      }
      g.text(260,219,math("a=("+num(d)+",0),\\quad r="+(n===1?"1":"\\tfrac{1}{"+n+"}")));
      if (kind === "边界点") return "对当前半径，"+math("(1-r/2,0)")+" 在盘内，"+math("(1+r/2,0)")+" 在盘外，两者都在测试球中。任意更小的正半径仍可这样取点。";
      if (n === 1) return "当前邻域横跨圆周。继续缩小，检验是否存在至少一个可用的半径。";
      return kind === "内点" ? "现在 "+math("r\\le 1/2")+"，邻域中的每一点到原点距离严格小于 "+math("1")+"。这一个邻域已足以说明中心是内点。":
        "现在 "+math("r\\le 1/2")+"，测试邻域内各点到原点的距离都严格大于 "+math("1")+"。因此中心是外点。";
    }));
  }

  for (const [id,boundary] of [["u11-1-interior-set",false],["u11-1-boundary",true]]) {
    models.set(id,model(boundary?"圆盘的整条边界在哪里？":"哪些点合起来构成圆盘的内部？",
      "让观察点沿水平直径移动，分别测试圆内、圆周和圆外的位置。","横坐标（每格四分之一）",-6,6,2,(g,n)=>{
        const x = n/4, cx = 257, cy = 110, scale = 76, px = cx+scale*x;
        ellipse(g,cx,cy,scale,boundary?g.colors.accent:g.colors.muted,boundary?"none":g.colors.pale,!boundary,boundary?4:2);
        g.line(cx-142,cy,cx+142,cy,g.colors.muted);
        g.dot(px,cy,g.colors.warn,5);
        const member = boundary ? Math.abs(n)===4 : Math.abs(n)<4;
        g.text(260,220,math("a=("+num(x)+",0)"+(member?"\\in ":"\\notin ")+(boundary?"\\partial D":"D^\\circ")));
        return boundary ? "闭圆盘的边界是整个单位圆周。当前点的范数为 "+math(num(Math.abs(x)))+"，"+(member?"恰等于半径。":"没有落在圆周上。"):
          "闭圆盘内所有能放下一个小开球的中心组成 "+math("D^\\circ=\\{x:\\|x\\|<1\\}")+"。"+(member?"红点在这一区域内。":"红点落在这一区域以外。");
      }));
  }

  for (const [id,isolated] of [["u11-1-isolated",true],["u11-1-cluster",false]]) {
    models.set(id,model(isolated?"缩小邻域，能否只留下中心？":"缩小邻域，还能找出另一个点吗？",
      "紫色点集由所有正整数的倒数和一个额外的点构成。绿色区间是所选中心的邻域。","半径缩小步数",1,10,1,(g,n)=>{
        const a=isolated?2:0, r=1.2/n, X=t=>158+90*t, y=132;
        g.rect(X(a-r),76,180*r,82,"#e0efeb");
        g.line(X(a-r),72,X(a-r),164,g.colors.teal,true);g.line(X(a+r),72,X(a+r),164,g.colors.teal,true);
        g.line(35,y,472,y,g.colors.muted);
        for(let k=1;k<=35;k++)g.dot(X(1/k),y,g.colors.accent,3.4);
        g.dot(X(2),y,g.colors.accent,4);marker(g,X(0),y,g.colors.ink,false);
        const k=Math.floor(1/r)+1;
        if(!isolated)g.dot(X(1/k),y,g.colors.warn,4.2);
        for (const tick of [0,1,2]) g.text(X(tick),190,math(String(tick)));
        g.text(260,37,math("S=\\{1/k:k=1,2,\\ldots\\}\\cup\\{2\\}"));
        if(!isolated)return "取 "+math("r=\\frac{6}{5\\cdot "+n+"}")+" 时，"+math("k="+k)+" 给出 "+math("0<1/k<r")+" 的见证。半径任意小时，选整数 "+math("k>1/r")+" 仍然可行。";
        return n===1?"当前邻域还含 "+math("1")+"，不足以隔离中心。缩小半径可把该点排除。":
          "当前 "+math("r\\le1")+"。其他点全都小于或等于 "+math("1")+"，离中心 "+math("2")+" 至少有 "+math("1")+" 的距离，邻域内只剩中心。";
      }));
  }

  models.set("u11-1-closure",model("闭包究竟补了哪些点？","上下两行分别显示同一实轴上的原集合与闭包；移动检验线比较同一位置。","测试点序号",1,8,2,(g,n)=>{
    const values=[-.25,0,.25,.75,1,1.25,1.5,1.75], a=values[n-1],X=t=>146+152*t;
    for (const [y,closed] of [[77,false],[157,true]]) {
      g.text(43,y+5,math(closed?"\\overline S":"S"));
      g.line(75,y,446,y,g.colors.muted);g.path([[X(0),y],[X(1),y]],g.colors.accent,4);
      marker(g,X(0),y,g.colors.accent,closed);marker(g,X(1),y,g.colors.accent,closed);
      marker(g,X(1.5),y,g.colors.accent,true);
    }
    g.line(X(a),40,X(a),180,g.colors.teal,true);
    g.text(260,220,math("a="+num(a)+",\\qquad S=(0,1)\\cup\\{3/2\\}"));
    if (a===0 || a===1) return "这个端点没有收入原集合，但每个邻域都与开区间相交，闭包把它补进来了。";
    if (a===1.5) return "这个点在原集合中且孤立。取闭包时它被保留。";
    return a>0 && a<1 ? "测试点本来就在开区间中，因此也在闭包中。":"该位置与原集合有正距离，存在邻域与它分离，取闭包后它仍在外面。";
  }));

  for (const [id,round,closed] of [
    ["u11-1-rectangle",false,false],["u11-1-closed-rectangle",false,true],
    ["u11-1-open-ball",true,false],["u11-1-closed-ball",true,true]
  ]) {
    const shape = round?"球":"矩形", title=(closed?"闭":"开")+shape;
    models.set(id,model("沿一条射线检验"+title+"的成员","测试点沿固定方向向外移动，观察它到达边界的确切位置。","位置参数（每格四分之一）",0,6,4,(g,n)=>{
      const t=n/4,cx=240,cy=120,scale=76;
      const vx=round?.8:1,vy=round?.6:.5, px=cx+scale*vx*t,py=cy-scale*vy*t;
      if(round) ellipse(g,cx,cy,scale,g.colors.accent,g.colors.pale,!closed);
      else{
        const pts=[[-1,-.5],[-1,.5],[1,.5],[1,-.5]].map(([x,y])=>[cx+scale*x,cy-scale*y]);
        const outline=g.path(pts,g.colors.accent,2,true,g.colors.pale);
        if(!closed)outline?.setAttribute("stroke-dasharray","5 4");
      }
      g.line(cx-110,cy,cx+138,cy,g.colors.muted);g.line(cx,cy+80,cx,cy-81,g.colors.muted);
      g.line(cx,cy,cx+scale*vx*1.5,cy-scale*vy*1.5,g.colors.teal,true);
      g.dot(px,py,g.colors.warn,4.7);
      g.text(260,221,math("t="+num(t)+",\\qquad p=("+num(vx*t)+","+num(vy*t)+")"));
      const test=round?"这里 "+math("p=t(4/5,3/5)")+"，所以 "+math("\\|p\\|=t")+"。":
        "这里 "+math("p=(t,t/2)")+"，矩形的横、纵坐标界限分别为 "+math("\\pm1")+" 和 "+math("\\pm1/2")+"。";
      return test+(n<4?"测试点在内部。":n===4?(closed?"边界允许等号，因此当前点仍在集合内。":"严格不等式在边界处失效，因此当前点不属于集合。"):"测试点已经超出集合。");
    }));
  }

  window.AtlasModels.byBook.analysis2 = (entry,chapter) => models.get(entry.id) || previous(entry,chapter);
})();

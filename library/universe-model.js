(() => {
  "use strict";
  const {domains,galaxies,cross,crossWhy,labels,studies,specials,relatedTopics,researchLinks:semanticResearchLinks=[]}=AtlasUniverseSemantics;
  const {info,courses,courseOf,levelOf,load,topic,catalogUrl,script}=AtlasBooks;
  const {canonical,routesFor,sourceRoute,formulas,excerpt,nodeType,lessonVersion,lessonUnits,labelAliases}=AtlasUniverseContent;
  const subjects=AtlasUniverseSubjects;
  const stages={primary:"小学",junior:"初中",senior:"高中",university:"本科",graduate_research:"研究生及后续研究"};
  const types={universe:"全景",domain:"领域",stage:"学段",subdomain:"分支",chapter:"章节",concept:"概念",
    theorem:"定理",property:"性质",formula:"公式",method:"方法",model:"模型",example:"实例",counterexample:"反例",
    idea:"数学思想",note:"数学札记",application:"应用",research_field:"研究领域",research_topic:"研究方向",interdisciplinary_topic:"跨领域主题"};
  const relationTypes={
    contains:["主要分类","taxonomy","none"],belongs_to:["另属分支","taxonomy","none"],specializes_into:["细分方向","taxonomy","none"],
    prerequisite_of:["先修","logic","one"],implies:["逻辑推出","logic","one"],equivalent_to:["等价表述","logic","both"],
    generalizes:["理论推广","general","one"],specializes:["特殊情形","general","one"],contradicts:["互斥","logic","both"],
    converse_of:["逆命题","logic","both"],shares_idea_with:["同一思想","idea","both"],uses_method_from:["使用方法","method","one"],
    extends:["延伸","general","one"],dual_to:["对偶","idea","both"],analogous_to:["类比","idea","both"],related_to:["知识关联","idea","both"],
    cited_in:["原文提及","citation","one"],co_cited_with:["同段共现","citation","none"],
    example_for:["示例","support","one"],counterexample_for:["反例","support","one"],
    research_foundation:["研究基础","research","one"],research_tool:["研究工具","research","one"],
    research_extension:["研究衔接","research","one"],research_application:["研究应用","research","one"],
    interdisciplinary_link:["跨领域联系","inter","both"]
  };
  const branchDomain={number:"algebra",algebra:"algebra",analysis:"analysis",geometry:"geometry",topology:"geometry",
    probability:"stochastic",statistics:"stochastic",logic:"logic",discrete:"discrete",dynamics:"applied",optimization:"applied",numerical:"computing"};
  const universityDomain={analysis:"analysis",linear:"algebra",abstract:"algebra",functional:"analysis",complex:"analysis",ode:"applied"};
  const schoolDomains=new Set(["algebra","analysis","geometry","stochastic","discrete","logic","computing"]);
  const applications=new Set(["p4a/speed-time-distance","analysis2/u12-least-squares","hx3/least-squares-school"]);
  const glossary=new Map(Object.entries(labels));
  const latin=text=>[...text.matchAll(/[\p{Script=Latin}][\p{Script=Latin}0-9–-]*(?: [\p{Script=Latin}][\p{Script=Latin}0-9–-]*)*/gu)].map(x=>x[0]);
  const naked=text=>String(text||"").replace(/\\\(([\s\S]*?)\\\)/g,"$1");
  const normalize=text=>naked(text).normalize("NFKD").toLowerCase().replace(/\p{Diacritic}/gu,"").replace(/[^\p{L}\p{N}*∞]+/gu,"");
  const words=text=>String(text).normalize("NFKC").trim().split(/\s+/).map(normalize).filter(Boolean);
  const rId=code=>"r:"+code;
  const xId=key=>key==="numerics-scientific"?rId("R14"):"x:"+key;
  const stageId=(domain,stage)=>"s:"+domain+":"+stage;
  const courseId=course=>"course:"+course;
  const isResearch=node=>node?.educationStage==="graduate_research";
  const subjectOverrides=new Map([
    ...subjects.sharedResearch.map(([id,,,parent])=>[id,parent]),
    ...subjects.newTopics.map(([id,,parent])=>[id,parent]),
    ...[...subjects.anchors,...subjects.lessonGroups].flatMap(([parent,ids])=>ids.map(id=>[canonical(id),canonical(parent)]))
  ]);
  const subjectOverview=new Set(subjects.overview.map(canonical));
  const analysisBranches=[
    ["real","实数理论","Real Number Theory","用顺序、切割与完备性建立实数系。",
      ["analysis1/analysis1-2-36","j7b/real-number","analysis1/analysis1-2-2","analysis1/analysis1-2-52",
        "analysis1/analysis1-2-3","analysis1/analysis1-2-54","analysis1/analysis1-2-4","analysis1/analysis1-2-6","analysis1/analysis1-2-39"]],
    ["limits","极限理论","Theory of Limits","从数列收敛和函数的 \\(\\varepsilon\\)–\\(\\delta\\) 定义出发，研究极限的判别与运算。",
      ["analysis1/analysis1-2-12","analysis1/analysis1-3-1","analysis1/analysis1-3-8","concept:analysis1/analysis1-3-8:left",
        "concept:analysis1/analysis1-3-8:right","analysis1/analysis1-3-9",
        "analysis1/analysis1-3-5","analysis1/analysis1-3-4","analysis2/d10-1-2","analysis2/d11-2-2","functional/metric-limit"]],
    ["continuity","连续性","Continuity","把局部极限和函数值联系起来，并考察复合、反函数与一致连续性。",
      ["analysis1/analysis1-3-1","analysis1/analysis1-3-11","analysis1/analysis1-3-13","analysis1/analysis1-3-17",
        "analysis1/analysis1-3-18","analysis2/t11-3-4","functional/metric-continuity"]],
    ["differentiation","微分学","Differential Calculus","通过导数、局部线性近似与泰勒展开研究函数的变化。",
      ["hx2/derivative-at-point","analysis1/analysis1-4-1","analysis1/analysis1-4-20","analysis1/analysis1-4-4",
        "analysis1/analysis1-5-14","analysis1/analysis1-5-15","analysis1/analysis1-5-38"]],
    ["integration","积分学","Integral Calculus","从区间上的累积量进入定积分、可积判据和变上限积分。",
      ["analysis1/analysis1-7-1","analysis1/analysis1-7-6","analysis1/analysis1-7-8","analysis1/analysis1-7-10",
        "analysis1/analysis1-7-18","analysis2/d13-1-1","analysis2/t13-3-2"]],
    ["series","级数理论","Theory of Series","研究无穷项的部分和、函数序列的一致收敛及幂级数。",
      ["analysis2/t9-1-1","analysis2/d~functionseries","analysis2/d10-1-2","analysis2/t10-2-1","analysis2/d~power",
        "analysis2/d~taylor","analysis2/u16-1-series","functional/hilbert-fourier-coefficient"]],
    ["multivariable","多元分析","Multivariable Analysis","从多元极限进入偏导数、全微分、隐函数与多重积分。",
      ["analysis2/d11-2-2","analysis2/d12-1-1","analysis2/d12-1-3","analysis2/t12-4-4",
        "analysis2/d13-1-1","analysis2/d13-1-2"]]
  ];
  const curriculumLinks=[
    ["p1a/bridge-ten","p1a/add-to-nine","uses_method_from","九加几用了凑十法。九距离十差一，先从另一个加数分出一，再加上余下的数。",false],
    ["p1a/bridge-ten","p1a/add-swapping","uses_method_from","先交换两个加数，再从较大的加数凑十。",false],
    ["p1a/bridge-ten","p1b/connecting-mental-and-written","extends","口算凑十和笔算从个位进一都把十个一换成一个十。",false],
    ["p1a/add-to-nine","p1b/think-add-to-subtract","uses_method_from","计算十四减九时，可反过来找九加几等于十四。",false],
    ["p1a/numbers-to-five","j7a/rational-numbers","extends","计数用到的自然数可以作为有理数看待，有理数还能表示负数和整数之比。",true],
    ["j7a/rational-numbers","j7b/real-number","extends","实数包含有理数和无理数，补足有理数无法表示的长度。",true],
    ["j7b/real-number","h2/complex-number","extends","把实数嵌入复数可以在更大的数系中讨论负数的平方根。",true],
    ["j8b/linear-function","analysis1/analysis1-3-1","extends","先熟悉函数图像，再用邻域和误差刻画任意函数在一点的行为。",true],
    ["analysis1/analysis1-3-1","analysis1/analysis1-3-11","prerequisite_of","一点处的连续性要求函数极限等于该点的函数值。",true],
    ["analysis1/analysis1-3-1","hx2/derivative-at-point","prerequisite_of","导数由差商的极限给出。高中课可先建立直觉，严谨论证会用到极限定义。",true],
    ["hx2/derivative-at-point","ode/initial-value","prerequisite_of","初值问题同时约束未知函数的导数与初始值。",true],
    ["hx1/space-vector","linear/lin-d-3-3-1","generalizes","空间向量是向量空间的具体例子，保留向量加法与数乘所满足的规则。",true],
    ["linear/lin-d-3-3-1","linear/lin-d-6-1-2","prerequisite_of","特征向量由向量空间上的线性变换定义。",true],
    ["linear/lin-d-6-1-2","functional/spectral-radius","extends","有限维的特征值提供谱半径的直觉。进入无限维算子时还要处理不对应特征值的谱点。",true],
    ["linear/lin-d-3-3-1","functional/normed-space","extends","向量空间给定范数后，可以讨论向量长度和收敛。",true],
    ["functional/inner-product","functional/hilbert-fourier-series","prerequisite_of","傅里叶系数用内积给出，并依靠正交分解。",true],
    ["abstract/abstract-def-1-9","abstract/abstract-def-1-31","prerequisite_of","群作用用群元素表示在一个集合上的一族相容变换。",true],
    ["j8b/pythagorean-theorem","hx1/coordinate-distance","uses_method_from","坐标距离公式可由直角分解和勾股定理得到。",true],
    ["h1/bisection-method","numerical/bisection","extends","将区间对分写成可复现的算法，并给出根近似值的误差界。",true],
    ["analysis1/analysis1-2-12","analysis1/analysis1-2-14","prerequisite_of","陈述唯一性之前需要数列极限的定义。",false],
    ["analysis1/analysis1-2-13","analysis1/analysis1-3-1","prerequisite_of","函数极限在去掉中心点的邻域内考察输入，函数在中心的值可以不参与。",false],
    ["analysis1/analysis1-3-8","concept:analysis1/analysis1-3-8:left","specializes","只允许输入从左侧趋近，得到左极限。",false],
    ["analysis1/analysis1-3-8","concept:analysis1/analysis1-3-8:right","specializes","只允许输入从右侧趋近，得到右极限。",false],
    ["analysis1/analysis1-3-11","analysis1/analysis1-3-30","extends","一致连续把误差控制统一到整个定义域，要求同一个距离阈值适用于任意两点。",false],
    ["analysis1/analysis1-3-11","functional/metric-continuity","generalizes","把自变量和值的绝对差分别换成两个空间的度量，就得到度量空间中连续映射的定义。",false],
    ["functional/metric","functional/metric-limit","prerequisite_of","度量给出点到候选极限的距离，用于检验尾项是否进入任意小的球。",false],
    ["analysis1/analysis1-3-28","numerical/bisection","uses_method_from","每一步保留一段端点函数值异号的区间，由介值性质保证其中仍含零点。",false],
    ["hx1/coordinate-distance","functional/euclidean-distance","generalizes","将坐标差的平方和从平面或空间推广到任意有限维。",false],
    ["functional/metric","functional/euclidean-distance","specializes","欧氏距离是满足度量公理的一种具体距离。",false],
    ["functional/metric","functional/contraction","prerequisite_of","压缩常数比较两个输入点的距离与对应两个像的距离。",false],
    ["functional/inner-product","functional/normed-space","uses_method_from","内积通过向量与自身的内积开平方诱导一个范数。一般范数空间也可以采用其他范数。",false],
    ["abstract/abstract-def-1-31","p3b/translation","specializes","平面的平移在复合下构成一个群，通过移动平面上的点给出群作用。",false],
    ["logic/equivalence-relation","number/congruence","specializes","固定正模数以后，同余关系满足自反、对称和传递三条公理。",false],
    ["hx3/conditional-probability","hx3/bayes-formula","prerequisite_of","贝叶斯公式通过条件概率的定义，将观察结果前后的概率联系起来。",false],
    ["hx3/total-probability","hx3/bayes-formula","uses_method_from","用全概率公式展开贝叶斯公式分母中的事件总概率。",false],
    ["statistics/random-sample","statistics/statistic","prerequisite_of","统计量是样本的函数，其计算式不能含未知参数。",false]
  ];
  const researchLinks=[
    ["course:logic","R01","research_foundation","命题、量词和推导规则是继续研究形式系统与证明的基础。"],
    ["course:abstract","R02","research_foundation","群、环与同态是研究多种代数结构的共同语言。"],
    ["course:number","R03","research_foundation","整除、同余和素数为更深入的算术问题提供起点。"],
    ["course:abstract","R04","research_tool","从交换环、理想到多项式零点，可以进入代数几何。"],
    ["course:analysis","R05","research_foundation","极限、收敛与积分是进入实分析的共同语言。"],
    ["course:complex","R05","research_foundation","全纯性和解析延拓是多种复分析方向的出发点。"],
    ["course:functional","R06","research_foundation","线性算子、范数和内积提供函数空间方法。"],
    ["course:analysis","R07","research_foundation","多元微分、积分与极限为理解偏微分方程和变分问题提供工具。"],
    ["course:analysis","R08","research_tool","多元微积分支撑切空间的局部计算和几何对象的微分。"],
    ["functional/metric-continuity","R09","research_foundation","度量空间提供连续性与邻域的直观模型，再研究一般拓扑空间。"],
    ["course:ode","R10","research_foundation","微分方程的流和解的稳定性可引出动力系统。"],
    ["ode/initial-value","R10","research_foundation","由不同初值产生的轨道可以用来研究平衡点、稳定性及长期行为。"],
    ["course:graph","R11","research_foundation","图的顶点、边与连通性可引向谱图、随机图和极值图论。"],
    ["course:probability","R12","research_foundation","随机变量和分布是理解随机过程的基础。"],
    ["course:statistics","R13","research_foundation","估计、检验和回归是多种统计研究问题的出发点。"],
    ["course:numerical","R14","research_foundation","逼近误差和稳定性为科学计算的算法分析提供基础。"],
    ["course:optimization","R15","research_foundation","凸性、可行域和最优性条件贯穿数学规划。"],
    ["ode/initial-value","R16","research_tool","状态方程与初值给出系统运动的数学表述，控制变量进一步改变其演化。"],
    ["course:combinatorics","R17","research_tool","图结构、计数与递推是分析离散算法的常用工具。"],
    ["functional/inner-product","R18","research_tool","复内积及其完备空间的理论在量子状态和算子的数学表述中使用。"],
    ["course:statistics","R19","research_application","估计和不确定性描述可用于跨学科实测数据的建模和比较。"],
    ["logic/equivalence-relation","R20","research_extension","条件辨析和反例构造可以作为研究数学概念形成与推理教学的对象。"],
    ["analysis1/analysis1-3-1","R05","research_foundation","精确区分量词和收敛，是学习实分析中多种收敛条件的起点。"],
    ["analysis1/analysis1-3-1","R06","research_tool","从逐点极限可进一步比较一致收敛、范数收敛与弱收敛。"],
    ["linear/lin-d-3-3-1","x:quantum-information","research_tool","复向量空间的内积与张量积进入量子态的表述。"],
    ["linear/lin-d-6-1-2","x:spectral-theory","research_foundation","有限维特征值问题提供算子谱研究的例子。"],
    ["functional/spectral-radius","x:spectral-theory","research_foundation","谱半径刻画谱离零点最远的距离，连接算子幂的增长。"],
    ["linear/lin-d-6-1-2","x:random-matrices","research_tool","用特征值及其分布研究随机矩阵。"],
    ["functional/hilbert-fourier-series","R06","research_foundation","函数的正交展开是傅里叶分析中的一个基本模型。"],
    ["functional/hilbert-fourier-series","@调和分析","research_foundation","正交展开提供傅里叶分析的一种入口，之后可研究更一般的频率分解。"],
    ["probability/markov-chain","@随机过程","research_extension","离散时间马尔可夫链是随时间演化的随机过程的一类。"],
    ["probability/central-limit","R12","research_foundation","经典中心极限定理给出许多独立项和的尺度极限。"],
    ["numerical/bisection","R14","research_tool","区间收缩展示了数值求根中的收敛保证与误差控制。"],
    ["abstract/abstract-def-1-31","x:geometric-groups","research_foundation","群作用将群元素的乘法与空间变换的复合联系起来。"],
    ["course:abstract","@表示论","research_foundation","将群等代数对象映入线性变换，可以研究其表示和分解。"]
  ];
  const pathNotes=[
    ["数系扩张",["p1a/numbers-to-five","j7a/rational-numbers","j7b/real-number","h2/complex-number"]],
    ["函数与变化",["j8b/linear-function","analysis1/analysis1-3-1","hx2/derivative-at-point","ode/initial-value",rId("R10")]],
    ["有限维谱与算子谱",["hx1/space-vector","linear/lin-d-3-3-1","linear/lin-d-6-1-2","functional/spectral-radius",xId("spectral-theory")]],
    ["从特征值进入随机矩阵",["hx1/space-vector","linear/lin-d-3-3-1","linear/lin-d-6-1-2",xId("random-matrices")]]
  ];
  const legacyTypes={"定义依赖":"prerequisite_of","定义使用":"prerequisite_of","前置":"prerequisite_of","一般化":"generalizes",
    "逆命题":"converse_of","相似思想":"analogous_to","数学应用":"uses_method_from","收纳原有对象":"extends","扩张":"extends"};
  const canonicalAliases=new Map([
    ["傅里叶变换","Fourier 变换"],["拓扑斯理论","Topos 理论"],["布朗运动","Brownian 运动"],["马尔可夫链","Markov 链"],
    ["李群","Lie 群"],["李代数","Lie 代数"],["调和分析与数论的联系","调和分析与数论"],["反问题","逆问题"],
    ["反演问题","逆问题"],["量子信息","量子信息与数学"],["复杂网络","数学与复杂网络"],["机器学习数学理论","数学与机器学习"]
  ]);
  const keyFor=name=>normalize(canonicalAliases.get(name)||name);
  const researchScopes=new Map([
    ["rt:全纯函数",["多复变量的全纯函数","Holomorphic Functions of Several Variables"]],
    ["rt:对偶空间",["拓扑向量空间的对偶空间","Continuous Dual Space"]]
  ]);

  function create({catalog=window.AtlasSkyCatalog||[],pages=window.AtlasKnowledgePages||[],
    citations=window.AtlasUniverseNetwork?.citations||[]}={}) {
    const nodes=new Map(),primary=new Map(),secondary=new Map(),edgeMap=new Map(),adjacent=new Map();
    const loads=new Map(),stageLoads=new Map(),readyStages=new Set(),researchNames=new Map();
    const parentIds=new Map(),versions=new Map(),units=new Map(),pagesById=new Map(),lessonContexts=new Map();
    const subjectParents=new Map(),subjectStages=new Map();
    const degree=new Map();
    let researchLoad=null;
    function add(node) {
      if(nodes.has(node.id))return nodes.get(node.id);
      const particle=!["universe","stage","chapter"].includes(node.nodeType);
      const entry={slug:node.id,aliases:[],status:"available",detailPageEnabled:false,taxonomyLevel:0,particle,...node};
      if(subjects.topicLabels[node.id])entry.subjectLabel=subjects.topicLabels[node.id];
      nodes.set(entry.id,entry);
      if(entry.primaryParentId)addChild(primary,entry.primaryParentId,entry.id);
      registerSubject(entry);
      return entry;
    }
    function registerSubject(node) {
      let parent=subjectOverrides.get(node.id);
      if(!parent&&node.lessonRoute) {
        const [,source,ordinal]=node.primaryParentId.split(":");
        const index=Number(ordinal)-(info[source]?.firstChapter??1);
        parent=subjects.chapters[source]?.[index];
      }
      if(!parent&&node.researchLevel) {
        parent=node.primaryParentId.startsWith("s:")?"d:"+node.domain:node.primaryParentId;
      }
      if(!parent||canonical(parent)===node.id)return;
      parent=canonical(parent);
      subjectParents.set(node.id,parent);
      if(parent!==node.primaryParentId)addChild(secondary,parent,node.id);
      recordSubjectStages(node);
    }
    function recordSubjectStages(node) {
      const educationStages=node.educationStages||[node.educationStage];
      const seen=new Set([node.id]);
      for(let id=subjectParents.get(node.id);id&&!seen.has(id);id=subjectParents.get(id)||subjectOverrides.get(id)) {
        seen.add(id);
        if(!subjectStages.has(id))subjectStages.set(id,new Set());
        for(const stage of educationStages)if(stage)subjectStages.get(id).add(stage);
      }
    }
    function addChild(map,parent,id) {
      if(parent===id)return;
      if(!map.has(parent))map.set(parent,new Set());
      map.get(parent).add(id);
      if(map===primary||map===secondary) {
        if(!parentIds.has(id))parentIds.set(id,new Set());
        parentIds.get(id).add(parent);
      }
    }
    function edge(source,target,relationType,description,extra={}) {
      source=canonical(source);target=canonical(target);
      if(source===target)return;
      const [label,family,direction]=relationTypes[relationType];
      const id=(direction==="both"?[source,target].sort():[source,target]).join("→")+"#"+relationType;
      if(edgeMap.has(id)) {
        const record=edgeMap.get(id);
        if(description&&!record.descriptions.includes(description))record.descriptions.push(description);
        if(extra.pathRole)record.pathRole=true;
        return record;
      }
      const record={id,source,target,relationType,description,descriptions:description?[description]:[],label,family,direction,...extra};
      edgeMap.set(id,record);
      addChild(adjacent,source,id);addChild(adjacent,target,id);
      degree.set(source,(degree.get(source)||0)+1);degree.set(target,(degree.get(target)||0)+1);
      return record;
    }
    add({id:"math",name:"数学",nameEn:"Mathematics",nodeType:"universe",descriptionShort:"选择一个领域展开其学段与研究分支，或通过搜索直接定位一个知识点。"});
    for(const [id,name,nameEn,attribute,descriptionShort] of domains) {
      add({id:"d:"+id,name,nameEn:id==="analysis"?"Mathematical Analysis":nameEn,attribute,
        descriptionShort:id==="analysis"?"研究实数、函数、极限、连续、微分和积分等核心理论。":descriptionShort,
        domain:id,nodeType:"domain",taxonomyLevel:1,primaryParentId:"math"});
    }
    function addStage(domain,educationStage) {
      const id=stageId(domain,educationStage);
      return add({id,name:stages[educationStage],nodeType:"stage",taxonomyLevel:2,domain,educationStage,
        status:educationStage==="graduate_research"?"planned":"available",primaryParentId:"d:"+domain});
    }
    for(const domain of schoolDomains)for(const stage of ["primary","junior","senior","university"])addStage(domain,stage);
    const branchMembers=new Map();
    for(const [key,name,nameEn,descriptionShort,members] of analysisBranches) {
      const id="b:analysis:"+key;
      add({id,name,nameEn,descriptionShort,domain:"analysis",educationStage:"university",
        nodeType:"subdomain",taxonomyLevel:3,primaryParentId:stageId("analysis","university")});
      branchMembers.set(id,[...new Set(members.map(canonical))]);
    }
    const analysisBranchIds=[...branchMembers.keys()];
    for(const [id,course] of Object.entries(courses)) {
      if(levelOf(id)!=="university")continue;
      const domain=universityDomain[id]||branchDomain[info[course.sources[0]].direction]||"applied";
      const educationStage="university";
      add({id:courseId(id),name:course.name,domain,educationStage,subdomain:course.name,nodeType:"subdomain",taxonomyLevel:3,
        primaryParentId:addStage(domain,educationStage).id,sourceCourse:id,catalogHref:catalogUrl(educationStage,id)});
    }
    for(const [id,name,nameEn,parentId,educationStages,descriptionShort] of subjects.sharedResearch) {
      const parent=nodes.get(parentId),domain=parent.domain;
      const researchCategory=id.startsWith("r:")?id.slice(2):null;
      const researchLevel=researchCategory?1:2;
      const [,aliases=[]]=glossary.get(name)||[];
      add({id,name,nameEn,domain,primaryParentId:parentId,nodeType:"subdomain",taxonomyLevel:parent.taxonomyLevel+1,
        researchLevel,subjectRoot:true,researchCategory,educationStages:[...educationStages,"graduate_research"],descriptionShort,aliases});
      if(researchCategory)addChild(secondary,addStage(domain,"graduate_research").id,id);
      researchNames.set(keyFor(name),id);
    }
    for(const [id,name,parentId,educationStages,definition] of subjects.newTopics) {
      const parent=nodes.get(parentId);
      add({id,name,domain:parent.domain,primaryParentId:parentId,educationStages,definition,descriptionShort:definition,
        nodeType:definition?"concept":"subdomain",taxonomyLevel:parent.taxonomyLevel+1});
    }
    for(const [code,[domain,nameEn,descriptionShort]] of Object.entries(galaxies)) {
      const educationStage="graduate_research";
      add({id:rId(code),name:code,nameEn,domain,educationStage,nodeType:"research_field",status:"planned",researchLevel:1,
        taxonomyLevel:3,primaryParentId:addStage(domain,educationStage).id,descriptionShort,researchCategory:code});
    }
    const crossGallery="r:cross";
    add({id:crossGallery,name:"跨领域研究主题",nameEn:"Interdisciplinary Research",nodeType:"research_field",domain:"interdisciplinary",
      educationStage:"graduate_research",status:"planned",taxonomyLevel:3,researchLevel:1,
      descriptionShort:"从同一主题进入不同研究领域，查看各自的研究工具与问题。",
      primaryParentId:addStage("interdisciplinary","graduate_research").id});
    for(const [parent,id] of subjects.crossMemberships)addChild(secondary,canonical(parent),canonical(id));
    for(const [source,target,kind,why,pathRole] of subjects.links)edge(source,target,kind,why,{pathRole,confidence:"curated"});

    function registerUnit(unit,domain,educationStage) {
      units.set(unit.id,unit);
      add({id:unit.id,name:unit.name,nodeType:unit.nodeType,domain,educationStage,primaryParentId:canonical(unit.parent),
        lessonHref:unit.href,descriptionShort:excerpt(unit.text),contentUnit:true,taxonomyLevel:6});
      if(unit.nodeType==="example"||unit.nodeType==="counterexample") {
        edge(unit.id,unit.parent,unit.nodeType==="example"?"example_for":"counterexample_for",unit.text,{confidence:"source"});
      }
    }
    for(const page of pages) {
      const id=canonical(page.id);
      if(!pagesById.has(id))pagesById.set(id,[]);
      pagesById.get(id).push(page);
      if(page.parent) {
        add({id,name:page.title,nodeType:page.kind==="定义"?"concept":"theorem",domain:"analysis",
          educationStage:"university",primaryParentId:page.parent,lessonHref:page.href,
          descriptionShort:excerpt(page.statements[0]),entryKind:page.kind,taxonomyLevel:5});
        for(const [target,kind,why] of page.relations||[])edge(id,target,kind,why);
      }
      for(const unit of page.units)registerUnit(unit,"analysis","university");
    }

    function applyContexts(node) {
      const readings=lessonContexts.get(node.id)||[];
      node.educationStages=[...new Set([node.educationStage,...(node.educationStages||[]),...readings.map(item=>item.educationStage)])];
      node.otherDomains=[...new Set([...(node.otherDomains||[]),...readings.flatMap(item=>[item.domain,...item.otherDomains])])].filter(key=>key!==node.domain);
      node.aliases=[...new Set([...(node.aliases||[]),...readings.flatMap(item=>[item.name,...item.aliases])])].filter(name=>name!==node.name);
      recordSubjectStages(node);
    }
    // The panorama indexes identity and display metadata. Text is read from the original course shards.
    for(const [domain,chapters] of catalog)for(const [chapterId,name,stage,members,owner] of chapters) {
      const [,source,chapter]=chapterId.split(":"),course=courseOf(source);
      if(!nodes.has(owner))addStage(domain,stage);
      add({id:chapterId,name,domain,educationStage:stage,nodeType:"chapter",primaryParentId:owner,
        courseName:courses[course].name,catalogHref:catalogUrl(stage,course,chapter),taxonomyLevel:4});
      for(const [id,title,type,nameEn,short,domains,stages,aliases,entryKind] of members) {
        add({id,name:title,nodeType:type,nameEn,descriptionShort:short,otherDomains:domains,educationStage:stage,
          educationStages:stages,aliases:aliases||[],entryKind,domain,primaryParentId:chapterId,subdomain:name,
          courseName:courses[course].name,detailPageEnabled:true,lessonRoute:id,lessonHref:topic(source,{id:id.split("/")[1]}),taxonomyLevel:5});
      }
    }

    for(const {title,summary,ids} of AtlasStudyNetwork.trails) {
      const id="idea:"+title;
      const subject=AtlasStudyNetwork.nodes.get(ids[0])?.subject,domain=branchDomain[subject]||"interdisciplinary";
      add({id,name:title,nodeType:"idea",domain,descriptionShort:summary,primaryParentId:"d:"+domain,
        lessonHref:"explore.html#network",taxonomyLevel:3});
      for(const target of ids)edge(id,target,"shares_idea_with",summary);
    }

    function levelFromSource(source){return levelOf(courseOf(source));}
    function loadSource(source) {
      if(!Object.hasOwn(info,source))return Promise.reject(new Error("教材不存在"));
      if(loads.has(source))return loads.get(source);
      const request=load(source).then(book=>{
        const educationStage=levelFromSource(source),university=educationStage==="university";
        const course=courseOf(source),courseNode=nodes.get(courseId(course));
        for(const [chapterIndex,chapter] of book.chapters.entries()) {
          const count=new Map();
          const chapterTags=chapter.entries.map(entry=>AtlasBranches.forLesson(source,entry,chapterIndex));
          for(const tags of chapterTags) {
            for(const [i,tag] of tags.entries()) {
              const domain=branchDomain[tag];
              if(domain)count.set(domain,(count.get(domain)||0)+(i===0?3:1));
            }
          }
          const domainsByWeight=[...count.keys()].sort((a,b)=>count.get(b)-count.get(a));
          const home=courseNode?.domain;
          const metricChapter=university&&/度量空间|距离空间/.test(chapter.title);
          const geometryChapter=university&&/点集|度量空间|空间解析几何|流形|拓扑|向量分析/.test(chapter.title)&&
            domainsByWeight.includes("geometry");
          const domain=(geometryChapter?"geometry":home)||domainsByWeight[0]||"algebra";
          const parent=home===domain?courseNode:addStage(domain,educationStage);
          const number=chapterIndex+(info[source].firstChapter??1),chapterId="ch:"+source+":"+number;
          const label=university?chapter.title:courses[course].name+" · "+chapter.title;
          add({id:chapterId,name:label,domain,educationStage,nodeType:"chapter",taxonomyLevel:university&&home===domain?4:3,
            primaryParentId:parent.id,subdomain:chapter.title,catalogHref:catalogUrl(educationStage,course,number),courseName:courses[course].name});
          for(const [i,entry] of chapter.entries.entries()) {
            const route=source+"/"+entry.id,id=canonical(route);
            const [nameEn,aliases]=studies[route]||["",latin(entry.title)];
            const tags=chapterTags[i],additional=tags.map(tag=>branchDomain[tag]).filter(Boolean);
            if(metricChapter)additional.push("geometry");
            const otherDomains=[...new Set(additional)];
            const version=lessonVersion(source,entry,chapter.title);
            versions.set(route,version);
            if(!lessonContexts.has(id))lessonContexts.set(id,[]);
            lessonContexts.get(id).push({educationStage,domain,otherDomains,aliases,name:entry.title});
            if(id===route) {
              const indexed=nodes.get(id),record={id,name:entry.title,nameEn:nameEn||indexed?.nameEn,aliases:[...aliases,...(labelAliases.get(id)||[]),...(indexed?.aliases||[])],
                nodeType:nodeType(entry,applications.has(id)),domain,otherDomains:[...otherDomains,...(indexed?.otherDomains||[])],
                educationStage,subdomain:chapter.title,taxonomyLevel:university&&home===domain?5:4,primaryParentId:chapterId,
                sourceCourse:course,courseName:courses[course].name,descriptionShort:excerpt(version.statement),entryKind:entry.kind,
                detailPageEnabled:true,lessonHref:version.href,lessonRoute:route,tags};
              Object.assign(add(record),record);
              if(indexed)registerSubject(indexed);
            }else addChild(secondary,chapterId,id);
            if(nodes.has(id))applyContexts(nodes.get(id));
            for(const unit of lessonUnits(version))registerUnit(unit,domain,educationStage);
            for(const related of entry.relatedIds||[])edge(id,source+"/"+related,"related_to","原课关联条目。");
            for(const facet of otherDomains)if(facet!==domain) {
              const key="g:"+facet+":"+source+":"+number;
              add({id:key,name:courses[course].name+" · "+chapter.title,domain:facet,educationStage,
                nodeType:"chapter",taxonomyLevel:3,primaryParentId:addStage(facet,educationStage).id,
                subdomain:chapter.title,courseName:courses[course].name,catalogHref:catalogUrl(educationStage,course,number),
                descriptionShort:"这里显示该章与「"+domains.find(([d])=>d===facet)[1]+"」相关的知识点。"});
              addChild(secondary,key,id);
            }
          }
        }
      }).catch(error=>{loads.delete(source);throw error;});
      loads.set(source,request);
      return request;
    }
    async function batches(keys,task) {
      for(let start=0;start<keys.length;start+=4)await Promise.all(keys.slice(start,start+4).map(task));
    }
    function loadStage(stage) {
      if(stage==="graduate_research")return loadResearch();
      if(!stageLoads.has(stage)) {
        const keys=Object.keys(info).filter(source=>levelFromSource(source)===stage);
        stageLoads.set(stage,batches(keys,loadSource).then(()=>readyStages.add(stage))
          .catch(error=>{stageLoads.delete(stage);throw error;}));
      }
      return stageLoads.get(stage);
    }
    const fallbackResearch=(terms,name)=>terms?.length?"这一分支包含"+terms.slice(0,3).map(term=>"「"+term+"」").join("、")+"等方向。":"所属研究分支为「"+name+"」。";
    function assembleResearch() {
      const catalog=window.AtlasResearchCatalog;
      const crossByName=new Map(cross.map(item=>[keyFor(item[1]),item]));
      for(const [code,name] of catalog) {
        nodes.get(rId(code)).name=name;
        researchNames.set(keyFor(name),rId(code));
      }
      function register(name,parentId,kind,level,descriptionShort="",forcedId) {
        const parent=nodes.get(parentId),key=keyFor(name);
        const theme=crossByName.get(key);
        const scope=level>2&&["存在性与唯一性","稳定性","特征值估计","奇性传播","参数估计"].includes(name)?parentId+":"+key:key;
        const existing=researchNames.get(scope);
        const original=forcedId||(theme?xId(theme[0]):"rt:"+scope);
        const id=existing||canonical(original);
        const [nameEn,aliases,description]=glossary.get(name)||["",latin(name),null];
        if(id!==original&&nodes.get(id)?.lessonRoute) {
          const node=nodes.get(id);
          node.researchContexts??=[];
          if(!node.researchContexts.some(context=>context.parentId===parentId))node.researchContexts.push({
            parentId,name,description:description||descriptionShort
          });
          if(nameEn&&!node.nameEn)node.nameEn=nameEn;
          node.aliases=[...new Set([...node.aliases,name,...aliases])].filter(alias=>alias!==node.name);
          researchNames.set(scope,id);
          addChild(secondary,parentId,id);
          return id;
        }
        if(existing) {
          if(nodes.get(id).primaryParentId!==parentId)addChild(secondary,parentId,id);
          return existing;
        }
        const scoped=researchScopes.get(id);
        const node=add({id,name:scoped?.[0]||theme?.[1]||canonicalAliases.get(name)||name,nameEn:scoped?.[1]||theme?.[2]||nameEn,
          aliases:[...new Set([name,...aliases,...(theme?.[4]||[])])],descriptionShort:theme?.[3]||description||descriptionShort,
          domain:parent.domain,attribute:theme?"跨学科研究":null,educationStage:"graduate_research",researchLevel:level,status:"planned",
          researchCategory:parent.researchCategory,subdomain:parent.name,taxonomyLevel:parent.taxonomyLevel+1,
          nodeType:theme?"interdisciplinary_topic":kind,primaryParentId:parentId});
        researchNames.set(scope,id);
        if(scoped?.[0])researchNames.set(keyFor(scoped[0]),id);
        return node.id;
      }
      for(const [code,,groups] of catalog)for(const [name,terms] of groups)register(name,rId(code),"research_field",2,fallbackResearch(terms,name));
      for(const [code,,groups] of catalog)for(const [name,terms] of groups) {
        const parent=researchNames.get(keyFor(name))||rId(code);
        for(const term of terms)register(term,parent,"research_topic",3,fallbackResearch(null,name));
      }
      for(const [key,name,nameEn,descriptionShort,aliases,links] of cross) {
        const id=register(name,crossGallery,"interdisciplinary_topic",3,descriptionShort,xId(key)),node=nodes.get(id);
        node.crossTheme=true;node.nameEn=nameEn;node.aliases=[...new Set([...node.aliases,...aliases])];
        if(node.primaryParentId!==crossGallery)addChild(secondary,crossGallery,id);
        for(const [i,code] of links.entries())edge(id,rId(code),"interdisciplinary_link",crossWhy[key][i],{confidence:"curated"});
      }
      for(const [parent,name,nameEn,description] of specials) {
        const id=researchNames.get(keyFor(parent));
        if(!id)throw new Error("未登记的研究主题 "+parent);
        const leaf=register(name,id,"research_topic",4,description);
        nodes.get(leaf).nameEn=nameEn;
      }
      for(const [from,to,why] of relatedTopics) {
        const source=researchNames.get(keyFor(from)),target=researchNames.get(keyFor(to));
        if(!source||!target)throw new Error("未登记的研究关联 "+from+" / "+to);
        edge(source,target,"interdisciplinary_link",why);
      }
      for(const [source,to,kind,why] of [...researchLinks,...semanticResearchLinks]) {
        const target=/^R\d{2}$/.test(to)?rId(to):to.startsWith("@")?researchNames.get(keyFor(to.slice(1))):to;
        if(!nodes.has(target))throw new Error("未登记的研究衔接 "+to);
        edge(source,target,kind,why,{pathRole:true,confidence:"curated"});
      }
      readyStages.add("graduate_research");
    }
    function loadResearch() {
      if(!researchLoad)researchLoad=(window.AtlasResearchCatalog?Promise.resolve():script("library/universe-catalog.js"))
        .then(assembleResearch).catch(error=>{researchLoad=null;throw error;});
      return researchLoad;
    }
    for(const [source,target,kind,why,pathRole] of curriculumLinks)edge(source,target,kind,why,{pathRole,confidence:"curated"});
    for(const [target,why] of [
      ["rt:泛函分析","从距离、收敛和完备性过渡到函数空间与算子。"],
      ["rt:调和分析","通过函数展开、积分和频率分解研究函数的结构。"],
      ["x:geometric-analysis","微分、积分及变分方法可用于研究曲率与几何方程。"],
      ["r:R07","多元微分和积分为空间与时间上的方程提供基本语言。"]
    ])edge("d:analysis",target,"research_extension",why,{confidence:"curated"});
    for(const [target,why] of [
      ["rt:泛函分析","范数收敛和弱收敛将极限的讨论从数值与函数值扩展到函数空间。"],
      ["rt:调和分析","函数列与傅里叶级数的收敛方式决定了展开在何种意义下逼近原函数。"],
      ["r:R07","极限方法用于研究近似解是否收敛，以及相应估计能否传递到解。"]
    ])edge("b:analysis:limits",target,"research_extension",why,{confidence:"curated"});
    for(const [target,kind,why] of [
      ["analysis1/analysis1-3-5","prerequisite_of","先给出函数极限，才能陈述其四则运算规则。"],
      ["analysis1/analysis1-3-4","prerequisite_of","夹逼定理比较三个函数在同一点附近的极限。"],
      ["analysis2/d10-1-2","extends","一致收敛要求误差控制同时适用于定义域内的各点。"],
      ["analysis2/d11-2-2","generalizes","把输入从一维实数换为多元点，并用距离表达趋近。"],
      ["functional/metric-limit","analogous_to","度量空间中的点列收敛也用任意正误差下的距离控制表达。"]
    ])edge("analysis1/analysis1-3-1",target,kind,why,{confidence:"curated"});
    for(const {from,to,kind,why} of AtlasStudyNetwork.edges) {
      const relationType=legacyTypes[kind]||"related_to";
      edge(kind==="定义依赖"?to:from,kind==="定义依赖"?from:to,relationType,why,{label:kind});
    }
    for(const lesson of Object.values(window.AtlasStudyData.byRoute))for(const [label,id,name] of lesson.relations||[]) {
      const prior=/前置|数学基础/.test(label),kind=prior?"prerequisite_of":label==="逆命题"?"converse_of":
        label==="同一思想"?"shares_idea_with":"related_to";
      edge(prior?id:lesson.route,prior?lesson.route:id,kind,label+" · "+name,{label});
    }
    for(const [source,target,kind,count,witnesses] of citations) {
      const why=kind==="cited_in"?"这条知识的名称出现在另一条知识的原文里。":"这两条知识的名称出现在同一段原文里。";
      edge(source,target,kind,why,{count,witnesses,confidence:"source"});
    }

    const children=id=>{
      id=canonical(id);
      const combined=[...new Set([...(primary.get(id)||[]),...(secondary.get(id)||[])])];
      if(id.startsWith("d:")||subjectParents.has(id)) {
        const featured=branchMembers.get(id)||[];
        const priority=child=>{
          const index=featured.indexOf(child);
          if(index>=0)return 3+featured.length-index;
          const node=nodes.get(child);
          if(node?.nodeType==="stage"&&node.primaryParentId===id)return 3;
          if(subjectOverrides.get(child)===id||node?.nodeType==="chapter"&&node.primaryParentId===id||
            node?.researchContexts?.some(context=>context.parentId===id))return 2;
          return node?.contentUnit||subjectParents.get(child)===id?1:0;
        };
        combined.sort((a,b)=>priority(b)-priority(a));
      }
      return combined.map(key=>nodes.get(key)).filter(node=>node&&(node.nodeType!=="stage"||!readyStages.has(node.educationStage)||
        primary.has(node.id)||secondary.has(node.id)));
    };
    const knownChildren=node=>!!node&&(branchMembers.has(node.id)||children(node.id).length>0||node.nodeType==="stage"&&!readyStages.has(node.educationStage)||
      node.lessonRoute&&routesFor(node.id).some(route=>!versions.has(route))||
      node.sourceCourse&&node.nodeType==="subdomain"&&courses[node.sourceCourse].sources.some(source=>!loads.has(source))||
      node.researchLevel===1&&!readyStages.has("graduate_research"));
    async function prepare(id) {
      id=canonical(id);
      let node=nodes.get(id);
      if(!node&&id.includes("/")) {
        const source=sourceRoute(id).split("/")[0];
        if(Object.hasOwn(info,source))await loadSource(source);
      } else if(!node&&/^(r:|rt:|x:)/.test(id))await loadResearch();
      else if(!node&&/^(ch:|g:)/.test(id)) {
        const source=id.split(":")[id.startsWith("g:")?2:1];
        if(Object.hasOwn(info,source))await loadSource(source);
      }
      node=nodes.get(id);
      return node||null;
    }
    async function expand(id) {
      id=canonical(id);
      const node=await prepare(id);
      if(node?.nodeType==="stage")await loadStage(node.educationStage);
      if(node?.lessonRoute)await batches([...new Set(routesFor(id).map(route=>route.split("/")[0]))],loadSource);
      if(node?.nodeType==="subdomain"&&node.sourceCourse)await batches(courses[node.sourceCourse].sources,loadSource);
      if(node?.researchLevel===1||node?.subjectRoot)await loadResearch();
      if(branchMembers.has(id)) {
        const members=branchMembers.get(id);
        await batches([...new Set(members.map(member=>sourceRoute(member).split("/")[0]).filter(key=>Object.hasOwn(info,key)))],loadSource);
        for(const member of members)if(nodes.has(member))addChild(secondary,id,member);
      }
      return children(id);
    }
    function branchChildren(id) {
      id=canonical(id);
      return id==="d:analysis"?analysisBranchIds.map(key=>nodes.get(key)):children(id);
    }
    async function branches(id) {
      return canonical(id)==="d:analysis"?branchChildren(id):expand(id);
    }
    function ancestry(id) {
      const path=[];
      for(let node=nodes.get(canonical(id));node;node=nodes.get(node.primaryParentId))path.unshift(node);
      return path;
    }
    function subjectPath(id) {
      id=canonical(id);
      const path=[],seen=new Set();
      for(let node=nodes.get(id);node&&!seen.has(node.id);) {
        path.unshift(node);seen.add(node.id);
        if(node.nodeType==="domain")return path.length>1?path:[];
        const sourceBacked=node.contentUnit||node.id.startsWith("page:");
        node=nodes.get(subjectParents.get(node.id)||(sourceBacked?node.primaryParentId:null));
      }
      return [];
    }
    function relations(id) {
      return [...(adjacent.get(canonical(id))||[])].map(key=>edgeMap.get(key));
    }
    function knowledge(id) {
      id=canonical(id);
      const node=nodes.get(id);
      if(!node)return null;
      const readings=routesFor(id).map(route=>versions.get(route)).filter(Boolean);
      const pages=pagesById.get(id)||[];
      const unit=units.get(id);
      const links=relations(id);
      const supporting=pages.flatMap(page=>page.units);
      const statements=readings.flatMap(row=>[row.statement,row.originalStatement,row.definition]);
      statements.push(...pages.flatMap(page=>page.statements),unit?.text,node.definition);
      const definition=readings.find(row=>row.definition)?.definition||pages.find(page=>page.kind==="定义")?.statements[0]||
        unit?.definition||node.definition;
      return {id,name:node.name,nameEn:node.nameEn,nodeType:node.nodeType,stage:node.educationStage,domain:node.domain,subdomain:node.subdomain,
        parentIds:[...(parentIds.get(id)||[])],definition,definitionLatex:formulas(statements),
        conditions:[...new Set([...readings.flatMap(row=>row.conditions),...pages.flatMap(page=>page.conditions||[])])],
        symbolExplanation:readings.flatMap(row=>row.notation),
        examples:[...readings.flatMap(row=>row.examples),...supporting.filter(item=>item.nodeType==="example").map(item=>item.text)],
        counterexamples:[...readings.flatMap(row=>row.counterexamples),...supporting.filter(item=>item.nodeType==="counterexample").map(item=>item.text)],
        prerequisites:links.filter(edge=>edge.relationType==="prerequisite_of"&&edge.target===id).map(edge=>edge.source),
        successors:links.filter(edge=>edge.relationType==="prerequisite_of"&&edge.source===id).map(edge=>edge.target),
        relatedConcepts:[...new Set(links.map(edge=>edge.source===id?edge.target:edge.source))],
        theorems:[...new Set(links.map(edge=>edge.source===id?edge.target:edge.source).filter(key=>nodes.get(key)?.nodeType==="theorem"))],
        researchRelations:links.filter(edge=>edge.family==="research"),researchContexts:node.researchContexts||[],
        references:[...readings.map(row=>row.href),...pages.map(page=>page.href)],readings,pages,unit,
        status:node.status,lessonHref:node.lessonHref};
    }
    async function prepareKnowledge(id) {
      const node=await prepare(id);
      if(node?.lessonRoute)await batches([...new Set(routesFor(node.id).map(route=>route.split("/")[0]))],loadSource);
      return knowledge(id);
    }
    function predicate(node,filters={}) {
      const {stage,domain,type,attribute,research=true}=filters;
      if(!node)return false;
      if(!research&&isResearch(node))return false;
      if(stage&&node.educationStage!==stage&&!node.educationStages?.includes(stage)&&
        !(stage==="graduate_research"&&research&&node.researchContexts?.length))return false;
      if(domain&&node.domain!==domain&&!node.otherDomains?.includes(domain))return false;
      if(type&&node.nodeType!==type&&!(type==="research_topic"&&node.crossTheme))return false;
      return !attribute||attributeOf(node)===attribute;
    }
    const attributeOf=node=>node.attribute||domains.find(([key])=>key===node.domain)?.[3]||"";
    const describes=node=>node.descriptionShort||"";
    function search(text,filters={}) {
      const tokens=words(text),query=normalize(text);
      return [...nodes.values()].filter(node=>predicate(node,filters)).flatMap(node=>{
        if(node.nodeType==="stage"&&readyStages.has(node.educationStage)&&!children(node.id).length)return [];
        const name=normalize(node.name),english=normalize(node.nameEn),aliases=[node.subjectLabel,...node.aliases].map(normalize);
        const title=[name,english,...aliases],context=[node.id,node.courseName,node.subdomain,...(node.tags||[])].map(normalize);
        if(tokens.length&&!tokens.every(token=>[...title,...context].some(value=>value.includes(token))))return [];
        const score=title.some(value=>value===query)?110:name.startsWith(query)||english.startsWith(query)?75:
          title.some(value=>value.startsWith(query))?65:title.some(value=>value.includes(query))?50:10;
        return [{node,score:score+Math.min(degree.get(node.id)||0,8)}];
      }).sort((a,b)=>b.score-a.score||a.node.name.length-b.node.name.length||a.node.name.localeCompare(b.node.name,"zh-Hans")).map(x=>x.node);
    }
    async function prepareSearch(filters={}) {
      const stagesToLoad=filters.stage?[filters.stage]:Object.keys(stages);
      for(const stage of stagesToLoad)if(stage!=="graduate_research"||filters.research!==false)await loadStage(stage);
    }
    const other=(record,id)=>record.source===id?record.target:record.source;
    async function prepareRelations(id,depth=1,research=true) {
      if(research)await loadResearch();
      let batch=[id];const seen=new Set(batch);
      for(let i=0;i<depth;i++) {
        const next=[];
        for(const from of batch)for(const record of relations(from)) {
          const neighbor=other(record,from);
          if(seen.has(neighbor)||!research&&/^(r:|rt:|x:)/.test(neighbor))continue;
          seen.add(neighbor);next.push(neighbor);
        }
        batch=next.slice(0,48);
        await batches(batch,prepare);
      }
    }
    function paths(start,end) {
      start=canonical(start);end=canonical(end);
      if(start===end||!nodes.has(start)||!nodes.has(end))return [];
      const results=[],signatures=new Set();
      function record(ids,title,steps) {
        const signature=ids.join("→");
        if(signatures.has(signature)||!steps.every(Boolean))return;
        signatures.add(signature);results.push({ids,title,steps,research:steps.some(step=>step.family==="research")||ids.some(id=>isResearch(nodes.get(id)))});
      }
      for(const [title,raw] of pathNotes) {
        const list=raw.map(canonical);
        const i=list.indexOf(start),j=list.indexOf(end);
        if(i>=0&&j>i) {
          const ids=list.slice(i,j+1);
          record(ids,title,ids.slice(0,-1).map((id,index)=>relations(id).find(edge=>edge.pathRole&&edge.source===id&&edge.target===ids[index+1])));
        }
      }
      // Limit automatic discovery to reviewed directional teaching or research steps.
      // Give extensions a higher cost than foundation steps and keep off-topic graph edges out.
      const queue=[{ids:[start],steps:[],cost:0}];
      let visits=0;
      while(queue.length&&visits++<160&&results.length<3) {
        queue.sort((a,b)=>a.cost-b.cost);
        const next=queue.shift(),tail=next.ids.at(-1);
        if(tail===end){record(next.ids,"经教学关联衔接",next.steps);continue;}
        if(next.ids.length>=9)continue;
        for(const record of relations(tail)) {
          if(!record.pathRole||record.source!==tail||next.ids.includes(record.target)||!nodes.has(record.target))continue;
          const cost=record.relationType==="prerequisite_of"?1:record.relationType==="research_tool"?3:2;
          queue.push({ids:[...next.ids,record.target],steps:[...next.steps,record],cost:next.cost+cost});
        }
      }
      return results;
    }
    return {nodes,edgeMap,stages,types,relationTypes,domains,children,branchChildren,knownChildren,prepare,expand,branches,loadStage,loadResearch,prepareSearch,
      ancestry,subjectPath,subjectOverview,prepareRelations,relations,search,predicate,attributeOf,describes,other,paths,isResearch,crossGallery,
      hasSubjectStage:(id,stage)=>subjectStages.get(id)?.has(stage)||false,
      canonical,knowledge,prepareKnowledge,parentIds,versions,units,branchMembers,
      branchSize:id=>new Set([...(branchMembers.get(id)||[]),...children(id).map(node=>node.id)]).size,
      branchMemberIds:new Set([...branchMembers.values()].flat()),
      isPrimaryChild:(parent,id)=>nodes.get(id)?.primaryParentId===parent};
  }
  window.AtlasUniverseModel={create,normalize};
})();

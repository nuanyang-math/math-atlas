(() => {
  "use strict";
  window.AtlasResearchShards = window.AtlasResearchShards || {};
  window.AtlasResearchShards.R20 = {
    galaxy: "R20",
    entries: {
      "数学教育、历史与哲学研究": {
        en: "Mathematics Education, History and Philosophy",
        msc: "97-XX / 01-XX / 00A30",
        summary: "从认知科学、历史演进与哲学认识论三维审视数学知识的创造、表达与习得：研究概念形成与证明教学机制、数学思想的跨文明演化脉络，以及形式化与 AI 时代数学真理和理解的本质。",
        coreObjects: ["数学认知、概念表征与证明习得", "古今数学史与跨文明思想交汇", "数学结构主义、实在论与形式主义", "交互式可视化与 AI 时代的数学教育技术"],
        undergradBridge: "把学习《数学分析》《抽象代数》与《数理逻辑》时亲历的“直觉→反例→严密化”历程反观为研究对象。",
        keyPapers: [
          { title: "Proofs and Refutations: The Logic of Mathematical Discovery", authors: "Imre Lakatos", year: 1976, note: "以欧拉多面体公式生动展现“猜想—反例—概念修正”的科学哲学不朽名著" },
          { title: "How to Solve It / Mathematical Thought from Ancient to Modern Times", authors: "George Pólya / Morris Kline", year: 1972, note: "数学解题启发法与数学思想通史双璧" }
        ],
        externalLinks: [
          { label: "arXiv math.HO (History and Overview)", url: "https://arxiv.org/list/math.HO/recent" },
          { label: "MacTutor History of Mathematics Archive", url: "https://mathshistory.st-andrews.ac.uk/" }
        ],
        openProblems: ["如何借助交互式几何/代数实验与形式化证明器（如 Lean）弥合“直观发现”与“严格演绎证明”的认知鸿沟", "AI 辅助生成与形式验证长证明是否改变数学共同体关于“解释性证明”的评价标准"]
      },
      "数学教育研究": {
        en: "Mathematics Education Research",
        msc: "97-XX",
        summary: "融合认知心理学、学习科学与学科教学法（PCK），围绕概念意象与形式定义张力（Tall–Vinner）、APOS 认知理论、反例驱动探究以及动态数学技术设计高效教学闭环。",
        coreObjects: ["概念意象（Concept Image）与概念定义（Tall–Vinner）", "APOS 理论（动作-过程-对象-图式）", "数学证明推理与反例辨析教学", "动态几何与交互式计算教育技术"],
        undergradBridge: "结合中小高大各学段常见迷思概念（如驻点未必是极值点、SSA 边边角反例）开展实证教研分析。",
        keyPapers: [
          { title: "Concept Image and Concept Definition in Mathematics with Particular Reference to Limits and Continuity", authors: "David Tall, Shlomo Vinner", year: 1981, note: "数学教育认知研究引用最高的奠基论文之一" }
        ],
        externalLinks: [
          { label: "arXiv math.HO", url: "https://arxiv.org/list/math.HO/recent" }
        ],
        openProblems: ["在大语言模型普及环境下，如何重构数学课程评价体系以真实测量深度概念理解与迁移证明能力"]
      },
      "数学史": {
        en: "History of Mathematics",
        msc: "01-XX",
        summary: "立足原始文献考据与思想史脉络，梳理古希腊演绎几何、中国传统算法算学、阿拉伯代数、微积分创立与 19–20 世纪公理化结构革命，揭示核心数学概念诞生时的真实问题驱动。",
        coreObjects: ["古希腊公理化传统与中国《九章算术》算法体系", "17 世纪微积分创立与分析严密化运动", "19 世纪非欧几何、群论与集合论范式跃迁", "20 世纪布尔巴基、范畴论与计算机形式化浪潮"],
        undergradBridge: "以“确界原理如何补足微积分逻辑漏洞”“方程求根如何催生群与域”等历史主线加深对教材定理动机的理解。",
        keyPapers: [
          { title: "Mathematics and Its History (3rd ed.)", authors: "John Stillwell", year: 2010, note: "以现代数学视角串联两千年核心思想脉络的绝佳读本" }
        ],
        externalLinks: [
          { label: "MacTutor History of Mathematics", url: "https://mathshistory.st-andrews.ac.uk/" },
          { label: "arXiv math.HO", url: "https://arxiv.org/list/math.HO/recent" }
        ],
        openProblems: ["非西方数学传统（如中国、印度与伊斯兰黄金时代算学）与近现代欧洲数学交流传播路径的精细原始文献还原"]
      },
      "数学哲学": {
        en: "Philosophy of Mathematics",
        msc: "00A30",
        summary: "追问数学对象的存在方式、数学知识的确定性来源以及“为何抽象数学在自然科学中具有不可思议的有效性”，当代焦点转向数学实践哲学、结构主义与单价基础/形式化认识论。",
        coreObjects: ["柏拉图实在论、形式主义与直觉主义三大学派", "现代数学结构主义与范畴/同伦基础哲学", "数学解释力、纯粹性与美学价值（Mathematical Practice）", "计算机辅助证明与形式化核验的认识论地位"],
        undergradBridge: "从 Gödel 不完备性定理、选择公理争议与群公理的“同构不变性”直接进入哲学思辨。",
        keyPapers: [
          { title: "Thinking about Mathematics: The Philosophy of Mathematics", authors: "Stewart Shapiro", year: 2000, note: "体系完整、清晰客观的现代数学哲学导论" }
        ],
        externalLinks: [
          { label: "Stanford Encyclopedia · Philosophy of Mathematics", url: "https://plato.stanford.edu/entries/philosophy-mathematics/" }
        ],
        openProblems: ["如果一个核心猜想仅由计算机和 AI 形式化系统给出百万行可机检证明但人类难以直觉把握，它是否构成了完备的数学理解？"]
      }
    },
    meta: {
      "数学认知": ["Mathematical Cognition", "97C30", "研究人脑数感、空间表征、符号加工与工作记忆在数学概念习得中的神经与心理机制。"],
      "数学学习机制": ["Mechanisms of Mathematical Learning", "97C", "分析迁移、脚手架、变式教学、元认知监控与错误反例反馈促进深度理解的作用规律。"],
      "数学概念形成": ["Mathematical Concept Formation", "97C30", "刻画学习者如何从具体操作与视觉原型逐步压缩抽象为可再运算的正式数学对象。"],
      "数学推理能力": ["Mathematical Reasoning", "97E50", "研究合情猜想、归纳类比、反例证伪与严格演绎证明等核心数学思维能力的进阶发展。"],
      "数学课程设计": ["Mathematics Curriculum Design", "97B", "围绕大概念螺旋上升、跨学段衔接与核心素养目标构建系统化数学课程标准与教材。"],
      "数学评价": ["Mathematics Assessment", "97D60", "发展诊断性测评、认知属性模型（CDM）与表现性任务以精准识别概念薄弱前置环节。"],
      "数学教育技术": ["Technology in Mathematics Education", "97U", "探索动态几何、交互式可视化实验、自适应引擎与形式化证明助手在教学中的深度融合。"],
      "数学教师教育": ["Mathematics Teacher Education", "97B50", "研究数学教师学科教学知识（MPCK）发展、课堂话语引导与专业教研共同体建设。"],
      "古代数学史": ["Ancient History of Mathematics", "01A16", "考据美索不达米亚、古埃及、古希腊、古中国与古印度算术、几何与天文历法数学成就。"],
      "近代数学史": ["Early Modern History of Mathematics", "01A45", "追踪解析几何、微积分、概率论、复数与微分方程在 16 至 18 世纪的爆发与工程互动。"],
      "现代数学史": ["Modern History of Mathematics", "01A55", "记录 19 世纪以来非欧几何、抽象代数、分析严密化、拓扑、数理逻辑与计算数学的演进。"],
      "数学思想史": ["History of Mathematical Ideas", "01A05", "跨越年代追踪无穷、对称、空间、随机与算法等核心大观念如何反复重塑人类认知。"],
      "数学学科发展史": ["History of Mathematical Disciplines", "01A", "剖析代数几何、泛函分析、数论与概率论等现代核心分支的分化、交叉与学派传承。"],
      "数学文献与历史研究": ["Mathematical Literature and Archival Studies", "01A75", "通过对经典原著、手稿、书信与学术共同体档案的校勘还原数学发现真实历程。"],
      "数学基础哲学": ["Philosophy of Foundations of Mathematics", "00A30", "审视集合论、范畴论与同伦类型论各自作为“数学基础”的本体论与方法论优劣。"],
      "数学知识论": ["Epistemology of Mathematics", "00A30", "探讨人类如何获得关于抽象数学对象的确定知识以及直觉、图表与形式推导的辩护效力。"],
      "数学实在论": ["Mathematical Realism (Platonism)", "00A30", "主张数学对象及其真值独立于人类心智与语言而客观存在（如 Gödel 与 Quine–Putnam 不可或缺论证）。"],
      "数学形式主义": ["Mathematical Formalism", "00A30", "把数学视作按明确规则操作形式符号的公理推演体系（Hilbert 纲领与现代形式化验证）。"],
      "数学证明哲学": ["Philosophy of Mathematical Proof", "00A30", "研究证明的说服力、解释性、非构造性争议以及计算机辅助/形式化证明的哲学地位。"],
      "证明概念的习得": ["Learning the Concept of Proof", "97E50", "揭示学习者从举特例经验验证跨越到理解“全称命题必须一般演绎证明且单一反例即可推翻”的关键节点。"]
    }
  };
})();

// Topic seminars use the named branch for background reading.
window.AtlasResearchShards.R20.seminars = [
  ["数学认知","数学教育研究","数量表征","估计误差","怎样区分计数策略与近似数量判断？"],
  ["数学学习机制","数学教育研究","迁移任务","反馈时机","如何区分即时成绩改善与长期保持？"],
  ["数学概念形成","数学教育研究","正反例","概念边界","改变一个必要条件时学习者会如何重新分类？"],
  ["数学推理能力","数学教育研究","演绎推理","反例","怎样观察学生能否区分充分和必要？"],
  ["数学课程设计","数学教育研究","先修关系","学习进阶","交换两个单元顺序后应用什么任务比较理解？"],
  ["数学评价","数学教育研究","效度","信度","评分一致能否保证测到了目标能力？"],
  ["数学教育技术","数学教育研究","动态几何","表征转换","如何检验拖动实验是否帮助形成证明思路？"],
  ["数学教师教育","数学教育研究","教学内容知识","课堂证据","怎样从课堂提问辨别对学生错误的不同解释？"],
  ["古代数学史","数学史","原始文本","算法复原","没有现代符号时如何辨认相同的运算规则？"],
  ["近代数学史","数学史","书信","优先权","公开发表与私人交流分别能支持哪些历史判断？"],
  ["现代数学史","数学史","学术共同体","期刊","如何用期刊与会议资料追踪新方向的形成？"],
  ["数学思想史","数学史","概念谱系","术语转变","同名术语在不同时代是否表示同一对象？"],
  ["数学学科发展史","数学史","制度史","课程史","课程目录的变化能否代表研究兴趣的同步变化？"],
  ["数学文献与历史研究","数学史","版本校勘","引文链","译本与原本不一致时怎样确认差异来源？"],
  ["数学基础哲学","数学哲学","形式系统","本体论","更换基础语言是否改变可接受的数学对象？"],
  ["数学知识论","数学哲学","证明证据","可靠性","计算机辅助证明中哪些部分需要独立复核？"],
  ["数学实在论","数学哲学","抽象对象","认识途径","对象独立存在的主张如何解释数学知识的获得？"],
  ["数学形式主义","数学哲学","符号系统","一致性","仅有无矛盾性是否足以解释数学的适用性？"],
  ["数学证明哲学","数学哲学","证明解释","证明检验","两份都正确的证明为何可能有不同解释力？"],
  ["证明概念的习得","数学教育研究","经验验证","演绎证明","如何设计任务让学生说明有限次验证缺了哪个逻辑步骤？"]
];

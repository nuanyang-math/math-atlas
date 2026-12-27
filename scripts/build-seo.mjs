import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const distDir = path.join(root, "dist");
const ORIGIN = (process.env.SITE_ORIGIN || "http://127.0.0.1:8744").replace(/\/+$/, "");
const TODAY = new Date().toISOString().slice(0, 10);

const read = rel => fs.readFileSync(path.join(root, rel), "utf8");
const escHtml = s => String(s || "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");
const escJsonLd = obj => JSON.stringify(obj).replace(/</g, "\\u003c");
const plainText = s => String(s || "")
  .replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (_, a, b) => a || b || "")
  .replace(/\s+/g, " ")
  .trim();

function loadAtlasRuntime() {
  const sandbox = {
    console, Map, Set, Array, Object, Number, String, RegExp, Error, Math, JSON,
    Promise, URLSearchParams, BigInt, Uint8Array, Float32Array
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.global = sandbox;
  sandbox.document = {
    documentElement: {},
    createElement: () => ({}),
    head: {
      append(node) {
        const src = String(node.src || "").split("?")[0];
        vm.runInContext(read(src), sandbox, { filename: src });
        if (typeof node.onload === "function") node.onload();
      }
    }
  };
  vm.createContext(sandbox);
  for (const file of [
    "library/books.js",
    "library/editions.js",
    "library/school-editions.js",
    "library/course-branches.js",
    "library/study-data.js",
    "library/labs-k9.js",
    "library/labs-senior.js"
  ]) {
    const full = path.join(root, file);
    if (fs.existsSync(full)) vm.runInContext(fs.readFileSync(full, "utf8"), sandbox, { filename: file });
  }
  return sandbox;
}

const HANDCRAFTED_LABS = [
  ["maximum", "最大元", "university", "本科 · 实数完备性 · 精讲课", "maximum.html", "在动态数轴上对比闭区间与开区间端点，厘清最大元与上界的本质差异。"],
  ["upper-bound", "上界", "university", "本科 · 实数完备性 · 精讲课", "upper-bound.html", "拖动候选界值检验任意集合元素是否越界，通过反例构造判题强化全称量词。"],
  ["supremum", "上确界", "university", "本科 · 实数完备性 · 精讲课", "supremum.html", "向左微退任意 ε 捕获集合元素，交互验证最小上界的两条等价刻画。"],
  ["lesson", "确界原理", "university", "本科 · 实数完备性 · 精讲课", "lesson.html", "在数轴上寻找最左端上界，对比有理数集 Q 缺失 √2 的经典反例。"],
  ["monotone", "单调有界定理", "university", "本科 · 实数完备性 · 精讲课", "monotone.html", "观察单调数列逼近上界的过程，逐一撤去单调性或有界性条件检验失效。"],
  ["nested", "闭区间套定理", "university", "本科 · 实数完备性 · 精讲课", "nested.html", "逐步缩放二分法闭区间套锁定唯一公共点，并切换开区间套观察反例。"],
  ["subsequence", "致密性定理", "university", "本科 · 实数完备性 · 精讲课", "subsequence.html", "从震荡有界数列中抽取收敛子列，直观理解博尔查诺–魏尔斯特拉斯定理。"],
  ["cauchy-sequence", "柯西列", "university", "本科 · 实数完备性 · 精讲课", "cauchy-sequence.html", "输入任意起点 N，由反例判题器实时反算精确反例对 (N,j)，配量词顺序卡。"],
  ["cauchy", "柯西收敛准则", "university", "本科 · 实数完备性 · 精讲课", "cauchy.html", "无需预先知道极限值，仅凭尾部距离判定收敛，串联调和级数发散反例。"],
  ["covering", "有限覆盖定理", "university", "本科 · 实数完备性 · 精讲课", "covering.html", "在闭区间上选取有限开子覆盖，验证撤掉闭性或有界性后的紧致性失效。"]
];

const STAGE_LABEL = { primary: "小学", junior: "初中", senior: "高中", university: "本科" };
const BASE_STYLE = `
  body{margin:0;background:#F1F7F0;color:#101E3A;font:15px/1.75 system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}
  .seo-wrap{max-width:820px;margin:0 auto;padding:28px 20px 64px}
  .seo-nav{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;padding-bottom:14px;border-bottom:1px solid rgba(26,66,154,.14);margin-bottom:24px;font-size:13.5px}
  .seo-nav a{color:#1A429A;text-decoration:none;font-weight:500}.seo-nav a:hover{text-decoration:underline}
  .seo-crumb{font-size:13px;color:#5B6B88;margin:0 0 8px}
  h1{margin:0 0 10px;font:700 clamp(24px,3.2vw,34px)/1.25 "Source Han Serif SC","Noto Serif SC",Georgia,serif;color:#101E3A}
  .seo-badge{display:inline-block;padding:2px 9px;border:1px solid rgba(26,66,154,.2);border-radius:999px;font-size:12px;color:#1A429A;background:#FAFDF9;margin-bottom:14px}
  .seo-card{background:#FAFDF9;border:1px solid rgba(26,66,154,.12);border-radius:12px;padding:18px 22px;margin:14px 0}
  .seo-card h2{margin:0 0 8px;font-size:15px;color:#4A5A78}
  .seo-card p{margin:0;color:#101E3A}
  .seo-cta{display:inline-flex;align-items:center;gap:6px;margin-top:16px;padding:10px 18px;border-radius:8px;background:#1A429A;color:#FAFDF9;text-decoration:none;font-weight:600;font-size:14px}
  .seo-cta:hover{background:#14347D}
  .seo-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;padding:0;list-style:none}
  .seo-links a{display:inline-block;padding:4px 10px;border:1px solid rgba(26,66,154,.16);border-radius:6px;background:#FAFDF9;color:#1A429A;text-decoration:none;font-size:13px}
`;

function renderLessonPage({ book, id, entry, courseName, stage, chapterTitle, kindLabel, deps }) {
  const canonical = `${ORIGIN}/t/${encodeURIComponent(book)}/${encodeURIComponent(id)}/`;
  const interactiveHref = `../../../topic.html?book=${encodeURIComponent(book)}&id=${encodeURIComponent(id)}`;
  const stageName = STAGE_LABEL[stage] || "数学";
  const desc = plainText(entry.statement || entry.question || entry.title).slice(0, 155);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: entry.title,
      description: desc,
      inLanguage: "zh-CN",
      educationalLevel: stageName,
      learningResourceType: kindLabel,
      url: canonical,
      isPartOf: { "@type": "Course", name: `${courseName} · ${chapterTitle}` }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "数学图志", item: `${ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: `${stageName}课程`, item: `${ORIGIN}/courses.html${stage !== "university" ? "?level=" + stage : ""}` },
        { "@type": "ListItem", position: 3, name: courseName, item: `${ORIGIN}/courses.html?book=${encodeURIComponent(book)}` },
        { "@type": "ListItem", position: 4, name: entry.title, item: canonical }
      ]
    }
  ];

  const depLinks = [...(deps?.prereqs || []), ...(deps?.next || []), ...(deps?.related || [])].slice(0, 6);
  const depHtml = depLinks.length
    ? `<section class="seo-card"><h2>相关与上下游知识点</h2><ul class="seo-links">${
        depLinks.map(([route, title, why]) => {
          const [b, i] = route.split("/");
          return `<li><a href="../../../t/${encodeURIComponent(b)}/${encodeURIComponent(i)}/">${escHtml(title)}${why ? " · " + escHtml(why) : ""}</a></li>`;
        }).join("")
      }</ul></section>`
    : "";

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escHtml(entry.title)} · ${escHtml(courseName)} · 数学图志</title>
  <meta name="description" content="${escHtml(desc)}">
  <link rel="canonical" href="${escHtml(canonical)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="数学图志 · Math Atlas">
  <meta property="og:title" content="${escHtml(entry.title)} · ${escHtml(courseName)}">
  <meta property="og:description" content="${escHtml(desc)}">
  <meta property="og:url" content="${escHtml(canonical)}">
  <meta name="twitter:card" content="summary">
  <link rel="icon" type="image/svg+xml" href="../../../assets/favicon.svg">
  <style>${BASE_STYLE}</style>
  <script type="application/ld+json">${escJsonLd(jsonLd)}</script>
</head>
<body>
  <main class="seo-wrap">
    <nav class="seo-nav" aria-label="站点导航">
      <a href="../../../index.html">数学图志</a>
      <a href="../../../courses.html${stage !== "university" ? "?level=" + stage : ""}">${escHtml(stageName)}课程</a>
      <a href="../../../universe.html">三维数学星图</a>
      <a href="../../../labs.html">互动实验室</a>
      <a href="../../../explore.html">知识探索</a>
    </nav>
    <p class="seo-crumb">${escHtml(stageName)} / ${escHtml(courseName)} / ${escHtml(chapterTitle)}</p>
    <span class="seo-badge">${escHtml(kindLabel)}</span>
    <h1>${escHtml(entry.title)}</h1>
    <a class="seo-cta" href="${escHtml(interactiveHref)}">进入互动实验与六步探究 →</a>
    ${entry.question ? `<section class="seo-card"><h2>问题引入</h2><p>${escHtml(entry.question)}</p></section>` : ""}
    ${entry.statement ? `<section class="seo-card"><h2>正式表述</h2><p>${escHtml(entry.statement)}</p></section>` : ""}
    ${entry.example ? `<section class="seo-card"><h2>示范推理</h2><p>${escHtml(entry.example)}</p></section>` : ""}
    ${entry.pitfall ? `<section class="seo-card"><h2>反例与边界辨析</h2><p>${escHtml(entry.pitfall)}</p></section>` : ""}
    ${entry.exercise ? `<section class="seo-card"><h2>独立迁移练习</h2><p>${escHtml(entry.exercise)}</p></section>` : ""}
    ${depHtml}
    <p><a href="../../../LICENSE.txt">仅限非商业使用 · 许可条款</a></p>
  </main>
</body>
</html>`;
}

function renderLabPage({ key, title, stage, label, targetHref, summary, formal, counter }) {
  const canonical = `${ORIGIN}/lab/${encodeURIComponent(key)}/`;
  const stageName = STAGE_LABEL[stage] || "数学";
  const desc = plainText(summary || formal || title).slice(0, 155);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: title,
    description: desc,
    inLanguage: "zh-CN",
    educationalLevel: stageName,
    learningResourceType: "互动数学实验室",
    url: canonical
  };
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escHtml(title)} · 互动实验室 · 数学图志</title>
  <meta name="description" content="${escHtml(desc)}">
  <link rel="canonical" href="${escHtml(canonical)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="数学图志 · Math Atlas">
  <meta property="og:title" content="${escHtml(title)} · 数学图志互动实验室">
  <meta property="og:description" content="${escHtml(desc)}">
  <meta property="og:url" content="${escHtml(canonical)}">
  <meta name="twitter:card" content="summary">
  <link rel="icon" type="image/svg+xml" href="../../assets/favicon.svg">
  <style>${BASE_STYLE}</style>
  <script type="application/ld+json">${escJsonLd(jsonLd)}</script>
</head>
<body>
  <main class="seo-wrap">
    <nav class="seo-nav" aria-label="站点导航">
      <a href="../../index.html">数学图志</a>
      <a href="../../labs.html">全部实验室</a>
      <a href="../../courses.html">同步课程</a>
      <a href="../../universe.html">三维数学星图</a>
    </nav>
    <span class="seo-badge">${escHtml(label)}</span>
    <h1>${escHtml(title)}</h1>
    <a class="seo-cta" href="${escHtml(targetHref)}">启动在线交互实验 →</a>
    ${summary ? `<section class="seo-card"><h2>实验导览</h2><p>${escHtml(summary)}</p></section>` : ""}
    ${formal ? `<section class="seo-card"><h2>核心表述</h2><p>${escHtml(formal)}</p></section>` : ""}
    ${counter ? `<section class="seo-card"><h2>反例检验</h2><p>${escHtml(counter)}</p></section>` : ""}
    <p><a href="../../LICENSE.txt">仅限非商业使用 · 许可条款</a></p>
  </main>
</body>
</html>`;
}

function writeSitemap(filename, urls) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(u => `  <url><loc>${escHtml(u.loc)}</loc><lastmod>${TODAY}</lastmod><priority>${u.priority || "0.7"}</priority></url>`).join("\n") +
    `\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, filename), xml, "utf8");
}

async function main() {
  const ctx = loadAtlasRuntime();
  const { info, courses, courseOf, levelOf, load, entryLabel } = ctx.AtlasBooks;
  const TeX = ctx.AtlasStudyData?.TeX || (s => s);
  fs.mkdirSync(distDir, { recursive: true });

  const stageUrls = { primary: [], junior: [], senior: [], university: [] };
  let lessonCount = 0;

  for (const bookKey of Object.keys(info)) {
    const book = await load(bookKey);
    const courseKey = courseOf(bookKey);
    const stage = levelOf(courseKey);
    const courseName = courses[courseKey]?.name || info[bookKey].name;
    const depsPath = path.join(root, "library/topic-deps", `${bookKey}.json`);
    const bookDeps = fs.existsSync(depsPath) ? JSON.parse(fs.readFileSync(depsPath, "utf8")) : {};

    for (const ch of book.chapters) {
      for (const entry of ch.entries) {
        const outDir = path.join(distDir, "t", bookKey, entry.id);
        fs.mkdirSync(outDir, { recursive: true });
        const html = renderLessonPage({
          book: bookKey,
          id: entry.id,
          entry,
          courseName,
          stage,
          chapterTitle: ch.title,
          kindLabel: entryLabel(entry),
          deps: bookDeps[entry.id]
        });
        fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
        stageUrls[stage].push({ loc: `${ORIGIN}/t/${encodeURIComponent(bookKey)}/${encodeURIComponent(entry.id)}/`, priority: "0.7" });
        lessonCount++;
      }
    }
  }

  // Render 37 lab pages
  const labUrls = [];
  const k12Meta = new Map((ctx.AtlasK12LabCatalog || []).map(x => [x.key, x]));
  for (const [key, entry] of Object.entries(ctx.AtlasStudyData?.data || {})) {
    const meta = k12Meta.get(key);
    const srcBook = String(entry.route || "").split("/")[0];
    const stage = meta?.stage || levelOf(courseOf(srcBook));
    const label = meta?.gradeLabel || `${STAGE_LABEL[stage] || "本科"} · 交互沙盒`;
    const outDir = path.join(distDir, "lab", key);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), renderLabPage({
      key,
      title: entry.title,
      stage,
      label,
      targetHref: `../../labs.html?lab=${encodeURIComponent(key)}#lab-stage`,
      summary: meta?.summary || TeX(entry.intuition || entry.explore || ""),
      formal: TeX(entry.formal || ""),
      counter: TeX(entry.counter || "")
    }), "utf8");
    labUrls.push({ loc: `${ORIGIN}/lab/${encodeURIComponent(key)}/`, priority: "0.8" });
  }
  for (const [key, title, stage, label, href, summary] of HANDCRAFTED_LABS) {
    const outDir = path.join(distDir, "lab", key);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), renderLabPage({
      key, title, stage, label, targetHref: `../../${href}`, summary
    }), "utf8");
    labUrls.push({ loc: `${ORIGIN}/lab/${encodeURIComponent(key)}/`, priority: "0.8" });
  }

  // Write sharded sitemaps (<2000 URLs per shard)
  const coreUrls = [
    { loc: `${ORIGIN}/`, priority: "1.0" },
    { loc: `${ORIGIN}/courses.html`, priority: "0.9" },
    { loc: `${ORIGIN}/universe.html`, priority: "0.9" },
    { loc: `${ORIGIN}/labs.html`, priority: "0.9" },
    { loc: `${ORIGIN}/explore.html`, priority: "0.8" },
    ...HANDCRAFTED_LABS.map(([, , , , href]) => ({ loc: `${ORIGIN}/${href}`, priority: "0.8" }))
  ];

  const shards = [
    ["sitemap-core.xml", coreUrls],
    ["sitemap-labs.xml", labUrls],
    ["sitemap-primary.xml", stageUrls.primary],
    ["sitemap-junior.xml", stageUrls.junior],
    ["sitemap-senior.xml", stageUrls.senior]
  ];
  const uniChunkSize = 1800;
  for (let i = 0; i < stageUrls.university.length; i += uniChunkSize) {
    const part = Math.floor(i / uniChunkSize) + 1;
    shards.push([`sitemap-university-${part}.xml`, stageUrls.university.slice(i, i + uniChunkSize)]);
  }
  for (const [name, list] of shards) writeSitemap(name, list);

  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    shards.map(([name]) => `  <sitemap><loc>${ORIGIN}/${name}</loc><lastmod>${TODAY}</lastmod></sitemap>`).join("\n") +
    `\n</sitemapindex>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap-index.xml"), indexXml, "utf8");

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap-index.xml\n`;
  fs.writeFileSync(path.join(distDir, "robots.txt"), robots, "utf8");

  console.log(
    `build-seo OK: ${lessonCount} lesson pages + ${labUrls.length} lab pages + ${shards.length} sitemap shards + robots.txt -> dist/`
  );
}

main().catch(err => { console.error(err); process.exitCode = 1; });

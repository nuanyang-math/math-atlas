"use strict";
// Run after npm run build, with the same SITE_ORIGIN as the build.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const site = new URL((process.env.SITE_ORIGIN || "http://127.0.0.1:8744").replace(/\/+$/, "")+"/");
const files = fs.readdirSync("dist",{recursive:true}).filter(p=>fs.statSync(path.join("dist",p)).isFile())
  .map(p=>p.replaceAll("\\","/"));
const all=new Set(files);
const read=file=>fs.readFileSync(path.join("dist",file),"utf8");
let pages=0, references=0;
for(const required of ["index.html","app.html","site-shell.js","mark.png","manifest.webmanifest","LICENSE.txt","NOTICE.txt","vendor/mathjax/LICENSE","sitemap-index.xml"]){
  assert(all.has(required),required);
}
assert(read("LICENSE.txt").includes("修改版"));
assert(read("robots.txt").includes(site.href+"sitemap-index.xml"));
assert(read("404.html").includes('<base href="'+site.pathname+'">'));
for(const file of files){
  assert(!/(^|\/)\.|(\/|^)(?:src|scripts|node_modules|预览)\/|\.(?:md|zip|rar|pdf|csv|env|py|cjs|mjs|log|bak)$/i.test(file),file);
  if(file.startsWith("vendor/")||/\.(png|webp)$/i.test(file))continue;
  const text=read(file);
  assert(!/data-auth-trigger|\.authTrigger\b|AtlasSaaS|saas-shell|\/api\/(?:me|auth|onboarding|labs)|免费注册|登录保存|模拟同步|绑定云端/.test(text),file);
  // A map such as f:\Omega\to\mathbb R is not a Windows drive path.
  assert(!/\b[a-z]:[\\/]+(?:Users|Documents and Settings|[\p{Script=Han}][\p{L}\d._-]*)[\\/]|BEGIN [A-Z ]*PRIVATE KEY|github_pat_[a-zA-Z0-9_]{25,}|gh[pousr]_[a-zA-Z0-9]{30,}/iu.test(text),file);
  if(!file.endsWith(".html"))continue;
  pages++;
  if(file.includes("/"))assert(text.includes('<link rel="canonical" href="'+site.href),file);
  if(!file.includes("/"))assert(text.includes('href="LICENSE.txt"'),file);
  const base=file==="404.html"?site:new URL(file,site);
  for(const [,reference] of text.matchAll(/\b(?:href|src)="([^"]+)"/gi)){
    if(/^(#|https?:|mailto:|data:|\/\/)/i.test(reference))continue;
    const url=new URL(reference.replaceAll("&amp;","&"),base);
    assert(url.href.startsWith(site.href),file+" breaks project path: "+reference);
    const local=decodeURIComponent(url.pathname.slice(site.pathname.length))||"index.html";
    assert(all.has(local.endsWith("/")?local+"index.html":local),file+" missing "+reference);
    references++;
  }
}
const catalog=JSON.parse(read("library/search-index.json"));
const lessons=files.filter(p=>p.startsWith("t/")&&p.endsWith("/index.html")).length;
assert(lessons>0 && lessons===catalog.items.length,"Lesson count mismatch");
console.log({files:files.length,pages,lessons,references,root:site.href});

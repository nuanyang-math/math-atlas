import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import layout from "./site-layout.json" with { type: "json" };

const root = process.cwd();
const distDir = path.join(root, "dist");

// Local teaching notes, PDF archives and QA screenshots live next to the site.
// Only the static runtime belongs in Pages, even when building outside Git.
const runtimeDirs = new Set(["assets","library","vendor"]);
const rootFiles = new Set(["LICENSE.txt","NOTICE.txt"]);
const webExtensions = new Set([".js",".css",".html",".json",".svg",".webp",".png"]);

function hashOf(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").slice(0, 8);
}

function publicEntries(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).filter(entry =>
    !entry.name.startsWith(".") && !entry.isSymbolicLink() && !/\.(?:private|local)\./i.test(entry.name));
}

// Organize the source by type, keeping the original flat URLs in the published site.
function copyRootSources() {
  for (const folder of new Set(Object.values(layout))) {
    const dir = path.join(root, folder);
    if (fs.lstatSync(dir).isSymbolicLink()) throw new Error("Unsafe source link: " + folder);
    for (const entry of publicEntries(dir)) {
      const name = entry.name;
      if (entry.isFile() && (layout[name] ?? layout[path.extname(name)]) === folder) {
        fs.copyFileSync(path.join(dir, name), path.join(distDir, name));
      }
    }
  }
}

function copyTree(srcDir, dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of publicEntries(srcDir)) {
    const src = path.join(srcDir, entry.name);
    const dst = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      if (srcDir !== root || runtimeDirs.has(entry.name)) copyTree(src, dst);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (srcDir === root) {
        if (!rootFiles.has(entry.name)) continue;
      } else if (!webExtensions.has(ext) && entry.name !== "LICENSE") continue;
      fs.copyFileSync(src, dst);
    }
  }
}

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

async function tryLoadEsbuild() {
  try {
    return await import("esbuild");
  } catch {
    return null;
  }
}

async function main() {
  const t0 = Date.now();
  const origin = new URL(process.env.SITE_ORIGIN || "http://127.0.0.1:8744");
  if (!/^https?:$/.test(origin.protocol) || origin.username || origin.password || origin.search || origin.hash)
    throw new Error("Provide an HTTP(S) site root without credentials, query or hash");
  process.env.SITE_ORIGIN = origin.href.replace(/\/+$/, "");
  if (fs.existsSync(distDir) && fs.lstatSync(distDir).isSymbolicLink()) throw new Error("Unsafe dist link");
  // 1. Rebuild search-index.json, topic-deps/*.json, universe-citations.json
  execFileSync(process.execPath, [path.join(root, "scripts/build-data.mjs")], { stdio: "inherit" });

  // 2. Clean & copy runtime static tree into dist/
  fs.rmSync(distDir, { recursive: true, force: true });
  copyTree(root, distDir);
  copyRootSources();

  // 3. Optional esbuild minification (falls back cleanly when offline/uninstalled) + Content-Hash manifest
  const esbuild = await tryLoadEsbuild();
  const manifest = {};
  let minifiedCount = 0;

  for (const file of walkFiles(distDir)) {
    const rel = path.relative(distDir, file).replace(/\\/g, "/");
    if (rel.startsWith("vendor/")) {
      manifest[rel] = hashOf(fs.readFileSync(file));
      continue;
    }
    const ext = path.extname(rel).toLowerCase();
    if (ext === ".js" || ext === ".css") {
      let buf = fs.readFileSync(file);
      if (esbuild && ext === ".css") {
        const res = await esbuild.transform(buf.toString("utf8"), { loader: "css", minify: true });
        buf = Buffer.from(res.code, "utf8");
        fs.writeFileSync(file, buf);
        minifiedCount++;
      } else if (esbuild && ext === ".js" && !rel.startsWith("library/textbooks/")) {
        const res = await esbuild.transform(buf.toString("utf8"), { loader: "js", minify: true });
        buf = Buffer.from(res.code, "utf8");
        fs.writeFileSync(file, buf);
        minifiedCount++;
      }
      manifest[rel] = hashOf(buf);
    }
  }

  // 4. Rewrite all root HTML <script src> and <link href> with deterministic ?v=<8-char-hash>
  let htmlRewritten = 0;
  for (const entry of fs.readdirSync(distDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
    const htmlPath = path.join(distDir, entry.name);
    let html = fs.readFileSync(htmlPath, "utf8");
    if (entry.name === "404.html") {
      const prefix = origin.pathname.replace(/\/+$/, "") + "/";
      html = html.replace("<head>", `<head>\n  <base href="${prefix}">`);
    }
    const repo=process.env.GITHUB_REPOSITORY;
    if (repo && /^[\w.-]+\/[\w.-]+$/.test(repo)) {
      html=html.replace('<a class="site-footer-note"', '<a href="https://github.com/'+repo+'">GitHub 源码</a>\n        <a class="site-footer-note"');
    }
    html = html.replace(/\b(src|href)="([^"?#]+\.(?:js|css))(?:\?[^"#]*)?(#[^"]*)?"/gi, (full, attr, asset, hashFrag = "") => {
      if (/^https?:\/\//i.test(asset)) return full;
      const clean = asset.replace(/^\.\//, "");
      const digest = manifest[clean];
      return digest ? `${attr}="${clean}?v=${digest}${hashFrag}"` : full;
    });
    fs.writeFileSync(htmlPath, html, "utf8");
    htmlRewritten++;
  }

  fs.writeFileSync(path.join(distDir, "asset-manifest.json"), JSON.stringify(manifest, null, 2), "utf8");

  // 5. Generate static SEO lesson and lab pages + robots.txt + sharded sitemaps
  execFileSync(process.execPath, [path.join(root, "scripts/build-seo.mjs")], { stdio: "inherit" });

  const elapsed = ((Date.now() - t0) / 1000).toFixed(2);
  console.log(
    `build OK in ${elapsed}s: ${Object.keys(manifest).length} hashed assets (${minifiedCount} minified${esbuild ? " via esbuild" : ", zero-dep hash mode"}), ` +
    `${htmlRewritten} root HTML pages rewritten with Content-Hash -> dist/`
  );
}

main().catch(err => { console.error(err); process.exitCode = 1; });

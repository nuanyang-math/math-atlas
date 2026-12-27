"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const read = filename => vm.runInThisContext(fs.readFileSync(filename, "utf8"), {filename});
global.window = global;
global.document = {createElement: () => ({}), head: {append(script) { read(script.src); script.onload(); }}};
for (const name of ["books", "editions", "school-editions", "chapter-theorems"]) read("library/" + name + ".js");

const kinds = ["定理", "引理", "推论", "命题"];
async function main() {
  const totals = new Map();
  const routes = new Set();
  for (const [source, meta] of Object.entries(AtlasBooks.info)) {
    const level = meta.level || "university";
    if (!totals.has(level)) totals.set(level, {chapters: 0, lessons: 0, core: 0});
    const total = totals.get(level);
    const book = await AtlasBooks.load(source);
    const catalog = await AtlasBooks.loadCourse(AtlasBooks.courseOf(source));
    for (const [index, chapter] of book.chapters.entries()) {
      const location = source + "/" + (index + 1) + " " + chapter.title;
      const results = AtlasChapterTheorems.entries(chapter);
      const catalogChapter = catalog.chapters.find(c => c.source === source && c.sourceIndex === index);
      assert.deepEqual(AtlasChapterTheorems.entries(catalogChapter), results, location);
      assert.deepEqual(results, chapter.entries.filter(e => kinds.includes(e.kind)), location);
      assert(results.length >= (level === "senior" ? 3 : 1), location);
      if (level === "university") assert(results.some(e => e.kind !== "命题"), location);
      for (const entry of chapter.entries) {
        const href = AtlasBooks.topic(source, entry);
        assert(!routes.has(href), "duplicate " + href);
        routes.add(href);
      }
      for (const entry of results) {
        for (const field of ["statement", "pitfall", "example", "exercise", "answer"]) {
          assert(entry[field]?.trim(), location + "/" + entry.id + " " + field);
        }
      }
      if (process.argv.includes("--chapters")) {
        console.log(location, kinds.map(kind => kind + " " + results.filter(e => e.kind === kind).length).join(" / "));
      }
      total.chapters++;
      total.lessons += chapter.entries.length;
      total.core += results.length;
    }
  }
  assert.deepEqual(AtlasChapterTheorems.entries({entries: [{kind: "定义"}]}), []);
  console.table(Object.fromEntries(totals));
}
main().catch(error => { console.error(error); process.exitCode = 1; });

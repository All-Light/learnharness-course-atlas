/**
 * Read a real course-atlas checkout through the plugin's own code (not part of `npm test`):
 *   npm run smoke -- /path/to/course-atlas [query ...]
 * Builds the index (timed), searches, and prints the tutor's copy of the first hit.
 */
import { courseForModel, parseRef, pick, pickVersion, schoolForModel, search, versionTerms } from "../src/atlas.ts";
import { buildIndex, readCourse, readSchool, readSyllabus } from "../src/data.ts";
import { folderSnapshot } from "../src/source.ts";

const [folder, ...queries] = process.argv.slice(2);
if (!folder) {
  console.error("Usage: npm run smoke -- /path/to/course-atlas [query ...]");
  process.exit(1);
}
let start = performance.now();
const snap = await folderSnapshot(folder);
console.log(`snapshot ${snap.revision} in ${Math.round(performance.now() - start)} ms`);
start = performance.now();
const index = await buildIndex(snap.root, snap.revision);
const json = JSON.stringify(index);
console.log(`index: ${index.entries.length} entries, ${Object.keys(index.owners).length} owners in ${Math.round(performance.now() - start)} ms, ${(json.length / 1e6).toFixed(1)} MB cached`);

for (const query of queries.length ? queries : ["envariabelanalys", "1MA013", "matematik 1c", "linjär algebra"]) {
  start = performance.now();
  const hits = search(index, query, { limit: 5 });
  console.log(`\n"${query}" (${(performance.now() - start).toFixed(1)} ms): ${hits.map((h) => `${h.entry.code} ${pick(h.entry.title, "sv")}`).join(" | ")}`);
}

const first = search(index, queries[0] ?? "1MA013", { limit: 1 })[0];
if (first) {
  const ref = parseRef(first.entry.ref)!;
  if (first.entry.kind.startsWith("school-")) {
    const school = (await readSchool(snap.root, ref))!;
    console.log(`\n${schoolForModel({ ref, record: school.record, parent: null, kind: school.kind }).slice(0, 1500)}`);
  } else {
    const found = (await readCourse(snap.root, ref))!;
    const version = pickVersion(found.files, "sv");
    const syllabus = version ? await readSyllabus(snap.root, ref, version) : null;
    const text = courseForModel({ ref, course: found.record, ownerName: pick(index.owners[`${ref.country}/${ref.owner}`]?.name, "sv"), syllabus, terms: versionTerms(found.files), marks: {}, lang: "sv" });
    console.log(`\n${text.length} chars for the tutor:\n${text.slice(0, 2500)}`);
  }
}

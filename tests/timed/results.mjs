/* Paste every result you get in results.txt, one after the other. Then: node results.mjs */
import fs from "node:fs";
const text = fs.readFileSync(process.argv[2] || new URL("results.txt", import.meta.url), "utf8"),
  all = [...text.matchAll(/NEXTLINGS TEST[\s\S]*?DATA\s*(\{[\s\S]*?\})\s*END[ \t]*\r?\n\s*CODE\s+(\w+)/g)];
// the same code as on the page (nextlings/test.js)
const source = fs.readFileSync(new URL("../../nextlings/test.js", import.meta.url), "utf8").match(/function resultCode[\s\S]*?\n\}/)[0];
new Function(source + ";globalThis.resultCode=resultCode")();
// only whole, unchanged results count, and each run of the test once
const L = [],
  ids = new Set();
for (const m of all) {
  const d = JSON.parse(m[1].replace(/\s*\n\s*/g, " ")),
    whole = m[0].replace(/\s*CODE\s+\w+$/, "");
  const why =
    globalThis.resultCode(whole) !== m[2]
      ? "the code does not fit, so something was changed"
      : ids.has(d.id)
        ? "the same run a second time"
        : "";
  ids.add(d.id);
  if (why) console.log("NOT COUNTED:", d.id, why);
  else L.push(d);
}
const seen = (text.match(/NEXTLINGS TEST/g) || []).length;
if (seen > all.length) console.log("NOT COUNTED:", seen - all.length, "without the DATA or CODE line");
const add = (l) => l.reduce((a, b) => a + b, 0),
  mean = (l) => add(l) / l.length,
  mid = (l) => ((s) => (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2))([...l].sort((a, b) => a - b)),
  r1 = (x) => Math.round(x * 10) / 10;
const of = (d, way) => d.parts.find((p) => p.way === way);
if (!L.length) {
  console.log("No results in this file yet.");
  process.exit();
}
const T = L.map((d) => ({
  c: add(of(d, "chats").times),
  m: add(of(d, "map").times),
  cr: add(of(d, "chats").right),
  mr: add(of(d, "map").right),
}));
console.log(L.length, "people | numbers used:", [1, 2, 3, 4].map((n) => `${n}: ${L.filter((d) => d.number === n).length}`).join(", "));
console.log(
  "All four questions, seconds   chats: average",
  r1(mean(T.map((t) => t.c))),
  "middle",
  r1(mid(T.map((t) => t.c))),
  "| map: average",
  r1(mean(T.map((t) => t.m))),
  "middle",
  r1(mid(T.map((t) => t.m))),
);
console.log(
  "Faster with the map:",
  T.filter((t) => t.m < t.c).length,
  "of",
  T.length,
  "people. Middle difference per person:",
  r1(mid(T.map((t) => t.c - t.m))),
  "seconds",
);
console.log("Right answers   chats:", add(T.map((t) => t.cr)), "of", 4 * L.length, "| map:", add(T.map((t) => t.mr)), "of", 4 * L.length);
for (let q = 0; q < 4; q++)
  console.log(
    `Question ${q + 1}   chats: middle ${r1(mid(L.map((d) => of(d, "chats").times[q])))} s, ${add(L.map((d) => of(d, "chats").right[q]))} right | map: middle ${r1(mid(L.map((d) => of(d, "map").times[q])))} s, ${add(L.map((d) => of(d, "map").right[q]))} right`,
  );
const first = (w) => L.filter((d) => d.parts[0].way === w);
for (const w of ["chats", "map"])
  if (first(w).length)
    console.log(
      `Who started with the ${w} (${first(w).length}): chats ${r1(mean(first(w).map((d) => add(of(d, "chats").times))))} s, map ${r1(mean(first(w).map((d) => add(of(d, "map").times))))} s on average`,
    );
console.log(
  "Used Nextlings before:",
  L.filter((d) => d.used === "yes").length,
  "| left the page during the test:",
  L.filter((d) => d.left).length,
  "(" + L.map((d) => d.away + " s").join(", ") + ")",
  "| easier:",
  ["the map", "the chats", "no difference"].map((e) => `${e} ${L.filter((d) => d.easier === e).length}`).join(", "),
);
for (const d of L) if (d.words) console.log(d.quote === "yes" ? "May be quoted:" : "NOT to quote: ", d.words);

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { Script } from "node:vm";
import assert from "node:assert/strict";

const read = path => readFileSync(new URL(path, import.meta.url));
const source = read("poker.js");
assert.equal(createHash("sha256").update(source).digest("hex"),
  "c332aaeae7e8cd289c2487106515b756d3ce81c837e4b40439c458758c09a68e");
new Script(source.toString("utf8"), { filename: "poker.js" }); // Parse, never play.

function rows(path) {
  const [header, ...records] = read(path).toString("utf8").trim().split(/\r?\n/);
  const names = header.split(",");
  return records.map(row => {
    const fields = row.split(",");
    assert.equal(fields.length, names.length);
    return Object.fromEntries(names.map((name, i) => [name, fields[i]]));
  });
}
const games = rows("results/finishes.csv");
const counts = Array(6).fill(0);
for (const row of games) {
  const places = counts.map((_, i) => Number(row["place_" + (i + 1)]));
  assert.equal(places.reduce((a, b) => a + b, 0), Number(row.matches));
  places.forEach((val, i) => counts[i] += val);
}
assert.deepEqual(counts, [82, 43, 39, 50, 42, 63]);
const n = counts.reduce((a, b) => a + b, 0);
const mean = counts.reduce((s, x, i) => s + (i + 1) * x, 0) / n;
const tests = rows("results/paired.csv");
assert.equal(tests.length, 4);
for (const date of ["2026-12-10", "2026-12-11"]) {
  const panel = tests.filter(r => r.date_hkt === date);
  assert.deepEqual(panel.map(x => x.model).sort(), ["baseline", "recalibrated"]);
  for (const t of panel) {
    assert.equal(Number(t.tables), date === "2026-12-10" ? 33 : 31);
    assert.ok(+t.lower_95 <= +t.proxy_delta && +t.proxy_delta <= +t.upper_95);
  }
}
console.log("Apex U v21: source digest, syntax and summary checks passed.");
console.log(n + " matches; mean place " + mean.toFixed(2) +
  "; first " + (100 * counts[0] / n).toFixed(1) + "%; sixth " + (100 * counts[5] / n).toFixed(1) + "%.");

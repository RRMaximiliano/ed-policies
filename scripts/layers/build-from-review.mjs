#!/usr/bin/env node
// Builds src/data/layers.json from the reviewed classification:
// research/layers/classification-{1..4}.json (one layer per entry, by a GPT classifier)
// with the overrides in research/layers/review-{a,b}.json (a second reader decided every
// borderline entry and a seeded 15% sample). Rerunning gives the same file.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = async (f) => JSON.parse(await readFile(path.join(ROOT, f), 'utf8'));
const LAYERS = ['institution', 'framework', 'plan', 'program'];

const layers = {};
for (const g of [1, 2, 3, 4]) {
  for (const r of (await read(`research/layers/classification-${g}.json`)).results) layers[r.id] = r.layer;
}
let overrides = 0;
for (const g of ['a', 'b']) {
  for (const r of (await read(`research/layers/review-${g}.json`)).results) {
    if (!LAYERS.includes(r.to)) throw new Error(`review-${g}: ${r.id} has unknown layer ${r.to}`);
    if (!(r.id in layers)) throw new Error(`review-${g}: unknown id ${r.id}`);
    if (layers[r.id] !== r.to) { layers[r.id] = r.to; overrides++; }
  }
}
const policies = await read('src/data/policies.json');
const ids = new Set(policies.map((p) => p.id));
const missing = [...ids].filter((id) => !(id in layers));
if (missing.length) throw new Error(`no layer for ${missing.length} entries: ${missing.slice(0, 5).join(', ')}`);
const sorted = Object.fromEntries(Object.keys(layers).filter((id) => ids.has(id)).sort().map((id) => [id, layers[id]]));
await writeFile(path.join(ROOT, 'src/data/layers.json'), JSON.stringify(sorted, null, 2) + '\n');
const counts = Object.fromEntries(LAYERS.map((l) => [l, Object.values(sorted).filter((x) => x === l).length]));
console.log(`layers.json: ${Object.keys(sorted).length} entries, ${overrides} review overrides`, counts);

#!/usr/bin/env node
// Writes a provisional src/data/layers.json from the instrument type and the
// name, so the site builds before the reviewed classification lands. The rule:
//
//   plan                -> plan
//   program             -> program
//   law or decree       -> institution when the name or nameLocal names a body
//                          being created (BODY below), else framework
//   no instrument       -> program
//
// The reviewed classification replaces this file's output; do not run it over
// a reviewed layers.json. Layer definitions: CLAUDE.md, "Policy layers".
//
//   node scripts/layers/provisional.mjs [--out src/data/layers.json]

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const BODY =
  /universi|ministerio|ministry|secretar|consejo|council|instituto|institute|colegio|college|escuela normal|servicio nacional/i;

/** The provisional layer of one catalog entry. */
export function provisionalLayer(policy) {
  const type = policy.instrument?.type;
  if (type === 'plan') return 'plan';
  if (type === 'law' || type === 'decree') {
    return BODY.test(policy.name) || BODY.test(policy.nameLocal ?? '') ? 'institution' : 'framework';
  }
  return 'program';
}

/** { id: layer } for every entry, keys sorted by id. */
export function provisionalLayers(policies) {
  const ids = policies.map((p) => p.id).sort();
  const byId = new Map(policies.map((p) => [p.id, p]));
  return Object.fromEntries(ids.map((id) => [id, provisionalLayer(byId.get(id))]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const at = process.argv.indexOf('--out');
  const out = at >= 0 ? path.resolve(process.argv[at + 1]) : path.join(ROOT, 'src/data/layers.json');
  const policies = JSON.parse(readFileSync(path.join(ROOT, 'src/data/policies.json'), 'utf8'));
  const layers = provisionalLayers(policies);
  writeFileSync(out, `${JSON.stringify(layers, null, 2)}\n`);
  const counts = {};
  for (const layer of Object.values(layers)) counts[layer] = (counts[layer] ?? 0) + 1;
  console.log(`layers: ${Object.keys(layers).length} entries ->`, counts);
}

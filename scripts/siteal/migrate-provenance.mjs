#!/usr/bin/env node
// Rewrite provenance.siteal from a number to a sorted array of unique nids.
//
//   node scripts/siteal/migrate-provenance.mjs [file.json ...]
//
// Each file is a JSON array of policies (src/data/policies.json, the default) or of
// listed entries (research/siteal/entries/<country>.json, gaps/<country>.json).
// A number becomes a one-element array; an array is sorted and deduplicated.
// Nothing else changes, and a second run changes nothing.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export function migrateEntry(p) {
  const s = p.provenance?.siteal;
  if (s === undefined) return p;
  const nids = Array.isArray(s) ? s : [s];
  if (!nids.every((n) => Number.isInteger(n) && n > 0)) throw new Error(`${p.id}: provenance.siteal ${JSON.stringify(s)} is not a nid or a list of nids`);
  return { ...p, provenance: { ...p.provenance, siteal: [...new Set(nids)].sort((a, b) => a - b) } };
}

async function main(files) {
  for (const file of files.length ? files : [path.join(ROOT, 'src/data/policies.json')]) {
    const before = await readFile(file, 'utf8');
    const data = JSON.parse(before);
    if (!Array.isArray(data)) throw new Error(`${file}: expected a JSON array`);
    const after = JSON.stringify(data.map(migrateEntry), null, 2) + '\n';
    const changed = data.filter((p) => typeof p.provenance?.siteal === 'number').length;
    if (after !== before) await writeFile(file, after);
    console.log(`${path.relative(process.cwd(), file)}: ${changed} number(s) became arrays${after === before ? '; unchanged' : ''}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));

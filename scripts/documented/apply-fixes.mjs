#!/usr/bin/env node
// Replaces documented entries in src/data/policies.json with corrected versions.
//
//   node scripts/documented/apply-fixes.mjs research/documented/fixes-1.json [...more] [--dry-run]
//
// Each fixes file is { results: [{ id, entry, applied, skipped }] }, where `entry` is the
// full corrected DocumentedPolicy. An entry replaces the one with the same id, in place,
// so the array order and every other entry stay as they were. A result with
// `upgrade: true` turns a listed entry into a documented one (the evaluation search
// found studies); without it, the catalog entry must already be documented. The script
// refuses a result whose id is missing from the catalog, whose catalog entry has the
// wrong type, or whose entry changes the id or is not documented, and an id that
// appears in two results. Run `npm run validate` afterwards.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export function applyFixes(policies, results) {
  const at = new Map(policies.map((p, i) => [p.id, i]));
  const errors = [];
  const seen = new Set();
  const next = policies.slice();
  for (const r of results) {
    if (seen.has(r.id)) errors.push(`${r.id}: appears twice`);
    seen.add(r.id);
    const i = at.get(r.id);
    if (i === undefined) errors.push(`${r.id}: not in the catalog`);
    else if (r.upgrade && policies[i].entryType !== 'listed') errors.push(`${r.id}: upgrade, but the catalog entry is not listed`);
    else if (!r.upgrade && policies[i].entryType !== 'documented') errors.push(`${r.id}: not a documented entry`);
    else if (!r.entry || r.entry.id !== r.id) errors.push(`${r.id}: entry.id differs from the result id`);
    else if (r.entry.entryType !== 'documented') errors.push(`${r.id}: entry is not documented`);
    else next[i] = r.entry;
  }
  return { policies: next, errors, replaced: errors.length ? 0 : seen.size };
}

async function main(argv) {
  const files = argv.filter((a) => !a.startsWith('--'));
  if (!files.length) {
    console.error('usage: apply-fixes.mjs <fixes.json>... [--dry-run]');
    process.exit(2);
  }
  const results = [];
  for (const f of files) results.push(...JSON.parse(await readFile(f, 'utf8')).results);
  const file = path.join(ROOT, 'src/data/policies.json');
  const { policies, errors, replaced } = applyFixes(JSON.parse(await readFile(file, 'utf8')), results);
  if (errors.length) {
    for (const e of errors) console.error(e);
    process.exit(1);
  }
  if (!argv.includes('--dry-run')) await writeFile(file, JSON.stringify(policies, null, 2) + '\n');
  console.log(`replaced ${replaced} documented entries`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));

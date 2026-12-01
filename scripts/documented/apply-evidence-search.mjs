#!/usr/bin/env node
// Marks listed entries whose evaluation search found nothing.
//
//   node scripts/documented/apply-evidence-search.mjs research/evaluations/a.json [...more] [--dry-run]
//
// For each result with verdict NONE_FOUND whose catalog entry is still listed, sets
// evidenceQuality to "none" and evidenceSearch to { searchedAt, searches, log }:
// searchedAt is the file's checkedAt, searches the number of queries in the result's
// `searched`, log the file's repository path. Entries that are documented by now (an
// upgrade) are left alone. Rerunning gives the same result.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export function markSearched(policies, file, log) {
  const at = new Map(policies.map((p, i) => [p.id, i]));
  const next = policies.slice();
  const report = { marked: 0, skipped: [] };
  for (const r of file.results) {
    if (r.verdict !== 'NONE_FOUND') continue;
    const i = at.get(r.id);
    if (i === undefined) report.skipped.push(`${r.id}: not in the catalog`);
    else if (next[i].entryType !== 'listed') report.skipped.push(`${r.id}: documented now`);
    else if (!Array.isArray(r.searched) || r.searched.length === 0) report.skipped.push(`${r.id}: no searches recorded`);
    else {
      next[i] = { ...next[i], evidenceQuality: 'none', evidenceSearch: { searchedAt: file.checkedAt, searches: r.searched.length, log } };
      report.marked += 1;
    }
  }
  return { policies: next, report };
}

async function main(argv) {
  const files = argv.filter((a) => !a.startsWith('--'));
  const catalog = path.join(ROOT, 'src/data/policies.json');
  let policies = JSON.parse(await readFile(catalog, 'utf8'));
  for (const f of files) {
    const log = path.relative(ROOT, path.resolve(f));
    const out = markSearched(policies, JSON.parse(await readFile(f, 'utf8')), log);
    policies = out.policies;
    console.log(`${log}: marked ${out.report.marked}${out.report.skipped.length ? `, skipped ${out.report.skipped.length}` : ''}`);
    for (const s of out.report.skipped) console.log(`  ${s}`);
  }
  if (!argv.includes('--dry-run')) await writeFile(catalog, JSON.stringify(policies, null, 2) + '\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));

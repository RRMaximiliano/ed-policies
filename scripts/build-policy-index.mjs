#!/usr/bin/env node
// Builds src/data/generated/policy-index.json: the fields the home page browser
// needs (table, cards, timeline, filters, counts, short-field search, compare
// tray, command palette) for every policy. The home page imports this instead
// of policies.json, so its bundle does not carry the full reviews. The dialog
// fetches a full record from /data/policies/<id>.json, and long-text search
// fetches /data/search-text.json; both are route handlers under src/app/data.
//
// The output is gitignored and rebuilt by predev, prebuild and pretypecheck.
// Keep INDEX_FIELDS in step with PolicyIndexEntry in src/types/policy.ts.

import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const input = join(root, 'src/data/policies.json');
const output = join(root, 'src/data/generated/policy-index.json');
const metaOutput = join(root, 'src/data/generated/catalog-meta.json');

export const INDEX_FIELDS = [
  'id',
  'name',
  'nameLocal',
  'acronym',
  'country',
  'jurisdiction',
  'instrument',
  'yearStart',
  'yearEnd',
  'isActive',
  'policyTypes',
  'affectedPopulations',
  'summaryShort',
  'entryType',
  'evidenceQuality',
];

export function toIndexEntry(policy) {
  const entry = {};
  for (const field of INDEX_FIELDS) {
    if (policy[field] !== undefined) entry[field] = policy[field];
  }
  // Null for a listed policy, as studyCount() in src/lib/format.ts.
  entry.studyCount =
    policy.entryType === 'documented' ? (policy.evaluations?.length ?? 0) : null;
  return entry;
}

// The latest date any entry was checked against its sources or searched for
// evaluations: the date the catalog last changed for a reader.
export function catalogMeta(policies) {
  const dates = policies.flatMap((p) => [p.lastChecked?.date, p.evidenceSearch?.searchedAt]).filter(Boolean);
  return { updated: dates.sort().at(-1) ?? null };
}

// Rewrite only on change so a running dev server does not reload for nothing.
function writeIfChanged(file, json) {
  if (existsSync(file) && readFileSync(file, 'utf8') === json) return false;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, json);
  return true;
}

function main() {
  const policies = JSON.parse(readFileSync(input, 'utf8'));
  const json = `${JSON.stringify(policies.map(toIndexEntry))}\n`;
  if (writeIfChanged(output, json)) console.log(`policy index: ${policies.length} entries, ${json.length} bytes`);
  writeIfChanged(metaOutput, `${JSON.stringify(catalogMeta(policies))}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();

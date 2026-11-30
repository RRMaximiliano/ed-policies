#!/usr/bin/env node
// Merge one country's SITEAL-seeded listed entries into src/data/policies.json.
//
//   node scripts/siteal/merge.mjs --country mexico [--target path/to/policies.json] [--refresh]
//
// Reads research/siteal/{entries,gaps,triage}/<country>.json and:
//   - drops every field whose name starts with "_" (research notes),
//   - matches incoming entries to existing ones by provenance.siteal, then by id,
//   - never touches an existing documented entry except to add provenance.siteal
//     when triage marked a SITEAL record as its duplicate,
//   - keeps an existing listed entry as is, unless --refresh is passed, in which
//     case it is replaced in place by the incoming version,
//   - with --refresh, removes this country's listed entries (a SITEAL provenance or
//     an id starting with "<country>-") that are no longer in entries or gaps, for
//     example because they moved to held/<country>.json or their id changed,
//   - appends new entries after the existing ones, sorted by id, so existing
//     order is untouched,
//   - writes 2-space JSON with a trailing newline.
// Running it twice gives the same file.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
}
const country = arg('--country');
const target = path.resolve(arg('--target') ?? path.join(ROOT, 'src/data/policies.json'));
const refresh = process.argv.includes('--refresh');
if (!country) {
  console.error('usage: merge.mjs --country <slug> [--target <policies.json>] [--refresh]');
  process.exit(2);
}

const readJson = async (p) => JSON.parse(await readFile(p, 'utf8'));
const research = (sub) => path.join(ROOT, 'research/siteal', sub, `${country}.json`);

function stripPrivate(value) {
  if (Array.isArray(value)) return value.map(stripPrivate);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).filter(([k]) => !k.startsWith('_')).map(([k, v]) => [k, stripPrivate(v)]),
    );
  }
  return value;
}

const isDocumented = (p) => (p.entryType ?? 'documented') === 'documented';

const policies = await readJson(target);
const incoming = [...(await readJson(research('entries'))), ...(await readJson(research('gaps')))].map(stripPrivate);
const triage = await readJson(research('triage'));

const bySiteal = new Map();
const byId = new Map();
policies.forEach((p, i) => {
  if (p.provenance?.siteal != null) bySiteal.set(p.provenance.siteal, i);
  byId.set(p.id, i);
});

const stats = { added: 0, keptExisting: 0, refreshed: 0, removed: 0, provenanceAdded: 0, warnings: [] };

// 1. Duplicates: tag existing documented entries with their SITEAL nid.
for (const row of triage) {
  if (row.decision !== 'duplicate' || !row.duplicateOf) continue;
  const i = byId.get(row.duplicateOf);
  if (i === undefined) {
    // Target may be another incoming listed entry (a duplicate inside SITEAL itself).
    if (!incoming.some((e) => e.id === row.duplicateOf)) {
      stats.warnings.push(`nid ${row.nid}: duplicateOf "${row.duplicateOf}" matches no entry`);
    }
    continue;
  }
  const p = policies[i];
  if (!isDocumented(p)) continue;
  const current = p.provenance?.siteal;
  if (current === row.nid) continue;
  if (current != null) {
    stats.warnings.push(`nid ${row.nid}: ${p.id} already has provenance.siteal ${current}; left as is`);
    continue;
  }
  if (bySiteal.has(row.nid)) {
    stats.warnings.push(`nid ${row.nid}: already used by ${policies[bySiteal.get(row.nid)].id}; not added to ${p.id}`);
    continue;
  }
  p.provenance = { ...(p.provenance ?? {}), siteal: row.nid };
  bySiteal.set(row.nid, i);
  stats.provenanceAdded++;
}

// 2. Incoming listed entries.
const added = [];
const matched = new Set();
for (const entry of incoming) {
  const nid = entry.provenance?.siteal;
  const i = nid != null && bySiteal.has(nid) ? bySiteal.get(nid) : byId.get(entry.id);
  if (i === undefined) {
    added.push(entry);
    continue;
  }
  matched.add(i);
  const existing = policies[i];
  if (refresh && !isDocumented(existing)) {
    if (JSON.stringify(existing) !== JSON.stringify(entry)) {
      policies[i] = entry;
      stats.refreshed++;
    } else {
      stats.keptExisting++;
    }
  } else {
    stats.keptExisting++;
  }
}

// 3. With --refresh, this country's pipeline owns its listed entries: drop the stale ones.
const owned = (p) => !isDocumented(p) && p.country === country &&
  (p.provenance?.siteal != null || p.id.startsWith(`${country}-`));
if (refresh) {
  const stale = new Set(policies.map((p, i) => (owned(p) && !matched.has(i) ? i : -1)).filter((i) => i >= 0));
  stats.removed = stale.size;
  for (let i = policies.length - 1; i >= 0; i--) if (stale.has(i)) policies.splice(i, 1);
}

const seen = new Set(policies.map((p) => p.id));
added.sort((a, b) => a.id.localeCompare(b.id));
for (const entry of added) {
  if (seen.has(entry.id)) {
    stats.warnings.push(`id ${entry.id} appears twice in the incoming files; second copy skipped`);
    continue;
  }
  seen.add(entry.id);
  policies.push(entry);
  stats.added++;
}

await writeFile(target, JSON.stringify(policies, null, 2) + '\n');
console.log(
  `${path.relative(process.cwd(), target)}: ${policies.length} entries; added ${stats.added}, ` +
    `kept existing ${stats.keptExisting}, refreshed ${stats.refreshed}, removed ${stats.removed}, ` +
    `provenance added ${stats.provenanceAdded}`,
);
for (const w of stats.warnings) console.warn(`warning: ${w}`);

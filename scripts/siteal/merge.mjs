#!/usr/bin/env node
// Merge one country's SITEAL-seeded listed entries into src/data/policies.json.
//
//   node scripts/siteal/merge.mjs --country mexico [--target path/to/policies.json] [--refresh]
//
// Reads research/siteal/{entries,gaps,triage,held}/<country>.json and:
//   - drops every field whose name starts with "_" (research notes),
//   - matches incoming entries to existing ones by any shared provenance.siteal
//     nid, then by id,
//   - appends the nid of each triage `duplicate` row to the provenance.siteal of
//     the entry it duplicates, existing or incoming, documented or listed; a
//     duplicate of a held row is counted in the summary line,
//   - never touches an existing documented entry otherwise,
//   - keeps an existing listed entry as is, unless --refresh is passed, in which
//     case it is replaced in place by the incoming version, carrying over the
//     review fields the pipeline does not write (see carryReview),
//   - with --refresh, removes this country's listed entries (a SITEAL provenance or
//     an id starting with "<country>-") that are no longer in entries or gaps, for
//     example because they moved to held/<country>.json or their id changed,
//   - appends new entries after the existing ones, sorted by id, so existing
//     order is untouched,
//   - writes 2-space JSON with a trailing newline.
// provenance.siteal is a sorted array of unique nids. Running it twice gives the
// same file.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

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

export function nidsOf(p) {
  const s = p.provenance?.siteal;
  if (s === undefined) return [];
  if (!Array.isArray(s)) {
    throw new Error(`${p.id}: provenance.siteal must be an array of nids; run scripts/siteal/migrate-provenance.mjs`);
  }
  return s;
}

const withNid = (p, nid) => ({
  ...p,
  provenance: { ...(p.provenance ?? {}), siteal: [...new Set([...nidsOf(p), nid])].sort((a, b) => a - b) },
});

// Pure merge: returns the new policies array and what happened.
// Fields set after authoring, by the evaluation search and the source checks.
// The authoring pipeline never writes them, so a refresh carries them over.
// evidenceQuality, evidenceSearch and relatedDocumented describe the policy and
// always carry. lastChecked certifies the entry's content, so it carries only when
// what a reader sees is unchanged (sources compared without their accessed date);
// otherwise it is dropped and the validator asks for a new check.
const REVIEW_FIELDS = ['evidenceQuality', 'evidenceSearch', 'relatedDocumented'];

const NOT_CONTENT = new Set(['lastChecked', ...REVIEW_FIELDS]);

// Key order is not content: a field added by a later pass sits at the end of an
// existing entry but in its usual place in a freshly authored one.
const canonical = (v) =>
  Array.isArray(v) ? v.map(canonical)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canonical(v[k])]))
  : v;

function content(p) {
  const rest = Object.fromEntries(Object.entries(p).filter(([k]) => !NOT_CONTENT.has(k) && k !== 'sources'));
  const sources = (p.sources ?? []).map((src) => Object.fromEntries(Object.entries(src).filter(([k]) => k !== 'accessed')));
  return JSON.stringify(canonical({ ...rest, sources }));
}

export function carryReview(existing, entry) {
  const next = { ...entry };
  for (const f of REVIEW_FIELDS) if (existing[f] !== undefined && entry[f] === undefined) next[f] = existing[f];
  if (next.evidenceQuality === 'not-reviewed' && existing.evidenceQuality && existing.evidenceQuality !== 'not-reviewed') next.evidenceQuality = existing.evidenceQuality;
  if (existing.lastChecked && entry.lastChecked === undefined && content(existing) === content(entry)) next.lastChecked = existing.lastChecked;
  // Keep the existing key order, so an unchanged entry stays byte-identical.
  const ordered = {};
  for (const k of Object.keys(existing)) if (k in next) ordered[k] = next[k];
  for (const k of Object.keys(next)) if (!(k in ordered)) ordered[k] = next[k];
  return ordered;
}

export function mergeCountry({ policies: before, incoming: rawIncoming, triage, held = [], country, refresh = false }) {
  const policies = [...before];
  const incoming = rawIncoming.map(stripPrivate);
  const stats = { added: 0, keptExisting: 0, refreshed: 0, removed: 0, provenanceAdded: 0, duplicatesOfHeld: [], warnings: [] };

  const bySiteal = new Map();
  const byId = new Map();
  policies.forEach((p, i) => {
    for (const nid of nidsOf(p)) bySiteal.set(nid, i);
    byId.set(p.id, i);
  });
  const incomingById = new Map(incoming.map((e, j) => [e.id, j]));
  const heldIds = new Set(held.map((h) => h.id).filter(Boolean));

  // 1. Duplicates: add the nid to the entry triage says it duplicates.
  for (const row of triage) {
    if (row.decision !== 'duplicate' || !row.duplicateOf) continue;
    const j = incomingById.get(row.duplicateOf);
    const i = byId.get(row.duplicateOf);
    if (j === undefined && i === undefined) {
      if (heldIds.has(row.duplicateOf)) stats.duplicatesOfHeld.push(row.nid);
      else stats.warnings.push(`nid ${row.nid}: duplicateOf "${row.duplicateOf}" matches no entry`);
      continue;
    }
    const owner = bySiteal.get(row.nid);
    // The owner is the same policy under its old id when the incoming target shares a nid
    // with it; a refresh replaces it with the target, so the nid moves with the target.
    const replacedByTarget = owner !== undefined && j !== undefined && !isDocumented(policies[owner]) &&
      nidsOf(incoming[j]).some((n) => bySiteal.get(n) === owner);
    if (owner !== undefined && owner !== i && !replacedByTarget) {
      stats.warnings.push(`nid ${row.nid}: already used by ${policies[owner].id}; not added to ${row.duplicateOf}`);
      continue;
    }
    if (j !== undefined) incoming[j] = withNid(incoming[j], row.nid);
    if (i !== undefined && !nidsOf(policies[i]).includes(row.nid)) {
      policies[i] = withNid(policies[i], row.nid);
      bySiteal.set(row.nid, i);
      stats.provenanceAdded++;
    }
  }

  // 2. Incoming listed entries: match on any shared nid, then on id.
  const added = [];
  const matched = new Set();
  for (const entry of incoming) {
    const hits = [...new Set(nidsOf(entry).filter((n) => bySiteal.has(n)).map((n) => bySiteal.get(n)))].sort((a, b) => a - b);
    if (hits.length > 1) {
      stats.warnings.push(`${entry.id}: its nids match ${hits.map((h) => policies[h].id).join(' and ')}; matched the first`);
    }
    const i = hits.length ? hits[0] : byId.get(entry.id);
    if (i === undefined) {
      added.push(entry);
      continue;
    }
    matched.add(i);
    const existing = policies[i];
    const carried = isDocumented(existing) ? entry : carryReview(existing, entry);
    if (refresh && !isDocumented(existing) && JSON.stringify(existing) !== JSON.stringify(carried)) {
      policies[i] = carried;
      for (const nid of nidsOf(entry)) bySiteal.set(nid, i);
      stats.refreshed++;
    } else {
      stats.keptExisting++;
    }
  }

  // 3. With --refresh, this country's pipeline owns its listed entries: drop the stale ones.
  const owned = (p) => !isDocumented(p) && p.country === country &&
    (nidsOf(p).length > 0 || p.id.startsWith(`${country}-`));
  if (refresh) {
    const stale = new Set(policies.map((p, i) => (owned(p) && !matched.has(i) ? i : -1)).filter((i) => i >= 0));
    stats.removed = stale.size;
    for (let i = policies.length - 1; i >= 0; i--) if (stale.has(i)) policies.splice(i, 1);
  }

  const seenIds = new Set(policies.map((p) => p.id));
  const seenNids = new Set(policies.flatMap(nidsOf));
  added.sort((a, b) => a.id.localeCompare(b.id));
  for (const entry of added) {
    if (seenIds.has(entry.id)) {
      stats.warnings.push(`id ${entry.id} appears twice in the incoming files; second copy skipped`);
      continue;
    }
    const taken = nidsOf(entry).filter((n) => seenNids.has(n));
    if (taken.length) {
      stats.warnings.push(`${entry.id}: nid ${taken.join(', ')} already used by another entry; skipped`);
      continue;
    }
    seenIds.add(entry.id);
    for (const n of nidsOf(entry)) seenNids.add(n);
    policies.push(entry);
    stats.added++;
  }
  return { policies, stats };
}

async function main(argv) {
  const arg = (name) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : undefined);
  const country = arg('--country');
  if (!country) {
    console.error('usage: merge.mjs --country <slug> [--target <policies.json>] [--refresh]');
    process.exitCode = 2;
    return;
  }
  const target = path.resolve(arg('--target') ?? path.join(ROOT, 'src/data/policies.json'));
  const readJson = async (p) => JSON.parse(await readFile(p, 'utf8'));
  const research = (sub) => path.join(ROOT, 'research/siteal', sub, `${country}.json`);

  const { policies, stats } = mergeCountry({
    policies: await readJson(target),
    incoming: [...(await readJson(research('entries'))), ...(await readJson(research('gaps')))],
    triage: await readJson(research('triage')),
    held: await readJson(research('held')).catch(() => []),
    country,
    refresh: argv.includes('--refresh'),
  });

  await writeFile(target, JSON.stringify(policies, null, 2) + '\n');
  const ofHeld = stats.duplicatesOfHeld;
  console.log(
    `${path.relative(process.cwd(), target)}: ${policies.length} entries; added ${stats.added}, ` +
      `kept existing ${stats.keptExisting}, refreshed ${stats.refreshed}, removed ${stats.removed}, ` +
      `provenance added ${stats.provenanceAdded}` +
      (ofHeld.length ? `; ${ofHeld.length} duplicate(s) of held rows not added (nid ${ofHeld.join(', ')})` : ''),
  );
  for (const w of stats.warnings) console.warn(`warning: ${w}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));

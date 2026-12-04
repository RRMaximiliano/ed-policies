#!/usr/bin/env node
// Marks listed entries whose evaluation search found nothing.
//
//   node scripts/documented/apply-evidence-search.mjs research/evaluations/a.json [...more]
//     [--declined=research/documented/declined-review.json] [--dry-run]
//
// For each result with verdict NONE_FOUND whose catalog entry is still listed, sets
// evidenceQuality to "none" and evidenceSearch to { searchedAt, searches, log }:
// searchedAt is the file's checkedAt, searches the number of queries in the result's
// `searched`, log the file's repository path. Entries that are documented by now (an
// upgrade) are left alone, and so is an entry whose record holds a later search than
// this file's, so replaying an older log never replaces a newer record.
//
// A RELATED_DOCUMENTED result sets relatedDocumented on a listed entry that is still
// not-reviewed; its evidence stays not-reviewed.
//
// --declined names a review of entries whose upgrade was declined. Each result with
// outcome "none" (the only study estimates no effect) is marked like a NONE_FOUND result,
// from the evaluations file the review names. A result with category
// "related-documented" links the entry to its `relatedId`, a documented entry. Rerunning gives the same result.
//
// research/evaluations/hold.json lists ids never marked "none" even when a search found
// no study it could read: entries where a cited evaluation exists but nobody could open
// it. They stay not-reviewed until someone does; a held entry an earlier run marked
// "none" goes back to not-reviewed. A linked entry (relatedDocumented) is also
// not-reviewed: a link set on an entry marked "none" clears that mark, and a later
// NONE_FOUND result does not mark a linked entry.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// A listed entry back to not reviewed: no "none" mark and no search record.
function unmark(p) {
  const rest = { ...p, evidenceQuality: 'not-reviewed' };
  delete rest.evidenceSearch;
  return rest;
}

function mark(next, i, r, file, log, report) {
  const searchedAt = file.checkedAt.slice(0, 10);
  const recorded = next[i].evidenceSearch;
  if (next[i].entryType !== 'listed') report.skipped.push(`${r.id}: documented now`);
  else if (next[i].relatedDocumented) report.skipped.push(`${r.id}: linked to ${next[i].relatedDocumented}`);
  else if (!Array.isArray(r.searched) || r.searched.length === 0) report.skipped.push(`${r.id}: no searches recorded`);
  else if (recorded && recorded.searchedAt > searchedAt) report.skipped.push(`${r.id}: newer search on record (${recorded.log}, ${recorded.searchedAt})`);
  else {
    next[i] = { ...next[i], evidenceQuality: 'none', evidenceSearch: { searchedAt, searches: r.searched.length, log } };
    report.marked += 1;
  }
}

export function markSearched(policies, file, log, hold = new Set()) {
  const at = new Map(policies.map((p, i) => [p.id, i]));
  const next = policies.slice();
  const report = { marked: 0, linked: 0, skipped: [] };
  for (const r of file.results) {
    if (r.verdict === 'RELATED_DOCUMENTED') {
      const i = at.get(r.id);
      if (i === undefined) report.skipped.push(`${r.id}: not in the catalog`);
      else if (next[i].entryType !== 'listed' || next[i].evidenceQuality !== 'not-reviewed') report.skipped.push(`${r.id}: not a not-reviewed listed entry`);
      else if (!r.relatedId) report.skipped.push(`${r.id}: no relatedId`);
      else {
        next[i] = { ...next[i], relatedDocumented: r.relatedId };
        report.linked += 1;
      }
      continue;
    }
    if (r.verdict !== 'NONE_FOUND') continue;
    const i = at.get(r.id);
    if (hold.has(r.id)) report.skipped.push(`${r.id}: held (research/evaluations/hold.json)`);
    else if (i === undefined) report.skipped.push(`${r.id}: not in the catalog`);
    else mark(next, i, r, file, log, report);
  }
  return { policies: next, report };
}

/** review: the declined review; files: evaluations files by repository path. */
export function markDeclined(policies, review, files) {
  const at = new Map(policies.map((p, i) => [p.id, i]));
  const next = policies.slice();
  const report = { marked: 0, linked: 0, skipped: [] };
  for (const d of review.results) {
    if (d.category === 'related-documented') {
      // The study evaluates a program the catalog documents under another entry: link to it.
      const i = at.get(d.id);
      const target = policies.find((p) => p.id === d.relatedId);
      if (!d.relatedId) report.skipped.push(`${d.id}: no relatedId`);
      else if (i === undefined) report.skipped.push(`${d.id}: not in the catalog`);
      else if (target?.entryType !== 'documented') report.skipped.push(`${d.id}: ${d.relatedId} is not a documented entry`);
      else if (next[i].entryType !== 'listed') report.skipped.push(`${d.id}: documented by now`);
      else {
        next[i] = { ...unmark(next[i]), relatedDocumented: d.relatedId };
        report.linked += 1;
      }
      continue;
    }
    if (d.outcome !== 'none') continue;
    const file = files[d.evaluations];
    const r = file?.results.find((x) => x.id === d.id);
    const i = at.get(d.id);
    if (!r) report.skipped.push(`${d.id}: no result in ${d.evaluations}`);
    else if (i === undefined) report.skipped.push(`${d.id}: not in the catalog`);
    else mark(next, i, r, file, d.evaluations, report);
  }
  return { policies: next, report };
}

/** Held ids an earlier run marked "none" go back to not-reviewed. */
export function releaseHeld(policies, hold) {
  const released = [];
  const next = policies.map((p) => {
    if (!hold.has(p.id) || p.entryType !== 'listed' || p.evidenceQuality !== 'none') return p;
    released.push(p.id);
    return unmark(p);
  });
  return { policies: next, released };
}

function print(label, report) {
  console.log(`${label}: marked ${report.marked}, linked ${report.linked}${report.skipped.length ? `, skipped ${report.skipped.length}` : ''}`);
  for (const s of report.skipped) console.log(`  ${s}`);
}

async function main(argv) {
  const files = argv.filter((a) => !a.startsWith('--'));
  const declined = argv.find((a) => a.startsWith('--declined='))?.slice('--declined='.length);
  const catalog = path.join(ROOT, 'src/data/policies.json');
  let policies = JSON.parse(await readFile(catalog, 'utf8'));
  const holdFile = JSON.parse(await readFile(path.join(ROOT, 'research/evaluations/hold.json'), 'utf8').catch(() => '[]'));
  const hold = new Set(holdFile.map((h) => h.id));
  const held = releaseHeld(policies, hold);
  policies = held.policies;
  if (held.released.length) console.log(`research/evaluations/hold.json: back to not-reviewed ${held.released.join(', ')}`);
  for (const f of files) {
    const log = path.relative(ROOT, path.resolve(f));
    const out = markSearched(policies, JSON.parse(await readFile(f, 'utf8')), log, hold);
    policies = out.policies;
    print(log, out.report);
  }
  if (declined) {
    const review = JSON.parse(await readFile(declined, 'utf8'));
    const evaluations = {};
    for (const p of new Set(review.results.map((d) => d.evaluations))) {
      evaluations[p] = JSON.parse(await readFile(path.join(ROOT, p), 'utf8'));
    }
    const out = markDeclined(policies, review, evaluations);
    policies = out.policies;
    print(path.relative(ROOT, path.resolve(declined)), out.report);
  }
  if (!argv.includes('--dry-run')) await writeFile(catalog, JSON.stringify(policies, null, 2) + '\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));

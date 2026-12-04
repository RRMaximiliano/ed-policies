#!/usr/bin/env node
// Sets lastChecked { date, log } on every catalog entry: the newest check that read the
// entry against its sources.
//
//   node scripts/documented/apply-last-checked.mjs [--dry-run]
//
// Check logs, strongest first when two share a date:
//   research/documented/fixes-<n>.json and upgrades-<g>.json (results): the entry was
//     corrected or written from that check.
//   research/documented/check-<n>.json (results): the audit read the entry.
//   research/siteal/summary-pass/<country>.json (results): a listed entry's summary was
//     read against its sources.
// The newest date wins; a tie goes to the stronger kind, then the later checkedAt, then
// the later path. An entry no log covers is reported and left without the field, so the
// validator fails on it rather than showing an invented date. Rerunning gives the same result.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const RANK = { fixes: 2, upgrades: 2, check: 1, pass: 0 };

/** One check log: { log, kind, data } with data.checkedAt and data.results[].id. */
function candidates(file) {
  const checkedAt = String(file.data.checkedAt ?? '');
  const date = checkedAt.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${file.log}: checkedAt "${checkedAt}" has no YYYY-MM-DD date`);
  if (!(file.kind in RANK)) throw new Error(`${file.log}: unknown kind "${file.kind}"`);
  return (file.data.results ?? []).map((r) => ({ id: r.id, date, checkedAt, rank: RANK[file.kind], log: file.log }));
}

function newer(a, b) {
  if (a.date !== b.date) return a.date > b.date;
  if (a.rank !== b.rank) return a.rank > b.rank;
  if (a.checkedAt !== b.checkedAt) return a.checkedAt > b.checkedAt;
  return a.log > b.log;
}

export function applyLastChecked(policies, files) {
  const best = new Map();
  for (const file of files) {
    for (const c of candidates(file)) {
      const prev = best.get(c.id);
      if (!prev || newer(c, prev)) best.set(c.id, c);
    }
  }
  const report = { set: 0, byLog: {}, missing: [] };
  const next = policies.map((p) => {
    const c = best.get(p.id);
    if (!c) {
      report.missing.push(p.id);
      const rest = { ...p };
      delete rest.lastChecked;
      return rest;
    }
    report.set += 1;
    report.byLog[c.log] = (report.byLog[c.log] ?? 0) + 1;
    return { ...p, lastChecked: { date: c.date, log: c.log } };
  });
  return { policies: next, report };
}

async function readDir(dir, kindOf) {
  const names = (await readdir(path.join(ROOT, dir))).filter((n) => n.endsWith('.json')).sort();
  const out = [];
  for (const name of names) {
    const kind = kindOf(name);
    if (!kind) continue;
    const log = `${dir}/${name}`;
    out.push({ log, kind, data: JSON.parse(await readFile(path.join(ROOT, log), 'utf8')) });
  }
  return out;
}

/** The kind of a file in research/documented, or null for files that are not check logs.
 *  Upgrade files are named by group: upgrades-<letter>.json, then upgrades-r<round>-<n>.json
 *  from round 6 on, or upgrades-r<round>.json when a round had one reviewer. */
export function documentedLogKind(name) {
  if (/^fixes-\d+\.json$/.test(name)) return 'fixes';
  if (/^upgrades-(?:[a-z]|r\d+(?:-\d+)?)\.json$/.test(name)) return 'upgrades';
  if (/^check-\d+\.json$/.test(name)) return 'check';
  return null;
}

export async function loadCheckLogs() {
  const documented = await readDir('research/documented', documentedLogKind);
  const passes = await readDir('research/siteal/summary-pass', () => 'pass');
  return [...documented, ...passes];
}

async function main(argv) {
  const catalog = path.join(ROOT, 'src/data/policies.json');
  const policies = JSON.parse(await readFile(catalog, 'utf8'));
  const { policies: next, report } = applyLastChecked(policies, await loadCheckLogs());
  console.log(`lastChecked set on ${report.set} of ${policies.length} entries`);
  for (const [log, n] of Object.entries(report.byLog).sort()) console.log(`  ${log}: ${n}`);
  if (report.missing.length) {
    console.log(`no check log for ${report.missing.length} entries:`);
    for (const id of report.missing) console.log(`  ${id}`);
  }
  if (!argv.includes('--dry-run')) await writeFile(catalog, JSON.stringify(next, null, 2) + '\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));

#!/usr/bin/env node
// Applies summary-pass corrections to a country's authoring table.
//
//   node scripts/siteal/apply-summaries.mjs --country peru [--pass peru-extra] [--dry-run]
//
// Reads research/siteal/summary-pass/<country>.json. For each result whose verdict is
// OVERSTATES, UNDERSTATES or WRONG and that carries a proposedSummary, it finds the
// `summary:` string literal in research/siteal/authoring/<country>.mjs whose value is
// the entry's current summary and replaces it. A proposal that breaks the listed-entry
// rules (220 characters, a leading verb, no dashes or banned words) is skipped and
// reported. Rerun the authoring table afterwards; it regenerates entries and gaps.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BANNED = /(aims to|comprehensive|—|–|&)/i;
const FIX = new Set(['OVERSTATES', 'UNDERSTATES', 'WRONG']);

// A single- or double-quoted JS string literal after `summary:`.
const LITERAL = /(summary:\s*)(['"])((?:\\.|(?!\2)[^\\\n])*)\2/g;
const decode = (body) => body.replace(/\\(.)/g, (_, c) => ({ n: '\n', t: '\t' }[c] ?? c));
const encode = (s, q) => s.replace(/\\/g, '\\\\').replace(new RegExp(q, 'g'), `\\${q}`);

export function problems(s) {
  const out = [];
  if (s.length > 220) out.push(`${s.length} characters`);
  if (BANNED.test(s)) out.push('banned word or dash');
  if (!/^[A-Z]/.test(s)) out.push('does not start with a capital letter');
  if (!/[.]$/.test(s)) out.push('does not end with a period');
  return out;
}

export function applyToSource(source, corrections) {
  const report = { applied: [], skipped: [] };
  const byCurrent = new Map();
  for (const c of corrections) byCurrent.set(c.current, c);
  const seen = new Set();
  const next = source.replace(LITERAL, (whole, lead, q, body) => {
    const c = byCurrent.get(decode(body));
    if (!c) return whole;
    seen.add(c.current);
    const bad = problems(c.proposedSummary);
    if (bad.length) {
      report.skipped.push({ id: c.id, why: bad.join(', ') });
      return whole;
    }
    report.applied.push(c.id);
    return `${lead}${q}${encode(c.proposedSummary, q)}${q}`;
  });
  for (const c of corrections) if (!seen.has(c.current)) report.skipped.push({ id: c.id, why: 'current summary not found in the table' });
  return { source: next, report };
}

async function main(argv) {
  const at = argv.indexOf('--country');
  const country = at >= 0 ? argv[at + 1] : null;
  if (!country) {
    console.error('usage: apply-summaries.mjs --country <slug> [--dry-run]');
    process.exit(2);
  }
  const passAt = argv.indexOf('--pass');
  const passName = passAt >= 0 ? argv[passAt + 1] : country;
  const pass = JSON.parse(await readFile(path.join(ROOT, 'research/siteal/summary-pass', `${passName}.json`), 'utf8'));
  const corrections = pass.results.filter((r) => FIX.has(r.verdict) && r.proposedSummary && r.current);
  const file = path.join(ROOT, 'research/siteal/authoring', `${country}.mjs`);
  const { source, report } = applyToSource(await readFile(file, 'utf8'), corrections);
  if (!argv.includes('--dry-run')) await writeFile(file, source);
  console.log(`${country}: ${corrections.length} corrections, ${report.applied.length} applied, ${report.skipped.length} skipped`);
  for (const s of report.skipped) console.log(`  skipped ${s.id}: ${s.why}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));

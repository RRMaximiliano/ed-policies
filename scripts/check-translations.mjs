#!/usr/bin/env node
// Checks the Spanish translations of policy text against the English catalog.
//
//   node scripts/check-translations.mjs [--lang es] [--country peru] [--allow-missing]
//   node scripts/check-translations.mjs --stamp [--lang es] --country peru
//
// Translations live in src/data/translations/<lang>/<country>.json as
//   { "<policy id>": { source, name?, summaryShort, coverage?, summaryLong?, objectives?,
//     mechanisms?, impactSummary?, keyOutcomes?: [{ metric, effect }],
//     keyFindings?: [string] } }
// one object per catalog entry of that country. Documented entries carry every
// review field; listed entries carry summaryShort only. `coverage` is present
// exactly when the English entry has a coverage line. keyFindings follows the
// order of the entry's evaluations. `name` is given for countries whose official
// language is Spanish (the policy's Spanish name in citation form); elsewhere the
// site shows the official original-language name, so `name` is absent.
//
// `source` is a hash of the English text the translation was made from. --stamp
// writes it from the current catalog; a later edit to the English text makes the
// translation stale, which this check reports.
//
// Checks, per entry: the id exists and its country matches the file; every
// required field is present and non-empty and no other field is; array lengths
// match the English; every number in an English field appears in its translation
// (numbers are copied as written: "1,098", "3.7", "42%"); no em or en dashes and
// no "&"; summaryShort is at most 260 characters; `source` matches. Exits 1 on any
// error. Without --allow-missing, every catalog entry must be translated.

import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const SPANISH_SPEAKING = new Set([
  'argentina', 'bolivia', 'chile', 'colombia', 'costa-rica', 'cuba', 'dominican-republic',
  'ecuador', 'el-salvador', 'guatemala', 'honduras', 'mexico', 'nicaragua', 'panama',
  'paraguay', 'peru', 'uruguay', 'venezuela',
]);

const SUMMARY_MAX = 260;
const DOCUMENTED_TEXT = ['summaryLong', 'mechanisms', 'impactSummary'];

/** The English text a translation covers, in a fixed order. */
export function englishText(p) {
  const text = { summaryShort: p.summaryShort };
  if (SPANISH_SPEAKING.has(p.country)) text.name = p.name;
  if (p.coverage) text.coverage = p.coverage;
  if (p.entryType === 'documented') {
    for (const f of DOCUMENTED_TEXT) text[f] = p[f];
    text.objectives = p.objectives ?? [];
    text.keyOutcomes = (p.keyOutcomes ?? []).map((o) => ({ metric: o.metric, effect: o.effect }));
    text.keyFindings = (p.evaluations ?? []).map((s) => s.keyFinding);
  }
  return text;
}

export function sourceHash(p) {
  return createHash('sha256').update(JSON.stringify(englishText(p))).digest('hex').slice(0, 16);
}

const numbers = (s) => (String(s).match(/\d+(?:[.,]\d+)*/g) ?? []);

function missingNumbers(en, es) {
  const have = numbers(es);
  const out = [];
  for (const n of numbers(en)) {
    const at = have.indexOf(n);
    if (at === -1) out.push(n);
    else have.splice(at, 1);
  }
  return out;
}

/** Errors for one translation against its English entry. */
export function checkEntry(p, t) {
  const errors = [];
  const en = englishText(p);
  const expected = new Set(['source', ...Object.keys(en)]);
  for (const k of Object.keys(t)) if (!expected.has(k)) errors.push(`unexpected field "${k}"`);
  if (t.source !== sourceHash(p)) errors.push('stale: the English text changed since translation (or source is missing); retranslate and rerun --stamp');

  const text = (field, enValue, esValue) => {
    if (typeof esValue !== 'string' || !esValue.trim()) {
      errors.push(`${field} must be a non-empty string`);
      return;
    }
    if (/[–—]/.test(esValue)) errors.push(`${field} has an em or en dash`);
    if (esValue.includes('&')) errors.push(`${field} has "&"`);
    const lost = missingNumbers(enValue, esValue);
    if (lost.length) errors.push(`${field} drops number(s) ${lost.join(', ')}`);
  };

  for (const [field, enValue] of Object.entries(en)) {
    if (Array.isArray(enValue)) {
      const esValue = t[field];
      if (!Array.isArray(esValue) || esValue.length !== enValue.length) {
        errors.push(`${field} must be an array of ${enValue.length}`);
        continue;
      }
      enValue.forEach((item, i) => {
        if (typeof item === 'string') text(`${field}[${i}]`, item, esValue[i]);
        else for (const k of Object.keys(item)) text(`${field}[${i}].${k}`, item[k], esValue[i]?.[k]);
      });
    } else {
      text(field, enValue, t[field]);
    }
  }
  if (typeof t.summaryShort === 'string' && t.summaryShort.length > SUMMARY_MAX) {
    errors.push(`summaryShort is ${t.summaryShort.length} characters (max ${SUMMARY_MAX})`);
  }
  return errors;
}

async function readCountry(lang, country) {
  const file = path.join(ROOT, 'src/data/translations', lang, `${country}.json`);
  return JSON.parse(await readFile(file, 'utf8').catch(() => '{}'));
}

async function main(argv) {
  const arg = (name) => {
    const at = argv.indexOf(name);
    return at >= 0 ? argv[at + 1] : undefined;
  };
  const lang = arg('--lang') ?? 'es';
  const only = arg('--country');
  const policies = JSON.parse(await readFile(path.join(ROOT, 'src/data/policies.json'), 'utf8'));
  const byId = new Map(policies.map((p) => [p.id, p]));

  if (argv.includes('--stamp')) {
    if (!only) throw new Error('--stamp needs --country');
    const data = await readCountry(lang, only);
    for (const [id, t] of Object.entries(data)) if (byId.has(id)) t.source = sourceHash(byId.get(id));
    const sorted = Object.fromEntries(Object.entries(data).sort(([a], [b]) => (a < b ? -1 : 1)));
    await writeFile(path.join(ROOT, 'src/data/translations', lang, `${only}.json`), JSON.stringify(sorted, null, 2) + '\n');
    console.log(`stamped ${Object.keys(sorted).length} entries in ${lang}/${only}.json`);
    return;
  }

  const dir = path.join(ROOT, 'src/data/translations', lang);
  const files = (await readdir(dir).catch(() => [])).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
  const countries = only ? [only] : [...new Set([...files, ...policies.map((p) => p.country)])].sort();
  let errors = 0;
  let translated = 0;
  let missing = 0;
  for (const country of countries) {
    const data = await readCountry(lang, country);
    for (const [id, t] of Object.entries(data)) {
      const p = byId.get(id);
      const report = !p ? ['not an entry in the catalog'] : p.country !== country ? [`belongs to ${p.country}, not ${country}`] : checkEntry(p, t);
      if (report.length === 0) translated += 1;
      for (const e of report) console.error(`${lang}/${country}.json [${id}] ${e}`);
      errors += report.length;
    }
    for (const p of policies.filter((x) => x.country === country && !(x.id in data))) {
      missing += 1;
      if (!argv.includes('--allow-missing')) {
        console.error(`${lang}/${country}.json [${p.id}] not translated`);
        errors += 1;
      }
    }
  }
  console.log(`${lang}: ${translated} entries pass, ${missing} not translated, ${errors} error(s)`);
  if (errors) process.exit(1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));

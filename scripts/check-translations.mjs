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
// Colonial-era entries (src/data/colonial.json) translate in the same folder:
// colonial.json holds { "<colonial id>": { source, name, summaryShort, territory,
// issuer, endNote? } } (`name` always: for a Spanish or Portuguese title keep the
// original where natural), and colonial-independence.json holds
// { "<country>": { source, event } } for src/data/colonial-independence.json.
// --stamp --country colonial stamps both. They follow the same rules and the same
// source hash, and are never counted as catalog entries.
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

/** The English text a colonial entry's translation covers, in a fixed order. */
export function colonialEnglishText(c) {
  const text = { name: c.name, summaryShort: c.summaryShort, territory: c.territory, issuer: c.issuer };
  if (c.endNote) text.endNote = c.endNote;
  return text;
}

/** The English text an independence row's translation covers. */
export function independenceEnglishText(r) {
  return { event: r.event };
}

function hashText(text) {
  return createHash('sha256').update(JSON.stringify(text)).digest('hex').slice(0, 16);
}

export function sourceHash(p) {
  return hashText(englishText(p));
}

export function colonialSourceHash(c) {
  return hashText(colonialEnglishText(c));
}

export function independenceSourceHash(r) {
  return hashText(independenceEnglishText(r));
}

/** Translation files in the language folder that are not a country's catalog entries. */
export const COLONIAL_FILES = { entries: 'colonial', independence: 'colonial-independence' };
const NOT_COUNTRY_FILES = new Set(Object.values(COLONIAL_FILES));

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
  return checkText(englishText(p), t);
}

/** Errors for one colonial entry's translation. */
export function checkColonialEntry(c, t) {
  return checkText(colonialEnglishText(c), t);
}

/** Errors for one independence row's translation. */
export function checkIndependenceRow(r, t) {
  return checkText(independenceEnglishText(r), t);
}

function checkText(en, t) {
  const errors = [];
  const expected = new Set(['source', ...Object.keys(en)]);
  for (const k of Object.keys(t)) if (!expected.has(k)) errors.push(`unexpected field "${k}"`);
  if (t.source !== hashText(en)) errors.push('stale: the English text changed since translation (or source is missing); retranslate and rerun --stamp');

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

async function writeSorted(lang, name, data) {
  const sorted = Object.fromEntries(Object.entries(data).sort(([a], [b]) => (a < b ? -1 : 1)));
  await writeFile(path.join(ROOT, 'src/data/translations', lang, `${name}.json`), JSON.stringify(sorted, null, 2) + '\n');
  return Object.keys(sorted).length;
}

async function readColonial() {
  const read = (file) => readFile(path.join(ROOT, 'src/data', file), 'utf8').then(JSON.parse).catch(() => []);
  const [entries, independence] = await Promise.all([read('colonial.json'), read('colonial-independence.json')]);
  return {
    entries: new Map(entries.map((c) => [c.id, c])),
    independence: new Map(independence.map((r) => [r.country, r])),
  };
}

/** Errors in the colonial translation files; counts go into `tally`. */
async function checkColonial(lang, allowMissing, tally) {
  const english = await readColonial();
  const parts = [
    [COLONIAL_FILES.entries, english.entries, checkColonialEntry, 'not an entry in src/data/colonial.json'],
    [COLONIAL_FILES.independence, english.independence, checkIndependenceRow, 'not a country in src/data/colonial-independence.json'],
  ];
  for (const [file, byKey, check, unknown] of parts) {
    const data = await readCountry(lang, file);
    for (const [key, t] of Object.entries(data)) {
      const item = byKey.get(key);
      const report = item ? check(item, t) : [unknown];
      if (report.length === 0) tally.translated += 1;
      for (const e of report) console.error(`${lang}/${file}.json [${key}] ${e}`);
      tally.errors += report.length;
    }
    for (const key of byKey.keys()) {
      if (key in data) continue;
      tally.missing += 1;
      if (!allowMissing) {
        console.error(`${lang}/${file}.json [${key}] not translated`);
        tally.errors += 1;
      }
    }
  }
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
    if (!only) throw new Error('--stamp needs --country (a country, or colonial)');
    if (only === COLONIAL_FILES.entries) {
      const english = await readColonial();
      const entries = await readCountry(lang, COLONIAL_FILES.entries);
      for (const [id, t] of Object.entries(entries)) if (english.entries.has(id)) t.source = colonialSourceHash(english.entries.get(id));
      const rows = await readCountry(lang, COLONIAL_FILES.independence);
      for (const [country, t] of Object.entries(rows)) {
        if (english.independence.has(country)) t.source = independenceSourceHash(english.independence.get(country));
      }
      const n = await writeSorted(lang, COLONIAL_FILES.entries, entries);
      const m = await writeSorted(lang, COLONIAL_FILES.independence, rows);
      console.log(`stamped ${n} colonial entries and ${m} independence rows in ${lang}/`);
      return;
    }
    const data = await readCountry(lang, only);
    for (const [id, t] of Object.entries(data)) if (byId.has(id)) t.source = sourceHash(byId.get(id));
    const n = await writeSorted(lang, only, data);
    console.log(`stamped ${n} entries in ${lang}/${only}.json`);
    return;
  }

  const allowMissing = argv.includes('--allow-missing');
  const tally = { translated: 0, missing: 0, errors: 0 };
  if (!only || only === COLONIAL_FILES.entries) await checkColonial(lang, allowMissing, tally);
  if (only === COLONIAL_FILES.entries) {
    console.log(`${lang} colonial: ${tally.translated} pass, ${tally.missing} not translated, ${tally.errors} error(s)`);
    if (tally.errors) process.exit(1);
    return;
  }
  const colonial = { ...tally };

  const dir = path.join(ROOT, 'src/data/translations', lang);
  const files = (await readdir(dir).catch(() => []))
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.slice(0, -5))
    .filter((f) => !NOT_COUNTRY_FILES.has(f));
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
      if (!allowMissing) {
        console.error(`${lang}/${country}.json [${p.id}] not translated`);
        errors += 1;
      }
    }
  }
  console.log(`${lang}: ${translated} entries pass, ${missing} not translated, ${errors} error(s)`);
  if (!only) {
    console.log(`${lang} colonial: ${colonial.translated} pass, ${colonial.missing} not translated, ${colonial.errors} error(s)`);
  }
  if (errors || colonial.errors) process.exit(1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));

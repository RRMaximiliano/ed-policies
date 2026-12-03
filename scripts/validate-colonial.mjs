#!/usr/bin/env node
/**
 * Validates src/data/colonial.json (education instruments made under colonial
 * rule before 1800) and src/data/colonial-independence.json (the year each
 * country's colonial rule ended) against src/types/colonial.ts.
 *
 * The enum lists below are duplicated from src/types/colonial.ts and
 * src/types/policy.ts on purpose (this script runs without a TS toolchain). Any
 * schema change there must be mirrored here in the same commit.
 *
 * Usage: node scripts/validate-colonial.mjs [colonial.json] [colonial-independence.json]
 * Exit 0 on success, exit 1 with a per-entry error list on failure.
 */

import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const COUNTRIES = [
  'antigua-and-barbuda', 'argentina', 'bahamas', 'barbados', 'belize',
  'bolivia', 'brazil', 'chile', 'colombia', 'costa-rica', 'cuba', 'dominica',
  'dominican-republic', 'ecuador', 'el-salvador', 'grenada', 'guatemala',
  'guyana', 'haiti', 'honduras', 'jamaica', 'mexico', 'nicaragua', 'panama',
  'paraguay', 'peru', 'saint-kitts-and-nevis', 'saint-lucia',
  'saint-vincent-and-the-grenadines', 'suriname', 'trinidad-and-tobago',
  'uruguay', 'venezuela',
];

const POLICY_TYPES = [
  'cct', 'school-feeding', 'digital-inclusion', 'teacher-reform', 'vouchers',
  'higher-ed-access', 'early-childhood', 'extended-day', 'indigenous-ed',
  'tutoring', 'curriculum', 'infrastructure', 'governance', 'tvet',
  'inclusive-ed', 'assessment', 'adult-ed', 'financing', 'access',
];

const POWERS = ['spain', 'portugal', 'britain', 'france', 'netherlands', 'denmark', 'other'];

const INSTRUMENT_TYPES = ['law', 'decree', 'charter', 'ordinance', 'program', 'institution', 'plan'];

const FIELDS = [
  'id', 'name', 'nameLocal', 'country', 'territory', 'power', 'issuer', 'instrument',
  'yearStart', 'yearEnd', 'endNote', 'policyTypes', 'summaryShort', 'successor',
  'sources', 'lastChecked',
];

const INDEPENDENCE_FIELDS = ['country', 'year', 'event', 'power', 'source'];

const EARLIEST_YEAR = 1492;
const LATEST_YEAR = 1799;
const SUMMARY_MAX = 220;
const ID_MAX = 64;

// A summary starts with a past-tense verb: a regular "-ed" form or one of these.
const IRREGULAR_PAST = new Set([
  'became', 'began', 'bound', 'brought', 'built', 'chose', 'drew', 'forbade', 'gave',
  'granted', 'held', 'kept', 'laid', 'led', 'let', 'made', 'meant', 'paid', 'put', 'ran',
  'rose', 'sent', 'set', 'shut', 'sought', 'spent', 'split', 'stood', 'taught', 'took',
  'upheld', 'withdrew', 'won', 'wrote',
]);

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function isSafeUrl(v) {
  return typeof v === 'string' && (v.startsWith('https://') || v.startsWith('http://'));
}

function isIsoDate(v) {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

function validateSource(s, at, err) {
  if (!s || typeof s !== 'object') {
    err(`${at} must be an object { url, label, accessed }`);
    return;
  }
  if (!isSafeUrl(s.url)) err(`${at}.url must start with http(s)://`);
  if (!isNonEmptyString(s.label)) err(`${at}.label must be a non-empty string`);
  if (!isIsoDate(s.accessed)) err(`${at}.accessed "${s.accessed}" must be a YYYY-MM-DD date`);
}

/** Copy rules for an English sentence shown to readers. */
function checkProse(field, value, err) {
  if (/[–—]/.test(value)) err(`${field} has an em or en dash; use a hyphen or a period`);
  if (value.includes('&')) err(`${field} has "&"; write "and"`);
}

export function summaryErrors(summary) {
  const errors = [];
  if (summary.length > SUMMARY_MAX) errors.push(`summaryShort is ${summary.length} characters (max ${SUMMARY_MAX})`);
  if (/\baims? to\b/i.test(summary)) errors.push('summaryShort says "aims to"; say what it did');
  if (/\bcomprehensive\b/i.test(summary)) errors.push('summaryShort says "comprehensive"');
  if (!/[.]$/.test(summary.trim())) errors.push('summaryShort must be one sentence ending with a period');
  const first = summary.trim().split(/\s+/)[0] ?? '';
  const word = first.toLowerCase().replace(/[^a-z]/g, '');
  if (!/^[A-Z]/.test(first) || !(word.endsWith('ed') || IRREGULAR_PAST.has(word))) {
    errors.push(`summaryShort must start with a past-tense verb ("Founded ...", "Set up ..."), not "${first}"`);
  }
  return errors;
}

function slugify(s) {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function validateColonial(entries, { catalogIds, err: report }) {
  const seen = new Set();
  for (const p of entries) {
    const err = (msg) => report(`[${p?.id ?? '<no id>'}] ${msg}`);
    if (!p || typeof p !== 'object') {
      err('entry must be an object');
      continue;
    }
    for (const k of Object.keys(p)) if (!FIELDS.includes(k)) err(`unknown field "${k}"`);

    if (!isNonEmptyString(p.id)) err('id must be a non-empty string');
    else {
      if (seen.has(p.id)) err('duplicate id');
      seen.add(p.id);
      if (!/^[a-z0-9-]+$/.test(p.id)) err(`id "${p.id}" must be lowercase ascii kebab-case`);
      if (p.id.length > ID_MAX) err(`id is ${p.id.length} characters (max ${ID_MAX})`);
      if (catalogIds.has(p.id)) err('id is already used by an entry in src/data/policies.json');
      if (!p.id.startsWith(`${p.country}-`) || !p.id.endsWith(`-${p.yearStart}`)) {
        err(`id must follow <country>-<slug>-<yearStart>, e.g. "${p.country}-${slugify(p.nameLocal ?? p.name ?? 'name')}-${p.yearStart}"`);
      }
    }

    for (const field of ['name', 'territory', 'issuer', 'summaryShort']) {
      if (!isNonEmptyString(p[field])) err(`${field} must be a non-empty string`);
      else checkProse(field, p[field], err);
    }
    if (p.nameLocal !== undefined && !isNonEmptyString(p.nameLocal)) err('nameLocal must be a non-empty string when present');
    if (isNonEmptyString(p.summaryShort)) for (const e of summaryErrors(p.summaryShort)) err(e);

    if (!COUNTRIES.includes(p.country)) err(`country "${p.country}" is not a known country slug`);
    if (!POWERS.includes(p.power)) err(`power "${p.power}" must be one of: ${POWERS.join(', ')}`);

    if (!p.instrument || typeof p.instrument !== 'object') err('instrument { type, reference? } is required');
    else {
      if (!INSTRUMENT_TYPES.includes(p.instrument.type)) {
        err(`instrument.type "${p.instrument.type}" must be one of: ${INSTRUMENT_TYPES.join(', ')}`);
      }
      if (p.instrument.reference !== undefined && !isNonEmptyString(p.instrument.reference)) {
        err('instrument.reference must be a non-empty string when present');
      }
      for (const k of Object.keys(p.instrument)) if (!['type', 'reference'].includes(k)) err(`unknown field "instrument.${k}"`);
    }

    if (!Number.isInteger(p.yearStart) || p.yearStart < EARLIEST_YEAR || p.yearStart > LATEST_YEAR) {
      err(`yearStart "${p.yearStart}" must be an integer from ${EARLIEST_YEAR} to ${LATEST_YEAR}; later instruments belong in policies.json`);
    }
    if (p.yearEnd !== undefined && (!Number.isInteger(p.yearEnd) || p.yearEnd < p.yearStart)) {
      err(`yearEnd "${p.yearEnd}" must be an integer >= yearStart`);
    }
    if (p.endNote !== undefined) {
      if (!isNonEmptyString(p.endNote)) err('endNote must be a non-empty string when present');
      else checkProse('endNote', p.endNote, err);
    }

    if (!Array.isArray(p.policyTypes) || p.policyTypes.length === 0 || p.policyTypes.length > 3) {
      err('policyTypes must be an array of 1 to 3 values');
    } else {
      for (const t of p.policyTypes) if (!POLICY_TYPES.includes(t)) err(`policyTypes contains unknown value "${t}"`);
    }

    if (p.successor !== undefined && !catalogIds.has(p.successor)) {
      err(`successor "${p.successor}" is not an entry in src/data/policies.json`);
    }

    if (!Array.isArray(p.sources) || p.sources.length === 0) err('sources must have at least one entry');
    else p.sources.forEach((s, i) => validateSource(s, `sources[${i}]`, err));

    const c = p.lastChecked;
    if (!c || typeof c !== 'object') err('lastChecked { date, log } is required');
    else {
      if (!isIsoDate(c.date)) err(`lastChecked.date "${c.date}" must be a YYYY-MM-DD date`);
      if (!isNonEmptyString(c.log) || !c.log.startsWith('research/')) err('lastChecked.log must be a path under research/');
      else if (!existsSync(join(root, c.log))) err(`lastChecked.log "${c.log}" is not a file in the repository`);
    }
  }
}

export function validateIndependence(rows, { err: report }) {
  const seen = new Set();
  for (const r of rows) {
    const err = (msg) => report(`[independence ${r?.country ?? '<no country>'}] ${msg}`);
    if (!r || typeof r !== 'object') {
      err('row must be an object');
      continue;
    }
    for (const k of Object.keys(r)) if (!INDEPENDENCE_FIELDS.includes(k)) err(`unknown field "${k}"`);
    if (!COUNTRIES.includes(r.country)) err(`country "${r.country}" is not a known country slug`);
    else if (seen.has(r.country)) err('duplicate country');
    seen.add(r.country);
    if (!Number.isInteger(r.year) || r.year < EARLIEST_YEAR || r.year > new Date().getFullYear()) err(`year "${r.year}" must be an integer`);
    if (!isNonEmptyString(r.event)) err('event must be a non-empty string');
    else checkProse('event', r.event, err);
    if (!POWERS.includes(r.power)) err(`power "${r.power}" must be one of: ${POWERS.join(', ')}`);
    validateSource(r.source, 'source', err);
  }
  for (const c of COUNTRIES) if (!seen.has(c)) report(`[independence ${c}] missing: every country needs a row`);
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    console.error(`Failed to read or parse ${path}: ${e.message}`);
    process.exit(1);
  }
}

function main(argv) {
  const colonialPath = argv[0] ?? join(root, 'src/data/colonial.json');
  const independencePath = argv[1] ?? join(root, 'src/data/colonial-independence.json');
  const entries = readJson(colonialPath);
  const rows = readJson(independencePath);
  const catalogIds = new Set(readJson(join(root, 'src/data/policies.json')).map((p) => p.id));

  const errors = [];
  const err = (msg) => errors.push(msg);
  if (!Array.isArray(entries)) err('colonial.json must be an array');
  else validateColonial(entries, { catalogIds, err });
  if (!Array.isArray(rows)) err('colonial-independence.json must be an array');
  else validateIndependence(rows, { err });

  if (errors.length > 0) {
    console.error(`FAILED: ${errors.length} error(s) in the colonial data\n`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`OK: ${entries.length} colonial entries and ${rows.length} independence years validated`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));

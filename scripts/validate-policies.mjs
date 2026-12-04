#!/usr/bin/env node
/**
 * Validates src/data/policies.json against the schema in src/types/policy.ts.
 * Enum lists below are duplicated from src/types/policy.ts on purpose (this
 * script must run without a TS toolchain). Any schema change there must be
 * mirrored here in the same commit.
 *
 * It also checks the layers file (layers.json beside the policies file, so
 * src/data/layers.json by default): one valid layer for every entry and no key
 * that is not an entry. A policies file given on the command line with no
 * layers.json beside it (a draft in /tmp) skips that check and says so.
 *
 * Usage: node scripts/validate-policies.mjs [path/to/policies.json]
 * Exit 0 on success, exit 1 with a per-entry error list on failure.
 */

import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = process.argv[2] ?? join(root, 'src', 'data', 'policies.json');
const layersPath = join(dirname(dataPath), 'layers.json');

const COUNTRIES = [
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

const AFFECTED_POPULATIONS = [
  'early-childhood', 'primary', 'secondary', 'tertiary', 'indigenous', 'rural',
  'low-income', 'women-girls', 'teachers', 'all',
];

const ENTRY_TYPES = ['documented', 'listed'];

const EVIDENCE_RATINGS = ['high', 'moderate', 'emerging', 'low', 'none'];

const INSTRUMENT_TYPES = ['law', 'decree', 'program', 'plan'];

// PolicyLayer in src/types/policy.ts.
const LAYERS = ['institution', 'framework', 'plan', 'program'];

// Fields only a documented entry carries. A listed entry that has them should
// be promoted to documented instead.
const DOCUMENTED_ONLY = [
  'summaryLong', 'objectives', 'mechanisms', 'impactSummary', 'keyOutcomes',
  'evaluations', 'keyReferences',
];

const LISTED_SUMMARY_MAX = 220;
// Long epigraphs ("Ley N de AAAA por la cual ...") go in the summary; the name is the citation form.
const LISTED_NAME_LOCAL_MAX = 150;

const IMPLEMENTATION_STATUSES = ['approved', 'pilot', 'regional', 'national', 'scaled-down', 'ended'];

const METHODOLOGIES = [
  'rct', 'quasi-experimental', 'regression-discontinuity',
  'difference-in-differences', 'instrumental-variables', 'propensity-score',
  'descriptive', 'qualitative', 'systematic-review', 'meta-analysis',
];

const CURRENT_YEAR = new Date().getFullYear();
const EARLIEST_YEAR = 1800;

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

function validateSources(sources, err) {
  if (!Array.isArray(sources)) {
    err('sources must be an array');
    return;
  }
  sources.forEach((s, i) => {
    const at = `sources[${i}]`;
    if (!isSafeUrl(s?.url)) err(`${at}.url must start with http(s)://`);
    if (!isNonEmptyString(s?.label)) err(`${at}.label must be a non-empty string`);
    if (!isIsoDate(s?.accessed)) err(`${at}.accessed "${s?.accessed}" must be a YYYY-MM-DD date`);
  });
}

function validatePolicy(p, errors, byId) {
  const err = (msg) => errors.push(`[${p.id ?? '<no id>'}] ${msg}`);

  if (!isNonEmptyString(p.id)) err('id must be a non-empty string');
  else if (!/^[a-z0-9-]+$/.test(p.id)) err(`id "${p.id}" must be lowercase kebab-case`);

  if (!ENTRY_TYPES.includes(p.entryType)) {
    err(`entryType "${p.entryType}" must be one of: ${ENTRY_TYPES.join(', ')}`);
    return;
  }

  for (const field of ['name', 'summaryShort']) {
    if (!isNonEmptyString(p[field])) err(`${field} must be a non-empty string`);
  }

  if (!COUNTRIES.includes(p.country)) err(`country "${p.country}" is not a known country slug`);

  if (p.jurisdiction !== undefined && !isNonEmptyString(p.jurisdiction)) {
    err('jurisdiction must be a non-empty string when present (omit it for national policies)');
  }

  if (p.instrument !== undefined) {
    if (!INSTRUMENT_TYPES.includes(p.instrument?.type)) {
      err(`instrument.type "${p.instrument?.type}" must be one of: ${INSTRUMENT_TYPES.join(', ')}`);
    }
    if (p.instrument?.reference !== undefined && !isNonEmptyString(p.instrument.reference)) {
      err('instrument.reference must be a non-empty string when present');
    }
  }

  if (p.sources !== undefined) validateSources(p.sources, err);

  if (p.provenance !== undefined) {
    const nids = p.provenance?.siteal;
    if (typeof p.provenance !== 'object' || p.provenance === null) err('provenance must be an object');
    else if (nids !== undefined) {
      if (!Array.isArray(nids) || nids.length === 0 || !nids.every((n) => Number.isInteger(n) && n > 0)) {
        err(`provenance.siteal ${JSON.stringify(nids)} must be a non-empty array of positive integers`);
      } else if (nids.some((n, i) => i > 0 && n <= nids[i - 1])) {
        err(`provenance.siteal ${JSON.stringify(nids)} must be sorted ascending with no repeats`);
      }
    }
  }

  const c = p.lastChecked;
  if (!c || typeof c !== 'object') err('lastChecked { date, log } is required');
  else {
    if (!isIsoDate(c.date)) err(`lastChecked.date "${c.date}" must be a YYYY-MM-DD date`);
    if (!isNonEmptyString(c.log) || !c.log.startsWith('research/')) err('lastChecked.log must be a path under research/');
    else if (!existsSync(join(root, c.log))) err(`lastChecked.log "${c.log}" is not a file in the repository`);
  }

  if (!Number.isInteger(p.yearStart) || p.yearStart < EARLIEST_YEAR || p.yearStart > CURRENT_YEAR + 1) {
    err(`yearStart "${p.yearStart}" must be an integer between ${EARLIEST_YEAR} and ${CURRENT_YEAR + 1}`);
  }
  if (p.yearEnd !== undefined && p.yearEnd !== null) {
    if (!Number.isInteger(p.yearEnd) || p.yearEnd < p.yearStart) {
      err(`yearEnd "${p.yearEnd}" must be an integer >= yearStart`);
    }
  }

  if (typeof p.isActive !== 'boolean') err('isActive must be a boolean');
  if (p.isActive === true && Number.isInteger(p.yearEnd)) {
    // Warning only: an active policy normally has no end year.
    console.warn(`warn: [${p.id}] isActive is true but yearEnd is set`);
  }

  if (!IMPLEMENTATION_STATUSES.includes(p.implementationStatus)) {
    err(`implementationStatus "${p.implementationStatus}" must be one of: ${IMPLEMENTATION_STATUSES.join(', ')}`);
  }
  if (p.implementationStatus === 'approved' && p.isActive !== false) {
    err('implementationStatus "approved" (not yet running) needs isActive false');
  }

  if (!Array.isArray(p.policyTypes) || p.policyTypes.length === 0) {
    err('policyTypes must be a non-empty array');
  } else {
    for (const t of p.policyTypes) {
      if (!POLICY_TYPES.includes(t)) err(`policyTypes contains unknown value "${t}"`);
    }
  }

  if (!Array.isArray(p.affectedPopulations) || p.affectedPopulations.length === 0) {
    err('affectedPopulations must be a non-empty array');
  } else {
    for (const a of p.affectedPopulations) {
      if (!AFFECTED_POPULATIONS.includes(a)) err(`affectedPopulations contains unknown value "${a}"`);
    }
  }

  if (p.entryType === 'listed') validateListed(p, err, byId);
  else validateDocumented(p, err);
}

function validateListed(p, err, byId) {
  if (p.evidenceQuality !== 'not-reviewed' && p.evidenceQuality !== 'none') {
    err(`evidenceQuality "${p.evidenceQuality}" must be "not-reviewed" or "none" on a listed entry`);
  }
  const s = p.evidenceSearch;
  if (p.evidenceQuality === 'none') {
    if (!s || typeof s !== 'object') err('evidenceSearch is required when a listed entry has evidenceQuality "none"');
    else {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(s.searchedAt ?? '')) err('evidenceSearch.searchedAt must be YYYY-MM-DD');
      if (!Number.isInteger(s.searches) || s.searches < 1) err('evidenceSearch.searches must be a positive integer');
      if (!isNonEmptyString(s.log) || !s.log.startsWith('research/')) err('evidenceSearch.log must be a path under research/');
    }
  } else if (s !== undefined) {
    err('evidenceSearch belongs only on a listed entry with evidenceQuality "none"');
  }
  if (p.relatedDocumented !== undefined) {
    const target = byId.get(p.relatedDocumented);
    if (!target) err(`relatedDocumented "${p.relatedDocumented}" is not an entry in the catalog`);
    else if (target.entryType !== 'documented') err(`relatedDocumented "${p.relatedDocumented}" must name a documented entry`);
  }
  if (isNonEmptyString(p.nameLocal) && p.nameLocal.length > LISTED_NAME_LOCAL_MAX) {
    err(`nameLocal is ${p.nameLocal.length} characters; use the citation form (for example "Ley 715 de 2001"), at most ${LISTED_NAME_LOCAL_MAX}`);
  }
  if (isNonEmptyString(p.summaryShort) && p.summaryShort.length > LISTED_SUMMARY_MAX) {
    err(`summaryShort is ${p.summaryShort.length} characters; a listed entry allows ${LISTED_SUMMARY_MAX}`);
  }
  if (!Array.isArray(p.sources) || p.sources.length === 0) {
    err('sources must have at least one entry on a listed entry');
  }
  if (Array.isArray(p.policyTypes) && p.policyTypes.length > 3) {
    err('policyTypes may have at most 3 values on a listed entry');
  }
  if (isNonEmptyString(p.id) && Number.isInteger(p.yearStart)) {
    if (p.id.length > 64) err(`id is ${p.id.length} characters; listed ids are capped at 64`);
    if (!p.id.startsWith(`${p.country}-`) || !p.id.endsWith(`-${p.yearStart}`)) {
      err(`id must follow <country>-<slug>-<yearStart>, e.g. "${p.country}-ley-general-de-educacion-${p.yearStart}"`);
    }
  }
  for (const field of DOCUMENTED_ONLY) {
    if (p[field] !== undefined) err(`${field} belongs on a documented entry; set entryType to "documented"`);
  }
}

function validateDocumented(p, err) {
  if (p.relatedDocumented !== undefined) err('relatedDocumented belongs on a listed entry');
  if (p.evidenceSearch !== undefined) err('evidenceSearch belongs on a listed entry; a documented entry records its search in its evaluations');
  for (const field of ['summaryLong', 'mechanisms', 'impactSummary']) {
    if (!isNonEmptyString(p[field])) err(`${field} must be a non-empty string`);
  }

  if (!EVIDENCE_RATINGS.includes(p.evidenceQuality)) {
    err(`evidenceQuality "${p.evidenceQuality}" must be one of: ${EVIDENCE_RATINGS.join(', ')}`);
  }
  // A rating rests on studies: even "low" needs one descriptive study (CONTRIBUTING.md).
  if (p.evidenceQuality !== 'none' && (!Array.isArray(p.evaluations) || p.evaluations.length === 0)) {
    err(`evidenceQuality "${p.evidenceQuality}" needs at least one study in evaluations; with none, the rating is "none"`);
  }

  if (!Array.isArray(p.objectives) || p.objectives.length === 0 || !p.objectives.every(isNonEmptyString)) {
    err('objectives must be a non-empty array of strings');
  }

  if (!Array.isArray(p.keyOutcomes)) {
    err('keyOutcomes must be an array');
  } else {
    p.keyOutcomes.forEach((o, i) => {
      if (!isNonEmptyString(o.metric) || !isNonEmptyString(o.effect)) {
        err(`keyOutcomes[${i}] must have non-empty metric and effect`);
      }
    });
  }

  // Optional for policies without research yet; validated only when present.
  if (p.evaluations !== undefined) {
    if (!Array.isArray(p.evaluations)) {
      err('evaluations must be an array when present');
    } else {
      p.evaluations.forEach((s, i) => {
        const at = `evaluations[${i}]`;
        if (!isNonEmptyString(s.authors)) err(`${at}.authors must be a non-empty string`);
        if (!isNonEmptyString(s.title)) err(`${at}.title must be a non-empty string`);
        if (!isNonEmptyString(s.keyFinding)) err(`${at}.keyFinding must be a non-empty string`);
        if (!Number.isInteger(s.year)) err(`${at}.year must be an integer`);
        if (!METHODOLOGIES.includes(s.methodology)) err(`${at}.methodology "${s.methodology}" is unknown`);
        if (s.url !== undefined && !isSafeUrl(s.url)) err(`${at}.url must start with http(s)://`);
        if (s.doi !== undefined && !/^10\.\d{4,}\//.test(s.doi)) err(`${at}.doi "${s.doi}" is not a valid DOI`);
      });
    }
  }

  if (p.keyReferences !== undefined) {
    if (!Array.isArray(p.keyReferences)) {
      err('keyReferences must be an array when present');
    } else {
      p.keyReferences.forEach((r, i) => {
        const at = `keyReferences[${i}]`;
        if (!isNonEmptyString(r.authors)) err(`${at}.authors must be a non-empty string`);
        if (!isNonEmptyString(r.title)) err(`${at}.title must be a non-empty string`);
        if (!isNonEmptyString(r.source)) err(`${at}.source must be a non-empty string`);
        if (!Number.isInteger(r.year)) err(`${at}.year must be an integer`);
        if (r.url !== undefined && !isSafeUrl(r.url)) err(`${at}.url must start with http(s)://`);
        if (r.doi !== undefined && !/^10\.\d{4,}\//.test(r.doi)) err(`${at}.doi "${r.doi}" is not a valid DOI`);
      });
    }
  }
}

let policies;
try {
  policies = JSON.parse(readFileSync(dataPath, 'utf8'));
} catch (e) {
  console.error(`Failed to read or parse ${dataPath}: ${e.message}`);
  process.exit(1);
}

if (!Array.isArray(policies) || policies.length === 0) {
  console.error('policies.json must be a non-empty array');
  process.exit(1);
}

const errors = [];
const byId = new Map(policies.filter((p) => isNonEmptyString(p?.id)).map((p) => [p.id, p]));
const seenIds = new Set();
const seenSiteal = new Map();
for (const p of policies) {
  if (p.id && seenIds.has(p.id)) errors.push(`[${p.id}] duplicate id`);
  if (p.id) seenIds.add(p.id);
  // A SITEAL record belongs to one entry.
  const nids = Array.isArray(p.provenance?.siteal) ? p.provenance.siteal : [];
  for (const nid of new Set(nids)) {
    if (seenSiteal.has(nid)) errors.push(`[${p.id}] provenance.siteal ${nid} is already used by ${seenSiteal.get(nid)}`);
    else seenSiteal.set(nid, p.id);
  }
  validatePolicy(p, errors, byId);
}

// Layers: { "<policy id>": "<layer>" }, one key per entry, sorted by id.
let layersChecked = false;
if (existsSync(layersPath)) {
  layersChecked = true;
  let layers;
  try {
    layers = JSON.parse(readFileSync(layersPath, 'utf8'));
  } catch (e) {
    errors.push(`layers.json: cannot be read or parsed: ${e.message}`);
  }
  if (layers !== undefined) {
    if (!layers || typeof layers !== 'object' || Array.isArray(layers)) {
      errors.push('layers.json: must be an object of policy id to layer');
    } else {
      for (const p of policies) {
        if (!isNonEmptyString(p?.id)) continue;
        if (!Object.hasOwn(layers, p.id)) errors.push(`[${p.id}] has no layer in layers.json`);
        else if (!LAYERS.includes(layers[p.id])) {
          errors.push(`[${p.id}] layer "${layers[p.id]}" in layers.json must be one of ${LAYERS.join(', ')}`);
        }
      }
      for (const id of Object.keys(layers)) {
        if (!byId.has(id)) errors.push(`layers.json: "${id}" is not a policy id`);
      }
      const keys = Object.keys(layers);
      if (keys.some((id, i) => i > 0 && keys[i - 1] > id)) errors.push('layers.json: keys must be sorted by id');
    }
  }
} else if (process.argv[2] === undefined) {
  errors.push(`layers.json: ${layersPath} is missing`);
}

if (errors.length > 0) {
  console.error(`FAILED: ${errors.length} error(s) in ${dataPath}\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const listedCount = policies.filter((p) => p.entryType === 'listed').length;
console.log(
  `OK: ${policies.length} policies validated (${policies.length - listedCount} documented, ${listedCount} listed)` +
    (layersChecked ? ', every one with a layer' : `; no layers.json beside ${dataPath}, layers not checked`)
);

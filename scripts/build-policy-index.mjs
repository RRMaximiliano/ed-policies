#!/usr/bin/env node
// Builds src/data/generated/policy-index.json: the fields the home page browser
// needs (table, cards, timeline, filters, counts, short-field search, compare
// tray, command palette) for every policy. The home page imports this instead
// of policies.json, so its bundle does not carry the full reviews. The dialog
// fetches a full record from /data/policies/<id>.json, and long-text search
// fetches /data/search-text.json; both are route handlers under src/app/data.
//
// For each language in LANGS it also writes policies.<lang>.json, the catalog as
// that language's pages show it (scripts/lib/localize.mjs: a current translation
// or the English text marked untranslated), and policy-index.<lang>.json from it.
// The /<lang> pages and the /data/<lang>/ route handlers read those.
//
// It also writes colonial.<lang>.json and colonial-independence.<lang>.json, the
// colonial page's data (src/data/colonial.json and colonial-independence.json) as
// that language shows it, read through src/data/colonial.ts.
//
// Every entry carries its layer from src/data/layers.json (scripts/lib/layers.mjs).
//
// The output is gitignored and rebuilt by predev, prebuild and pretypecheck.
// Keep INDEX_FIELDS in step with PolicyIndexEntry in src/types/policy.ts.

import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  loadColonialTranslations,
  loadTranslations,
  localizeCatalog,
  localizeColonialEntry,
  localizeIndependenceRow,
} from './lib/localize.mjs';
import { loadLayers, withLayers } from './lib/layers.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const input = join(root, 'src/data/policies.json');
const generated = join(root, 'src/data/generated');

/** Languages besides English. Each gets a localized catalog and index. */
export const LANGS = ['es'];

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
  'layer',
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
// evaluations (the date the catalog last changed for a reader), and the year
// filter's bounds: the earliest start year, and the later of the latest start
// year and the year of that date. The bounds come from the data, never from
// the clock, so the prerendered page and a visitor in a later year agree, and
// a saved link means the same years until the catalog changes. Shared by
// every language.
export function catalogMeta(policies) {
  const dates = policies.flatMap((p) => [p.lastChecked?.date, p.evidenceSearch?.searchedAt]).filter(Boolean);
  const updated = dates.sort().at(-1) ?? null;
  const starts = policies.map((p) => p.yearStart);
  const latest = updated ? [...starts, Number(updated.slice(0, 4))] : starts;
  return {
    updated,
    earliestYear: starts.length ? Math.min(...starts) : null,
    latestYear: latest.length ? Math.max(...latest) : null,
  };
}

// Rewrite only on change so a running dev server does not reload for nothing.
function writeIfChanged(file, json) {
  if (existsSync(file) && readFileSync(file, 'utf8') === json) return false;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, json);
  return true;
}

function writeIndex(file, policies) {
  const json = `${JSON.stringify(policies.map(toIndexEntry))}\n`;
  if (writeIfChanged(join(generated, file), json)) console.log(`${file}: ${policies.length} entries, ${json.length} bytes`);
}

function main() {
  const policies = withLayers(JSON.parse(readFileSync(input, 'utf8')), loadLayers(root));
  writeIndex('policy-index.json', policies);
  writeIfChanged(join(generated, 'catalog-meta.json'), `${JSON.stringify(catalogMeta(policies))}\n`);
  for (const lang of LANGS) {
    const { records, translated } = localizeCatalog(policies, loadTranslations(root, lang));
    if (writeIfChanged(join(generated, `policies.${lang}.json`), `${JSON.stringify(records)}\n`)) {
      console.log(`policies.${lang}.json: ${translated} of ${records.length} entries translated`);
    }
    writeIndex(`policy-index.${lang}.json`, records);

    const colonial = loadColonialTranslations(root, lang);
    const entries = readJson('src/data/colonial.json').map((c) => localizeColonialEntry(c, colonial.entries.get(c.id)));
    const rows = readJson('src/data/colonial-independence.json').map((r) =>
      localizeIndependenceRow(r, colonial.independence.get(r.country)),
    );
    if (writeIfChanged(join(generated, `colonial.${lang}.json`), `${JSON.stringify(entries)}\n`)) {
      console.log(`colonial.${lang}.json: ${entries.filter((c) => !c.untranslated).length} of ${entries.length} entries translated`);
    }
    writeIfChanged(join(generated, `colonial-independence.${lang}.json`), `${JSON.stringify(rows)}\n`);
  }
}

function readJson(file) {
  return JSON.parse(readFileSync(join(root, file), 'utf8'));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();

#!/usr/bin/env node
// Writes the catalog as downloadable files for researchers:
//
//   public/data/policies.json  the full catalog: src/data/policies.json with each entry's
//                              layer from src/data/layers.json, after entryType
//   public/data/policies.csv   one row per policy, flat fields
//   public/data/studies.csv    one row per evaluation study of a documented policy
//
//   node scripts/export-data.mjs [--out public/data]
//
// Runs before `next build` and `next dev` (package.json prebuild and predev), so the
// static export carries out/data/. public/data/ is generated and not committed.
// The CSVs are UTF-8 with a byte order mark so Excel reads accents correctly, with
// CRLF line ends and RFC 4180 quoting. List fields are joined with "; ". Enum fields
// keep the codes used in policies.json (country "costa-rica", evidence "not-reviewed").
// studyCount is empty for a listed entry: nobody has looked for studies, so zero
// would be false (the same rule as studyCount() in src/lib/format.ts).

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLayers, withLayers } from './lib/layers.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const POLICY_COLUMNS = [
  'id',
  'entryType',
  'layer',
  'name',
  'nameLocal',
  'acronym',
  'country',
  'jurisdiction',
  'instrumentType',
  'instrumentReference',
  'yearStart',
  'yearEnd',
  'isActive',
  'implementationStatus',
  'policyTypes',
  'affectedPopulations',
  'summaryShort',
  'evidenceQuality',
  'studyCount',
  'firstSourceUrl',
  'pageUrl',
];

export const STUDY_COLUMNS = ['policyId', 'authors', 'year', 'title', 'journal', 'doi', 'url', 'methodology', 'keyFinding'];

// SITE_URL lives in src/lib/site.ts; read it from there so the two never drift.
export async function readSiteUrl(root = ROOT) {
  const src = await readFile(path.join(root, 'src/lib/site.ts'), 'utf8');
  const origin = src.match(/SITE_ORIGIN\s*=\s*'([^']+)'/)?.[1];
  const suffix = src.match(/SITE_URL\s*=\s*`\$\{SITE_ORIGIN\}([^`]*)`/)?.[1];
  if (!origin || suffix === undefined) throw new Error('could not read SITE_ORIGIN and SITE_URL from src/lib/site.ts');
  return `${origin}${suffix}`;
}

function cell(value) {
  if (value === undefined || value === null) return '';
  const s = String(value);
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

export function toCsv(columns, rows) {
  const lines = [columns.join(','), ...rows.map((row) => columns.map((c) => cell(row[c])).join(','))];
  return `﻿${lines.join('\r\n')}\r\n`;
}

export function policyRows(policies, siteUrl) {
  return policies.map((p) => ({
    id: p.id,
    entryType: p.entryType,
    layer: p.layer,
    name: p.name,
    nameLocal: p.nameLocal,
    acronym: p.acronym,
    country: p.country,
    jurisdiction: p.jurisdiction,
    instrumentType: p.instrument?.type,
    instrumentReference: p.instrument?.reference,
    yearStart: p.yearStart,
    yearEnd: p.yearEnd,
    isActive: p.isActive,
    implementationStatus: p.implementationStatus,
    policyTypes: (p.policyTypes ?? []).join('; '),
    affectedPopulations: (p.affectedPopulations ?? []).join('; '),
    summaryShort: p.summaryShort,
    evidenceQuality: p.evidenceQuality,
    studyCount: p.entryType === 'documented' ? (p.evaluations?.length ?? 0) : null,
    firstSourceUrl: p.sources?.[0]?.url,
    pageUrl: `${siteUrl}/policies/${p.id}`,
  }));
}

export function studyRows(policies) {
  return policies.flatMap((p) =>
    p.entryType === 'documented' ? (p.evaluations ?? []).map((s) => ({ policyId: p.id, ...s })) : [],
  );
}

// The downloadable JSON: each entry as stored, with its layer after entryType.
export function catalogJson(policies) {
  const records = policies.map(({ id, entryType, layer, ...rest }) => ({ id, entryType, layer, ...rest }));
  return `${JSON.stringify(records, null, 2)}\n`;
}

export async function exportData({ root = ROOT, outDir = path.join(root, 'public/data') } = {}) {
  const raw = await readFile(path.join(root, 'src/data/policies.json'), 'utf8');
  const policies = withLayers(JSON.parse(raw), loadLayers(root));
  const siteUrl = await readSiteUrl(root);
  const policyCsv = policyRows(policies, siteUrl);
  const studyCsv = studyRows(policies);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'policies.json'), catalogJson(policies));
  await writeFile(path.join(outDir, 'policies.csv'), toCsv(POLICY_COLUMNS, policyCsv));
  await writeFile(path.join(outDir, 'studies.csv'), toCsv(STUDY_COLUMNS, studyCsv));
  return { policies: policyCsv.length, studies: studyCsv.length, outDir };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const at = process.argv.indexOf('--out');
  const outDir = at >= 0 ? path.resolve(process.argv[at + 1]) : undefined;
  const r = await exportData(outDir ? { outDir } : {});
  console.log(`export-data: ${r.policies} policies, ${r.studies} studies -> ${path.relative(ROOT, r.outDir) || '.'}`);
}

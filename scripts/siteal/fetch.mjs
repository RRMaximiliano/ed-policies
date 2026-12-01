#!/usr/bin/env node
// Fetch the SITEAL (IIEP-UNESCO) policy database for the catalog expansion.
//
//   node scripts/siteal/fetch.mjs --snapshot
//     Writes research/siteal/raw/accion.json: the full API listing sorted by nid,
//     plus a map from SITEAL country ids to country slugs (read from one detail
//     page per country, because the API has no country endpoint).
//
//   node scripts/siteal/fetch.mjs --country mexico [--retry-failures]
//     Reads the snapshot, fetches the detail page of every record of that
//     country with base_type 1 (program), 2 (law or decree) or 27 (strategy or
//     plan), and merges the results into research/siteal/details/<country>.json,
//     sorted by nid. A failed request keeps the record an earlier run wrote.
//     --retry-failures fetches only the nids with no record or listed in
//     `failures`.
//
// Requests are sequential with a short delay and one retry.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'research/siteal');
const API = 'https://siteal.iiep.unesco.org/api/v1/accion';
const USER_AGENT = 'ed-policies-catalog/1.0 (static education policy catalog)';
const DELAY_MS = 800;
const KEEP_BASE_TYPES = [1, 2, 27];

// SITEAL country slugs (from /pais/<slug>) use underscores and Spanish names;
// the repo's Country values use hyphens and English names.
const SITEAL_TO_REPO_COUNTRY = {
  brasil: 'brazil',
  republica_dominicana: 'dominican-republic',
};
const repoCountry = (slug) => SITEAL_TO_REPO_COUNTRY[slug] ?? slug.replace(/_/g, '-');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = () => new Date().toISOString().slice(0, 10);

async function get(url, { json = false } = {}) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return json ? await res.json() : await res.text();
    } catch (err) {
      if (attempt === 2) throw new Error(`${url}: ${err.message}`);
      await sleep(DELAY_MS * 3);
    }
  }
}

async function writeJson(file, data) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(data, null, 2) + '\n');
}

// --- HTML parsing (Drupal markup of /bdnp/<nid>/<slug>) ---

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decode(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

function text(html) {
  return decode(
    html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|li|div|h\d)>/gi, '\n')
      .replace(/<[^>]+>/g, ''),
  )
    .split('\n')
    .map((l) => l.replace(/[\s ]+/g, ' ').trim())
    .filter(Boolean)
    .join('\n');
}

function section(html, startMarker, endMarker) {
  const i = html.indexOf(startMarker);
  if (i < 0) return '';
  const j = endMarker ? html.indexOf(endMarker, i) : -1;
  return j < 0 ? html.slice(i) : html.slice(i, j);
}

function toInt(s) {
  const n = Number.parseInt(s, 10);
  return Number.isFinite(n) ? n : null;
}

export function parseDetail(html) {
  const title = html.match(/<h3 class="siteal2022block-title">([\s\S]*?)<\/h3>/);
  const country = html.match(/siteal2022block-subtitle">\s*<a href="\/pais\/([^"]+)">/);
  const data = section(html, 'sit_node-detail-data', 'sit_node-detail-ficha');
  const ficha = section(html, 'sit_node-detail-ficha', '</article>');

  const subjects = [...data.matchAll(/<span class="badge badge-([^"]+)">([\s\S]*?)<\/span>/g)].map(
    ([, slug, label]) => ({ slug, label: text(label) }),
  );

  const body = data.match(
    /fmod_view-field-body">\s*<div class="fmod_view-value">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/,
  );

  const files = [...data.matchAll(/<li class="file_([^"]*)">\s*<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(
    ([, kind, url, label]) => ({
      kind,
      url: decode(url),
      label: text(label.replace(/<span class="file_details">[\s\S]*?<\/span>/, '')),
    }),
  );

  const fields = {};
  for (const [, key, label, value] of ficha.matchAll(
    /fmod_view-field-([a-z_]+)">\s*<div class="fmod_view-label">([\s\S]*?)<\/div>\s*<div class="fmod_view-value">([\s\S]*?)<\/div>\s*<\/div>/g,
  )) {
    fields[key] = { label: text(label), value: text(value) };
  }

  return {
    title: title ? text(title[1]) : null,
    sitealCountry: country ? country[1] : null,
    subjects,
    description: body ? text(body[1]) || null : null,
    documentType: fields.type?.value ?? null,
    issuingAgency: fields.institution?.value ?? null,
    year: toInt(fields.year_publication?.value ?? ''),
    yearLastModified: toInt(fields.year_last_update?.value ?? ''),
    yearEnd: toInt(fields.year_end?.value ?? ''),
    // "Vigente: No" marks a record SITEAL considers no longer in force; absent means no flag.
    inForce: fields.active ? fields.active.value === 'Sí' : null,
    pdfUrl: files.find((f) => f.kind === 'PDF')?.url ?? null,
    files,
    otherFields: Object.fromEntries(
      Object.entries(fields).filter(
        ([k]) => !['type', 'institution', 'year_publication', 'year_last_update', 'year_end', 'active'].includes(k),
      ),
    ),
  };
}

// --- commands ---

async function snapshot() {
  const { nodes } = await get(API, { json: true });
  nodes.sort((a, b) => a.nid - b.nid);

  // One detail page per SITEAL country id gives its slug.
  const countries = {};
  const firstByCountry = new Map();
  for (const n of nodes) if (!firstByCountry.has(n.country)) firstByCountry.set(n.country, n);
  for (const [id, node] of [...firstByCountry].sort((a, b) => a[0] - b[0])) {
    await sleep(DELAY_MS);
    const slug = parseDetail(await get(node.url)).sitealCountry;
    countries[id] = { siteal: slug, repo: repoCountry(slug) };
  }

  const file = path.join(OUT, 'raw/accion.json');
  await writeJson(file, { source: API, fetchedAt: today(), count: nodes.length, countries, nodes });
  console.log(`wrote ${path.relative(ROOT, file)}: ${nodes.length} records, ${Object.keys(countries).length} countries`);
}

// Merges into an existing details file: a nid that fetches replaces its record, a
// nid that fails keeps its earlier record and is listed in `failures` with
// `keptEarlier: true`, so a flaky rerun never loses good records. With
// retryFailures, only nids that have no record or are listed in `failures` are
// fetched. Records of nids that left the snapshot's target list are dropped.
export async function details(country, { retryFailures = false, getPage = get, outDir = OUT, delayMs = DELAY_MS } = {}) {
  const raw = JSON.parse(await readFile(path.join(outDir, 'raw/accion.json'), 'utf8'));
  const entry = Object.entries(raw.countries).find(([, c]) => c.repo === country || c.siteal === country);
  if (!entry) throw new Error(`unknown country "${country}"; run --snapshot first`);
  const countryId = Number(entry[0]);

  const targets = raw.nodes
    .filter((n) => n.country === countryId && KEEP_BASE_TYPES.includes(n.base_type))
    .sort((a, b) => a.nid - b.nid);

  const file = path.join(outDir, `details/${country}.json`);
  const existing = JSON.parse(await readFile(file, 'utf8').catch(() => 'null'));
  if (retryFailures && !existing) throw new Error(`--retry-failures needs an existing ${path.relative(ROOT, file)}`);
  const byNid = new Map((existing?.records ?? []).map((r) => [r.nid, r]));
  const failedBefore = new Set((existing?.failures ?? []).map((f) => f.nid));
  const toFetch = retryFailures ? targets.filter((n) => !byNid.has(n.nid) || failedBefore.has(n.nid)) : targets;

  const failures = [];
  const started = Date.now();
  for (const n of toFetch) {
    await sleep(delayMs);
    try {
      const parsed = parseDetail(await getPage(n.url));
      byNid.set(n.nid, {
        nid: n.nid,
        url: n.url,
        fetchedAt: today(),
        baseType: n.base_type,
        active: n.active,
        apiYearPublication: n.year_publication ?? null,
        apiYearLastUpdate: n.year_last_update ?? null,
        apiYearEnd: n.year_end ?? null,
        ...parsed,
      });
      process.stdout.write('.');
    } catch (err) {
      failures.push({ nid: n.nid, url: n.url, error: err.message, ...(byNid.has(n.nid) ? { keptEarlier: true } : {}) });
      process.stdout.write('x');
    }
  }
  process.stdout.write('\n');

  const targetNids = new Set(targets.map((n) => n.nid));
  const dropped = [...byNid.keys()].filter((nid) => !targetNids.has(nid));
  const records = targets.map((n) => byNid.get(n.nid)).filter(Boolean);

  await writeJson(file, {
    country,
    sitealCountryId: countryId,
    baseTypes: KEEP_BASE_TYPES,
    snapshotFetchedAt: raw.fetchedAt,
    fetchedAt: today(),
    count: records.length,
    failures,
    records,
  });
  const secs = ((Date.now() - started) / 1000).toFixed(0);
  const kept = failures.filter((f) => f.keptEarlier).length;
  console.log(
    `wrote ${path.relative(ROOT, file)}: ${records.length} records, ${toFetch.length} requests, ` +
      `${failures.length} failures (${kept} kept an earlier record), ${dropped.length} dropped (not in snapshot), ${secs}s`,
  );
  if (failures.length) process.exitCode = 1;
}

async function main(args) {
  const ci = args.indexOf('--country');
  if (!args.includes('--snapshot') && ci < 0) {
    console.error('usage: fetch.mjs --snapshot | --country <slug> [--retry-failures]');
    process.exitCode = 2;
    return;
  }
  if (args.includes('--snapshot')) await snapshot();
  if (ci >= 0) await details(args[ci + 1], { retryFailures: args.includes('--retry-failures') });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));

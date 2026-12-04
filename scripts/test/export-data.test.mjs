import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { exportData, policyRows, readSiteUrl, studyRows, toCsv } from '../export-data.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const FIXTURE = path.join(HERE, 'fixtures/policies.json');

// A minimal RFC 4180 reader, enough to round-trip what toCsv writes.
function parseCsv(text) {
  assert.equal(text.charCodeAt(0), 0xfeff, 'starts with a byte order mark');
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 1; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i += 1; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\r' && text[i + 1] === '\n') { row.push(field); rows.push(row); row = []; field = ''; i += 1; }
    else field += ch;
  }
  assert.equal(field, '', 'ends with a line break');
  const [header, ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, j) => [h, r[j]])));
}

test('toCsv quotes commas, quotes and line breaks and leaves empty cells for missing values', () => {
  const csv = toCsv(['a', 'b', 'c'], [{ a: 'x, y', b: 'say "hi"', c: undefined }, { a: 'one\ntwo', b: 0, c: false }]);
  assert.equal(csv, '﻿a,b,c\r\n"x, y","say ""hi""",\r\n"one\ntwo",0,false\r\n');
});

test('readSiteUrl matches the production URL in src/lib/site.ts', async () => {
  assert.equal(await readSiteUrl(ROOT), 'https://www.rrmaximiliano.com/ed-policies');
});

test('policy and study rows flatten the fixture', async () => {
  const policies = JSON.parse(await readFile(FIXTURE, 'utf8'));
  const rows = policyRows(policies, 'https://site.test/base');
  assert.equal(rows.length, 3);
  const [beca, none, listed] = rows;
  assert.equal(beca.instrumentType, 'program');
  assert.equal(beca.instrumentReference, 'D.S. 017-2011-ED');
  assert.equal(beca.policyTypes, 'higher-ed-access; financing');
  assert.equal(beca.studyCount, 2);
  assert.equal(beca.firstSourceUrl, 'https://www.pronabec.gob.pe/beca-18/');
  assert.equal(beca.pageUrl, 'https://site.test/base/policies/peru-beca-18');
  assert.equal(none.studyCount, 0, 'a documented policy with no studies counts zero');
  assert.equal(listed.studyCount, null, 'a listed policy has no count');
  assert.equal(listed.jurisdiction, 'Ceará');
  assert.equal(listed.firstSourceUrl, 'https://ceara.test/lei');

  const studies = studyRows(policies);
  assert.deepEqual(studies.map((s) => s.policyId), ['peru-beca-18', 'peru-beca-18']);
  assert.equal(studies[1].url, 'https://example.test/paper');
});

test('exportData writes three files that round-trip', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'export-data-'));
  await mkdir(path.join(root, 'src/data'), { recursive: true });
  await mkdir(path.join(root, 'src/lib'), { recursive: true });
  await copyFile(FIXTURE, path.join(root, 'src/data/policies.json'));
  await copyFile(path.join(HERE, 'fixtures/layers.json'), path.join(root, 'src/data/layers.json'));
  await writeFile(
    path.join(root, 'src/lib/site.ts'),
    "export const SITE_ORIGIN = 'https://site.test';\nexport const SITE_URL = `${SITE_ORIGIN}/base`;\n",
  );
  const outDir = path.join(root, 'out');
  const r = await exportData({ root, outDir });
  assert.deepEqual([r.policies, r.studies], [3, 2]);

  // The stored entries, each with its layer after entryType.
  const json = JSON.parse(await readFile(path.join(outDir, 'policies.json'), 'utf8'));
  const fixture = JSON.parse(await readFile(FIXTURE, 'utf8'));
  const withoutLayer = json.map((p) => {
    const copy = { ...p };
    delete copy.layer;
    return copy;
  });
  assert.deepEqual(withoutLayer, fixture);
  assert.deepEqual(json.map((p) => p.layer), ['program', 'program', 'framework']);
  assert.deepEqual(Object.keys(json[0]).slice(0, 3), ['id', 'entryType', 'layer']);

  const policies = parseCsv(await readFile(path.join(outDir, 'policies.csv'), 'utf8'));
  assert.equal(policies.length, 3);
  assert.equal(policies[0].nameLocal, 'Programa Nacional de Becas "Beca 18"');
  assert.equal(policies[0].summaryShort, 'Scholarships for low-income students, covering tuition, books and living costs.');
  assert.equal(policies[0].yearEnd, '');
  assert.equal(policies[0].isActive, 'true');
  assert.equal(policies[2].studyCount, '');
  assert.equal(policies[2].layer, 'framework');
  assert.equal(policies[2].pageUrl, 'https://site.test/base/policies/brazil-ceara-lei-1');

  const studies = parseCsv(await readFile(path.join(outDir, 'studies.csv'), 'utf8'));
  assert.equal(studies.length, 2);
  assert.equal(studies[0].authors, 'Bertrán, Ana and Núñez, José');
  assert.equal(studies[0].title, 'Línea de base\nsegunda parte');
  assert.equal(studies[0].journal, 'Economía');
  assert.equal(studies[0].url, '');
  assert.equal(studies[1].methodology, 'rct');
});

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const VALIDATOR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../validate-policies.mjs');

const listed = (id, extra = {}) => ({
  id, entryType: 'listed', name: id, country: 'mexico', instrument: { type: 'law' }, yearStart: 2019,
  isActive: true, implementationStatus: 'national', policyTypes: ['governance'], affectedPopulations: ['all'],
  summaryShort: 'A law.', evidenceQuality: 'not-reviewed',
  lastChecked: { date: '2026-12-01', log: 'research/siteal/summary-pass/mexico.json' },
  sources: [{ url: 'https://example.gob/ley', label: 'DOF', accessed: '2026-11-30' }],
  ...extra,
});
const documented = (id) => ({
  ...listed(id), entryType: 'documented', evidenceQuality: 'none', summaryLong: 'Long.', objectives: ['x'],
  mechanisms: 'M.', impactSummary: 'I.', keyOutcomes: [],
});

async function validate(t, data) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'validate-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'p.json');
  await writeFile(file, JSON.stringify(data));
  try {
    return { ok: true, out: execFileSync('node', [VALIDATOR, file], { stdio: 'pipe', encoding: 'utf8' }) };
  } catch (err) {
    return { ok: false, out: err.stderr };
  }
}

test('lastChecked is required, dated, and names a log in the repository', async (t) => {
  assert.equal((await validate(t, [listed('mexico-a-2019')])).ok, true);
  const missing = await validate(t, [listed('mexico-a-2019', { lastChecked: undefined })]);
  assert.match(missing.out, /lastChecked \{ date, log \} is required/);
  const badDate = await validate(t, [listed('mexico-a-2019', { lastChecked: { date: '2026-13-01', log: 'research/siteal/summary-pass/mexico.json' } })]);
  assert.match(badDate.out, /lastChecked.date "2026-13-01"/);
  const outside = await validate(t, [listed('mexico-a-2019', { lastChecked: { date: '2026-12-01', log: 'src/data/policies.json' } })]);
  assert.match(outside.out, /lastChecked.log must be a path under research\//);
  const absent = await validate(t, [listed('mexico-a-2019', { lastChecked: { date: '2026-12-01', log: 'research/nope.json' } })]);
  assert.match(absent.out, /"research\/nope.json" is not a file in the repository/);
});

test('relatedDocumented must name a documented entry and sit on a listed one', async (t) => {
  assert.equal((await validate(t, [documented('mexico-d-2019'), listed('mexico-a-2019', { relatedDocumented: 'mexico-d-2019' })])).ok, true);
  const unknown = await validate(t, [listed('mexico-a-2019', { relatedDocumented: 'mexico-x-2019' })]);
  assert.match(unknown.out, /relatedDocumented "mexico-x-2019" is not an entry in the catalog/);
  const toListed = await validate(t, [listed('mexico-b-2019'), listed('mexico-a-2019', { relatedDocumented: 'mexico-b-2019' })]);
  assert.match(toListed.out, /must name a documented entry/);
  const onDocumented = await validate(t, [{ ...documented('mexico-d-2019'), relatedDocumented: 'mexico-d-2019' }]);
  assert.match(onDocumented.out, /relatedDocumented belongs on a listed entry/);
});

test('a documented rating above none needs at least one study', async (t) => {
  const unrated = await validate(t, [{ ...documented('mexico-d-2019'), evidenceQuality: 'low' }]);
  assert.match(unrated.out, /evidenceQuality "low" needs at least one study in evaluations/);
  const study = { authors: 'A', year: 2020, title: 'T', journal: 'J', url: 'https://example.org/t', methodology: 'descriptive', keyFinding: 'F.' };
  assert.equal((await validate(t, [{ ...documented('mexico-d-2019'), evidenceQuality: 'low', evaluations: [study] }])).ok, true);
});

// Defect 7: provenance.siteal held one nid, so a policy with two SITEAL records (a
// law and its program record) kept one and merge.mjs warned about the other.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { mergeCountry } from '../merge.mjs';
import { migrateEntry } from '../migrate-provenance.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const VALIDATOR = path.join(REPO, 'scripts/validate-policies.mjs');

const listed = (id, siteal, extra = {}) => ({
  id, entryType: 'listed', name: id, country: 'mexico', instrument: { type: 'law' }, yearStart: 2019,
  isActive: true, implementationStatus: 'national', policyTypes: ['governance'], affectedPopulations: ['all'],
  summaryShort: 'A law.', evidenceQuality: 'not-reviewed',
  lastChecked: { date: '2026-12-01', log: 'research/siteal/summary-pass/mexico.json' },
  sources: [{ url: 'https://example.gob/ley', label: 'DOF', accessed: '2026-11-30' }],
  ...(siteal ? { provenance: { siteal } } : {}), ...extra,
});
const documented = (id, siteal) => ({
  ...listed(id, siteal), entryType: 'documented', evidenceQuality: 'none', summaryLong: 'Long.', objectives: ['x'],
  mechanisms: 'M.', impactSummary: 'I.', keyOutcomes: [],
});

// Existing catalog: a documented reform that already has one SITEAL record.
const policies = [documented('mexico-2019-reform', [100])];
const triage = [
  { nid: 100, decision: 'duplicate', duplicateOf: 'mexico-2019-reform' },
  { nid: 200, decision: 'duplicate', duplicateOf: 'mexico-2019-reform' }, // a second record of the same reform
  { nid: 300, decision: 'keep' },
  { nid: 301, decision: 'duplicate', duplicateOf: 'mexico-ley-general-2019' }, // a second record of an incoming entry
  { nid: 400, decision: 'keep' },
  { nid: 401, decision: 'duplicate', duplicateOf: 'mexico-held-program-2020' }, // its target is held
];
const incoming = [listed('mexico-ley-general-2019', [300], { _yearUrl: 'https://example.gob/ley' })];
const held = [{ nid: 400, id: 'mexico-held-program-2020', name: 'Held program', missing: ['statusUrl'], note: '' }];

test('old merge: a second SITEAL record of an existing entry is a warning', async (t) => {
  let old;
  try {
    old = execFileSync('git', ['-C', REPO, 'show', 'fcd69796:scripts/siteal/merge.mjs']).toString();
  } catch {
    t.skip('fcd69796 is not in this checkout');
    return;
  }
  const dir = await mkdtemp(path.join(os.tmpdir(), 'siteal-old-merge-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(path.join(dir, 'scripts/siteal'), { recursive: true });
  await writeFile(path.join(dir, 'scripts/siteal/merge.mjs'), old);
  const oldShape = [documented('mexico-2019-reform', 100)];
  await writeFile(path.join(dir, 'p.json'), JSON.stringify(oldShape));
  for (const [sub, data] of [['entries', [listed('mexico-ley-general-2019', 300)]], ['gaps', []], ['triage', triage]]) {
    await mkdir(path.join(dir, 'research/siteal', sub), { recursive: true });
    await writeFile(path.join(dir, 'research/siteal', sub, 'mexico.json'), JSON.stringify(data));
  }
  const run = spawnSync('node', ['scripts/siteal/merge.mjs', '--country', 'mexico', '--target', 'p.json'], { cwd: dir, encoding: 'utf8' });
  assert.equal(JSON.parse(await readFile(path.join(dir, 'p.json'), 'utf8'))[0].provenance.siteal, 100);
  assert.match(run.stderr, /nid 200: mexico-2019-reform already has provenance.siteal 100; left as is/);
});

test('a duplicate appends its nid to the existing entry', () => {
  const { policies: out, stats } = mergeCountry({ policies, incoming, triage, held, country: 'mexico' });
  assert.deepEqual(out[0].provenance.siteal, [100, 200]);
  assert.equal(stats.provenanceAdded, 1);
  assert.deepEqual(stats.warnings, []);
});

test('a duplicate of an incoming entry appends to it, and notes are stripped', () => {
  const { policies: out } = mergeCountry({ policies, incoming, triage, held, country: 'mexico' });
  const added = out.find((p) => p.id === 'mexico-ley-general-2019');
  assert.deepEqual(added.provenance.siteal, [300, 301]);
  assert.equal('_yearUrl' in added, false);
});

test('a duplicate of a held row is counted, not warned', () => {
  const { stats } = mergeCountry({ policies, incoming, triage, held, country: 'mexico' });
  assert.deepEqual(stats.duplicatesOfHeld, [401]);
  assert.deepEqual(stats.warnings, []);
});

test('an incoming entry matches an existing one on any shared nid', () => {
  const existing = [listed('mexico-old-name-2018', [301])];
  const { policies: out, stats } = mergeCountry({
    policies: existing, incoming: [listed('mexico-ley-general-2019', [300, 301])], triage: [], country: 'mexico', refresh: true,
  });
  assert.deepEqual(out.map((p) => p.id), ['mexico-ley-general-2019']);
  assert.equal(stats.refreshed, 1);
});

test('two runs give the same catalog', () => {
  const once = mergeCountry({ policies, incoming, triage, held, country: 'mexico', refresh: true }).policies;
  const twice = mergeCountry({ policies: once, incoming, triage, held, country: 'mexico', refresh: true });
  assert.equal(JSON.stringify(twice.policies), JSON.stringify(once));
  assert.equal(twice.stats.refreshed + twice.stats.added + twice.stats.provenanceAdded + twice.stats.removed, 0);
});

test('merge refuses the old number form', () => {
  assert.throws(() => mergeCountry({ policies: [documented('x', 5)], incoming: [], triage: [], country: 'mexico' }), /migrate-provenance/);
});

test('migration turns a number into a sorted, unique array and is idempotent', () => {
  assert.deepEqual(migrateEntry({ id: 'a', provenance: { siteal: 42 } }).provenance, { siteal: [42] });
  assert.deepEqual(migrateEntry({ id: 'a', provenance: { siteal: [9, 3, 9] } }).provenance, { siteal: [3, 9] });
  const once = migrateEntry({ id: 'a', provenance: { siteal: 42 } });
  assert.deepEqual(migrateEntry(once), once);
  assert.deepEqual(migrateEntry({ id: 'b' }), { id: 'b' });
});

async function validate(t, data) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'siteal-validate-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'p.json');
  await writeFile(file, JSON.stringify(data));
  try {
    return { ok: true, out: execFileSync('node', [VALIDATOR, file], { stdio: 'pipe', encoding: 'utf8' }) };
  } catch (err) {
    return { ok: false, out: err.stderr };
  }
}

test('validator: sorted unique arrays pass, other shapes fail', async (t) => {
  assert.equal((await validate(t, [listed('mexico-a-2019', [3, 9])])).ok, true);
  const number = await validate(t, [listed('mexico-a-2019', 3)]);
  assert.match(number.out, /must be a non-empty array of positive integers/);
  const unsorted = await validate(t, [listed('mexico-a-2019', [9, 3])]);
  assert.match(unsorted.out, /must be sorted ascending with no repeats/);
  const repeated = await validate(t, [listed('mexico-a-2019', [3, 3])]);
  assert.match(repeated.out, /must be sorted ascending with no repeats/);
});

test('validator: a nid used by two entries fails', async (t) => {
  const res = await validate(t, [listed('mexico-a-2019', [3, 9]), listed('mexico-b-2019', [9])]);
  assert.equal(res.ok, false);
  assert.match(res.out, /\[mexico-b-2019\] provenance.siteal 9 is already used by mexico-a-2019/);
});

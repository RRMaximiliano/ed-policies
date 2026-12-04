import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVIDENCE_METER, EVIDENCE_RANK, evidenceDisplay } from '../../src/lib/evidence.ts';
import { LAYERS, withLayers } from '../lib/layers.mjs';
import { provisionalLayer } from '../layers/provisional.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const VALIDATOR = path.join(ROOT, 'scripts/validate-policies.mjs');
const readJson = async (file) => JSON.parse(await readFile(path.join(ROOT, file), 'utf8'));

// The display rule: CLAUDE.md, "Evidence display rule".
test('an institution, framework law or plan with no evaluation found is not an impact-evaluation target', () => {
  for (const layer of ['institution', 'framework', 'plan']) {
    assert.equal(evidenceDisplay({ evidenceQuality: 'none', layer }), 'not-target');
  }
  assert.equal(evidenceDisplay({ evidenceQuality: 'none', layer: 'program' }), 'none');
});

test('ratings and not-reviewed show as they are in every layer', () => {
  for (const layer of LAYERS) {
    for (const quality of ['high', 'moderate', 'emerging', 'low', 'not-reviewed']) {
      assert.equal(evidenceDisplay({ evidenceQuality: quality, layer }), quality);
    }
  }
});

test('not-target draws apart from none and not-reviewed, and sorts after the ratings', () => {
  const styles = ['none', 'not-target', 'not-reviewed'].map((state) => EVIDENCE_METER[state].empty);
  assert.equal(new Set(styles).size, 3);
  assert.equal(EVIDENCE_METER['not-target'].filled, 0);
  const ranked = Object.keys(EVIDENCE_RANK).sort((a, b) => EVIDENCE_RANK[b] - EVIDENCE_RANK[a]);
  assert.deepEqual(ranked, ['high', 'moderate', 'emerging', 'low', 'none', 'not-target', 'not-reviewed']);
});

test('layers.json gives every catalog policy exactly one valid layer, and names no other id', async () => {
  const policies = await readJson('src/data/policies.json');
  const layers = await readJson('src/data/layers.json');
  const ids = policies.map((p) => p.id);
  assert.deepEqual(Object.keys(layers), [...ids].sort());
  for (const id of ids) assert.ok(LAYERS.includes(layers[id]), `${id}: ${layers[id]}`);
  assert.equal(withLayers(policies, layers).length, policies.length);
});

test('withLayers refuses an entry without a valid layer', () => {
  assert.throws(() => withLayers([{ id: 'a' }, { id: 'b' }], { a: 'program', b: 'school' }), /no valid layer for 1 entries: b/);
});

test('the provisional rule reads the instrument type and the name', () => {
  assert.equal(provisionalLayer({ name: 'National plan', instrument: { type: 'plan' } }), 'plan');
  assert.equal(provisionalLayer({ name: 'School meals', instrument: { type: 'program' } }), 'program');
  assert.equal(provisionalLayer({ name: 'School meals' }), 'program');
  assert.equal(provisionalLayer({ name: 'General Education Law', instrument: { type: 'law' } }), 'framework');
  assert.equal(
    provisionalLayer({ name: 'Creation decree', nameLocal: 'Decreto de creación del Instituto Nacional', instrument: { type: 'decree' } }),
    'institution',
  );
});

async function validate(t, policies, layers) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'validate-layers-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'policies.json');
  await writeFile(file, JSON.stringify(policies));
  if (layers) await writeFile(path.join(dir, 'layers.json'), JSON.stringify(layers));
  try {
    return { ok: true, out: execFileSync('node', [VALIDATOR, file], { stdio: 'pipe', encoding: 'utf8' }) };
  } catch (err) {
    return { ok: false, out: err.stderr };
  }
}

test('the validator checks the layers file beside the policies file', async (t) => {
  const listed = (id) => ({
    id, entryType: 'listed', name: id, country: 'mexico', instrument: { type: 'law' }, yearStart: 2019,
    isActive: true, implementationStatus: 'national', policyTypes: ['governance'], affectedPopulations: ['all'],
    summaryShort: 'A law.', evidenceQuality: 'not-reviewed',
    lastChecked: { date: '2026-12-01', log: 'research/siteal/summary-pass/mexico.json' },
    sources: [{ url: 'https://example.gob/ley', label: 'DOF', accessed: '2026-11-30' }],
  });
  const policies = [listed('mexico-a-2019'), listed('mexico-b-2019')];

  const ok = await validate(t, policies, { 'mexico-a-2019': 'framework', 'mexico-b-2019': 'institution' });
  assert.equal(ok.ok, true);
  assert.match(ok.out, /every one with a layer/);

  const missing = await validate(t, policies, { 'mexico-a-2019': 'framework' });
  assert.match(missing.out, /\[mexico-b-2019\] has no layer in layers.json/);

  const invalid = await validate(t, policies, { 'mexico-a-2019': 'framework', 'mexico-b-2019': 'law' });
  assert.match(invalid.out, /\[mexico-b-2019\] layer "law" in layers.json must be one of/);

  const unknown = await validate(t, policies, { 'mexico-a-2019': 'framework', 'mexico-b-2019': 'plan', 'mexico-c-2019': 'plan' });
  assert.match(unknown.out, /"mexico-c-2019" is not a policy id/);

  const unsorted = await validate(t, policies, { 'mexico-b-2019': 'plan', 'mexico-a-2019': 'framework' });
  assert.match(unsorted.out, /keys must be sorted by id/);

  const draft = await validate(t, policies);
  assert.equal(draft.ok, true);
  assert.match(draft.out, /layers not checked/);
});

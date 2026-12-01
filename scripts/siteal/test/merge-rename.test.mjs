// A refresh that renames an entry (its nameLocal, so its id, changed) must carry the
// entry's duplicate nids to the new id in one run. Before the fix the duplicates stayed
// "already used by" the old id, were dropped with it, and only came back on a second run.
import assert from 'node:assert/strict';
import test from 'node:test';
import { mergeCountry } from '../merge.mjs';

const listed = (id, siteal) => ({
  id, entryType: 'listed', name: id, country: 'chile', instrument: { type: 'law' }, yearStart: 2003,
  isActive: true, implementationStatus: 'national', policyTypes: ['cct'], affectedPopulations: ['secondary'],
  summaryShort: 'A subsidy.', evidenceQuality: 'not-reviewed',
  sources: [{ url: 'https://example.gob/ley', label: 'BCN', accessed: '2026-12-01' }],
  provenance: { siteal },
});

test('a renamed entry keeps its duplicate nids after one refresh', () => {
  const before = [listed('chile-ley-que-crea-subvencion-2003', [2487, 2504, 2510])];
  const incoming = [listed('chile-ley-19-873-2003', [2487])];
  const triage = [
    { nid: 2487, decision: 'keep' },
    { nid: 2504, decision: 'duplicate', duplicateOf: 'chile-ley-19-873-2003' },
    { nid: 2510, decision: 'duplicate', duplicateOf: 'chile-ley-19-873-2003' },
  ];
  const once = mergeCountry({ policies: before, incoming, triage, country: 'chile', refresh: true });
  assert.deepEqual(once.policies.map((p) => [p.id, p.provenance.siteal]), [['chile-ley-19-873-2003', [2487, 2504, 2510]]]);
  assert.deepEqual(once.stats.warnings, []);
  const twice = mergeCountry({ policies: once.policies, incoming, triage, country: 'chile', refresh: true });
  assert.deepEqual(twice.policies, once.policies);
});

test('a nid owned by a different documented entry is still refused', () => {
  const doc = { ...listed('chile-documented', [2504]), entryType: 'documented' };
  const incoming = [listed('chile-ley-19-873-2003', [2487])];
  const triage = [{ nid: 2504, decision: 'duplicate', duplicateOf: 'chile-ley-19-873-2003' }];
  const out = mergeCountry({ policies: [doc], incoming, triage, country: 'chile', refresh: true });
  assert.match(out.stats.warnings.join('\n'), /nid 2504: already used by chile-documented/);
});

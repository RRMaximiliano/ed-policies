import assert from 'node:assert/strict';
import test from 'node:test';
import { carryReview, mergeCountry } from '../merge.mjs';

const base = {
  id: 'peru-ley-1-2000', entryType: 'listed', country: 'peru', name: 'Law 1', yearStart: 2000,
  isActive: true, implementationStatus: 'national', summaryShort: 'Creates a thing.',
  evidenceQuality: 'not-reviewed', sources: [{ url: 'https://x.test', label: 'X', accessed: '2026-11-01' }],
  provenance: { siteal: [1] },
};
const reviewed = {
  ...base, evidenceQuality: 'none',
  evidenceSearch: { searchedAt: '2026-12-01', searches: 4, log: 'research/evaluations/d.json' },
  lastChecked: { date: '2026-12-01', log: 'research/siteal/summary-pass/peru.json' },
};

test('carryReview keeps the search and the check when the content is unchanged', () => {
  const incoming = { ...base, sources: [{ url: 'https://x.test', label: 'X', accessed: '2026-12-02' }] };
  const out = carryReview(reviewed, incoming);
  assert.equal(out.evidenceQuality, 'none');
  assert.deepEqual(out.evidenceSearch, reviewed.evidenceSearch);
  assert.deepEqual(out.lastChecked, reviewed.lastChecked);
  assert.equal(out.sources[0].accessed, '2026-12-02');
});

test('carryReview drops lastChecked when the summary changed, keeps the search', () => {
  const out = carryReview(reviewed, { ...base, summaryShort: 'Creates a different thing.' });
  assert.equal(out.lastChecked, undefined);
  assert.equal(out.evidenceQuality, 'none');
});

test('carryReview keeps lastChecked when only the key order differs', () => {
  // A later pass appended yearEnd to the existing entry; a fresh authoring run puts it
  // before the sources.
  const { sources, ...head } = base;
  const existing = { ...reviewed, isActive: false, yearEnd: 2010 };
  const incoming = { ...head, isActive: false, yearEnd: 2010, sources };
  assert.notDeepEqual(Object.keys(existing), Object.keys(incoming));
  assert.deepEqual(carryReview(existing, incoming).lastChecked, reviewed.lastChecked);
});

test('a refresh no longer resets a searched entry to not-reviewed', () => {
  const { policies } = mergeCountry({
    policies: [reviewed], incoming: [{ ...base }], triage: [], held: [], country: 'peru', refresh: true,
  });
  assert.equal(policies[0].evidenceQuality, 'none');
  assert.deepEqual(policies[0].lastChecked, reviewed.lastChecked);
});

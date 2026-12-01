import assert from 'node:assert/strict';
import test from 'node:test';
import { markSearched } from '../apply-evidence-search.mjs';

const catalog = [
  { id: 'a', entryType: 'listed', evidenceQuality: 'not-reviewed' },
  { id: 'b', entryType: 'documented', evidenceQuality: 'low' },
  { id: 'c', entryType: 'listed', evidenceQuality: 'not-reviewed' },
];
const file = {
  checkedAt: '2026-12-01',
  results: [
    { id: 'a', verdict: 'NONE_FOUND', searched: ['q1', 'q2', 'q3'] },
    { id: 'b', verdict: 'NONE_FOUND', searched: ['q1'] },
    { id: 'c', verdict: 'FOUND', studies: [] },
  ],
};

test('marks NONE_FOUND listed entries and leaves documented and FOUND ones alone', () => {
  const { policies, report } = markSearched(catalog, file, 'research/evaluations/a.json');
  assert.equal(report.marked, 1);
  assert.deepEqual(policies[0].evidenceSearch, { searchedAt: '2026-12-01', searches: 3, log: 'research/evaluations/a.json' });
  assert.equal(policies[0].evidenceQuality, 'none');
  assert.equal(policies[1].evidenceQuality, 'low');
  assert.equal(policies[2].evidenceQuality, 'not-reviewed');
  assert.deepEqual(markSearched(policies, file, 'research/evaluations/a.json').policies, policies);
});

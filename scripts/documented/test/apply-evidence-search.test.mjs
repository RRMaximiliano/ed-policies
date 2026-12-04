import assert from 'node:assert/strict';
import test from 'node:test';
import { markDeclined, markSearched, releaseHeld } from '../apply-evidence-search.mjs';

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

test('links RELATED_DOCUMENTED listed entries and keeps them not-reviewed', () => {
  const related = {
    checkedAt: '2026-12-01',
    results: [
      { id: 'a', verdict: 'RELATED_DOCUMENTED', relatedId: 'b' },
      { id: 'b', verdict: 'RELATED_DOCUMENTED', relatedId: 'x' },
    ],
  };
  const { policies, report } = markSearched(catalog, related, 'research/evaluations/c.json');
  assert.equal(report.linked, 1);
  assert.equal(policies[0].relatedDocumented, 'b');
  assert.equal(policies[0].evidenceQuality, 'not-reviewed');
  assert.equal(policies[1].relatedDocumented, undefined);
  assert.deepEqual(markSearched(policies, related, 'research/evaluations/c.json').policies, policies);
});

test('marks declined entries with outcome none from their evaluations file', () => {
  const evaluations = {
    'research/evaluations/d.json': {
      checkedAt: '2026-12-01T10:00:00Z',
      results: [
        { id: 'a', verdict: 'FOUND', searched: ['q1', 'q2'] },
        { id: 'c', verdict: 'FOUND' },
      ],
    },
  };
  const review = {
    results: [
      { id: 'a', outcome: 'none', evaluations: 'research/evaluations/d.json' },
      { id: 'c', outcome: 'none', evaluations: 'research/evaluations/d.json' },
      { id: 'b', outcome: 'not-reviewed', evaluations: 'research/evaluations/d.json' },
    ],
  };
  const { policies, report } = markDeclined(catalog, review, evaluations);
  assert.equal(report.marked, 1);
  assert.deepEqual(policies[0].evidenceSearch, { searchedAt: '2026-12-01', searches: 2, log: 'research/evaluations/d.json' });
  assert.equal(policies[0].evidenceQuality, 'none');
  assert.deepEqual(report.skipped, ['c: no searches recorded']);
  assert.equal(policies[2].evidenceQuality, 'not-reviewed');
});

test('leaves held ids not-reviewed even when their search found nothing', () => {
  const { policies, report } = markSearched(catalog, file, 'research/evaluations/a.json', new Set(['a']));
  assert.equal(report.marked, 0);
  assert.equal(policies[0].evidenceQuality, 'not-reviewed');
  assert.equal(policies[0].evidenceSearch, undefined);
  assert.match(report.skipped[0], /^a: held/);
});

test('a related-documented decline links the listed entry to the documented one', () => {
  const review = {
    results: [
      { id: 'c', outcome: 'not-reviewed', category: 'related-documented', relatedId: 'b' },
      { id: 'a', outcome: 'not-reviewed', category: 'related-documented', relatedId: 'c' },
    ],
  };
  const { policies, report } = markDeclined(catalog, review, {});
  assert.equal(report.linked, 1);
  assert.equal(policies[2].relatedDocumented, 'b');
  assert.equal(policies[2].evidenceQuality, 'not-reviewed');
  assert.equal(policies[0].relatedDocumented, undefined);
  assert.match(report.skipped[0], /c is not a documented entry/);
});

test('a related-documented decline on an entry marked none takes it back to not-reviewed', () => {
  const marked = [
    { id: 'a', entryType: 'listed', evidenceQuality: 'none', evidenceSearch: { searchedAt: '2026-12-01', searches: 2, log: 'research/evaluations/d.json' } },
    { id: 'b', entryType: 'documented', evidenceQuality: 'low' },
  ];
  const review = { results: [{ id: 'a', outcome: 'not-reviewed', category: 'related-documented', relatedId: 'b' }] };
  const { policies } = markDeclined(marked, review, {});
  assert.equal(policies[0].evidenceQuality, 'not-reviewed');
  assert.equal(policies[0].evidenceSearch, undefined);
  assert.equal(policies[0].relatedDocumented, 'b');
  const again = markSearched(policies, file, 'research/evaluations/a.json');
  assert.equal(again.policies[0].evidenceQuality, 'not-reviewed');
  assert.match(again.report.skipped[0], /^a: linked to b/);
});

test('a held entry an earlier run marked none goes back to not-reviewed', () => {
  const marked = [
    { id: 'a', entryType: 'listed', evidenceQuality: 'none', evidenceSearch: { searchedAt: '2026-12-01', searches: 2, log: 'research/evaluations/d.json' } },
    { id: 'c', entryType: 'listed', evidenceQuality: 'none', evidenceSearch: { searchedAt: '2026-12-01', searches: 1, log: 'research/evaluations/d.json' } },
  ];
  const { policies, released } = releaseHeld(marked, new Set(['a']));
  assert.deepEqual(released, ['a']);
  assert.equal(policies[0].evidenceQuality, 'not-reviewed');
  assert.equal(policies[0].evidenceSearch, undefined);
  assert.equal(policies[1], marked[1]);
  assert.deepEqual(releaseHeld(policies, new Set(['a'])).policies, policies);
});

test('replaying an older log keeps a newer search record', () => {
  const newer = { checkedAt: '2026-12-03', results: [{ id: 'a', verdict: 'NONE_FOUND', searched: ['q1', 'q2'] }] };
  const first = markSearched(catalog, newer, 'research/evaluations/new.json').policies;
  const { policies, report } = markSearched(first, file, 'research/evaluations/old.json');
  assert.equal(report.marked, 0);
  assert.deepEqual(policies[0].evidenceSearch, { searchedAt: '2026-12-03', searches: 2, log: 'research/evaluations/new.json' });
  assert.match(report.skipped.join('\n'), /a: newer search on record/);
  // A log of the same or a later date still replaces the record.
  const later = { checkedAt: '2026-12-05', results: [{ id: 'a', verdict: 'NONE_FOUND', searched: ['q1'] }] };
  assert.equal(markSearched(policies, later, 'research/evaluations/later.json').policies[0].evidenceSearch.log, 'research/evaluations/later.json');
});

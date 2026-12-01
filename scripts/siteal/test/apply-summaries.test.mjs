import assert from 'node:assert/strict';
import test from 'node:test';
import { applyToSource, problems } from '../apply-summaries.mjs';

const table = `const K = [
  { nid: 1, name: 'A', summary: 'Requires every school to hire a psychologist.' },
  { nid: 2, name: "B", summary: "Gives students a laptop." },
  { nid: 3, name: 'C', summary: 'Declares the country\\'s schools a priority.' },
];`;

test('replaces a matching summary and escapes quotes', () => {
  const { source, report } = applyToSource(table, [
    { id: 'a', current: 'Requires every school to hire a psychologist.', proposedSummary: "Declares a psychologist in every school a need, phased in as the budget allows." },
    { id: 'c', current: "Declares the country's schools a priority.", proposedSummary: "Declares the country's rural schools a priority." },
  ]);
  assert.deepEqual(report.applied, ['a', 'c']);
  assert.match(source, /summary: 'Declares a psychologist in every school a need, phased in as the budget allows\.'/);
  assert.match(source, /summary: 'Declares the country\\'s rural schools a priority\.'/);
  assert.match(source, /summary: "Gives students a laptop\."/);
});

test('skips a proposal that breaks the listed-entry rules or has no match', () => {
  const { source, report } = applyToSource(table, [
    { id: 'b', current: 'Gives students a laptop.', proposedSummary: 'gives students a laptop — and more' },
    { id: 'z', current: 'Not in the table.', proposedSummary: 'Does something.' },
  ]);
  assert.equal(source, table);
  assert.deepEqual(report.skipped.map((s) => s.id), ['b', 'z']);
});

test('problems flags length, dashes and banned words', () => {
  assert.deepEqual(problems('Creates a fund.'), []);
  assert.ok(problems('x'.repeat(230) + '.').length > 0);
  assert.ok(problems('Aims to create a comprehensive fund.').length > 0);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { applyLastChecked, documentedLogKind } from '../apply-last-checked.mjs';

const catalog = [
  { id: 'fixed', entryType: 'documented' },
  { id: 'ok', entryType: 'documented' },
  { id: 'upgraded', entryType: 'documented' },
  { id: 'listed', entryType: 'listed' },
  { id: 'twice', entryType: 'listed' },
  { id: 'orphan', entryType: 'listed', lastChecked: { date: '2020-01-01', log: 'research/old.json' } },
];

const files = [
  { log: 'research/documented/check-1.json', kind: 'check', data: { checkedAt: '2026-12-01', results: [{ id: 'fixed' }, { id: 'ok' }] } },
  { log: 'research/documented/fixes-1.json', kind: 'fixes', data: { checkedAt: '2026-12-01T15:53:59Z', results: [{ id: 'fixed' }] } },
  { log: 'research/documented/upgrades-a.json', kind: 'upgrades', data: { checkedAt: '2026-12-01', results: [{ id: 'upgraded' }], declined: [{ id: 'listed' }] } },
  { log: 'research/siteal/summary-pass/chile.json', kind: 'pass', data: { checkedAt: '2026-11-30', results: [{ id: 'upgraded' }, { id: 'listed' }, { id: 'twice' }] } },
  { log: 'research/siteal/summary-pass/chile-extra.json', kind: 'pass', data: { checkedAt: '2026-12-01T05:39:20Z', results: [{ id: 'twice' }] } },
];

test('picks the newest and strongest check log for each entry', () => {
  const { policies, report } = applyLastChecked(catalog, files);
  const by = Object.fromEntries(policies.map((p) => [p.id, p.lastChecked]));
  assert.deepEqual(by.fixed, { date: '2026-12-01', log: 'research/documented/fixes-1.json' });
  assert.deepEqual(by.ok, { date: '2026-12-01', log: 'research/documented/check-1.json' });
  assert.deepEqual(by.upgraded, { date: '2026-12-01', log: 'research/documented/upgrades-a.json' });
  assert.deepEqual(by.listed, { date: '2026-11-30', log: 'research/siteal/summary-pass/chile.json' });
  assert.deepEqual(by.twice, { date: '2026-12-01', log: 'research/siteal/summary-pass/chile-extra.json' });
  assert.equal(report.set, 5);
});

test('reports entries no log covers and does not invent a date', () => {
  const { policies, report } = applyLastChecked(catalog, files);
  assert.deepEqual(report.missing, ['orphan']);
  assert.equal(policies.find((p) => p.id === 'orphan').lastChecked, undefined);
});

test('rerunning gives the same result', () => {
  const once = applyLastChecked(catalog, files).policies;
  assert.deepEqual(applyLastChecked(once, files).policies, once);
});

test('rejects a log without a dated checkedAt', () => {
  assert.throws(() => applyLastChecked(catalog, [{ log: 'x.json', kind: 'check', data: { results: [] } }]), /checkedAt/);
});

test('documentedLogKind recognizes every upgrade file name, including the round-numbered ones', () => {
  assert.equal(documentedLogKind('upgrades-a.json'), 'upgrades');
  assert.equal(documentedLogKind('upgrades-r6-1.json'), 'upgrades');
  assert.equal(documentedLogKind('upgrades-r7-4.json'), 'upgrades');
  assert.equal(documentedLogKind('fixes-7.json'), 'fixes');
  assert.equal(documentedLogKind('check-3.json'), 'check');
  assert.equal(documentedLogKind('declined-review-r7-1.json'), null);
  assert.equal(documentedLogKind('upgrades-r16.json'), 'upgrades');
  assert.equal(documentedLogKind('upgrades-r7-.json'), null);
});

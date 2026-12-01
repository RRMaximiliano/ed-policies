import assert from 'node:assert/strict';
import test from 'node:test';
import { applyFixes } from '../apply-fixes.mjs';

const catalog = [
  { id: 'a', entryType: 'documented', evidenceQuality: 'high' },
  { id: 'b', entryType: 'listed' },
  { id: 'c', entryType: 'documented', evidenceQuality: 'moderate' },
];

test('replaces a documented entry in place and leaves the rest alone', () => {
  const { policies, errors, replaced } = applyFixes(catalog, [{ id: 'c', entry: { id: 'c', entryType: 'documented', evidenceQuality: 'low' } }]);
  assert.deepEqual(errors, []);
  assert.equal(replaced, 1);
  assert.deepEqual(policies.map((p) => p.id), ['a', 'b', 'c']);
  assert.equal(policies[2].evidenceQuality, 'low');
  assert.equal(catalog[2].evidenceQuality, 'moderate');
});

test('refuses unknown, listed, renamed and duplicate results', () => {
  const { errors, replaced } = applyFixes(catalog, [
    { id: 'zz', entry: { id: 'zz', entryType: 'documented' } },
    { id: 'b', entry: { id: 'b', entryType: 'documented' } },
    { id: 'a', entry: { id: 'a2', entryType: 'documented' } },
    { id: 'c', entry: { id: 'c', entryType: 'documented' } },
    { id: 'c', entry: { id: 'c', entryType: 'documented' } },
  ]);
  assert.equal(replaced, 0);
  assert.equal(errors.length, 4);
});

test('upgrade turns a listed entry into a documented one, and only a listed one', () => {
  const ok = applyFixes(catalog, [{ id: 'b', upgrade: true, entry: { id: 'b', entryType: 'documented', evidenceQuality: 'low' } }]);
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.policies[1].entryType, 'documented');
  const bad = applyFixes(catalog, [{ id: 'a', upgrade: true, entry: { id: 'a', entryType: 'documented' } }]);
  assert.equal(bad.errors.length, 1);
});

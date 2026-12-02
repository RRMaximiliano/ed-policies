import { test } from 'node:test';
import assert from 'node:assert/strict';
import { relatedPolicies } from '../../src/lib/related.ts';

function entry(id, overrides = {}) {
  return {
    id,
    country: 'jamaica',
    policyTypes: ['higher-ed-access'],
    affectedPopulations: ['youth'],
    entryType: 'listed',
    yearStart: 2001,
    ...overrides,
  };
}

const base = entry('base');

test('ranks same country and shared type, then same country, then shared type abroad', () => {
  const candidates = [
    entry('abroad-same-type', { country: 'chile', entryType: 'documented' }),
    entry('home-other-type', { policyTypes: ['school-feeding'], entryType: 'documented' }),
    entry('home-same-type'),
    entry('abroad-unrelated', { country: 'chile', policyTypes: ['school-feeding'] }),
  ];
  assert.deepEqual(
    relatedPolicies(base, candidates).map((p) => p.id),
    ['home-same-type', 'home-other-type', 'abroad-same-type'],
  );
});

test('within a tier: documented, then shared population, then year, then id', () => {
  const candidates = [
    entry('d-far', { yearStart: 2020 }),
    entry('c-near-other-pop', { affectedPopulations: ['teachers'], yearStart: 2001 }),
    entry('b-near', { yearStart: 2002 }),
    entry('a-near', { yearStart: 2000 }),
    entry('z-documented', { entryType: 'documented', yearStart: 1950 }),
  ];
  assert.deepEqual(
    relatedPolicies(base, candidates, 10).map((p) => p.id),
    ['z-documented', 'a-near', 'b-near', 'd-far', 'c-near-other-pop'],
  );
});

test('never returns the entry itself, keeps the limit, and ignores input order', () => {
  const candidates = Array.from({ length: 8 }, (_, i) => entry(`p${i}`)).concat(base);
  const forward = relatedPolicies(base, candidates).map((p) => p.id);
  const backward = relatedPolicies(base, [...candidates].reverse()).map((p) => p.id);
  assert.deepEqual(forward, ['p0', 'p1', 'p2', 'p3']);
  assert.deepEqual(backward, forward);
});

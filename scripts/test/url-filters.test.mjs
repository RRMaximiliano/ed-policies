import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseList, parseYearRange, yearRangeParams } from '../../src/lib/urlFilters.ts';

const BOUNDS = [1876, 2026];

test('a list keeps the values the page knows, each once, in order', () => {
  const known = ['peru', 'chile', 'mexico'];
  assert.deepEqual(parseList('chile,peru', known), ['chile', 'peru']);
  assert.deepEqual(parseList('invalid-country', known), []);
  assert.deepEqual(parseList('peru,,invalid,peru,mexico', known), ['peru', 'mexico']);
  assert.deepEqual(parseList(null, known), []);
  assert.deepEqual(parseList('', known), []);
});

test('a year range inside the bounds is read as written', () => {
  assert.deepEqual(parseYearRange('2022', '2022', BOUNDS), [2022, 2022]);
  assert.deepEqual(parseYearRange('1990', '2010', BOUNDS), [1990, 2010]);
});

test('a missing end opens to its bound', () => {
  assert.deepEqual(parseYearRange('2025', null, BOUNDS), [2025, 2026]);
  assert.deepEqual(parseYearRange(null, '2000', BOUNDS), [1876, 2000]);
  assert.deepEqual(parseYearRange(null, null, BOUNDS), BOUNDS);
});

test('years outside the bounds are clamped to them', () => {
  assert.deepEqual(parseYearRange('3000', null, BOUNDS), [2026, 2026]);
  assert.deepEqual(parseYearRange('1200', '1300', BOUNDS), [1876, 1876]);
  assert.deepEqual(parseYearRange('0', '9999', BOUNDS), BOUNDS);
});

test('a reversed range is swapped', () => {
  assert.deepEqual(parseYearRange('2010', '1990', BOUNDS), [1990, 2010]);
});

test('a malformed year is ignored', () => {
  assert.deepEqual(parseYearRange('abc', '2000', BOUNDS), [1876, 2000]);
  assert.deepEqual(parseYearRange('2001x', '-5', BOUNDS), BOUNDS);
  assert.deepEqual(parseYearRange('20.5', '1e3', BOUNDS), BOUNDS);
});

test('a narrowed range writes both ends, the full range neither', () => {
  assert.equal(yearRangeParams(BOUNDS, BOUNDS), null);
  assert.deepEqual(yearRangeParams([2025, 2026], BOUNDS), { yearStart: '2025', yearEnd: '2026' });
  assert.deepEqual(yearRangeParams([1876, 2000], BOUNDS), { yearStart: '1876', yearEnd: '2000' });
});

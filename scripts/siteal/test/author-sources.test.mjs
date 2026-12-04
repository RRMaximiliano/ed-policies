import assert from 'node:assert/strict';
import test from 'node:test';
import { keepsSitealRecord, sourceUrls } from '../author.mjs';

const RECORD = 'https://siteal.iiep.unesco.org/bdnp/1/x';

test('a row with a nid cites its SITEAL record unless sitealUrl is null', () => {
  assert.equal(keepsSitealRecord({ nid: 1 }), true);
  assert.equal(keepsSitealRecord({ nid: 1, sitealUrl: null }), false);
  assert.equal(keepsSitealRecord({}), false);
});

test('a cited URL equal to the SITEAL record page is listed once', () => {
  const row = { yearUrl: RECORD, statusUrl: 'https://b', urls: ['https://a', 'https://b'] };
  assert.deepEqual(sourceUrls(row, RECORD), ['https://a', 'https://b']);
  assert.deepEqual(sourceUrls(row, undefined), ['https://a', 'https://b', RECORD]);
});

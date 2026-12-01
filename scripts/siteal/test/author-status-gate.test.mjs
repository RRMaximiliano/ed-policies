// Defect 1: author.mjs accepted a statusUrl when any expected string on that URL
// passed, so a row citing a shared page (an annual report) passed on another row's
// string. Each row now names its own strings in statusExpect and yearExpect.
import assert from 'node:assert/strict';
import test from 'node:test';
import { gateRow } from '../author.mjs';

const REPORT = 'https://example.gob/informe-2026.pdf';
const LAW = 'https://example.gob/ley-2019';
const log = {
  [REPORT]: { status: 200, fetchedAt: '2026-11-30', checks: { 'Programa A': true, 'Programa B': false } },
  [LAW]: { status: 200, fetchedAt: '2026-11-30', checks: { 'Ley de Educación Superior': true, '20-04-2019': true } },
};
const row = (extra) => ({ nid: 7, name: 'Programa B', yearStart: 2019, yearUrl: LAW, yearExpect: ['Ley de Educación Superior', '20-04-2019'], statusUrl: REPORT, ...extra });

test('old gate: a shared page passes on another row\'s string', () => {
  // fcd69796: the statusUrl passed when any expected string on that URL passed.
  const oldStatusPasses = (url) => Object.values(log[url].checks).some(Boolean);
  assert.equal(oldStatusPasses(REPORT), true);
});

test('a row whose own status string failed is refused, by name', () => {
  const { errors } = gateRow(row({ statusExpect: ['Programa B'] }), log);
  assert.deepEqual(errors, [`nid 7 (Programa B): statusExpect not found on ${REPORT}: "Programa B"`]);
});

test('a row whose own strings passed is accepted', () => {
  assert.deepEqual(gateRow(row({ name: 'Programa A', statusExpect: ['Programa A'] }), log), { missing: [], errors: [] });
});

test('every declared string must pass, not just one', () => {
  const { errors } = gateRow(row({ statusExpect: ['Programa A', 'Programa B'] }), log);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /not found .*"Programa B"/);
});

test('a string that was never checked on that URL is refused', () => {
  const { errors } = gateRow(row({ statusExpect: ['Programa C'] }), log);
  assert.match(errors[0], /^nid 7 \(Programa B\): statusExpect not checked on .*"Programa C"/);
});

test('a URL without its expect field is refused', () => {
  const { errors } = gateRow(row({ yearExpect: undefined, statusExpect: ['Programa A'] }), log);
  assert.deepEqual(errors, ['nid 7 (Programa B): yearUrl needs yearExpect, the strings on that page that prove it for this row']);
});

test('a missing URL still holds the row instead of failing it', () => {
  assert.deepEqual(gateRow(row({ statusUrl: undefined }), log), { missing: ['statusUrl'], errors: [] });
});

test('one yearExpect string must contain yearStart', () => {
  const { errors } = gateRow(row({ yearStart: 2021, statusExpect: ['Programa A'] }), log);
  assert.deepEqual(errors, ['nid 7 (Programa B): no yearExpect string contains yearStart 2021']);
});

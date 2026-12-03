import assert from 'node:assert/strict';
import test from 'node:test';
import { summaryErrors, validateColonial, validateIndependence, COUNTRIES } from '../validate-colonial.mjs';
import { checkColonialEntry, colonialSourceHash } from '../check-translations.mjs';
import { localizeColonialEntry, localizeIndependenceRow } from '../lib/localize.mjs';
import { independenceSourceHash } from '../check-translations.mjs';

const entry = {
  id: 'peru-real-universidad-de-lima-1551',
  name: 'Foundation of the Royal University of Lima',
  nameLocal: 'Real Universidad de Lima',
  country: 'peru',
  territory: 'Viceroyalty of Peru',
  power: 'spain',
  issuer: 'Charles I of Spain (royal decree)',
  instrument: { type: 'institution', reference: 'Real Cédula de 12 de mayo de 1551' },
  yearStart: 1551,
  policyTypes: ['higher-ed-access'],
  summaryShort: 'Founded the Royal University of Lima by royal decree.',
  sources: [{ url: 'https://example.org', label: 'Example', accessed: '2026-12-03' }],
  lastChecked: { date: '2026-12-03', log: 'research/audit/peru.json' },
};

function errorsFor(entries, catalogIds = new Set(['peru-ley-1905'])) {
  const errors = [];
  validateColonial(entries, { catalogIds, err: (m) => errors.push(m) });
  return errors;
}

test('a well-formed colonial entry passes', () => {
  assert.deepEqual(errorsFor([entry]), []);
});

test('years must fall from 1492 to 1799', () => {
  const late = { ...entry, id: 'peru-real-universidad-de-lima-1800', yearStart: 1800 };
  assert.ok(errorsFor([late]).some((e) => e.includes('yearStart')));
});

test('a successor must be a catalog entry', () => {
  assert.ok(errorsFor([{ ...entry, successor: 'peru-missing-1900' }]).some((e) => e.includes('successor')));
  assert.deepEqual(errorsFor([{ ...entry, successor: 'peru-ley-1905' }]), []);
});

test('summaries start with a past-tense verb and follow the copy rules', () => {
  assert.deepEqual(summaryErrors('Set up a school in Lima.'), []);
  assert.ok(summaryErrors('A school in Lima.').length > 0);
  assert.ok(summaryErrors('Founded a comprehensive school.').length > 0);
  assert.ok(summaryErrors('Founded a school that aims to teach.').length > 0);
  assert.ok(summaryErrors(`Founded ${'a'.repeat(220)}.`).length > 0);
});

test('every country needs an independence row with a source', () => {
  const source = { url: 'https://example.org', label: 'Example', accessed: '2026-12-03' };
  const rows = COUNTRIES.map((country) => ({ country, year: 1821, event: 'Declared independence.', power: 'spain', source }));
  const errors = [];
  validateIndependence(rows, { err: (m) => errors.push(m) });
  assert.deepEqual(errors, []);
  validateIndependence(rows.slice(1).map((r, i) => (i === 0 ? { ...r, source: undefined } : r)), { err: (m) => errors.push(m) });
  assert.ok(errors.some((e) => e.includes('missing')));
  assert.ok(errors.some((e) => e.includes('source')));
});

const es = {
  name: 'Real Universidad de Lima',
  summaryShort: 'Fundó la Real Universidad de Lima por real cédula.',
  territory: 'Virreinato del Perú',
  issuer: 'Carlos I de España (real cédula)',
};

test('a current colonial translation replaces the text fields', () => {
  const t = { source: colonialSourceHash(entry), ...es };
  assert.deepEqual(checkColonialEntry(entry, t), []);
  const view = localizeColonialEntry(entry, t);
  assert.equal(view.untranslated, undefined);
  assert.equal(view.territory, 'Virreinato del Perú');
  assert.equal(view.instrument.reference, entry.instrument.reference);
});

test('a stale colonial translation falls back to English', () => {
  const t = { source: colonialSourceHash(entry), ...es };
  const edited = { ...entry, summaryShort: 'Founded the Royal University of Lima by royal decree of Charles I.' };
  const view = localizeColonialEntry(edited, t);
  assert.equal(view.untranslated, true);
  assert.equal(view.summaryShort, edited.summaryShort);
});

test('an endNote is translated exactly when the English has one', () => {
  const withEnd = { ...entry, endNote: 'It still operates.' };
  const t = { source: colonialSourceHash(withEnd), ...es };
  assert.ok(checkColonialEntry(withEnd, t).some((e) => e.includes('endNote')));
  assert.equal(localizeColonialEntry(withEnd, { ...t, endNote: 'Sigue funcionando.' }).endNote, 'Sigue funcionando.');
});

test('independence rows localize their event', () => {
  const row = { country: 'peru', year: 1821, event: 'Proclaimed independence in July 1821.', power: 'spain' };
  const t = { source: independenceSourceHash(row), event: 'Proclamó la independencia en julio de 1821.' };
  assert.equal(localizeIndependenceRow(row, t).event, t.event);
  assert.equal(localizeIndependenceRow(row, { ...t, event: 'Proclamó la independencia.' }).untranslated, true);
});

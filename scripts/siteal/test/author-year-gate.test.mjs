// Defect 2: a yearUrl passed when the page contained the year, so a different
// document from the same period passed. yearExpect must now include a string that
// names the document: a name, an acronym or an instrument number.
import assert from 'node:assert/strict';
import test from 'node:test';
import { gateRow, namesDocument } from '../author.mjs';

// A page of a different program from the same plan period.
const OTHER = 'https://example.gob/programa-sectorial-2014-2018';
const log = {
  [OTHER]: { status: 200, fetchedAt: '2026-11-30', checks: { '2014-2018': true, 'Programa Sectorial de Salud': true } },
  'https://example.gob/report': { status: 200, fetchedAt: '2026-11-30', checks: { 'Programa A': true } },
};
const row = (yearExpect) => ({
  nid: 9, name: 'Special Program for Intercultural Education 2014-2018', yearStart: 2014,
  yearUrl: OTHER, yearExpect, statusUrl: 'https://example.gob/report', statusExpect: ['Programa A'],
});

test('old gate: a page with the year passes', () => {
  // fcd69796: some passing expected string contained yearStart.
  const oldYearPasses = Object.entries(log[OTHER].checks).some(([s, ok]) => ok && s.includes('2014'));
  assert.equal(oldYearPasses, true);
});

test('a yearExpect of years and dates only is refused, by name', () => {
  const { errors } = gateRow(row(['2014-2018']), log);
  assert.deepEqual(errors, [
    'nid 9 (Special Program for Intercultural Education 2014-2018): yearExpect needs a string that names the document (a name, acronym or instrument number), not only a year or date',
  ]);
});

test('a name that is not on the page fails the per-row check', () => {
  const { errors } = gateRow(row(['Programa Especial de Educación Intercultural', '2014-2018']), log);
  assert.match(errors[0], /not checked on .*Programa Especial de Educación Intercultural/);
});

test('the name of the right document passes', () => {
  const right = { ...log, [OTHER]: { ...log[OTHER], checks: { ...log[OTHER].checks, 'Programa Especial de Educación Intercultural': true } } };
  assert.deepEqual(gateRow(row(['Programa Especial de Educación Intercultural', '2014-2018']), right), { missing: [], errors: [] });
});

test('namesDocument separates names from dates', () => {
  for (const s of ['2014-2018', '24-10-2011', '13 de febrero de 1959', 'Agosto de 2026', 'agosto del año 2003', 'ejercicio fiscal 2020', 'En 2014', '07/03/22']) {
    assert.equal(namesDocument(s), false, s);
  }
  for (const s of ['Ley General de Educación', 'U079', 'S271', '442', 'Acuerdo 06/06/15', '1579/OC-ME, 2005-2009', 'LGE']) {
    assert.equal(namesDocument(s), true, s);
  }
});

test('abbreviated months and weekday names only date a string', () => {
  for (const s of ['28-mar-2007', 'lunes 3 de agosto de 2015', '12 dic. 2019', 'segunda-feira, 5 de maio de 2014', 'Tuesday, 4 Aug 2020']) {
    assert.equal(namesDocument(s), false, s);
  }
  for (const s of ['Resolución CFE Nº 201/13', 'Decreto 24 de 2013', 'PIBID']) {
    assert.equal(namesDocument(s), true, s);
  }
});

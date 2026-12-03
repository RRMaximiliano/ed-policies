import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { sourceHash } from '../check-translations.mjs';
import { loadTranslations, localizeCatalog, localizePolicy, spanishName } from '../lib/localize.mjs';
import { INDEX_FIELDS, catalogMeta, toIndexEntry } from '../build-policy-index.mjs';

const listed = {
  id: 'peru-ley-2019', country: 'peru', entryType: 'listed', name: 'Teacher Law', nameLocal: 'Ley Docente',
  summaryShort: 'Raises pay by 12.5% for 3,000 teachers.', yearStart: 2019, evidenceQuality: 'not-reviewed',
  sources: [{ url: 'https://example.org', label: 'El Peruano', accessed: '2026-11-01' }],
};
const brazil = { ...listed, id: 'brazil-lei-2019', country: 'brazil', name: 'Teacher Law', nameLocal: 'Lei do Professor' };
const jamaica = { ...listed, id: 'jamaica-act-2019', country: 'jamaica', name: 'Education Act', nameLocal: undefined };
const documented = {
  ...listed, id: 'peru-programa-2010', entryType: 'documented', evidenceQuality: 'moderate',
  summaryLong: 'Long text from 2010.', mechanisms: 'Pays schools.', impactSummary: 'Scores up 0.2 SD.',
  objectives: ['Raise scores'], keyOutcomes: [{ metric: 'Scores', effect: '+0.2 SD', source: 'Cueto 2012' }],
  evaluations: [{ authors: 'Cueto', year: 2012, title: 'An Evaluation', methodology: 'rct', keyFinding: 'Rose 3 points.' }],
};

const listedEs = { name: 'Ley de Reforma Magisterial', summaryShort: 'Sube el sueldo 12.5% a 3,000 docentes.' };
const documentedEs = {
  name: 'Programa', summaryShort: 'Sube 12.5% a 3,000.', summaryLong: 'Texto largo de 2010.', mechanisms: 'Paga a escuelas.',
  impactSummary: 'Puntajes suben 0.2 DE.', objectives: ['Subir puntajes'],
  keyOutcomes: [{ metric: 'Puntajes', effect: '+0.2 DE' }], keyFindings: ['Subió 3 puntos.'],
};
const stamped = (p, t) => ({ source: sourceHash(p), ...t });

test('a current translation replaces the text and the name', () => {
  const es = localizePolicy(listed, stamped(listed, listedEs));
  assert.equal(es.untranslated, undefined);
  assert.equal(es.name, 'Ley de Reforma Magisterial');
  assert.equal(es.summaryShort, listedEs.summaryShort);
  assert.deepEqual(es.sources, listed.sources);
});

test('a documented translation fills every review field and keeps studies and outcome sources', () => {
  const es = localizePolicy(documented, stamped(documented, documentedEs));
  assert.equal(es.summaryLong, 'Texto largo de 2010.');
  assert.deepEqual(es.objectives, ['Subir puntajes']);
  assert.deepEqual(es.keyOutcomes, [{ metric: 'Puntajes', effect: '+0.2 DE', source: 'Cueto 2012' }]);
  assert.equal(es.evaluations[0].keyFinding, 'Subió 3 puntos.');
  assert.equal(es.evaluations[0].title, 'An Evaluation');
});

test('a stale translation falls back to the English text and name', () => {
  const stale = { ...stamped(listed, listedEs), source: '0000000000000000' };
  const es = localizePolicy(listed, stale);
  assert.equal(es.untranslated, true);
  assert.equal(es.summaryShort, listed.summaryShort);
  assert.equal(es.name, 'Teacher Law');
  assert.equal(es.nameLocal, 'Ley Docente');
});

test('an edit to the English after stamping makes the translation stale', () => {
  const translation = stamped(listed, listedEs);
  const edited = { ...listed, summaryShort: 'Raises pay by 12.5% for 3,500 teachers.' };
  assert.equal(localizePolicy(edited, translation).untranslated, true);
  assert.equal(localizePolicy(edited, translation).summaryShort, edited.summaryShort);
});

test('an incomplete translation with a matching hash is not used', () => {
  const { keyFindings, ...partial } = documentedEs;
  assert.ok(keyFindings);
  const es = localizePolicy(documented, stamped(documented, partial));
  assert.equal(es.untranslated, true);
  assert.equal(es.summaryLong, documented.summaryLong);
});

test('names: nameLocal outside Spanish-speaking countries, else the English name', () => {
  assert.equal(spanishName(listed, undefined), 'Teacher Law');
  assert.equal(spanishName(brazil, undefined), 'Lei do Professor');
  assert.equal(spanishName(jamaica, undefined), 'Education Act');
  const brazilEs = localizePolicy(brazil, stamped(brazil, { summaryShort: 'Sube 12.5% a 3,000 docentes.' }));
  assert.equal(brazilEs.untranslated, undefined);
  assert.equal(brazilEs.name, 'Lei do Professor');
  assert.equal(brazilEs.summaryShort, 'Sube 12.5% a 3,000 docentes.');
});

test('the catalog keeps its order and counts translated entries', () => {
  const translations = new Map([[listed.id, stamped(listed, listedEs)]]);
  const { records, translated } = localizeCatalog([jamaica, listed, documented], translations);
  assert.deepEqual(records.map((r) => r.id), [jamaica.id, listed.id, documented.id]);
  assert.equal(translated, 1);
  assert.deepEqual(records.map((r) => Boolean(r.untranslated)), [true, false, true]);
});

test('the Spanish index has the same fields as the English one', () => {
  const es = toIndexEntry(localizePolicy(documented, stamped(documented, documentedEs)));
  const en = toIndexEntry(documented);
  assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort());
  assert.ok(Object.keys(es).every((k) => INDEX_FIELDS.includes(k) || k === 'studyCount'));
  assert.equal(es.name, 'Programa');
  assert.equal(es.studyCount, 1);
});

test('loadTranslations reads every country file and tolerates a missing folder', () => {
  const root = mkdtempSync(join(tmpdir(), 'localize-'));
  assert.equal(loadTranslations(root, 'es').size, 0);
  const dir = join(root, 'src/data/translations/es');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, '.gitkeep'), '');
  writeFileSync(join(dir, 'peru.json'), JSON.stringify({ [listed.id]: listedEs }));
  writeFileSync(join(dir, 'jamaica.json'), JSON.stringify({ [jamaica.id]: { summaryShort: 'x' } }));
  const loaded = loadTranslations(root, 'es');
  assert.deepEqual([...loaded.keys()].sort(), [jamaica.id, listed.id].sort());
});

test('catalog meta carries the year bounds: the earliest start year and the latest start year', () => {
  assert.deepEqual(catalogMeta([listed, { ...jamaica, yearStart: 1990 }]), {
    updated: null,
    earliestYear: 1990,
    latestYear: 2019,
  });
});

test('the latest year reaches the year the catalog was updated, if that is later', () => {
  const checked = { ...listed, lastChecked: { date: '2026-03-01', log: 'x' } };
  assert.deepEqual(catalogMeta([checked, { ...jamaica, yearStart: 1990 }]), {
    updated: '2026-03-01',
    earliestYear: 1990,
    latestYear: 2026,
  });
  const future = { ...jamaica, yearStart: 2028 };
  assert.equal(catalogMeta([checked, future]).latestYear, 2028);
});

test('an empty catalog has no bounds', () => {
  assert.deepEqual(catalogMeta([]), { updated: null, earliestYear: null, latestYear: null });
});

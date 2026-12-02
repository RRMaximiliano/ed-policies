import assert from 'node:assert/strict';
import test from 'node:test';
import { checkEntry, englishText, sourceHash } from '../check-translations.mjs';

const listed = { id: 'peru-ley-2019', country: 'peru', entryType: 'listed', name: 'Teacher Law', summaryShort: 'Raises pay by 12.5% for 3,000 teachers.' };
const caribbean = { ...listed, id: 'jamaica-act-2019', country: 'jamaica' };
const documented = {
  ...listed, entryType: 'documented', summaryLong: 'Long 2019.', mechanisms: 'M.', impactSummary: 'Up 0.2 SD.',
  objectives: ['A'], keyOutcomes: [{ metric: 'Scores', effect: '+0.2 SD' }], evaluations: [{ keyFinding: 'Rose 3 points.' }],
};
const ok = (p, t) => ({ source: sourceHash(p), ...t });

test('a listed translation in a Spanish-speaking country needs name and summaryShort', () => {
  assert.deepEqual(checkEntry(listed, ok(listed, { name: 'Ley Docente', summaryShort: 'Sube el sueldo 12.5% a 3,000 docentes.' })), []);
  assert.match(checkEntry(listed, ok(listed, { summaryShort: 'Sube el sueldo 12.5% a 3,000 docentes.' })).join(), /name must be/);
});

test('outside Spanish-speaking countries there is no name', () => {
  assert.equal(englishText(caribbean).name, undefined);
  assert.match(checkEntry(caribbean, ok(caribbean, { name: 'X', summaryShort: 'Sube 12.5% a 3,000.' })).join(), /unexpected field "name"/);
});

test('dropped numbers, dashes and stale sources are errors', () => {
  const errs = checkEntry(listed, { source: 'old', name: 'Ley', summaryShort: 'Sube el sueldo — a 3.000 docentes.' }).join('\n');
  assert.match(errs, /stale/);
  assert.match(errs, /em or en dash/);
  assert.match(errs, /drops number\(s\) 12\.5, 3,000/);
});

test('a coverage line is translated exactly when the English has one', () => {
  const withCoverage = { ...caribbean, coverage: '2.7 million families' };
  assert.match(checkEntry(withCoverage, ok(withCoverage, { summaryShort: 'Sube 12.5% a 3,000.' })).join(), /coverage must be a non-empty string/);
  assert.deepEqual(checkEntry(withCoverage, ok(withCoverage, { summaryShort: 'Sube 12.5% a 3,000.', coverage: '2.7 millones de familias' })), []);
});

test('documented translations need every review field with matching array lengths', () => {
  const full = ok(documented, {
    name: 'Ley', summaryShort: 'Sube 12.5% a 3,000.', summaryLong: 'Largo 2019.', mechanisms: 'M.', impactSummary: 'Sube 0.2 DE.',
    objectives: ['A'], keyOutcomes: [{ metric: 'Puntajes', effect: '+0.2 DE' }], keyFindings: ['Subió 3 puntos.'],
  });
  assert.deepEqual(checkEntry(documented, full), []);
  assert.match(checkEntry(documented, { ...full, keyFindings: [] }).join(), /keyFindings must be an array of 1/);
});

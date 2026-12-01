import { test } from 'node:test';
import assert from 'node:assert/strict';

const capSlug = (s, max = 48) => (s.length <= max ? s : s.slice(0, max + 1).replace(/-[^-]*$/, ''));
const idFor = (country, name, year) => {
  const slugMax = Math.min(48, 64 - country.length - 6);
  return `${country}-${capSlug(name, slugMax)}-${year}`;
};
const long = 'ley-especial-de-proteccion-para-las-salas-cunas-de-los-hijos-e-hijas-de-trabajadores';

test('ids stay within the validator cap for the longest country slug', () => {
  for (const country of ['mexico', 'el-salvador', 'dominican-republic']) {
    assert.ok(idFor(country, long, 2018).length <= 64, country);
  }
});

test('short-prefix countries keep the 48-character slug', () => {
  assert.equal(idFor('mexico', long, 2018), `mexico-${capSlug(long, 48)}-2018`);
});

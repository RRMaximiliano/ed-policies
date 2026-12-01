// Defect 4: &ordm;, &deg;, curly-quote and dash entities were left undecoded, and
// matching treated º, ° and curly quotes as different from "o" and straight quotes.
import assert from 'node:assert/strict';
import test from 'node:test';
import { htmlText, norm } from '../check-urls.mjs';

const page = Buffer.from(
  '<p>Acuerdo n&ordm; 442. Art&iacute;culo 3&deg;. Un programa denominado &ldquo;Programa Nacional de Becas&rdquo;, ' +
    'el &lsquo;PRONABES&rsquo;, vigente 2014&ndash;2018 &mdash; Ley de Educa&#231;&#xE3;o.</p>',
);
const expected = [
  'Acuerdo nº 442',
  'Acuerdo no 442',
  'Artículo 3o',
  'denominado "Programa Nacional de Becas"',
  "el 'PRONABES'",
  '2014-2018',
  'Ley de Educação',
];
const results = (text) => Object.fromEntries(expected.map((s) => [s, norm(text).includes(norm(s))]));

test('old decoder and matcher miss these strings', () => {
  // fcd69796: six named entities, numeric entities, and a fold of case, accents and whitespace.
  const oldNorm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').toLowerCase();
  const oldEntities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  const oldText = page.toString('utf8')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10)))
    .replace(/&([a-z]+);/gi, (m, name) => oldEntities[name.toLowerCase()] ?? (name.match(/^([a-z])(acute|grave|tilde|uml|circ)$/i)?.[1] ?? m));
  const old = Object.fromEntries(expected.map((s) => [s, oldNorm(oldText).includes(oldNorm(s))]));
  assert.deepEqual(old, {
    'Acuerdo nº 442': false,
    'Acuerdo no 442': false,
    'Artículo 3o': false,
    'denominado "Programa Nacional de Becas"': false,
    "el 'PRONABES'": false,
    '2014-2018': false,
    'Ley de Educação': true,
  });
});

test('entities decode and º, °, quotes and dashes fold', () => {
  assert.deepEqual(results(htmlText(page, 'text/html; charset=utf-8')), Object.fromEntries(expected.map((s) => [s, true])));
});

test('the fold applies to PDF text and expected strings alike', () => {
  assert.equal(norm('Acuerdo N.° 07/03/22').includes(norm('acuerdo n.º 07/03/22')), true);
  assert.equal(norm('“Programa”'), norm('"programa"'));
});

test('an out-of-range numeric entity is left as written', () => {
  assert.match(htmlText(Buffer.from('<p>a &#99999999; b</p>'), 'text/html'), /&#99999999;/);
});

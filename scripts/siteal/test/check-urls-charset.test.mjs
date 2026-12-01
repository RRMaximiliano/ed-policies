// Defect 3: a windows-1252 page with no declared charset was decoded as UTF-8,
// so accented letters became U+FFFD and expected strings with accents failed.
import assert from 'node:assert/strict';
import test from 'node:test';
import { htmlText, norm } from '../check-urls.mjs';

// windows-1252 and latin1 agree on these letters, so latin1 encodes the fixture.
const page = Buffer.from('<html><head><title>Lei</title></head><body>Educação Básica</body></html>', 'latin1');
const expected = 'Educação Básica';
const found = (text) => norm(text).includes(norm(expected));

test('old decoder: undeclared windows-1252 garbles accents', () => {
  // fcd69796 decoded with the declared charset or else UTF-8.
  const old = new TextDecoder('utf-8').decode(page);
  assert.ok(old.includes('�'));
  assert.equal(found(old), false);
});

test('undeclared windows-1252 falls back from UTF-8', () => {
  assert.equal(found(htmlText(page, 'text/html')), true);
});

test('a declared charset is used', () => {
  assert.equal(found(htmlText(page, 'text/html; charset=ISO-8859-1')), true);
  const meta = Buffer.concat([Buffer.from('<meta charset="windows-1252">'), page]);
  assert.equal(found(htmlText(meta, 'text/html')), true);
});

test('undeclared UTF-8 stays UTF-8', () => {
  assert.equal(found(htmlText(Buffer.from('<p>Educação Básica</p>', 'utf8'), 'text/html')), true);
});

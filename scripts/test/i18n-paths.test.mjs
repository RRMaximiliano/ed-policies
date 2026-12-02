import assert from 'node:assert/strict';
import test from 'node:test';
import { dataPath, localizeHref, splitLang, switchLangHref } from '../../src/i18n/paths.ts';

test('English hrefs stay where they are', () => {
  assert.equal(localizeHref('en', '/'), '/');
  assert.equal(localizeHref('en', '/policies/bolsa-familia'), '/policies/bolsa-familia');
});

test('Spanish hrefs move under /es, keeping the query and the hash', () => {
  assert.equal(localizeHref('es', '/'), '/es');
  assert.equal(localizeHref('es', '/about'), '/es/about');
  assert.equal(localizeHref('es', '/?countries=peru'), '/es?countries=peru');
  assert.equal(localizeHref('es', '/about#how-entries-are-checked'), '/es/about#how-entries-are-checked');
  assert.equal(localizeHref('es', '/compare?policies=a,b'), '/es/compare?policies=a,b');
  assert.equal(localizeHref('es', 'https://github.com/x'), 'https://github.com/x');
});

test('splitLang reads the language and the English path', () => {
  assert.deepEqual(splitLang('/'), { lang: 'en', path: '/' });
  assert.deepEqual(splitLang('/es'), { lang: 'es', path: '/' });
  assert.deepEqual(splitLang('/es/policies/x'), { lang: 'es', path: '/policies/x' });
  assert.deepEqual(splitLang('/estonia'), { lang: 'en', path: '/estonia' });
});

test('the language switch keeps the page and the filters', () => {
  assert.equal(switchLangHref('/', '?countries=peru&active=true', 'es'), '/es?countries=peru&active=true');
  assert.equal(switchLangHref('/es', 'countries=peru', 'en'), '/?countries=peru');
  assert.equal(switchLangHref('/es/compare', '?policies=a,b', 'en'), '/compare?policies=a,b');
  assert.equal(switchLangHref('/countries/peru', '', 'es'), '/es/countries/peru');
  assert.equal(switchLangHref('/es/about', '?', 'en'), '/about');
});

test('data files have a path per language', () => {
  assert.equal(dataPath('en', 'policies/x.json'), '/data/policies/x.json');
  assert.equal(dataPath('es', 'policies/x.json'), '/data/es/policies/x.json');
  assert.equal(dataPath('es', 'search-text.json'), '/data/es/search-text.json');
});

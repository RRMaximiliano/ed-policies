// Defect 5: a 200 response that was a bot-check page was logged as a plain 200,
// and author.mjs accepted it as a fetched source.
import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { verified } from '../author.mjs';
import { check, htmlText, isBotStub } from '../check-urls.mjs';

const STUBS = {
  cloudflare: '<!DOCTYPE html><html><head><title>Just a moment...</title></head><body><noscript>Enable JavaScript and cookies to continue</noscript><script src="/cdn-cgi/challenge-platform/h/b/orchestrate/chl_page/v1"></script></body></html>',
  akamai: '<HTML><HEAD><TITLE>Access Denied</TITLE></HEAD><BODY><H1>Access Denied</H1>You don\'t have permission to access this server.</BODY></HTML>',
  captcha: '<html><head><title>Verificación</title></head><body><form><div class="g-recaptcha" data-sitekey="x"></div></form></body></html>',
  script: '<html><head><script>document.cookie="TSf=1";location.reload();</script></head><body></body></html>',
};
const REAL = {
  // A long page with a captcha on its contact form is still the page.
  lawWithForm: `<html><head><title>Ley General de Educación</title></head><body>${'<p>Artículo. La educación es un derecho. </p>'.repeat(80)}<div class="g-recaptcha"></div></body></html>`,
  shortNoScript: '<html><head><title>Acuerdo 442</title></head><body><p>Acuerdo número 442 por el que se establece el Sistema Nacional de Bachillerato.</p></body></html>',
};
const stub = (html) => isBotStub(html, htmlText(Buffer.from(html), 'text/html'));

test('bot-check stubs are detected', () => {
  for (const [name, html] of Object.entries(STUBS)) assert.equal(stub(html), true, name);
});

test('real pages are not', () => {
  for (const [name, html] of Object.entries(REAL)) assert.equal(stub(html), false, name);
});

test('check() logs a stub as status 200, blocked', async (t) => {
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(req.url === '/stub' ? STUBS.cloudflare : REAL.shortNoScript);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;

  const blocked = await check(`${base}/stub`, ['Sistema Nacional de Bachillerato']);
  assert.equal(blocked.status, 200);
  assert.equal(blocked.blocked, true);

  const page = await check(`${base}/page`, ['Sistema Nacional de Bachillerato']);
  assert.equal(page.status, 200);
  assert.equal('blocked' in page, false);
  assert.deepEqual(page.checks, { 'Sistema Nacional de Bachillerato': true });
});

test('author refuses a blocked URL', () => {
  const url = 'https://example.gob/ley';
  const log = { [url]: { status: 200, blocked: true, contentType: 'text/html', fetchedAt: '2026-11-30', checks: { 'Just a moment': true } } };
  // fcd69796 checked only that the entry existed with status 200.
  const oldChecked = (u) => { const r = log[u]; if (!r || r.status !== 200) throw new Error(`not verified: ${u}`); return r; };
  assert.doesNotThrow(() => oldChecked(url));
  assert.throws(() => verified(log, url), /blocked by a bot check/);
  assert.doesNotThrow(() => verified({ [url]: { ...log[url], blocked: undefined } }, url));
});

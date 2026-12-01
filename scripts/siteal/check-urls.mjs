#!/usr/bin/env node
// Fetch URLs and record the result in the country's URL check log.
//
//   node scripts/siteal/check-urls.mjs --country mexico <requests.json>
//
// <requests.json> maps each URL to the strings expected on the page:
//   { "https://dof.gob.mx/nota_detalle.php?...": ["Acuerdo 06/06/15", "2015"] }
// Each URL is fetched with curl (one retry). The log entry records the HTTP status,
// content type, date and, per expected string, whether it appeared. A 200 page that
// is a bot check gets `blocked: true` (see isBotStub). Matching
// ignores case, accents and whitespace, reads º and ° as "o" and curly quotes as
// straight ones (see norm). PDF text comes from `pdftotext`.
// Entries are merged into research/siteal/sources/<country>.json, sorted by URL;
// rechecking a URL overwrites its entry.

import { execFile, execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const USER_AGENT = 'Mozilla/5.0 (compatible; ed-policies-catalog/1.0)';

// Matching folds case, accents, whitespace and the characters pages and expected
// strings write in different ways: º and ° become "o" (n.º, 3o.), curly quotes
// become straight ones and Unicode dashes become a hyphen.
export const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[\u00ba\u00b0]/g, 'o')
  .replace(/[\u2018\u2019\u201a\u201b]/g, "'")
  .replace(/[\u201c\u201d\u201e\u201f]/g, '"')
  .replace(/[\u2010-\u2015\u2212]/g, '-')
  .replace(/\s+/g, ' ').toLowerCase();
const today = () => new Date().toISOString().slice(0, 10);

// curl rather than fetch: several government hosts send incomplete certificate
// chains that curl completes from the system store and Node rejects.
async function curl(url, file) {
  const { stdout: out } = await promisify(execFile)('curl', ['-sSL', '--connect-timeout', '20', '--max-time', '600', '-A', USER_AGENT, '-o', file,
    '-w', '%{http_code}\t%{content_type}', url]);
  const [status, contentType] = out.split('\t');
  return { status: Number(status), contentType: contentType || null };
}

const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  ordm: '\u00ba', ordf: '\u00aa', deg: '\u00b0',
  ldquo: '\u201c', rdquo: '\u201d', lsquo: '\u2018', rsquo: '\u2019', laquo: '\u00ab', raquo: '\u00bb',
  ndash: '\u2013', mdash: '\u2014', hellip: '\u2026',
};

// One pass, so "&amp;oacute;" stays "&oacute;". A named accent (&oacute;, &ccedil;)
// becomes its base letter, which is what the accent fold in norm gives anyway.
export function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (m, name) => {
    if (name[0] === '#') {
      const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : m;
    }
    const known = ENTITIES[name] ?? ENTITIES[name.toLowerCase()];
    if (known) return known;
    const accent = name.match(/^([a-z])(acute|grave|tilde|uml|circ|cedil|ring)$/i);
    return accent ? accent[1] : m;
  });
}

// Charset: the one the Content-Type header or a meta tag declares. A page that
// declares none is read as UTF-8 and, when that gives U+FFFD replacement
// characters, as windows-1252 (planalto.gov.br serves windows-1252 undeclared).
export function decodeHtml(buf, contentType) {
  const head = buf.subarray(0, 4096).toString('latin1');
  const declared = (contentType?.match(/charset=["']?([\w-]+)/i) ?? head.match(/<meta[^>]+charset=["']?([\w-]+)/i))?.[1];
  if (declared) {
    try {
      return new TextDecoder(declared).decode(buf);
    } catch {
      // Unknown label: decode as if none were declared.
    }
  }
  const utf8 = new TextDecoder('utf-8').decode(buf);
  return utf8.includes('\uFFFD') ? new TextDecoder('windows-1252').decode(buf) : utf8;
}

// Visible text of an HTML page: scripts, styles and tags dropped, entities decoded.
export function htmlText(buf, contentType) {
  return decodeEntities(decodeHtml(buf, contentType)
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' '));
}

// A 200 response can be a bot check instead of the page: a Cloudflare "Just a
// moment" interstitial, an "Access denied" page from a CDN, a captcha, or a tiny
// page whose only content is a challenge script. Such a page proves nothing, so
// the log marks it `blocked` and author.mjs refuses it.
const STUB_TITLE = /just a moment|access denied|acceso denegado|acesso negado|attention required|security check|are you a robot|verify you are human|captcha|request rejected|forbidden|ddos-guard/i;
const STUB_MARKER = /just a moment|access denied|acceso denegado|acesso negado|captcha|cf-chl|cf_chl|challenge-platform|_incapsula_resource|ddos-guard|verify you are human|please enable (javascript and )?cookies|the requested url was rejected/i;

export function isBotStub(html, text) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
  if (STUB_TITLE.test(title)) return true;
  const visible = text.replace(/\s+/g, ' ').trim().length;
  // Long pages can carry a captcha on a contact form; only short ones count.
  if (visible < 2000 && STUB_MARKER.test(html)) return true;
  return visible < 200 && /<script/i.test(html);
}

export async function check(url, expected) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'siteal-'));
  const file = path.join(dir, 'body');
  try {
    let res;
    try {
      res = await curl(url, file);
    } catch {
      res = await curl(url, file); // one retry
    }
    const buf = await readFile(file).catch(() => Buffer.alloc(0));
    const isPdf = res.contentType?.includes('pdf') || buf.subarray(0, 5).toString() === '%PDF-';
    const text = isPdf ? execFileSync('pdftotext', [file, '-'], { maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).toString('utf8') : htmlText(buf, res.contentType);
    const blocked = !isPdf && res.status === 200 && isBotStub(decodeHtml(buf, res.contentType), text);
    const body = norm(text);
    return {
      status: res.status,
      ...(blocked ? { blocked: true } : {}),
      contentType: res.contentType,
      fetchedAt: today(),
      checks: Object.fromEntries(expected.map((s) => [s, body.includes(norm(s))])),
    };
  } catch (err) {
    return {
      status: 0,
      contentType: null,
      fetchedAt: today(),
      checks: Object.fromEntries(expected.map((s) => [s, false])),
      error: (err.message.split('\n').find((l) => l.startsWith('curl:')) ?? err.message.split('\n')[0]).trim(),
    };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

async function main(args) {
  const country = args.includes('--country') ? args[args.indexOf('--country') + 1] : undefined;
  const requestsFile = args.find((a, j) => !a.startsWith('--') && args[j - 1] !== '--country');
  if (!country || !requestsFile) {
    console.error('usage: check-urls.mjs --country <slug> <requests.json>');
    process.exitCode = 2;
    return;
  }
  const logFile = path.join(ROOT, 'research/siteal/sources', `${country}.json`);
  const log = JSON.parse(await readFile(logFile, 'utf8').catch(() => '{}'));
  const requests = JSON.parse(await readFile(requestsFile, 'utf8'));
  for (const [url, expected] of Object.entries(requests)) {
    const r = await check(url, expected);
    log[url] = r;
    const failed = Object.entries(r.checks).filter(([, ok]) => !ok).map(([s]) => s);
    console.log(`${r.status}${r.blocked ? ' blocked' : ''} ${url}${failed.length ? `  missing: ${failed.join(' | ')}` : ''}${r.error ? `  ${r.error}` : ''}`);
  }
  const sorted = Object.fromEntries(Object.keys(log).sort().map((k) => [k, log[k]]));
  await writeFile(logFile, JSON.stringify(sorted, null, 2) + '\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));

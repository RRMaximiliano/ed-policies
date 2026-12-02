#!/usr/bin/env node
// Makes every page reachable with a trailing slash.
//
//   node scripts/add-slash-redirects.mjs [out]
//
// The static export writes /about as out/about.html, and GitHub Pages serves
// /about from it. /about/ looks for out/about/index.html instead and returns 404.
// For every page out/<path>.html this writes out/<path>/index.html: a small page
// that replaces the address with the slashless one, keeping the query string and
// hash (filters live in the query). It never overwrites an existing index.html.
// `postbuild` runs it.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SKIP = new Set(['404.html', '_not-found.html', 'index.html']);

export function redirectPage(name) {
  const target = `../${encodeURIComponent(name)}`;
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Redirecting</title><script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script><meta http-equiv="refresh" content="0; url=${target}"></head><body><a href="${target}">Continue</a></body></html>\n`;
}

/** Writes the redirects under `dir`; returns how many it wrote. */
export function addSlashRedirects(dir) {
  let written = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '_next') written += addSlashRedirects(full);
      continue;
    }
    if (!entry.name.endsWith('.html') || SKIP.has(entry.name)) continue;
    const name = entry.name.slice(0, -'.html'.length);
    const index = path.join(dir, name, 'index.html');
    if (existsSync(index)) continue;
    mkdirSync(path.dirname(index), { recursive: true });
    writeFileSync(index, redirectPage(name));
    written += 1;
  }
  return written;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = path.resolve(process.argv[2] ?? 'out');
  console.log(`slash redirects: ${addSlashRedirects(out)} pages`);
}

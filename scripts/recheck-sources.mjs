#!/usr/bin/env node
// Rechecks every source the catalog cites and lists the dated items that are due.
//
//   node scripts/recheck-sources.mjs [--country peru] [--limit 50] [--skip-host siteal.iiep.unesco.org]
//
// URLs come from each policy's `sources`, plus the `url` of documented entries'
// evaluation studies and key references. Each URL is fetched once with check() from
// scripts/siteal/check-urls.mjs. Where the URL check log (research/siteal/sources/
// <country>.json) recorded strings that were found on the page when the entry was
// written, the recheck looks for the same strings again.
//
// Status per URL:
//   OK       HTTP 200 and every previously found string is still there.
//   CHANGED  HTTP 200, but a previously found string is gone (the page was edited or
//            replaced, which can mean an amendment, a repeal or a moved document).
//   BLOCKED  a bot check, or HTTP 401, 403 or 429, so the page proves nothing.
//   DEAD     any other status, or the fetch failed.
// A DEAD or CHANGED result is fetched once more after a pause before it counts.
//
// Hosts are fetched one request at a time with a pause; up to 6 hosts run at once.
// Output: research/recheck/<date>.json (overwritten on rerun the same day) and a
// summary on stdout. Due watchlist items come from research/recheck/watchlist.json.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check } from './siteal/check-urls.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOSTS_AT_ONCE = 6;
const PAUSE_MS = 1000;
const today = new Date().toISOString().slice(0, 10);

const arg = (name) => {
  const at = process.argv.indexOf(name);
  return at >= 0 ? process.argv[at + 1] : undefined;
};
const argAll = (name) => process.argv.flatMap((a, i) => (a === name ? [process.argv[i + 1]] : []));

export function collectUrls(policies, { country } = {}) {
  const byUrl = new Map();
  const add = (url, p, field) => {
    if (!url) return;
    if (!byUrl.has(url)) byUrl.set(url, { url, cited: [] });
    byUrl.get(url).cited.push({ id: p.id, country: p.country, field });
  };
  for (const p of policies) {
    if (country && p.country !== country) continue;
    for (const s of p.sources ?? []) add(s.url, p, 'sources');
    for (const s of p.evaluations ?? []) add(s.url, p, 'evaluations');
    for (const s of p.keyReferences ?? []) add(s.url, p, 'keyReferences');
  }
  return [...byUrl.values()].sort((a, b) => (a.url < b.url ? -1 : 1));
}

// Strings that were on the page when an entry was written, per URL.
async function foundStrings(countries) {
  const out = new Map();
  for (const c of countries) {
    const log = JSON.parse(await readFile(path.join(ROOT, 'research/siteal/sources', `${c}.json`), 'utf8').catch(() => '{}'));
    for (const [url, entry] of Object.entries(log)) {
      const found = Object.entries(entry.checks ?? {}).filter(([, ok]) => ok).map(([s]) => s);
      if (entry.status === 200 && !entry.blocked && found.length) out.set(url, found);
    }
  }
  return out;
}

export function classify(r, expected) {
  // 401, 403 and 429 are a host refusing a script (or rate limiting it), not a
  // missing page, so they prove nothing either way.
  if (r.blocked || [401, 403, 429].includes(r.status)) return 'BLOCKED';
  if (r.status !== 200) return 'DEAD';
  return expected.every((s) => r.checks[s]) ? 'OK' : 'CHANGED';
}

async function main() {
  const country = arg('--country');
  const limit = Number(arg('--limit') ?? Infinity);
  const skipHosts = new Set(argAll('--skip-host'));
  const policies = JSON.parse(await readFile(path.join(ROOT, 'src/data/policies.json'), 'utf8'));
  const countries = [...new Set(policies.map((p) => p.country))].sort();
  const expectedBy = await foundStrings(countries);
  const urls = collectUrls(policies, { country })
    .filter((u) => {
      try {
        return !skipHosts.has(new URL(u.url).host);
      } catch {
        return true;
      }
    })
    .slice(0, limit);

  const byHost = new Map();
  for (const u of urls) {
    let host = 'invalid';
    try {
      host = new URL(u.url).host;
    } catch {
      // Kept under "invalid"; check() reports the failure.
    }
    if (!byHost.has(host)) byHost.set(host, []);
    byHost.get(host).push(u);
  }
  const queue = [...byHost.values()].sort((a, b) => b.length - a.length);
  const results = [];
  let done = 0;
  async function worker() {
    for (let group = queue.shift(); group; group = queue.shift()) {
      for (const u of group) {
        const expected = expectedBy.get(u.url) ?? [];
        let r = await check(u.url, expected);
        // A dead or edited page gets a second fetch after a pause: timeouts and
        // DNS failures on government hosts are often transient.
        if (classify(r, expected) === 'DEAD' || classify(r, expected) === 'CHANGED') {
          await new Promise((res) => setTimeout(res, 10 * PAUSE_MS));
          r = await check(u.url, expected);
        }
        const status = classify(r, expected);
        const missing = expected.filter((s) => !r.checks[s]);
        results.push({ url: u.url, status, http: r.status, ...(missing.length && status === 'CHANGED' ? { missing } : {}), ...(r.error ? { error: r.error } : {}), cited: u.cited });
        done += 1;
        if (status !== 'OK') console.error(`[${done}/${urls.length}] ${status} ${r.status} ${u.url}`);
        await new Promise((res) => setTimeout(res, PAUSE_MS));
      }
    }
  }
  await Promise.all(Array.from({ length: HOSTS_AT_ONCE }, worker));
  results.sort((a, b) => (a.url < b.url ? -1 : 1));

  const watchlist = JSON.parse(await readFile(path.join(ROOT, 'research/recheck/watchlist.json'), 'utf8').catch(() => '[]'));
  const due = watchlist.filter((w) => w.after <= today);
  const counts = Object.fromEntries(['OK', 'CHANGED', 'BLOCKED', 'DEAD'].map((s) => [s, results.filter((r) => r.status === s).length]));

  await mkdir(path.join(ROOT, 'research/recheck'), { recursive: true });
  const out = path.join(ROOT, 'research/recheck', `${today}${country ? `-${country}` : ''}.json`);
  await writeFile(out, JSON.stringify({ checkedAt: today, country: country ?? 'all', skippedHosts: [...skipHosts].sort(), counts, due, results }, null, 2) + '\n');

  console.log(`${results.length} URLs: ${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ')}`);
  for (const r of results.filter((x) => x.status === 'DEAD' || x.status === 'CHANGED')) {
    console.log(`${r.status} ${r.http} ${r.url}  cited by ${r.cited.map((c) => c.id).join(', ')}${r.missing ? `  missing: ${r.missing.join(' | ')}` : ''}`);
  }
  if (due.length) {
    console.log(`\n${due.length} watchlist item(s) due:`);
    for (const w of due) console.log(`- ${w.after} ${w.ids.join(', ')}: ${w.check}`);
  }
  console.log(`\nwrote ${path.relative(ROOT, out)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();

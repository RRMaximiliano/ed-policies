#!/usr/bin/env node
// Turns a source recheck result (research/recheck/<date>.json, written by
// scripts/recheck-sources.mjs) into the Markdown body of a GitHub issue.
//
//   node scripts/recheck-report.mjs <file> [--run-url URL]   prints the issue body
//   node scripts/recheck-report.mjs <file> --title           prints "Source recheck YYYY-MM"
//   node scripts/recheck-report.mjs --latest ...             uses the most recently written result
//
// The body has the counts, every DEAD and CHANGED URL with the entries citing it, and
// the watchlist items that were due. It reports; it never fails on dead URLs. GitHub
// caps an issue body at 65,536 characters, so a very long list is cut with a note
// pointing to the full JSON in the run's artifacts.

import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSiteUrl } from './export-data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const BODY_LIMIT = 60000;
const STATUSES = ['OK', 'CHANGED', 'BLOCKED', 'DEAD'];

export function issueTitle(report) {
  return `Source recheck ${report.checkedAt.slice(0, 7)}`;
}

function citedBy(cited, siteUrl) {
  const ids = [...new Map(cited.map((c) => [`${c.id} ${c.field}`, c])).values()];
  return ids.map((c) => `[${c.id}](${siteUrl}/policies/${c.id}) (${c.field})`).join(', ');
}

function urlLine(r, siteUrl) {
  const status = r.http ? `HTTP ${r.http}` : 'no response';
  const parts = [`- <${r.url}> ${status}${r.error ? `, ${r.error}` : ''}.`];
  if (r.missing?.length) parts.push(`Missing: ${r.missing.map((s) => `"${s}"`).join(', ')}.`);
  parts.push(`Cited by ${citedBy(r.cited ?? [], siteUrl)}.`);
  return parts.join(' ');
}

// Adds lines until the budget runs out; returns the lines kept and how many were cut.
function fit(lines, budget) {
  const kept = [];
  let used = 0;
  for (const line of lines) {
    if (used + line.length + 1 > budget) break;
    kept.push(line);
    used += line.length + 1;
  }
  return { kept, cut: lines.length - kept.length };
}

export function issueBody(report, { siteUrl, runUrl, limit = BODY_LIMIT } = {}) {
  const results = report.results ?? [];
  const counts = report.counts ?? Object.fromEntries(STATUSES.map((s) => [s, results.filter((r) => r.status === s).length]));
  const total = STATUSES.reduce((n, s) => n + (counts[s] ?? 0), 0);
  const dead = results.filter((r) => r.status === 'DEAD');
  const changed = results.filter((r) => r.status === 'CHANGED');
  const due = report.due ?? [];

  const head = [
    `Source recheck run on ${report.checkedAt}${report.country && report.country !== 'all' ? ` for ${report.country}` : ''}.${runUrl ? ` [Workflow run](${runUrl}), with the full result as an artifact.` : ''}`,
    '',
    '| Status | URLs |',
    '| --- | ---: |',
    ...STATUSES.map((s) => `| ${s} | ${counts[s] ?? 0} |`),
    `| Total | ${total} |`,
    '',
    'DEAD is any status other than 200, 401, 403 or 429, or a failed fetch. CHANGED is a 200 page that lost a string it had when the entry was written. Both were fetched a second time before they counted. BLOCKED pages (bot checks, 401, 403, 429) prove nothing and are not listed.',
  ];
  if (report.skippedHosts?.length) head.push('', `Skipped hosts: ${report.skippedHosts.join(', ')}.`);

  const dueLines = due.length ? due.map((w) => `- [ ] After ${w.after}: ${w.ids.map((id) => `\`${id}\``).join(', ')}. ${w.check}`) : ['None.'];
  const tail = ['', `## Watchlist items due (${due.length})`, '', ...dueLines];

  // The head and the watchlist always fit; the URL lists share what is left.
  let budget = limit - [...head, ...tail].join('\n').length - 400;
  const sections = [];
  for (const [title, rows] of [['Dead', dead], ['Changed', changed]]) {
    const lines = rows.map((r) => urlLine(r, siteUrl));
    const { kept, cut } = fit(lines, Math.max(budget, 0));
    budget -= kept.join('\n').length;
    sections.push('', `## ${title} (${rows.length})`, '');
    if (!rows.length) sections.push('None.');
    sections.push(...kept);
    if (cut) sections.push(`- ${cut} more not shown here; see the JSON in the run's artifacts.`);
  }

  return `${[...head, ...sections, ...tail].join('\n')}\n`;
}

// The result written last: after a run, that is the new one, since checkout gives
// every committed file an older time.
export async function latestResult(dir = path.join(ROOT, 'research/recheck')) {
  const files = (await readdir(dir)).filter((f) => /^\d{4}-\d{2}-\d{2}.*\.json$/.test(f));
  if (!files.length) throw new Error(`no recheck results in ${dir}`);
  const timed = await Promise.all(files.map(async (f) => ({ f, t: (await stat(path.join(dir, f))).mtimeMs })));
  timed.sort((a, b) => b.t - a.t || (a.f < b.f ? 1 : -1));
  return path.join(dir, timed[0].f);
}

async function main() {
  const args = process.argv.slice(2);
  const at = args.indexOf('--run-url');
  const runUrl = at >= 0 ? args[at + 1] : undefined;
  const file = args.includes('--latest') ? await latestResult() : args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--run-url');
  if (!file) throw new Error('usage: recheck-report.mjs <file>|--latest [--title] [--run-url URL]');
  const report = JSON.parse(await readFile(file, 'utf8'));
  if (!report.checkedAt || !Array.isArray(report.results)) throw new Error(`${file} is not a recheck result`);
  if (args.includes('--title')) {
    console.log(issueTitle(report));
    return;
  }
  process.stdout.write(issueBody(report, { siteUrl: await readSiteUrl(ROOT), runUrl }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();

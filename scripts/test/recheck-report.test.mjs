import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { issueBody, issueTitle } from '../recheck-report.mjs';

const FIXTURE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures/recheck.json');
const load = async () => JSON.parse(await readFile(FIXTURE, 'utf8'));
const SITE = 'https://site.test/base';

test('the title names the month of the run', async () => {
  assert.equal(issueTitle(await load()), 'Source recheck 2027-01');
});

test('the body has the counts, every dead and changed URL with its citing entries, and due items', async () => {
  const body = issueBody(await load(), { siteUrl: SITE, runUrl: 'https://github.test/runs/9' });
  assert.match(body, /\[Workflow run\]\(https:\/\/github\.test\/runs\/9\)/);
  assert.match(body, /\| DEAD \| 2 \|/);
  assert.match(body, /\| BLOCKED \| 1 \|/);
  assert.match(body, /\| Total \| 6 \|/);
  assert.match(body, /## Dead \(2\)/);
  assert.match(body, /- <https:\/\/dead\.test\/gone> HTTP 404\. Cited by \[peru-x\]\(https:\/\/site\.test\/base\/policies\/peru-x\) \(sources\), \[chile-y\]\(https:\/\/site\.test\/base\/policies\/chile-y\) \(evaluations\)\./);
  assert.match(body, /- <https:\/\/dead\.test\/timeout> no response, curl: \(28\) timed out\./);
  assert.match(body, /## Changed \(1\)/);
  assert.match(body, /Missing: "Ley 123", "1999"\. Cited by \[mexico-z\]/);
  assert.match(body, /## Watchlist items due \(1\)\n\n- \[ \] After 2026-12-17: `cuba-ley-a`, `cuba-ley-b`\. Did the new law pass\?/);
  assert.doesNotMatch(body, /ok\.test|blocked\.test/, 'OK and BLOCKED URLs are not listed');
  assert.doesNotMatch(body, /[–—]/, 'no en or em dashes');
});

test('empty lists say none', async () => {
  const report = { ...(await load()), due: [], results: [], counts: { OK: 5, CHANGED: 0, BLOCKED: 0, DEAD: 0 } };
  const body = issueBody(report, { siteUrl: SITE });
  assert.match(body, /## Dead \(0\)\n\nNone\./);
  assert.match(body, /## Changed \(0\)\n\nNone\./);
  assert.match(body, /## Watchlist items due \(0\)\n\nNone\./);
  assert.doesNotMatch(body, /Workflow run/);
});

test('a very long list is cut to fit the issue body limit, with a note', async () => {
  const report = await load();
  const many = Array.from({ length: 2000 }, (_, i) => ({
    url: `https://dead.test/page-${i}`, status: 'DEAD', http: 500,
    cited: [{ id: `country-entry-${i}`, country: 'peru', field: 'sources' }],
  }));
  report.results = many;
  report.counts = { OK: 0, CHANGED: 0, BLOCKED: 0, DEAD: many.length };
  const body = issueBody(report, { siteUrl: SITE });
  assert.ok(body.length <= 60000, `body is ${body.length} characters`);
  assert.match(body, /## Dead \(2000\)/);
  assert.match(body, /- \d+ more not shown here; see the JSON in the run's artifacts\./);
  assert.match(body, /## Watchlist items due \(1\)/, 'the watchlist survives the cut');
});

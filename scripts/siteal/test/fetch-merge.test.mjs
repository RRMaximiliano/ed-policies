// Defect 6: rerunning fetch.mjs --country overwrote details/<country>.json, so a
// request that failed on the rerun deleted the record an earlier run had written.
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { details } from '../fetch.mjs';

const page = (title) => `<h3 class="siteal2022block-title">${title}</h3>`;
const node = (nid) => ({ nid, url: `https://siteal.test/bdnp/${nid}`, country: 7, base_type: 2, active: true });

async function fixture(t) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'siteal-fetch-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(path.join(dir, 'raw'));
  await writeFile(path.join(dir, 'raw/accion.json'), JSON.stringify({
    fetchedAt: '2026-11-01',
    countries: { 7: { siteal: 'mexico', repo: 'mexico' } },
    nodes: [node(10), node(20), node(30)],
  }));
  return dir;
}

// A getter that serves titles, fails for the listed nids and records what it was asked.
function getter(failNids, calls) {
  return async (url) => {
    const nid = Number(url.split('/').pop());
    calls.push(nid);
    if (failNids.includes(nid)) throw new Error(`${url}: HTTP 503`);
    return page(`Ley ${nid}`);
  };
}

const read = async (dir) => JSON.parse(await readFile(path.join(dir, 'details/mexico.json'), 'utf8'));
const quiet = (t) => t.mock.method(console, 'log', () => {});

test('a failed request on a rerun keeps the earlier record', async (t) => {
  quiet(t);
  const dir = await fixture(t);
  await details('mexico', { getPage: getter([], []), outDir: dir, delayMs: 0 });
  assert.deepEqual((await read(dir)).records.map((r) => r.nid), [10, 20, 30]);

  await details('mexico', { getPage: getter([20], []), outDir: dir, delayMs: 0 });
  const after = await read(dir);
  // fcd69796 wrote only this run's successes, which would leave [10, 30].
  assert.deepEqual(after.records.map((r) => r.nid), [10, 20, 30]);
  assert.equal(after.records.find((r) => r.nid === 20).title, 'Ley 20');
  assert.deepEqual(after.failures.map((f) => [f.nid, f.keptEarlier]), [[20, true]]);
  process.exitCode = 0;
});

test('--retry-failures fetches only missing or failed nids', async (t) => {
  quiet(t);
  const dir = await fixture(t);
  await details('mexico', { getPage: getter([30], []), outDir: dir, delayMs: 0 });
  const first = await read(dir);
  assert.deepEqual(first.records.map((r) => r.nid), [10, 20]);
  assert.deepEqual(first.failures.map((f) => f.nid), [30]);

  const calls = [];
  await details('mexico', { retryFailures: true, getPage: getter([], calls), outDir: dir, delayMs: 0 });
  assert.deepEqual(calls, [30]);
  const second = await read(dir);
  assert.deepEqual(second.records.map((r) => r.nid), [10, 20, 30]);
  assert.deepEqual(second.failures, []);
  assert.deepEqual(second.records.slice(0, 2), first.records);
  process.exitCode = 0;
});

test('--retry-failures needs an existing file', async (t) => {
  const dir = await fixture(t);
  await assert.rejects(details('mexico', { retryFailures: true, getPage: getter([], []), outDir: dir, delayMs: 0 }), /needs an existing/);
});

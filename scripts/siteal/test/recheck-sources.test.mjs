import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classify, collectUrls } from '../../recheck-sources.mjs';

test('collectUrls dedupes a URL cited by two entries and keeps both citations', () => {
  const policies = [
    { id: 'a', country: 'peru', sources: [{ url: 'https://x.test/1' }] },
    { id: 'b', country: 'peru', sources: [{ url: 'https://x.test/1' }], evaluations: [{ url: 'https://y.test/s' }] },
    { id: 'c', country: 'chile', sources: [{ url: 'https://z.test/2' }] },
  ];
  const all = collectUrls(policies);
  assert.deepEqual(all.map((u) => u.url), ['https://x.test/1', 'https://y.test/s', 'https://z.test/2']);
  assert.deepEqual(all[0].cited.map((c) => c.id), ['a', 'b']);
  assert.equal(all[1].cited[0].field, 'evaluations');
  assert.deepEqual(collectUrls(policies, { country: 'chile' }).map((u) => u.url), ['https://z.test/2']);
});

test('classify separates dead, blocked, edited and unchanged pages', () => {
  assert.equal(classify({ status: 404, checks: {} }, []), 'DEAD');
  assert.equal(classify({ status: 429, checks: {} }, []), 'BLOCKED');
  assert.equal(classify({ status: 403, checks: {} }, []), 'BLOCKED');
  assert.equal(classify({ status: 0, checks: { 'Ley 1': false } }, ['Ley 1']), 'DEAD');
  assert.equal(classify({ status: 200, blocked: true, checks: { 'Ley 1': false } }, ['Ley 1']), 'BLOCKED');
  assert.equal(classify({ status: 200, checks: { 'Ley 1': false } }, ['Ley 1']), 'CHANGED');
  assert.equal(classify({ status: 200, checks: { 'Ley 1': true } }, ['Ley 1']), 'OK');
  assert.equal(classify({ status: 200, checks: {} }, []), 'OK');
});

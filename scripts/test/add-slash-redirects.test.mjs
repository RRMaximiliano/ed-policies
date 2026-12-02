import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { addSlashRedirects } from '../add-slash-redirects.mjs';

test('each page gets a slash redirect; index, 404 and existing files are left alone', (t) => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'slash-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const f of ['index.html', '404.html', 'about.html', 'es.html', 'es/policies/peru-x-2019.html']) {
    mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    writeFileSync(path.join(dir, f), 'page');
  }
  mkdirSync(path.join(dir, '_next'));
  writeFileSync(path.join(dir, '_next', 'x.html'), 'asset');
  mkdirSync(path.join(dir, 'es', 'about'), { recursive: true });
  writeFileSync(path.join(dir, 'es', 'about.html'), 'page');
  writeFileSync(path.join(dir, 'es', 'about', 'index.html'), 'keep');

  assert.equal(addSlashRedirects(dir), 3);
  assert.match(readFileSync(path.join(dir, 'about', 'index.html'), 'utf8'), /location\.replace\("\.\.\/about" \+ location\.search \+ location\.hash\)/);
  assert.match(readFileSync(path.join(dir, 'es', 'policies', 'peru-x-2019', 'index.html'), 'utf8'), /url=\.\.\/peru-x-2019/);
  assert.ok(existsSync(path.join(dir, 'es', 'index.html')));
  assert.equal(readFileSync(path.join(dir, 'es', 'about', 'index.html'), 'utf8'), 'keep');
  assert.ok(!existsSync(path.join(dir, '404', 'index.html')));
  assert.ok(!existsSync(path.join(dir, '_next', 'x', 'index.html')));
});

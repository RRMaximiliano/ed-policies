import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (file) => readFile(path.join(ROOT, file), 'utf8');
const cffField = (cff, key) => cff.match(new RegExp(`^${key}:\\s*"?([^"\\n]+)"?$`, 'm'))?.[1];
const siteConst = (site, name) => site.match(new RegExp(`${name} = '?([^';]+)'?;`))?.[1];

// The About page, CITATION.cff and .zenodo.json each state the citation. They must agree.
test('CITATION.cff, .zenodo.json and src/lib/site.ts agree on the citation', async () => {
  const [cff, zenodo, site] = await Promise.all([read('CITATION.cff'), read('.zenodo.json').then(JSON.parse), read('src/lib/site.ts')]);
  const family = cff.match(/family-names:\s*"([^"]+)"/)[1];
  const given = cff.match(/given-names:\s*"([^"]+)"/)[1];

  assert.equal(cffField(cff, 'title'), zenodo.title);
  assert.equal(cffField(cff, 'title'), siteConst(site, 'SITE_NAME'));
  assert.equal(cffField(cff, 'version'), zenodo.version);
  assert.equal(cffField(cff, 'version'), siteConst(site, 'CITATION_VERSION'));
  assert.equal(cffField(cff, 'date-released'), zenodo.publication_date);
  assert.equal(cffField(cff, 'date-released').slice(0, 4), siteConst(site, 'CITATION_YEAR'));
  // CITATION.cff takes the SPDX id (CC-BY-4.0), Zenodo its lowercase form (cc-by-4.0).
  assert.equal(cffField(cff, 'license').toLowerCase(), zenodo.license.toLowerCase());
  assert.equal(cffField(cff, 'repository-code'), siteConst(site, 'REPO_URL'));
  assert.equal(cffField(cff, 'doi'), siteConst(site, 'CITATION_DOI'));
  assert.deepEqual(zenodo.creators.map((c) => c.name), [`${family}, ${given}`]);
  assert.equal(siteConst(site, 'CITATION_AUTHOR'), `${family}, ${given}`);
  assert.doesNotMatch(cff + JSON.stringify(zenodo), /@/, 'no email address');
});

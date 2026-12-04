// Canonical production URL (includes the GitHub Pages basePath). Use this for
// metadata, JSON-LD, and sitemap entries; use Next <Link> with relative hrefs
// for in-app navigation (basePath is applied automatically).
export const SITE_ORIGIN = 'https://www.rrmaximiliano.com';
export const SITE_URL = `${SITE_ORIGIN}/ed-policies`;
export const SITE_NAME = 'Latin America Education Policy Database';
export const REPO_URL = 'https://github.com/RRMaximiliano/ed-policies';
// The lab the project is affiliated with: the Education Lab for Latin America (ELLA)
// at the Harvard Graduate School of Education.
export const AFFILIATION_URL = 'https://ella.gse.harvard.edu/';

// basePath from next.config.ts ('' in dev). Only for plain <a> links to files in
// public/, such as the data downloads; next/link applies basePath itself.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// How to cite the database. Keep in step with CITATION.cff and .zenodo.json
// (scripts/test/citation.test.mjs checks that they agree).
export const CITATION_AUTHOR = 'Rodriguez Ramirez, Rony Rodrigo Maximiliano';
export const CITATION_VERSION = '2026.12.11';
export const CITATION_YEAR = 2026;
// Zenodo concept DOI: resolves to the newest version of the record.
export const CITATION_DOI = '10.5281/zenodo.24763617';

# Latin America Education Policy Database

<!-- badges: start -->
[![Deploy to GitHub Pages](https://github.com/RRMaximiliano/ed-policies/actions/workflows/deploy.yml/badge.svg)](https://github.com/RRMaximiliano/ed-policies/actions/workflows/deploy.yml)
<!-- badges: end -->

A catalog of education policies implemented across Latin America and the Caribbean. The goal is to document every education policy that happened in the region, whether or not it has been evaluated, with evidence ratings and evaluation studies where research exists.

Live site: https://www.rrmaximiliano.com/ed-policies/

This project is affiliated with the [Education Lab for Latin America (ELLA)](https://ella.gse.harvard.edu/) at the Harvard Graduate School of Education.

## Overview

The catalog holds 2,770 education policies from 33 countries (as of December 2026). The site is in English and Spanish (`/es/`); the Spanish policy texts were machine-translated from English, checked by a script that every entry and number survived, and the documented entries reviewed by a second model (`research/translations/`). 301 are documented entries with a full review and evidence rating. 2,469 are listed entries: the instrument, its year, one sentence on what it does, and sources. For 19 Latin American countries they are drawn from UNESCO IIEP's SITEAL database plus a gap search; for the 14 Caribbean countries SITEAL does not cover (Jamaica, Haiti, Barbados, The Bahamas, Suriname, Trinidad and Tobago, Guyana, Belize, Antigua and Barbuda, Dominica, Grenada, Saint Kitts and Nevis, Saint Lucia, Saint Vincent and the Grenadines) they come from official gazettes, ministries and project records (see `research/siteal/README.md`). Every listed entry was read against its sources by a second model. Each country was also checked against a list of the policies a historian of its education would expect (`research/audit/`, December 2026), with the reason for every item left out; a second list for 1900 to 1969, drawn from sources written in that period (UNESCO and IBE yearbooks, period legislation, histories of each country's education), added 193 policies in December 2026, a third list for 1800 to 1899 added 198 more, and a fourth for 1970 to 1989 added 183; landmarks those lists had deferred were added in a fifth round, and a retry of the items they had held for want of a source recovered 63 more. Studies opened through a university library in December 2026 documented two more entries, one of them new. Every listed entry was searched for evaluation studies in December 2026. For 2,418 of them no study estimating an effect was found; they show evidence "none" with a link to the search log (`research/evaluations/`). 37 more point to the documented entry that holds their evidence, and 14 have a cited or paywalled study nobody could open yet (`research/evaluations/hold.json` and `research/documented/declined-review*.json`). Every entry also has a layer (`src/data/layers.json`): institution, framework law, plan or strategy, or program; institutions, framework laws and plans with no study found read "Not an impact-evaluation target". Random samples re-checked in December 2026 (`research/quality/`) put the miss rate of "no evaluation found" verdicts near 2 percent and the summary error rate of listed entries near 2.5 percent; a further sample of the entries added for 1800 to 1989, re-read by a model from a third family, put it at 3.3 percent, with no wrong years or statuses. Every entry shows the date it was last checked against its sources and links the check log (`research/documented/` and `research/siteal/summary-pass/`). A documented entry records:

- Policy mechanisms and objectives
- Implementation status (approved, pilot, regional, national, scaled-down, ended)
- Target populations and coverage
- Evidence quality ratings (high, moderate, emerging, low, no evaluation found)
- Evaluation studies and key findings
- Key references

Every policy has its own citable page (`/policies/<id>`). Every country has a page (`/countries/<country>`), and so does every policy type (`/topics/<type>`).

### Coverage

| Category | Count |
|----------|-------|
| Policies | 2,770 (301 documented, 2,469 listed) |
| Countries | 33 |
| Policy types | 19 |
| With evaluation studies | 288 |

### Policy types

- Conditional cash transfers
- School feeding
- Digital inclusion
- Teacher reform
- Vouchers and school choice
- Higher education access
- Early childhood
- Extended school day
- Indigenous education
- Tutoring and remediation
- Curriculum reform
- Infrastructure
- Governance and management
- Technical and vocational education
- Inclusive and special education
- Assessment and quality agencies
- Adult education and literacy
- Education financing
- Access and expansion

## Installation

Clone the repository:

```bash
git clone https://github.com/RRMaximiliano/ed-policies.git
cd ed-policies
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

Generate static export:

```bash
npm run build
```

Output is generated in the `out/` directory.

## Tech stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 16 (static export) |
| Styling | Tailwind CSS 4 |
| UI primitives | Radix UI (shadcn/ui), cmdk |
| Type | Piazzolla, Archivo, IBM Plex Mono (next/font) |
| State | Zustand |
| Search | Fuse.js |
| Deployment | GitHub Pages |

## Data structure

Policy entries are stored in `src/data/policies.json`. Each entry includes:

```typescript
interface Policy {
  id: string;
  name: string;
  country: Country;
  yearStart: number;
  yearEnd?: number | null;
  isActive: boolean;
  implementationStatus: 'pilot' | 'regional' | 'national' | 'scaled-down' | 'ended';
  policyTypes: PolicyType[];
  affectedPopulations: AffectedPopulation[];
  summaryShort: string;
  summaryLong: string;
  objectives: string[];
  mechanisms: string;
  coverage?: string;
  evidenceQuality: 'high' | 'moderate' | 'emerging' | 'low' | 'none';
  impactSummary: string;
  keyOutcomes: Outcome[];
  evaluations?: EvaluationStudy[];   // optional: unevaluated policies are first-class
  keyReferences?: Reference[];       // optional
}
```

Policies without research are first-class entries. Set `evidenceQuality: "none"` and omit `evaluations` and `keyReferences`.

Validate the dataset any time with:

```bash
npm run validate   # schema check for src/data/policies.json
npm run verify     # validate + check-design + typecheck + lint (also runs in CI)
```

## Download and cite

`npm run build` writes three files to `out/data/` (generated by `scripts/export-data.mjs`, which also runs before `npm run dev`): `policies.json` (the full catalog), `policies.csv` (one row per policy) and `studies.csv` (one row per evaluation study). The About page links them: https://www.rrmaximiliano.com/ed-policies/about

`CITATION.cff` holds the citation, so GitHub's "Cite this repository" button exports it as APA or BibTeX. `.zenodo.json` holds the same metadata for Zenodo. The database is archived on Zenodo: cite the concept DOI [10.5281/zenodo.24763617](https://doi.org/10.5281/zenodo.24763617), which resolves to the newest version (December 2026 is [10.5281/zenodo.24763618](https://doi.org/10.5281/zenodo.24763618)). Publishing a GitHub release runs `.github/workflows/zenodo.yml`, which adds the release to the record as a new version (`scripts/zenodo-release.sh`, token in the `ZENODO_TOKEN` secret); bump the version in `CITATION.cff`, `.zenodo.json` and `src/lib/site.ts` before tagging. Keep the title, author and version in `CITATION.cff`, `.zenodo.json` and `src/lib/site.ts` in step (`npm test` checks).

## Source recheck

`npm run recheck` refetches every cited URL and writes `research/recheck/<date>.json`. The `Source recheck` workflow (`.github/workflows/recheck.yml`) runs it on the first of each month and opens or updates an issue titled `Source recheck <YYYY-MM>` with the counts, every dead or changed URL and the entries that cite it, and the watchlist items that are due (`research/recheck/watchlist.json`). It never commits; to keep a run's JSON, download it from the run's artifacts.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a policy or correct an entry.

## Data sources

For 19 Latin American countries, the starting list of national policies comes from
[SITEAL](https://siteal.iiep.unesco.org/), the education policy information system of
IIEP-UNESCO Buenos Aires; each entry drawn from it links to its SITEAL record and keeps
its record number in `provenance.siteal`. Summaries, years and status are our own,
written and checked against official sources. SITEAL's own texts are not redistributed
(`research/siteal/details/` and `research/siteal/raw/` stay local and are gitignored).
Caribbean entries come from official gazettes, ministries and project records.

Evaluation studies were found through:

- IADB Publications
- World Bank Documents
- J-PAL Evaluations
- ECLAC Social Protection Database
- NBER Working Papers
- VoxDev education research

## License

The data (`src/data/policies.json`, the downloads and `research/`) is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): reuse it for any purpose with credit (see `LICENSE-DATA` and `CITATION.cff`). The code is licensed under MIT (see `LICENSE`).

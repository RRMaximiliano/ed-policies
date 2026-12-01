# Latin America Education Policy Database

<!-- badges: start -->
[![Deploy to GitHub Pages](https://github.com/RRMaximiliano/ed-policies/actions/workflows/deploy.yml/badge.svg)](https://github.com/RRMaximiliano/ed-policies/actions/workflows/deploy.yml)
<!-- badges: end -->

A catalog of education policies implemented across Latin America and the Caribbean. The goal is to document every education policy that happened in the region, whether or not it has been evaluated, with evidence ratings and evaluation studies where research exists.

Live site: https://www.rrmaximiliano.com/ed-policies/

## Overview

The catalog holds 829 education policies (as of December 2026). 192 are documented entries with a full review and evidence rating. 637 are listed entries: the instrument, its year, one sentence on what it does, and sources, for national policies drawn from UNESCO IIEP's SITEAL database and a gap search in 18 countries (see `research/siteal/README.md`). 617 of the listed entries were searched for evaluation studies in December 2026 and no study estimating an effect was found; they show evidence "none" with a link to the search log (`research/evaluations/`). 8 more point to the documented entry that holds their evidence. Every entry shows the date it was last checked against its sources and links the check log (`research/documented/` and `research/siteal/summary-pass/`). A documented entry records:

- Policy mechanisms and objectives
- Implementation status (approved, pilot, regional, national, scaled-down, ended)
- Target populations and coverage
- Evidence quality ratings (high, moderate, emerging, low, not yet evaluated)
- Evaluation studies and key findings
- Key references

Every policy has its own citable page (`/policies/<id>`). Every country has a page (`/countries/<country>`), and so does every policy type (`/topics/<type>`).

### Coverage

| Category | Count |
|----------|-------|
| Policies | 829 (192 documented, 637 listed) |
| Countries | 21 |
| Policy types | 19 |
| With evaluation studies | 179 |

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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a policy or correct an entry.

## Data sources

- IADB Publications
- World Bank Documents
- J-PAL Evaluations
- ECLAC Social Protection Database
- NBER Working Papers
- VoxDev education research

## License

MIT

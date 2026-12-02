# Contributing to the Latin America Education Policy Database

Thank you for your interest in contributing! This database is a community resource, and we welcome contributions of new policies, corrections, and additional evaluation evidence.

## How to Contribute

### Via Pull Request (Recommended)

1. **Fork the repository** on GitHub
2. **Clone your fork** locally
3. **Edit `src/data/policies.json`** to add or update policy entries
4. **Run `npm run validate`** to check every entry against the schema (the same check runs in CI)
5. **Submit a Pull Request** with a clear description of changes

> **Policies without research are welcome.** A policy that was implemented but never
> evaluated belongs in this catalog. Add it as a listed entry (below). If you searched
> for evaluation studies and found none, set the listed entry's evidence to `"none"`
> and record the search (see `evidenceSearch` below).

### Via Issue

If you're not comfortable with Git, you can [open an issue](../../issues/new) with the policy information you'd like to add.

## Two kinds of entry

Every entry has `"entryType"` set to `"documented"` or `"listed"`.

- A **documented** entry has a full write-up and an evidence review: summary,
  objectives, mechanisms, evidence rating, outcomes and evaluation studies.
- A **listed** entry records that the policy exists. It has the instrument, the year,
  one sentence on what the policy does, and its sources. Its evidence is
  `"not-reviewed"`, which means nobody has searched for evaluation studies yet, or
  `"none"`, which means someone searched and found no evaluation.

The site shows both kinds in the same table with the same weight. A listed entry
becomes documented when someone writes the review.

## Adding a listed policy

```json
{
  "id": "mexico-ley-general-de-educacion-2019",
  "entryType": "listed",
  "name": "General Education Law",
  "nameLocal": "Ley General de Educación",
  "acronym": "LGE",
  "country": "mexico",
  "instrument": { "type": "law", "reference": "DOF 30/09/2019" },
  "yearStart": 2019,
  "yearEnd": null,
  "isActive": true,
  "implementationStatus": "national",
  "policyTypes": ["governance"],
  "affectedPopulations": ["all"],
  "summaryShort": "Governs the national education system from early childhood to higher education, and repeals the 1993 General Education Law.",
  "evidenceQuality": "not-reviewed",
  "sources": [
    {
      "url": "https://dof.gob.mx/nota_detalle.php?codigo=5573858&fecha=30/09/2019",
      "label": "Diario Oficial de la Federación",
      "accessed": "2026-11-30"
    }
  ],
  "lastChecked": { "date": "2026-12-01", "log": "research/siteal/summary-pass/mexico.json" }
}
```

Rules for a listed entry:

- `id` is `<country>-<slug of nameLocal or name>-<yearStart>`.
- `summaryShort` is one English sentence of at most 220 characters. Start it with a verb
  ("Creates", "Requires", "Funds") and say what the instrument does.
- `sources` has at least one entry. Each has an `http` or `https` URL that you opened,
  a label naming the publisher, and the date you opened it as `YYYY-MM-DD`. Prefer an
  official source such as a gazette, ministry or legislature.
- `instrument.type` is `law`, `decree`, `program` or `plan`. Laws include ministerial
  agreements; plans include national strategies. `instrument.reference` is optional,
  for example `"Ley 115 de 1994"` or `"DOF 30/09/2019"`.
- Set `jurisdiction` only for a state, province or city policy, for example
  `"Ceará"`. Leave it out for a national policy.
- `implementationStatus` is `national` while the policy runs and `ended` once it was
  repealed or closed. Use `pilot` or `regional` only when a source says so, and
  `approved` for a policy signed or enacted but not yet running (a loan not yet
  effective, a law not yet in force), with `isActive` false.
- `evidenceQuality` is `"not-reviewed"` until someone searches for evaluation studies.
  After a search that finds none, set it to `"none"` and add
  `"evidenceSearch": { "searchedAt": "YYYY-MM-DD", "searches": 12, "log": "research/evaluations/a.json" }`,
  where `log` is the file in this repository that lists every query. A search that finds
  studies turns the entry into a documented one.
- `relatedDocumented` is optional. Set it to the id of a documented entry when that
  entry holds the evaluation evidence for this policy, for example a law that governs a
  program the catalog documents. The evidence stays `"not-reviewed"`, and the record
  page links the documented entry. The validator checks that the id is a documented entry.
- `policyTypes` has one to three values.
- Leave out the documented fields (`summaryLong`, `objectives`, `mechanisms`,
  `impactSummary`, `keyOutcomes`, `evaluations`, `keyReferences`). The validator rejects
  them on a listed entry.
- `provenance.siteal` holds the SITEAL record number when the entry came from the
  SITEAL policy database. Two entries cannot share one.

## Adding a documented policy

Each documented entry must include the following fields. `jurisdiction`, `instrument`
and `sources` work the same way as on a listed entry and are optional here.

```json
{
  "id": "unique-policy-slug",
  "entryType": "documented",
  "name": "Full Policy Name in English",
  "nameLocal": "Name in Local Language (optional)",
  "acronym": "ACRONYM (optional)",

  "country": "country-code",
  "yearStart": 2020,
  "yearEnd": null,
  "isActive": true,
  "implementationStatus": "pilot|regional|national|scaled-down|ended",

  "policyTypes": ["cct", "school-feeding"],
  "affectedPopulations": ["primary", "low-income"],

  "summaryShort": "1-2 sentence description for cards",
  "summaryLong": "1-2 paragraph detailed description",
  "objectives": [
    "First objective",
    "Second objective"
  ],
  "mechanisms": "How the policy works in detail",
  "coverage": "Number of beneficiaries",

  "evidenceQuality": "high|moderate|emerging|low|none",
  "impactSummary": "Overview of evaluation findings",
  "keyOutcomes": [
    {
      "metric": "Outcome measure",
      "effect": "Effect size or description",
      "source": "Author Year"
    }
  ],
  "evaluations": [
    {
      "authors": "Author Names",
      "year": 2020,
      "title": "Study Title",
      "methodology": "rct",
      "journal": "Journal Name",
      "doi": "10.xxxx/xxxxx",
      "keyFinding": "Main finding from the study"
    }
  ],
  "keyReferences": [],
  "lastChecked": { "date": "2026-12-01", "log": "research/documented/fixes-1.json" }
}
```

## Last checked

Every entry, listed or documented, carries
`"lastChecked": { "date": "YYYY-MM-DD", "log": "research/..." }`: the date someone last
read the entry against its sources, and the file in this repository that records that
check. The record page shows it under the sources and links the log. The validator
requires the field, a real date, and a log path under `research/` that exists.

When you check an entry against its sources, commit the check log under `research/`
and update `lastChecked`. `node scripts/documented/apply-last-checked.mjs` sets it for
the whole catalog from the existing logs (`research/documented/fixes-*`, `upgrades-*`
and `check-*`, and `research/siteal/summary-pass/*`), taking the newest check for each
entry, and lists any entry no log covers. Never set a date without a log behind it.

## Valid Field Values

### Countries

```
argentina, bolivia, brazil, chile, colombia, costa-rica, cuba,
dominican-republic, ecuador, el-salvador, guatemala, haiti, honduras,
jamaica, mexico, nicaragua, panama, paraguay, peru, uruguay, venezuela
```

### Policy Types

```
cct, school-feeding, digital-inclusion, teacher-reform, vouchers,
higher-ed-access, early-childhood, extended-day, indigenous-ed,
tutoring, curriculum, infrastructure, governance, tvet,
inclusive-ed, assessment, adult-ed, financing
```

`tvet` is technical and vocational education. `inclusive-ed` covers disability, special
education and inclusion. `assessment` covers national tests, evaluation institutes and
quality agencies. `adult-ed` covers adult education and literacy. `financing` covers
funding formulas and transfers to schools or subnational governments. Framework
education laws use `governance` plus any type that fits.

### Affected Populations

```
early-childhood, primary, secondary, tertiary, indigenous,
rural, low-income, women-girls, teachers, all
```

### Implementation Status

How far the policy actually reached, independent of whether it was evaluated:

| Status | Definition |
|--------|------------|
| `approved` | Signed or enacted but not yet running (`isActive` false) |
| `pilot` | Small-scale trial or research experiment, never scaled |
| `regional` | Operating in a subset of states, provinces, or districts |
| `national` | Operating countrywide |
| `scaled-down` | Still running but reduced from its peak scope |
| `ended` | No longer operating |

### Evidence Quality

| Rating | Definition |
|--------|------------|
| `high` | Multiple RCTs or rigorous quasi-experimental studies with consistent findings |
| `moderate` | At least one well-designed RCT or multiple high-quality quasi-experimental studies |
| `emerging` | Promising evidence from quasi-experimental studies or early-stage RCTs |
| `low` | Limited evidence, primarily descriptive or correlational studies |
| `none` | No evaluation found. Someone searched and found no evaluation study that estimates an effect |
| `not-reviewed` | Listed entries only. Nobody has searched for evaluation studies yet |

A listed entry can be `none` (with `evidenceSearch`) or `not-reviewed`; a documented
entry carries one of the five ratings.

### Study Methodologies

```
rct, quasi-experimental, regression-discontinuity, difference-in-differences,
instrumental-variables, propensity-score, descriptive, qualitative,
systematic-review, meta-analysis
```

## Submission Checklist

Before submitting, please verify:

- [ ] `entryType` is set, and a listed entry has at least one source you opened
- [ ] All required fields are filled out
- [ ] Country code matches our standard list
- [ ] Policy types and populations use valid values
- [ ] Dates and numbers are accurate
- [ ] Summaries are clear, factual, and concise
- [ ] Evidence quality rating is justified by cited studies
- [ ] All evaluation studies have proper citations
- [ ] DOIs or URLs provided where available
- [ ] Key findings are supported by the cited sources
- [ ] `lastChecked` names the log of the check you ran, if you checked the entry
- [ ] `npm run validate` passes locally

## Code of Conduct

- Be respectful and constructive
- Provide accurate, well-sourced information
- Do not include promotional or biased content
- Acknowledge uncertainty when evidence is limited

## Questions?

Open an issue if you have questions about contributing.

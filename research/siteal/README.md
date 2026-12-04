# SITEAL seed data

This folder holds the data path that turns UNESCO IIEP's SITEAL policy database
into listed entries for `src/data/policies.json`. Mexico is the pilot. The rules for
what counts as a policy and what a listed entry looks like are in the catalog
expansion contract (operator decisions, inclusion rule, field rules).

## Files

| Path | What it is | Written by |
| --- | --- | --- |
| `raw/accion.json` | Full SITEAL API listing (`/api/v1/accion`), sorted by nid, with `fetchedAt` and a map from SITEAL country ids to repo country slugs. Local only (gitignored since December 2026, like `details/`): recreate it with `--snapshot` | `scripts/siteal/fetch.mjs --snapshot` |
| `details/<country>.json` | Parsed detail pages for the country's base_type 1, 2 and 27 records: title, description, subject tags, document type, issuing agency, year, last-modified year, end year, in-force flag, PDF and file links, and the date each record was fetched. Ignored by git | `scripts/siteal/fetch.mjs --country <slug>` |
| `triage/<country>.json` | One row per candidate nid: `keep`, `drop` (with `category` and `reason`) or `duplicate` (with `duplicateOf`) | authoring script |
| `entries/<country>.json` | One listed entry per kept nid, with `provenance.siteal: [nid]` | authoring script |
| `gaps/<country>.json` | National policies SITEAL lacks, as listed entries without `provenance.siteal` | authoring script |
| `held/<country>.json` | Kept rows that lack a year source or a status source: `{ nid (SITEAL rows only), id, name, missing, note }` | authoring script |
| `sources/<country>.json` | Every URL checked while enriching: HTTP status, `blocked: true` when a 200 page is a bot check, content type, date, and whether each expected string appeared in the page | `scripts/siteal/check-urls.mjs` |
| `authoring/<country>.mjs` | The hand-written table behind triage, entries, gaps and held. It passes its rows to `scripts/siteal/author.mjs` | hand-written |

Fields that start with `_` in entries and gaps are research notes. `merge.mjs`
strips them:

- `_yearUrl`: the source that shows `yearStart`. It is also in `sources`.
- `_statusUrl`: the source that shows `isActive` and `implementationStatus`. It is also
  in `sources`.
- `_note`: why a year, status or name was chosen when it is not obvious.

A row with a `nid` cites its SITEAL record page first. When SITEAL has removed
that page, the row sets `sitealUrl: null`: the page is no longer cited and the nid
stays in `provenance.siteal`.

## Method rules

`scripts/siteal/author.mjs` checks that every row has both sources and that both were
fetched. It cannot tell a creation instrument from an annual edition, so the author
makes that call and records it in `_note`.

- **Year comes from the creation instrument.** Every row carries `yearUrl`: the law,
  decree, agreement or first operating rules that created the policy, or an official
  history that states the year (a CONEVAL evaluation sheet, an audit by the federal
  auditor, a budget diagnostic). An annual operating-rules edition is never the year
  source, even when it has a history section. SITEAL's year is the year of the document
  it holds, often a late edition of the rules. First operating rules count only when
  they show they start the program, or an official source says so. For a program that
  starts with operating rules, `yearStart` is the first fiscal year they govern, even
  when they were published the December before.
- **Status needs a source.** Every row carries `statusUrl`. An ended entry needs a
  repeal, a replacement or a merger, or a fixed term stated in its own instrument that
  has passed (a 2014-2018 sector plan). An active entry needs a current law text,
  operating rules for 2025 or 2026, a current program page, or a mention in the
  ministry's latest annual report. SITEAL's `active` flag and "Vigente" field are
  hints only. Absence from a report does not prove that a program ended.
- **Use the ministry's latest annual report to settle status.** For Mexico these are
  the SEP Informes de Labores of August 2025 and August 2026. Search them for the
  program's name before looking anywhere else.
- **Program name and decree name.** When a decree creates a program with its own name,
  `nameLocal` is the program name and `instrument.reference` names the decree. When the
  instrument does not use the program name, the entry takes the instrument's title.
- **Citation form for long titles.** Many laws carry a number and then a long epigraph
  ("Ley 715 de 2001 por la cual se dictan normas orgánicas..."). For those, `nameLocal`
  is the citation form, "Ley 715 de 2001", and the summary says what the law does. The
  validator rejects a listed `nameLocal` longer than 150 characters.
- **Every URL is checked, and each row names its own proof.** Both URLs must be in
  `sources/<country>.json` with status 200 and without `blocked`. A row with `yearUrl`
  also has `yearExpect`, and a row with `statusUrl` also has `statusExpect`: the strings
  on that page that prove this row, written exactly as they were sent to
  `check-urls.mjs`. Every one of them must have passed on that URL. A string another
  row checked on the same page does not count, which matters for shared pages such as
  an annual report or a constitution. One `yearExpect` string must contain
  `yearStart`, and one must name the document: a name, an acronym or an instrument
  number. A year, a year range or a date alone does not name it, because another
  document from the same period has the same year. The authoring script collects
  every failure, names each row, and stops.

A row without `yearUrl` or `statusUrl` is held. It is not written to entries or gaps,
and `held/<country>.json` records which source is missing and what was found. A held
row waits for a source. When someone finds the missing source, they
add it to the row and rerun the authoring script, and the row is published. `merge.mjs
--refresh` removes held rows from `src/data/policies.json`.

## Rerun for another country

1. `node scripts/siteal/fetch.mjs --snapshot` (once; about 25 seconds, 20 requests).
2. `node scripts/siteal/fetch.mjs --country <slug>` (about one request per second;
   Mexico's 90 records took 95 to 103 seconds). The slug is the repo `Country` value,
   for example `dominican-republic`. A rerun merges into the existing file: a request
   that fails keeps the record an earlier run wrote and is listed in `failures` with
   `keptEarlier: true`. `--retry-failures` fetches only the nids that have no record or
   are listed in `failures`.
3. Check every URL you will cite: write a JSON file that maps each URL to the strings
   you expect on the page (the year, the program name, the repeal clause), then run
   `node scripts/siteal/check-urls.mjs --country <slug> <file>`. It records the result
   in `sources/<slug>.json`. Run it in the foreground: a large PDF can take minutes.
   Rechecking a URL replaces its entry, so send every string any row needs on that URL.
   Matching ignores case, accents and whitespace, reads º and ° as "o", reads curly
   quotes as straight ones and reads Unicode dashes as hyphens. A page with no
   declared charset is read as UTF-8, or as windows-1252 when UTF-8 gives replacement
   characters. A 200 page that is a bot check (a "Just a moment" or "Access denied"
   page, a captcha, a tiny page with a challenge script) is logged with
   `blocked: true`, and the authoring script refuses it. Find another copy of that
   document.
4. Triage and enrich: copy `authoring/mexico.mjs` to `authoring/<slug>.mjs`, replace
   the `label` function and the `DUP`, `DROP`, `K` (kept records) and `G` (gaps)
   tables, and run `node research/siteal/authoring/<slug>.mjs`. It writes `triage`,
   `entries`, `gaps` and `held`. A row with a URL carries its expected strings next
   to it:

   ```js
   { nid: 4249, name: 'General Law on Higher Education', yearStart: 2021,
     yearUrl: 'https://www.diputados.gob.mx/LeyesBiblio/ref/lges.htm',
     yearExpect: ['Ley General de Educación Superior', '20-04-2021'],
     statusUrl: 'https://www.diputados.gob.mx/LeyesBiblio/ref/lges.htm',
     statusExpect: ['20-04-2021'], ... }
   ```
5. Merge into a scratch copy and validate it with the schema branch's validator:

   ```sh
   cp src/data/policies.json /tmp/p.json
   node scripts/siteal/merge.mjs --country <slug> --target /tmp/p.json
   node scripts/validate-policies.mjs /tmp/p.json
   ```

6. When the schema with `entryType` is on the base branch, run the merge without
   `--target`. It is idempotent: a second run changes nothing.

The tests for these scripts run with `node --test scripts/siteal/test/`.

### How the merge behaves

- `provenance.siteal` is a sorted array of unique nids, because one policy can have
  more than one SITEAL record (a law and its program record). The validator rejects a
  nid that two entries share. `scripts/siteal/migrate-provenance.mjs [files]` turns the
  old single number into an array. It ran on `src/data/policies.json`. Run it on
  entries or gaps files written before the change, or rerun the authoring script.
- Incoming entries match existing ones on any shared nid, then by `id`.
- A triage `duplicate` row appends its nid to the entry it names, whether that entry
  is existing or incoming, documented or listed. Mexico's nid 2893 joins ENAPI (2578)
  this way. When the entry it names is held, the summary line counts it instead of
  printing a warning.
- An existing documented entry is never changed otherwise.
- An existing listed entry is kept as is. `--refresh` replaces it with the incoming
  version (its `id` can change if the start year changed).
- With `--refresh`, the country's pipeline owns its listed entries: a listed entry of
  that country with a SITEAL provenance or an id that starts with `<country>-` is
  removed when it is no longer in entries or gaps. Add hand-found national policies
  through `gaps/<country>.json`, or the next refresh removes them.
- New entries go after the existing ones, sorted by `id`. Existing order is kept.
- Output is 2-space JSON with a trailing newline, which today's file already uses.

## Mexico pilot

- 90 candidates (base_type 1, 2 and 27): 50 kept, 6 duplicates, 34 dropped.
- Drops: 23 where education is incidental, 8 that are not policy instruments
  (reports, curriculum documents, an enrollment procedure, a conceptual document),
  3 budget or fiscal laws. Two of the curriculum drops came from the independent
  check: Las 7 Estrategias Nacionales (a part of the 2022 basic education Plan de
  Estudio) and the Programa Aula, Escuela y Comunidad (a part of the upper secondary
  common curriculum framework).
- Duplicates: 5 of the existing documented entries (2013 reform via the Professional
  Teaching Service law, Full-Time Schools, La Escuela es Nuestra, Prospera, Becas
  Benito Juárez) and 1 SITEAL record that duplicates another (Acuerdo 04/2019 and
  ENAPI).
- Of the 50 kept records, 33 are published and 17 are held. Of the 19 gaps, 14 are
  published and 5 are held. 47 listed Mexico entries are in the catalog.
- The 22 held rows: 9 lack a status source, 5 lack a year source and 8 lack both.
- An independent check of the first 71 entries found 43 verified, 13 not verified and
  15 inconclusive. The errors were start years taken from an annual rules edition and
  statuses asserted without a source. The method rules above come from that check.
- Gap check: of 30 well-known national policies checked, SITEAL had 7. Of the 23 it
  lacks, 3 are already documented entries (2013 reform, Telesecundaria, Carrera
  Magisterial), 19 are in `gaps/mexico.json` (14 published, 5 held), and 1 (ENLACE)
  had no official page that loaded.

The 30 checked, chosen from the brief's examples, federal education history and
programs common in the evaluation literature (a convenience sample, so the recall
figure is indicative, not an estimate):

- In SITEAL (7): CONAFE community education (nids 4596, 4253), Programa Nacional de
  Inglés, Telebachillerato Comunitario, Prospera, Becas Benito Juárez, Escuelas de
  Tiempo Completo, La Escuela es Nuestra.
- Missing, already documented in the catalog (3): 2013 constitutional reform,
  Telesecundaria, Carrera Magisterial.
- Missing, added to `gaps/mexico.json` (19): ANMEB (1992), Programa Escuelas de
  Calidad, Enciclomedia, Article 3 reforms of 1934, 1980, 1993, 2002, 2012 and 2019,
  CONALITEG decree (1959), INEA decree (1981), INEE decree (2002), Ley Federal de
  Educación (1973), PRONABES, Habilidades Digitales para Todos, Escuelas al CIEN,
  Universidades para el Bienestar Benito Juárez García, Escuelas de Excelencia para
  Abatir el Rezago Educativo, Programa Nacional de Becas (2014).
- Missing, no official source confirmed (1): ENLACE national test.
- Out of scope: Prepa Sí (Mexico City, subnational).

## Checks behind the published entries

Every country went through the same four checks before its entries were merged:

1. A Claude agent checked a seeded sample of 15 entries against their sources
   (`checks/<country>.json`). A country with 4 or more wrong entries got a full check
   and fix of every entry (`checks/<country>-full.json`): Chile, Bolivia and Ecuador.
2. A GPT agent checked every entry for whether the policy is real and its sources load
   and are about it (`realness/<country>.json`). All 748 checked entries were real.
3. A port step moved each country onto the hardened scripts and applied every finding,
   one row per finding (`checks/<country>-port.json`).
4. A GPT summary pass read each one-sentence summary against the source's operative
   text (`summary-pass/<country>.json`); `scripts/siteal/apply-summaries.mjs` applied
   the corrections.

`decision-log.tsv` records each decision, its reason and its evidence, in order.

## Terms of use

I could not find terms of use or a license for SITEAL's data. The site's footer has a
"Términos de uso" heading, but its links go to UNESCO's privacy notice, FAQ, a
wrongdoing report form and a fraud alert. No page states a license for the database
or the API. IIEP publications in the UNESCO repository are released under CC BY-SA
3.0 IGO, but nothing says that covers SITEAL's database.

What this repo takes from SITEAL: record ids, titles, years, flags and links, plus
the description text in `details/*.json`. Listed entries use our own English
summaries and link back to each SITEAL record. Before publishing the descriptions
or the raw snapshot beyond this repository, ask IIEP (siteal@iiep.unesco.org) about
reuse terms.

## Known limits

- SITEAL's year is the document's publication year, which for programs is often a
  late set of operating rules. Official sources can disagree on a start year too: for
  budget program U031, the federal auditor says 2017 and CONEVAL says 2007. Such rows
  stay held until one source settles the year.
- The status rule accepts a fixed term stated in a plan's own instrument as proof that
  the plan ended. It does not accept SITEAL's end year or absence from a report.
- Listed-entry ids follow `<country>-<slug(nameLocal)>-<yearStart>` and can run past
  100 characters for long Spanish names.
- The SITEAL country map in `raw/accion.json` has 19 countries. Haiti and Jamaica are
  not in SITEAL.

## Round 2 (December 2026): held rows, the Caribbean, second reads

- **Held rows.** A second search for the missing year or status source recovered 148
  of the 413 held rows (Wayback captures count as sources when they hold the page).
  The other 265 stay in `held/<country>.json` with notes on what was searched.
- **Countries SITEAL does not cover.** Jamaica, Haiti, Barbados, The Bahamas,
  Suriname, Trinidad and Tobago, Guyana and Belize have authoring tables with gap rows
  only. author.mjs reads `details/<country>.json`; for these countries that file is a
  local stub, `{ "fetchedAt": "<date>", "records": [] }` (gitignored like the rest).
- **Row status.** A row may set `status` when a source says so: `pilot`, `regional`
  or `scaled-down` for an active row, `approved` (signed or enacted, not yet running)
  for an inactive one. Without it, active rows are `national` and inactive ones `ended`.
- **Second reads.** Every new entry was read against its sources by a second model;
  results are in `summary-pass/<country>-round2.json`, which also give each entry its
  `lastChecked`. Summary corrections went through apply-summaries.mjs; record fixes
  through the authoring tables.
- **Refresh keeps review fields.** `merge.mjs --refresh` carries over evidenceQuality,
  evidenceSearch, relatedDocumented and (when the content is unchanged) lastChecked.

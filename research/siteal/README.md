# SITEAL seed data

This folder holds the data path that turns UNESCO IIEP's SITEAL policy database
into listed entries for `src/data/policies.json`. Mexico is the pilot. The rules for
what counts as a policy and what a listed entry looks like are in the catalog
expansion contract (operator decisions, inclusion rule, field rules).

## Files

| Path | What it is | Written by |
| --- | --- | --- |
| `raw/accion.json` | Full SITEAL API listing (`/api/v1/accion`), sorted by nid, with `fetchedAt` and a map from SITEAL country ids to repo country slugs | `scripts/siteal/fetch.mjs --snapshot` |
| `details/<country>.json` | Parsed detail pages for the country's base_type 1, 2 and 27 records: title, description, subject tags, document type, issuing agency, year, last-modified year, end year, in-force flag, PDF and file links | `scripts/siteal/fetch.mjs --country <slug>` |
| `triage/<country>.json` | One row per candidate nid: `keep`, `drop` (with `category` and `reason`) or `duplicate` (with `duplicateOf`) | authoring script |
| `entries/<country>.json` | One listed entry per kept nid, with `provenance.siteal` | authoring script |
| `gaps/<country>.json` | National policies SITEAL lacks, as listed entries without `provenance.siteal` | authoring script |
| `sources/<country>.json` | Every URL checked while enriching: HTTP status, content type, date, and whether expected strings appeared in the page | URL check log |
| `authoring/<country>.mjs` | The hand-written table behind triage, entries and gaps. It computes ids, attaches access dates and refuses to cite a URL that did not return 200 | hand-written |

Fields that start with `_` in entries and gaps are research notes. `merge.mjs`
strips them:

- `_statusBasis`: where `isActive` and `implementationStatus` come from. `official`
  means a cited official source states it (law listed as in force or abrogated, plan
  period in its title, successor program). `siteal` means SITEAL's `active` flag and
  "Vigente: No" field. `inferred` means my reasoning, written in `_note`.
- `_note`: why a year or status was chosen when it is not obvious.
- `_officialSourceMissing: true`: no official source could be fetched, so SITEAL is
  the only source.

## Rerun for another country

1. `node scripts/siteal/fetch.mjs --snapshot` (once; about 25 seconds, 20 requests).
2. `node scripts/siteal/fetch.mjs --country <slug>` (about one request per second;
   Mexico's 90 records took 95 to 103 seconds). The slug is the repo `Country` value,
   for example `dominican-republic`.
3. Triage and enrich: copy `authoring/mexico.mjs` to `authoring/<slug>.mjs`, replace
   the `DUP`, `DROP`, `K` (kept records) and `G` (gaps) tables, and run it with the
   repo root and the URL check log. It writes `triage`, `entries` and `gaps`.
   Every official URL must first pass the URL check (status 200).
4. Merge into a scratch copy and validate it with the schema branch's validator:

   ```sh
   cp src/data/policies.json /tmp/p.json
   node scripts/siteal/merge.mjs --country <slug> --target /tmp/p.json
   node scripts/validate-policies.mjs /tmp/p.json
   ```

5. When the schema with `entryType` is on the base branch, run the merge without
   `--target`. It is idempotent: a second run changes nothing.

### How the merge behaves

- Incoming entries match existing ones by `provenance.siteal`, then by `id`.
- An existing documented entry is never changed, except that a triage `duplicate`
  row adds its nid as `provenance.siteal`.
- An existing listed entry is kept as is. `--refresh` replaces it with the incoming
  version (its `id` can change if the start year changed).
- New entries go after the existing ones, sorted by `id`. Existing order is kept.
- Output is 2-space JSON with a trailing newline, which today's file already uses.

## Mexico pilot

- 90 candidates (base_type 1, 2 and 27): 52 kept, 6 duplicates, 32 dropped.
- Drops: 23 where education is incidental, 6 that are not policy instruments
  (reports, a curriculum document, an enrollment procedure, a conceptual document),
  3 budget or fiscal laws.
- Duplicates: 5 of the existing documented entries (2013 reform via the Professional
  Teaching Service law, Full-Time Schools, La Escuela es Nuestra, Prospera, Becas
  Benito Juárez) and 1 SITEAL record that duplicates another (Acuerdo 04/2019 and
  ENAPI).
- 50 of 52 kept entries cite an official source; 2 cite SITEAL only (Agenda Digital
  Educativa, Proyecto Estratégico de la SEP).
- Gap check: of 30 well-known national policies checked, SITEAL had 7. Of the 23 it
  lacks, 3 are already documented entries (2013 reform, Telesecundaria, Carrera
  Magisterial), 19 are in `gaps/mexico.json` with official sources, and 1 (ENLACE)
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
  late set of operating rules. Start years were moved earlier only when a fetched
  official source gave the launch year (see `_note`).
- SITEAL's `active` flag disagrees with official sources for some programs. Where
  neither source states the status, `_statusBasis` is `inferred`.
- Listed-entry ids follow `<country>-<slug(nameLocal)>-<yearStart>` and can run past
  100 characters for long Spanish names.
- The SITEAL country map in `raw/accion.json` has 19 countries. Haiti and Jamaica are
  not in SITEAL.

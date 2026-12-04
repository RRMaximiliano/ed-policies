# CLAUDE.md

Latin America Education Policy Database: a static catalog of education policies across
Latin America and the Caribbean. Product goal: document **every** policy that happened
in the region, evaluated or not. Evidence ratings exist where research exists; a policy
with no research is a first-class entry, never second-class.

## Commands

- `npm run dev` - dev server (no basePath locally; prod serves under `/ed-policies`)
- `npm run verify` - validate data + check-translations + check-design + typecheck + lint
  (run before any commit; CI runs it)
- `npm run validate` - schema-check `src/data/policies.json` only (takes an optional path)
- `npm run build` - static export to `out/` (one page per policy, country and topic)
- `npm run data` - rebuild the generated data (`src/data/generated/`, gitignored): the
  home page indexes and the Spanish catalog. `predev`, `prebuild` and `pretypecheck` run
  it; after editing `policies.json` or a translation with the dev server running, run it
  again to refresh the pages.
- `npm run check-translations` - check `src/data/translations/es/` against the catalog
  (`--allow-missing`: stale or malformed translations fail, untranslated entries do not)

## Architecture

- **Data**: `src/data/policies.json` (one array) typed by `src/types/policy.ts`
  as `PolicyData`, a union on `entryType`: `DocumentedPolicy | ListedPolicy`.
  `Policy` is `PolicyData` plus `layer` from `src/data/layers.json` (see Layers); every
  page and generated file reads entries with their layer. The English
  label maps (`COUNTRY_LABELS`, `POLICY_TYPE_LABELS`, ...) live in the types file, but
  components read labels from the dictionary (`t.labels.*`, see Languages). Read the
  JSON through `src/data/catalog.ts` (`allPolicies`, or `catalogFor(lang)` and
  `policyFor(lang, id)` for a page in a language), never by importing `policies.json`
  directly.
- **Home page data**: the home page never imports the catalog. It reads a light index
  of `PolicyIndexEntry` rows (table, cards, timeline, filters, counts, compare tray,
  Cmd+K, precomputed `studyCount`): `src/data/policyIndex.ts` in English,
  `policyIndexEs.ts` in Spanish, each imported only by its home page
  (`components/home/HomeEn.tsx`, `HomeEs.tsx`). `scripts/build-policy-index.mjs` builds
  them; its `INDEX_FIELDS` must match `PolicyIndexEntry`. The same script writes
  `generated/catalog-meta.json`, read through `src/data/catalogMeta.ts` as
  `CATALOG_UPDATED` (the latest check or evaluation search on any entry, for the hero's
  "Updated" line) and the year filter's bounds, `EARLIEST_POLICY_YEAR` (the oldest start
  year) and `LATEST_POLICY_YEAR` (the latest start year, or the year of `CATALOG_UPDATED`
  if later). The bounds never come from the clock, so the prerendered page hydrates in any
  year and a saved `?yearStart=` link keeps its meaning. Static route handlers under
  `src/app/data/` emit the rest, per language (English under `/data/`, Spanish under
  `/data/es/`): `policies/<id>.json` (one full record, fetched when the dialog opens
  and by `/compare`) and `search-text.json` (summaryLong, objectives and
  impactSummary, fetched on the first search query so Fuse matches the long text).
  Fetch them through `src/lib/data.ts`, which takes the language and adds the basePath
  from `NEXT_PUBLIC_BASE_PATH` (set in `next.config.ts`). Only a client component on the
  home page or `/compare` must avoid `catalog.ts`; prerendered pages read it freely.
- **Languages**: English at the root, Spanish mirrored under `/es` with the same ids and
  slugs. `app/(en)` and `app/(es)/es` are two root layouts (`<html lang>` per language),
  both rendering `components/layout/RootShell.tsx`; `app/global-not-found.tsx` is the
  bilingual 404. Route files are thin: each page lives in `src/components/pages/` and
  takes `lang`. Every reader-facing string comes from `src/i18n/`: `en.ts` (interface
  text and label maps, read by client components with `useT()` from the provider each
  root layout mounts) and `en-pages.ts` (prose only server pages read: About,
  Contribute, topic descriptions, policy and country pages); `es.ts` and `es-pages.ts`
  are typed against them, so a missing key fails typecheck. Server components call
  `getDictionary(lang)`; components rendered on both sides (`PolicyRecord`,
  `EvidenceMeter`, `PolicyIndexList`) take the dictionary as a prop `t`. Build links
  with `localizeHref(t.lang, '/path')` from `src/i18n/paths.ts`, and metadata
  alternates with `alternates(lang, path)` from `src/i18n/metadata.ts`. Policy text in
  Spanish comes from `src/data/translations/es/<country>.json` (format in
  `scripts/check-translations.mjs`); `scripts/lib/localize.mjs` uses a translation only
  when it passes that check (current `source` hash, every field), else the entry keeps
  its English text with `untranslated: true` (`PolicyView`), which the page marks
  `lang="en"` with a note. Names: the translation's name in Spanish-speaking countries
  (the English name while untranslated); elsewhere `nameLocal`, else `name`. Study
  titles, sources, coverage and authors stay as written.
- **Listed vs documented**: a documented entry has the full review (summaryLong,
  objectives, mechanisms, evidence rating, outcomes, studies). A listed entry has the
  instrument, year, one sentence, and sources, and its evidence is `not-reviewed`
  (nobody has looked), which differs from `none` (looked, found nothing). A listed
  entry whose search found nothing is `none` and carries `evidenceSearch` (date, count,
  repository path of the query log); the record page links the log. A listed entry
  whose evaluation evidence sits on a documented entry (a law governing a documented
  program) stays `not-reviewed` and names it in `relatedDocumented`. Every entry
  carries `lastChecked` (date and repository path of the log of the last check
  against its sources), set by `scripts/documented/apply-last-checked.mjs` and shown
  under the sources on the record page. Narrow on
  `entryType` before reading review fields; `studyCount()` in `src/lib/format.ts`
  returns null for listed entries (the index carries the same value as `studyCount`),
  and the table shows "-". `provenance.siteal` keys
  entries merged from the SITEAL policy database.
- **Layers**: every entry has exactly one layer, by its instrument's main act:
  `institution` (creates, refounds, merges or reorganizes a public body, or is the
  organic law of one), `framework` (general rules for the system or a whole level),
  `plan` (a plan, strategy or agenda) or `program` (delivers services, goods, money,
  training or testing). They live in `src/data/layers.json` (`{ "<id>": "<layer>" }`,
  sorted by id), not in `policies.json`, so the research scripts that rewrite entries
  never drop them; a new entry needs a line there or `npm run validate` and
  `npm run data` fail. `src/data/catalog.ts` attaches them for English pages,
  `scripts/lib/layers.mjs` for the generated catalogs, the index and the downloads
  (a `layer` column and field). `scripts/layers/provisional.mjs` wrote a provisional
  file from the instrument type and name; never rerun it over a reviewed one.
- **Evidence display rule** (`evidenceDisplay()` in `src/lib/evidence.ts`): the data
  keeps `none`, but an institution, framework law or plan whose evidence is `none`
  shows the display state `not-target`, "Not an impact-evaluation target" ("No es
  objeto de evaluación de impacto"): founding a body or setting rules is not what an
  impact evaluation estimates. Ratings show in every layer; `not-reviewed` and every
  program keep their labels. Components take the display state (`EvidenceDisplay`),
  never `evidenceQuality` directly: the meter, labels, the home evidence filter and
  its counts (`?evidence=not-target`), and the evidence sort (ratings, then `none`,
  `not-target`, `not-reviewed`).
- **Colonial page**: `/colonial` lists `src/data/colonial.json` (education instruments
  made under colonial rule before 1800, typed by `src/types/colonial.ts`) and the catalog
  entries that started before their country's year in `src/data/colonial-independence.json`.
  Read both through `src/data/colonial.ts`. They never feed the home page, its counts,
  filters, search or downloads. `scripts/validate-colonial.mjs` (in `npm run verify`)
  duplicates the enums. Spanish text is in `translations/es/colonial.json` and
  `colonial-independence.json` (same source hash rule; `--stamp --country colonial`).
- **Validation**: `scripts/validate-policies.mjs` duplicates the enum lists on purpose
  (runs without TS) and checks `layers.json` (beside the policies file) against the
  catalog. **Any schema change in `src/types/policy.ts` must update this
  script in the same commit.**
- **Routes**: `/` (client-side browser: filters + table + dialog), `/policies/[id]`
  (static page per policy via `generateStaticParams`), `/countries/[country]`,
  `/topics/[type]`, `/compare?policies=a,b` (client-side, fetches records), `/about`,
  `/contribute`, each again under `/es`; `sitemap.ts` (both languages, with
  alternates), and the static JSON under `/data/`.
- **State**: `src/store/filterStore.ts` (Zustand, not persisted) +
  `src/hooks/useUrlSync.ts` (filters <-> URL params, e.g. `?countries=peru`,
  `?layers=institution`).
- **Search**: `src/hooks/useSearch.ts` (Fuse.js); command palette is Cmd/Ctrl+K.
- **Paging**: the home table and cards views mount 100 rows and show a "Show 100 more"
  control. The limit resets when the filtered list changes.
- **Shared UI**: `src/components/policy/PolicyRecord.tsx` renders a full policy record
  (used by both the dialog and the static page). `PolicyIndexList.tsx` renders catalog
  rows on static pages (country, topic, related policies). `layout/ReadingSection.tsx`
  is the heading-left, text-right section for About and Contribute. Evidence meter
  styling (`EVIDENCE_METER`) and `evidencePhrase` live only in `src/lib/evidence.ts`,
  drawn by `components/policy/EvidenceMeter.tsx`; `formatYears`, `formatCount`,
  `formatDate`, `formatPlace` and `studyCount` live in `src/lib/format.ts` (the
  language-dependent ones take the dictionary).

## Hard conventions

- Page width is defined ONLY by the two shells in `globals.css`: `shell-wide`
  (1280px; working surfaces + header/footer/tray) and `shell-article` (896px;
  reading surfaces). Both center and carry the horizontal padding. Never hand-roll
  `container`/`max-w-*` page wrappers. Measure caps (`max-w-prose`, `max-w-[65ch]`)
  live on text elements, not on shells.
- Static export (`output: 'export'`, basePath `/ed-policies` in prod). Use Next
  `<Link>` with relative hrefs; never hand-prefix the basePath. Absolute URLs for
  metadata/JSON-LD come from `SITE_URL` in `src/lib/site.ts`.
- Design system ("the index", an archive catalog, not a dashboard):
  - Color: paper `#fafafa`, ink `#18181b`, muted `#52525b`, one cobalt accent
    `#1e43c8`, one hairline color (`--border`, `#d4d4d8`). Use token utilities only
    (`bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`,
    `text-accent`, `text-evidence-*`), never `[#hex]` classes. Cobalt is a fill on the
    compare tray and on the data marks of two charts, the country map (its five cobalt
    shades, `--map-1` to `--map-5`) and the home page's year chart (the part of each bar
    with evaluation studies), and nowhere else. Elsewhere it marks links on hover, the
    active view or sort, selected rows, and focus rings.
  - Type: Piazzolla (`font-display`, weight 400-500, never bold) for headings and
    policy names; Archivo for text and UI; IBM Plex Mono through the `meta` utility
    for facts (country, years, status, counts, column headers, filter labels), never
    for sentences. All three load with `next/font` in `components/layout/RootShell.tsx`.
  - Shape: content sits on the paper. Hairline rules separate rows and sections; no
    boxed regions, no cards in cards, no shadows except dialog, sheet, popover and
    the compare tray. Square corners. An evidence level is a four-segment meter
    (low, emerging, moderate, high) filled up to the level in its color, next to
    the label in sentence case Archivo; `none` is four empty outlines,
    `not-target` one hairline across the meter and `not-reviewed` four baseline
    ticks (`src/lib/evidence.ts`). Never chips. No eyebrow labels, stat tiles, decorative
    icons on bullets, or side-bar callouts.
  - Copy: sentence case, plain verbs, "and" instead of "&" in prose, no em or en
    dashes (use hyphens or periods). "Policy" and "evaluation study" are the names.
    Spanish follows the same rules in neutral Latin American Spanish ("y", never
    "&"): "política" and "estudio de evaluación"; evidence levels Alta, Moderada,
    Emergente, Baja, "No se encontró evaluación", "No es objeto de evaluación de
    impacto" and "Sin revisar"; layers Institución, Ley marco, Plan o estrategia and
    Programa. New copy goes in
    both dictionaries, never inline in a component.
  - `scripts/check-design.mjs` (part of `npm run verify`) fails on `[#` color classes
    under `src/`, on em or en dashes in `.ts`/`.tsx` files, on "&" in the
    dictionaries, and on English connectives left in the Spanish ones.
- Default sort is year desc (recency), NOT evidence: do not reintroduce
  evidence-first defaults; they bury unevaluated policies.

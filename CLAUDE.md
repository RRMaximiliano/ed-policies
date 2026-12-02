# CLAUDE.md

Latin America Education Policy Database: a static catalog of education policies across
Latin America and the Caribbean. Product goal: document **every** policy that happened
in the region, evaluated or not. Evidence ratings exist where research exists; a policy
with no research is a first-class entry, never second-class.

## Commands

- `npm run dev` - dev server (no basePath locally; prod serves under `/ed-policies`)
- `npm run verify` - validate data + check-design + typecheck + lint (run before any commit; CI runs it)
- `npm run validate` - schema-check `src/data/policies.json` only (takes an optional path)
- `npm run build` - static export to `out/` (one page per policy, country and topic)
- `npm run data` - rebuild the home page index (`src/data/generated/policy-index.json`,
  gitignored). `predev`, `prebuild` and `pretypecheck` run it; after editing
  `policies.json` with the dev server running, run it again to refresh the home page.

## Architecture

- **Data**: `src/data/policies.json` (one array) typed by `src/types/policy.ts`.
  `Policy` is a union on `entryType`: `DocumentedPolicy | ListedPolicy`. All label maps
  (`COUNTRY_LABELS`, `POLICY_TYPE_LABELS`, `INSTRUMENT_TYPE_LABELS`, ...) live in the
  types file. Read the JSON through `src/data/catalog.ts` (`allPolicies`), never by
  importing `policies.json` directly.
- **Home page data**: the home page never imports the catalog. It reads
  `src/data/policyIndex.ts` (`policyIndex`, `EARLIEST_POLICY_YEAR`), a light index of
  `PolicyIndexEntry` rows (table, cards, timeline, filters, counts, compare tray, Cmd+K,
  precomputed `studyCount`) built by `scripts/build-policy-index.mjs`; its
  `INDEX_FIELDS` must match `PolicyIndexEntry`. The same script writes
  `generated/catalog-meta.json`, read as `CATALOG_UPDATED` (the latest check or
  evaluation search on any entry) for the hero's "Updated" line. Two static route handlers under
  `src/app/data/` emit the rest: `/data/policies/<id>.json` (one full record, fetched
  when the dialog opens and by `/compare`) and `/data/search-text.json` (summaryLong,
  objectives and impactSummary, fetched on the first search query so Fuse matches the
  long text). Fetch them through `src/lib/data.ts`, which adds the basePath from
  `NEXT_PUBLIC_BASE_PATH` (set in `next.config.ts`). Only a client component on the home
  page or `/compare` must avoid `catalog.ts`; prerendered pages read it freely.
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
- **Validation**: `scripts/validate-policies.mjs` duplicates the enum lists on purpose
  (runs without TS). **Any schema change in `src/types/policy.ts` must update this
  script in the same commit.**
- **Routes**: `/` (client-side browser: filters + table + dialog), `/policies/[id]`
  (static page per policy via `generateStaticParams`), `/countries/[country]`,
  `/compare?policies=a,b` (client-side, fetches records), `/about`, `/contribute`,
  `sitemap.ts`, and the static JSON under `/data/`.
- **State**: `src/store/filterStore.ts` (Zustand, sessionStorage persist) +
  `src/hooks/useUrlSync.ts` (filters <-> URL params, e.g. `?countries=peru`).
- **Search**: `src/hooks/useSearch.ts` (Fuse.js); command palette is Cmd/Ctrl+K.
- **Paging**: the home table and cards views mount 100 rows and show a "Show 100 more"
  control. The limit resets when the filtered list changes.
- **Shared UI**: `src/components/policy/PolicyRecord.tsx` renders a full policy record
  (used by both the dialog and the static page). `PolicyIndexList.tsx` renders catalog
  rows on static pages (country, topic, related policies). `layout/ReadingSection.tsx`
  is the heading-left, text-right section for About and Contribute. Evidence meter
  styling (`EVIDENCE_METER`) and `evidencePhrase` live only in `src/lib/evidence.ts`,
  drawn by `components/policy/EvidenceMeter.tsx`; `formatYears`,
  `formatPlace` and `studyCount` live in `src/lib/format.ts`.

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
    `text-accent`, `text-evidence-*`), never `[#hex]` classes. Cobalt is a fill only
    on the compare tray; elsewhere it marks links on hover, the active view or sort,
    selected rows, and focus rings.
  - Type: Piazzolla (`font-display`, weight 400-500, never bold) for headings and
    policy names; Archivo for text and UI; IBM Plex Mono through the `meta` utility
    for facts (country, years, status, counts, column headers, filter labels), never
    for sentences. All three load with `next/font` in `layout.tsx`.
  - Shape: content sits on the paper. Hairline rules separate rows and sections; no
    boxed regions, no cards in cards, no shadows except dialog, sheet, popover and
    the compare tray. Square corners. An evidence level is a four-segment meter
    (low, emerging, moderate, high) filled up to the level in its color, next to
    the label in sentence case Archivo; `none` is four empty outlines and
    `not-reviewed` four baseline ticks (`src/lib/evidence.ts`). Never chips. No eyebrow labels, stat tiles, decorative
    icons on bullets, or side-bar callouts.
  - Copy: sentence case, plain verbs, "and" instead of "&" in prose, no em or en
    dashes (use hyphens or periods). "Policy" and "evaluation study" are the names.
  - `scripts/check-design.mjs` (part of `npm run verify`) fails on `[#` color classes
    under `src/` and on em or en dashes in `.ts`/`.tsx` files.
- Default sort is year desc (recency), NOT evidence: do not reintroduce
  evidence-first defaults; they bury unevaluated policies.

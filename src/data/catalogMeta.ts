import catalogMeta from './generated/catalog-meta.json';

// Facts about the whole catalog, shared by every language. Tiny, so the filter
// store and the hero can import it without the index.

/** ISO date the catalog last changed: the latest check or evaluation search on any entry. */
export const CATALOG_UPDATED: string | null = catalogMeta.updated;

// The year filter's bounds come from the data at build time, never from the
// clock: the prerendered page then matches what a visitor's browser renders in
// any year, and a saved link keeps its years until the catalog changes. Only
// an empty catalog lacks them, and any fixed year serves it.
const NO_YEARS = 2000;

/** The oldest start year in the catalog, where the year filter opens. */
export const EARLIEST_POLICY_YEAR: number = catalogMeta.earliestYear ?? NO_YEARS;

/**
 * Where the year filter closes: the latest start year in the catalog, or the
 * year of CATALOG_UPDATED when that is later.
 */
export const LATEST_POLICY_YEAR: number = catalogMeta.latestYear ?? EARLIEST_POLICY_YEAR;

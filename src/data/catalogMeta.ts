import catalogMeta from './generated/catalog-meta.json';

// Facts about the whole catalog, shared by every language. Tiny, so the filter
// store and the hero can import it without the index.

/** ISO date the catalog last changed: the latest check or evaluation search on any entry. */
export const CATALOG_UPDATED: string | null = catalogMeta.updated;

/** The oldest start year in the catalog, where the year filter opens. */
export const EARLIEST_POLICY_YEAR: number = catalogMeta.earliestYear ?? new Date().getFullYear();

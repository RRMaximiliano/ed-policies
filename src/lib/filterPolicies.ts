import type { FilterState, PolicyIndexEntry } from '@/types/policy';
// Relative, with the extension, so the node tests (scripts/test/) can load this file.
import { evidenceDisplay } from './evidence.ts';

type FilterablePolicy = Pick<
  PolicyIndexEntry,
  | 'country'
  | 'policyTypes'
  | 'affectedPopulations'
  | 'evidenceQuality'
  | 'layer'
  | 'isActive'
  | 'yearStart'
> & { instrument?: { type: string } };

/** True when the policy started within the range, both ends included. */
export function startedIn(policy: Pick<PolicyIndexEntry, 'yearStart'>, [from, to]: [number, number]) {
  return policy.yearStart >= from && policy.yearStart <= to;
}

// The home page filters, except the search query (Fuse runs after these).
// The year range is a start-year range, the same rule the year chart counts
// by, so a selected bar lists exactly the policies it draws. Without a year
// range every year passes, as the chart needs.
export function filterPolicies<T extends FilterablePolicy>(
  policies: readonly T[],
  filters: Omit<FilterState, 'searchQuery' | 'yearRange'> & Partial<Pick<FilterState, 'yearRange'>>
): T[] {
  return policies.filter((policy) => {
    if (filters.countries.length > 0 && !filters.countries.includes(policy.country)) {
      return false;
    }

    // Policy types and populations match on any shared value.
    if (
      filters.policyTypes.length > 0 &&
      !filters.policyTypes.some((type) => policy.policyTypes.includes(type))
    ) {
      return false;
    }

    if (
      filters.affectedPopulations.length > 0 &&
      !filters.affectedPopulations.some((pop) => policy.affectedPopulations.includes(pop))
    ) {
      return false;
    }

    // By display state, so "No evaluation found" and "Not an impact-evaluation
    // target" filter apart although both are "none" in the data.
    if (
      filters.evidenceQuality.length > 0 &&
      !filters.evidenceQuality.includes(evidenceDisplay(policy))
    ) {
      return false;
    }

    if (filters.layers.length > 0 && !filters.layers.includes(policy.layer)) {
      return false;
    }

    // A policy with no recorded instrument never matches an instrument filter.
    if (
      filters.instrumentTypes.length > 0 &&
      !(policy.instrument && (filters.instrumentTypes as string[]).includes(policy.instrument.type))
    ) {
      return false;
    }

    if (filters.activeOnly && !policy.isActive) {
      return false;
    }

    if (filters.yearRange && !startedIn(policy, filters.yearRange)) {
      return false;
    }

    return true;
  });
}

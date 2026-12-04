'use client';

import { useMemo } from 'react';
import { PolicyIndexEntry, FilterState } from '@/types/policy';
import { filterPolicies, startedIn } from '@/lib/filterPolicies';
import { evidenceDisplay } from '@/lib/evidence';
import { useSearch } from './useSearch';

export function usePolicies(
  allPolicies: PolicyIndexEntry[],
  filters: FilterState
): {
  policies: PolicyIndexEntry[];
  /** Every filter and the search except the year range: what the year chart counts. */
  policiesAnyYear: PolicyIndexEntry[];
  totalCount: number;
  filteredCount: number;
  stats: {
    countryCount: number;
    activeCount: number;
    evaluatedCount: number;
    highEvidenceCount: number;
  };
} {
  // The filters except search and years, then the search, then the years.
  // Fuse keeps its own order, which the year step preserves. A year change
  // leaves the first two steps (and Fuse's index) as they were.
  const {
    countries,
    policyTypes,
    affectedPopulations,
    evidenceQuality,
    instrumentTypes,
    layers,
    activeOnly,
    yearRange,
  } = filters;
  const filteredByFilters = useMemo(
    () =>
      filterPolicies(
        allPolicies,
        // No year range: this step keeps every year.
        { countries, policyTypes, affectedPopulations, evidenceQuality, instrumentTypes, layers, activeOnly }
      ),
    [allPolicies, countries, policyTypes, affectedPopulations, evidenceQuality, instrumentTypes, layers, activeOnly]
  );
  const policiesAnyYear = useSearch(filteredByFilters, filters.searchQuery);
  const [from, to] = yearRange;
  const searchedPolicies = useMemo(
    () => policiesAnyYear.filter((policy) => startedIn(policy, [from, to])),
    [policiesAnyYear, from, to]
  );

  // Compute stats from all policies
  const stats = useMemo(() => {
    const countries = new Set(allPolicies.map((p) => p.country));
    const activeCount = allPolicies.filter((p) => p.isActive).length;
    // Evaluated means a documented policy with at least one evaluation study.
    const evaluatedCount = allPolicies.filter((p) => (p.studyCount ?? 0) > 0).length;
    const highEvidenceCount = allPolicies.filter((p) => p.evidenceQuality === 'high').length;

    return {
      countryCount: countries.size,
      activeCount,
      evaluatedCount,
      highEvidenceCount,
    };
  }, [allPolicies]);

  return {
    policies: searchedPolicies,
    policiesAnyYear,
    totalCount: allPolicies.length,
    filteredCount: searchedPolicies.length,
    stats,
  };
}

// Hook to get filter options with counts
export function useFilterOptions(policies: PolicyIndexEntry[]) {
  return useMemo(() => {
    const countryCounts = new Map<string, number>();
    const typeCounts = new Map<string, number>();
    const populationCounts = new Map<string, number>();
    const evidenceCounts = new Map<string, number>();
    const instrumentCounts = new Map<string, number>();
    const layerCounts = new Map<string, number>();

    policies.forEach((policy) => {
      // Country
      countryCounts.set(policy.country, (countryCounts.get(policy.country) || 0) + 1);

      // Policy types
      policy.policyTypes.forEach((type) => {
        typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
      });

      // Affected populations
      policy.affectedPopulations.forEach((pop) => {
        populationCounts.set(pop, (populationCounts.get(pop) || 0) + 1);
      });

      if (policy.instrument) {
        const type = policy.instrument.type;
        instrumentCounts.set(type, (instrumentCounts.get(type) || 0) + 1);
      }

      layerCounts.set(policy.layer, (layerCounts.get(policy.layer) || 0) + 1);

      // Evidence, by display state (the filter's values)
      const evidence = evidenceDisplay(policy);
      evidenceCounts.set(evidence, (evidenceCounts.get(evidence) || 0) + 1);
    });

    return {
      countryCounts,
      typeCounts,
      populationCounts,
      evidenceCounts,
      instrumentCounts,
      layerCounts,
    };
  }, [policies]);
}

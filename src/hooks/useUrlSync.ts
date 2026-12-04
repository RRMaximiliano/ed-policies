'use client';

import { Dispatch, SetStateAction, useEffect, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { DEFAULT_FILTERS, useFilterStore } from '@/store/filterStore';
import {
  AFFECTED_POPULATION_LABELS,
  AffectedPopulation,
  COUNTRY_LABELS,
  Country,
  DEFAULT_POLICY_SORT,
  EVIDENCE_LABELS,
  EvidenceDisplay,
  INSTRUMENT_TYPE_LABELS,
  InstrumentType,
  POLICY_LAYER_LABELS,
  POLICY_TYPE_LABELS,
  PolicyLayer,
  PolicySortKey,
  PolicySortState,
  PolicyType,
  SortDirection,
} from '@/types/policy';
import { parseList, parseYearRange, yearRangeParams } from '@/lib/urlFilters';

interface UseUrlSyncArgs {
  sort: PolicySortState;
  setSort: Dispatch<SetStateAction<PolicySortState>>;
  sortTouched: boolean;
  setSortTouched: Dispatch<SetStateAction<boolean>>;
}

const sortKeys: PolicySortKey[] = ['relevance', 'name', 'country', 'year', 'evidence', 'studies'];
const sortDirections: SortDirection[] = ['asc', 'desc'];
const knownCountries = Object.keys(COUNTRY_LABELS) as Country[];
const knownTypes = Object.keys(POLICY_TYPE_LABELS) as PolicyType[];
const knownPopulations = Object.keys(AFFECTED_POPULATION_LABELS) as AffectedPopulation[];
// Display states: ?evidence=not-target lists the institutions, framework laws
// and plans with no evaluation found, ?evidence=none the programs.
const knownEvidence = Object.keys(EVIDENCE_LABELS) as EvidenceDisplay[];
const knownInstruments = Object.keys(INSTRUMENT_TYPE_LABELS) as InstrumentType[];
const knownLayers = Object.keys(POLICY_LAYER_LABELS) as PolicyLayer[];

export function useUrlSync({
  sort,
  setSort,
  sortTouched,
  setSortTouched,
}: UseUrlSyncArgs) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const skipNextUrlWriteRef = useRef(false);

  const setFilters = useFilterStore((state) => state.setFilters);
  const searchQuery = useFilterStore((state) => state.searchQuery);
  const countries = useFilterStore((state) => state.countries);
  const policyTypes = useFilterStore((state) => state.policyTypes);
  const affectedPopulations = useFilterStore((state) => state.affectedPopulations);
  const evidenceQuality = useFilterStore((state) => state.evidenceQuality);
  const instrumentTypes = useFilterStore((state) => state.instrumentTypes);
  const layers = useFilterStore((state) => state.layers);
  const activeOnly = useFilterStore((state) => state.activeOnly);
  const yearRange = useFilterStore((state) => state.yearRange);

  useEffect(() => {
    const query = searchParams.get('q') || '';
    const nextSort = parseSort(searchParams.get('sort'), query);
    const hasExplicitSort = searchParams.has('sort');

    // Normalized here, once: unknown values dropped, years clamped to the
    // catalog's bounds and put in order. The write below then rewrites the
    // address to match what the page lists.
    skipNextUrlWriteRef.current = true;
    setFilters({
      searchQuery: query,
      countries: parseList(searchParams.get('countries'), knownCountries),
      policyTypes: parseList(searchParams.get('types'), knownTypes),
      affectedPopulations: parseList(searchParams.get('populations'), knownPopulations),
      evidenceQuality: parseList(searchParams.get('evidence'), knownEvidence),
      instrumentTypes: parseList(searchParams.get('instruments'), knownInstruments),
      layers: parseList(searchParams.get('layers'), knownLayers),
      activeOnly: searchParams.get('active') === 'true',
      yearRange: parseYearRange(
        searchParams.get('yearStart'),
        searchParams.get('yearEnd'),
        DEFAULT_FILTERS.yearRange
      ),
    });
    setSort(nextSort);
    setSortTouched(hasExplicitSort);
  }, [searchParams, setFilters, setSort, setSortTouched]);

  useEffect(() => {
    if (skipNextUrlWriteRef.current) {
      skipNextUrlWriteRef.current = false;
      return;
    }

    const params = new URLSearchParams();

    if (searchQuery) {
      params.set('q', searchQuery);
    }
    if (countries.length > 0) {
      params.set('countries', countries.join(','));
    }
    if (policyTypes.length > 0) {
      params.set('types', policyTypes.join(','));
    }
    if (affectedPopulations.length > 0) {
      params.set('populations', affectedPopulations.join(','));
    }
    if (evidenceQuality.length > 0) {
      params.set('evidence', evidenceQuality.join(','));
    }
    if (instrumentTypes.length > 0) {
      params.set('instruments', instrumentTypes.join(','));
    }
    if (layers.length > 0) {
      params.set('layers', layers.join(','));
    }
    if (activeOnly) {
      params.set('active', 'true');
    }
    const years = yearRangeParams(yearRange, DEFAULT_FILTERS.yearRange);
    if (years) {
      params.set('yearStart', years.yearStart);
      params.set('yearEnd', years.yearEnd);
    }

    if (sortTouched) {
      params.set('sort', `${sort.key}:${sort.direction}`);
    } else if (searchParams.has('sort')) {
      params.set('sort', searchParams.get('sort') || '');
    }

    const queryString = params.toString();
    const nextUrl = queryString ? `${pathname}?${queryString}` : pathname;
    const currentUrl = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;

    if (nextUrl !== currentUrl) {
      router.replace(nextUrl, { scroll: false });
    }
  }, [
    activeOnly,
    affectedPopulations,
    countries,
    evidenceQuality,
    instrumentTypes,
    layers,
    pathname,
    policyTypes,
    router,
    searchParams,
    searchQuery,
    sort,
    sortTouched,
    yearRange,
  ]);
}

function parseSort(value: string | null, query: string): PolicySortState {
  if (!value) {
    return query ? { key: 'relevance', direction: 'desc' } : DEFAULT_POLICY_SORT;
  }

  const [key, direction] = value.split(':') as [PolicySortKey, SortDirection];

  if (!sortKeys.includes(key) || !sortDirections.includes(direction)) {
    return query ? { key: 'relevance', direction: 'desc' } : DEFAULT_POLICY_SORT;
  }

  return { key, direction };
}

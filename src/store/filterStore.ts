import { create } from 'zustand';
import {
  FilterState,
  Country,
  PolicyType,
  AffectedPopulation,
  EvidenceDisplay,
  InstrumentType,
  PolicyLayer,
} from '@/types/policy';
import { EARLIEST_POLICY_YEAR, LATEST_POLICY_YEAR } from '@/data/catalogMeta';

// "All years": the range spans the catalog's start years (src/data/catalogMeta.ts),
// so no entry is hidden by default however far back the catalog reaches.
export const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  countries: [],
  policyTypes: [],
  affectedPopulations: [],
  evidenceQuality: [],
  instrumentTypes: [],
  layers: [],
  activeOnly: false,
  yearRange: [EARLIEST_POLICY_YEAR, LATEST_POLICY_YEAR],
};

interface FilterStore extends FilterState {
  // Actions
  setSearchQuery: (query: string) => void;
  toggleCountry: (country: Country) => void;
  togglePolicyType: (type: PolicyType) => void;
  toggleAffectedPopulation: (population: AffectedPopulation) => void;
  toggleEvidenceQuality: (quality: EvidenceDisplay) => void;
  toggleInstrumentType: (type: InstrumentType) => void;
  toggleLayer: (layer: PolicyLayer) => void;
  setActiveOnly: (active: boolean) => void;
  setYearRange: (range: [number, number]) => void;
  clearFilters: () => void;
  setFilters: (filters: Partial<FilterState>) => void;

  // Computed
  hasActiveFilters: () => boolean;
  getActiveFilterCount: () => number;
}

// Not persisted: the URL is where filters live (src/hooks/useUrlSync.ts), and
// a sessionStorage copy would render different rows than the prerendered HTML.
export const useFilterStore = create<FilterStore>()((set, get) => ({
  ...DEFAULT_FILTERS,

  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleCountry: (country) =>
    set((state) => ({
      countries: state.countries.includes(country)
        ? state.countries.filter((c) => c !== country)
        : [...state.countries, country],
    })),

  togglePolicyType: (type) =>
    set((state) => ({
      policyTypes: state.policyTypes.includes(type)
        ? state.policyTypes.filter((t) => t !== type)
        : [...state.policyTypes, type],
    })),

  toggleAffectedPopulation: (population) =>
    set((state) => ({
      affectedPopulations: state.affectedPopulations.includes(population)
        ? state.affectedPopulations.filter((p) => p !== population)
        : [...state.affectedPopulations, population],
    })),

  toggleEvidenceQuality: (quality) =>
    set((state) => ({
      evidenceQuality: state.evidenceQuality.includes(quality)
        ? state.evidenceQuality.filter((q) => q !== quality)
        : [...state.evidenceQuality, quality],
    })),

  toggleInstrumentType: (type) =>
    set((state) => ({
      instrumentTypes: state.instrumentTypes.includes(type)
        ? state.instrumentTypes.filter((t) => t !== type)
        : [...state.instrumentTypes, type],
    })),

  toggleLayer: (layer) =>
    set((state) => ({
      layers: state.layers.includes(layer)
        ? state.layers.filter((l) => l !== layer)
        : [...state.layers, layer],
    })),

  setActiveOnly: (active) => set({ activeOnly: active }),

  setYearRange: (range) => set({ yearRange: range }),

  clearFilters: () => set(DEFAULT_FILTERS),

  setFilters: (filters) => set(filters),

  hasActiveFilters: () => {
    const state = get();
    return (
      state.searchQuery !== '' ||
      state.countries.length > 0 ||
      state.policyTypes.length > 0 ||
      state.affectedPopulations.length > 0 ||
      state.evidenceQuality.length > 0 ||
      state.instrumentTypes.length > 0 ||
      state.layers.length > 0 ||
      state.activeOnly ||
      state.yearRange[0] !== DEFAULT_FILTERS.yearRange[0] ||
      state.yearRange[1] !== DEFAULT_FILTERS.yearRange[1]
    );
  },

  getActiveFilterCount: () => {
    const state = get();
    let count = 0;
    if (state.searchQuery) count++;
    count += state.countries.length;
    count += state.policyTypes.length;
    count += state.affectedPopulations.length;
    count += state.evidenceQuality.length;
    count += state.instrumentTypes.length;
    count += state.layers.length;
    if (state.activeOnly) count++;
    if (
      state.yearRange[0] !== DEFAULT_FILTERS.yearRange[0] ||
      state.yearRange[1] !== DEFAULT_FILTERS.yearRange[1]
    )
      count++;
    return count;
  },
}));

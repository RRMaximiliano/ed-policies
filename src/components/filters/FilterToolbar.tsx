'use client';

import { useMemo } from 'react';
import { SearchBar } from '@/components/search/SearchBar';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { FilterSidebar } from '@/components/filters/FilterSidebar';
import { DEFAULT_FILTERS, useFilterStore } from '@/store/filterStore';
import { Country, EvidenceDisplay, PolicyLayer, PolicyType } from '@/types/policy';
import { evidencePhrase } from '@/lib/evidence';
import { useT } from '@/i18n/context';
import { ChevronDown, X } from 'lucide-react';

interface FilterToolbarProps {
  countryCounts?: Map<string, number>;
  typeCounts?: Map<string, number>;
  populationCounts?: Map<string, number>;
  evidenceCounts?: Map<string, number>;
  instrumentCounts?: Map<string, number>;
  layerCounts?: Map<string, number>;
}

export function FilterToolbar({
  countryCounts,
  typeCounts,
  populationCounts,
  evidenceCounts,
  instrumentCounts,
  layerCounts,
}: FilterToolbarProps) {
  const {
    searchQuery,
    countries,
    policyTypes,
    affectedPopulations,
    evidenceQuality,
    instrumentTypes,
    layers,
    activeOnly,
    yearRange,
    toggleCountry,
    togglePolicyType,
    toggleAffectedPopulation,
    toggleEvidenceQuality,
    toggleInstrumentType,
    toggleLayer,
    setSearchQuery,
    setActiveOnly,
    setYearRange,
    clearFilters,
    hasActiveFilters,
    getActiveFilterCount,
  } = useFilterStore();

  const t = useT();
  const { labels } = t;
  const activeFilterCount = getActiveFilterCount();
  const [allFrom, allTo] = DEFAULT_FILTERS.yearRange;
  const yearsNarrowed = yearRange[0] !== allFrom || yearRange[1] !== allTo;

  const countryOptions = useMemo(
    () =>
      (Object.keys(labels.country) as Country[])
        .filter((country) => (countryCounts?.get(country) || 0) > 0)
        .sort((a, b) => labels.country[a].localeCompare(labels.country[b], t.lang)),
    [countryCounts, labels, t.lang]
  );

  const typeOptions = useMemo(
    () =>
      (Object.keys(labels.policyType) as PolicyType[])
        .filter((type) => (typeCounts?.get(type) || 0) > 0)
        .sort((a, b) => labels.policyType[a].localeCompare(labels.policyType[b], t.lang)),
    [typeCounts, labels, t.lang]
  );

  const evidenceOptions = useMemo(
    () =>
      (Object.keys(labels.evidence) as EvidenceDisplay[]).filter(
        (quality) => (evidenceCounts?.get(quality) || 0) > 0
      ),
    [evidenceCounts, labels]
  );

  const layerOptions = useMemo(
    () =>
      (Object.keys(labels.layer) as PolicyLayer[]).filter(
        (layer) => (layerCounts?.get(layer) || 0) > 0
      ),
    [layerCounts, labels]
  );

  return (
    <section aria-label={t.filters.label} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SearchBar className="min-w-[16rem] flex-1 basis-full sm:basis-[18rem]" />

        <QuickSelect
          label={t.filters.country}
          addLabel={t.filters.addFilter(t.filters.country)}
          onChange={(value) => toggleCountry(value as Country)}
          options={countryOptions
            .filter((country) => !countries.includes(country))
            .map((country) => ({
              value: country,
              label: labels.country[country],
              count: countryCounts?.get(country),
            }))}
        />
        <QuickSelect
          label={t.filters.policyType}
          addLabel={t.filters.addFilter(t.filters.policyType)}
          onChange={(value) => togglePolicyType(value as PolicyType)}
          options={typeOptions
            .filter((type) => !policyTypes.includes(type))
            .map((type) => ({
              value: type,
              label: labels.policyType[type],
              count: typeCounts?.get(type),
            }))}
        />
        <QuickSelect
          label={t.filters.evidence}
          addLabel={t.filters.addFilter(t.filters.evidence)}
          onChange={(value) => toggleEvidenceQuality(value as EvidenceDisplay)}
          options={evidenceOptions
            .filter((quality) => !evidenceQuality.includes(quality))
            .map((quality) => ({
              value: quality,
              label: labels.evidence[quality],
              count: evidenceCounts?.get(quality),
            }))}
        />
        <QuickSelect
          label={t.filters.layer}
          addLabel={t.filters.addFilter(t.filters.layer)}
          onChange={(value) => toggleLayer(value as PolicyLayer)}
          options={layerOptions
            .filter((layer) => !layers.includes(layer))
            .map((layer) => ({
              value: layer,
              label: labels.layer[layer],
              count: layerCounts?.get(layer),
            }))}
        />

        <label className="meta flex h-10 cursor-pointer items-center gap-2 px-2 text-foreground">
          <Checkbox
            checked={activeOnly}
            onCheckedChange={(checked) => setActiveOnly(checked === true)}
          />
          {t.filters.activeOnly}
        </label>

        <Sheet>
          <SheetTrigger className="meta inline-flex h-10 items-center gap-1.5 px-2 text-foreground underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:underline">
            {t.filters.more}
            {activeFilterCount > 0 && (
              <span className="text-accent">({activeFilterCount})</span>
            )}
          </SheetTrigger>
          <SheetContent side="right" className="w-[340px] max-w-[92vw] p-0 sm:w-[400px]">
            <SheetTitle className="sr-only">{t.filters.sheetTitle}</SheetTitle>
            <div className="p-6">
              <FilterSidebar
                countryCounts={countryCounts}
                typeCounts={typeCounts}
                populationCounts={populationCounts}
                evidenceCounts={evidenceCounts}
                instrumentCounts={instrumentCounts}
                layerCounts={layerCounts}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <ExampleSearches onPick={setSearchQuery} />

      {hasActiveFilters() && (
        <div className="meta flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
          <span>{t.filters.filteredBy}</span>
          {searchQuery && (
            <FilterChip label={`"${searchQuery}"`} onRemove={() => setSearchQuery('')} />
          )}
          {countries.map((country) => (
            <FilterChip
              key={country}
              label={labels.country[country] ?? country}
              onRemove={() => toggleCountry(country)}
            />
          ))}
          {policyTypes.map((type) => (
            <FilterChip
              key={type}
              label={labels.policyType[type] ?? type}
              onRemove={() => togglePolicyType(type)}
            />
          ))}
          {evidenceQuality.map((quality) => (
            <FilterChip
              key={quality}
              label={evidencePhrase(quality, t) ?? quality}
              onRemove={() => toggleEvidenceQuality(quality)}
            />
          ))}
          {layers.map((layer) => (
            <FilterChip
              key={layer}
              label={labels.layer[layer] ?? layer}
              onRemove={() => toggleLayer(layer)}
            />
          ))}
          {instrumentTypes.map((type) => (
            <FilterChip
              key={type}
              label={labels.instrument[type] ?? type}
              onRemove={() => toggleInstrumentType(type)}
            />
          ))}
          {affectedPopulations.map((population) => (
            <FilterChip
              key={population}
              label={labels.population[population] ?? population}
              onRemove={() => toggleAffectedPopulation(population)}
            />
          ))}
          {activeOnly && (
            <FilterChip label={t.filters.activeOnly} onRemove={() => setActiveOnly(false)} />
          )}
          {/* Set by the year chart (lg up) or the URL; shown at every width. */}
          {yearsNarrowed && (
            <FilterChip
              label={t.filters.startedIn(yearRange[0], yearRange[1])}
              onRemove={() => setYearRange(DEFAULT_FILTERS.yearRange)}
            />
          )}
          <button
            type="button"
            onClick={clearFilters}
            className="text-accent underline-offset-4 hover:underline"
          >
            {t.filters.clearAll}
          </button>
        </div>
      )}
    </section>
  );
}

// A line of plain links under the search field. Each one puts its term in the
// search field through the store, so the field, the URL and the results follow.
function ExampleSearches({ onPick }: { onPick: (query: string) => void }) {
  const t = useT();
  return (
    <p className="-mt-1 text-[0.8125rem] text-muted-foreground">
      {t.search.examplesLabel}{' '}
      {t.search.examples.map((term, index) => (
        <span key={term}>
          {index > 0 && ', '}
          <button
            type="button"
            onClick={() => onPick(term)}
            className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
          >
            {term}
          </button>
        </span>
      ))}
    </p>
  );
}

function QuickSelect({
  label,
  addLabel,
  onChange,
  options,
}: {
  label: string;
  addLabel: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string; count?: number }>;
}) {
  // A picker, not a stateful select: choosing an option adds a filter and the
  // control resets to its label. Active filters show in the line below.
  return (
    <label className="relative min-w-[9.5rem] flex-1 sm:flex-none">
      <span className="sr-only">{addLabel}</span>
      <select
        value=""
        onChange={(event) => event.target.value && onChange(event.target.value)}
        className="meta h-10 w-full min-w-[9.5rem] cursor-pointer appearance-none border border-border bg-transparent py-2 pl-3 pr-8 text-foreground transition-colors duration-150 ease-out hover:border-muted-foreground"
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
            {option.count !== undefined ? ` (${option.count})` : ''}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
    </label>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  const t = useT();
  return (
    <span className="inline-flex max-w-full items-center gap-1 text-foreground">
      <span className="truncate">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        className="p-0.5 text-muted-foreground transition-colors duration-150 ease-out hover:text-accent"
        aria-label={t.filters.removeFilter(label)}
      >
        <X className="h-3.5 w-3.5" aria-hidden />
      </button>
    </span>
  );
}

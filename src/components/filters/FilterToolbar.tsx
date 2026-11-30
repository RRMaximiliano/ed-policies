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
import { useFilterStore } from '@/store/filterStore';
import {
  AFFECTED_POPULATION_LABELS,
  COUNTRY_LABELS,
  EVIDENCE_QUALITY_LABELS,
  INSTRUMENT_TYPE_LABELS,
  POLICY_TYPE_LABELS,
  Country,
  EvidenceQuality,
  PolicyType,
} from '@/types/policy';
import { evidencePhrase } from '@/lib/evidence';
import { ChevronDown, X } from 'lucide-react';

interface FilterToolbarProps {
  countryCounts?: Map<string, number>;
  typeCounts?: Map<string, number>;
  populationCounts?: Map<string, number>;
  evidenceCounts?: Map<string, number>;
  instrumentCounts?: Map<string, number>;
}

export function FilterToolbar({
  countryCounts,
  typeCounts,
  populationCounts,
  evidenceCounts,
  instrumentCounts,
}: FilterToolbarProps) {
  const {
    searchQuery,
    countries,
    policyTypes,
    affectedPopulations,
    evidenceQuality,
    instrumentTypes,
    activeOnly,
    toggleCountry,
    togglePolicyType,
    toggleAffectedPopulation,
    toggleEvidenceQuality,
    toggleInstrumentType,
    setSearchQuery,
    setActiveOnly,
    clearFilters,
    hasActiveFilters,
    getActiveFilterCount,
  } = useFilterStore();

  const activeFilterCount = getActiveFilterCount();

  const countryOptions = useMemo(
    () =>
      (Object.keys(COUNTRY_LABELS) as Country[])
        .filter((country) => (countryCounts?.get(country) || 0) > 0)
        .sort((a, b) => COUNTRY_LABELS[a].localeCompare(COUNTRY_LABELS[b])),
    [countryCounts]
  );

  const typeOptions = useMemo(
    () =>
      (Object.keys(POLICY_TYPE_LABELS) as PolicyType[])
        .filter((type) => (typeCounts?.get(type) || 0) > 0)
        .sort((a, b) => POLICY_TYPE_LABELS[a].localeCompare(POLICY_TYPE_LABELS[b])),
    [typeCounts]
  );

  const evidenceOptions = useMemo(
    () =>
      (Object.keys(EVIDENCE_QUALITY_LABELS) as EvidenceQuality[]).filter(
        (quality) => (evidenceCounts?.get(quality) || 0) > 0
      ),
    [evidenceCounts]
  );

  return (
    <section aria-label="Filters" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SearchBar className="min-w-[16rem] flex-1 basis-full sm:basis-[18rem]" />

        <QuickSelect
          label="Country"
          onChange={(value) => toggleCountry(value as Country)}
          options={countryOptions
            .filter((country) => !countries.includes(country))
            .map((country) => ({
              value: country,
              label: COUNTRY_LABELS[country],
              count: countryCounts?.get(country),
            }))}
        />
        <QuickSelect
          label="Policy type"
          onChange={(value) => togglePolicyType(value as PolicyType)}
          options={typeOptions
            .filter((type) => !policyTypes.includes(type))
            .map((type) => ({
              value: type,
              label: POLICY_TYPE_LABELS[type],
              count: typeCounts?.get(type),
            }))}
        />
        <QuickSelect
          label="Evidence"
          onChange={(value) => toggleEvidenceQuality(value as EvidenceQuality)}
          options={evidenceOptions
            .filter((quality) => !evidenceQuality.includes(quality))
            .map((quality) => ({
              value: quality,
              label: EVIDENCE_QUALITY_LABELS[quality],
              count: evidenceCounts?.get(quality),
            }))}
        />

        <label className="meta flex h-10 cursor-pointer items-center gap-2 px-2 text-foreground">
          <Checkbox
            checked={activeOnly}
            onCheckedChange={(checked) => setActiveOnly(checked === true)}
          />
          Active only
        </label>

        <Sheet>
          <SheetTrigger className="meta inline-flex h-10 items-center gap-1.5 px-2 text-foreground underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:underline">
            More filters
            {activeFilterCount > 0 && (
              <span className="text-accent">({activeFilterCount})</span>
            )}
          </SheetTrigger>
          <SheetContent side="right" className="w-[340px] max-w-[92vw] p-0 sm:w-[400px]">
            <SheetTitle className="sr-only">Filter policies</SheetTitle>
            <div className="p-6">
              <FilterSidebar
                countryCounts={countryCounts}
                typeCounts={typeCounts}
                populationCounts={populationCounts}
                evidenceCounts={evidenceCounts}
                instrumentCounts={instrumentCounts}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {hasActiveFilters() && (
        <div className="meta flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground">
          <span>Filtered by</span>
          {searchQuery && (
            <FilterChip label={`"${searchQuery}"`} onRemove={() => setSearchQuery('')} />
          )}
          {countries.map((country) => (
            <FilterChip
              key={country}
              label={COUNTRY_LABELS[country]}
              onRemove={() => toggleCountry(country)}
            />
          ))}
          {policyTypes.map((type) => (
            <FilterChip
              key={type}
              label={POLICY_TYPE_LABELS[type]}
              onRemove={() => togglePolicyType(type)}
            />
          ))}
          {evidenceQuality.map((quality) => (
            <FilterChip
              key={quality}
              label={evidencePhrase(quality)}
              onRemove={() => toggleEvidenceQuality(quality)}
            />
          ))}
          {instrumentTypes.map((type) => (
            <FilterChip
              key={type}
              label={INSTRUMENT_TYPE_LABELS[type]}
              onRemove={() => toggleInstrumentType(type)}
            />
          ))}
          {affectedPopulations.map((population) => (
            <FilterChip
              key={population}
              label={AFFECTED_POPULATION_LABELS[population]}
              onRemove={() => toggleAffectedPopulation(population)}
            />
          ))}
          {activeOnly && (
            <FilterChip label="Active only" onRemove={() => setActiveOnly(false)} />
          )}
          <button
            type="button"
            onClick={clearFilters}
            className="text-accent underline-offset-4 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}
    </section>
  );
}

function QuickSelect({
  label,
  onChange,
  options,
}: {
  label: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string; count?: number }>;
}) {
  // A picker, not a stateful select: choosing an option adds a filter and the
  // control resets to its label. Active filters show in the line below.
  return (
    <label className="relative min-w-[9.5rem] flex-1 sm:flex-none">
      <span className="sr-only">Add {label.toLowerCase()} filter</span>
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
  return (
    <span className="inline-flex max-w-full items-center gap-1 text-foreground">
      <span className="truncate">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        className="p-0.5 text-muted-foreground transition-colors duration-150 ease-out hover:text-accent"
        aria-label={`Remove ${label} filter`}
      >
        <X className="h-3.5 w-3.5" aria-hidden />
      </button>
    </span>
  );
}

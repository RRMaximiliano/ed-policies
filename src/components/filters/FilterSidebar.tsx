'use client';

import { useFilterStore } from '@/store/filterStore';
import {
  Country,
  PolicyType,
  AffectedPopulation,
  EvidenceDisplay,
  InstrumentType,
  PolicyLayer,
} from '@/types/policy';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useT } from '@/i18n/context';

interface FilterSidebarProps {
  countryCounts?: Map<string, number>;
  typeCounts?: Map<string, number>;
  populationCounts?: Map<string, number>;
  evidenceCounts?: Map<string, number>;
  instrumentCounts?: Map<string, number>;
  layerCounts?: Map<string, number>;
}

export function FilterSidebar({
  countryCounts,
  typeCounts,
  populationCounts,
  evidenceCounts,
  instrumentCounts,
  layerCounts,
}: FilterSidebarProps) {
  const {
    countries,
    policyTypes,
    affectedPopulations,
    evidenceQuality,
    instrumentTypes,
    layers,
    activeOnly,
    toggleCountry,
    togglePolicyType,
    toggleAffectedPopulation,
    toggleEvidenceQuality,
    toggleInstrumentType,
    toggleLayer,
    setActiveOnly,
    clearFilters,
    hasActiveFilters,
    getActiveFilterCount,
  } = useFilterStore();

  const t = useT();
  const { labels } = t;
  const filterCount = getActiveFilterCount();

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6 flex items-baseline justify-between border-b border-border pb-4 pr-8">
        <p className="font-display text-2xl text-foreground">
          {t.filters.title}
          {filterCount > 0 && (
            <span className="meta ml-2 align-middle text-accent">{filterCount}</span>
          )}
        </p>
        {hasActiveFilters() && (
          <button
            type="button"
            onClick={clearFilters}
            className="meta text-accent underline-offset-4 hover:underline"
          >
            {t.filters.clearAll}
          </button>
        )}
      </div>

      <ScrollArea className="h-[calc(100vh-240px)]">
        <div className="space-y-6 pr-4">
          {/* Active Status */}
          <FilterSection title={t.filters.status} defaultOpen>
            <div className="flex items-center space-x-3">
              <Checkbox
                id="active-only"
                checked={activeOnly}
                onCheckedChange={(checked) => setActiveOnly(checked === true)}
              />
              <label
                htmlFor="active-only"
                className="text-sm text-foreground cursor-pointer select-none"
              >
                {t.filters.activeOnly}
              </label>
            </div>
          </FilterSection>

          {/* Evidence Quality */}
          <FilterSection title={t.filters.evidenceQuality} defaultOpen>
            {(Object.keys(labels.evidence) as EvidenceDisplay[]).map((quality) => (
              <FilterCheckbox
                key={quality}
                id={`evidence-${quality}`}
                label={labels.evidence[quality]}
                checked={evidenceQuality.includes(quality)}
                count={evidenceCounts?.get(quality)}
                onChange={() => toggleEvidenceQuality(quality)}
              />
            ))}
          </FilterSection>

          {/* Layers */}
          <FilterSection title={t.filters.layer} defaultOpen>
            {(Object.keys(labels.layer) as PolicyLayer[]).map((layer) => (
              <FilterCheckbox
                key={layer}
                id={`layer-${layer}`}
                label={labels.layer[layer]}
                checked={layers.includes(layer)}
                count={layerCounts?.get(layer)}
                onChange={() => toggleLayer(layer)}
              />
            ))}
          </FilterSection>

          {/* Policy Types */}
          <FilterSection title={t.filters.policyType} defaultOpen>
            {(Object.keys(labels.policyType) as PolicyType[]).map((type) => (
              <FilterCheckbox
                key={type}
                id={`type-${type}`}
                label={labels.policyType[type]}
                checked={policyTypes.includes(type)}
                count={typeCounts?.get(type)}
                onChange={() => togglePolicyType(type)}
              />
            ))}
          </FilterSection>

          {/* Instrument types */}
          <FilterSection title={t.filters.instrument}>
            {(Object.keys(labels.instrument) as InstrumentType[]).map((type) => (
              <FilterCheckbox
                key={type}
                id={`instrument-${type}`}
                label={labels.instrument[type]}
                checked={instrumentTypes.includes(type)}
                count={instrumentCounts?.get(type)}
                onChange={() => toggleInstrumentType(type)}
              />
            ))}
          </FilterSection>

          {/* Countries */}
          <FilterSection title={t.filters.country}>
            {(Object.keys(labels.country) as Country[])
              // A country with no policies yet has nothing to filter to.
              .filter(
                (country) =>
                  !countryCounts ||
                  (countryCounts.get(country) ?? 0) > 0 ||
                  countries.includes(country)
              )
              .sort((a, b) => labels.country[a].localeCompare(labels.country[b], t.lang))
              .map((country) => (
                <FilterCheckbox
                  key={country}
                  id={`country-${country}`}
                  label={labels.country[country]}
                  checked={countries.includes(country)}
                  count={countryCounts?.get(country)}
                  onChange={() => toggleCountry(country)}
                />
              ))}
          </FilterSection>

          {/* Affected Populations */}
          <FilterSection title={t.filters.population}>
            {(Object.keys(labels.population) as AffectedPopulation[]).map(
              (population) => (
                <FilterCheckbox
                  key={population}
                  id={`pop-${population}`}
                  label={labels.population[population]}
                  checked={affectedPopulations.includes(population)}
                  count={populationCounts?.get(population)}
                  onChange={() => toggleAffectedPopulation(population)}
                />
              )
            )}
          </FilterSection>
        </div>
      </ScrollArea>
    </div>
  );
}

function FilterSection({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border pb-5">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="mb-3 flex w-full items-center justify-between text-left"
      >
        <span className="meta text-muted-foreground">{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      {isOpen && <div className="space-y-2.5">{children}</div>}
    </div>
  );
}

function FilterCheckbox({
  id,
  label,
  checked,
  count,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  count?: number;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between group">
      <div className="flex items-center space-x-3">
        <Checkbox id={id} checked={checked} onCheckedChange={onChange} />
        <label
          htmlFor={id}
          className="cursor-pointer select-none text-sm text-foreground transition-colors duration-150 ease-out group-hover:text-accent"
        >
          {label}
        </label>
      </div>
      {count !== undefined && count > 0 && (
        <span className="meta text-muted-foreground">{count}</span>
      )}
    </div>
  );
}

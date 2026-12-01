'use client';

import Link from 'next/link';
import { KeyboardEvent, useState } from 'react';
import mapData from '@/data/lac-map.json';
import { useFilterStore } from '@/store/filterStore';
import { COUNTRY_LABELS, Country } from '@/types/policy';

// Paths come from scripts/build-map.mjs; rerun it after adding a country.
const COUNTRY_PATHS = mapData.countries as Record<Country, string>;
const MAPPED_COUNTRIES = Object.keys(COUNTRY_PATHS) as Country[];

// Five steps from light cobalt to cobalt (--map-1 to --map-5 in globals.css).
// A country with no policies gets the hairline gray.
const STEPS = [
  { min: 60, label: '60+', fill: 'fill-map-5' },
  { min: 40, label: '40-59', fill: 'fill-map-4' },
  { min: 25, label: '25-39', fill: 'fill-map-3' },
  { min: 10, label: '10-24', fill: 'fill-map-2' },
  { min: 1, label: '1-9', fill: 'fill-map-1' },
];

function stepFill(count: number) {
  return STEPS.find((step) => count >= step.min)?.fill ?? 'fill-border';
}

function countLabel(country: Country, count: number) {
  return `${COUNTRY_LABELS[country]}, ${count} ${count === 1 ? 'policy' : 'policies'}`;
}

export function CountryMap({ countryCounts }: { countryCounts: Map<string, number> }) {
  const selected = useFilterStore((state) => state.countries);
  const toggleCountry = useFilterStore((state) => state.toggleCountry);
  const [active, setActive] = useState<Country | null>(null);

  const countOf = (country: Country) => countryCounts.get(country) ?? 0;
  const shown = active ?? (selected.length === 1 ? selected[0] : null);
  const outlined = active && !selected.includes(active) ? [...selected, active] : selected;
  const listed = MAPPED_COUNTRIES.filter((country) => countOf(country) > 0).sort((a, b) =>
    COUNTRY_LABELS[a].localeCompare(COUNTRY_LABELS[b])
  );

  function handleKeyDown(event: KeyboardEvent, country: Country) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCountry(country);
    }
  }

  return (
    <figure className="w-full">
      <svg
        viewBox={mapData.viewBox}
        role="group"
        aria-label="Policies per country. Select a country to filter the list."
        className="block h-auto w-full"
      >
        <path
          d={mapData.context}
          aria-hidden
          className="fill-none stroke-border"
          strokeWidth={0.75}
          vectorEffect="non-scaling-stroke"
        />
        {MAPPED_COUNTRIES.map((country) => {
          const count = countOf(country);
          const isSelected = selected.includes(country);
          const faded = selected.length > 0 && !isSelected;
          const fill = `${stepFill(count)} stroke-background transition-opacity duration-150 ease-out ${faded ? 'opacity-35' : ''}`;

          if (count === 0) {
            return (
              <path
                key={country}
                d={COUNTRY_PATHS[country]}
                aria-hidden
                className={fill}
                strokeWidth={0.75}
                vectorEffect="non-scaling-stroke"
              />
            );
          }

          return (
            <path
              key={country}
              d={COUNTRY_PATHS[country]}
              role="button"
              tabIndex={0}
              aria-label={countLabel(country, count)}
              aria-pressed={isSelected}
              // The ink outline drawn below is the focus indicator; the global
              // focus ring would box the whole bounding rectangle.
              style={{ outline: 'none' }}
              className={`${fill} cursor-pointer`}
              strokeWidth={0.75}
              vectorEffect="non-scaling-stroke"
              onClick={() => toggleCountry(country)}
              onKeyDown={(event) => handleKeyDown(event, country)}
              onPointerEnter={() => setActive(country)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(country)}
              onBlur={() => setActive(null)}
            />
          );
        })}
        {outlined.map((country) => (
          <path
            key={country}
            d={COUNTRY_PATHS[country]}
            aria-hidden
            className="pointer-events-none fill-none stroke-foreground"
            strokeWidth={country === active ? 2 : 1.5}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <figcaption className="mt-3 flex flex-col gap-2">
        <span className="min-h-[1.5em] text-sm text-foreground">
          {shown ? countLabel(shown, countOf(shown)) : 'Policies per country'}
        </span>
        <span className="meta flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground" aria-hidden>
          {[...STEPS].reverse().map((step) => (
            <span key={step.label} className="inline-flex items-center gap-1.5">
              <svg width="12" height="8" className="shrink-0">
                <rect width="12" height="8" className={step.fill} />
              </svg>
              {step.label}
            </span>
          ))}
        </span>
      </figcaption>

      <ul className="sr-only">
        {listed.map((country) => (
          <li key={country}>
            <Link href={`/?countries=${country}`} tabIndex={-1}>
              {countLabel(country, countOf(country))}
            </Link>
          </li>
        ))}
      </ul>
    </figure>
  );
}

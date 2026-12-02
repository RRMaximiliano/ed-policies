'use client';

import Link from 'next/link';
import { KeyboardEvent, useRef, useState } from 'react';
import mapData from '@/data/lac-map.json';
import { useFilterStore } from '@/store/filterStore';
import { Country } from '@/types/policy';
import { useT } from '@/i18n/context';
import { localizeHref } from '@/i18n/paths';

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

export function CountryMap({ countryCounts }: { countryCounts: Map<string, number> }) {
  const t = useT();
  const countLabel = (country: Country, count: number) => t.map.count(t.labels.country[country], count);
  const selected = useFilterStore((state) => state.countries);
  const toggleCountry = useFilterStore((state) => state.toggleCountry);
  const [active, setActive] = useState<Country | null>(null);
  const [focusable, setFocusable] = useState<Country | null>(null);
  const paths = useRef(new Map<Country, SVGPathElement>());

  const countOf = (country: Country) => countryCounts.get(country) ?? 0;
  const shown = active ?? (selected.length === 1 ? selected[0] : null);
  const outlined = active && !selected.includes(active) ? [...selected, active] : selected;
  const listed = MAPPED_COUNTRIES.filter((country) => countOf(country) > 0).sort((a, b) =>
    t.labels.country[a].localeCompare(t.labels.country[b], t.lang)
  );
  // One tab stop for the whole map; arrow keys move between countries in
  // alphabetical order, so Tab reaches the search field next.
  const tabStop = focusable ?? selected.find((country) => listed.includes(country)) ?? listed[0];

  function handleKeyDown(event: KeyboardEvent, country: Country) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCountry(country);
      return;
    }
    const index = listed.indexOf(country);
    const next = {
      ArrowRight: listed[(index + 1) % listed.length],
      ArrowDown: listed[(index + 1) % listed.length],
      ArrowLeft: listed[(index - 1 + listed.length) % listed.length],
      ArrowUp: listed[(index - 1 + listed.length) % listed.length],
      Home: listed[0],
      End: listed[listed.length - 1],
    }[event.key];
    if (next) {
      event.preventDefault();
      setFocusable(next);
      paths.current.get(next)?.focus();
    }
  }

  return (
    <figure className="w-full">
      <svg
        viewBox={mapData.viewBox}
        role="group"
        aria-label={t.map.label}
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
              ref={(node) => {
                if (node) paths.current.set(country, node);
                else paths.current.delete(country);
              }}
              role="button"
              tabIndex={country === tabStop ? 0 : -1}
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
              onFocus={() => {
                setActive(country);
                setFocusable(country);
              }}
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

      {/* Below lg the map is drawn small beside the hero counts, too narrow for
          a caption and legend; the filter line names a selected country. */}
      <figcaption className="mt-3 hidden flex-col gap-2 lg:flex">
        <span className="min-h-[1.5em] text-sm text-foreground">
          {shown ? countLabel(shown, countOf(shown)) : t.map.caption}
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
            <Link href={localizeHref(t.lang, `/?countries=${country}`)} tabIndex={-1}>
              {countLabel(country, countOf(country))}
            </Link>
          </li>
        ))}
      </ul>
    </figure>
  );
}

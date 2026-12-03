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

export function stepFill(count: number) {
  return STEPS.find((step) => count >= step.min)?.fill ?? 'fill-border';
}

// Small island states are drawn as dots (scripts/build-map.mjs): a path that
// starts with a circle arc. A highlighted dot gets a ring around its center,
// since an outline on a dot is too small to see.
function dotCenter(country: Country): [number, number] | null {
  const match = /^M([\d.]+),([\d.]+)a([\d.]+),/.exec(COUNTRY_PATHS[country]);
  return match ? [Number(match[1]) + Number(match[3]), Number(match[2])] : null;
}

interface CountryMapProps {
  countryCounts: Map<string, number>;
  /**
   * 'small': the phone hero's map beside the counts, no caption; choosing a
   * country toggles it in the filters. 'atlas': the desktop map beside the
   * country index, with a caption and legend; the parent decides what a
   * choice does and shares the highlighted country with the index.
   */
  variant?: 'small' | 'atlas';
  /** Policies with evaluation studies per country, named in the atlas caption. */
  studyCounts?: Map<string, number>;
  /**
   * The country under the pointer and the one with keyboard focus, when the
   * parent shares them with another control. Kept apart, so the pointer
   * leaving the map never erases the focused country's outline.
   */
  hovered?: Country | null;
  focused?: Country | null;
  onHoverChange?: (country: Country | null) => void;
  onFocusChange?: (country: Country | null) => void;
  /** Replaces the default choice, which toggles the country in the filters. */
  onChoose?: (country: Country) => void;
  className?: string;
}

export function CountryMap({
  countryCounts,
  variant = 'small',
  studyCounts,
  hovered: sharedHovered,
  focused: sharedFocused,
  onHoverChange,
  onFocusChange,
  onChoose,
  className = '',
}: CountryMapProps) {
  const t = useT();
  const countLabel = (country: Country, count: number) => t.map.count(t.labels.country[country], count);
  const selected = useFilterStore((state) => state.countries);
  const toggleCountry = useFilterStore((state) => state.toggleCountry);
  const choose = onChoose ?? toggleCountry;
  const [ownHovered, setOwnHovered] = useState<Country | null>(null);
  const [ownFocused, setOwnFocused] = useState<Country | null>(null);
  const hovered = sharedHovered === undefined ? ownHovered : sharedHovered;
  const focused = sharedFocused === undefined ? ownFocused : sharedFocused;
  const setHovered = onHoverChange ?? setOwnHovered;
  const setFocused = onFocusChange ?? setOwnFocused;
  // The pointer wins while it is over a country; then focus shows again.
  const active = hovered ?? focused;
  const [focusable, setFocusable] = useState<Country | null>(null);
  const paths = useRef(new Map<Country, SVGPathElement>());

  const countOf = (country: Country) => countryCounts.get(country) ?? 0;
  const shown = active ?? (selected.length === 1 ? selected[0] : null);
  const outlined = [...new Set([...selected, focused, hovered])].filter(
    (country): country is Country => country !== null
  );
  const listed = MAPPED_COUNTRIES.filter((country) => countOf(country) > 0).sort((a, b) =>
    t.labels.country[a].localeCompare(t.labels.country[b], t.lang)
  );
  // One tab stop for the whole map; arrow keys move between countries in
  // alphabetical order, so Tab reaches the next control after one stop.
  const tabStop = focusable ?? selected.find((country) => listed.includes(country)) ?? listed[0];

  function handleKeyDown(event: KeyboardEvent, country: Country) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(country);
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
    <figure className={`w-full ${className}`}>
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
          const faded =
            selected.length > 0 && !isSelected && country !== hovered && country !== focused;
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
              onClick={() => choose(country)}
              onKeyDown={(event) => handleKeyDown(event, country)}
              onPointerEnter={() => setHovered(country)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => {
                setFocused(country);
                setFocusable(country);
              }}
              onBlur={() => setFocused(null)}
            />
          );
        })}
        {outlined.map((country) => {
          const dot = dotCenter(country);
          const strokeWidth = country === focused || country === hovered ? 2 : 1.5;
          return dot ? (
            <circle
              key={country}
              cx={dot[0]}
              cy={dot[1]}
              r={7}
              aria-hidden
              className="pointer-events-none fill-none stroke-foreground"
              strokeWidth={strokeWidth}
              vectorEffect="non-scaling-stroke"
            />
          ) : (
            <path
              key={country}
              d={COUNTRY_PATHS[country]}
              aria-hidden
              className="pointer-events-none fill-none stroke-foreground"
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      {variant === 'atlas' ? (
        <figcaption className="mt-4 flex flex-col gap-2 border-t border-border pt-3">
          {/* Two lines tall at all times, so the legend does not jump while
              the pointer moves across the map. */}
          <span className="min-h-[3.2em] text-sm text-foreground" aria-live="polite">
            {shown ? (
              <>
                <span className="font-display text-lg">{t.labels.country[shown]}</span>
                <span className="meta mt-0.5 block text-muted-foreground">
                  {countOf(shown)} {t.common.policies(countOf(shown))}
                  <span aria-hidden> · </span>
                  {t.atlas.withStudies(studyCounts?.get(shown) ?? 0)}
                </span>
              </>
            ) : (
              <span className="text-muted-foreground">{t.atlas.mapHint}</span>
            )}
          </span>
          <span className="meta flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground" aria-hidden>
            <span className="basis-full">{t.map.caption}</span>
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
      ) : (
        // The small map has no caption, and no index beside it: this list
        // gives screen readers each country as a link.
        <ul className="sr-only">
          {listed.map((country) => (
            <li key={country}>
              <Link href={localizeHref(t.lang, `/?countries=${country}`)} tabIndex={-1}>
                {countLabel(country, countOf(country))}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

'use client';

import { Country } from '@/types/policy';
import { formatCount } from '@/lib/format';
import { useT } from '@/i18n/context';
import { stepFill } from '@/components/layout/CountryMap';

interface CountryIndexProps {
  countries: Country[];
  countryCounts: Map<string, number>;
  studyCounts: Map<string, number>;
  totalPolicies: number;
  totalWithStudies: number;
  selected: Country[];
  /** The country under the pointer, or else the one with focus, in the map or here. */
  active: Country | null;
  onHoverChange: (country: Country | null) => void;
  onFocusChange: (country: Country | null) => void;
  onChoose: (country: Country) => void;
  onShowAll: () => void;
}

// Three columns on every row: name, policies, policies with evaluation studies.
const row = 'grid grid-cols-[minmax(0,1fr)_4.5rem_4rem] items-baseline gap-x-3';

// The alphabetical country index beside the atlas map. Every country gets a
// row of the same height, so a small island state is as easy to pick as
// Brazil. The list splits into two columns, each with its own header.
export function CountryIndex({
  countries,
  countryCounts,
  studyCounts,
  totalPolicies,
  totalWithStudies,
  selected,
  active,
  onHoverChange,
  onFocusChange,
  onChoose,
  onShowAll,
}: CountryIndexProps) {
  const t = useT();
  const half = Math.ceil(countries.length / 2);
  const columns = [countries.slice(0, half), countries.slice(half)];
  const noneSelected = selected.length === 0;

  return (
    <nav aria-label={t.atlas.index.label}>
      <button
        type="button"
        aria-pressed={noneSelected}
        onClick={onShowAll}
        className={`${row} w-full border-y border-foreground py-2.5 text-left transition-colors duration-150 ease-out hover:text-accent`}
      >
        <span
          className={`font-display text-lg ${
            noneSelected ? 'underline decoration-accent decoration-2 underline-offset-[6px]' : ''
          }`}
        >
          {t.atlas.index.all(countries.length)}
        </span>
        <span className="meta text-right text-foreground">{formatCount(totalPolicies, t)}</span>
        <span className="meta text-right text-foreground">{formatCount(totalWithStudies, t)}</span>
      </button>

      <div className="grid grid-cols-2 gap-x-6 xl:gap-x-8">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex}>
            <div
              aria-hidden
              className={`${row} meta items-end border-b border-border py-2 text-muted-foreground`}
            >
              <span>{t.atlas.index.country}</span>
              <span className="text-right">{t.atlas.index.policies}</span>
              <span className="text-right">{t.atlas.index.studies}</span>
            </div>
            <ul>
              {column.map((country) => {
                const count = countryCounts.get(country) ?? 0;
                const studies = studyCounts.get(country) ?? 0;
                const isSelected = selected.includes(country);
                const isActive = active === country;
                const name = t.labels.country[country];
                return (
                  <li key={country} className="border-b border-border">
                    {/* A link, so the row also works as an address (relative,
                        so it keeps the basePath and language); the click
                        filters in place instead of loading the page again. */}
                    <a
                      href={`?countries=${country}`}
                      aria-current={isSelected ? 'true' : undefined}
                      aria-label={t.atlas.index.row(name, count, studies)}
                      onClick={(event) => {
                        // Cmd, Ctrl, Shift or Alt click and the middle button
                        // keep the browser's own handling (a new tab, window
                        // or download).
                        if (
                          event.button !== 0 ||
                          event.metaKey ||
                          event.ctrlKey ||
                          event.shiftKey ||
                          event.altKey
                        )
                          return;
                        event.preventDefault();
                        onChoose(country);
                      }}
                      onPointerEnter={() => onHoverChange(country)}
                      onPointerLeave={() => onHoverChange(null)}
                      onFocus={() => onFocusChange(country)}
                      onBlur={() => onFocusChange(null)}
                      className={`${row} py-1 transition-colors duration-150 ease-out ${
                        isSelected
                          ? 'bg-accent/[0.06] text-accent'
                          : isActive
                            ? 'bg-foreground/[0.035] text-accent'
                            : 'text-foreground'
                      }`}
                    >
                      <span className="flex min-w-0 items-start gap-2.5 pl-1">
                        <svg width="10" height="7" aria-hidden className="mt-[0.45rem] shrink-0">
                          <rect width="10" height="7" className={stepFill(count)} />
                        </svg>
                        <span
                          className={`text-[0.9375rem] leading-snug ${
                            isSelected
                              ? 'underline decoration-accent decoration-2 underline-offset-[5px]'
                              : ''
                          }`}
                        >
                          {name}
                        </span>
                      </span>
                      <span className="meta text-right">{count}</span>
                      <span className="meta pr-1 text-right text-muted-foreground">{studies}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

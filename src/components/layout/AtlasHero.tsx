'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CountryMap } from '@/components/layout/CountryMap';
import { CountryIndex } from '@/components/layout/CountryIndex';
import { Country } from '@/types/policy';
import { formatCount, formatDate } from '@/lib/format';
import { useT } from '@/i18n/context';
import { localizeHref } from '@/i18n/paths';

interface AtlasHeroProps {
  /** Countries with at least one policy, in alphabetical order. */
  countries: Country[];
  countryCounts: Map<string, number>;
  studyCounts: Map<string, number>;
  totalPolicies: number;
  totalWithStudies: number;
  selected: Country[];
  updated: string | null;
  /** Lists one country alone, or every country when it is already alone. */
  onChoose: (country: Country) => void;
  onShowAll: () => void;
  /** Moves to the catalog's search field. */
  onStartSearch: () => void;
}

const lineLink = 'underline underline-offset-4 hover:text-accent';

// The home page's first screen from lg up: the region first, a map and an
// alphabetical country index that highlight each other. Choosing a country in
// either one filters the catalog below. Below lg the home page shows Hero.
export function AtlasHero({
  countries,
  countryCounts,
  studyCounts,
  totalPolicies,
  totalWithStudies,
  selected,
  updated,
  onChoose,
  onShowAll,
  onStartSearch,
}: AtlasHeroProps) {
  const t = useT();
  // The country under the pointer and the one with keyboard focus, in the map
  // or the index, kept apart so moving the mouse never erases where focus is.
  const [hovered, setHovered] = useState<Country | null>(null);
  const [focused, setFocused] = useState<Country | null>(null);

  return (
    <section aria-labelledby="atlas-title" className="shell-wide pb-14 pt-10">
      <h1
        id="atlas-title"
        className="text-[3rem] leading-[1.05] tracking-[-0.02em] text-foreground"
      >
        {t.hero.title}
      </h1>
      <p className="mt-4 max-w-[72ch] text-muted-foreground">
        {t.hero.lede(formatCount(totalPolicies, t), countries.length)}{' '}
        {t.atlas.start.before}
        <a
          href="#catalog"
          onClick={(event) => {
            event.preventDefault();
            onStartSearch();
          }}
          className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
        >
          {t.atlas.start.link(formatCount(totalPolicies, t))}
        </a>
        {t.atlas.start.after}
      </p>

      <div className="mt-8 grid grid-cols-[minmax(0,18rem)_minmax(0,1fr)] gap-x-10 xl:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] xl:gap-x-16">
        <div>
          <CountryMap
            variant="atlas"
            countryCounts={countryCounts}
            studyCounts={studyCounts}
            hovered={hovered}
            focused={focused}
            onHoverChange={setHovered}
            onFocusChange={setFocused}
            onChoose={onChoose}
          />
          <div className="text-[0.8125rem] text-muted-foreground">
            <p className="mt-6 max-w-[48ch]">{t.atlas.incomplete}</p>
            {updated && (
              <p className="mt-3 max-w-[48ch]">
                {t.hero.updated(formatDate(updated, t))}{' '}
                <Link href={localizeHref(t.lang, '/changes')} className={lineLink}>
                  {t.hero.whatChanged}
                </Link>
                <span aria-hidden> · </span>
                <Link href={localizeHref(t.lang, '/about#how-entries-are-checked')} className={lineLink}>
                  {t.hero.howChecked}
                </Link>
                <span aria-hidden> · </span>
                <Link href={localizeHref(t.lang, '/about#downloads')} className={lineLink}>
                  {t.hero.download}
                </Link>
              </p>
            )}
          </div>
        </div>
        <CountryIndex
          countries={countries}
          countryCounts={countryCounts}
          studyCounts={studyCounts}
          totalPolicies={totalPolicies}
          totalWithStudies={totalWithStudies}
          selected={selected}
          active={hovered ?? focused}
          onHoverChange={setHovered}
          onFocusChange={setFocused}
          onChoose={onChoose}
          onShowAll={onShowAll}
        />
      </div>
    </section>
  );
}

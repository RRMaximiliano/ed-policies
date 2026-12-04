'use client';

import Link from 'next/link';
import { useState, useCallback, Suspense, useMemo } from 'react';
import { useFilterStore } from '@/store/filterStore';
import { usePolicies, useFilterOptions } from '@/hooks/usePolicies';
import { useUrlSync } from '@/hooks/useUrlSync';
import { Hero } from '@/components/layout/Hero';
import { AtlasHero } from '@/components/layout/AtlasHero';
import { YearChart } from '@/components/home/YearChart';
import { PolicyResultsTable } from '@/components/policy/PolicyResultsTable';
import { PolicyCardsView } from '@/components/policy/PolicyCardsView';
import { PolicyTimelineView } from '@/components/policy/PolicyTimelineView';
import { ViewSwitcher, BrowserView } from '@/components/policy/ViewSwitcher';
import { SortSelect } from '@/components/policy/SortSelect';
import { PolicyDetail } from '@/components/policy/PolicyDetail';
import { CompareTray } from '@/components/policy/CompareTray';
import { FilterToolbar } from '@/components/filters/FilterToolbar';
import { CommandPalette } from '@/components/search/CommandPalette';
import { CatalogSample } from '@/components/policy/CatalogSample';
import { DEFAULT_FILTERS } from '@/store/filterStore';
import {
  Country,
  DEFAULT_POLICY_SORT,
  EvidenceDisplay,
  PolicyIndexEntry,
  PolicySortState,
  PolicyType,
} from '@/types/policy';
import { CATALOG_UPDATED } from '@/data/catalogMeta';
import { formatCount } from '@/lib/format';
import { EVIDENCE_RANK, evidenceDisplay } from '@/lib/evidence';
import { useT } from '@/i18n/context';
import { localizeHref } from '@/i18n/paths';
import type { Dictionary } from '@/i18n/en';

const compareLimit = 4;
// Rows the table and cards views mount at a time. At 1,500 entries mounting
// every row costs about a second of main thread on a mid-range phone.
const pageSize = 100;

// The ratings a policy can have only with at least one evaluation study
// (scripts/validate-policies.mjs enforces it), so this filter matches the
// hero's "with studies" count.
const RATED: EvidenceDisplay[] = ['high', 'moderate', 'emerging', 'low'];

function scrollToResults() {
  document.getElementById('results')?.scrollIntoView({ block: 'start' });
}

function scrollToCatalog() {
  document.getElementById('catalog')?.scrollIntoView({ block: 'start' });
}

// After a country is chosen on the atlas: the year chart, which has just
// redrawn for that country, with the catalog right below it. Focus moves to
// the chart's heading too, so Tab continues from where the page now is.
function scrollToYears() {
  document.getElementById('years')?.scrollIntoView({ block: 'start' });
  document.getElementById('years-heading')?.focus({ preventScroll: true });
}

// By display state: ratings, then "No evaluation found", "Not an
// impact-evaluation target" and "Not reviewed" (EVIDENCE_RANK).
const evidenceRank = (policy: PolicyIndexEntry) => EVIDENCE_RANK[evidenceDisplay(policy)];

// The home page browser. Each language's home page passes its own light index
// (HomeEn, HomeEs), so a page's bundle carries one language's index only.
//
// Two openings over one catalog, switched by CSS so the prerendered page fits
// every width without a flash: below lg the hero and a random policy with
// studies; from lg up the atlas (map and country index) and the start-year
// chart. Both write the same store, so the filters, the URL and the catalog
// agree at any width. The catalog, dialog, palette and tray are mounted once.
export function PolicyBrowser({ policyIndex }: { policyIndex: PolicyIndexEntry[] }) {
  const t = useT();
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyIndexEntry | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [sort, setSort] = useState<PolicySortState>(DEFAULT_POLICY_SORT);
  const [sortTouched, setSortTouched] = useState(false);
  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>([]);
  const [view, setView] = useState<BrowserView>('table');

  const filters = useFilterStore();
  const { policies, policiesAnyYear, totalCount, stats } = usePolicies(policyIndex, filters);
  const filterOptions = useFilterOptions(policyIndex);
  const policiesWithStudies = useMemo(
    () => policyIndex.filter((policy) => (policy.studyCount ?? 0) > 0),
    [policyIndex]
  );
  const studyCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const policy of policiesWithStudies) {
      counts.set(policy.country, (counts.get(policy.country) ?? 0) + 1);
    }
    return counts;
  }, [policiesWithStudies]);
  const countries = useMemo(
    () =>
      (Object.keys(t.labels.country) as Country[])
        .filter((country) => (filterOptions.countryCounts.get(country) ?? 0) > 0)
        .sort((a, b) => t.labels.country[a].localeCompare(t.labels.country[b], t.lang)),
    [filterOptions.countryCounts, t]
  );

  const effectiveSort: PolicySortState = useMemo(() => {
    if (sortTouched) {
      return sort;
    }

    return filters.searchQuery ? { key: 'relevance', direction: 'desc' } : DEFAULT_POLICY_SORT;
  }, [filters.searchQuery, sort, sortTouched]);

  const sortedPolicies = useMemo(
    () => sortPolicies(policies, effectiveSort, t),
    [policies, effectiveSort, t]
  );

  // The page limit resets whenever filters, search or sort produce a new list.
  const [paging, setPaging] = useState({ list: sortedPolicies, limit: pageSize });
  const limit = paging.list === sortedPolicies ? paging.limit : pageSize;
  const visiblePolicies = useMemo(
    () => sortedPolicies.slice(0, limit),
    [sortedPolicies, limit]
  );

  const selectedComparePolicies = useMemo(
    () =>
      selectedCompareIds
        .map((id) => policyIndex.find((policy) => policy.id === id))
        .filter((policy): policy is PolicyIndexEntry => Boolean(policy)),
    [selectedCompareIds, policyIndex]
  );

  const handlePolicyClick = useCallback((policy: PolicyIndexEntry) => {
    setSelectedPolicy(policy);
    setDetailOpen(true);
  }, []);

  const handleClearFilters = useCallback(() => {
    filters.clearFilters();
  }, [filters]);

  const handleShowEvaluated = useCallback(() => {
    filters.clearFilters();
    filters.setFilters({ evidenceQuality: RATED });
    scrollToResults();
  }, [filters]);

  const handleShowActive = useCallback(() => {
    filters.clearFilters();
    filters.setActiveOnly(true);
    scrollToResults();
  }, [filters]);

  const selectedCountries = filters.countries;
  const setFilters = filters.setFilters;

  // The atlas lists one country at a time: choosing a country lists it alone,
  // and choosing it again lists every country. Other filters stay as they are.
  const handleChooseCountry = useCallback(
    (country: Country) => {
      const only = selectedCountries.length === 1 && selectedCountries[0] === country;
      setFilters({ countries: only ? [] : [country] });
      if (!only) {
        scrollToYears();
      }
    },
    [selectedCountries, setFilters]
  );

  const handleShowAllCountries = useCallback(() => {
    setFilters({ countries: [] });
  }, [setFilters]);

  const handleStartSearch = useCallback(() => {
    scrollToCatalog();
    document.querySelector<HTMLInputElement>('#catalog input[type="search"]')?.focus({
      preventScroll: true,
    });
  }, []);

  const handleSortChange = useCallback((nextSort: PolicySortState) => {
    setSortTouched(true);
    setSort(nextSort);
  }, []);

  const handleToggleCompare = useCallback((policy: PolicyIndexEntry) => {
    setSelectedCompareIds((current) => {
      if (current.includes(policy.id)) {
        return current.filter((id) => id !== policy.id);
      }

      if (current.length >= compareLimit) {
        return current;
      }

      return [...current, policy.id];
    });
  }, []);

  const handleRemoveCompare = useCallback((policyId: string) => {
    setSelectedCompareIds((current) => current.filter((id) => id !== policyId));
  }, []);

  return (
    <>
      {/* useSearchParams has no value at build time, so only this null child
          waits for the browser; the hero, filters and first rows prerender. */}
      <Suspense fallback={null}>
        <UrlSync
          sort={sort}
          setSort={setSort}
          sortTouched={sortTouched}
          setSortTouched={setSortTouched}
        />
      </Suspense>

      {/* display: none hides the other opening from the keyboard and screen
          readers too, so one h1 and one map are reachable at any width. */}
      <div className="lg:hidden">
        <Hero
          totalPolicies={totalCount}
          countryCounts={filterOptions.countryCounts}
          countryCount={stats.countryCount}
          activeCount={stats.activeCount}
          evaluatedCount={stats.evaluatedCount}
          updated={CATALOG_UPDATED}
          onShowActive={handleShowActive}
          onShowEvaluated={handleShowEvaluated}
        />

        <CatalogSample policies={policiesWithStudies} onOpen={handlePolicyClick} />
      </div>

      <div className="hidden lg:block">
        <AtlasHero
          countries={countries}
          countryCounts={filterOptions.countryCounts}
          studyCounts={studyCounts}
          totalPolicies={totalCount}
          totalWithStudies={stats.evaluatedCount}
          selected={selectedCountries}
          updated={CATALOG_UPDATED}
          onChoose={handleChooseCountry}
          onShowAll={handleShowAllCountries}
          onStartSearch={handleStartSearch}
        />

        <YearChart
          policies={policiesAnyYear}
          listed={policies}
          bounds={DEFAULT_FILTERS.yearRange}
          range={filters.yearRange}
          onChange={filters.setYearRange}
        />
      </div>

      <div id="catalog" className="shell-wide scroll-mt-6">
        <CatalogHeading selected={selectedCountries} onShowAll={handleShowAllCountries} />

        <FilterToolbar
          countryCounts={filterOptions.countryCounts}
          typeCounts={filterOptions.typeCounts}
          populationCounts={filterOptions.populationCounts}
          evidenceCounts={filterOptions.evidenceCounts}
          instrumentCounts={filterOptions.instrumentCounts}
          layerCounts={filterOptions.layerCounts}
        />

        <section id="results" aria-labelledby="results-heading" className="mt-10 scroll-mt-6">
          <h2 id="results-heading" className="sr-only">
            {t.browser.heading}
          </h2>
          <div className="flex flex-col gap-3 border-b border-foreground pb-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="meta text-muted-foreground" aria-live="polite">
              {t.browser.showing}{' '}
              <span className="text-foreground">{formatCount(sortedPolicies.length, t)}</span>{' '}
              {t.browser.of} <span className="text-foreground">{formatCount(totalCount, t)}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              <ViewSwitcher view={view} onViewChange={setView} />
              {view !== 'timeline' && (
                <SortSelect sort={effectiveSort} onSortChange={handleSortChange} />
              )}
            </div>
          </div>

          {sortedPolicies.length === 0 ? (
            <NoResults onClearFilters={handleClearFilters} />
          ) : view === 'table' ? (
            <PolicyResultsTable
              policies={visiblePolicies}
              onPolicyClick={handlePolicyClick}
              sort={effectiveSort}
              onSortChange={handleSortChange}
              selectedCompareIds={selectedCompareIds}
              compareLimit={compareLimit}
              onToggleCompare={handleToggleCompare}
            />
          ) : view === 'cards' ? (
            <PolicyCardsView policies={visiblePolicies} onPolicyClick={handlePolicyClick} />
          ) : (
            <PolicyTimelineView policies={sortedPolicies} onPolicyClick={handlePolicyClick} />
          )}

          {view !== 'timeline' && visiblePolicies.length < sortedPolicies.length && (
            <div className="meta flex flex-wrap items-baseline gap-x-6 gap-y-2 pt-6 text-muted-foreground">
              <span>
                <span className="text-foreground">{formatCount(visiblePolicies.length, t)}</span>{' '}
                {t.browser.of}{' '}
                <span className="text-foreground">{formatCount(sortedPolicies.length, t)}</span>{' '}
                {t.browser.shown}
              </span>
              <button
                type="button"
                onClick={() => setPaging({ list: sortedPolicies, limit: limit + pageSize })}
                className="text-accent underline-offset-4 hover:underline"
              >
                {t.browser.showMore(Math.min(pageSize, sortedPolicies.length - visiblePolicies.length))}
              </button>
            </div>
          )}
        </section>

        <BrowseIndexes
          countryCounts={filterOptions.countryCounts}
          typeCounts={filterOptions.typeCounts}
        />
      </div>

      <PolicyDetail
        policy={selectedPolicy}
        index={policyIndex}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />

      <CommandPalette policies={policyIndex} />

      <CompareTray
        policies={selectedComparePolicies}
        limit={compareLimit}
        onRemove={handleRemoveCompare}
        onClear={() => setSelectedCompareIds([])}
      />
    </>
  );
}

// From lg up, the catalog opens with the atlas's choice: which countries are
// listed, and the way back to all of them. Below lg the filter line says it.
function CatalogHeading({
  selected,
  onShowAll,
}: {
  selected: Country[];
  onShowAll: () => void;
}) {
  const t = useT();
  const place = new Intl.ListFormat(t.locale, { type: 'conjunction' }).format(
    selected.map((country) => t.labels.country[country] ?? country)
  );

  return (
    <div className="mb-6 hidden border-t border-foreground pt-6 lg:block">
      <h2 className="text-[2rem] text-foreground">
        {selected.length > 0 ? t.atlas.selection.heading(place) : t.atlas.selection.allHeading}
      </h2>
      {selected.length > 0 && (
        <p className="mt-2 text-[0.9375rem] text-muted-foreground">
          {t.atlas.selection.only(place)}{' '}
          <button
            type="button"
            onClick={onShowAll}
            className="text-accent underline-offset-4 hover:underline"
          >
            {t.atlas.selection.back}
          </button>
          {selected.length === 1 && (
            <>
              <span aria-hidden> · </span>
              <Link
                href={localizeHref(t.lang, `/countries/${selected[0]}`)}
                className="text-foreground underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
              >
                {t.atlas.selection.countryPage(t.labels.country[selected[0]])}
              </Link>
            </>
          )}
        </p>
      )}
    </div>
  );
}

function UrlSync(props: Parameters<typeof useUrlSync>[0]) {
  useUrlSync(props);
  return null;
}

function NoResults({ onClearFilters }: { onClearFilters: () => void }) {
  const t = useT();
  return (
    <div className="py-16">
      <p className="font-display text-[1.75rem] text-foreground">{t.browser.noResults}</p>
      <p className="mt-2 max-w-[60ch] text-muted-foreground">{t.browser.noResultsHint}</p>
      <button
        type="button"
        onClick={onClearFilters}
        className="mt-6 text-sm font-medium text-accent underline-offset-4 hover:underline"
      >
        {t.browser.clearFilters}
      </button>
    </div>
  );
}

function BrowseIndexes({
  countryCounts,
  typeCounts,
}: {
  countryCounts: Map<string, number>;
  typeCounts: Map<string, number>;
}) {
  const t = useT();
  const { labels } = t;
  const countries = (Object.keys(labels.country) as Country[])
    .filter((country) => (countryCounts.get(country) || 0) > 0)
    .sort((a, b) => labels.country[a].localeCompare(labels.country[b], t.lang));
  const types = (Object.keys(labels.policyType) as PolicyType[])
    .filter((type) => (typeCounts.get(type) || 0) > 0)
    .sort((a, b) => labels.policyType[a].localeCompare(labels.policyType[b], t.lang));

  return (
    <div className="mt-24 grid gap-12 lg:grid-cols-2">
      <IndexList
        title={t.browser.byTopic}
        id="browse-by-topic"
        items={types.map((type) => ({
          href: localizeHref(t.lang, `/topics/${type}`),
          label: labels.policyType[type],
          count: typeCounts.get(type) ?? 0,
        }))}
      />
      <IndexList
        title={t.browser.byCountry}
        id="browse-by-country"
        items={countries.map((country) => ({
          href: localizeHref(t.lang, `/countries/${country}`),
          label: labels.country[country],
          count: countryCounts.get(country) ?? 0,
        }))}
      />
    </div>
  );
}

function IndexList({
  title,
  id,
  items,
}: {
  title: string;
  /** Anchor the hero's country count links to. */
  id: string;
  items: Array<{ href: string; label: string; count: number }>;
}) {
  return (
    <nav aria-label={title} id={id} className="scroll-mt-6">
      <h2 className="text-[1.75rem] text-foreground">{title}</h2>
      <ul className="mt-4 border-t border-border sm:columns-2 sm:gap-x-8">
        {items.map((item) => (
          <li key={item.href} className="break-inside-avoid border-b border-border">
            <Link
              href={item.href}
              className="group flex items-baseline justify-between gap-4 py-2.5 text-[0.9375rem] text-foreground transition-colors duration-150 ease-out hover:text-accent"
            >
              {item.label}
              <span className="meta text-muted-foreground">{item.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function sortPolicies(policies: PolicyIndexEntry[], sort: PolicySortState, t: Dictionary) {
  if (sort.key === 'relevance') {
    return policies;
  }

  const direction = sort.direction === 'asc' ? 1 : -1;

  return [...policies].sort((a, b) => {
    const primary = compareBySortKey(a, b, sort.key, t) * direction;
    if (primary !== 0) {
      return primary;
    }

    const evidenceTie = evidenceRank(b) - evidenceRank(a);
    if (evidenceTie !== 0) {
      return evidenceTie;
    }

    const studyTie = (b.studyCount ?? -1) - (a.studyCount ?? -1);
    if (studyTie !== 0) {
      return studyTie;
    }

    return b.yearStart - a.yearStart;
  });
}

function compareBySortKey(
  a: PolicyIndexEntry,
  b: PolicyIndexEntry,
  key: PolicySortState['key'],
  t: Dictionary
) {
  switch (key) {
    case 'name':
      return a.name.localeCompare(b.name, t.lang);
    case 'country':
      return t.labels.country[a.country].localeCompare(t.labels.country[b.country], t.lang);
    case 'year':
      return a.yearStart - b.yearStart;
    case 'evidence':
      return evidenceRank(a) - evidenceRank(b);
    case 'studies':
      return (a.studyCount ?? -1) - (b.studyCount ?? -1);
    case 'relevance':
    default:
      return 0;
  }
}


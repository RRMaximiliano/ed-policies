import Link from 'next/link';
import { CountryMap } from '@/components/layout/CountryMap';
import { formatCount, formatDate } from '@/lib/format';
import { useT } from '@/i18n/context';
import { localizeHref } from '@/i18n/paths';

interface HeroProps {
  totalPolicies: number;
  countryCounts: Map<string, number>;
  countryCount: number;
  activeCount: number;
  evaluatedCount: number;
  updated: string | null;
  /** Filters the table to active policies. */
  onShowActive: () => void;
  /** Filters the table to policies with at least one evaluation study. */
  onShowEvaluated: () => void;
}

const countLink =
  'whitespace-nowrap [letter-spacing:inherit] [text-transform:inherit] underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent';

// The links on the "Updated" line under the counts.
const lineLink = 'underline underline-offset-4 hover:text-accent';

export function Hero({
  totalPolicies,
  countryCounts,
  countryCount,
  activeCount,
  evaluatedCount,
  updated,
  onShowActive,
  onShowEvaluated,
}: HeroProps) {
  const t = useT();
  const count = (n: number) => formatCount(n, t);
  return (
    // One grid, two arrangements. Below lg the map sits small beside the counts
    // (its legend hidden), so the first rows of the catalog reach a phone's first
    // screen; at lg the map takes the right column at full size.
    <section className="shell-wide grid grid-cols-[minmax(0,1fr)_6rem] gap-x-6 pb-6 pt-6 [grid-template-areas:'title_title'_'lede_lede'_'stats_map'_'updated_updated'] sm:pb-12 sm:pt-14 md:pb-16 md:pt-24 lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[1fr_auto_auto_auto] lg:gap-x-16 lg:[grid-template-areas:'title_map'_'lede_map'_'stats_map'_'updated_map']">
      <h1 className="max-w-[18ch] self-end text-[2rem] sm:text-[clamp(2.5rem,6.5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] text-foreground [grid-area:title]">
        {t.hero.title}
      </h1>
      <p className="mt-4 max-w-[60ch] text-muted-foreground [grid-area:lede] sm:mt-6 sm:text-lg">
        {t.hero.lede(count(totalPolicies), countryCount)}
      </p>
      <p className="meta mt-6 grid grid-cols-1 gap-y-1 self-center text-[0.8125rem] text-muted-foreground [grid-area:stats] sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-3 lg:self-auto">
        <span className="whitespace-nowrap">
          <span className="text-foreground">{count(totalPolicies)}</span> {t.hero.policies}
        </span>
        <Separator />
        <a href="#browse-by-country" className={countLink}>
          <span className="text-foreground">{countryCount}</span> {t.hero.countries}
        </a>
        <Separator />
        <button type="button" onClick={onShowActive} className={`text-left ${countLink}`}>
          <span className="text-foreground">{count(activeCount)}</span> {t.hero.active}
        </button>
        <Separator />
        <button type="button" onClick={onShowEvaluated} className={`text-left ${countLink}`}>
          <span className="text-foreground">{count(evaluatedCount)}</span> {t.hero.withStudies}
        </button>
      </p>
      {updated && (
        <p className="mt-3 text-[0.8125rem] text-muted-foreground [grid-area:updated]">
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
      <div className="mt-6 w-full self-center [grid-area:map] sm:mt-8 lg:mt-0 lg:max-w-[22rem] lg:self-end lg:justify-self-end">
        <CountryMap countryCounts={countryCounts} />
      </div>
    </section>
  );
}

function Separator() {
  return (
    <span aria-hidden className="hidden sm:inline">
      ·
    </span>
  );
}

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
    <section className="shell-wide grid gap-10 pb-12 pt-14 md:pb-16 md:pt-24 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16">
      <div>
        <h1 className="max-w-[18ch] text-[clamp(2.5rem,6.5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground">
          {t.hero.lede(count(totalPolicies), countryCount)}
        </p>
        <p className="meta mt-8 grid grid-cols-2 gap-y-1 text-[0.8125rem] text-muted-foreground sm:flex sm:flex-wrap sm:gap-x-3">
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
          <p className="mt-3 text-[0.8125rem] text-muted-foreground">
            {t.hero.updated(formatDate(updated, t))}{' '}
            <Link
              href={localizeHref(t.lang, '/about#how-entries-are-checked')}
              className="underline underline-offset-4 hover:text-accent"
            >
              {t.hero.howChecked}
            </Link>
          </p>
        )}
      </div>
      <div className="w-full max-w-[22rem] justify-self-center lg:justify-self-end">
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

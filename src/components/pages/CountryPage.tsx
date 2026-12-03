import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalogFor } from '@/data/catalog';
import { colonialCountFor } from '@/data/colonial';
import { COUNTRY_LABELS, Country } from '@/types/policy';
import { studyCount } from '@/lib/format';
import { PolicyIndexList } from '@/components/policy/PolicyIndexList';
import { BackLink, CountsLine } from '@/components/layout/IndexHeader';
import { getDictionary } from '@/i18n/dictionaries';
import { absoluteUrl, alternates } from '@/i18n/metadata';
import { localizeHref, type Lang } from '@/i18n/paths';

// /countries/<country> and /es/countries/<country>.

const countrySlugs = Object.keys(COUNTRY_LABELS) as Country[];

export function countryParams() {
  return countrySlugs.map((country) => ({ country }));
}

function isCountry(slug: string): slug is Country {
  return (countrySlugs as string[]).includes(slug);
}

export function countryMetadata(lang: Lang, country: string): Metadata {
  if (!isCountry(country)) return {};
  const t = getDictionary(lang);
  const label = t.labels.country[country];
  const count = catalogFor(lang).filter((p) => p.country === country).length;
  const description = t.countryPage.metaDescription(count, label);
  const path = `/countries/${country}`;
  return {
    title: t.meta.title(t.countryPage.metaTitle(label), t.site.name),
    description,
    alternates: alternates(lang, path),
    openGraph: {
      title: t.countryPage.metaTitle(label),
      description,
      type: 'website',
      url: absoluteUrl(lang, path),
      locale: t.ogLocale,
    },
  };
}

export function CountryPage({ lang, country }: { lang: Lang; country: string }) {
  if (!isCountry(country)) notFound();
  const t = getDictionary(lang);
  const label = t.labels.country[country];

  const policies = catalogFor(lang)
    .filter((p) => p.country === country)
    .sort((a, b) => b.yearStart - a.yearStart);

  const evaluatedCount = policies.filter((p) => (studyCount(p) ?? 0) > 0).length;
  const activeCount = policies.filter((p) => p.isActive).length;
  const colonialCount = colonialCountFor(country);

  return (
    <div className="shell-article pt-8 md:pt-10">
      <BackLink lang={lang} label={t.common.allPolicies} />
      <h1 className="mt-10 text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
        {label}
      </h1>
      <p className="mt-5 max-w-[65ch] text-lg text-muted-foreground">{t.countryPage.lede(label)}</p>
      <CountsLine
        items={[
          [policies.length, t.countryPage.policies(policies.length)],
          [evaluatedCount, t.countryPage.evaluated],
          [activeCount, t.countryPage.active],
        ]}
      />

      <div className="mt-12">
        {policies.length === 0 ? (
          <div className="border-t border-border pt-6">
            <h2 className="text-[1.75rem] text-foreground">{t.countryPage.empty}</h2>
            <p className="mt-2 max-w-[65ch] text-muted-foreground">{t.countryPage.emptyBody(label)}</p>
            <Link
              href={localizeHref(lang, '/contribute')}
              className="mt-4 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              {t.common.contributePolicy}
            </Link>
          </div>
        ) : (
          <PolicyIndexList policies={policies} t={t} showCountry={false} />
        )}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        {t.countryPage.openInBrowser.before}
        <Link
          href={localizeHref(lang, `/?countries=${country}`)}
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          {t.countryPage.openInBrowser.link(label)}
        </Link>
        {t.countryPage.openInBrowser.after}
      </p>
      {colonialCount > 0 && (
        <p className="mt-2 text-sm">
          <Link
            href={localizeHref(lang, `/colonial#country-${country}`)}
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            {t.countryPage.colonial(colonialCount)}
          </Link>
        </p>
      )}
    </div>
  );
}

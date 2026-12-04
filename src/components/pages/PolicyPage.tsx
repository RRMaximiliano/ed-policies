import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalogFor, policyFor } from '@/data/catalog';
import { PolicyView } from '@/types/policy';
import { PolicyRecord } from '@/components/policy/PolicyRecord';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { evidenceDisplay } from '@/lib/evidence';
import { PolicyIndexList } from '@/components/policy/PolicyIndexList';
import { distinctNameLocal, formatPlace, formatYears, studyCount } from '@/lib/format';
import { relatedPolicies } from '@/lib/related';
import { getDictionary, type FullDictionary } from '@/i18n/dictionaries';
import { absoluteUrl, alternates } from '@/i18n/metadata';
import { localizeHref, type Lang } from '@/i18n/paths';
import { ArrowRight } from 'lucide-react';

// /policies/<id> and /es/policies/<id>. The route files in app/(en) and app/(es)
// pass their language; everything else is shared.

export function policyParams() {
  return catalogFor('en').map((policy) => ({ id: policy.id }));
}

export function policyMetadata(lang: Lang, id: string): Metadata {
  const policy = policyFor(lang, id);
  if (!policy) return {};
  const t = getDictionary(lang);
  const path = `/policies/${policy.id}`;
  const title = t.meta.policyTitle(policy.name, formatPlace(t.labels.country[policy.country], policy.jurisdiction));
  return {
    title: t.meta.title(title, t.site.name),
    description: policy.summaryShort,
    alternates: alternates(lang, path),
    openGraph: {
      title,
      description: policy.summaryShort,
      type: 'article',
      url: absoluteUrl(lang, path),
      locale: t.ogLocale,
    },
  };
}

export function PolicyPage({ lang, id }: { lang: Lang; id: string }) {
  const policy = policyFor(lang, id);
  if (!policy) notFound();
  const t = getDictionary(lang);
  const href = (path: string) => localizeHref(lang, path);

  const related = relatedPolicies(policy, catalogFor(lang));

  const studies = studyCount(policy);
  const country = t.labels.country[policy.country];
  const place = formatPlace(country, policy.jurisdiction);
  const isLegislation = policy.instrument?.type === 'law' || policy.instrument?.type === 'decree';
  const common = {
    '@context': 'https://schema.org',
    name: policy.name,
    alternateName: distinctNameLocal(policy),
    description: policy.summaryShort,
    inLanguage: policy.untranslated ? 'en' : lang,
    url: absoluteUrl(lang, `/policies/${policy.id}`),
    isBasedOn: policy.sources?.map((source) => source.url),
  };
  const jsonLd = isLegislation
    ? {
        ...common,
        '@type': 'Legislation',
        legislationIdentifier: policy.instrument?.reference,
        legislationJurisdiction: place,
        legislationType: policy.instrument && t.labels.instrument[policy.instrument.type],
      }
    : {
        ...common,
        '@type': 'GovernmentService',
        serviceType: t.policyPage.serviceType,
        areaServed: place,
        provider: {
          '@type': 'GovernmentOrganization',
          name: t.policyPage.government(policy.jurisdiction ?? country),
        },
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="shell-wide pt-8 md:pt-10 xl:grid xl:grid-cols-[minmax(0,1fr)_18rem] xl:gap-16">
        <div className="min-w-0">
          <nav aria-label={t.policyPage.breadcrumb} className="meta mb-10 text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href={href('/')} className="transition-colors duration-150 ease-out hover:text-foreground">
                  {t.common.allPolicies}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href={href(`/countries/${policy.country}`)}
                  className="transition-colors duration-150 ease-out hover:text-foreground"
                >
                  {country}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-foreground">
                {policy.acronym || policy.name}
              </li>
            </ol>
          </nav>

          <article>
            <PolicyRecord
              policy={policy}
              t={t}
              relatedName={
                policy.entryType === 'listed' && policy.relatedDocumented
                  ? policyFor(lang, policy.relatedDocumented)?.name
                  : undefined
              }
              headingLevel="h1"
              taxonomyClassName="xl:hidden"
            />
          </article>

          <PolicyActions policy={policy} t={t} className="mt-10 xl:hidden" />

          {related.length > 0 && (
            <section className="mt-20">
              <h2 className="mb-6 text-[1.75rem] text-foreground">{t.policyPage.related}</h2>
              <PolicyIndexList policies={related} t={t} headingLevel="h3" />
            </section>
          )}

          {policy.entryType === 'documented' && (
            <p className="mt-10 max-w-[65ch] text-sm text-muted-foreground">
              {t.policyPage.reportError.before}
              <Link href={href('/contribute')} className="text-accent underline-offset-4 hover:underline">
                {t.policyPage.reportError.link}
              </Link>
              {t.policyPage.reportError.after}
            </p>
          )}
        </div>

        {/* Facts rail: xl only; below xl the same information lives inside the
            record header, the in-record taxonomy block, and the actions row. */}
        <aside className="hidden pt-14 xl:block">
          <div className="sticky top-24">
            <dl className="border-t border-border">
              <FactRow label={t.policyPage.country} value={country} />
              {policy.jurisdiction && (
                <FactRow label={t.policyPage.jurisdiction} value={policy.jurisdiction} />
              )}
              <FactRow label={t.policyPage.layer} value={t.labels.layer[policy.layer]} />
              {policy.instrument && (
                <FactRow label={t.policyPage.instrument} value={t.labels.instrument[policy.instrument.type]} />
              )}
              <FactRow label={t.policyPage.years} value={formatYears(policy, t)} />
              <FactRow label={t.policyPage.status} value={t.labels.status[policy.implementationStatus]} />
              <FactRow
                label={t.policyPage.evidence}
                value={<EvidenceMeter quality={evidenceDisplay(policy)} t={t} />}
              />
              {studies !== null && <FactRow label={t.policyPage.studies} value={String(studies)} />}
            </dl>

            <h2 className="meta mt-8 text-muted-foreground">{t.policyPage.categories}</h2>
            <p className="mt-2 text-sm">
              {policy.policyTypes.map((type, idx) => (
                <span key={type}>
                  {idx > 0 && ', '}
                  <Link
                    href={href(`/topics/${type}`)}
                    className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
                  >
                    {t.labels.policyType[type]}
                  </Link>
                </span>
              ))}
            </p>

            <h2 className="meta mt-6 text-muted-foreground">{t.policyPage.populations}</h2>
            <p className="mt-2 text-sm text-foreground">
              {policy.affectedPopulations.map((pop) => t.labels.population[pop]).join(', ')}
            </p>

            <PolicyActions policy={policy} t={t} className="mt-8 border-t border-border pt-6" />
          </div>
        </aside>
      </div>
    </>
  );
}

function PolicyActions({ policy, t, className = '' }: { policy: PolicyView; t: FullDictionary; className?: string }) {
  return (
    <div className={`flex flex-col items-start gap-3 text-sm ${className}`}>
      <Link
        href={localizeHref(t.lang, `/compare?policies=${policy.id}`)}
        className="inline-flex items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline"
      >
        {t.policyPage.compare}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </Link>
      <Link
        href={localizeHref(t.lang, `/countries/${policy.country}`)}
        className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
      >
        {t.policyPage.allInCountry(t.labels.country[policy.country])}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </Link>
    </div>
  );
}

function FactRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border py-2.5">
      <dt className="meta text-muted-foreground">{label}</dt>
      <dd className="meta text-right text-foreground">{value}</dd>
    </div>
  );
}

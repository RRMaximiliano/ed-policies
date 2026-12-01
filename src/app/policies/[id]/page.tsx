import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allPolicies, policyById } from '@/data/catalog';
import {
  AFFECTED_POPULATION_LABELS,
  COUNTRY_LABELS,
  IMPLEMENTATION_STATUS_LABELS,
  INSTRUMENT_TYPE_LABELS,
  POLICY_TYPE_LABELS,
  Policy,
} from '@/types/policy';
import { PolicyRecord } from '@/components/policy/PolicyRecord';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { PolicyIndexList } from '@/components/policy/PolicyIndexList';
import { formatPlace, formatYears, studyCount } from '@/lib/format';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import { ArrowRight } from 'lucide-react';

export const dynamicParams = false;

export function generateStaticParams() {
  return allPolicies.map((policy) => ({ id: policy.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const policy = allPolicies.find((p) => p.id === id);
  if (!policy) return {};

  const title = `${policy.name} (${formatPlace(COUNTRY_LABELS[policy.country], policy.jurisdiction)})`;
  return {
    title: `${title} | ${SITE_NAME}`,
    description: policy.summaryShort,
    openGraph: {
      title,
      description: policy.summaryShort,
      type: 'article',
      url: `${SITE_URL}/policies/${policy.id}`,
    },
  };
}

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const policy = allPolicies.find((p) => p.id === id);
  if (!policy) notFound();

  // Related: same instrument first (other countries preferred for contrast),
  // then same country. Max 4.
  const primaryType = policy.policyTypes[0];
  const sameType = allPolicies.filter(
    (p) => p.id !== policy.id && p.policyTypes.includes(primaryType)
  );
  const related = [
    ...sameType.filter((p) => p.country !== policy.country),
    ...sameType.filter((p) => p.country === policy.country),
    ...allPolicies.filter(
      (p) =>
        p.id !== policy.id &&
        p.country === policy.country &&
        !p.policyTypes.includes(primaryType)
    ),
  ]
    .filter((p, i, arr) => arr.findIndex((q) => q.id === p.id) === i)
    .slice(0, 4);

  const studies = studyCount(policy);
  const place = formatPlace(COUNTRY_LABELS[policy.country], policy.jurisdiction);
  const isLegislation = policy.instrument?.type === 'law' || policy.instrument?.type === 'decree';
  const common = {
    '@context': 'https://schema.org',
    name: policy.name,
    alternateName: policy.nameLocal,
    description: policy.summaryShort,
    url: `${SITE_URL}/policies/${policy.id}`,
    isBasedOn: policy.sources?.map((source) => source.url),
  };
  const jsonLd = isLegislation
    ? {
        ...common,
        '@type': 'Legislation',
        legislationIdentifier: policy.instrument?.reference,
        legislationJurisdiction: place,
        legislationType: policy.instrument && INSTRUMENT_TYPE_LABELS[policy.instrument.type],
      }
    : {
        ...common,
        '@type': 'GovernmentService',
        serviceType: 'Education policy',
        areaServed: place,
        provider: {
          '@type': 'GovernmentOrganization',
          name: `Government of ${policy.jurisdiction ?? COUNTRY_LABELS[policy.country]}`,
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
          <nav aria-label="Breadcrumb" className="meta mb-10 text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/" className="transition-colors duration-150 ease-out hover:text-foreground">
                  All policies
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href={`/countries/${policy.country}`}
                  className="transition-colors duration-150 ease-out hover:text-foreground"
                >
                  {COUNTRY_LABELS[policy.country]}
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
              relatedName={
                policy.entryType === 'listed' && policy.relatedDocumented
                  ? policyById.get(policy.relatedDocumented)?.name
                  : undefined
              }
              headingLevel="h1"
              taxonomyClassName="xl:hidden"
            />
          </article>

          <PolicyActions policy={policy} className="mt-10 xl:hidden" />

          {related.length > 0 && (
            <section className="mt-20">
              <h2 className="mb-6 text-[1.75rem] text-foreground">Related policies</h2>
              <PolicyIndexList policies={related} headingLevel="h3" />
            </section>
          )}

          {policy.entryType === 'documented' && (
            <p className="mt-10 max-w-[65ch] text-sm text-muted-foreground">
              Found an error, or an evaluation study we missed? See the{' '}
              <Link href="/contribute" className="text-accent underline-offset-4 hover:underline">
                contribution guide
              </Link>
              .
            </p>
          )}
        </div>

        {/* Facts rail: xl only; below xl the same information lives inside the
            record header, the in-record taxonomy block, and the actions row. */}
        <aside className="hidden pt-14 xl:block">
          <div className="sticky top-24">
            <dl className="border-t border-border">
              <FactRow label="Country" value={COUNTRY_LABELS[policy.country]} />
              {policy.jurisdiction && (
                <FactRow label="Jurisdiction" value={policy.jurisdiction} />
              )}
              {policy.instrument && (
                <FactRow label="Instrument" value={INSTRUMENT_TYPE_LABELS[policy.instrument.type]} />
              )}
              <FactRow label="Years" value={formatYears(policy)} />
              <FactRow
                label="Status"
                value={IMPLEMENTATION_STATUS_LABELS[policy.implementationStatus]}
              />
              <FactRow
                label="Evidence"
                value={<EvidenceMeter quality={policy.evidenceQuality} />}
              />
              {studies !== null && <FactRow label="Studies" value={String(studies)} />}
            </dl>

            <h2 className="meta mt-8 text-muted-foreground">Categories</h2>
            <p className="mt-2 text-sm">
              {policy.policyTypes.map((type, idx) => (
                <span key={type}>
                  {idx > 0 && ', '}
                  <Link
                    href={`/topics/${type}`}
                    className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
                  >
                    {POLICY_TYPE_LABELS[type]}
                  </Link>
                </span>
              ))}
            </p>

            <h2 className="meta mt-6 text-muted-foreground">Target populations</h2>
            <p className="mt-2 text-sm text-foreground">
              {policy.affectedPopulations.map((pop) => AFFECTED_POPULATION_LABELS[pop]).join(', ')}
            </p>

            <PolicyActions policy={policy} className="mt-8 border-t border-border pt-6" />
          </div>
        </aside>
      </div>
    </>
  );
}

function PolicyActions({ policy, className = '' }: { policy: Policy; className?: string }) {
  return (
    <div className={`flex flex-col items-start gap-3 text-sm ${className}`}>
      <Link
        href={`/compare?policies=${policy.id}`}
        className="inline-flex items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline"
      >
        Compare with other policies
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </Link>
      <Link
        href={`/countries/${policy.country}`}
        className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
      >
        All policies in {COUNTRY_LABELS[policy.country]}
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

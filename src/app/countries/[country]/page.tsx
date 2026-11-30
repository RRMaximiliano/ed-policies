import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import policiesData from '@/data/policies.json';
import {
  COUNTRY_LABELS,
  Country,
  Policy,
} from '@/types/policy';
import { PolicyIndexList } from '@/components/policy/PolicyIndexList';
import { BackLink, CountsLine } from '@/components/layout/IndexHeader';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const allPolicies = policiesData as Policy[];
const countrySlugs = Object.keys(COUNTRY_LABELS) as Country[];

export const dynamicParams = false;

export function generateStaticParams() {
  return countrySlugs.map((country) => ({ country }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const label = COUNTRY_LABELS[country as Country];
  if (!label) return {};

  const count = allPolicies.filter((p) => p.country === country).length;
  const description = `${count} education ${count === 1 ? 'policy' : 'policies'} from ${label}: programs, implementation details, and evaluation evidence where research exists.`;
  return {
    title: `Education policies in ${label} | ${SITE_NAME}`,
    description,
    openGraph: {
      title: `Education policies in ${label}`,
      description,
      type: 'website',
      url: `${SITE_URL}/countries/${country}`,
    },
  };
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  const slug = country as Country;
  const label = COUNTRY_LABELS[slug];
  if (!label) notFound();

  const policies = allPolicies
    .filter((p) => p.country === slug)
    .sort((a, b) => b.yearStart - a.yearStart);

  const evaluatedCount = policies.filter((p) => (p.evaluations?.length ?? 0) > 0).length;
  const activeCount = policies.filter((p) => p.isActive).length;

  return (
    <div className="shell-article pt-8 md:pt-10">
      <BackLink />
      <h1 className="mt-10 text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
        {label}
      </h1>
      <p className="mt-5 max-w-[65ch] text-lg text-muted-foreground">
        {policies.length} education {policies.length === 1 ? 'policy' : 'policies'} cataloged
        for {label}, from national programs to local pilots, whether or not they have been
        evaluated.
      </p>
      <CountsLine
        items={[
          [policies.length, policies.length === 1 ? 'Policy' : 'Policies'],
          [evaluatedCount, 'Evaluated'],
          [activeCount, 'Active'],
        ]}
      />

      <div className="mt-12">
        {policies.length === 0 ? (
          <div className="border-t border-border pt-6">
            <h2 className="text-[1.75rem] text-foreground">No policies cataloged yet</h2>
            <p className="mt-2 max-w-[65ch] text-muted-foreground">
              We have not documented any education policies for {label} yet. Know one that
              belongs here? Help us complete the catalog.
            </p>
            <Link
              href="/contribute"
              className="mt-4 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Contribute a policy
            </Link>
          </div>
        ) : (
          <PolicyIndexList policies={policies} showCountry={false} />
        )}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        Want to filter by type, population, or evidence?{' '}
        <Link
          href={`/?countries=${slug}`}
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Open {label} in the policy browser
        </Link>
        .
      </p>
    </div>
  );
}

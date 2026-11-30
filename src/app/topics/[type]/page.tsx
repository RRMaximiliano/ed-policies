import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import policiesData from '@/data/policies.json';
import { POLICY_TYPE_LABELS, Policy, PolicyType } from '@/types/policy';
import { TOPIC_DESCRIPTIONS } from '@/data/topics';
import { PolicyIndexList } from '@/components/policy/PolicyIndexList';
import { BackLink, CountsLine } from '@/components/layout/IndexHeader';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const allPolicies = policiesData as Policy[];
const typeSlugs = Object.keys(POLICY_TYPE_LABELS) as PolicyType[];

export const dynamicParams = false;

export function generateStaticParams() {
  return typeSlugs.map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  const label = POLICY_TYPE_LABELS[type as PolicyType];
  if (!label) return {};

  const count = allPolicies.filter((p) => p.policyTypes.includes(type as PolicyType)).length;
  const description = `${count} ${label.toLowerCase()} ${count === 1 ? 'policy' : 'policies'} across Latin America and the Caribbean, with evaluation evidence where research exists.`;
  return {
    title: `${label} policies in Latin America | ${SITE_NAME}`,
    description,
    openGraph: {
      title: `${label} policies in Latin America`,
      description,
      type: 'website',
      url: `${SITE_URL}/topics/${type}`,
    },
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const slug = type as PolicyType;
  const label = POLICY_TYPE_LABELS[slug];
  if (!label) notFound();

  const policies = allPolicies
    .filter((p) => p.policyTypes.includes(slug))
    .sort((a, b) => a.yearStart - b.yearStart);

  const countries = new Set(policies.map((p) => p.country));

  return (
    <div className="shell-article pt-8 md:pt-10">
      <BackLink />
      <h1 className="mt-10 text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
        {label}
      </h1>
      <p className="mt-5 max-w-[65ch] text-lg text-muted-foreground">{TOPIC_DESCRIPTIONS[slug]}</p>
      <CountsLine
        items={[
          [policies.length, policies.length === 1 ? 'Policy' : 'Policies'],
          [countries.size, countries.size === 1 ? 'Country' : 'Countries'],
        ]}
      />
      <p className="mt-2 text-sm text-muted-foreground">Listed oldest first.</p>

      <div className="mt-12">
        {policies.length === 0 ? (
          <div className="border-t border-border pt-6">
            <h2 className="text-[1.75rem] text-foreground">No policies cataloged yet</h2>
            <p className="mt-2 max-w-[65ch] text-muted-foreground">
              We have not documented any {label.toLowerCase()} policies yet. Know one that
              belongs here?
            </p>
            <Link
              href="/contribute"
              className="mt-4 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Contribute a policy
            </Link>
          </div>
        ) : (
          <PolicyIndexList policies={policies} />
        )}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        Want to combine this with country or evidence filters?{' '}
        <Link
          href={`/?types=${slug}`}
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          Open {label.toLowerCase()} in the policy browser
        </Link>
        .
      </p>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalogFor } from '@/data/catalog';
import { POLICY_TYPE_LABELS, PolicyType } from '@/types/policy';
import { PolicyIndexList } from '@/components/policy/PolicyIndexList';
import { BackLink, CountsLine } from '@/components/layout/IndexHeader';
import { getDictionary } from '@/i18n/dictionaries';
import { absoluteUrl, alternates } from '@/i18n/metadata';
import { localizeHref, type Lang } from '@/i18n/paths';

// /topics/<type> and /es/topics/<type>. The one-paragraph description of each
// topic lives in the dictionary (topicPage.descriptions).

const typeSlugs = Object.keys(POLICY_TYPE_LABELS) as PolicyType[];

export function topicParams() {
  return typeSlugs.map((type) => ({ type }));
}

function isTopic(slug: string): slug is PolicyType {
  return (typeSlugs as string[]).includes(slug);
}

export function topicMetadata(lang: Lang, type: string): Metadata {
  if (!isTopic(type)) return {};
  const t = getDictionary(lang);
  const label = t.labels.policyType[type];
  const count = catalogFor(lang).filter((p) => p.policyTypes.includes(type)).length;
  const description = t.topicPage.metaDescription(count, label);
  const path = `/topics/${type}`;
  return {
    title: t.meta.title(t.topicPage.metaTitle(label), t.site.name),
    description,
    alternates: alternates(lang, path),
    openGraph: {
      title: t.topicPage.metaTitle(label),
      description,
      type: 'website',
      url: absoluteUrl(lang, path),
      locale: t.ogLocale,
    },
  };
}

export function TopicPage({ lang, type }: { lang: Lang; type: string }) {
  if (!isTopic(type)) notFound();
  const t = getDictionary(lang);
  const label = t.labels.policyType[type];

  const policies = catalogFor(lang)
    .filter((p) => p.policyTypes.includes(type))
    .sort((a, b) => a.yearStart - b.yearStart);

  const countries = new Set(policies.map((p) => p.country));

  return (
    <div className="shell-article pt-8 md:pt-10">
      <BackLink lang={lang} label={t.common.allPolicies} />
      <h1 className="mt-10 text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
        {label}
      </h1>
      <p className="mt-5 max-w-[65ch] text-lg text-muted-foreground">{t.topicPage.descriptions[type]}</p>
      <CountsLine
        items={[
          [policies.length, t.topicPage.policies(policies.length)],
          [countries.size, t.topicPage.countries(countries.size)],
        ]}
      />
      <p className="mt-2 text-sm text-muted-foreground">{t.topicPage.order}</p>

      <div className="mt-12">
        {policies.length === 0 ? (
          <div className="border-t border-border pt-6">
            <h2 className="text-[1.75rem] text-foreground">{t.topicPage.empty}</h2>
            <p className="mt-2 max-w-[65ch] text-muted-foreground">{t.topicPage.emptyBody(label)}</p>
            <Link
              href={localizeHref(lang, '/contribute')}
              className="mt-4 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              {t.common.contributePolicy}
            </Link>
          </div>
        ) : (
          <PolicyIndexList policies={policies} t={t} />
        )}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        {t.topicPage.openInBrowser.before}
        <Link
          href={localizeHref(lang, `/?types=${type}`)}
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          {t.topicPage.openInBrowser.link}
        </Link>
        {t.topicPage.openInBrowser.after}
      </p>
    </div>
  );
}

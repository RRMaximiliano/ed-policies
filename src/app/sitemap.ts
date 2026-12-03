import type { MetadataRoute } from 'next';
import { allPolicies } from '@/data/catalog';
import { COUNTRY_LABELS, POLICY_TYPE_LABELS } from '@/types/policy';
import { absoluteUrl } from '@/i18n/metadata';
import { LANGS } from '@/i18n/paths';

export const dynamic = 'force-static';

type Page = { path: string; changeFrequency: 'weekly' | 'monthly'; priority: number };

// Every page in every language, each listing its alternates (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Page[] = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/compare', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/contribute', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/changes', changeFrequency: 'weekly', priority: 0.4 },
    { path: '/colonial', changeFrequency: 'monthly', priority: 0.4 },
    ...allPolicies.map((policy): Page => ({
      path: `/policies/${policy.id}`,
      changeFrequency: 'monthly',
      // A listed page is one sentence and its sources; a documented page is the full review.
      priority: policy.entryType === 'documented' ? 0.8 : 0.6,
    })),
    ...Object.keys(COUNTRY_LABELS).map((country): Page => ({
      path: `/countries/${country}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
    ...Object.keys(POLICY_TYPE_LABELS).map((type): Page => ({
      path: `/topics/${type}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ];

  return LANGS.flatMap((lang) =>
    pages.map(({ path, changeFrequency, priority }) => ({
      url: absoluteUrl(lang, path),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(LANGS.map((l) => [l, absoluteUrl(l, path)])),
      },
    }))
  );
}

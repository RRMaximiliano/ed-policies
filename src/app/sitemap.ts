import type { MetadataRoute } from 'next';
import { allPolicies } from '@/data/catalog';
import { COUNTRY_LABELS, POLICY_TYPE_LABELS } from '@/types/policy';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/compare`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_URL}/contribute`, changeFrequency: 'monthly', priority: 0.5 },
  ];

  const policyPages: MetadataRoute.Sitemap = allPolicies.map((policy) => ({
    url: `${SITE_URL}/policies/${policy.id}`,
    changeFrequency: 'monthly',
    // A listed page is one sentence and its sources; a documented page is the full review.
    priority: policy.entryType === 'documented' ? 0.8 : 0.6,
  }));

  const countryPages: MetadataRoute.Sitemap = Object.keys(COUNTRY_LABELS).map((country) => ({
    url: `${SITE_URL}/countries/${country}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const topicPages: MetadataRoute.Sitemap = Object.keys(POLICY_TYPE_LABELS).map((type) => ({
    url: `${SITE_URL}/topics/${type}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...policyPages, ...countryPages, ...topicPages];
}

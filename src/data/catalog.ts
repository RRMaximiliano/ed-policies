import type { Policy, PolicyView } from '@/types/policy';
import type { Lang } from '@/i18n/paths';
import policiesData from './policies.json';
import policiesEs from './generated/policies.es.json';

// The one place that types the JSON. Static pages and the data route handlers
// read from here. The home page reads the light index in policyIndex.ts.
export const allPolicies = policiesData as Policy[];

export const policyById = new Map(allPolicies.map((policy) => [policy.id, policy]));

// The catalog as each language's pages show it. scripts/build-policy-index.mjs
// writes the Spanish one from src/data/translations/es (npm run data).
const CATALOGS: Record<Lang, PolicyView[]> = {
  en: allPolicies,
  es: policiesEs as PolicyView[],
};

const BY_ID: Record<Lang, Map<string, PolicyView>> = {
  en: policyById,
  es: new Map(CATALOGS.es.map((policy) => [policy.id, policy])),
};

export function catalogFor(lang: Lang): PolicyView[] {
  return CATALOGS[lang];
}

export function policyFor(lang: Lang, id: string): PolicyView | undefined {
  return BY_ID[lang].get(id);
}

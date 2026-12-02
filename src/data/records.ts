import { catalogFor, policyFor } from '@/data/catalog';
import type { PolicySearchText } from '@/types/policy';
import type { Lang } from '@/i18n/paths';

// What the /data route handlers serve, per language: /data/policies/<id>.json
// and /data/search-text.json in English, the same under /data/es in Spanish.

export function recordFileParams() {
  return catalogFor('en').map((policy) => ({ file: `${policy.id}.json` }));
}

export function recordResponse(lang: Lang, file: string): Response {
  const policy = file.endsWith('.json') ? policyFor(lang, file.slice(0, -'.json'.length)) : undefined;
  return policy ? Response.json(policy) : new Response('Not found', { status: 404 });
}

/** The long text the home page search matches on, keyed by policy id. */
export function searchText(lang: Lang): Record<string, PolicySearchText> {
  const text: Record<string, PolicySearchText> = {};
  for (const policy of catalogFor(lang)) {
    if (policy.entryType !== 'documented') continue;
    text[policy.id] = {
      summaryLong: policy.summaryLong,
      objectives: policy.objectives,
      impactSummary: policy.impactSummary,
    };
  }
  return text;
}

import type { PolicySearchText, PolicyView } from '@/types/policy';
import { dataPath, type Lang } from '@/i18n/paths';

// next.config.ts sets NEXT_PUBLIC_BASE_PATH to the same basePath Next applies
// to links ('/ed-policies' in production, '' in dev). fetch() does not add it.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// Each language has its own files (src/i18n/paths.ts dataPath): English under
// /data, Spanish under /data/es, written by the route handlers in src/app/data.
const recordRequests = new Map<string, Promise<PolicyView>>();
const loadedRecords = new Map<string, PolicyView>();
const searchTextRequests = new Map<Lang, Promise<Record<string, PolicySearchText>>>();

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${basePath}${path}`);
  if (!response.ok) {
    throw new Error(`${path}: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

const recordKey = (lang: Lang, id: string) => `${lang}:${id}`;

/** The full record for one policy in a language, fetched once per page load. */
export function fetchPolicyRecord(id: string, lang: Lang): Promise<PolicyView> {
  const key = recordKey(lang, id);
  let request = recordRequests.get(key);
  if (!request) {
    request = getJson<PolicyView>(dataPath(lang, `policies/${id}.json`));
    request.then((policy) => loadedRecords.set(key, policy));
    // A failed request is dropped so the next open tries again.
    request.catch(() => recordRequests.delete(key));
    recordRequests.set(key, request);
  }
  return request;
}

/** A record already fetched, so reopening it shows no loading state. */
export function loadedPolicyRecord(id: string, lang: Lang): PolicyView | undefined {
  return loadedRecords.get(recordKey(lang, id));
}

/** Long search text for documented policies in a language, keyed by id, fetched once. */
export function fetchSearchText(lang: Lang): Promise<Record<string, PolicySearchText>> {
  let request = searchTextRequests.get(lang);
  if (!request) {
    request = getJson<Record<string, PolicySearchText>>(dataPath(lang, 'search-text.json'));
    request.catch(() => searchTextRequests.delete(lang));
    searchTextRequests.set(lang, request);
  }
  return request;
}

import type { Policy, PolicySearchText } from '@/types/policy';

// next.config.ts sets NEXT_PUBLIC_BASE_PATH to the same basePath Next applies
// to links ('/ed-policies' in production, '' in dev). fetch() does not add it.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const recordRequests = new Map<string, Promise<Policy>>();
const loadedRecords = new Map<string, Policy>();
let searchTextRequest: Promise<Record<string, PolicySearchText>> | null = null;

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${basePath}${path}`);
  if (!response.ok) {
    throw new Error(`${path}: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

/** The full record for one policy, fetched once per page load. */
export function fetchPolicyRecord(id: string): Promise<Policy> {
  let request = recordRequests.get(id);
  if (!request) {
    request = getJson<Policy>(`/data/policies/${id}.json`);
    request.then((policy) => loadedRecords.set(id, policy));
    // A failed request is dropped so the next open tries again.
    request.catch(() => recordRequests.delete(id));
    recordRequests.set(id, request);
  }
  return request;
}

/** A record already fetched, so reopening it shows no loading state. */
export function loadedPolicyRecord(id: string): Policy | undefined {
  return loadedRecords.get(id);
}

/** Long search text for documented policies, keyed by id, fetched once. */
export function fetchSearchText(): Promise<Record<string, PolicySearchText>> {
  if (!searchTextRequest) {
    searchTextRequest = getJson<Record<string, PolicySearchText>>('/data/search-text.json');
    searchTextRequest.catch(() => {
      searchTextRequest = null;
    });
  }
  return searchTextRequest;
}

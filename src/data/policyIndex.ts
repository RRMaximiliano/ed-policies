import type { PolicyIndexEntry } from '@/types/policy';
import indexData from './generated/policy-index.json';

// The home page reads this light index, never the full catalog, so its bundle
// stays small as the catalog grows. scripts/build-policy-index.mjs writes it.
export const policyIndex = indexData as PolicyIndexEntry[];

export const EARLIEST_POLICY_YEAR = Math.min(...policyIndex.map((policy) => policy.yearStart));

import type { PolicyIndexEntry } from '@/types/policy';
import indexData from './generated/policy-index.json';

// The English home page reads this light index, never the full catalog, so its
// bundle stays small as the catalog grows. scripts/build-policy-index.mjs writes
// it. The Spanish one is policyIndexEs.ts; each home page imports only its own.
export const policyIndex = indexData as PolicyIndexEntry[];

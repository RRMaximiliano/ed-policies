import type { PolicyIndexEntry } from '@/types/policy';
import indexData from './generated/policy-index.es.json';

// The Spanish home page's light index: the same fields as policyIndex.ts, with
// Spanish names and summaries where a current translation exists.
export const policyIndexEs = indexData as PolicyIndexEntry[];

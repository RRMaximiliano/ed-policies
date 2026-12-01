import type { Policy } from '@/types/policy';
import policiesData from './policies.json';

// The one place that types the JSON. Static pages and the data route handlers
// read from here. The home page reads the light index in policyIndex.ts.
export const allPolicies = policiesData as Policy[];

export const policyById = new Map(allPolicies.map((policy) => [policy.id, policy]));

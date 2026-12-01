import type { Policy } from '@/types/policy';
import policiesData from './policies.json';

// The one place that types the JSON. Every page and hook reads from here.
export const allPolicies = policiesData as Policy[];

export const policyById = new Map(allPolicies.map((policy) => [policy.id, policy]));

export const EARLIEST_POLICY_YEAR = Math.min(...allPolicies.map((policy) => policy.yearStart));

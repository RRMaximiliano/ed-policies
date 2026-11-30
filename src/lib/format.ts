import { Policy } from '@/types/policy';

// "1997-2018", "2019-Present", or "2004" when the end year is unknown.
export function formatYears(policy: Pick<Policy, 'yearStart' | 'yearEnd' | 'isActive'>) {
  if (policy.isActive) return `${policy.yearStart}-Present`;
  if (policy.yearEnd) return `${policy.yearStart}-${policy.yearEnd}`;
  return String(policy.yearStart);
}

export function studyCountLabel(policy: Pick<Policy, 'evaluations'>) {
  const count = policy.evaluations?.length ?? 0;
  return `${count} ${count === 1 ? 'study' : 'studies'}`;
}

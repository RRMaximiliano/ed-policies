import { Policy } from '@/types/policy';

// "1997-2018", "2019-Present", or "2004" when the end year is unknown.
export function formatYears(policy: Pick<Policy, 'yearStart' | 'yearEnd' | 'isActive'>) {
  if (policy.isActive) return `${policy.yearStart}-Present`;
  if (policy.yearEnd) return `${policy.yearStart}-${policy.yearEnd}`;
  return String(policy.yearStart);
}

// Null for a listed policy: nobody has looked for studies, so zero would be false.
export function studyCount(policy: Policy): number | null {
  return policy.entryType === 'documented' ? (policy.evaluations?.length ?? 0) : null;
}

export function studyCountLabel(count: number) {
  return `${count} ${count === 1 ? 'study' : 'studies'}`;
}

// "Brazil, Ceará" for a subnational policy, "Brazil" otherwise.
export function formatPlace(country: string, jurisdiction?: string) {
  return jurisdiction ? `${country}, ${jurisdiction}` : country;
}

const countFormat = new Intl.NumberFormat('en-US');

/** A count for display: 1098 becomes "1,098". */
export function formatCount(n: number) {
  return countFormat.format(n);
}

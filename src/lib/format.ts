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

// Folds case, accents, punctuation and spacing, so "Education Act, 2026" and
// "Education act 2026" compare equal.
function foldName(name: string) {
  return name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The local-language name, or undefined when it only repeats the English name. */
export function distinctNameLocal(policy: Pick<Policy, 'name' | 'nameLocal'>) {
  const local = policy.nameLocal?.trim();
  if (!local || foldName(local) === foldName(policy.name)) return undefined;
  return local;
}

/** An ISO date for display: "2026-12-02" becomes "December 2, 2026". */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

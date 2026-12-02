import { Policy } from '@/types/policy';
import type { Dictionary } from '@/i18n/en';

// "1997-2018", "2019-Present" ("2019-presente"), or "2004" when the end year is unknown.
export function formatYears(policy: Pick<Policy, 'yearStart' | 'yearEnd' | 'isActive'>, t: Dictionary) {
  if (policy.isActive) return `${policy.yearStart}-${t.common.present}`;
  if (policy.yearEnd) return `${policy.yearStart}-${policy.yearEnd}`;
  return String(policy.yearStart);
}

// Null for a listed policy: nobody has looked for studies, so zero would be false.
export function studyCount(policy: Policy): number | null {
  return policy.entryType === 'documented' ? (policy.evaluations?.length ?? 0) : null;
}

// "Brazil, Ceará" for a subnational policy, "Brazil" otherwise.
export function formatPlace(country: string, jurisdiction?: string) {
  return jurisdiction ? `${country}, ${jurisdiction}` : country;
}

/** A count for display in the page's locale: 1098 becomes "1,098". */
export function formatCount(n: number, t: Dictionary) {
  return new Intl.NumberFormat(t.locale).format(n);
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

/** The local-language name, or undefined when it only repeats the name shown. */
export function distinctNameLocal(policy: Pick<Policy, 'name' | 'nameLocal'>) {
  const local = policy.nameLocal?.trim();
  if (!local || foldName(local) === foldName(policy.name)) return undefined;
  return local;
}

/** An ISO date for display: "2026-12-02" becomes "December 2, 2026" or "2 de diciembre de 2026". */
export function formatDate(iso: string, t: Dictionary) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(t.locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

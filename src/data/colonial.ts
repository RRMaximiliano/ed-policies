import type { ColonialPolicy, ColonialPolicyView, ColonialPower, Independence } from '@/types/colonial';
import type { Country, PolicyView } from '@/types/policy';
import type { Lang } from '@/i18n/paths';
import { catalogFor } from './catalog';
import colonialData from './colonial.json';
import independenceData from './colonial-independence.json';
import colonialEs from './generated/colonial.es.json';
import independenceEs from './generated/colonial-independence.es.json';

// The colonial page's data: the pre-1800 entries of src/data/colonial.json and
// the main-catalog entries that started before their country's independence
// (src/data/colonial-independence.json). Only the colonial page and the country
// pages' one-line link read this; the home page, its counts and the downloads
// never do. scripts/build-policy-index.mjs writes the Spanish files
// (npm run data).

const COLONIAL: Record<Lang, ColonialPolicyView[]> = {
  en: colonialData as ColonialPolicy[],
  es: colonialEs as ColonialPolicyView[],
};

type IndependenceView = Independence & { untranslated?: boolean };

const INDEPENDENCE: Record<Lang, IndependenceView[]> = {
  en: independenceData as Independence[],
  es: independenceEs as IndependenceView[],
};

export function independenceFor(lang: Lang): IndependenceView[] {
  return INDEPENDENCE[lang];
}

const independenceByCountry = new Map((independenceData as Independence[]).map((row) => [row.country, row]));

/** A row of the colonial page: an entry of the colonial file, or a main-catalog entry. */
export type ColonialRow =
  | { kind: 'colonial'; id: string; country: Country; power: ColonialPower; yearStart: number; entry: ColonialPolicyView }
  | { kind: 'catalog'; id: string; country: Country; power: ColonialPower; yearStart: number; policy: PolicyView };

/** A main-catalog entry counts as colonial when it started before its country's independence year. */
export function isColonialEra(policy: Pick<PolicyView, 'country' | 'yearStart'>): boolean {
  const row = independenceByCountry.get(policy.country);
  return row !== undefined && policy.yearStart < row.year;
}

/** Every row in one language, oldest first, then by country and name. */
export function colonialRowsFor(lang: Lang): ColonialRow[] {
  const rows: ColonialRow[] = [
    ...COLONIAL[lang].map(
      (entry): ColonialRow => ({
        kind: 'colonial',
        id: entry.id,
        country: entry.country,
        power: entry.power,
        yearStart: entry.yearStart,
        entry,
      }),
    ),
    ...catalogFor(lang)
      .filter(isColonialEra)
      .map(
        (policy): ColonialRow => ({
          kind: 'catalog',
          id: policy.id,
          country: policy.country,
          power: independenceByCountry.get(policy.country)!.power,
          yearStart: policy.yearStart,
          policy,
        }),
      ),
  ];
  return rows.sort((a, b) => a.yearStart - b.yearStart || a.country.localeCompare(b.country) || a.id.localeCompare(b.id));
}

/** How many colonial-page rows a country has, in any language (the counts do not depend on it). */
export function colonialCountFor(country: Country): number {
  return colonialRowsFor('en').filter((row) => row.country === country).length;
}

import type { Country, LastChecked, PolicyType, Source } from './policy';

// Education instruments made under colonial rule before 1800, which the main
// catalog (1800 on) cannot hold. They live in src/data/colonial.json and appear
// only on the colonial page, never in the main catalog's counts, filters, home
// page or downloads. scripts/validate-colonial.mjs duplicates the enums below:
// change both in the same commit.

export type ColonialPower = 'spain' | 'portugal' | 'britain' | 'france' | 'netherlands' | 'denmark' | 'other';

export const COLONIAL_POWERS: ColonialPower[] = [
  'spain',
  'portugal',
  'britain',
  'france',
  'netherlands',
  'denmark',
  'other',
];

export type ColonialInstrumentType = 'law' | 'decree' | 'charter' | 'ordinance' | 'program' | 'institution' | 'plan';

export interface ColonialPolicy {
  /** <country>-<slug of nameLocal or name>-<yearStart>, lowercase ascii. */
  id: string;
  /** English name. */
  name: string;
  /** The title in the original language, as the source gives it. */
  nameLocal?: string;
  /** Present-day country of the territory. */
  country: Country;
  /** The colonial jurisdiction at the time, in English ("Viceroyalty of Peru"). */
  territory: string;
  power: ColonialPower;
  /** Who made it, in English ("Crown of Castile (royal decree)"). */
  issuer: string;
  instrument: {
    type: ColonialInstrumentType;
    /** Citation as the source gives it ("Real cédula de 12 de mayo de 1551"). */
    reference?: string;
  };
  /** 1492 to 1799. */
  yearStart: number;
  /** When it ended or was replaced, if known. */
  yearEnd?: number;
  /** One English sentence: what ended or replaced it, or that the institution still exists. */
  endNote?: string;
  policyTypes: PolicyType[];
  /** One English sentence, at most 220 characters, past tense, starting with a verb. */
  summaryShort: string;
  /** Id of a main-catalog entry that continues it. */
  successor?: string;
  sources: Source[];
  lastChecked: LastChecked;
}

/**
 * A colonial entry as a page in one language shows it. On a Spanish page the
 * text fields come from src/data/translations/es/colonial.json when the
 * translation is current; otherwise they stay English and `untranslated` is true.
 */
export type ColonialPolicyView = ColonialPolicy & { untranslated?: boolean };

/**
 * The year each country's colonial rule ended, with its source. `power` is the
 * power whose rule ended that year: "other" where that was not a European colonial
 * power (the United States occupation in Cuba, Haiti in the Dominican Republic,
 * Brazil in Uruguay); `event` says what happened.
 */
export interface Independence {
  country: Country;
  year: number;
  /** One English line on what happened that year. */
  event: string;
  power: ColonialPower;
  source: Source;
}

import {
  AFFECTED_POPULATION_LABELS,
  COUNTRY_LABELS,
  EVIDENCE_DESCRIPTIONS,
  EVIDENCE_LABELS,
  IMPLEMENTATION_STATUS_LABELS,
  INSTRUMENT_TYPE_LABELS,
  POLICY_LAYER_LABELS,
  POLICY_TYPE_LABELS,
  STUDY_METHODOLOGY_LABELS,
  type EvidenceDisplay,
} from '@/types/policy';
import type { Lang } from './paths';

// Every string a reader sees on the English site. es.ts has the same shape
// (typed as Dictionary), so a key missing there fails typecheck. Copy rules
// (CLAUDE.md): sentence case, plain verbs, "and" not "&", no em or en dashes.

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

export const en = {
  lang: 'en' as Lang,
  /** BCP 47 tag for Intl number and date formats. */
  locale: 'en-US',
  /** Open Graph locale. */
  ogLocale: 'en_US',

  site: {
    name: 'Latin America Education Policy Database',
    brand: 'Ed Policies',
    region: 'Latin America and the Caribbean',
    description:
      'A catalog of education policies implemented across Latin America and the Caribbean, evaluated or not, with evidence ratings and evaluation studies where research exists.',
    ogDescription:
      'Education policies from Latin America and the Caribbean. Search by country, policy type, or evidence rating.',
    twitterDescription:
      'Education policies from Latin America and the Caribbean, with evidence ratings where research exists.',
    datasetDescription:
      'A catalog of education policies implemented across Latin America and the Caribbean, with evidence ratings and evaluation studies where research exists.',
    keywords: [
      'education policy',
      'Latin America',
      'policy evaluation',
      'conditional cash transfers',
      'school feeding',
      'education research',
    ],
  },

  common: {
    close: 'Close',
    loading: 'Loading',
    allPolicies: 'All policies',
    source: 'Source',
    accessed: (date: string) => `Accessed ${date}`,
    /** "+2" after a shortened list. */
    more: (n: number) => `+${n}`,
    policies: (n: number) => plural(n, 'policy', 'policies'),
    studies: (n: number) => `${n} ${plural(n, 'study', 'studies')}`,
    /** The end of the year span of an active policy: "2019-Present". */
    present: 'Present',
    contributePolicy: 'Contribute a policy',
  },

  nav: {
    label: 'Main',
    browse: 'Browse',
    colonial: 'Colonial era',
    about: 'About',
    contribute: 'Contribute',
    github: 'GitHub',
    menu: 'Menu',
    openMenu: 'Open menu',
    /** The link to the other language, written in that language. */
    otherLanguage: 'Español',
    otherLanguageLabel: 'Ver esta página en español',
  },

  footer: {
    description:
      'A catalog of education policies implemented across Latin America and the Caribbean, with evaluation evidence where research exists.',
    site: 'Site',
    browse: 'Browse policies',
    about: 'About and methodology',
    contribute: 'Contribute',
    colonial: 'Colonial-era policies',
    github: 'GitHub',
    sourcesTitle: 'Sources',
    sources: [
      { label: 'IADB Publications', href: 'https://publications.iadb.org/' },
      { label: 'J-PAL Evaluations', href: 'https://www.povertyactionlab.org/' },
      { label: 'World Bank Documents', href: 'https://documents.worldbank.org/' },
      { label: 'VoxDev Research', href: 'https://voxdev.org/topic/education' },
    ],
    affiliation: {
      before: 'Affiliated with the ',
      link: 'Education Lab for Latin America (ELLA)',
      after: ' at the Harvard Graduate School of Education.',
    },
    license: 'Data CC BY 4.0, code MIT',
    dataLink: 'Data: policies.json on GitHub',
    /** How the text in this language was made. Null where nothing was translated. */
    translation: null as null | { text: string; link: string },
  },

  labels: {
    country: COUNTRY_LABELS,
    policyType: POLICY_TYPE_LABELS,
    population: AFFECTED_POPULATION_LABELS,
    status: IMPLEMENTATION_STATUS_LABELS,
    /** Keyed by display state (src/lib/evidence.ts), in display order. */
    evidence: EVIDENCE_LABELS,
    evidenceDescription: EVIDENCE_DESCRIPTIONS,
    /** "High evidence", but the three states without a rating stand alone. */
    evidencePhrase: {
      high: 'High evidence',
      moderate: 'Moderate evidence',
      emerging: 'Emerging evidence',
      low: 'Low evidence',
      none: EVIDENCE_LABELS.none,
      'not-target': EVIDENCE_LABELS['not-target'],
      'not-reviewed': EVIDENCE_LABELS['not-reviewed'],
    } as Record<EvidenceDisplay, string>,
    instrument: INSTRUMENT_TYPE_LABELS,
    layer: POLICY_LAYER_LABELS,
    method: STUDY_METHODOLOGY_LABELS,
  },

  hero: {
    title: 'Education policies of Latin America and the Caribbean',
    lede: (policies: string, countries: number) =>
      `A catalog of ${policies} education policies from ${countries} countries, evaluated or not. Where research exists, a policy has an evidence rating and a list of evaluation studies.`,
    policies: 'Policies',
    countries: 'Countries',
    active: 'Active',
    /** Counts policies with at least one evaluation study, whatever their layer. */
    withStudies: 'With evaluation studies',
    updated: (date: string) => `Updated ${date}.`,
    howChecked: 'How entries are checked',
    download: 'Download the data (CSV, JSON)',
    whatChanged: 'What changed',
  },

  /** The home page's first screen from lg up: the map and the country index. */
  atlas: {
    start: {
      before: 'Choose a country, or ',
      link: (n: string) => `search all ${n} policies`,
      after: '.',
    },
    incomplete:
      'The catalog is not complete. A country with few entries may have policies that are not listed yet.',
    mapHint: 'Point at a country to see its counts.',
    withStudies: (n: number) => `${n} with evaluation studies`,
    index: {
      label: 'Countries and their policy counts. Choose one to list its policies.',
      country: 'Country',
      policies: 'Policies',
      studies: 'With studies',
      all: (n: number) => `All ${n} countries`,
      row: (country: string, n: number, studies: number) =>
        `${country}, ${n} ${plural(n, 'policy', 'policies')}, ${studies} with evaluation studies`,
    },
    selection: {
      heading: (place: string) => `Policies from ${place}`,
      allHeading: 'Policies from every country',
      only: (place: string) => `Only policies from ${place} are listed.`,
      back: 'Show all countries',
      countryPage: (country: string) => `Open the ${country} page`,
    },
  },

  /** The start-year chart under the atlas, from lg up. */
  years: {
    heading: 'Policies by start year',
    note: 'Each bar counts the policies in the list below that started in a five-year period. Recent policies have few evaluation studies so far, because studies take years to publish, and the catalog is incomplete for every period.',
    legendAll: 'Policies',
    legendStudies: 'With evaluation studies',
    period: 'Five-year periods, shorter at the ends',
    help: 'Select a bar, or drag across bars, to list the policies that started in those years.',
    keys: 'Arrow keys move between bars, Enter selects one, and Shift with an arrow key selects a range.',
    range: (start: number, end: number) => (start === end ? String(start) : `${start} to ${end}`),
    periodCounts: (period: string, total: string, evaluated: string, policyLabel: string) =>
      `${period}: ${total} ${policyLabel}, ${evaluated} with evaluation studies`,
    /** A bar the year range covers only in part: how many of its policies the catalog lists. */
    partlyListed: (counts: string, listed: string) => `${counts}, ${listed} listed`,
    /** The catalog's count for the year range, the same number its list shows. */
    selected: (start: number, end: number, n: number, count: string) =>
      start === end
        ? `Listing ${count} ${plural(n, 'policy', 'policies')} that started in ${start}.`
        : `Listing ${count} ${plural(n, 'policy', 'policies')} that started from ${start} to ${end}.`,
    clear: 'Show all years',
    from: 'From',
    to: 'To',
    controls: 'Start year',
  },

  sample: {
    label: 'A policy with evaluation studies, picked at random',
    intro: (n: string) => `One of ${n} policies with evaluation studies, picked at random.`,
    another: 'Show another',
  },

  browser: {
    heading: 'Policies',
    showing: 'Showing',
    of: 'of',
    shown: 'shown',
    showMore: (n: number) => `Show ${n} more`,
    quickView: (name: string) => `Quick view of ${name}`,
    noResults: 'No matching policies',
    noResultsHint: 'Remove a filter or clear them all.',
    clearFilters: 'Clear all filters',
    byTopic: 'Browse by topic',
    byCountry: 'Browse by country',
  },

  filters: {
    label: 'Filters',
    title: 'Filters',
    sheetTitle: 'Filter policies',
    country: 'Country',
    policyType: 'Policy type',
    evidence: 'Evidence',
    layer: 'Layer',
    addFilter: (label: string) => `Add ${label.toLowerCase()} filter`,
    activeOnly: 'Active only',
    more: 'More filters',
    filteredBy: 'Filtered by',
    removeFilter: (label: string) => `Remove ${label} filter`,
    clearAll: 'Clear all',
    /** The chip for a start-year range. */
    startedIn: (start: number, end: number) =>
      start === end ? `Started in ${start}` : `Started ${start} to ${end}`,
    status: 'Status',
    evidenceQuality: 'Evidence quality',
    instrument: 'Instrument',
    population: 'Target population',
  },

  search: {
    label: 'Search policies',
    placeholder: 'Search by name, country, or acronym',
    clear: 'Clear search',
    shortcut: 'Ctrl K',
    /** The line under the search field; each term fills the field. */
    examplesLabel: 'Try:',
    examples: ['school feeding', 'teacher careers', 'cash transfers', 'Jamaica'],
  },

  sort: {
    label: 'Sort',
    options: {
      'relevance:desc': 'Relevance',
      'evidence:desc': 'Evidence strongest first',
      'evidence:asc': 'Evidence weakest first',
      'studies:desc': 'Most studies',
      'studies:asc': 'Fewest studies',
      'year:desc': 'Newest start year',
      'year:asc': 'Oldest start year',
      'country:asc': 'Country A-Z',
      'name:asc': 'Policy A-Z',
    },
  },

  views: {
    label: 'Result view',
    table: 'Table',
    cards: 'Cards',
    timeline: 'Timeline',
  },

  table: {
    compare: 'Compare',
    policy: 'Policy',
    country: 'Country',
    years: 'Years',
    evidence: 'Evidence',
    studies: 'Studies',
    layer: 'Layer',
    layerAndType: 'Layer and type',
    type: 'Type',
    target: 'Target',
    openDetails: (name: string) => `Open details for ${name}`,
    addToCompare: (name: string) => `Add ${name} to comparison`,
    removeFromCompare: (name: string) => `Remove ${name} from comparison`,
  },

  timeline: {
    decade: (decade: number) => `${decade}s`,
  },

  tray: {
    label: 'Comparison',
    count: (n: number, limit: number) => `Compare ${n}/${limit}`,
    clear: 'Clear',
    open: 'Open comparison',
    needOneMore: 'Select one more policy',
  },

  dialog: {
    openPage: 'Open the policy page',
    failed: 'The record did not load. Open the policy page instead.',
    loading: 'Loading the record',
  },

  palette: {
    title: 'Search policies',
    description: 'Find a policy by name, country, or acronym',
    placeholder: 'Search policies by name, country, or acronym',
    empty: 'No matching policies',
    search: 'Search',
    searchFor: (q: string) => `Search for "${q}" in all policies`,
    matching: 'Matching policies',
    policies: 'Policies',
    actions: 'Actions',
    clearFilters: 'Clear all filters',
    about: 'About and methodology',
  },

  map: {
    label: 'Policies per country. Select a country to filter the list; arrow keys move between countries.',
    caption: 'Policies per country',
    count: (country: string, n: number) => `${country}, ${n} ${plural(n, 'policy', 'policies')}`,
  },

  record: {
    active: 'Active',
    categories: 'Categories',
    populations: 'Target populations',
    sources: 'Sources',
    checked: { before: (date: string) => `Checked against its sources on ${date} (`, link: 'check log', after: ').' },
    summary: 'Summary',
    searched: {
      before: (date: string, searches: number) =>
        `Searched for evaluation studies on ${date} and found none (${searches} searches, `,
      link: 'search log',
      after: ').',
    },
    relatedEvidence: { before: 'Evaluation evidence for this policy is on ', after: '.' },
    addStudy: { before: 'Know of an evaluation study of this policy? ', link: 'Add it to the catalog', after: '.' },
    objectives: 'Objectives',
    mechanisms: 'Mechanisms',
    evidence: 'Evidence and impact',
    studies: 'Evaluation studies',
    viewSource: 'View source',
    noStudies: 'No evaluation studies yet.',
    noStudiesBody:
      'We found no evaluation study that estimates its effect. The catalog lists it because it happened, which also makes it a candidate for future research.',
    /** The same, for an institution, framework law or plan (evidence "not-target"). */
    noStudiesNotTarget:
      'We found no evaluation study of it. It creates a public body, sets the rules of the system or plans it, and impact evaluations estimate the effects of programs, not of instruments like this one.',
    references: 'Key references',
    /** Shown on an entry whose text is not in this language yet. Null in English. */
    untranslated: null as string | null,
  },

  comparePage: {
    metaTitle: 'Compare policies',
    metaDescription:
      'Compare education policies from Latin America side by side: context, target populations, evidence rating, outcomes, and evaluation studies.',
    back: 'Back to browser',
    title: 'Policy comparison',
    lede: (n: number) =>
      n > 0
        ? `Comparing ${n} ${plural(n, 'policy', 'policies')} by implementation context, target population, evidence strength, outcomes, and sources.`
        : 'Compare policies by implementation context, target population, evidence strength, outcomes, and sources.',
    loading: 'Loading the policies',
    missing: (n: number) => `${n} of the requested policies did not load.`,
    addOne: 'Add at least one more policy from the browser to compare.',
    empty: 'No policies selected',
    emptyBody:
      'In the browser, check two to four policies, then open the comparison from the tray at the bottom of the page.',
    browse: 'Browse policies',
    field: 'Field',
    rows: {
      country: 'Country',
      years: 'Years',
      instrument: 'Instrument',
      layer: 'Layer',
      policyType: 'Policy type',
      population: 'Target population',
      summary: 'Summary',
      evidence: 'Evidence rating',
      outcomes: 'Key outcomes',
      mechanism: 'Mechanism',
      coverage: 'Coverage',
      studies: 'Evaluation studies',
      references: 'Key references',
      sources: 'Sources',
    },
    impact: 'Impact',
    notReviewed: 'Not reviewed',
    notSpecified: 'Not specified',
    noStudies: 'No evaluation studies yet',
    noReferences: 'No key references listed',
  },

  meta: {
    /** "<page> | <site name>" */
    title: (page: string, site: string) => `${page} | ${site}`,
    policyTitle: (name: string, place: string) => `${name} (${place})`,
  },
};

export type Dictionary = typeof en;

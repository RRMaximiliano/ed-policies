// Country type - countries the catalog covers. A country can have no policies yet.
export type Country =
  | 'antigua-and-barbuda'
  | 'argentina'
  | 'bahamas'
  | 'barbados'
  | 'belize'
  | 'bolivia'
  | 'brazil'
  | 'chile'
  | 'colombia'
  | 'costa-rica'
  | 'cuba'
  | 'dominica'
  | 'dominican-republic'
  | 'ecuador'
  | 'el-salvador'
  | 'grenada'
  | 'guatemala'
  | 'guyana'
  | 'haiti'
  | 'honduras'
  | 'jamaica'
  | 'mexico'
  | 'nicaragua'
  | 'panama'
  | 'paraguay'
  | 'peru'
  | 'saint-kitts-and-nevis'
  | 'saint-lucia'
  | 'saint-vincent-and-the-grenadines'
  | 'suriname'
  | 'trinidad-and-tobago'
  | 'uruguay'
  | 'venezuela';

export const COUNTRY_LABELS: Record<Country, string> = {
  'antigua-and-barbuda': 'Antigua and Barbuda',
  argentina: 'Argentina',
  bahamas: 'The Bahamas',
  barbados: 'Barbados',
  belize: 'Belize',
  bolivia: 'Bolivia',
  brazil: 'Brazil',
  chile: 'Chile',
  colombia: 'Colombia',
  'costa-rica': 'Costa Rica',
  cuba: 'Cuba',
  dominica: 'Dominica',
  'dominican-republic': 'Dominican Republic',
  ecuador: 'Ecuador',
  'el-salvador': 'El Salvador',
  grenada: 'Grenada',
  guatemala: 'Guatemala',
  guyana: 'Guyana',
  haiti: 'Haiti',
  honduras: 'Honduras',
  jamaica: 'Jamaica',
  mexico: 'Mexico',
  nicaragua: 'Nicaragua',
  panama: 'Panama',
  paraguay: 'Paraguay',
  peru: 'Peru',
  'saint-kitts-and-nevis': 'Saint Kitts and Nevis',
  'saint-lucia': 'Saint Lucia',
  'saint-vincent-and-the-grenadines': 'Saint Vincent and the Grenadines',
  suriname: 'Suriname',
  'trinidad-and-tobago': 'Trinidad and Tobago',
  uruguay: 'Uruguay',
  venezuela: 'Venezuela',
};

// Policy type categories
export type PolicyType =
  | 'cct'
  | 'school-feeding'
  | 'digital-inclusion'
  | 'teacher-reform'
  | 'vouchers'
  | 'higher-ed-access'
  | 'early-childhood'
  | 'extended-day'
  | 'indigenous-ed'
  | 'tutoring'
  | 'curriculum'
  | 'infrastructure'
  | 'governance'
  | 'tvet'
  | 'inclusive-ed'
  | 'assessment'
  | 'adult-ed'
  | 'financing'
  | 'access';

export const POLICY_TYPE_LABELS: Record<PolicyType, string> = {
  cct: 'Conditional cash transfers',
  'school-feeding': 'School feeding',
  'digital-inclusion': 'Digital inclusion',
  'teacher-reform': 'Teacher reform',
  vouchers: 'Vouchers and school choice',
  'higher-ed-access': 'Higher education access',
  'early-childhood': 'Early childhood',
  'extended-day': 'Extended school day',
  'indigenous-ed': 'Indigenous education',
  tutoring: 'Tutoring and remediation',
  curriculum: 'Curriculum reform',
  infrastructure: 'Infrastructure',
  governance: 'Governance and management',
  tvet: 'Technical and vocational education',
  'inclusive-ed': 'Inclusive and special education',
  assessment: 'Assessment and quality agencies',
  'adult-ed': 'Adult education and literacy',
  financing: 'Education financing',
  access: 'Access and expansion',
};

// Affected populations
export type AffectedPopulation =
  | 'early-childhood'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'indigenous'
  | 'rural'
  | 'low-income'
  | 'women-girls'
  | 'teachers'
  | 'all';

export const AFFECTED_POPULATION_LABELS: Record<AffectedPopulation, string> = {
  'early-childhood': 'Early childhood (0-5)',
  primary: 'Primary school',
  secondary: 'Secondary school',
  tertiary: 'Higher education',
  indigenous: 'Indigenous communities',
  rural: 'Rural areas',
  'low-income': 'Low-income families',
  'women-girls': 'Women and girls',
  teachers: 'Teachers',
  all: 'General population',
};

// Implementation status - how far the policy actually reached, independent of
// whether it was ever evaluated. This is what makes unevaluated policies
// first-class catalog entries. 'approved' is signed or enacted but not yet
// running (a loan not yet effective, a law not yet in force); isActive is false.
export type ImplementationStatus =
  | 'approved'
  | 'pilot'
  | 'regional'
  | 'national'
  | 'scaled-down'
  | 'ended';

export const IMPLEMENTATION_STATUS_LABELS: Record<ImplementationStatus, string> = {
  approved: 'Approved, not started',
  pilot: 'Pilot',
  regional: 'Regional',
  national: 'National',
  'scaled-down': 'Scaled down',
  ended: 'Ended',
};

// Evidence quality ratings. 'none' means someone looked and found no
// evaluation; 'not-reviewed' means nobody has looked yet. A listed entry is
// 'not-reviewed' or, after a search found nothing, 'none' with an evidenceSearch.
export type EvidenceRating = 'high' | 'moderate' | 'emerging' | 'low' | 'none';
export type EvidenceQuality = EvidenceRating | 'not-reviewed';

/**
 * What a page shows for an entry's evidence: its rating, except that an
 * institution, framework law or plan whose rating is 'none' shows
 * 'not-target' (evidenceDisplay() in src/lib/evidence.ts). The data keeps
 * 'none'; 'not-target' exists only on the site (filters, URL, meter, labels).
 */
export type EvidenceDisplay = EvidenceQuality | 'not-target';

// In display order: the evidence filter, the About legend and the evidence sort follow it.
export const EVIDENCE_LABELS: Record<EvidenceDisplay, string> = {
  high: 'High',
  moderate: 'Moderate',
  emerging: 'Emerging',
  low: 'Low',
  none: 'No evaluation found',
  'not-target': 'Not an impact-evaluation target',
  'not-reviewed': 'Not reviewed',
};

export const EVIDENCE_DESCRIPTIONS: Record<EvidenceDisplay, string> = {
  high: 'Multiple RCTs or rigorous quasi-experimental studies with consistent findings',
  moderate: 'At least one well-designed RCT or multiple high-quality quasi-experimental studies',
  emerging: 'Promising evidence from quasi-experimental studies or early-stage RCTs',
  low: 'Limited evidence, primarily descriptive or correlational studies',
  none: 'Someone searched and found no evaluation study that estimates an effect',
  'not-target':
    'Creates a public body, sets the rules of the system, or plans it. Impact evaluations estimate the effect of programs, so none is expected. A search found no study of the instrument itself',
  'not-reviewed': 'Listed from official sources. Nobody has searched for evaluation studies yet',
};

// Policy layers: what an entry's main act is (src/data/layers.json, one per
// policy). Definitions in CLAUDE.md. scripts/validate-policies.mjs duplicates the list.
export type PolicyLayer = 'institution' | 'framework' | 'plan' | 'program';

export const POLICY_LAYER_LABELS: Record<PolicyLayer, string> = {
  institution: 'Institution',
  framework: 'Framework law',
  plan: 'Plan or strategy',
  program: 'Program',
};

// Key outcomes from evaluations
export interface Outcome {
  metric: string;
  effect: string;
  source?: string;
}

// Study methodology types
export type StudyMethodology =
  | 'rct'
  | 'quasi-experimental'
  | 'regression-discontinuity'
  | 'difference-in-differences'
  | 'instrumental-variables'
  | 'propensity-score'
  | 'descriptive'
  | 'qualitative'
  | 'systematic-review'
  | 'meta-analysis';

export const STUDY_METHODOLOGY_LABELS: Record<StudyMethodology, string> = {
  rct: 'Randomized controlled trial',
  'quasi-experimental': 'Quasi-experimental',
  'regression-discontinuity': 'Regression discontinuity',
  'difference-in-differences': 'Difference-in-differences',
  'instrumental-variables': 'Instrumental variables',
  'propensity-score': 'Propensity score matching',
  descriptive: 'Descriptive',
  qualitative: 'Qualitative',
  'systematic-review': 'Systematic review',
  'meta-analysis': 'Meta-analysis',
};

// Evaluation study reference
export interface EvaluationStudy {
  authors: string;
  year: number;
  title: string;
  methodology: StudyMethodology;
  journal?: string;
  doi?: string;
  url?: string;
  keyFinding: string;
}

// General reference
export interface Reference {
  authors: string;
  year: number;
  title: string;
  source: string;
  url?: string;
  doi?: string;
}

// A documented policy has a full write-up and an evidence review. A listed
// policy has the instrument, the year, one sentence, and its sources; nobody
// has reviewed its research yet. Both are first-class catalog entries.
export type EntryType = 'documented' | 'listed';

export type InstrumentType = 'law' | 'decree' | 'program' | 'plan';

export const INSTRUMENT_TYPE_LABELS: Record<InstrumentType, string> = {
  law: 'Law',
  decree: 'Decree',
  program: 'Program',
  plan: 'Plan or strategy',
};

/** When an entry was last read against its sources, and the log that records the check. */
export interface LastChecked {
  /** YYYY-MM-DD */
  date: string;
  /** Repository path of the check log, e.g. "research/documented/fixes-1.json". */
  log: string;
}

export interface Source {
  url: string;
  label: string;
  /** YYYY-MM-DD */
  accessed: string;
}

interface PolicyBase {
  id: string;
  name: string;
  nameLocal?: string;
  acronym?: string;

  country: Country;
  /** Absent means national; otherwise the state, province or city, e.g. "Ceará". */
  jurisdiction?: string;
  instrument?: {
    type: InstrumentType;
    reference?: string;
  };
  yearStart: number;
  yearEnd?: number | null;
  isActive: boolean;
  implementationStatus: ImplementationStatus;

  policyTypes: PolicyType[];
  affectedPopulations: AffectedPopulation[];

  summaryShort: string;
  coverage?: string;
  sources?: Source[];
  /**
   * SITEAL nids, sorted and unique, so a re-ingest can match the entry. A policy
   * can have more than one SITEAL record (a law and its program record).
   */
  provenance?: { siteal?: number[] };
  lastChecked: LastChecked;
}

export interface DocumentedPolicy extends PolicyBase {
  entryType: 'documented';
  summaryLong: string;
  objectives: string[];
  mechanisms: string;

  evidenceQuality: EvidenceRating;
  impactSummary: string;
  keyOutcomes: Outcome[];
  // Optional by design: a policy that has never been studied is still a
  // first-class catalog entry.
  evaluations?: EvaluationStudy[];
  keyReferences?: Reference[];
}

/** A search for evaluation studies that found none. */
export interface EvidenceSearch {
  /** YYYY-MM-DD */
  searchedAt: string;
  /** Number of searches run. */
  searches: number;
  /** Repository path of the search log with every query, e.g. "research/evaluations/a.json". */
  log: string;
}

export interface ListedPolicy extends PolicyBase {
  entryType: 'listed';
  evidenceQuality: 'not-reviewed' | 'none';
  /** Present exactly when evidenceQuality is 'none'. */
  evidenceSearch?: EvidenceSearch;
  /**
   * Id of the documented entry that holds the evaluation evidence for this
   * policy (for example the program a law governs). Evidence stays 'not-reviewed'.
   */
  relatedDocumented?: string;
  sources: Source[];
}

/** An entry as src/data/policies.json stores it. */
export type PolicyData = DocumentedPolicy | ListedPolicy;

/**
 * A catalog entry as every page reads it: the stored entry plus its layer from
 * src/data/layers.json, attached in src/data/catalog.ts and by
 * scripts/build-policy-index.mjs. Kept apart from policies.json so the research
 * scripts that rewrite entries never drop it.
 */
export type Policy = PolicyData & { layer: PolicyLayer };

/**
 * An entry as a page in one language shows it. On a Spanish page the text
 * fields come from the entry's translation when it is current
 * (scripts/lib/localize.mjs); otherwise they stay English and `untranslated`
 * is true, so the page can say so. Never set on English pages.
 */
export type PolicyView = Policy & { untranslated?: boolean };

/**
 * The fields the home page browser needs, built from policies.json by
 * scripts/build-policy-index.mjs (keep its INDEX_FIELDS in step). studyCount is
 * null for a listed policy, as studyCount() in src/lib/format.ts.
 */
export type PolicyIndexEntry = Pick<
  Policy,
  | 'id'
  | 'name'
  | 'nameLocal'
  | 'acronym'
  | 'country'
  | 'jurisdiction'
  | 'instrument'
  | 'yearStart'
  | 'yearEnd'
  | 'isActive'
  | 'policyTypes'
  | 'affectedPopulations'
  | 'summaryShort'
  | 'entryType'
  | 'evidenceQuality'
  | 'layer'
> & { studyCount: number | null };

/** Long text the home page search reads, fetched once the first query is typed. */
export type PolicySearchText = Partial<
  Pick<DocumentedPolicy, 'summaryLong' | 'objectives' | 'impactSummary'>
>;

// Filter state interface
export interface FilterState {
  searchQuery: string;
  countries: Country[];
  policyTypes: PolicyType[];
  affectedPopulations: AffectedPopulation[];
  /** Display states (EvidenceDisplay), so "none" and "not-target" filter apart. */
  evidenceQuality: EvidenceDisplay[];
  instrumentTypes: InstrumentType[];
  layers: PolicyLayer[];
  activeOnly: boolean;
  /** Start years, both ends included (src/lib/filterPolicies.ts). */
  yearRange: [number, number];
}

export type PolicySortKey = 'relevance' | 'name' | 'country' | 'year' | 'evidence' | 'studies';
export type SortDirection = 'asc' | 'desc';

export interface PolicySortState {
  key: PolicySortKey;
  direction: SortDirection;
}

// Recency, not evidence strength, is the neutral default for a catalog that
// includes policies regardless of whether they have been evaluated.
export const DEFAULT_POLICY_SORT: PolicySortState = {
  key: 'year',
  direction: 'desc',
};

// Country type - countries represented in the current policy dataset
export type Country =
  | 'argentina'
  | 'bolivia'
  | 'brazil'
  | 'chile'
  | 'colombia'
  | 'costa-rica'
  | 'cuba'
  | 'dominican-republic'
  | 'ecuador'
  | 'el-salvador'
  | 'guatemala'
  | 'haiti'
  | 'honduras'
  | 'mexico'
  | 'nicaragua'
  | 'panama'
  | 'paraguay'
  | 'peru'
  | 'uruguay'
  | 'venezuela'
  | 'jamaica';

export const COUNTRY_LABELS: Record<Country, string> = {
  argentina: 'Argentina',
  bolivia: 'Bolivia',
  brazil: 'Brazil',
  chile: 'Chile',
  colombia: 'Colombia',
  'costa-rica': 'Costa Rica',
  cuba: 'Cuba',
  'dominican-republic': 'Dominican Republic',
  ecuador: 'Ecuador',
  'el-salvador': 'El Salvador',
  guatemala: 'Guatemala',
  haiti: 'Haiti',
  honduras: 'Honduras',
  mexico: 'Mexico',
  nicaragua: 'Nicaragua',
  panama: 'Panama',
  paraguay: 'Paraguay',
  peru: 'Peru',
  uruguay: 'Uruguay',
  venezuela: 'Venezuela',
  jamaica: 'Jamaica',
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
  | 'governance';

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
// first-class catalog entries.
export type ImplementationStatus =
  | 'pilot'
  | 'regional'
  | 'national'
  | 'scaled-down'
  | 'ended';

export const IMPLEMENTATION_STATUS_LABELS: Record<ImplementationStatus, string> = {
  pilot: 'Pilot',
  regional: 'Regional',
  national: 'National',
  'scaled-down': 'Scaled down',
  ended: 'Ended',
};

// Evidence quality ratings
export type EvidenceQuality = 'high' | 'moderate' | 'emerging' | 'low' | 'none';

export const EVIDENCE_QUALITY_LABELS: Record<EvidenceQuality, string> = {
  high: 'High',
  moderate: 'Moderate',
  emerging: 'Emerging',
  low: 'Low',
  none: 'Not yet evaluated',
};

export const EVIDENCE_QUALITY_DESCRIPTIONS: Record<EvidenceQuality, string> = {
  high: 'Multiple RCTs or rigorous quasi-experimental studies with consistent findings',
  moderate: 'At least one well-designed RCT or multiple high-quality quasi-experimental studies',
  emerging: 'Promising evidence from quasi-experimental studies or early-stage RCTs',
  low: 'Limited evidence, primarily descriptive or correlational studies',
  none: 'No systematic evaluation yet',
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

// Main Policy interface
export interface Policy {
  id: string;
  name: string;
  nameLocal?: string;
  acronym?: string;

  country: Country;
  yearStart: number;
  yearEnd?: number | null;
  isActive: boolean;
  implementationStatus: ImplementationStatus;

  policyTypes: PolicyType[];
  affectedPopulations: AffectedPopulation[];

  summaryShort: string;
  summaryLong: string;
  objectives: string[];
  mechanisms: string;
  coverage?: string;

  evidenceQuality: EvidenceQuality;
  impactSummary: string;
  keyOutcomes: Outcome[];
  // Optional by design: a policy that has never been studied is still a
  // first-class catalog entry.
  evaluations?: EvaluationStudy[];
  keyReferences?: Reference[];
}

// Filter state interface
export interface FilterState {
  searchQuery: string;
  countries: Country[];
  policyTypes: PolicyType[];
  affectedPopulations: AffectedPopulation[];
  evidenceQuality: EvidenceQuality[];
  activeOnly: boolean;
  yearRange: [number, number];
}

export const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  countries: [],
  policyTypes: [],
  affectedPopulations: [],
  evidenceQuality: [],
  activeOnly: false,
  yearRange: [1950, new Date().getFullYear()],
};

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

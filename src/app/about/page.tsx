import Link from 'next/link';
import {
  EVIDENCE_QUALITY_LABELS,
  EVIDENCE_QUALITY_DESCRIPTIONS,
  POLICY_TYPE_LABELS,
  EvidenceQuality,
  PolicyType,
} from '@/types/policy';
import { ArrowUpRight } from 'lucide-react';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { ReadingHeader, ReadingSection } from '@/components/layout/ReadingSection';
import { allPolicies } from '@/data/catalog';
const countryCount = new Set(allPolicies.map((policy) => policy.country)).size;

export const metadata = {
  title: 'About and methodology | Latin America Education Policy Database',
  description:
    'How the catalog rates evidence, which study methods it weighs most, where the data comes from, and its limits.',
};

const METHODS = [
  {
    title: 'Randomized controlled trials',
    acronym: 'RCTs',
    description: 'Participants are randomly assigned to treatment or control groups.',
  },
  {
    title: 'Regression discontinuity',
    acronym: 'RDD',
    description: 'Compares outcomes just above and just below a sharp eligibility cutoff.',
  },
  {
    title: 'Difference-in-differences',
    acronym: 'DiD',
    description: 'Compares changes over time between treatment and comparison groups.',
  },
  {
    title: 'Instrumental variables',
    acronym: 'IV',
    description: 'Uses exogenous variation to estimate causal effects when randomization is not possible.',
  },
];

// Short glosses for each intervention type. Labels come from POLICY_TYPE_LABELS
// so the names match the rest of the site.
const CATEGORY_GLOSSES: Record<PolicyType, string> = {
  cct: 'Payments conditional on school attendance',
  'school-feeding': 'Free meals or snacks at school',
  'extended-day': 'Increased instructional time',
  'digital-inclusion': 'Technology and connectivity programs',
  'teacher-reform': 'Training, evaluation, and incentives',
  vouchers: 'Subsidies for private school attendance',
  'higher-ed-access': 'Scholarships and affirmative action',
  'early-childhood': 'Programs for children 0-5',
  'indigenous-ed': 'Bilingual and intercultural programs',
  tutoring: 'One-on-one or small group instruction',
  curriculum: 'Curriculum reforms, literacy programs, and structured pedagogy',
  infrastructure: 'School construction and facilities',
  governance: 'Decentralization, school management, and accountability',
  tvet: 'Technical schools, apprenticeships, and job training',
  'inclusive-ed': 'Disability, special education, and inclusion',
  assessment: 'National tests and quality agencies',
  'adult-ed': 'Adult literacy and second-chance schooling',
  financing: 'Funding formulas and transfers',
  access: 'New schools, community and distance services, and coverage expansion',
};

const SOURCES = [
  { name: 'IADB Publications', url: 'https://publications.iadb.org/' },
  { name: 'World Bank Documents', url: 'https://documents.worldbank.org/' },
  { name: 'J-PAL Evaluations', url: 'https://www.povertyactionlab.org/' },
  { name: 'ECLAC Social Protection', url: 'https://dds.cepal.org/bpsnc/' },
  { name: 'NBER Working Papers', url: 'https://www.nber.org/' },
  { name: 'VoxDev Education', url: 'https://voxdev.org/topic/education' },
];

export default function AboutPage() {
  return (
    <div className="shell-article">
      <ReadingHeader
        title="About this database"
        lede={`A searchable catalog of education policies from ${countryCount} countries in Latin America and the Caribbean.`}
      />

      <div className="space-y-16">
        <ReadingSection title="Who it is for">
          <p>
            Researchers who study education policy and development economics. Evaluators who
            design impact studies and look for evidence gaps. Policymakers who want to know what
            has been tried in the region and what the evaluation studies found.
          </p>
        </ReadingSection>

        <ReadingSection title="Evidence ratings">
          <p>
            Each documented policy gets one of five ratings, based on how rigorous and consistent
            its evaluation studies are. A listed policy has its instrument, year, summary and
            sources, and shows Not reviewed until someone searches for its evaluation studies.
          </p>
          <dl className="mt-6 border-t border-border">
            {(Object.keys(EVIDENCE_QUALITY_LABELS) as EvidenceQuality[]).map((quality) => (
              <div
                key={quality}
                className="grid gap-x-6 gap-y-1 border-b border-border py-3 sm:grid-cols-[10rem_1fr]"
              >
                <dt className="pt-0.5">
                  <EvidenceMeter quality={quality} />
                </dt>
                <dd className="text-sm text-muted-foreground">
                  {EVIDENCE_QUALITY_DESCRIPTIONS[quality]}
                </dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title="Study methods">
          <p>
            Ratings give the most weight to evaluation studies whose methods can identify causal
            effects.
          </p>
          <dl className="mt-6 border-t border-border">
            {METHODS.map((method) => (
              <div key={method.acronym} className="border-b border-border py-3">
                <dt className="font-medium text-foreground">
                  {method.title}
                  <span className="meta ml-2 text-muted-foreground">{method.acronym}</span>
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">{method.description}</dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title="Policy categories">
          <p>Each policy is tagged with one or more intervention types.</p>
          <dl className="mt-6 border-t border-border">
            {(Object.keys(CATEGORY_GLOSSES) as PolicyType[]).map((type) => (
              <div
                key={type}
                className="grid gap-x-6 gap-y-0.5 border-b border-border py-2.5 sm:grid-cols-[14rem_1fr]"
              >
                <dt>
                  <Link
                    href={`/topics/${type}`}
                    className="text-foreground transition-colors duration-150 ease-out hover:text-accent"
                  >
                    {POLICY_TYPE_LABELS[type]}
                  </Link>
                </dt>
                <dd className="text-sm text-muted-foreground sm:pt-0.5">
                  {CATEGORY_GLOSSES[type]}
                </dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title="Data sources">
          <p>
            Policy details and evaluation studies come from peer-reviewed research and official
            government documents, found through these collections:
          </p>
          <ul className="mt-6 border-t border-border">
            {SOURCES.map((source) => (
              <li key={source.name} className="border-b border-border">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-2.5 text-foreground transition-colors duration-150 ease-out hover:text-accent"
                >
                  {source.name}
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </ReadingSection>

        <ReadingSection title="Limitations">
          <p>
            The catalog aims to include every policy, but it has gaps. Many policies have no
            rigorous evaluation, and we may have missed relevant studies. Evidence ratings are
            our own judgment, and other reviewers could rate a policy differently. Read impact
            findings in context. Effects depend on how well a policy was implemented, whom it
            reached, and local conditions.
          </p>
        </ReadingSection>
      </div>
    </div>
  );
}

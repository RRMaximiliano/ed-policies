import {
  EVIDENCE_QUALITY_LABELS,
  EVIDENCE_QUALITY_DESCRIPTIONS,
  EvidenceQuality,
  Policy,
} from '@/types/policy';
import { ArrowUpRight } from 'lucide-react';
import { EvidenceBadge } from '@/components/policy/EvidenceBadge';
import { ReadingHeader, ReadingSection } from '@/components/layout/ReadingSection';
import policiesData from '@/data/policies.json';

const allPolicies = policiesData as Policy[];
const countryCount = new Set(allPolicies.map((policy) => policy.country)).size;

export const metadata = {
  title: 'About & Methodology | Latin America Education Policy Database',
  description:
    'Learn about our methodology for cataloging education policies, evidence quality ratings, and how to interpret policy impact findings.',
};

const METHODS = [
  {
    title: 'Randomized Controlled Trials',
    acronym: 'RCTs',
    description:
      'The gold standard for causal inference. Participants are randomly assigned to treatment or control groups.',
  },
  {
    title: 'Regression Discontinuity',
    acronym: 'RDD',
    description:
      'Exploits sharp eligibility thresholds to compare outcomes just above and below cutoffs.',
  },
  {
    title: 'Difference-in-Differences',
    acronym: 'DiD',
    description: 'Compares changes over time between treatment and comparison groups.',
  },
  {
    title: 'Instrumental Variables',
    acronym: 'IV',
    description:
      "Uses exogenous variation to isolate causal effects when randomization isn't possible.",
  },
];

const CATEGORIES = [
  { label: 'Conditional Cash Transfers', desc: 'Payments conditional on school attendance' },
  { label: 'School Feeding', desc: 'Free meals or snacks at school' },
  { label: 'Extended School Day', desc: 'Increased instructional time' },
  { label: 'Digital Inclusion', desc: 'Technology and connectivity programs' },
  { label: 'Teacher Reform', desc: 'Training, evaluation, and incentives' },
  { label: 'Vouchers/School Choice', desc: 'Subsidies for private school attendance' },
  { label: 'Higher Education Access', desc: 'Scholarships and affirmative action' },
  { label: 'Early Childhood', desc: 'Programs for children 0-5' },
  { label: 'Indigenous Education', desc: 'Bilingual and intercultural programs' },
  { label: 'Tutoring', desc: 'One-on-one or small group instruction' },
];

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
        lede={`A searchable catalog of education policies implemented across ${countryCount} countries in Latin America and the Caribbean, built for researchers, policymakers, and students.`}
      />

      <div className="space-y-16">
        <ReadingSection title="Who Is This For?">
          <p>
            This database serves researchers studying education policy and development
            economics, policy evaluators designing impact studies and identifying evidence gaps,
            and policymakers seeking evidence-based options for improving education outcomes
            across Latin America.
          </p>
        </ReadingSection>

        <ReadingSection title="Evidence Quality Ratings">
          <p>
            We rate each policy&apos;s evidence base on a five-tier scale based on the rigor and
            consistency of available evaluations:
          </p>
          <dl className="mt-6 border-t border-border">
            {(Object.keys(EVIDENCE_QUALITY_LABELS) as EvidenceQuality[]).map((quality) => (
              <div
                key={quality}
                className="grid gap-x-6 gap-y-1 border-b border-border py-3 sm:grid-cols-[10rem_1fr]"
              >
                <dt className="pt-0.5">
                  <EvidenceBadge quality={quality} />
                </dt>
                <dd className="text-sm text-muted-foreground">
                  {EVIDENCE_QUALITY_DESCRIPTIONS[quality]}
                </dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title="Study Methodologies">
          <p>
            We prioritize evaluations using rigorous methodologies that can establish causal
            impacts:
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

        <ReadingSection title="Policy Categories">
          <p>
            Policies are categorized by intervention type. Many policies span multiple
            categories:
          </p>
          <dl className="mt-6 border-t border-border">
            {CATEGORIES.map((category) => (
              <div
                key={category.label}
                className="grid gap-x-6 gap-y-0.5 border-b border-border py-2.5 sm:grid-cols-[14rem_1fr]"
              >
                <dt className="text-foreground">{category.label}</dt>
                <dd className="text-sm text-muted-foreground sm:pt-0.5">{category.desc}</dd>
              </div>
            ))}
          </dl>
        </ReadingSection>

        <ReadingSection title="Data Sources">
          <p>
            Policy information and evaluation evidence is compiled from peer-reviewed research
            and official government documentation:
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
            This database aims to be comprehensive but has limitations. Not all policies have
            been rigorously evaluated, and we may not have captured all relevant studies.
            Evidence quality ratings are our assessment and may differ from others. Impact
            findings should be interpreted in context: effects may vary by implementation
            quality, target population, and local conditions.
          </p>
        </ReadingSection>
      </div>
    </div>
  );
}

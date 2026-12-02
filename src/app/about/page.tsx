import Link from 'next/link';
import {
  EVIDENCE_QUALITY_LABELS,
  EVIDENCE_QUALITY_DESCRIPTIONS,
  POLICY_TYPE_LABELS,
  EvidenceQuality,
  PolicyType,
} from '@/types/policy';
import { ArrowUpRight, Download } from 'lucide-react';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { ReadingHeader, ReadingSection } from '@/components/layout/ReadingSection';
import { allPolicies } from '@/data/catalog';
import {
  BASE_PATH,
  CITATION_AUTHOR,
  CITATION_VERSION,
  CITATION_YEAR,
  REPO_URL,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';
const countryCount = new Set(allPolicies.map((policy) => policy.country)).size;

// Row counts at build time. scripts/export-data.mjs writes the files from the same
// policies.json before the build, one CSV row per policy and one per evaluation study.
const studyTotal = allPolicies.reduce(
  (total, policy) => total + (policy.entryType === 'documented' ? (policy.evaluations?.length ?? 0) : 0),
  0,
);
const count = new Intl.NumberFormat('en-US');

const DOWNLOADS = [
  { label: 'Policies', file: 'policies.csv', rows: `${count.format(allPolicies.length)} rows` },
  { label: 'Evaluation studies', file: 'studies.csv', rows: `${count.format(studyTotal)} rows` },
  { label: 'Full catalog', file: 'policies.json', rows: `${count.format(allPolicies.length)} records` },
];

export const metadata = {
  title: 'About and methodology | Latin America Education Policy Database',
  description:
    'How the catalog rates evidence, which study methods it weighs most, where the data comes from, and its limits.',
};

const METHODS: { title: string; acronym?: string; description: string }[] = [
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
  {
    title: 'Matching',
    acronym: 'PSM',
    description:
      'Compares participants with similar non-participants, often matched on a propensity score.',
  },
  {
    title: 'Synthetic control',
    acronym: 'SCM',
    description:
      'Builds a weighted mix of untreated places that tracks the treated one before the policy. Counted as quasi-experimental.',
  },
  {
    title: 'Descriptive or correlational studies',
    description:
      'Report outcomes or associations without a comparison that isolates the effect. They support a low rating at most.',
  },
];

const CHECKS = [
  'A listed entry needs an official source for its year and another for its current status. An entry without both is held back until they are found.',
  'A second model read every entry against its sources and flagged claims the sources did not support.',
  'Documented entries were audited against the web in December 2026. Studies that were invented or misreported were removed, and ratings were lowered where the studies did not support them.',
  'Every record shows the date it was last checked against its sources, with a link to the check log.',
  'A monthly job rechecks every cited link and lists dated items that are due, such as a law waiting to take effect.',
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
  { name: 'SITEAL (IIEP-UNESCO)', url: 'https://siteal.iiep.unesco.org/' },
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
            sources. It shows Not reviewed until someone searches for its evaluation studies, and
            No evaluation found if the search turns up none.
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
              <div key={method.title} className="border-b border-border py-3">
                <dt className="font-medium text-foreground">
                  {method.title}
                  {method.acronym && (
                    <span className="meta ml-2 text-muted-foreground">{method.acronym}</span>
                  )}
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
            For 19 Latin American countries, the starting list of national laws, programs and
            plans comes from SITEAL, the education policy information system of UNESCO&apos;s
            International Institute for Educational Planning (IIEP-UNESCO) in Buenos Aires. Each
            entry drawn from it links to its SITEAL record. Summaries, years and status were
            written and checked against official sources such as gazettes, ministries and
            legislatures. Caribbean entries come from those official sources directly.
          </p>
          <p className="mt-4">
            Evaluation studies come from peer-reviewed research and official reports, found
            through these collections:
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

        <ReadingSection title="How entries are checked" id="how-entries-are-checked">
          <p>Every entry is checked against the documents it cites.</p>
          <ul className="mt-6 border-t border-border">
            {CHECKS.map((check) => (
              <li key={check} className="border-b border-border py-3 text-sm text-muted-foreground">
                {check}
              </li>
            ))}
          </ul>
        </ReadingSection>

        <ReadingSection title="Download the data">
          <p>
            The catalog is free to download. The CSV files have one row per policy and one row
            per evaluation study, joined on the policy id. They are UTF-8 and open in Excel with
            accents intact. The JSON file holds every field of every entry.
          </p>
          <ul className="mt-6 border-t border-border">
            {DOWNLOADS.map((item) => (
              <li key={item.file} className="border-b border-border">
                <a
                  href={`${BASE_PATH}/data/${item.file}`}
                  download
                  className="flex items-baseline justify-between gap-4 py-2.5 text-foreground transition-colors duration-150 ease-out hover:text-accent"
                >
                  <span>
                    {item.label}
                    <span className="meta ml-2 text-muted-foreground">{item.file}</span>
                  </span>
                  <span className="meta flex items-center gap-2 text-muted-foreground">
                    {item.rows}
                    <Download className="h-4 w-4" aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Codes such as country, policy type and evidence level match policies.json. List
            fields are separated by semicolons. The study count is empty for a listed policy,
            because listed entries do not carry a list of evaluation studies.
          </p>
          <p className="mt-4">
            The data is released under the Creative Commons Attribution 4.0 license (CC BY 4.0):
            you can reuse it for any purpose if you credit the source. The code is released under
            the MIT license.
          </p>
          <h3 className="mt-8 font-sans text-base font-medium tracking-normal text-foreground">
            How to cite
          </h3>
          <p className="mt-2 text-foreground">
            {CITATION_AUTHOR}. {CITATION_YEAR}. <em>{SITE_NAME}</em>. Version {CITATION_VERSION}.{' '}
            {SITE_URL}
          </p>
          <p className="mt-4">
            To cite one policy, cite its page, which has a stable address under /policies. The{' '}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              repository
            </a>{' '}
            has a CITATION.cff file, so GitHub can export this citation as APA or BibTeX.
          </p>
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

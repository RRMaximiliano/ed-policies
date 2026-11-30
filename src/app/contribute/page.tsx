import { ArrowUpRight } from 'lucide-react';
import { ReadingHeader, ReadingSection } from '@/components/layout/ReadingSection';

export const metadata = {
  title: 'Contribute | Latin America Education Policy Database',
  description:
    'Learn how to contribute new policies, corrections, or evaluation evidence to the Latin America Education Policy Database.',
};

const CHECKLIST = [
  'All required fields are filled out',
  'Country code matches our standard list',
  'Policy types and populations use valid values',
  'Dates and numbers are accurate',
  'Summaries are clear and factual',
  'Evidence quality rating is justified',
  'All evaluation studies have proper citations',
  'DOIs or URLs provided where available',
  'Key findings are supported by the cited sources',
  'JSON is valid and properly formatted',
];

export default function ContributePage() {
  return (
    <div className="shell-article">
      <ReadingHeader
        title="Contribute to the database"
        lede="This database is a community resource. We welcome contributions of new policies, corrections to existing entries, and additional evaluation evidence."
      />

      <div className="space-y-16">
        <ReadingSection title="How to Contribute">
          <h3 className="font-sans text-base font-medium tracking-normal text-foreground">
            Via GitHub <span className="meta ml-2 text-accent">Recommended</span>
          </h3>
          <p className="mt-2">
            Fork the repository, add or edit entries in{' '}
            <code className="font-mono text-[0.875em] text-foreground">policies.json</code>, and
            submit a Pull Request with sources for all claims.
          </p>
          <a
            href="https://github.com/RRMaximiliano/ed-policies"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm text-accent underline-offset-4 hover:underline"
          >
            View repository
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <h3 className="mt-8 font-sans text-base font-medium tracking-normal text-foreground">
            Via Email
          </h3>
          <p className="mt-2">
            Send policy information or corrections directly to our team with relevant details and
            source citations.
          </p>
        </ReadingSection>

        <ReadingSection title="Policy Entry Template">
          <p>Each policy entry should include the following information:</p>
          <pre className="mt-6 overflow-x-auto bg-muted p-5 font-mono text-xs leading-relaxed text-foreground">
{`{
  "id": "unique-policy-slug",
  "name": "Full Policy Name",
  "nameLocal": "Name in Local Language (optional)",
  "acronym": "ACRONYM (optional)",

  "country": "country-code",
  "yearStart": 2020,
  "yearEnd": null,
  "isActive": true,

  "policyTypes": ["cct", "school-feeding"],
  "affectedPopulations": ["primary", "low-income"],

  "summaryShort": "1-2 sentence description for cards",
  "summaryLong": "1-2 paragraph detailed description",
  "objectives": [
    "First objective",
    "Second objective"
  ],
  "mechanisms": "How the policy works",
  "coverage": "Number of beneficiaries",

  "evidenceQuality": "high|moderate|emerging|low|none",
  "impactSummary": "Overview of evidence findings",
  "keyOutcomes": [
    {
      "metric": "Outcome measure",
      "effect": "Effect size or description",
      "source": "Author Year"
    }
  ],
  "evaluations": [
    {
      "authors": "Author Names",
      "year": 2020,
      "title": "Study Title",
      "methodology": "rct|quasi-experimental|etc",
      "journal": "Journal Name",
      "doi": "10.xxxx/xxxxx",
      "keyFinding": "Main finding from the study"
    }
  ],
  "keyReferences": []
}`}
          </pre>
        </ReadingSection>

        <ReadingSection title="Submission Checklist">
          <ol className="border-t border-border">
            {CHECKLIST.map((item, idx) => (
              <li
                key={item}
                className="grid grid-cols-[2.5rem_1fr] border-b border-border py-2.5 text-sm"
              >
                <span className="meta pt-0.5 text-muted-foreground">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </ReadingSection>

        <ReadingSection title="Valid Field Values">
          <div className="space-y-8">
            <FieldValueGroup
              title="Countries"
              values={[
                'argentina', 'bolivia', 'brazil', 'chile', 'colombia', 'costa-rica', 'cuba',
                'dominican-republic', 'ecuador', 'el-salvador', 'guatemala', 'haiti', 'honduras',
                'jamaica', 'mexico', 'nicaragua', 'panama', 'paraguay', 'peru', 'uruguay',
                'venezuela',
              ]}
            />

            <FieldValueGroup
              title="Policy Types"
              values={[
                'cct', 'school-feeding', 'digital-inclusion', 'teacher-reform', 'vouchers',
                'higher-ed-access', 'early-childhood', 'extended-day', 'indigenous-ed',
                'tutoring', 'curriculum', 'infrastructure', 'governance',
              ]}
            />

            <FieldValueGroup
              title="Affected Populations"
              values={[
                'early-childhood', 'primary', 'secondary', 'tertiary', 'indigenous',
                'rural', 'low-income', 'women-girls', 'teachers', 'all',
              ]}
            />

            <FieldValueGroup
              title="Study Methodologies"
              values={[
                'rct', 'quasi-experimental', 'regression-discontinuity',
                'difference-in-differences', 'instrumental-variables', 'propensity-score',
                'descriptive', 'qualitative', 'systematic-review', 'meta-analysis',
              ]}
            />
          </div>
        </ReadingSection>

        <ReadingSection title="Questions?">
          <p>
            If you have questions about contributing or need help with the submission process,
            please open an issue on GitHub or contact us directly. We appreciate your
            contributions to making this resource more comprehensive and accurate.
          </p>
        </ReadingSection>
      </div>
    </div>
  );
}

function FieldValueGroup({ title, values }: { title: string; values: string[] }) {
  return (
    <div>
      <h3 className="meta tracking-[0.05em] text-muted-foreground">{title}</h3>
      <p className="mt-2 font-mono text-[0.8125rem] leading-relaxed text-foreground">
        {values.join(', ')}
      </p>
    </div>
  );
}

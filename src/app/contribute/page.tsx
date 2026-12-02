import { ArrowUpRight } from 'lucide-react';
import { ReadingHeader, ReadingSection } from '@/components/layout/ReadingSection';

export const metadata = {
  title: 'Contribute | Latin America Education Policy Database',
  description:
    'How to add a policy, correct an entry, or add an evaluation study to the Latin America Education Policy Database.',
};

const CHECKLIST = [
  'All required fields are filled out',
  'Country codes match the list below',
  'Policy types and populations use the values listed below',
  'Dates and numbers are accurate',
  'Summaries are clear and factual',
  'The evidence rating follows the scale on the About page',
  'Every evaluation study has a full citation',
  'DOIs or URLs are included where available',
  'Key findings are supported by the cited sources',
  'npm run validate passes',
];

export default function ContributePage() {
  return (
    <div className="shell-article">
      <ReadingHeader
        title="Contribute to the database"
        lede="Anyone can add a policy, correct an entry, or add an evaluation study."
      />

      <div className="space-y-16">
        <ReadingSection title="How to contribute">
          <h3 className="font-sans text-base font-medium tracking-normal text-foreground">
            On GitHub <span className="meta ml-2 text-accent">Recommended</span>
          </h3>
          <p className="mt-2">
            Fork the repository, add or edit entries in{' '}
            <code className="font-mono text-[0.875em] text-foreground">policies.json</code>, and
            open a pull request. Cite a source for every claim.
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
            By email
          </h3>
          <p className="mt-2">
            Send the policy details or the correction to the team, with a source for each claim.
          </p>
        </ReadingSection>

        <ReadingSection title="Entry template">
          <p>
            An entry is documented or listed. A documented entry, below, has the full review. A
            listed entry has the instrument, the year, one sentence on what the policy does, and
            at least one source with the date you opened it. Its evidence is{' '}
            <code className="font-mono text-[0.875em] text-foreground">not-reviewed</code> until
            someone searches for evaluation studies. A search that finds none makes it{' '}
            <code className="font-mono text-[0.875em] text-foreground">none</code>, with the date
            and the search log; one that finds studies makes it a documented entry.
            CONTRIBUTING.md in the repository has the listed template and its rules.
          </p>
          <pre className="mt-6 overflow-x-auto bg-muted p-5 font-mono text-xs leading-relaxed text-foreground">
{`{
  "id": "unique-policy-slug",
  "entryType": "documented",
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

        <ReadingSection title="Before you submit">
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

        <ReadingSection title="Valid field values">
          <div className="space-y-8">
            <FieldValueGroup
              title="Countries"
              values={[
                'antigua-and-barbuda', 'argentina', 'bahamas', 'barbados', 'belize',
                'bolivia', 'brazil', 'chile', 'colombia', 'costa-rica', 'cuba', 'dominica',
                'dominican-republic', 'ecuador', 'el-salvador', 'grenada', 'guatemala',
                'guyana', 'haiti', 'honduras', 'jamaica', 'mexico', 'nicaragua', 'panama',
                'paraguay', 'peru', 'saint-kitts-and-nevis', 'saint-lucia',
                'saint-vincent-and-the-grenadines', 'suriname', 'trinidad-and-tobago',
                'uruguay', 'venezuela',
              ]}
            />

            <FieldValueGroup
              title="Policy types"
              values={[
                'cct', 'school-feeding', 'digital-inclusion', 'teacher-reform', 'vouchers',
                'higher-ed-access', 'early-childhood', 'extended-day', 'indigenous-ed',
                'tutoring', 'curriculum', 'infrastructure', 'governance', 'tvet',
                'inclusive-ed', 'assessment', 'adult-ed', 'financing', 'access',
              ]}
            />

            <FieldValueGroup
              title="Instrument types"
              values={['law', 'decree', 'program', 'plan']}
            />

            <FieldValueGroup
              title="Affected populations"
              values={[
                'early-childhood', 'primary', 'secondary', 'tertiary', 'indigenous',
                'rural', 'low-income', 'women-girls', 'teachers', 'all',
              ]}
            />

            <FieldValueGroup
              title="Study methods"
              values={[
                'rct', 'quasi-experimental', 'regression-discontinuity',
                'difference-in-differences', 'instrumental-variables', 'propensity-score',
                'descriptive', 'qualitative', 'systematic-review', 'meta-analysis',
              ]}
            />
          </div>
        </ReadingSection>

        <ReadingSection title="Questions">
          <p>
            Open an issue on GitHub with questions about contributing or for help with a
            submission.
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

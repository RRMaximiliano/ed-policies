import { FileJson, CheckSquare, ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Contribute | Latin America Education Policy Database',
  description:
    'Learn how to contribute new policies, corrections, or evaluation evidence to the Latin America Education Policy Database.',
};

export default function ContributePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Page header */}
      <div className="border-b border-border bg-white">
        <div className="shell-article py-12 md:py-16">
          <h1 className="font-display text-3xl md:text-5xl font-semibold leading-tight tracking-tight text-foreground mb-5">
            Contribute to the database
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-prose">
            This database is a community resource. We welcome contributions of new policies,
            corrections to existing entries, and additional evaluation evidence.
          </p>
        </div>
      </div>

      <div className="shell-article py-12 md:py-16">
        {/* How to Contribute */}
        <section className="mb-16">
          <SectionHeader>How to Contribute</SectionHeader>
          <div className="max-w-prose space-y-6 text-muted-foreground leading-relaxed">
            <div>
              <h3 className="font-medium text-foreground mb-2">Via GitHub <span className="text-xs text-accent uppercase tracking-wide ml-2">Recommended</span></h3>
              <p className="mb-3">
                Fork the repository, add or edit entries in <code className="bg-muted px-1.5 py-0.5 text-foreground text-sm">policies.json</code>,
                and submit a Pull Request with sources for all claims.
              </p>
              <a
                href="https://github.com/RRMaximiliano/ed-policies"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
              >
                View repository
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-2">Via Email</h3>
              <p>
                Send policy information or corrections directly to our team with relevant details and source citations.
              </p>
            </div>
          </div>
        </section>

        {/* Policy Entry Template */}
        <section className="mb-16">
          <SectionHeader>Policy Entry Template</SectionHeader>
          <p className="max-w-prose text-muted-foreground mb-6 leading-relaxed">
            Each policy entry should include the following information:
          </p>

          <div className="bg-white border border-border overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4 bg-muted border-b border-border">
              <FileJson className="h-5 w-5 text-accent" />
              <span className="font-medium text-foreground">Required Fields</span>
            </div>
            <pre className="p-5 overflow-x-auto text-xs text-muted-foreground leading-relaxed">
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
          </div>
        </section>

        {/* Submission Checklist */}
        <section className="mb-16">
          <SectionHeader>Submission Checklist</SectionHeader>
          <div className="bg-white border border-border">
            <div className="flex items-center gap-3 px-5 py-4 bg-muted border-b border-border">
              <CheckSquare className="h-5 w-5 text-accent" />
              <span className="font-medium text-foreground">Before Submitting</span>
            </div>
            <ul className="p-5 space-y-3">
              {[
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
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CheckSquare className="h-4 w-4 text-evidence-high mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Valid Field Values */}
        <section className="mb-16">
          <SectionHeader>Valid Field Values</SectionHeader>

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
        </section>

        {/* Questions */}
        <section>
          <SectionHeader>Questions?</SectionHeader>
          <div className="bg-muted border-l-4 border-accent p-6">
            <p className="max-w-prose text-muted-foreground leading-relaxed">
              If you have questions about contributing or need help with the submission process, please
              open an issue on GitHub or contact us directly. We appreciate your contributions to making
              this resource more comprehensive and accurate.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <h2 className="font-display text-2xl text-foreground">{children}</h2>
      <div className="flex-1 h-[1px] bg-border" />
    </div>
  );
}

function FieldValueGroup({ title, values }: { title: string; values: string[] }) {
  return (
    <div>
      <h3 className="font-medium text-foreground mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => (
          <span
            key={value}
            className="font-mono text-xs bg-white border border-border px-2.5 py-1.5 text-muted-foreground hover:border-accent/50 hover:text-foreground transition-colors"
          >
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}

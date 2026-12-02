import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { ReadingHeader, ReadingSection } from '@/components/layout/ReadingSection';
import { getDictionary } from '@/i18n/dictionaries';
import { alternates } from '@/i18n/metadata';
import type { Lang } from '@/i18n/paths';

// /contribute and /es/contribute. The entry template and the field values are
// code, so they stay as written in both languages.

export function contributeMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  return {
    title: t.meta.title(t.contribute.metaTitle, t.site.name),
    description: t.contribute.metaDescription,
    alternates: alternates(lang, '/contribute'),
  };
}

export function ContributePage({ lang }: { lang: Lang }) {
  const c = getDictionary(lang).contribute;
  return (
    <div className="shell-article">
      <ReadingHeader title={c.title} lede={c.lede} />

      <div className="space-y-16">
        <ReadingSection title={c.howTitle}>
          <h3 className="font-sans text-base font-medium tracking-normal text-foreground">
            {c.github} <span className="meta ml-2 text-accent">{c.recommended}</span>
          </h3>
          <p className="mt-2">
            {c.githubBody.before}
            <code className="font-mono text-[0.875em] text-foreground">policies.json</code>
            {c.githubBody.after}
          </p>
          <a
            href="https://github.com/RRMaximiliano/ed-policies"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm text-accent underline-offset-4 hover:underline"
          >
            {c.viewRepo}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <h3 className="mt-8 font-sans text-base font-medium tracking-normal text-foreground">
            {c.email}
          </h3>
          <p className="mt-2">{c.emailBody}</p>
        </ReadingSection>

        <ReadingSection title={c.templateTitle}>
          <p>
            {c.templateBody.before}
            <code className="font-mono text-[0.875em] text-foreground">not-reviewed</code>
            {c.templateBody.middle}
            <code className="font-mono text-[0.875em] text-foreground">none</code>
            {c.templateBody.after}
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

        <ReadingSection title={c.checklistTitle}>
          <ol className="border-t border-border">
            {c.checklist.map((item, idx) => (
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

        <ReadingSection title={c.fieldsTitle}>
          <div className="space-y-8">
            <FieldValueGroup
              title={c.fields.countries}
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
              title={c.fields.policyTypes}
              values={[
                'cct', 'school-feeding', 'digital-inclusion', 'teacher-reform', 'vouchers',
                'higher-ed-access', 'early-childhood', 'extended-day', 'indigenous-ed',
                'tutoring', 'curriculum', 'infrastructure', 'governance', 'tvet',
                'inclusive-ed', 'assessment', 'adult-ed', 'financing', 'access',
              ]}
            />

            <FieldValueGroup
              title={c.fields.instruments}
              values={['law', 'decree', 'program', 'plan']}
            />

            <FieldValueGroup
              title={c.fields.populations}
              values={[
                'early-childhood', 'primary', 'secondary', 'tertiary', 'indigenous',
                'rural', 'low-income', 'women-girls', 'teachers', 'all',
              ]}
            />

            <FieldValueGroup
              title={c.fields.methods}
              values={[
                'rct', 'quasi-experimental', 'regression-discontinuity',
                'difference-in-differences', 'instrumental-variables', 'propensity-score',
                'descriptive', 'qualitative', 'systematic-review', 'meta-analysis',
              ]}
            />
          </div>
        </ReadingSection>

        <ReadingSection title={c.questionsTitle}>
          <p>{c.questionsBody}</p>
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

import Link from 'next/link';
import {
  Policy,
  DocumentedPolicy,
  Source,
  COUNTRY_LABELS,
  POLICY_TYPE_LABELS,
  AFFECTED_POPULATION_LABELS,
  EVIDENCE_QUALITY_DESCRIPTIONS,
  IMPLEMENTATION_STATUS_LABELS,
  INSTRUMENT_TYPE_LABELS,
  STUDY_METHODOLOGY_LABELS,
} from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { distinctNameLocal, formatYears } from '@/lib/format';
import { REPO_URL } from '@/lib/site';
import { ArrowUpRight } from 'lucide-react';

interface PolicyRecordProps {
  policy: Policy;
  /**
   * Name of the documented entry a listed entry points to (relatedDocumented).
   * The caller resolves it, so this component never imports the full catalog:
   * the home dialog uses the light index, static pages the catalog.
   */
  relatedName?: string;
  /** 'h1' on standalone pages, 'h2' inside the dialog (which carries its own sr-only DialogTitle). */
  headingLevel?: 'h1' | 'h2';
  /**
   * Extra classes on the Categories/Populations block. The record page passes
   * 'xl:hidden' because it shows the same taxonomy in its sticky facts rail at xl;
   * the dialog leaves this empty.
   */
  taxonomyClassName?: string;
}

type SectionHeadingTag = 'h2' | 'h3';

export function PolicyRecord({
  policy,
  relatedName,
  headingLevel = 'h2',
  taxonomyClassName = '',
}: PolicyRecordProps) {
  const Heading = headingLevel;
  const sectionHeading: SectionHeadingTag = headingLevel === 'h1' ? 'h2' : 'h3';

  const taxonomy = (
    <dl className={`mt-12 border-t border-border ${taxonomyClassName}`}>
      <FactRow label="Categories">
        {policy.policyTypes.map((type, idx) => (
          <span key={type}>
            {idx > 0 && ', '}
            <Link
              href={`/topics/${type}`}
              className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
            >
              {POLICY_TYPE_LABELS[type]}
            </Link>
          </span>
        ))}
      </FactRow>
      <FactRow label="Target populations">
        {policy.affectedPopulations.map((pop) => AFFECTED_POPULATION_LABELS[pop]).join(', ')}
      </FactRow>
    </dl>
  );

  const sources = (
    <>
      {policy.sources && policy.sources.length > 0 && (
        <Section title="Sources" as={sectionHeading}>
          <SourceList sources={policy.sources} />
        </Section>
      )}
      <p className="mt-6 max-w-[65ch] text-sm text-muted-foreground">
        Checked against its sources on {formatSearchDate(policy.lastChecked.date)} (
        <a
          href={`${REPO_URL}/blob/main/${policy.lastChecked.log}`}
          className="text-accent underline-offset-4 hover:underline"
        >
          check log
        </a>
        ).
      </p>
    </>
  );

  const related = policy.entryType === 'listed' && policy.relatedDocumented
    ? { id: policy.relatedDocumented, name: relatedName ?? policy.relatedDocumented }
    : undefined;

  const nameLocal = distinctNameLocal(policy);

  return (
    <div className="break-words">
      <header>
        <p className="meta flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
          <EvidenceMeter quality={policy.evidenceQuality} phrase />
          <span aria-hidden>·</span>
          <span>{IMPLEMENTATION_STATUS_LABELS[policy.implementationStatus]}</span>
          {policy.isActive && (
            <>
              <span aria-hidden>·</span>
              <span>Active</span>
            </>
          )}
        </p>
        <Heading className="mt-4 pr-8 text-[2rem] leading-[1.05] tracking-[-0.02em] text-foreground [overflow-wrap:break-word] md:text-[2.5rem]">
          <PolicyName name={policy.name} />
          {policy.acronym && (
            <span className="ml-3 whitespace-nowrap text-muted-foreground">{policy.acronym}</span>
          )}
        </Heading>
        {nameLocal && <p className="mt-2 italic text-muted-foreground">{nameLocal}</p>}
        <p className="meta mt-5 flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
          <span className="text-foreground">{COUNTRY_LABELS[policy.country]}</span>
          {policy.jurisdiction && (
            <>
              <span aria-hidden>·</span>
              <span className="text-foreground">{policy.jurisdiction}</span>
            </>
          )}
          <span aria-hidden>·</span>
          <span>{formatYears(policy)}</span>
        </p>
        {policy.instrument && (
          <p className="meta mt-1 text-muted-foreground">
            {INSTRUMENT_TYPE_LABELS[policy.instrument.type]}
            {policy.instrument.reference && <>, {policy.instrument.reference}</>}
          </p>
        )}
        {policy.coverage && (
          <p className="mt-2 max-w-[65ch] text-sm text-muted-foreground">{policy.coverage}</p>
        )}
      </header>

      {policy.entryType === 'documented' ? (
        <>
          <DocumentedBody policy={policy} as={sectionHeading} taxonomy={taxonomy} />
          {sources}
        </>
      ) : (
        <>
          <Section title="Summary" as={sectionHeading}>
            <p className="max-w-[65ch] text-foreground">{policy.summaryShort}</p>
          </Section>
          {taxonomy}
          {sources}
          {policy.evidenceSearch && (
            <p className="mt-8 max-w-[65ch] text-muted-foreground">
              Searched for evaluation studies on {formatSearchDate(policy.evidenceSearch.searchedAt)}{' '}
              and found none ({policy.evidenceSearch.searches} searches,{' '}
              <a
                href={`${REPO_URL}/blob/main/${policy.evidenceSearch.log}`}
                className="text-accent underline-offset-4 hover:underline"
              >
                search log
              </a>
              ).
            </p>
          )}
          {related && (
            <p className="mt-8 max-w-[65ch] text-muted-foreground">
              Evaluation evidence for this policy is on{' '}
              <Link
                href={`/policies/${related.id}`}
                className="text-accent underline-offset-4 hover:underline"
              >
                {related.name}
              </Link>
              .
            </p>
          )}
          <p className={`${policy.evidenceSearch || related ? 'mt-3' : 'mt-8'} max-w-[65ch] text-muted-foreground`}>
            Know of an evaluation study of this policy?{' '}
            <Link href="/contribute" className="text-accent underline-offset-4 hover:underline">
              Add it to the catalog
            </Link>
            .
          </p>
        </>
      )}
    </div>
  );
}

function DocumentedBody({
  policy,
  as,
  taxonomy,
}: {
  policy: DocumentedPolicy;
  as: SectionHeadingTag;
  taxonomy: React.ReactNode;
}) {
  const evaluations = policy.evaluations ?? [];
  const references = policy.keyReferences ?? [];

  return (
    <>
      <Section title="Summary" as={as}>
        <p className="max-w-[65ch] text-foreground">{policy.summaryLong}</p>
      </Section>

      <Section title="Objectives" as={as}>
        <ol className="max-w-[65ch] space-y-2">
          {policy.objectives.map((objective, idx) => (
            <li key={idx} className="grid grid-cols-[2rem_1fr]">
              <span className="meta pt-1 text-muted-foreground">{idx + 1}.</span>
              <span>{objective}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Mechanisms" as={as}>
        <p className="max-w-[65ch]">{policy.mechanisms}</p>
      </Section>

      {taxonomy}

      <Section
        title="Evidence and impact"
        as={as}
        aside={
          <EvidenceMeter quality={policy.evidenceQuality} />
        }
      >
        <p className="max-w-[65ch] text-sm text-muted-foreground">
          {EVIDENCE_QUALITY_DESCRIPTIONS[policy.evidenceQuality]}
        </p>
        <p className="mt-4 max-w-[65ch]">{policy.impactSummary}</p>

        {policy.keyOutcomes.length > 0 && (
          <dl className="mt-8 border-t border-border">
            {policy.keyOutcomes.map((outcome, idx) => (
              <div
                key={idx}
                className="grid gap-x-8 gap-y-1 border-b border-border py-3 sm:grid-cols-[minmax(0,13rem)_1fr]"
              >
                <dt className="font-medium text-foreground">{outcome.metric}</dt>
                <dd>
                  {outcome.effect}
                  {outcome.source && (
                    <span className="meta mt-1 block text-muted-foreground">{outcome.source}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Section>

      <Section title="Evaluation studies" as={as}>
        {evaluations.length > 0 ? (
          <ol className="space-y-8">
            {evaluations.map((study, idx) => (
              <li key={idx} className="grid grid-cols-[2rem_1fr]">
                <span className="meta pt-1 text-muted-foreground">{idx + 1}.</span>
                <div className="min-w-0">
                  <p className="font-medium leading-snug text-foreground">{study.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {study.authors} ({study.year})
                    {study.journal && <>, {study.journal}</>}
                  </p>
                  <p className="meta mt-2 text-muted-foreground">
                    {STUDY_METHODOLOGY_LABELS[study.methodology]}
                  </p>
                  <blockquote className="mt-3 max-w-[60ch] pl-6 text-muted-foreground">
                    &ldquo;{study.keyFinding}&rdquo;
                  </blockquote>
                  {(study.doi || study.url) && (
                    <a
                      href={study.doi ? `https://doi.org/${study.doi}` : study.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="meta mt-3 inline-block break-all normal-case text-accent underline-offset-4 hover:underline"
                    >
                      {study.doi ? `doi:${study.doi}` : 'View source'}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="max-w-[65ch]">
            <p className="text-foreground">No evaluation studies yet.</p>
            <p className="mt-1 text-muted-foreground">
              We found no evaluation study that estimates its effect. The catalog lists it because
              it happened, which also makes it a candidate for future research.
            </p>
          </div>
        )}
      </Section>

      {references.length > 0 && (
        <Section title="Key references" as={as}>
          <ul className="max-w-[65ch] space-y-3">
            {references.map((ref, idx) => (
              <li key={idx} className="pl-6 -indent-6 text-sm text-muted-foreground">
                {ref.authors} ({ref.year}). <em>{ref.title}</em>. {ref.source}.
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1.5 text-accent underline-offset-4 hover:underline"
                  >
                    Source
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}

function Section({
  title,
  as: SectionHeading,
  aside,
  children,
}: {
  title: string;
  as: SectionHeadingTag;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 border-t border-border pt-6">
      <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <SectionHeading className="text-[1.375rem] text-foreground">{title}</SectionHeading>
        {aside}
      </div>
      {children}
    </section>
  );
}

function formatSearchDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function SourceList({ sources }: { sources: Source[] }) {
  return (
    <ul className="max-w-[65ch] border-t border-border">
      {sources.map((source) => (
        <li
          key={source.url}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border py-3"
        >
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-1 text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
          >
            {source.label}
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 self-center text-muted-foreground" aria-hidden />
          </a>
          <span className="meta text-muted-foreground">Accessed {source.accessed}</span>
        </li>
      ))}
    </ul>
  );
}

function FactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-1 border-b border-border py-3 sm:grid-cols-[minmax(0,13rem)_1fr]">
      <dt className="meta pt-0.5 text-muted-foreground">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

import Link from 'next/link';
import {
  Policy,
  COUNTRY_LABELS,
  POLICY_TYPE_LABELS,
  AFFECTED_POPULATION_LABELS,
  EVIDENCE_QUALITY_LABELS,
  EVIDENCE_QUALITY_DESCRIPTIONS,
  IMPLEMENTATION_STATUS_LABELS,
  STUDY_METHODOLOGY_LABELS,
} from '@/types/policy';
import { EVIDENCE_BADGE_CLASSES } from '@/lib/evidence';
import { formatYears } from '@/lib/format';

interface PolicyRecordProps {
  policy: Policy;
  /** 'h1' on standalone pages, 'h2' inside the dialog (which carries its own sr-only DialogTitle). */
  headingLevel?: 'h1' | 'h2';
  /**
   * Extra classes on the Categories/Populations block. The record page passes
   * 'xl:hidden' because it shows the same taxonomy in its sticky facts rail at xl;
   * the dialog leaves this empty.
   */
  taxonomyClassName?: string;
}

export function PolicyRecord({
  policy,
  headingLevel = 'h2',
  taxonomyClassName = '',
}: PolicyRecordProps) {
  const Heading = headingLevel;
  const SectionHeading = headingLevel === 'h1' ? 'h2' : 'h3';
  const evaluations = policy.evaluations ?? [];
  const references = policy.keyReferences ?? [];

  const section = (title: string, children: React.ReactNode, aside?: React.ReactNode) => (
    <section className="mt-12 border-t border-border pt-6">
      <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <SectionHeading className="text-[1.375rem] text-foreground">{title}</SectionHeading>
        {aside}
      </div>
      {children}
    </section>
  );

  return (
    <div className="break-words">
      <header>
        <p className="meta flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
          <span className={EVIDENCE_BADGE_CLASSES[policy.evidenceQuality]}>
            {EVIDENCE_QUALITY_LABELS[policy.evidenceQuality]}
            {policy.evidenceQuality !== 'none' && ' evidence'}
          </span>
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
          {withSlashBreaks(policy.name)}
          {policy.acronym && (
            <span className="ml-3 whitespace-nowrap text-muted-foreground">{policy.acronym}</span>
          )}
        </Heading>
        {policy.nameLocal && (
          <p className="mt-2 italic text-muted-foreground">{policy.nameLocal}</p>
        )}
        <p className="meta mt-5 text-muted-foreground">
          <span className="text-foreground">{COUNTRY_LABELS[policy.country]}</span>
          <span aria-hidden className="mx-3">
            ·
          </span>
          {formatYears(policy)}
        </p>
        {policy.coverage && (
          <p className="mt-2 max-w-[65ch] text-sm text-muted-foreground">{policy.coverage}</p>
        )}
      </header>

      {section(
        'Summary',
        <p className="max-w-[65ch] text-foreground">{policy.summaryLong}</p>
      )}

      {section(
        'Objectives',
        <ol className="max-w-[65ch] space-y-2">
          {policy.objectives.map((objective, idx) => (
            <li key={idx} className="grid grid-cols-[2rem_1fr]">
              <span className="meta pt-1 text-muted-foreground">{idx + 1}.</span>
              <span>{objective}</span>
            </li>
          ))}
        </ol>
      )}

      {section('Mechanisms', <p className="max-w-[65ch]">{policy.mechanisms}</p>)}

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

      {section(
        'Evidence and impact',
        <>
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
                      <span className="meta mt-1 block text-muted-foreground">
                        {outcome.source}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </>,
        <span className={`meta ${EVIDENCE_BADGE_CLASSES[policy.evidenceQuality]}`}>
          {EVIDENCE_QUALITY_LABELS[policy.evidenceQuality]}
        </span>
      )}

      {section(
        'Evaluation studies',
        evaluations.length > 0 ? (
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
              This policy has not been systematically evaluated. It is cataloged because it
              happened, and that makes it a candidate for future research.
            </p>
          </div>
        )
      )}

      {references.length > 0 &&
        section(
          'Key references',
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
        )}
    </div>
  );
}

// Names like "PROGRESA/Oportunidades/Prospera" have no spaces; allow a line
// break after each slash instead of mid-word.
function withSlashBreaks(name: string) {
  return name.split('/').map((part, idx, parts) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <>
          /<wbr />
        </>
      )}
    </span>
  ));
}

function FactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-1 border-b border-border py-3 sm:grid-cols-[minmax(0,13rem)_1fr]">
      <dt className="meta pt-0.5 text-muted-foreground">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

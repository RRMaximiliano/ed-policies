import Link from 'next/link';
import { PolicyView, Source } from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { evidenceDisplay } from '@/lib/evidence';
import { distinctNameLocal, formatDate, formatYears } from '@/lib/format';
import { REPO_URL } from '@/lib/site';
import { localizeHref } from '@/i18n/paths';
import type { Dictionary } from '@/i18n/en';
import { ArrowUpRight } from 'lucide-react';

interface PolicyRecordProps {
  policy: PolicyView;
  /**
   * The page's dictionary. A prop, not useT(), because the record page renders
   * this on the server and the home dialog on the client.
   */
  t: Dictionary;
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
  t,
  relatedName,
  headingLevel = 'h2',
  taxonomyClassName = '',
}: PolicyRecordProps) {
  const Heading = headingLevel;
  const sectionHeading: SectionHeadingTag = headingLevel === 'h1' ? 'h2' : 'h3';
  const href = (path: string) => localizeHref(t.lang, path);
  // Text that is still English on a page in another language.
  const textLang = policy.untranslated ? 'en' : undefined;

  const taxonomy = (
    <dl className={`mt-12 border-t border-border ${taxonomyClassName}`}>
      <FactRow label={t.record.categories}>
        {policy.policyTypes.map((type, idx) => (
          <span key={type}>
            {idx > 0 && ', '}
            <Link
              href={href(`/topics/${type}`)}
              className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:decoration-accent"
            >
              {t.labels.policyType[type]}
            </Link>
          </span>
        ))}
      </FactRow>
      <FactRow label={t.record.populations}>
        {policy.affectedPopulations.map((pop) => t.labels.population[pop]).join(', ')}
      </FactRow>
    </dl>
  );

  const sources = (
    <>
      {policy.sources && policy.sources.length > 0 && (
        <Section title={t.record.sources} as={sectionHeading}>
          <SourceList sources={policy.sources} t={t} />
        </Section>
      )}
      <p className="mt-6 max-w-[65ch] text-sm text-muted-foreground">
        {t.record.checked.before(formatDate(policy.lastChecked.date, t))}
        <a
          href={`${REPO_URL}/blob/main/${policy.lastChecked.log}`}
          className="text-accent underline-offset-4 hover:underline"
        >
          {t.record.checked.link}
        </a>
        {t.record.checked.after}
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
          <EvidenceMeter quality={evidenceDisplay(policy)} t={t} phrase />
          <span aria-hidden>·</span>
          <span>{t.labels.status[policy.implementationStatus]}</span>
          {policy.isActive && (
            <>
              <span aria-hidden>·</span>
              <span>{t.record.active}</span>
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
          <span className="text-foreground">{t.labels.country[policy.country]}</span>
          {policy.jurisdiction && (
            <>
              <span aria-hidden>·</span>
              <span className="text-foreground">{policy.jurisdiction}</span>
            </>
          )}
          <span aria-hidden>·</span>
          <span>{formatYears(policy, t)}</span>
        </p>
        <p className="meta mt-1 flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
          <span className="text-foreground">{t.labels.layer[policy.layer]}</span>
          {/* A plan or program instrument names its layer already: show only its reference. */}
          {policy.instrument && (policy.instrument.type !== policy.layer || policy.instrument.reference) && (
            <>
              <span aria-hidden>·</span>
              <span>
                {policy.instrument.type === policy.layer
                  ? policy.instrument.reference
                  : (
                    <>
                      {t.labels.instrument[policy.instrument.type]}
                      {policy.instrument.reference && <>, {policy.instrument.reference}</>}
                    </>
                  )}
              </span>
            </>
          )}
        </p>
        {policy.coverage && (
          <p lang={textLang} className="mt-2 max-w-[65ch] text-sm text-muted-foreground">
            {policy.coverage}
          </p>
        )}
        {policy.untranslated && t.record.untranslated && (
          <p className="mt-4 max-w-[65ch] text-sm text-muted-foreground">
            {t.record.untranslated}
          </p>
        )}
      </header>

      {policy.entryType === 'documented' ? (
        <>
          <DocumentedBody policy={policy} t={t} textLang={textLang} as={sectionHeading} taxonomy={taxonomy} />
          {sources}
        </>
      ) : (
        <>
          <Section title={t.record.summary} as={sectionHeading}>
            <p lang={textLang} className="max-w-[65ch] text-foreground">
              {policy.summaryShort}
            </p>
          </Section>
          {taxonomy}
          {sources}
          {policy.evidenceSearch && (
            <p className="mt-8 max-w-[65ch] text-muted-foreground">
              {t.record.searched.before(
                formatDate(policy.evidenceSearch.searchedAt, t),
                policy.evidenceSearch.searches
              )}
              <a
                href={`${REPO_URL}/blob/main/${policy.evidenceSearch.log}`}
                className="text-accent underline-offset-4 hover:underline"
              >
                {t.record.searched.link}
              </a>
              {t.record.searched.after}
            </p>
          )}
          {related && (
            <p className="mt-8 max-w-[65ch] text-muted-foreground">
              {t.record.relatedEvidence.before}
              <Link
                href={href(`/policies/${related.id}`)}
                className="text-accent underline-offset-4 hover:underline"
              >
                {related.name}
              </Link>
              {t.record.relatedEvidence.after}
            </p>
          )}
          <p className={`${policy.evidenceSearch || related ? 'mt-3' : 'mt-8'} max-w-[65ch] text-muted-foreground`}>
            {t.record.addStudy.before}
            <Link href={href('/contribute')} className="text-accent underline-offset-4 hover:underline">
              {t.record.addStudy.link}
            </Link>
            {t.record.addStudy.after}
          </p>
        </>
      )}
    </div>
  );
}

function DocumentedBody({
  policy,
  t,
  textLang,
  as,
  taxonomy,
}: {
  policy: Extract<PolicyView, { entryType: 'documented' }>;
  t: Dictionary;
  textLang: 'en' | undefined;
  as: SectionHeadingTag;
  taxonomy: React.ReactNode;
}) {
  const evaluations = policy.evaluations ?? [];
  const references = policy.keyReferences ?? [];

  return (
    <>
      <Section title={t.record.summary} as={as}>
        <p lang={textLang} className="max-w-[65ch] text-foreground">
          {policy.summaryLong}
        </p>
      </Section>

      <Section title={t.record.objectives} as={as}>
        <ol lang={textLang} className="max-w-[65ch] space-y-2">
          {policy.objectives.map((objective, idx) => (
            <li key={idx} className="grid grid-cols-[2rem_1fr]">
              <span className="meta pt-1 text-muted-foreground">{idx + 1}.</span>
              <span>{objective}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t.record.mechanisms} as={as}>
        <p lang={textLang} className="max-w-[65ch]">
          {policy.mechanisms}
        </p>
      </Section>

      {taxonomy}

      <Section
        title={t.record.evidence}
        as={as}
        aside={
          <EvidenceMeter quality={evidenceDisplay(policy)} t={t} />
        }
      >
        <p className="max-w-[65ch] text-sm text-muted-foreground">
          {t.labels.evidenceDescription[evidenceDisplay(policy)]}
        </p>
        <p lang={textLang} className="mt-4 max-w-[65ch]">
          {policy.impactSummary}
        </p>

        {policy.keyOutcomes.length > 0 && (
          <dl lang={textLang} className="mt-8 border-t border-border">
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

      <Section title={t.record.studies} as={as}>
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
                    {t.labels.method[study.methodology]}
                  </p>
                  <blockquote lang={textLang} className="mt-3 max-w-[60ch] pl-6 text-muted-foreground">
                    &ldquo;{study.keyFinding}&rdquo;
                  </blockquote>
                  {(study.doi || study.url) && (
                    <a
                      href={study.doi ? `https://doi.org/${study.doi}` : study.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="meta mt-3 inline-block break-all normal-case text-accent underline-offset-4 hover:underline"
                    >
                      {study.doi ? `doi:${study.doi}` : t.record.viewSource}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="max-w-[65ch]">
            <p className="text-foreground">{t.record.noStudies}</p>
            <p className="mt-1 text-muted-foreground">
              {evidenceDisplay(policy) === 'not-target' ? t.record.noStudiesNotTarget : t.record.noStudiesBody}
            </p>
          </div>
        )}
      </Section>

      {references.length > 0 && (
        <Section title={t.record.references} as={as}>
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
                    {t.common.source}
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

function SourceList({ sources, t }: { sources: Source[]; t: Dictionary }) {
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
          <span className="meta text-muted-foreground">{t.common.accessed(source.accessed)}</span>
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

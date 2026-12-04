'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { DocumentedPolicy, PolicyView } from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { evidenceDisplay } from '@/lib/evidence';
import { fetchPolicyRecord } from '@/lib/data';
import { BackLink } from '@/components/layout/IndexHeader';
import { formatPlace, formatYears } from '@/lib/format';
import { useT } from '@/i18n/context';
import { localizeHref, type Lang } from '@/i18n/paths';

const compareLimit = 4;

export function CompareClient() {
  const t = useT();
  const searchParams = useSearchParams();
  const requestedIds = (searchParams.get('policies') || '')
    .split(',')
    .filter(Boolean)
    .slice(0, compareLimit);
  const loaded = usePolicyRecords(requestedIds.join(','), t.lang);
  const selectedPolicies = loaded?.policies ?? [];

  return (
    <div className="shell-wide pt-8 md:pt-10">
      <BackLink lang={t.lang} label={t.comparePage.back} />
      <h1 className="mt-10 text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
        {t.comparePage.title}
      </h1>
      <p className="mt-5 max-w-[65ch] text-lg text-muted-foreground">
        {t.comparePage.lede(selectedPolicies.length)}
      </p>

      <div className="mt-12">
        {requestedIds.length > 0 && !loaded ? (
          <p className="meta border-t border-border pt-6 text-muted-foreground" role="status">
            {t.comparePage.loading}
          </p>
        ) : selectedPolicies.length === 0 ? (
          <EmptyCompareState />
        ) : (
          <>
            {loaded && loaded.missing > 0 && (
              <p className="mb-6 text-sm text-muted-foreground">
                {t.comparePage.missing(loaded.missing)}
              </p>
            )}
            {selectedPolicies.length === 1 && (
              <p className="mb-6 text-sm text-muted-foreground">
                {t.comparePage.addOne}
              </p>
            )}
            <CompareMatrix policies={selectedPolicies} />
          </>
        )}
      </div>
    </div>
  );
}

// Full records load from /data/policies/<id>.json (/data/es/... in Spanish), so
// this page does not bundle the catalog. An unknown id in the URL counts as missing.
function usePolicyRecords(idList: string, lang: Lang) {
  const [result, setResult] = useState<{
    idList: string;
    policies: PolicyView[];
    missing: number;
  } | null>(null);

  useEffect(() => {
    if (!idList) return;
    let cancelled = false;
    Promise.allSettled(idList.split(',').map((id) => fetchPolicyRecord(id, lang))).then((results) => {
      if (cancelled) return;
      setResult({
        idList,
        policies: results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : [])),
        missing: results.filter((r) => r.status === 'rejected').length,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [idList, lang]);

  return result?.idList === idList ? result : null;
}

function EmptyCompareState() {
  const t = useT();
  return (
    <div className="border-t border-border pt-6">
      <h2 className="text-[1.75rem] text-foreground">{t.comparePage.empty}</h2>
      <p className="mt-2 max-w-[65ch] text-muted-foreground">{t.comparePage.emptyBody}</p>
      <Link
        href={localizeHref(t.lang, '/')}
        className="mt-4 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
      >
        {t.comparePage.browse}
      </Link>
    </div>
  );
}

function CompareMatrix({ policies }: { policies: PolicyView[] }) {
  const t = useT();
  const { labels } = t;
  const rows = t.comparePage.rows;
  // Rows that only a documented policy can fill are dropped when every column
  // is a listed policy; a listed column in a mixed comparison reads "Not reviewed".
  const whenDocumented = (policy: PolicyView, render: (policy: DocumentedPolicy) => ReactNode) =>
    policy.entryType === 'documented' ? (
      render(policy)
    ) : (
      <span className="text-muted-foreground">{t.comparePage.notReviewed}</span>
    );
  // Text that is still English on a page in another language.
  const textLang = (policy: PolicyView) => (policy.untranslated ? 'en' : undefined);
  const hasDocumented = policies.some((policy) => policy.entryType === 'documented');

  return (
    <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
      <table
        className="w-full border-collapse text-left text-sm"
        style={{ minWidth: `${10 + policies.length * 17}rem` }}
      >
        <thead>
          <tr className="border-b border-foreground">
            <th className="sticky left-0 z-10 w-40 bg-background py-4 pr-4 align-bottom font-normal">
              <span className="sr-only">{t.comparePage.field}</span>
            </th>
            {policies.map((policy) => (
              <th
                key={policy.id}
                scope="col"
                className="min-w-[16rem] border-l border-border px-5 py-4 align-bottom font-normal"
              >
                <Link
                  href={localizeHref(t.lang, `/policies/${policy.id}`)}
                  className="font-display text-[1.375rem] leading-tight text-foreground transition-colors duration-150 ease-out hover:text-accent"
                >
                  <PolicyName name={policy.name} />
                </Link>
                {policy.acronym && (
                  <span className="meta mt-1 block text-muted-foreground">{policy.acronym}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <CompareRow
            label={rows.country}
            policies={policies}
            render={(policy) => formatPlace(labels.country[policy.country], policy.jurisdiction)}
          />
          <CompareRow label={rows.years} policies={policies} render={(policy) => formatYears(policy, t)} />
          <CompareRow label={rows.layer} policies={policies} render={(policy) => labels.layer[policy.layer]} />
          {policies.some((policy) => policy.instrument) && (
            <CompareRow
              label={rows.instrument}
              policies={policies}
              render={(policy) =>
                policy.instrument ? (
                  <>
                    {labels.instrument[policy.instrument.type]}
                    {policy.instrument.reference && (
                      <span className="meta mt-0.5 block text-muted-foreground">
                        {policy.instrument.reference}
                      </span>
                    )}
                  </>
                ) : (
                  '-'
                )
              }
            />
          )}
          <CompareRow
            label={rows.policyType}
            policies={policies}
            render={(policy) => formatList(policy.policyTypes.map((type) => labels.policyType[type]))}
          />
          <CompareRow
            label={rows.population}
            policies={policies}
            render={(policy) =>
              formatList(policy.affectedPopulations.map((population) => labels.population[population]))
            }
          />
          <CompareRow
            label={rows.summary}
            policies={policies}
            render={(policy) => (
              <>
                <span lang={textLang(policy)}>{policy.summaryShort}</span>
                {policy.untranslated && t.record.untranslated && (
                  <span className="mt-2 block text-muted-foreground">{t.record.untranslated}</span>
                )}
              </>
            )}
          />
          <CompareRow
            label={rows.evidence}
            policies={policies}
            render={(policy) => (
              <div className="space-y-2">
                <EvidenceMeter quality={evidenceDisplay(policy)} t={t} />
                <p className="text-muted-foreground">{labels.evidenceDescription[evidenceDisplay(policy)]}</p>
              </div>
            )}
          />
          {hasDocumented && (
            <CompareRow
              label={rows.outcomes}
              policies={policies}
              render={(policy) => whenDocumented(policy, (documented) => (
                <ul lang={textLang(policy)} className="space-y-3">
                  {(documented.keyOutcomes.length > 0
                    ? documented.keyOutcomes
                    : [{ metric: t.comparePage.impact, effect: documented.impactSummary, source: undefined }]
                  ).map((outcome, index) => (
                    <li key={`${outcome.metric}-${index}`}>
                      <span className="font-medium text-foreground">{outcome.metric}: </span>
                      <span>{outcome.effect}</span>
                      {outcome.source && (
                        <span className="meta mt-0.5 block text-muted-foreground">{outcome.source}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ))}
            />
          )}
          {hasDocumented && (
            <CompareRow
              label={rows.mechanism}
              policies={policies}
              render={(policy) =>
                whenDocumented(policy, (documented) => <span lang={textLang(policy)}>{documented.mechanisms}</span>)
              }
            />
          )}
          {policies.some((policy) => policy.coverage) && (
            <CompareRow
              label={rows.coverage}
              policies={policies}
              render={(policy) =>
                policy.coverage ? (
                  <span lang={t.lang === 'en' ? undefined : 'en'}>{policy.coverage}</span>
                ) : (
                  t.comparePage.notSpecified
                )
              }
            />
          )}
          {hasDocumented && (
            <CompareRow
              label={rows.studies}
              policies={policies}
              render={(policy) =>
                whenDocumented(policy, (documented) => (
                  <EvaluationList policy={documented} textLang={textLang(policy)} />
                ))
              }
            />
          )}
          {hasDocumented && (
            <CompareRow
              label={rows.references}
              policies={policies}
              render={(policy) => whenDocumented(policy, (documented) => <ReferenceList policy={documented} />)}
            />
          )}
          {policies.some((policy) => policy.sources?.length) && (
            <CompareRow
              label={rows.sources}
              policies={policies}
              render={(policy) =>
                policy.sources?.length ? (
                  <ul className="space-y-2">
                    {policy.sources.map((source) => (
                      <li key={source.url}>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent underline-offset-4 hover:underline"
                        >
                          {source.label}
                        </a>
                        <span className="meta mt-0.5 block text-muted-foreground">
                          {t.common.accessed(source.accessed)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  '-'
                )
              }
            />
          )}
        </tbody>
      </table>
    </div>
  );
}

function CompareRow({
  label,
  policies,
  render,
}: {
  label: string;
  policies: PolicyView[];
  render: (policy: PolicyView) => ReactNode;
}) {
  return (
    <tr className="border-b border-border">
      <th
        scope="row"
        className="meta sticky left-0 z-10 bg-background py-4 pr-4 align-top font-normal text-muted-foreground"
      >
        {label}
      </th>
      {policies.map((policy) => (
        <td key={policy.id} className="border-l border-border px-5 py-4 align-top text-foreground">
          <div className="max-w-[52ch]">{render(policy)}</div>
        </td>
      ))}
    </tr>
  );
}

function EvaluationList({ policy, textLang }: { policy: DocumentedPolicy; textLang: 'en' | undefined }) {
  const t = useT();
  const evaluations = policy.evaluations ?? [];
  if (evaluations.length === 0) {
    return t.comparePage.noStudies;
  }

  return (
    <ul className="space-y-4">
      {evaluations.map((study, index) => (
        <li key={`${study.title}-${index}`}>
          <div className="font-medium text-foreground">{study.title}</div>
          <div className="mt-1 text-muted-foreground">
            {study.authors} ({study.year})
          </div>
          <div className="meta mt-1 text-muted-foreground">
            {t.labels.method[study.methodology]}
          </div>
          <p lang={textLang} className="mt-2 text-muted-foreground">
            {study.keyFinding}
          </p>
          {(study.doi || study.url) && (
            <a
              href={study.doi ? `https://doi.org/${study.doi}` : study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-accent underline-offset-4 hover:underline"
            >
              {t.common.source}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function ReferenceList({ policy }: { policy: DocumentedPolicy }) {
  const t = useT();
  const references = policy.keyReferences ?? [];
  if (references.length === 0) {
    return t.comparePage.noReferences;
  }

  return (
    <ul className="space-y-3">
      {references.slice(0, 3).map((reference, index) => (
        <li key={`${reference.title}-${index}`}>
          <span className="font-medium text-foreground">{reference.authors}</span> ({reference.year}).{' '}
          <em>{reference.title}</em>. {reference.source}.
          {reference.url && (
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-accent underline-offset-4 hover:underline"
            >
              {t.common.source}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function formatList(values: string[]) {
  return values.join(', ');
}

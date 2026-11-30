'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AFFECTED_POPULATION_LABELS,
  COUNTRY_LABELS,
  EVIDENCE_QUALITY_DESCRIPTIONS,
  POLICY_TYPE_LABELS,
  STUDY_METHODOLOGY_LABELS,
  Policy,
} from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceBadge } from '@/components/policy/EvidenceBadge';
import policiesData from '@/data/policies.json';
import { BackLink } from '@/components/layout/IndexHeader';
import { formatYears } from '@/lib/format';

const allPolicies = policiesData as Policy[];
const compareLimit = 4;

export function CompareClient() {
  const searchParams = useSearchParams();
  const requestedIds = (searchParams.get('policies') || '')
    .split(',')
    .filter(Boolean)
    .slice(0, compareLimit);
  const selectedPolicies = requestedIds
    .map((id) => allPolicies.find((policy) => policy.id === id))
    .filter((policy): policy is Policy => Boolean(policy));

  return (
    <div className="shell-wide pt-8 md:pt-10">
      <BackLink label="Back to browser" />
      <h1 className="mt-10 text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.02] tracking-[-0.025em] text-foreground">
        Policy comparison
      </h1>
      <p className="mt-5 max-w-[65ch] text-lg text-muted-foreground">
        {selectedPolicies.length > 0
          ? `Comparing ${selectedPolicies.length} ${selectedPolicies.length === 1 ? 'policy' : 'policies'} by implementation context, target population, evidence strength, outcomes, and sources.`
          : 'Compare policies by implementation context, target population, evidence strength, outcomes, and sources.'}
      </p>

      <div className="mt-12">
        {selectedPolicies.length === 0 ? (
          <EmptyCompareState />
        ) : (
          <>
            {selectedPolicies.length === 1 && (
              <p className="mb-6 text-sm text-muted-foreground">
                Add at least one more policy from the browser to compare.
              </p>
            )}
            <CompareMatrix policies={selectedPolicies} />
          </>
        )}
      </div>
    </div>
  );
}

function EmptyCompareState() {
  return (
    <div className="border-t border-border pt-6">
      <h2 className="text-[1.75rem] text-foreground">No policies selected</h2>
      <p className="mt-2 max-w-[65ch] text-muted-foreground">
        In the browser, check two to four policies, then open the comparison from the tray at
        the bottom of the page.
      </p>
      <Link
        href="/"
        className="mt-4 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
      >
        Browse policies
      </Link>
    </div>
  );
}

function CompareMatrix({ policies }: { policies: Policy[] }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
      <table
        className="w-full border-collapse text-left text-sm"
        style={{ minWidth: `${10 + policies.length * 17}rem` }}
      >
        <thead>
          <tr className="border-b border-foreground">
            <th className="sticky left-0 z-10 w-40 bg-background py-4 pr-4 align-bottom font-normal">
              <span className="sr-only">Field</span>
            </th>
            {policies.map((policy) => (
              <th
                key={policy.id}
                scope="col"
                className="min-w-[16rem] border-l border-border px-5 py-4 align-bottom font-normal"
              >
                <Link
                  href={`/policies/${policy.id}`}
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
          <CompareRow label="Country" policies={policies} render={(policy) => COUNTRY_LABELS[policy.country]} />
          <CompareRow label="Years" policies={policies} render={formatYears} />
          <CompareRow
            label="Policy type"
            policies={policies}
            render={(policy) => formatList(policy.policyTypes.map((type) => POLICY_TYPE_LABELS[type]))}
          />
          <CompareRow
            label="Target population"
            policies={policies}
            render={(policy) =>
              formatList(policy.affectedPopulations.map((population) => AFFECTED_POPULATION_LABELS[population]))
            }
          />
          <CompareRow
            label="Evidence rating"
            policies={policies}
            render={(policy) => <EvidenceBlock policy={policy} />}
          />
          <CompareRow
            label="Key outcomes"
            policies={policies}
            render={(policy) => (
              <ul className="space-y-3">
                {(policy.keyOutcomes.length > 0
                  ? policy.keyOutcomes
                  : [{ metric: 'Impact', effect: policy.impactSummary }]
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
            )}
          />
          <CompareRow label="Mechanism" policies={policies} render={(policy) => policy.mechanisms} />
          <CompareRow label="Coverage" policies={policies} render={(policy) => policy.coverage || 'Not specified'} />
          <CompareRow
            label="Evaluation studies"
            policies={policies}
            render={(policy) => <EvaluationList policy={policy} />}
          />
          <CompareRow
            label="Key references"
            policies={policies}
            render={(policy) => <ReferenceList policy={policy} />}
          />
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
  policies: Policy[];
  render: (policy: Policy) => ReactNode;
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

function EvidenceBlock({ policy }: { policy: Policy }) {
  return (
    <div className="space-y-2">
      <EvidenceBadge quality={policy.evidenceQuality} />
      <p className="text-muted-foreground">{EVIDENCE_QUALITY_DESCRIPTIONS[policy.evidenceQuality]}</p>
    </div>
  );
}

function EvaluationList({ policy }: { policy: Policy }) {
  const evaluations = policy.evaluations ?? [];
  if (evaluations.length === 0) {
    return 'No evaluation studies yet';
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
            {STUDY_METHODOLOGY_LABELS[study.methodology]}
          </div>
          <p className="mt-2 text-muted-foreground">{study.keyFinding}</p>
          {(study.doi || study.url) && (
            <a
              href={study.doi ? `https://doi.org/${study.doi}` : study.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-accent underline-offset-4 hover:underline"
            >
              Source
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function ReferenceList({ policy }: { policy: Policy }) {
  const references = policy.keyReferences ?? [];
  if (references.length === 0) {
    return 'No key references listed';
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
              Source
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

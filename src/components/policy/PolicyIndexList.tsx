import Link from 'next/link';
import { COUNTRY_LABELS, IMPLEMENTATION_STATUS_LABELS, Policy } from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceBadge } from '@/components/policy/EvidenceBadge';
import { formatPlace, formatYears } from '@/lib/format';

// Catalog rows for static pages (country, topic, related policies): name and
// summary on the left, mono facts on the right, a hairline under each row.
export function PolicyIndexList({
  policies,
  headingLevel = 'h2',
  showCountry = true,
}: {
  policies: Policy[];
  headingLevel?: 'h2' | 'h3';
  showCountry?: boolean;
}) {
  const Heading = headingLevel;

  return (
    <ul className="border-t border-border">
      {policies.map((policy) => (
        <li key={policy.id} className="border-b border-border">
          <Link
            href={`/policies/${policy.id}`}
            className="group grid gap-x-10 gap-y-3 py-5 md:grid-cols-[minmax(0,1fr)_12rem]"
          >
            <div className="min-w-0">
              <Heading className="text-[1.375rem] leading-tight text-foreground transition-colors duration-150 ease-out group-hover:text-accent">
                <PolicyName name={policy.name} />
                {policy.acronym && (
                  <span className="meta ml-2 whitespace-nowrap align-middle text-muted-foreground">
                    {policy.acronym}
                  </span>
                )}
              </Heading>
              <p className="mt-2 line-clamp-2 max-w-[65ch] text-[0.9375rem] text-muted-foreground">
                {policy.summaryShort}
              </p>
            </div>
            <p className="meta flex flex-wrap content-start gap-x-3 gap-y-1 text-muted-foreground md:justify-end md:pt-1.5 md:text-right">
              {showCountry && (
                <span className="text-foreground">
                  {formatPlace(COUNTRY_LABELS[policy.country], policy.jurisdiction)}
                </span>
              )}
              {!showCountry && policy.jurisdiction && (
                <span className="text-foreground">{policy.jurisdiction}</span>
              )}
              <span>{formatYears(policy)}</span>
              <span>{IMPLEMENTATION_STATUS_LABELS[policy.implementationStatus]}</span>
              <EvidenceBadge quality={policy.evidenceQuality} />
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

'use client';

import { COUNTRY_LABELS, PolicyIndexEntry } from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { formatPlace, formatYears } from '@/lib/format';

// Archive grid: a hairline above each item, the name, two lines of summary,
// and one line of metadata. No borders, no icons.
export function PolicyCardsView({
  policies,
  onPolicyClick,
}: {
  policies: PolicyIndexEntry[];
  onPolicyClick: (policy: PolicyIndexEntry) => void;
}) {
  return (
    <ul className="grid gap-x-8 gap-y-10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
      {policies.map((policy) => (
        <li key={policy.id} className="border-t border-border pt-4">
          <button
            type="button"
            onClick={() => onPolicyClick(policy)}
            className="group flex h-full w-full flex-col items-start text-left"
            aria-label={`Quick view of ${policy.name}`}
          >
            <span className="font-display text-[1.375rem] leading-tight text-foreground transition-colors duration-150 ease-out group-hover:text-accent">
              <PolicyName name={policy.name} />
            </span>
            <span className="mt-2 line-clamp-2 text-[0.9375rem] text-muted-foreground">
              {policy.summaryShort}
            </span>
            <span className="meta mt-auto flex flex-wrap gap-x-2 pt-3 text-muted-foreground">
              <span className="text-foreground">
                {formatPlace(COUNTRY_LABELS[policy.country], policy.jurisdiction)}
              </span>
              <span aria-hidden>·</span>
              <span>{formatYears(policy)}</span>
              <span aria-hidden>·</span>
              <EvidenceMeter quality={policy.evidenceQuality} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

'use client';

import { PolicyIndexEntry } from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { evidenceDisplay } from '@/lib/evidence';
import { formatPlace, formatYears } from '@/lib/format';
import { useT } from '@/i18n/context';

// Archive grid: a hairline above each item, then three caption rows: the name
// with its first policy type, two lines of summary, and the place and years
// with the evidence meter. Each item spans three rows of the list's grid
// (subgrid), so the rows line up across a grid row whatever the name length.
// Columns are minmax(0, 1fr), the name breaks inside a long word, and the
// meta row wraps the meter below the place, so no card passes a 320px screen.
export function PolicyCardsView({
  policies,
  onPolicyClick,
}: {
  policies: PolicyIndexEntry[];
  onPolicyClick: (policy: PolicyIndexEntry) => void;
}) {
  const t = useT();
  return (
    <ul className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
      {policies.map((policy) => (
        <li key={policy.id} className="row-span-3 grid min-w-0 grid-rows-subgrid gap-y-0 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => onPolicyClick(policy)}
            className="group row-span-3 grid min-w-0 grid-rows-subgrid gap-y-0 text-left"
            aria-label={t.browser.quickView(policy.name)}
          >
            <span className="flex items-baseline justify-between gap-4">
              <span className="min-w-0 font-display text-[1.375rem] leading-tight text-foreground transition-colors duration-150 ease-out [overflow-wrap:anywhere] group-hover:text-accent">
                <PolicyName name={policy.name} />
              </span>
              {policy.policyTypes[0] && (
                <span className="meta max-w-[35%] shrink-0 text-right text-2xs text-muted-foreground break-words">
                  {t.labels.policyType[policy.policyTypes[0]]}
                </span>
              )}
            </span>
            <span className="mt-2 line-clamp-2 text-[0.9375rem] text-muted-foreground">
              {policy.summaryShort}
            </span>
            <span className="meta flex flex-wrap items-start justify-between gap-x-4 gap-y-2 pt-3 text-muted-foreground">
              <span className="flex min-w-0 flex-wrap gap-x-2">
                <span className="text-foreground">
                  {formatPlace(t.labels.country[policy.country], policy.jurisdiction)}
                </span>
                {/* The dot travels with the years when the line wraps. */}
                <span className="whitespace-nowrap">
                  <span aria-hidden className="mr-2">·</span>
                  {formatYears(policy, t)}
                </span>
                <span className="whitespace-nowrap">
                  <span aria-hidden className="mr-2">·</span>
                  {t.labels.layer[policy.layer]}
                </span>
              </span>
              <EvidenceMeter quality={evidenceDisplay(policy)} t={t} wrap className="pt-0.5" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

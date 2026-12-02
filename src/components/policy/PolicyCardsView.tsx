'use client';

import { PolicyIndexEntry } from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { formatPlace, formatYears } from '@/lib/format';
import { useT } from '@/i18n/context';

// Archive grid: a hairline above each item, the name, two lines of summary,
// and one line of metadata. No borders, no icons.
export function PolicyCardsView({
  policies,
  onPolicyClick,
}: {
  policies: PolicyIndexEntry[];
  onPolicyClick: (policy: PolicyIndexEntry) => void;
}) {
  const t = useT();
  return (
    <ul className="grid gap-x-8 gap-y-10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
      {policies.map((policy) => (
        <li key={policy.id} className="border-t border-border pt-4">
          <button
            type="button"
            onClick={() => onPolicyClick(policy)}
            className="group flex h-full w-full flex-col items-start text-left"
            aria-label={t.browser.quickView(policy.name)}
          >
            <span className="font-display text-[1.375rem] leading-tight text-foreground transition-colors duration-150 ease-out group-hover:text-accent">
              <PolicyName name={policy.name} />
            </span>
            <span className="mt-2 line-clamp-2 text-[0.9375rem] text-muted-foreground">
              {policy.summaryShort}
            </span>
            <span className="meta mt-auto flex flex-wrap gap-x-2 pt-3 text-muted-foreground">
              <span className="text-foreground">
                {formatPlace(t.labels.country[policy.country], policy.jurisdiction)}
              </span>
              <span aria-hidden>·</span>
              <span>{formatYears(policy, t)}</span>
              <span aria-hidden>·</span>
              <EvidenceMeter quality={policy.evidenceQuality} t={t} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

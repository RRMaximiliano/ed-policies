'use client';

import { useMemo } from 'react';
import { PolicyIndexEntry } from '@/types/policy';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { evidenceDisplay } from '@/lib/evidence';
import { formatPlace } from '@/lib/format';
import { useT } from '@/i18n/context';

// Chronological view grouped by decade. Reads as a history of reform waves:
// CCTs clustering in the early 2000s, digital programs around 2010, and so on.
export function PolicyTimelineView({
  policies,
  onPolicyClick,
}: {
  policies: PolicyIndexEntry[];
  onPolicyClick: (policy: PolicyIndexEntry) => void;
}) {
  const t = useT();
  const decades = useMemo(() => {
    const sorted = [...policies].sort(
      (a, b) => a.yearStart - b.yearStart || a.name.localeCompare(b.name, t.lang)
    );
    const groups = new Map<number, PolicyIndexEntry[]>();
    for (const policy of sorted) {
      const decade = Math.floor(policy.yearStart / 10) * 10;
      const bucket = groups.get(decade) ?? [];
      bucket.push(policy);
      groups.set(decade, bucket);
    }
    return [...groups.entries()];
  }, [policies, t.lang]);

  return (
    <div>
      {decades.map(([decade, group]) => (
        <section
          key={decade}
          className="grid gap-x-8 border-b border-border py-8 md:grid-cols-[10rem_1fr]"
        >
          <div className="mb-4 md:mb-0">
            <div className="md:sticky md:top-20">
              <h3 className="text-[1.75rem] text-foreground">{t.timeline.decade(decade)}</h3>
              <p className="meta mt-1 text-muted-foreground">
                {group.length} {t.common.policies(group.length)}
              </p>
            </div>
          </div>
          <ol className="border-t border-border md:border-t-0">
            {group.map((policy) => (
              <li key={policy.id} className="border-b border-border last:border-b-0">
                <button
                  type="button"
                  onClick={() => onPolicyClick(policy)}
                  className="group grid w-full grid-cols-[3.5rem_1fr] items-baseline gap-x-4 py-3 text-left"
                  aria-label={t.browser.quickView(policy.name)}
                >
                  <span className="meta text-muted-foreground">{policy.yearStart}</span>
                  <span className="min-w-0">
                    <span className="font-display text-[1.125rem] leading-snug text-foreground transition-colors duration-150 ease-out [overflow-wrap:anywhere] group-hover:text-accent">
                      {policy.name}
                    </span>
                    <span className="meta mt-1 flex flex-wrap gap-x-2 text-muted-foreground">
                      <span>{formatPlace(t.labels.country[policy.country], policy.jurisdiction)}</span>
                      <span aria-hidden>·</span>
                      <span>{t.labels.layer[policy.layer]}</span>
                      <span aria-hidden>·</span>
                      <EvidenceMeter quality={evidenceDisplay(policy)} t={t} wrap />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

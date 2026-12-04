'use client';

import { useState, useSyncExternalStore } from 'react';
import { PolicyIndexEntry } from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { evidenceDisplay } from '@/lib/evidence';
import { formatCount, formatPlace, formatYears } from '@/lib/format';
import { useT } from '@/i18n/context';

const noSubscribe = () => () => {};

// One policy with evaluation studies, drawn at random on each visit and on
// "Show another". Every rating is equally likely to come up, so the row shows
// the catalog as it is rather than its best-evidenced entries.
export function CatalogSample({
  policies,
  onOpen,
}: {
  /** Policies with at least one evaluation study. */
  policies: PolicyIndexEntry[];
  onOpen: (policy: PolicyIndexEntry) => void;
}) {
  // False while prerendering and hydrating, true after: the draw happens only
  // in the browser, so the prerendered page and the first client render match.
  const t = useT();
  const mounted = useSyncExternalStore(noSubscribe, () => true, () => false);
  const [index, setIndex] = useState(() => Math.floor(Math.random() * policies.length));

  if (policies.length === 0) return null;
  const policy = policies[index % policies.length];

  const showAnother = () => {
    if (policies.length < 2) return;
    // Any other policy, uniformly: skip the current one.
    const next = Math.floor(Math.random() * (policies.length - 1));
    setIndex(next >= index ? next + 1 : next);
  };

  return (
    <section aria-label={t.sample.label} className="shell-wide mb-6 sm:mb-10">
      <div className="min-h-[9.5rem] border-y border-border py-4 sm:py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="text-[0.8125rem] text-muted-foreground">
            {t.sample.intro(formatCount(policies.length, t))}
          </p>
          <button
            type="button"
            onClick={showAnother}
            disabled={!mounted}
            className="meta text-muted-foreground underline-offset-4 transition-colors duration-150 ease-out hover:text-accent hover:underline disabled:invisible"
          >
            {t.sample.another}
          </button>
        </div>
        {mounted && (
          <div aria-live="polite" className="mt-3">
            <button
              type="button"
              onClick={() => onOpen(policy)}
              className="group text-left"
              aria-label={t.browser.quickView(policy.name)}
            >
              <span className="font-display text-[1.375rem] leading-tight text-foreground transition-colors duration-150 ease-out group-hover:text-accent">
                <PolicyName name={policy.name} />
              </span>
            </button>
            {/* Two lines on phones, so the search field still reaches the first screen. */}
            <p className="mt-1 line-clamp-2 max-w-[70ch] text-[0.9375rem] text-muted-foreground sm:line-clamp-none">
              {policy.summaryShort}
            </p>
            <p className="meta mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
              <span className="text-foreground">
                {formatPlace(t.labels.country[policy.country], policy.jurisdiction)}
              </span>
              <span aria-hidden>·</span>
              <span>{formatYears(policy, t)}</span>
              <span aria-hidden>·</span>
              <EvidenceMeter quality={evidenceDisplay(policy)} t={t} />
              <span aria-hidden>·</span>
              <span>{t.common.studies(policy.studyCount ?? 0)}</span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { PolicyIndexEntry } from '@/types/policy';
import { useT } from '@/i18n/context';
import { localizeHref } from '@/i18n/paths';
import { X } from 'lucide-react';

interface CompareTrayProps {
  policies: PolicyIndexEntry[];
  limit?: number;
  onRemove: (policyId: string) => void;
  onClear: () => void;
}

// The one place cobalt is used as a fill.
export function CompareTray({ policies, limit = 4, onRemove, onClear }: CompareTrayProps) {
  const t = useT();
  if (policies.length === 0) {
    return null;
  }

  const compareHref = localizeHref(t.lang, `/compare?policies=${policies.map((policy) => policy.id).join(',')}`);
  const canCompare = policies.length >= 2;

  return (
    <div
      role="region"
      aria-label={t.tray.label}
      className="fixed inset-x-0 bottom-0 z-40 bg-accent py-3 text-accent-foreground shadow-lg [--focus:var(--accent-foreground)]"
    >
      <div className="shell-wide flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
          <p className="meta shrink-0">
            {t.tray.count(policies.length, limit)}
          </p>
          <ul className="flex min-w-0 flex-wrap gap-x-5 gap-y-1 text-sm">
            {policies.map((policy) => (
              <li key={policy.id} className="inline-flex max-w-[260px] items-center gap-1">
                <span className="truncate">{policy.acronym || policy.name}</span>
                <button
                  type="button"
                  onClick={() => onRemove(policy.id)}
                  className="p-0.5 opacity-80 transition-opacity duration-150 ease-out hover:opacity-100"
                  aria-label={t.table.removeFromCompare(policy.name)}
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onClear}
            className="meta underline-offset-4 hover:underline"
          >
            {t.tray.clear}
          </button>
          {canCompare ? (
            <Link
              href={compareHref}
              className="inline-flex h-10 items-center justify-center bg-background px-4 text-sm font-medium text-accent transition-colors duration-150 ease-out hover:bg-muted"
            >
              {t.tray.open}
            </Link>
          ) : (
            <p className="meta">{t.tray.needOneMore}</p>
          )}
        </div>
      </div>
    </div>
  );
}

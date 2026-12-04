'use client';

import Link from 'next/link';
import { PolicyIndexEntry, PolicySortKey, PolicySortState } from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { evidenceDisplay } from '@/lib/evidence';
import { formatPlace, formatYears } from '@/lib/format';
import { localizeHref } from '@/i18n/paths';
import { useT } from '@/i18n/context';
import type { Dictionary } from '@/i18n/en';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

interface PolicyResultsTableProps {
  policies: PolicyIndexEntry[];
  sort: PolicySortState;
  onSortChange: (sort: PolicySortState) => void;
  onPolicyClick: (policy: PolicyIndexEntry) => void;
  selectedCompareIds: string[];
  compareLimit?: number;
  onToggleCompare: (policy: PolicyIndexEntry) => void;
}

const sortableColumns: Array<{
  key: PolicySortKey;
  label: keyof Dictionary['table'];
  className?: string;
}> = [
  // Narrower at lg, so the Spanish headers and meters fit a 1024px screen.
  { key: 'name', label: 'policy', className: 'min-w-[14rem] xl:min-w-[16rem]' },
  { key: 'country', label: 'country' },
  { key: 'year', label: 'years' },
  // Room for "Not an impact-evaluation target" on two lines.
  { key: 'evidence', label: 'evidence', className: 'min-w-[11rem]' },
  { key: 'studies', label: 'studies' },
];

export function PolicyResultsTable({
  policies,
  sort,
  onSortChange,
  onPolicyClick,
  selectedCompareIds,
  compareLimit = 4,
  onToggleCompare,
}: PolicyResultsTableProps) {
  const t = useT();
  const typeList = (policy: PolicyIndexEntry) =>
    formatList(policy.policyTypes.map((type) => t.labels.policyType[type]), t);

  return (
    <>
      <table className="hidden w-full border-collapse text-left lg:table">
        <thead className="meta text-2xs text-muted-foreground">
          <tr className="border-b border-border">
            <th className="w-10 py-3 pr-3 font-normal">
              <span className="sr-only">{t.table.compare}</span>
            </th>
            {sortableColumns.map((column) => (
              <th
                key={column.key}
                aria-sort={
                  sort.key === column.key
                    ? sort.direction === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : undefined
                }
                className={`px-3 py-3 font-normal ${column.className || ''}`}
              >
                <SortHeader
                  label={t.table[column.label] as string}
                  sortKey={column.key}
                  sort={sort}
                  onSortChange={onSortChange}
                />
              </th>
            ))}
            <th className="min-w-[10rem] px-3 py-3 font-normal">{t.table.layerAndType}</th>
            <th className="hidden min-w-[10rem] py-3 pl-3 font-normal xl:table-cell">{t.table.target}</th>
          </tr>
        </thead>
        <tbody>
          {policies.map((policy) => {
            const isSelected = selectedCompareIds.includes(policy.id);
            const isDisabled = !isSelected && selectedCompareIds.length >= compareLimit;

            return (
              <tr
                key={policy.id}
                tabIndex={0}
                onClick={() => onPolicyClick(policy)}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return;
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onPolicyClick(policy);
                  }
                }}
                className={`group cursor-pointer border-b border-border align-baseline transition-colors duration-150 ease-out ${
                  isSelected ? 'bg-accent/[0.06]' : 'hover:bg-foreground/[0.035]'
                }`}
                aria-label={t.table.openDetails(policy.name)}
              >
                <td className="py-4 pr-3">
                  <CompareControl
                    policy={policy}
                    checked={isSelected}
                    disabled={isDisabled}
                    onToggleCompare={onToggleCompare}
                  />
                </td>
                <td className="px-3 py-4">
                  <Link
                    href={localizeHref(t.lang, `/policies/${policy.id}`)}
                    onClick={(event) => event.stopPropagation()}
                    className="font-display text-[1.25rem] leading-snug text-foreground transition-colors duration-150 ease-out [overflow-wrap:anywhere] group-hover:text-accent"
                  >
                    <PolicyName name={policy.name} />
                  </Link>
                  {policy.acronym && (
                    <span className="meta ml-2 whitespace-nowrap text-muted-foreground">
                      {policy.acronym}
                    </span>
                  )}
                </td>
                <td className="meta px-3 py-4 text-foreground">
                  {t.labels.country[policy.country]}
                  {policy.jurisdiction && (
                    <span className="block text-muted-foreground">{policy.jurisdiction}</span>
                  )}
                </td>
                <td className="meta whitespace-nowrap px-3 py-4 text-muted-foreground">
                  {formatYears(policy, t)}
                </td>
                <td className="px-3 py-4">
                  <EvidenceMeter quality={evidenceDisplay(policy)} t={t} wrap />
                </td>
                <td className="meta px-3 py-4 text-foreground">{policy.studyCount ?? '-'}</td>
                <td className="px-3 py-4 text-sm text-muted-foreground">
                  <span className="meta block text-foreground">{t.labels.layer[policy.layer]}</span>
                  <span className="mt-1 block">{typeList(policy)}</span>
                </td>
                <td className="hidden py-4 pl-3 text-sm text-muted-foreground xl:table-cell">
                  {formatList(
                    policy.affectedPopulations.map((population) => t.labels.population[population]),
                    t
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ul className="border-t border-border lg:hidden">
        {policies.map((policy) => {
          const isSelected = selectedCompareIds.includes(policy.id);
          const isDisabled = !isSelected && selectedCompareIds.length >= compareLimit;
          const studies = policy.studyCount;

          return (
            <li
              key={policy.id}
              className={`flex items-start gap-4 border-b border-border py-5 ${
                isSelected ? 'bg-accent/[0.06]' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onPolicyClick(policy)}
                className="group min-w-0 flex-1 text-left"
              >
                <span className="font-display text-[1.25rem] leading-snug text-foreground transition-colors duration-150 ease-out [overflow-wrap:anywhere] group-hover:text-accent">
                  <PolicyName name={policy.name} />
                </span>
                {policy.acronym && (
                  <span className="meta ml-2 whitespace-nowrap text-muted-foreground">
                    {policy.acronym}
                  </span>
                )}
                <span className="meta mt-2 flex flex-wrap gap-x-2 gap-y-1 text-muted-foreground">
                  <span className="text-foreground">
                    {formatPlace(t.labels.country[policy.country], policy.jurisdiction)}
                  </span>
                  <span aria-hidden>·</span>
                  <span>{formatYears(policy, t)}</span>
                  <span aria-hidden>·</span>
                  <span>{t.labels.layer[policy.layer]}</span>
                  <span aria-hidden>·</span>
                  <EvidenceMeter quality={evidenceDisplay(policy)} t={t} wrap />
                  {studies !== null && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{t.common.studies(studies)}</span>
                    </>
                  )}
                </span>
                <span className="mt-2 block text-sm text-muted-foreground">{typeList(policy)}</span>
              </button>
              <div className="pt-1.5">
                <CompareControl
                  policy={policy}
                  checked={isSelected}
                  disabled={isDisabled}
                  onToggleCompare={onToggleCompare}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function SortHeader({
  label,
  sortKey,
  sort,
  onSortChange,
}: {
  label: string;
  sortKey: PolicySortKey;
  sort: PolicySortState;
  onSortChange: (sort: PolicySortState) => void;
}) {
  const isActive = sort.key === sortKey;
  const nextDirection = isActive && sort.direction === 'asc' ? 'desc' : 'asc';

  return (
    <button
      type="button"
      onClick={() => onSortChange({ key: sortKey, direction: nextDirection })}
      className={`meta inline-flex items-center gap-1 text-2xs transition-colors duration-150 ease-out hover:text-foreground ${
        isActive ? 'text-accent' : ''
      }`}
    >
      {label}
      {isActive ? (
        sort.direction === 'asc' ? (
          <ArrowUp className="h-3 w-3" aria-hidden />
        ) : (
          <ArrowDown className="h-3 w-3" aria-hidden />
        )
      ) : (
        <ArrowUpDown className="h-3 w-3 opacity-60" aria-hidden />
      )}
    </button>
  );
}

function CompareControl({
  policy,
  checked,
  disabled,
  onToggleCompare,
}: {
  policy: PolicyIndexEntry;
  checked: boolean;
  disabled: boolean;
  onToggleCompare: (policy: PolicyIndexEntry) => void;
}) {
  const t = useT();
  // Quiet until the row is hovered, focused, or checked.
  return (
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onClick={(event) => event.stopPropagation()}
      onChange={() => onToggleCompare(policy)}
      className={`h-4 w-4 cursor-pointer accent-accent transition-opacity duration-150 ease-out disabled:cursor-not-allowed ${
        checked ? '' : 'opacity-80 group-hover:opacity-100 focus-visible:opacity-100 disabled:opacity-30'
      }`}
      aria-label={checked ? t.table.removeFromCompare(policy.name) : t.table.addToCompare(policy.name)}
    />
  );
}

function formatList(values: string[], t: Dictionary, max = 2) {
  if (values.length <= max) {
    return values.join(', ');
  }

  return `${values.slice(0, max).join(', ')} ${t.common.more(values.length - max)}`;
}

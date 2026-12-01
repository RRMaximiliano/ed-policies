'use client';

import Link from 'next/link';
import {
  AFFECTED_POPULATION_LABELS,
  COUNTRY_LABELS,
  POLICY_TYPE_LABELS,
  PolicyIndexEntry,
  PolicySortKey,
  PolicySortState,
} from '@/types/policy';
import { PolicyName } from '@/components/policy/PolicyName';
import { EvidenceMeter } from '@/components/policy/EvidenceMeter';
import { formatPlace, formatYears, studyCountLabel } from '@/lib/format';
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
  label: string;
  className?: string;
}> = [
  { key: 'name', label: 'Policy', className: 'min-w-[16rem]' },
  { key: 'country', label: 'Country' },
  { key: 'year', label: 'Years' },
  { key: 'evidence', label: 'Evidence' },
  { key: 'studies', label: 'Studies' },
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
  return (
    <>
      <table className="hidden w-full border-collapse text-left lg:table">
        <thead className="meta text-2xs text-muted-foreground">
          <tr className="border-b border-border">
            <th className="w-10 py-3 pr-3 font-normal">
              <span className="sr-only">Compare</span>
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
                  label={column.label}
                  sortKey={column.key}
                  sort={sort}
                  onSortChange={onSortChange}
                />
              </th>
            ))}
            <th className="min-w-[10rem] px-3 py-3 font-normal">Type</th>
            <th className="hidden min-w-[10rem] py-3 pl-3 font-normal xl:table-cell">Target</th>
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
                aria-label={`Open details for ${policy.name}`}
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
                    href={`/policies/${policy.id}`}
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
                  {COUNTRY_LABELS[policy.country]}
                  {policy.jurisdiction && (
                    <span className="block text-muted-foreground">{policy.jurisdiction}</span>
                  )}
                </td>
                <td className="meta whitespace-nowrap px-3 py-4 text-muted-foreground">
                  {formatYears(policy)}
                </td>
                <td className="px-3 py-4">
                  <EvidenceMeter quality={policy.evidenceQuality} />
                </td>
                <td className="meta px-3 py-4 text-foreground">{policy.studyCount ?? '-'}</td>
                <td className="px-3 py-4 text-sm text-muted-foreground">
                  {formatList(policy.policyTypes.map((type) => POLICY_TYPE_LABELS[type]))}
                </td>
                <td className="hidden py-4 pl-3 text-sm text-muted-foreground xl:table-cell">
                  {formatList(
                    policy.affectedPopulations.map(
                      (population) => AFFECTED_POPULATION_LABELS[population]
                    )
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
                    {formatPlace(COUNTRY_LABELS[policy.country], policy.jurisdiction)}
                  </span>
                  <span aria-hidden>·</span>
                  <span>{formatYears(policy)}</span>
                  <span aria-hidden>·</span>
                  <EvidenceMeter quality={policy.evidenceQuality} />
                  {studies !== null && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{studyCountLabel(studies)}</span>
                    </>
                  )}
                </span>
                <span className="mt-2 block text-sm text-muted-foreground">
                  {formatList(policy.policyTypes.map((type) => POLICY_TYPE_LABELS[type]))}
                </span>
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
      aria-label={`${checked ? 'Remove' : 'Add'} ${policy.name} ${checked ? 'from' : 'to'} comparison`}
    />
  );
}

function formatList(values: string[], max = 2) {
  if (values.length <= max) {
    return values.join(', ');
  }

  return `${values.slice(0, max).join(', ')} +${values.length - max}`;
}

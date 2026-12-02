'use client';

import { PolicySortKey, PolicySortState } from '@/types/policy';
import { useT } from '@/i18n/context';

export function SortSelect({
  sort,
  onSortChange,
}: {
  sort: PolicySortState;
  onSortChange: (sort: PolicySortState) => void;
}) {
  const t = useT();
  return (
    <label className="flex items-center gap-2">
      <span className="meta text-muted-foreground">{t.sort.label}</span>
      <select
        value={`${sort.key}:${sort.direction}`}
        onChange={(event) => {
          const [key, direction] = event.target.value.split(':') as [
            PolicySortKey,
            PolicySortState['direction'],
          ];
          onSortChange({ key, direction });
        }}
        className="h-9 cursor-pointer border-0 border-b border-border bg-transparent pr-1 text-sm text-foreground transition-colors duration-150 ease-out hover:border-muted-foreground"
      >
        {Object.entries(t.sort.options).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

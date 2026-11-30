'use client';

import { PolicySortKey, PolicySortState } from '@/types/policy';

export function SortSelect({
  sort,
  onSortChange,
}: {
  sort: PolicySortState;
  onSortChange: (sort: PolicySortState) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="meta text-muted-foreground">Sort</span>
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
        <option value="relevance:desc">Relevance</option>
        <option value="evidence:desc">Evidence strongest first</option>
        <option value="evidence:asc">Evidence weakest first</option>
        <option value="studies:desc">Most studies</option>
        <option value="studies:asc">Fewest studies</option>
        <option value="year:desc">Newest start year</option>
        <option value="year:asc">Oldest start year</option>
        <option value="country:asc">Country A-Z</option>
        <option value="name:asc">Policy A-Z</option>
      </select>
    </label>
  );
}

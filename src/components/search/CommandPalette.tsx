'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { PolicyIndexEntry, COUNTRY_LABELS } from '@/types/policy';
import { useFilterStore } from '@/store/filterStore';

interface CommandPaletteProps {
  policies: PolicyIndexEntry[];
}

export function CommandPalette({ policies }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const router = useRouter();
  const { clearFilters, setSearchQuery } = useFilterStore();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const handleSelect = useCallback(
    (policy: PolicyIndexEntry) => {
      setOpen(false);
      setSearch('');
      router.push(`/policies/${policy.id}`);
    },
    [router]
  );

  const handleSearch = useCallback(() => {
    if (search) {
      setSearchQuery(search);
      setOpen(false);
      setSearch('');
    }
  }, [search, setSearchQuery]);

  // Filter policies based on search
  const filteredPolicies = search
    ? policies.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.acronym?.toLowerCase().includes(search.toLowerCase()) ||
          COUNTRY_LABELS[p.country].toLowerCase().includes(search.toLowerCase())
      ).slice(0, 8)
    : policies.slice(0, 5);

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Search policies"
      description="Find a policy by name, country, or acronym"
    >
      <CommandInput
        placeholder="Search policies by name, country, or acronym"
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty>No matching policies</CommandEmpty>

        {search && (
          <>
            <CommandGroup heading="Search">
              <CommandItem onSelect={handleSearch}>
                Search for &quot;{search}&quot; in all policies
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        <CommandGroup heading={search ? 'Matching policies' : 'Policies'}>
          {filteredPolicies.map((policy) => (
            <CommandItem
              key={policy.id}
              value={`${policy.name} ${policy.acronym || ''} ${COUNTRY_LABELS[policy.country]}`}
              onSelect={() => handleSelect(policy)}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate font-display text-base">{policy.name}</span>
                <span className="meta text-muted-foreground">
                  {COUNTRY_LABELS[policy.country]} · {policy.yearStart}
                </span>
              </div>
              {policy.acronym && (
                <span className="meta ml-2 shrink-0 text-muted-foreground">{policy.acronym}</span>
              )}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={() => {
              clearFilters();
              setOpen(false);
            }}
          >
            Clear all filters
          </CommandItem>
          <CommandItem
            onSelect={() => {
              router.push('/about');
              setOpen(false);
            }}
          >
            About and methodology
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

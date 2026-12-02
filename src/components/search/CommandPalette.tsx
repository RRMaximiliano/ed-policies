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
import { PolicyIndexEntry } from '@/types/policy';
import { useFilterStore } from '@/store/filterStore';
import { useT } from '@/i18n/context';
import { localizeHref } from '@/i18n/paths';

interface CommandPaletteProps {
  policies: PolicyIndexEntry[];
}

export function CommandPalette({ policies }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const router = useRouter();
  const t = useT();
  const countryLabel = (policy: PolicyIndexEntry) => t.labels.country[policy.country];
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
      router.push(localizeHref(t.lang, `/policies/${policy.id}`));
    },
    [router, t.lang]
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
          countryLabel(p).toLowerCase().includes(search.toLowerCase())
      ).slice(0, 8)
    : policies.slice(0, 5);

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title={t.palette.title}
      description={t.palette.description}
    >
      <CommandInput
        placeholder={t.palette.placeholder}
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty>{t.palette.empty}</CommandEmpty>

        {search && (
          <>
            <CommandGroup heading={t.palette.search}>
              <CommandItem onSelect={handleSearch}>{t.palette.searchFor(search)}</CommandItem>
            </CommandGroup>
            <CommandSeparator />
          </>
        )}

        <CommandGroup heading={search ? t.palette.matching : t.palette.policies}>
          {filteredPolicies.map((policy) => (
            <CommandItem
              key={policy.id}
              value={`${policy.name} ${policy.acronym || ''} ${countryLabel(policy)}`}
              onSelect={() => handleSelect(policy)}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate font-display text-base">{policy.name}</span>
                <span className="meta text-muted-foreground">
                  {countryLabel(policy)} · {policy.yearStart}
                </span>
              </div>
              {policy.acronym && (
                <span className="meta ml-2 shrink-0 text-muted-foreground">{policy.acronym}</span>
              )}
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t.palette.actions}>
          <CommandItem
            onSelect={() => {
              clearFilters();
              setOpen(false);
            }}
          >
            {t.palette.clearFilters}
          </CommandItem>
          <CommandItem
            onSelect={() => {
              router.push(localizeHref(t.lang, '/about'));
              setOpen(false);
            }}
          >
            {t.palette.about}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useFilterStore } from '@/store/filterStore';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useT } from '@/i18n/context';

export function SearchBar({ className }: { className?: string }) {
  const t = useT();
  const setSearchQuery = useFilterStore((state) => state.setSearchQuery);
  const [localQuery, setLocalQuery] = useState(() => useFilterStore.getState().searchQuery);
  const localQueryRef = useRef(localQuery);

  const updateLocalQuery = useCallback((query: string) => {
    localQueryRef.current = query;
    setLocalQuery(query);
  }, []);

  // Debounce search updates
  useEffect(() => {
    if (localQuery === useFilterStore.getState().searchQuery) {
      return;
    }

    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  // Sync with store when filters are cleared or command search is used.
  useEffect(() => {
    return useFilterStore.subscribe((state, previousState) => {
      if (
        state.searchQuery !== previousState.searchQuery &&
        state.searchQuery !== localQueryRef.current
      ) {
        updateLocalQuery(state.searchQuery);
      }
    });
  }, [updateLocalQuery]);

  const handleClear = useCallback(() => {
    updateLocalQuery('');
    setSearchQuery('');
  }, [setSearchQuery, updateLocalQuery]);

  return (
    <div className={cn('relative h-10 w-full', className)}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <input
        type="search"
        aria-label={t.search.label}
        placeholder={t.search.placeholder}
        value={localQuery}
        onChange={(e) => updateLocalQuery(e.target.value)}
        className="h-10 w-full border border-border bg-transparent pl-9 pr-20 text-sm text-foreground transition-colors duration-150 ease-out placeholder:text-muted-foreground hover:border-muted-foreground focus:border-foreground [&::-webkit-search-cancel-button]:hidden"
      />
      {localQuery ? (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden />
          <span className="sr-only">{t.search.clear}</span>
        </button>
      ) : (
        <kbd className="meta pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 text-2xs text-muted-foreground sm:block">
          {t.search.shortcut}
        </kbd>
      )}
    </div>
  );
}

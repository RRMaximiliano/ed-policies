'use client';

import { useEffect, useMemo, useState } from 'react';
import Fuse, { IFuseOptions } from 'fuse.js';
import { PolicyIndexEntry, PolicySearchText } from '@/types/policy';
import { fetchSearchText } from '@/lib/data';
import { useT } from '@/i18n/context';
import type { Lang } from '@/i18n/paths';

type SearchTextById = Record<string, PolicySearchText>;

// The long-text keys read from search-text.json (in the page's language), which
// loads on the first query. Until it arrives, search matches the short fields only.
function fuseOptions(text: SearchTextById | null): IFuseOptions<PolicyIndexEntry> {
  const long = (field: keyof PolicySearchText) => (policy: PolicyIndexEntry) =>
    text?.[policy.id]?.[field] ?? '';

  return {
    keys: [
      { name: 'name', weight: 0.3 },
      { name: 'nameLocal', weight: 0.2 },
      { name: 'acronym', weight: 0.25 },
      { name: 'summaryShort', weight: 0.1 },
      { name: 'jurisdiction', weight: 0.05 },
      { name: 'instrument.reference', weight: 0.05 },
      { name: 'summaryLong', weight: 0.05, getFn: long('summaryLong') },
      { name: 'objectives', weight: 0.05, getFn: long('objectives') },
      { name: 'impactSummary', weight: 0.05, getFn: long('impactSummary') },
    ],
    threshold: 0.3,
    ignoreLocation: true,
    minMatchCharLength: 2,
  };
}

export function useSearch(policies: PolicyIndexEntry[], query: string): PolicyIndexEntry[] {
  const { lang } = useT();
  const searchText = useSearchText(lang, query.trim() !== '');
  const fuse = useMemo(
    () => new Fuse(policies, fuseOptions(searchText)),
    [policies, searchText]
  );

  return useMemo(() => {
    if (!query.trim()) {
      return policies;
    }

    const results = fuse.search(query);
    return results.map((result) => result.item);
  }, [fuse, query, policies]);
}

function useSearchText(lang: Lang, needed: boolean): SearchTextById | null {
  const [text, setText] = useState<SearchTextById | null>(null);

  useEffect(() => {
    if (!needed || text) return;
    let cancelled = false;
    // On failure search keeps the short fields until the query is cleared and typed again.
    fetchSearchText(lang)
      .then((loaded) => {
        if (!cancelled) setText(loaded);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [lang, needed, text]);

  return text;
}

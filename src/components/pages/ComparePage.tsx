import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CompareClient } from '@/components/pages/CompareClient';
import { getDictionary } from '@/i18n/dictionaries';
import { alternates } from '@/i18n/metadata';
import type { Lang } from '@/i18n/paths';

// /compare and /es/compare. The comparison reads ?policies= in the browser.

export function compareMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  return {
    title: t.meta.title(t.comparePage.metaTitle, t.site.name),
    description: t.comparePage.metaDescription,
    alternates: alternates(lang, '/compare'),
  };
}

export function ComparePage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <Suspense fallback={<div className="meta shell-wide py-24 text-muted-foreground">{t.common.loading}</div>}>
      <CompareClient />
    </Suspense>
  );
}

'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { switchLangHref, type Lang } from '@/i18n/paths';
import { useT } from '@/i18n/context';

// A plain text link to the same page in the other language, keeping the query
// string so the filters carry over. The prerendered link has no query (search
// params exist only in the browser); it gains it on hydration.
export function LanguageSwitch({ className }: { className?: string }) {
  return (
    <Suspense fallback={<SwitchLink search="" className={className} />}>
      <SwitchWithSearch className={className} />
    </Suspense>
  );
}

function SwitchWithSearch({ className }: { className?: string }) {
  const search = useSearchParams()?.toString() ?? '';
  return <SwitchLink search={search} className={className} />;
}

function SwitchLink({ search, className }: { search: string; className?: string }) {
  const t = useT();
  const pathname = usePathname() ?? '/';
  const target: Lang = t.lang === 'en' ? 'es' : 'en';

  return (
    <Link
      href={switchLangHref(pathname, search, target)}
      hrefLang={target}
      lang={target}
      aria-label={t.nav.otherLanguageLabel}
      className={className}
    >
      {t.nav.otherLanguage}
    </Link>
  );
}

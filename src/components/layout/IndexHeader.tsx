import Link from 'next/link';
import { localizeHref, type Lang } from '@/i18n/paths';

// Shared pieces for the static index pages (country, topic, compare).
export function BackLink({ lang, label, href = '/' }: { lang: Lang; label: string; href?: string }) {
  return (
    <Link
      href={localizeHref(lang, href)}
      className="meta text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
    >
      <span aria-hidden>&larr; </span>
      {label}
    </Link>
  );
}

export function CountsLine({ items }: { items: Array<[number, string]> }) {
  return (
    <p className="meta mt-6 flex flex-wrap gap-x-3 gap-y-1 text-[0.8125rem] text-muted-foreground">
      {items.map(([value, label], index) => (
        <span key={label} className="whitespace-nowrap">
          {index > 0 && (
            <span aria-hidden className="mr-3">
              ·
            </span>
          )}
          <span className="text-foreground">{value}</span> {label}
        </span>
      ))}
    </p>
  );
}

import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';
import { LANGS, localizeHref, type Lang } from './paths';

/** The absolute URL of a page in a language: ('es', '/about') is SITE_URL + '/es/about'. */
export function absoluteUrl(lang: Lang, path: string): string {
  const href = localizeHref(lang, path);
  return href === '/' ? `${SITE_URL}/` : `${SITE_URL}${href}`;
}

/** Canonical URL and hreflang alternates for a page, given its English path. */
export function alternates(lang: Lang, path: string): NonNullable<Metadata['alternates']> {
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l] = absoluteUrl(l, path);
  languages['x-default'] = absoluteUrl('en', path);
  return { canonical: absoluteUrl(lang, path), languages };
}

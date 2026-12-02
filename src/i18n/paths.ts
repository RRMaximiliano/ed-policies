// Language-aware paths. Plain functions with no imports, so scripts/test can run
// them under Node. English lives at the root (/about); Spanish mirrors every
// route under /es (/es/about), with the same ids and slugs.

export type Lang = 'en' | 'es';

export const LANGS: readonly Lang[] = ['en', 'es'];

const PREFIX: Record<Lang, string> = { en: '', es: '/es' };

/** An in-site href in a language: ('es', '/?countries=peru') is '/es?countries=peru'. External hrefs pass through. */
export function localizeHref(lang: Lang, href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const prefix = PREFIX[lang];
  if (!prefix) return href;
  const at = href.search(/[?#]/);
  const path = at === -1 ? href : href.slice(0, at);
  const rest = at === -1 ? '' : href.slice(at);
  return `${path === '/' ? prefix : `${prefix}${path}`}${rest}`;
}

/** The language of a pathname (without basePath) and the path it would have in English. */
export function splitLang(pathname: string): { lang: Lang; path: string } {
  for (const lang of LANGS) {
    const prefix = PREFIX[lang];
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return { lang, path: pathname.slice(prefix.length) || '/' };
    }
  }
  return { lang: 'en', path: pathname || '/' };
}

/** The same page in another language, keeping the query string (the filters). */
export function switchLangHref(pathname: string, search: string, target: Lang): string {
  const { path } = splitLang(pathname);
  const query = search && search !== '?' ? (search.startsWith('?') ? search : `?${search}`) : '';
  return `${localizeHref(target, path)}${query}`;
}

/** A static data file for a language: ('es', 'search-text.json') is '/data/es/search-text.json'. */
export function dataPath(lang: Lang, file: string): string {
  return lang === 'en' ? `/data/${file}` : `/data/${lang}/${file}`;
}

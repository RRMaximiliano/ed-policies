import { en, type Dictionary } from './en';
import { es } from './es';
import { enPages, type PagesDictionary } from './en-pages';
import { esPages } from './es-pages';
import type { Lang } from './paths';

// For server components and metadata, which may read either language and the
// page prose. Client components read the interface dictionary with useT()
// (./context), so a page's bundle carries only its own language's interface text.
export type FullDictionary = Dictionary & PagesDictionary;

const DICTIONARIES: Record<Lang, FullDictionary> = {
  en: { ...en, ...enPages },
  es: { ...es, ...esPages },
};

export function getDictionary(lang: Lang): FullDictionary {
  return DICTIONARIES[lang];
}

export type { Dictionary, Lang };

'use client';

import { createContext, useContext } from 'react';
import type { Dictionary } from './en';

// The page's dictionary, provided by the root layout of each language
// (EnProvider, EsProvider). This module imports no dictionary itself.
export const I18nContext = createContext<Dictionary | null>(null);

export function useT(): Dictionary {
  const t = useContext(I18nContext);
  if (!t) throw new Error('useT() outside a language provider');
  return t;
}

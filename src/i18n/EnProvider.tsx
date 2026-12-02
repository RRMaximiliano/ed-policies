'use client';

import { I18nContext } from './context';
import { en } from './en';

export function EnProvider({ children }: { children: React.ReactNode }) {
  return <I18nContext.Provider value={en}>{children}</I18nContext.Provider>;
}

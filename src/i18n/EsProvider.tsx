'use client';

import { I18nContext } from './context';
import { es } from './es';

export function EsProvider({ children }: { children: React.ReactNode }) {
  return <I18nContext.Provider value={es}>{children}</I18nContext.Provider>;
}

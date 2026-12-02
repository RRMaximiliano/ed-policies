import { RootShell, rootMetadata } from '@/components/layout/RootShell';
import { EsProvider } from '@/i18n/EsProvider';
import { getDictionary } from '@/i18n/dictionaries';

// Root layout of the Spanish site (/es): <html lang="es">.
const t = getDictionary('es');

export const metadata = rootMetadata(t);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell t={t} Provider={EsProvider}>
      {children}
    </RootShell>
  );
}

import { RootShell, rootMetadata } from '@/components/layout/RootShell';
import { EnProvider } from '@/i18n/EnProvider';
import { getDictionary } from '@/i18n/dictionaries';

// Root layout of the English site (/): <html lang="en">.
const t = getDictionary('en');

export const metadata = rootMetadata(t);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell t={t} Provider={EnProvider}>
      {children}
    </RootShell>
  );
}

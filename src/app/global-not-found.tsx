import type { Metadata } from 'next';
import Link from 'next/link';
import { RootShell, rootMetadata } from '@/components/layout/RootShell';
import { EnProvider } from '@/i18n/EnProvider';
import { getDictionary } from '@/i18n/dictionaries';
import { localizeHref, LANGS } from '@/i18n/paths';

// The static export's 404.html serves every unknown address, English or Spanish,
// so it says the same thing in both languages inside the English shell.
const en = getDictionary('en');

export const metadata: Metadata = { ...rootMetadata(en), title: en.notFound.title };

export default function GlobalNotFound() {
  return (
    <RootShell t={en} Provider={EnProvider}>
      <div className="shell-article space-y-12 pb-8 pt-14 md:pt-24">
        {LANGS.map((lang) => {
          const t = getDictionary(lang);
          return (
            <section key={lang} lang={lang} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
              <h1 className="text-[clamp(2rem,5vw,3rem)] leading-[1.05] tracking-[-0.02em] text-foreground">
                {t.notFound.title}
              </h1>
              <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{t.notFound.body}</p>
              <Link
                href={localizeHref(lang, '/')}
                className="mt-4 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                {t.notFound.home}
              </Link>
            </section>
          );
        })}
      </div>
    </RootShell>
  );
}

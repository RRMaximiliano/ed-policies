import type { ComponentType, ReactNode } from 'react';
import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono, Piazzolla } from 'next/font/google';
import '@/app/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Analytics } from '@/components/layout/Analytics';
import { SITE_ORIGIN } from '@/lib/site';
import { absoluteUrl } from '@/i18n/metadata';
import type { Dictionary } from '@/i18n/en';

// The <html> shell shared by the two root layouts, app/(en)/layout.tsx and
// app/(es)/layout.tsx. Each language is its own root layout so <html lang> is
// right in the prerendered HTML; moving between them is a full page load.

// Piazzolla (Huerta Tipografica, Argentina) for names and headings, Archivo
// (Omnibus-Type, Buenos Aires) for text and UI, IBM Plex Mono for metadata.
const piazzolla = Piazzolla({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  variable: '--font-piazzolla',
  display: 'swap',
});
const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-archivo',
  display: 'swap',
});
const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export function rootMetadata(t: Dictionary): Metadata {
  return {
    // Origin only: Next prepends basePath (/ed-policies) itself when resolving
    // file-convention metadata like opengraph-image.png against metadataBase.
    metadataBase: new URL(SITE_ORIGIN),
    title: t.site.name,
    description: t.site.description,
    keywords: t.site.keywords,
    authors: [{ name: t.site.name }],
    openGraph: {
      title: t.site.name,
      description: t.site.ogDescription,
      type: 'website',
      locale: t.ogLocale,
    },
    twitter: {
      card: 'summary_large_image',
      title: t.site.name,
      description: t.site.twitterDescription,
    },
  };
}

export function RootShell({
  t,
  Provider,
  children,
}: {
  t: Dictionary;
  /** The language's dictionary provider (EnProvider, EsProvider) for client components. */
  Provider: ComponentType<{ children: ReactNode }>;
  children: ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: t.site.name,
    description: t.site.datasetDescription,
    inLanguage: t.lang,
    url: absoluteUrl(t.lang, '/'),
    license: 'https://creativecommons.org/licenses/by/4.0/',
    distribution: [
      {
        '@type': 'DataDownload',
        encodingFormat: 'application/json',
        contentUrl:
          'https://raw.githubusercontent.com/RRMaximiliano/ed-policies/main/src/data/policies.json',
      },
    ],
  };

  return (
    <html
      lang={t.lang}
      suppressHydrationWarning
      className={`${piazzolla.variable} ${archivo.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Provider>
          <Header />
          <main className="flex-1">{children}</main>
        </Provider>
        <Footer t={t} />
        <Analytics />
      </body>
    </html>
  );
}

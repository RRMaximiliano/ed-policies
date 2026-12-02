import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono, Piazzolla } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Analytics } from '@/components/layout/Analytics';
import { SITE_NAME, SITE_ORIGIN, SITE_URL } from '@/lib/site';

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

export const metadata: Metadata = {
  // Origin only: Next prepends basePath (/ed-policies) itself when resolving
  // file-convention metadata like opengraph-image.png against metadataBase.
  metadataBase: new URL(SITE_ORIGIN),
  title: 'Latin America Education Policy Database',
  description:
    'A catalog of education policies implemented across Latin America and the Caribbean, evaluated or not, with evidence ratings and evaluation studies where research exists.',
  keywords: [
    'education policy',
    'Latin America',
    'policy evaluation',
    'conditional cash transfers',
    'school feeding',
    'education research',
  ],
  authors: [{ name: 'Latin America Education Policy Database' }],
  openGraph: {
    title: 'Latin America Education Policy Database',
    description:
      'Education policies from Latin America and the Caribbean. Search by country, policy type, or evidence rating.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Latin America Education Policy Database',
    description:
      'Education policies from Latin America and the Caribbean, with evidence ratings where research exists.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: SITE_NAME,
    description:
      'A catalog of education policies implemented across Latin America and the Caribbean, with evidence ratings and evaluation studies where research exists.',
    url: SITE_URL,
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
      lang="en"
      suppressHydrationWarning
      className={`${piazzolla.variable} ${archivo.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

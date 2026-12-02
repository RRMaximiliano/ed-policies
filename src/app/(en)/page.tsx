import type { Metadata } from 'next';
import { HomeEn } from '@/components/home/HomeEn';
import { alternates } from '@/i18n/metadata';

export const metadata: Metadata = { alternates: alternates('en', '/') };

export default function Home() {
  return <HomeEn />;
}

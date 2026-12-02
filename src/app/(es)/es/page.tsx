import type { Metadata } from 'next';
import { HomeEs } from '@/components/home/HomeEs';
import { alternates } from '@/i18n/metadata';

export const metadata: Metadata = { alternates: alternates('es', '/') };

export default function Home() {
  return <HomeEs />;
}

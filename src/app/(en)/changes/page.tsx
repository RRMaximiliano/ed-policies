import { ChangesPage, changesMetadata } from '@/components/pages/ChangesPage';

export const metadata = changesMetadata('en');

export default function Page() {
  return <ChangesPage lang="en" />;
}

import { ColonialPage, colonialMetadata } from '@/components/pages/ColonialPage';

export const metadata = colonialMetadata('en');

export default function Page() {
  return <ColonialPage lang="en" />;
}

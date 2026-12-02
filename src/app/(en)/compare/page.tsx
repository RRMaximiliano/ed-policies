import { ComparePage, compareMetadata } from '@/components/pages/ComparePage';

export const metadata = compareMetadata('en');

export default function Page() {
  return <ComparePage lang="en" />;
}

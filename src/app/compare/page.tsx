import { Suspense } from 'react';
import { CompareClient } from './CompareClient';

export const metadata = {
  title: 'Compare policies | Latin America Education Policy Database',
  description:
    'Compare education policies from Latin America side by side: context, target populations, evidence rating, outcomes, and evaluation studies.',
};

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="meta shell-wide py-24 text-muted-foreground">Loading</div>}>
      <CompareClient />
    </Suspense>
  );
}

'use client';

import { PolicyBrowser } from '@/components/home/PolicyBrowser';
import { policyIndexEs } from '@/data/policyIndexEs';

// The Spanish home page: the browser over the Spanish index.
export function HomeEs() {
  return <PolicyBrowser policyIndex={policyIndexEs} />;
}

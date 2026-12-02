'use client';

import { PolicyBrowser } from '@/components/home/PolicyBrowser';
import { policyIndex } from '@/data/policyIndex';

// The English home page: the browser over the English index.
export function HomeEn() {
  return <PolicyBrowser policyIndex={policyIndex} />;
}

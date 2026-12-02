import type { Policy } from '@/types/policy';

type RelatedCandidate = Pick<
  Policy,
  'id' | 'country' | 'policyTypes' | 'affectedPopulations' | 'entryType' | 'yearStart'
>;

// Related policies for a record page. Tiers: same country and a shared policy
// type, then same country, then a shared policy type in another country. Within a
// tier: documented entries first, then a shared target population, then the
// closest start year, then id, so the order never depends on catalog order.
export function relatedPolicies<T extends RelatedCandidate>(
  policy: RelatedCandidate,
  candidates: readonly T[],
  limit = 4,
): T[] {
  const types = new Set(policy.policyTypes);
  const populations = new Set(policy.affectedPopulations);
  const ranked: { candidate: T; key: number[] }[] = [];

  for (const candidate of candidates) {
    if (candidate.id === policy.id) continue;
    const sameCountry = candidate.country === policy.country;
    const sharedType = candidate.policyTypes.some((type) => types.has(type));
    if (!sameCountry && !sharedType) continue;
    const tier = sameCountry ? (sharedType ? 0 : 1) : 2;
    const sharedPopulation = candidate.affectedPopulations.some((pop) => populations.has(pop));
    ranked.push({
      candidate,
      key: [
        tier,
        candidate.entryType === 'documented' ? 0 : 1,
        sharedPopulation ? 0 : 1,
        Math.abs(candidate.yearStart - policy.yearStart),
      ],
    });
  }

  ranked.sort((a, b) => {
    for (let i = 0; i < a.key.length; i += 1) {
      if (a.key[i] !== b.key[i]) return a.key[i] - b.key[i];
    }
    return a.candidate.id < b.candidate.id ? -1 : a.candidate.id > b.candidate.id ? 1 : 0;
  });

  return ranked.slice(0, limit).map((entry) => entry.candidate);
}

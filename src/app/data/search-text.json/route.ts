import { allPolicies } from '@/data/catalog';
import type { PolicySearchText } from '@/types/policy';

// The long text the home page search matches on, keyed by policy id. The home
// page fetches it when the first query is typed, so the light index stays light.
export const dynamic = 'force-static';

export function GET() {
  const text: Record<string, PolicySearchText> = {};
  for (const policy of allPolicies) {
    if (policy.entryType !== 'documented') continue;
    text[policy.id] = {
      summaryLong: policy.summaryLong,
      objectives: policy.objectives,
      impactSummary: policy.impactSummary,
    };
  }
  return Response.json(text);
}

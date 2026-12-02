import { searchText } from '@/data/records';

// The long text the Spanish home page search matches on, keyed by policy id.
// The home page fetches it when the first query is typed, so the light index stays light.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(searchText('es'));
}

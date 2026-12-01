import { allPolicies } from '@/data/catalog';

// One static JSON file per policy, /data/policies/<id>.json, so the home page
// dialog can load a full record without bundling the catalog.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return allPolicies.map((policy) => ({ file: `${policy.id}.json` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const policy = allPolicies.find((entry) => `${entry.id}.json` === file);
  if (!policy) {
    return new Response('Not found', { status: 404 });
  }
  return Response.json(policy);
}

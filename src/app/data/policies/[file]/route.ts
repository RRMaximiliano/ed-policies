import { recordFileParams, recordResponse } from '@/data/records';

// One static JSON file per policy, /data/policies/<id>.json, so
// the home page dialog and /compare can load a full record without bundling the catalog.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return recordFileParams();
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  return recordResponse('en', (await params).file);
}

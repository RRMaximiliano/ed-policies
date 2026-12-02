import { recordFileParams, recordResponse } from '@/data/records';

// One static JSON file per policy, /data/es/policies/<id>.json (the Spanish record), so
// the home page dialog and /compare can load a full record without bundling the catalog.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return recordFileParams();
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  return recordResponse('es', (await params).file);
}

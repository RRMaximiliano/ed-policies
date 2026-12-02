import { PolicyPage, policyMetadata, policyParams } from '@/components/pages/PolicyPage';

export const dynamicParams = false;

export function generateStaticParams() {
  return policyParams();
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  return policyMetadata('en', (await params).id);
}

export default async function Page({ params }: Props) {
  return <PolicyPage lang="en" id={(await params).id} />;
}

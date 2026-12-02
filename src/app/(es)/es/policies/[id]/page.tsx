import { PolicyPage, policyMetadata, policyParams } from '@/components/pages/PolicyPage';

export const dynamicParams = false;

export function generateStaticParams() {
  return policyParams();
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  return policyMetadata('es', (await params).id);
}

export default async function Page({ params }: Props) {
  return <PolicyPage lang="es" id={(await params).id} />;
}

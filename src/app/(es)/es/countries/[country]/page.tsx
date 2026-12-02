import { CountryPage, countryMetadata, countryParams } from '@/components/pages/CountryPage';

export const dynamicParams = false;

export function generateStaticParams() {
  return countryParams();
}

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props) {
  return countryMetadata('es', (await params).country);
}

export default async function Page({ params }: Props) {
  return <CountryPage lang="es" country={(await params).country} />;
}

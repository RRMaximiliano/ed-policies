import { TopicPage, topicMetadata, topicParams } from '@/components/pages/TopicPage';

export const dynamicParams = false;

export function generateStaticParams() {
  return topicParams();
}

type Props = { params: Promise<{ type: string }> };

export async function generateMetadata({ params }: Props) {
  return topicMetadata('en', (await params).type);
}

export default async function Page({ params }: Props) {
  return <TopicPage lang="en" type={(await params).type} />;
}

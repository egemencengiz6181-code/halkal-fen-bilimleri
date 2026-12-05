import type { Metadata } from 'next';
import LegalPage from '@/components/shared/LegalPage';
import { getLegalDoc } from '@/content/legal';
import { pageMetadata } from '@/lib/seo';

const doc = getLegalDoc('kvkk-aydinlatma-metni')!;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale, path: '/kvkk-aydinlatma-metni', title: doc.metaTitle, description: doc.description });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <LegalPage doc={doc} locale={locale} />;
}

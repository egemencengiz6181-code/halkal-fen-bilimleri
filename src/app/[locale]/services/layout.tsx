import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Services' });
  return pageMetadata({
    locale,
    path: '/services',
    title: t('meta_title'),
    description: t('meta_description'),
    keywords: ['Halkalı YKS kursu', 'TYT AYT hazırlık Halkalı', 'mezun YKS programı', 'Küçükçekmece dershane programları', 'deneme kulübü Halkalı'],
  });
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

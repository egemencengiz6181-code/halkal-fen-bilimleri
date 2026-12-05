import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { pageMetadata, breadcrumbJsonLd, jsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Services.items.rehberlik' });
  return pageMetadata({
    locale,
    path: '/rehberlik',
    title: t('meta_title'),
    description: t('meta_description'),
    keywords: ['Halkalı rehberlik', 'YKS tercih danışmanlığı', 'eğitim koçluğu Küçükçekmece', 'öğrenci koçluğu Halkalı'],
  });
}

export default async function RehberlikLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd(locale, [{ name: 'Rehberlik', path: '/rehberlik' }])) }}
      />
      {children}
    </>
  );
}

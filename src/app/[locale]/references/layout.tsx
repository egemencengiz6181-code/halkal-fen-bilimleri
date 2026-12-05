import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { pageMetadata, breadcrumbJsonLd, jsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'References' });
  return pageMetadata({
    locale,
    path: '/references',
    title: t('meta_title'),
    description: t('meta_description'),
    keywords: ['Halkalı Fen Bilimleri başarıları', 'YKS derece Halkalı', 'Küçükçekmece dershane yorumları'],
  });
}

export default async function ReferencesLayout({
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
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd(locale, [{ name: 'Başarılarımız', path: '/references' }])) }}
      />
      {children}
    </>
  );
}

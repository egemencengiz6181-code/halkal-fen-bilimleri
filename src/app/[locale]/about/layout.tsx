import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { pageMetadata, breadcrumbJsonLd, jsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });
  return pageMetadata({
    locale,
    path: '/about',
    title: t('meta_title'),
    description: t('meta_description'),
    keywords: ['Halkalı Nazmi Arıkan', 'Halkalı Fen Bilimleri hakkında', 'Küçükçekmece dershane', 'ABD Eğitim Kurumları Halkalı'],
  });
}

export default async function AboutLayout({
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
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd(locale, [{ name: 'Hakkımızda', path: '/about' }])) }}
      />
      {children}
    </>
  );
}

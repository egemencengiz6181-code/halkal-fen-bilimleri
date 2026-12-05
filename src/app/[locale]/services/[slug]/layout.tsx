import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { serviceSlugs, isServiceSlug, site, SITE_URL } from '@/config/site';
import { pageMetadata, breadcrumbJsonLd, jsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};

  const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });
  return pageMetadata({
    locale,
    path: `/services/${slug}`,
    title: t('meta_title'),
    description: t('meta_description'),
  });
}

export default async function ServiceSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) notFound();

  const t = await getTranslations({ locale, namespace: `Services.items.${slug}` });
  const url = `${SITE_URL}/${locale}/services/${slug}`;

  const course = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${t('title')} — ${site.name}`,
    description: t('meta_description'),
    url,
    inLanguage: 'tr',
    provider: {
      '@type': 'EducationalOrganization',
      name: site.legalName,
      sameAs: SITE_URL,
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: {
        '@type': 'Place',
        name: site.brandName,
        address: site.address.full,
      },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(course) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbJsonLd(locale, [
              { name: 'Programlar', path: '/services' },
              { name: t('title'), path: `/services/${slug}` },
            ])
          ),
        }}
      />
      {children}
    </>
  );
}

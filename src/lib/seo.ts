import type { Metadata } from 'next';
import { SITE_URL, site } from '@/config/site';

interface PageMetaInput {
  locale: string;
  /** Yerel önek olmadan yol, örn. '/about' veya '' (ana sayfa) */
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  type?: 'website' | 'article';
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

/** Tüm sayfalar için tutarlı canonical / OG / Twitter metadata'sı üretir. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  keywords,
  type = 'website',
  image = site.ogImage,
  publishedTime,
  modifiedTime,
  noindex,
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
      languages: { 'tr-TR': url, 'x-default': url },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name,
      locale: 'tr_TR',
      images: [{ url: imageUrl, alt: title }],
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function breadcrumbJsonLd(locale: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Ana Sayfa', path: '' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}/${locale}${item.path}`,
    })),
  };
}

/** JSON-LD'yi güvenle <script> içine gömmek için ("</script>" kaçışı) */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

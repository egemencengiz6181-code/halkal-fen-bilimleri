import type { Metadata, Viewport } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import Providers from './providers';
import {locales} from '@/config/locales';
import { Inter } from 'next/font/google';
import '../globals.css';
import { site, SITE_URL } from '@/config/site';
import { pageMetadata, jsonLd } from '@/lib/seo';
import { GTM_ID } from '@/lib/tracking';

const gtagInit = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#05010d' },
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Index' });

  return {
    ...pageMetadata({
      locale,
      path: '',
      title: t('title'),
      description: t('description'),
    }),
    keywords: [
      'Halkalı dershane',
      'Halkalı Fen Bilimleri',
      'Halkalı Nazmi Arıkan',
      'Küçükçekmece dershane',
      'Halkalı YKS kursu',
      'Halkalı TYT AYT kursu',
      'Küçükçekmece YKS dershanesi',
      'mezun YKS hazırlık Halkalı',
      'Halkalı deneme kulübü',
      'Halkalı özel ders',
      'Fen Bilimleri Dershanesi İstanbul',
      'ABD Eğitim Kurumları Halkalı',
    ],
    category: 'education',
    applicationName: site.name,
    formatDetection: { telephone: true, address: true, email: true },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: site.logo,
      apple: site.logo,
    },
    other: {
      'geo.region': 'TR-34',
      'geo.placename': 'Halkalı, Küçükçekmece, İstanbul',
      'geo.position': `${site.geo.latitude};${site.geo.longitude}`,
      ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
    },
  };
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: site.brandName,
  legalName: site.legalName,
  alternateName: [site.name, 'Halkalı Nazmi Arıkan Fen Bilimleri', 'Halkalı Fen Bilimleri Dershanesi'],
  url: SITE_URL,
  logo: `${SITE_URL}${site.logo}`,
  image: `${SITE_URL}${site.ogImage}`,
  description:
    "Halkalı Nazmi Arıkan Fen Bilimleri Dershanesi — Küçükçekmece Halkalı'da 10, 11, 12. sınıf ve mezun öğrencilere YKS (TYT-AYT) hazırlık, deneme kulübü, VIP sınıf ve özel ders programları.",
  telephone: site.phone,
  email: site.email,
  priceRange: '₺₺',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: `${site.address.neighborhood}, ${site.address.district}`,
    addressRegion: site.address.city,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  hasMap: site.mapsUrl,
  areaServed: ['Halkalı', 'Küçükçekmece', 'Başakşehir', 'Sefaköy', 'Atakent', 'İstanbul'].map((name) => ({
    '@type': 'Place',
    name,
  })),
  parentOrganization: {
    '@type': 'Organization',
    name: site.parentOrganization.name,
    url: site.parentOrganization.url,
  },
  sameAs: [site.instagram, site.abdPageUrl],
  knowsAbout: ['YKS', 'TYT', 'AYT', 'Fen Bilimleri', 'Matematik', 'Fizik', 'Kimya', 'Biyoloji', 'Deneme Sınavı'],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: site.name,
  url: SITE_URL,
  inLanguage: 'tr-TR',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: gtagInit }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(websiteJsonLd) }} />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 min-h-screen relative font-sans" suppressHydrationWarning>
        <Providers locale={locale} messages={messages ?? {}}>
            <Navbar />
            <main className="relative z-10 pb-20 md:pb-0">
              {children}
            </main>
            <Footer />
            {/* Mobil sticky buton — her sayfada görünür, layout seviyesinde */}
            <MobileStickyButton />
        </Providers>
      </body>
    </html>
  );
}

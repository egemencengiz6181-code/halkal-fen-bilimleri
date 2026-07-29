import type { Metadata } from 'next';
import {getMessages, getTranslations} from 'next-intl/server';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import MobileStickyButton from '@/components/shared/MobileStickyButton';
import Providers from './providers';
import {locales} from '@/config/locales';
import { Inter } from 'next/font/google';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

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

  const origin = 'https://www.zekeriyakoyfenbilimleri.com';

  return {
    title: t('title'),
    description: t('description'),
    keywords: [
      'Halkalı dershane',
      'Küçükçekmece dershane',
      'YKS hazırlık',
      'TYT AYT kursu',
      'LGS hazırlık',
      'üniversite sınavı',
      'lise hazırlık',
      'özel ders',
      'Halkalı YKS',
      'fen bilimleri kursu',
      'Nazmi Arıkan',
      'İstanbul dershane',
    ],
    category: 'education',
    alternates: {
      canonical: `${origin}/${locale}`,
    },
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      siteName: 'Halkalı Fen Bilimleri',
      title: t('title'),
      description: t('description'),
      url: `${origin}/${locale}`,
      images: [
        {
          url: `${origin}/logos/Fen%20bilimleri%20logo.png`,
          width: 1200,
          height: 630,
          alt: 'Halkalı Fen Bilimleri Logo',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    icons: {
      icon: '/logos/Fen%20bilimleri%20logo.png',
      apple: '/logos/Fen%20bilimleri%20logo.png',
    },
  };
}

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
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Halkalı Fen Bilimleri",
              "alternateName": "Nazmi Arıkan Fen Bilimleri Dershanesi",
              "url": "https://www.zekeriyakoyfenbilimleri.com",
              "description": "Halkalı Nazmi Arıkan Fen Bilimleri Dershanesi — Küçükçekmece'de lise ve üniversite hazırlık (YKS, TYT, AYT) ders programları.",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Küçükçekmece",
                "addressRegion": "İstanbul",
                "addressCountry": "TR"
              },
              "telephone": "+905428250868",
              "sameAs": ["https://www.instagram.com/halkalifenbilimleri"]
            })
          }}
        />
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

import type { Metadata } from 'next';
import { SITE_URL, site } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Halkalı Fen Bilimleri',
    template: '%s | Halkalı Fen Bilimleri',
  },
  description: "Küçükçekmece — Halkalı Nazmi Arıkan Fen Bilimleri Dershanesi. YKS, TYT ve AYT'de hedef üniversiteye giden yol.",
  authors: [{ name: 'Halkalı Fen Bilimleri', url: SITE_URL }],
  creator: 'Halkalı Fen Bilimleri',
  publisher: 'Halkalı Fen Bilimleri',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: site.logo,
  },
  openGraph: {
    type: 'website',
    siteName: 'Halkalı Fen Bilimleri',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kayıt Formu | Halkalı Fen Bilimleri',
  description: 'Halkalı Fen Bilimleri kayıt ve ön başvuru formu.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function FormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

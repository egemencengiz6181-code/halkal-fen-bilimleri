// Tek kaynak: alan adı, yasal unvan ve iletişim bilgileri.
// Kurum bilgileri ABD Eğitim Kurumları resmi kurum sayfasından alınmıştır:
// https://www.abdegitimkurumlari.com/kurumlarimiz/halkali-nazmi-arikan

export const SITE_URL = 'https://www.halkalifenbilimleri.com';

export const site = {
  url: SITE_URL,
  name: 'Halkalı Fen Bilimleri',
  /** Kurumun resmi (yasal) unvanı */
  legalName: 'Halkalı Nazmi Arıkan Fen Bilimleri Özel Öğretim Kursu',
  /** Kısa marka adı (ABD Eğitim Kurumları kurum listesindeki ad) */
  brandName: 'Halkalı Nazmi Arıkan Fen Bilimleri Dershanesi',
  parentOrganization: {
    name: 'ABD Eğitim Kurumları',
    url: 'https://www.abdegitimkurumlari.com',
    email: 'info@abdegitimkurumlari.com',
    phone: '+90 546 569 65 65',
  },
  /** Kurumun ABD Eğitim Kurumları sitesindeki resmi sayfası */
  abdPageUrl: 'https://www.abdegitimkurumlari.com/kurumlarimiz/halkali-nazmi-arikan',
  email: 'halkalinazmiarikan@abdegitimkurumlari.com',
  phone: '+90 542 825 08 68',
  phoneDisplay: '0 (542) 825 08 68',
  phoneHref: 'tel:+905428250868',
  whatsappHref: 'https://wa.me/905428250868',
  address: {
    full: 'Halkalı Merkez Mah., Kent Hastanesi Karşısı, Fatih Caddesi No: 18/8 Kat: 1, 34303 Küçükçekmece/İstanbul',
    street: 'Fatih Caddesi No: 18/8 Kat: 1, Kent Hastanesi Karşısı',
    neighborhood: 'Halkalı Merkez',
    district: 'Küçükçekmece',
    city: 'İstanbul',
    postalCode: '34303',
    country: 'TR',
  },
  geo: { latitude: 41.0345991, longitude: 28.7937526 },
  mapsUrl:
    'https://www.google.com/maps/place/Halkal%C4%B1+Nazmi+Ar%C4%B1kan+Fen+Bilimleri+%C3%96zel+%C3%96%C4%9Fretim+Kursu/@41.0345991,28.7937526,15z/data=!4m2!3m1!1s0x0:0xc04bb0240a6b90b2',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Halkal%C4%B1+Nazmi+Ar%C4%B1kan+Fen+Bilimleri+%C3%96zel+%C3%96%C4%9Fretim+Kursu,+Fatih+Caddesi+18,+K%C3%BC%C3%A7%C3%BCk%C3%A7ekmece&t=&z=16&ie=UTF8&iwloc=&output=embed',
  instagram: 'https://www.instagram.com/nazmi.arikanhalkali',
  logo: '/logos/logolar.png',
  ogImage: '/kurum/halkali-fen-bilimleri-og.jpg',
  /** Yasal metinlerin son güncellenme tarihi */
  legalUpdated: '5 Aralık 2026',
} as const;

export const serviceSlugs = [
  '10-sinif',
  '11-sinif',
  '12-sinif',
  'mezun',
  'deneme-kulubu',
  '12-sinif-vip',
  'mezun-vip',
  'ozel-ders',
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(slug);
}

/** Bir sayfa için mutlak URL üretir: abs('/tr/blog') */
export function abs(path = ''): string {
  return `${SITE_URL}${path}`;
}

import type { Metadata } from 'next';

export const siteUrl = 'https://www.detacars.com.tr';
export const dealerId = `${siteUrl}/#detacars`;
export const businessName = 'Detacars Otomotiv Sanayi ve Ticaret Limited Şirketi';
export const phoneHref = 'tel:+902242116556';
export const phoneLabel = '0224 211 65 56';
export const streetAddress = 'Soğanlı Mahallesi, 101. Sokak No:32';
export const mapsUrl = 'https://maps.google.com/maps?cid=14773733059923976170';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, locale: 'tr_TR', type: 'website', siteName: 'Detacars' },
  };
}

export const publicPaths: readonly string[] = [
  '/',
  '/arac-sat',
  '/arabam-ne-kadar-eder',
  '/rehberler',
  '/rehberler/arac-degerleme-nasil-yapilir',
  '/rehberler/ekspertiz-raporu-nasil-yorumlanir',
  '/rehberler/boyali-veya-degisenli-arac-alinir-mi',
  '/rehberler/filo-cikmasi-arac-alinir-mi',
  '/rehberler/aracinizi-takasa-vermeden-once-bilmeniz-gerekenler',
  '/rehberler/ikinci-el-arac-satarken-nelere-dikkat-edilmeli'
];

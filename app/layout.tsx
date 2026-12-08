import type { Metadata } from 'next';
import './globals.css';

import Analytics from './analytics';
import { siteUrl } from './site';

export const metadata: Metadata = { metadataBase: new URL(siteUrl), referrer: 'no-referrer' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}<Analytics /></body>
    </html>
  );
}

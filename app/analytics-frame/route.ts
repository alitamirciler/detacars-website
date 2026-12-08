import type { NextRequest } from 'next/server';
import { publicPaths, siteUrl } from '../site';

const measurementId = 'G-42KTWTCJ78';
function analyticsDocument(page: string) {
  return `<!doctype html><meta charset="utf-8"><meta name="referrer" content="no-referrer"><title>Google Analytics</title>
<script>
window.dataLayer = [];
window.gtag = function () { window.dataLayer.push(arguments); };
gtag('consent', 'default', {
  analytics_storage: 'granted', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied'
});
gtag('js', new Date());
gtag('config', '${measurementId}', {
  allow_google_signals: false, allow_ad_personalization_signals: false,
  cookie_domain: 'none', cookie_expires: 15552000, cookie_update: false,
  page_location: '${siteUrl}${page}', page_referrer: '', page_title: window.parent.document.title
});
</script><script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}" referrerpolicy="no-referrer"></script>`;
}

export function GET(request: NextRequest) {
  const page = request.nextUrl.searchParams.get('page') ?? '';
  const allowed = page === '/gizlilik-ve-cerezler' || publicPaths.includes(page);
  if (!allowed || request.cookies.get('detacars-analytics-v1')?.value !== 'accepted') {
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'private, no-store' } });
  }

  return new Response(analyticsDocument(page), {
    headers: {
      'Cache-Control': 'private, no-store',
      'Content-Type': 'text/html; charset=utf-8',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex',
    },
  });
}

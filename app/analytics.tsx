'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { publicPaths, siteUrl } from './site';

const measurementId = 'G-42KTWTCJ78';
const preferenceKey = 'detacars-analytics-v1';
const preferenceLifetime = 180 * 24 * 60 * 60;
const analyticsDocument = `<!doctype html><meta charset="utf-8"><title>Google Analytics</title>
<script>
window.dataLayer = [];
window.gtag = function () { window.dataLayer.push(arguments); };
gtag('consent', 'default', {
  analytics_storage: 'granted', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied'
});
gtag('js', new Date());
gtag('config', '${measurementId}', {
  send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
  cookie_domain: 'none', cookie_expires: 15552000, cookie_update: false,
  page_location: '${siteUrl}/', page_referrer: '', page_title: 'Detacars'
});
</script><script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}" referrerpolicy="no-referrer"></script>`;

type Preference = 'accepted' | 'rejected';
type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void };

function readPreference() {
  const match = document.cookie.match(/(?:^|; )detacars-analytics-v1=(accepted|rejected)(?:;|$)/);
  return (match?.[1] as Preference | undefined) ?? null;
}

export default function Analytics() {
  const pathname = usePathname();
  const analyticsPath = pathname === '/gizlilik-ve-cerezler' || publicPaths.includes(pathname) ? pathname : null;
  const frame = useRef<HTMLIFrameElement>(null);
  const lastPath = useRef<string | null>(null);
  const [preference, setPreference] = useState<Preference | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const refresh = () => {
      const value = readPreference();
      if (value !== 'accepted') {
        setLoaded(false);
        lastPath.current = null;
      }
      setPreference(value);
      if (!value) setSettingsOpen(true);
    };
    refresh();
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, []);

  function choose(value: Preference) {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${preferenceKey}=${value}; Path=/; Max-Age=${preferenceLifetime}; SameSite=Lax${secure}`;
    if (value === 'rejected') {
      frame.current?.removeAttribute('srcdoc');
      lastPath.current = null;
      setLoaded(false);
      for (const name of ['_ga', '_ga_42KTWTCJ78']) {
        const expired = `${name}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
        document.cookie = expired;
        if (location.hostname.endsWith('.detacars.com.tr')) {
          document.cookie = `${expired}; Domain=detacars.com.tr`;
        }
      }
    }
    setPreference(readPreference());
    setSettingsOpen(false);
  }

  useEffect(() => {
    if (preference !== 'accepted' || !loaded || !analyticsPath) return;
    const analytics = frame.current?.contentWindow as AnalyticsWindow | undefined;
    if (!analytics?.gtag) return;

    // The analytics document has no outbound links or forms for enhanced measurement to inspect.
    const pageLocation = new URL(analyticsPath, siteUrl).href;
    if (readPreference() === 'accepted' && lastPath.current !== analyticsPath) {
      analytics.gtag('event', 'page_view', {
        page_location: pageLocation, page_referrer: '', page_title: document.title,
      });
      lastPath.current = analyticsPath;
    }

    function trackClick(event: MouseEvent) {
      if (readPreference() !== 'accepted' || !(event.target instanceof Element)) return;
      if (event.type === 'auxclick' && event.button !== 1) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!link) return;

      const url = new URL(link.href);
      const eventName = url.protocol === 'tel:' ? 'phone_click'
        : url.hostname === 'wa.me' ? 'whatsapp_click'
        : url.hostname === 'detacars.sahibinden.com' ? 'sahibinden_click' : null;

      if (eventName) analytics?.gtag?.('event', eventName, { page_location: pageLocation });
    }

    document.addEventListener('click', trackClick, true);
    document.addEventListener('auxclick', trackClick, true);
    return () => {
      document.removeEventListener('click', trackClick, true);
      document.removeEventListener('auxclick', trackClick, true);
    };
  }, [analyticsPath, loaded, preference]);

  return (
    <>
      {preference === 'accepted' && (
        <iframe hidden title="Google Analytics" srcDoc={analyticsDocument} onLoad={() => setLoaded(true)} />
      )}
      <div className="cookieFooter">
        <a href="/gizlilik-ve-cerezler">Gizlilik ve Çerezler</a>
        <button type="button" onClick={() => setSettingsOpen(true)}>Çerez tercihleri</button>
      </div>
      {settingsOpen && (
        <section className="cookieNotice" aria-label="Analitik çerez tercihleri">
          <strong>Analitik çerezler</strong>
          <p>İzin verirseniz Google Analytics ile sayfa ziyaretlerini ve iletişim bağlantısı tıklamalarını ölçeriz. Tercihinizi dilediğiniz zaman değiştirebilirsiniz. <a href="/gizlilik-ve-cerezler">Çerez bilgileri</a></p>
          <div>
            <button type="button" onClick={() => choose('rejected')}>Reddet</button>
            <button type="button" onClick={() => choose('accepted')}>Kabul et</button>
          </div>
        </section>
      )}
    </>
  );
}

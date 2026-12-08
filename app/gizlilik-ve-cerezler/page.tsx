import BusinessEmail from '../business-email';
import { businessName, pageMetadata } from '../site';

export const metadata = pageMetadata(
  '/gizlilik-ve-cerezler', 'Gizlilik ve Çerezler | Detacars',
  'Detacars web sitesinde kullanılan çerezler ve analitik tercihlerinizi yönetme hakkında bilgi.',
);

export default function PrivacyPage() {
  return (
    <main className="privacyPage">
      <a href="/">← Detacars ana sayfa</a>
      <h1>Gizlilik ve çerezler</h1>
      <p>Bu web sitesini {businessName} işletir. Sitedeki veri işleme hakkında <BusinessEmail /> adresinden bize ulaşabilirsiniz.</p>
      <h2>Çerez tercihiniz</h2>
      <p><code>detacars-analytics-v1</code> çerezi kabul veya ret seçiminizi tarayıcınızda 180 gün saklar. Sayfanın altındaki Çerez tercihleri düğmesiyle seçiminizi değiştirebilirsiniz.</p>
      <h2>Google Analytics</h2>
      <p>Onayınızla Google Analytics, ziyaret istatistikleri oluşturmak için <code>_ga</code> ve <code>_ga_42KTWTCJ78</code> çerezlerini 180 güne kadar kullanır. Ölçüm sayfa görüntülemelerini ve WhatsApp, telefon ve Sahibinden bağlantısı tıklamalarını kapsar. Tıklama olaylarında telefon numarası, mesaj içeriği veya bağlantı adresi gönderilmez. Google, analitik verilerini yurt dışındaki sistemlerinde işleyebilir.</p>
      <p>Ret seçildiğinde analitik durur ve tarayıcınızdaki bu analitik çerezleri kaldırılır.</p>
      <h2>İletişim ve dış bağlantılar</h2>
      <p>WhatsApp, Sahibinden ve Google Haritalar bağlantıları ilgili hizmeti açar. Bu hizmetleri kullandığınızda kendi gizlilik koşulları uygulanır.</p>
    </main>
  );
}

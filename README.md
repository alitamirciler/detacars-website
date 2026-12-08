# Detacars web sitesi

## Yerel geliştirme

Node.js ve npm ile `npm ci`, ardından `npm run dev` çalıştırın. Üretim derlemesi için `npm run build` kullanın.

## Yayın ve bakım

1. Değişiklikleri ayrı bir Git dalında hazırlayın. Derlemeyi tamamlayın, Vercel önizlemesini mobilde açın ve `node scripts/check-seo.mjs https://<onizleme>` komutuyla tarama dosyalarını ve sayfa canonical adreslerini kontrol edin.
2. Çerez tercihini temizleyip Google etiketinin istek atmadığını doğrulayın. Kabulden sonra `page_view`, `whatsapp_click`, `phone_click` ve `sahibinden_click` olaylarını kontrol edin. İzni geri alınca etiketi ve iki GA çerezini kontrol edin. Önizleme testlerinde Google Analytics toplama isteklerini yakalayıp durdurun.
3. Başarılı önizleme sonrası değişiklikleri üretim dalına alın. Vercel’de üretim dağıtımının doğru commit’e ait olduğunu doğrulayın ve `node scripts/check-seo.mjs` çalıştırın. HTTP ve çıplak alan adının HTTPS www adresine kalıcı yönlendiğini kontrol edin. Geri alma gerekirse son doğrulanmış üretim dağıtımını Vercel’den geri yükleyin.
4. Her ay Search Console’da önceki 28 günle karşılaştırın. Mobil gösterim, tıklama ve CTR’yi, marka dışı sorguları, araç alım ve değerleme sayfalarını takip edin. Google İşletme Profili’nde arama, yol tarifi ve site tıklamalarını, GA4’te üç iletişim olayını ayrı değerlendirin. Tıklamaları tamamlanmış müşteri görüşmesi veya satış olarak raporlamayın. Düşük hacimli sorgularda birkaç dönemin verisini bekleyin.
5. Bir sayfa eklendiğinde `app/site.ts` içindeki sitemap ve ölçüm rotalarını güncelleyin. İşletme adresi veya telefonu değiştiğinde site, yapılandırılmış veri ve İşletme Profilini birlikte doğrulayın. Çerez amacı veya sağlayıcı değiştiğinde aydınlatma metnini ve tercih sürümünü güncelleyin.

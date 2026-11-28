# Taze Kal - Sıfır Kurulumla Bulutta iOS & Android Paketleme Rehberi

Bilgisayarınıza Xcode, Android Studio veya Node.js kurmanıza gerek kalmadan bulut sunucularda (GitHub veya Codemagic) otomatik mağaza paketi üretebilirsiniz.

## Nasıl Çalıştırılır? (3 Adım)

1. **Ücretsiz bir GitHub hesabı açın** (github.com) ve **"New Repository"** diyerek `taze-kal` adında yeni bir depo oluşturun.
2. Bu ZIP dosyasının içindeki **tüm klasör ve dosyaları** (`.github` klasörü dahil) sürükleyip deponuza yükleyin (**Upload files -> Commit changes**).
3. GitHub'da üst sekmeden **Actions** bölümüne tıklayın:
   - Bulut sunucular otomatik çalışacak ve yaklaşık 3-5 dakika içinde hem **Android (.aab / .apk)** hem de **iOS (.xcarchive)** mağaza paketlerini üretecektir.
   - İşlem bittiğinde sayfanın en altındaki **Artifacts** bölümünden hazır mağaza dosyalarını bilgisayarınıza indirip doğrudan Google Play Console ve App Store Connect'e yükleyebilirsiniz.

> **Alternatif (Codemagic):** Aynı depoyu **codemagic.io** hesabınıza bağlarsanız, hazır eklenen `codemagic.yaml` dosyası sayesinde App Store Connect ve Google Play hesabınıza otomatik gönderim de yapabilirsiniz.

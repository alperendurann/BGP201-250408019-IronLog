# IronLog – Antrenman Günlüğü ve Egzersiz Rehberi

## 1. Proje Adı ve Öğrenci Bilgileri

- **Ders:** BGP 201 Mobil Programlama
- **Proje Adı:** IronLog (Sağlık ve Spor Kategorisi)
- **Öğrenci Adı Soyadı:** Alperen Duran
- **Öğrenci Numarası:** 250408019
- **Depo Adı:** `BGP201-250408019-IronLog`
- **Teknoloji Yığını:** React Native (Expo) + TypeScript + Firebase (Authentication & Cloud Firestore)

---

## 2. Uygulamanın Amacı

**IronLog**, sporcuların günlük ağırlık ve kondisyon antrenmanlarını düzenli olarak kaydedebilmelerini, set/tekrar/ağırlık bazında toplam çalışma hacimlerini takip edebilmelerini, haftalık antrenman hedeflerini ve profil bilgilerini kalıcı biçimde yönetebilmelerini, antrenmanlarına ilerleme fotoğrafı ekleyebilmelerini ve animasyonlu egzersiz rehberi üzerinden doğru hareket formunu öğrenerek tek dokunuşla günlüklerine ekleyebilmelerini sağlayan koyu temalı (dark mode) bir mobil uygulamadır.

---

## 3. Özellik Listesi

- **Kimlik Doğrulama (Firebase Authentication):** E-posta ve şifre ile yeni kullanıcı kaydı (`RegisterScreen`), giriş yapma (`LoginScreen`), oturum durumunu koruma ve güvenli çıkış yapma (`signOut`).
- **Bulut Veritabanı İşlemleri (Cloud Firestore CRUD) ve Profil Kalıcılığı:** Kullanıcıya özel antrenman ekleme (`addDoc`), listeleme (`getDocs`), mevcut kaydı düzenleme/güncelleme (`updateDoc` – `EditWorkoutScreen`), silme (`deleteDoc`) ve `profileService.ts` üzerinden kalıcı sporcu profili/avatar yönetimi.
- **Cihaz Donanımı – Kamera / Galeri ve İzin Yönetimi (Hafta 13 Bonus):** `expo-image-picker` tabanlı `mediaService.ts` ve `PhotoPickerField.tsx` ile antrenman ilerleme fotoğrafı ve sporcu profil fotoğrafı çekme/seçme; izin isteme ve izin reddi durumunda uyarı kutusu + tek dokunuşla cihaz ayarlarını açma (`Linking.openSettings`).
- **Dinamik Listeleme, Arama ve Gruplama:** `FlatList` ile performanslı listeleme, `SectionList` ile kas grubuna göre gruplanmış görünüm, anlık metin araması ve tarih/ağırlık/hacim sıralaması.
- **Harici Egzersiz Servisi ve Canlı Animasyon:** Harici egzersiz veritabanından `fetch` ile asenkron veri çekme, yükleniyor (`ActivityIndicator`), hata (`Tekrar Dene`), boş liste ve aşağı çekerek yenileme (`RefreshControl` / pull-to-refresh) desteği; hareket detayında iki aşamalı canlı egzersiz animasyon oynatıcısı (`ExerciseAnimationPlayer`).
- **Gelişmiş Hata, Yükleniyor ve Boş Liste Durumları:** Tüm veri yükleme, ekleme, güncelleme ve silme akışlarında `ActivityIndicator`, hata kurtarma butonları (`Tekrar Dene`) ve yönlendirici boş durum kartları.
- **Form Doğrulama ve Klavye Yönetimi:** Tüm giriş, kayıt, profil ve antrenman formlarında alan bazlı Türkçe doğrulama uyarıları (`src/utils/validation.ts`), `KeyboardAvoidingView` ve `useRef` odak zinciri.
- **Paylaşılan State ve Navigasyon:** `AuthContext` ve `WorkoutContext` ile ekranlar arası anlık veri paylaşımı; React Navigation ile Native Stack + Bottom Tabs mimarisi (toplam 10 ekran).

---

## 4. Kullanılan Kütüphaneler ve Servisler

- **Çekirdek:** `expo`, `react`, `react-native`, `typescript`
- **Navigasyon:** `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`
- **Arka Uç ve Depolama:** `firebase` (Authentication + Cloud Firestore), `@react-native-async-storage/async-storage`
- **Cihaz Donanımı:** `expo-image-picker` (Kamera ve Galeri erişimi + izin yönetimi)
- **Arayüz ve İkonlar:** `@expo/vector-icons` (Ionicons), özel koyu mod tema sabitleri (`src/constants/theme.ts`)
- **Harici Veri Servisi:** Free Exercise DB REST JSON Servisi (`src/services/api.ts`)

---

## 5. Klasör Yapısı

```text
BGP201-250408019-IronLog/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── .env                  # Ortam değişkenleri (depoya yüklenmez)
├── .gitignore
├── README.md
├── assets/               # Uygulama ikonları ve açılış görselleri
├── docs/                 # 6 ekran görüntüsü (PNG), demo videosu (MP4) ve sunum rehberi
└── src/
    ├── screens/          # Uygulama ekranları (PascalCase, 10 ekran)
    ├── components/       # PhotoPickerField, WorkoutFormFields, MuscleBreakdownCard vb.
    ├── navigation/       # AppNavigator.tsx, TabNavigator.tsx, types.ts
    ├── context/          # AuthContext.tsx, WorkoutContext.tsx
    ├── services/         # api.ts, firebase.ts, authService.ts, workoutService.ts, profileService.ts, mediaService.ts
    ├── hooks/            # useAuth.ts, useWorkouts.ts
    ├── types/            # Veri ve servis tip tanımları (index.ts)
    ├── utils/            # validation.ts, exerciseLocalization.ts
    └── constants/        # theme.ts (COLORS, FONT_SIZES, SPACING, BORDER_RADIUS)
```

---

## 6. Kurulum ve Çalıştırma Adımları

1. Depoyu klonlayın ve proje klasörüne girin:
   ```bash
   git clone https://github.com/alperendurann/BGP201-250408019-IronLog.git
   cd BGP201-250408019-IronLog
   ```
2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. Kök dizinde `.env` dosyası oluşturup ortam değişkenlerini tanımlayın:
   ```env
   EXPO_PUBLIC_API_BASE_URL=https://raw.githubusercontent.com/yuhonas/free-exercise-db/main
   EXPO_PUBLIC_FIREBASE_API_KEY=firebase_api_key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=proje_id.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=proje_id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=proje_id.firebasestorage.app
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=sender_id
   EXPO_PUBLIC_FIREBASE_APP_ID=app_id
   ```
4. TypeScript tip kontrolünü doğrulayın ve Expo geliştirme sunucusunu başlatın:
   ```bash
   npx tsc --noEmit
   npx expo start
   ```
5. Telefonunuzdaki **Expo Go** uygulaması ile QR kodu okutarak veya Android/iOS emülatörü üzerinden uygulamayı çalıştırın.

---

## 7. Ekran Görüntüleri ve Demo Videosu

Gerçek cihaz (iPhone / Expo Go) üzerinden alınan uygulama ekran görüntüleri:

<table>
  <tr>
    <td align="center"><strong>1. Ana Sayfa</strong><br /><img src="docs/01-ana-sayfa.png" width="220" alt="IronLog Ana Sayfa" /></td>
    <td align="center"><strong>2. Antrenman Günlüğü</strong><br /><img src="docs/02-gunluk-liste.png" width="220" alt="IronLog Antrenman Günlüğü" /></td>
    <td align="center"><strong>3. Egzersiz Rehberi</strong><br /><img src="docs/03-egzersiz-rehberi.png" width="220" alt="IronLog Egzersiz Rehberi" /></td>
  </tr>
  <tr>
    <td align="center"><strong>4. Canlı Hareket Animasyonu</strong><br /><img src="docs/04-hareket-detay-animasyon.png" width="220" alt="IronLog Canlı Hareket Animasyonu" /></td>
    <td align="center"><strong>5. Antrenman Ekle</strong><br /><img src="docs/05-antrenman-ekle.png" width="220" alt="IronLog Antrenman Ekle" /></td>
    <td align="center"><strong>6. Profil ve Ayarlar</strong><br /><img src="docs/06-profil-ayarlar.png" width="220" alt="IronLog Profil ve Ayarlar" /></td>
  </tr>
</table>

### Demo Videosu

- **Video Dosyası:** [IronLog Demo Videosu (`docs/ironlog-demo.mp4`)](docs/ironlog-demo.mp4)
  Kayıtta; antrenman ekleme ve form doğrulama, `FlatList` üzerinde kas grubu bazlı filtreleme, ana sayfa özet kartlarının anlık güncellenmesi, harici egzersiz kütüphanesinden iki aşamalı canlı animasyon oynatma ve seçilen hareketi doğrudan günlük formuna aktarma akışları gösterilmektedir.
- **Sunum Dokümanı:** [Sunum ve Kod Soru-Cevap Rehberi (`docs/SUNUM_REHBERI.md`)](docs/SUNUM_REHBERI.md)

---

## 8. Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirme sürecinde TypeScript tip modellemesi, React Navigation yapılandırması, form doğrulama yardımcıları, harici egzersiz verilerinin Türkçeleştirilmesi, kamera/galeri izin akışları ve hata ayıklama aşamalarında yapay zekâ kodlama asistanlarından yardımcı araç olarak yararlanılmıştır. Tüm bileşen mimarisi, ekran akışları ve servis katmanları ders yönergesindeki kurallara uygun olarak incelenmiş, test edilmiş ve düzenlenmiştir.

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

**IronLog**, sporcuların günlük ağırlık ve kondisyon antrenmanlarını düzenli olarak kaydedebilmelerini, set/tekrar/ağırlık bazında toplam çalışma hacimlerini takip edebilmelerini, haftalık antrenman hedeflerini yönetebilmelerini ve animasyonlu egzersiz rehberi üzerinden doğru hareket formunu öğrenerek tek dokunuşla günlüklerine ekleyebilmelerini sağlayan koyu temalı (dark mode) bir mobil uygulamadır.

---

## 3. Özellik Listesi

- **Kimlik Doğrulama (Firebase Authentication):** E-posta ve şifre ile yeni hesap oluşturma (`RegisterScreen`), giriş yapma (`LoginScreen`), oturum durumunu koruma ve güvenli çıkış yapma (`signOut`).
- **Bulut Veritabanı İşlemleri (Cloud Firestore CRUD):** Kullanıcıya özel antrenman ekleme (`addDoc`), listeleme (`getDocs`), mevcut kaydı düzenleme/güncelleme (`updateDoc` – `EditWorkoutScreen`) ve silme (`deleteDoc`).
- **Dinamik Listeleme, Arama ve Gruplama:** `FlatList` ile performanslı listeleme, `SectionList` ile kas grubuna göre gruplanmış görünüm, anlık metin araması ve tarih/ağırlık/hacim sıralaması.
- **Harici Egzersiz Servisi ve Canlı Animasyon:** Harici egzersiz veritabanından `fetch` ile asenkron veri çekme, yükleniyor (`ActivityIndicator`), hata (`Tekrar Dene`) ve aşağı çekerek yenileme (`RefreshControl` / pull-to-refresh) desteği; hareket detayında iki aşamalı canlı egzersiz animasyon oynatıcısı (`ExerciseAnimationPlayer`).
- **Form Doğrulama ve Klavye Yönetimi:** Tüm giriş, kayıt, profil ve antrenman formlarında alan bazlı Türkçe doğrulama uyarıları (`src/utils/validation.ts`), `KeyboardAvoidingView` ve `useRef` odak zinciri.
- **Paylaşılan State ve Navigasyon:** `AuthContext` ve `WorkoutContext` ile ekranlar arası anlık veri paylaşımı; React Navigation ile Native Stack + Bottom Tabs mimarisi (toplam 10 ekran).

---

## 4. Kullanılan Kütüphaneler ve Servisler

- **Çekirdek:** `expo`, `react`, `react-native`, `typescript`
- **Navigasyon:** `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`
- **Arka Uç ve Depolama:** `firebase` (Authentication + Cloud Firestore), `@react-native-async-storage/async-storage`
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
├── docs/                 # Ekran görüntüleri, öneri formu, sunum ve demo videosu
└── src/
    ├── screens/          # Uygulama ekranları (PascalCase, 10 ekran)
    ├── components/       # Tekrar kullanılan arayüz bileşenleri (PascalCase)
    ├── navigation/       # AppNavigator.tsx, TabNavigator.tsx, types.ts
    ├── context/          # AuthContext.tsx, WorkoutContext.tsx
    ├── services/         # api.ts, firebase.ts, authService.ts, workoutService.ts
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

Uygulamaya ait en az 5 ekran görüntüsü (Ana Sayfa, Antrenman Günlüğü, Animasyonlu Egzersiz Rehberi, Antrenman Ekleme/Doğrulama Formu, Profil ve Giriş Ekranları) ve 2–3 dakikalık uygulama tanıtım videosu final tesliminde `docs/` klasörü altında yer almaktadır.

---

## 8. Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirme sürecinde TypeScript tip modellemesi, React Navigation yapılandırması, form doğrulama yardımcıları, harici egzersiz verilerinin Türkçeleştirilmesi ve hata ayıklama aşamalarında yapay zekâ kodlama asistanlarından yardımcı araç olarak yararlanılmıştır. Tüm bileşen mimarisi, ekran akışları ve servis katmanları ders yönergesindeki kurallara uygun olarak incelenmiş, test edilmiş ve düzenlenmiştir.

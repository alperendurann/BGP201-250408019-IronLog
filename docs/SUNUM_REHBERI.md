# IronLog – 15. Hafta Canlı Sunum ve Kod Soru-Cevap Rehberi

**Öğrenci:** Alperen Duran (250408019)  
**Hedef Süre:** 7–10 dakika (Bireysel Sunum) — 15 Puan (5 Puan Canlı Demo + 7 Puan Kod Soru-Cevap + 3 Puan Süre/Anlatım)

---

## Bölüm A: Dakika Dakika Canlı Demo Senaryosu (7–8 Dakika)

### 0:00 – 1:00 | Giriş, Amaç ve Kimlik Doğrulama (`LoginScreen` & `RegisterScreen`)
1. Uygulamayı telefon/emülatörde **Giriş Ekranı** üzerinde aç.
2. *"IronLog, sporcuların günlük antrenmanlarını kaydettiği, toplam hacimlerini takip ettiği ve animasyonlu hareket rehberinden yararlandığı koyu modlu bir mobil uygulama"* diyerek kısaca tanıt.
3. **"Yeni Kullanıcı Oluştur (Kayıt Ol)"** butonuna basıp `RegisterScreen`'de boş/kısa şifre girerek **form doğrulama uyarılarını** göster, ardından geçerli bilgilerle yeni hesap oluşturup ana ekrana geç.

### 1:00 – 2:30 | Ana Sayfa Özeti ve Çek-Yenile (`HomeScreen`)
1. Üstteki **haftalık hedef ilerleme çubuğunu**, **rekor ağırlık rozetini**, **toplam antrenman/set/hacim kartlarını** ve **tahmini kalori şeridini** göster.
2. Sayfayı aşağı çekerek **`RefreshControl` (pull-to-refresh)** ile verilerin yenilendiğini göster.

### 2:30 – 4:00 | Harici Egzersiz Servisi ve Canlı Animasyon (`ExercisesScreen` & `ExerciseDetailScreen`)
1. Alt sekmeden **Rehber** sekmesine geç.
2. Harici REST JSON servisinden çekilen 36 Türkçe egzersizi, **arama çubuğunu**, **kas grubu filtresini**, **`Grupla` (`SectionList`)** görünümünü ve aşağı çekerek **yenilemeyi (`pull-to-refresh`)** göster.
3. Bir egzersizin içine gir: **ExerciseAnimationPlayer** üzerinde **1. Aşama / 2. Aşama canlı animasyonunu**, **Duraklat / Oynat**, **1. Kare / 2. Kare** ve **Normal / Yavaş** hız kontrollerini göster.
4. **"Bu Hareketi Antrenman Günlüğüne Ekle"** butonuna basarak hareket adı ve kas grubunun **Antrenman Ekle** ekranına otomatik taşındığını göster.

### 4:00 – 5:30 | Antrenman Ekleme, Doğrulama, Klavye Odak ve Fotoğraf (`AddWorkoutScreen`)
1. Boş alan bırakıp **"Antrenmanı Kaydet"** butonuna basarak alan bazlı **Türkçe doğrulama mesajlarını** göster.
2. Hızlı set×tekrar şablonlarından (`4 × 10 Hacim`) birine dokun, klavyedeki **`İleri`** tuşuyla inputlar arası otomatik odak geçişini göster.
3. **Kameradan Çek / Galeriden Seç** butonlarıyla **ilerleme fotoğrafı** ekle (izin reddedilirse çıkan **"Cihaz Ayarlarını Aç"** uyarısından da bahset) ve antrenmanı kaydet.

### 5:30 – 6:45 | Dinamik Liste, Gruplama, Düzenleme ve Silme (`WorkoutListScreen`, `WorkoutDetailScreen`, `EditWorkoutScreen`)
1. **Günlük** sekmesinde **`FlatList`** aramasını, **Sırala (Tarih / Ağırlık / Hacim)** butonunu ve **`Kas Grubu` (`SectionList`)** gruplu listeyi göster.
2. Eklenen fotoğraflı kayda dokunup **WorkoutDetailScreen** üzerinde büyük **İlerleme Fotoğrafı** kartını göster.
3. **"Antrenman Kaydını Düzenle"** ile ağırlığı güncelleyip değişimin anında yansıdığını (`updateDoc`), ardından **"Antrenman Kaydını Sil"** onayıyla kaydın silindiğini (`deleteDoc`) göster.

### 6:45 – 7:30 | Profil Fotoğrafı, Kalıcı Ayarlar ve Çıkış Yap (`ProfileScreen`)
1. **Profil** sekmesinde sporcu adını, vücut ağırlığını ve haftalık hedefini güncelle (`profileService`).
2. Avatar altında **Kameradan Çek / Galeriden Seç** ile profil fotoğrafı belirle; **Kas Grubu Dağılımı** yüzdelik çubuklarını göster.
3. En alttan **"Oturumu Kapat (Çıkış Yap)"** diyerek giriş ekranına güvenli dönüşü göster ve sunumu tamamla.

---

## Bölüm B: Kod Soru-Cevap Rehberi (Dosya Dosya Kısa Açıklamalar)

Öğretim elemanı sunum sonunda 2–3 dosya açıp *"Bu dosya ne işe yarıyor, nasıl çalışıyor?"* diye soracaktır. Her dosya için aşağıdaki açıklamaları bilmen yeterli:

### Kök ve Yapılandırma
- **`App.tsx`**: Uygulamanın giriş noktasıdır. Tüm uygulamayı `SafeAreaProvider`, kimlik doğrulama sağlayıcısı `AuthProvider` ve antrenman veri sağlayıcısı `WorkoutProvider` ile sarar; ardından `AppNavigator` bileşenini ve koyu mod durum çubuğunu (`StatusBar`) render eder.
- **`app.json`**: Expo uygulama adı (`IronLog`), karanlık kullanıcı arayüzü (`userInterfaceStyle: "dark"`), açılış ekranı (`splash`) ve `expo-image-picker` kamera/galeri Türkçe izin metinlerini tanımlar.
- **`src/constants/theme.ts`**: Tüm projedeki renkleri (`COLORS`), yazı boyutlarını (`FONT_SIZES`), boşlukları (`SPACING`) ve köşe yuvarlaklıklarını (`BORDER_RADIUS`) büyük harfli sabitler ve TypeScript arayüzleriyle tutar. Ekranlarda tek tek renk kodu yazılmasını engeller.

### Tipler ve Yardımcılar
- **`src/types/index.ts`**: `any` kullanmadan uygulamadaki tüm veri modellerini (`Workout`, `AuthUser`, `AthleteProfile`, `ApiExercise`, `MediaPickResult`, form değer ve hata arayüzleri) tanımlar.
- **`src/utils/validation.ts`**: Giriş, kayıt, antrenman ekleme/düzenleme ve profil güncelleme formlarının doğrulama kurallarını (e-posta formatı, minimum şifre, tam sayı/ondalık sınırları) tek merkezde yürütür.
- **`src/utils/exerciseLocalization.ts`**: Harici egzersiz veritabanından gelen İngilizce hareket adlarını, ekipmanları, kas isimlerini, zorluk seviyelerini ve adım adım açıklamaları Türkçeye dönüştürür.

### Navigasyon (`src/navigation/`)
- **`src/navigation/types.ts`**: `AuthStackParamList`, `MainTabParamList` ve `RootStackParamList` tiplerini ve ekranlar arası taşınan parametrelerin (`workoutId`, `exercise`, `prefillTitle`) TypeScript tiplerini tanımlar.
- **`src/navigation/AppNavigator.tsx`**: `useAuth()` üzerinden kullanıcının oturum durumunu dinler; kullanıcı giriş yapmamışsa `AuthStack` (`Login`, `Register`), giriş yapmışsa `MainTabs` ve Stack detay ekranlarını (`WorkoutDetail`, `EditWorkout`, `ExerciseDetail`) açar.
- **`src/navigation/TabNavigator.tsx`**: Alt sekme çubuğunu (`Ana Sayfa`, `Günlük`, `Rehber`, `Ekle`, `Profil`) yönetir ve her ekranda ortak `AppHeader` başlık çubuğunu gösterir.

### State Yönetimi (`src/context/` & `src/hooks/`)
- **`src/context/AuthContext.tsx` & `src/hooks/useAuth.ts`**: Giriş (`login`), kayıt (`register`) ve çıkış (`logout`) durumlarını tüm uygulamayla paylaşır; `useAuth` hook'u güvenli erişim sağlar.
- **`src/context/WorkoutContext.tsx` & `src/hooks/useWorkouts.ts`**: Kullanıcının antrenman listesini (`workouts`), yükleniyor (`isWorkoutsLoading`) ve hata (`workoutsError`) durumlarını, sporcu profilini (`profile`) ve `useMemo` ile hesaplanan toplam hacim/set/rekor istatistiklerini (`stats`) ekranlar arasında paylaşır.

### Servis Katmanı (`src/services/`)
- **`src/services/api.ts`**: Harici egzersiz REST JSON uç noktasından `fetch` ve `AbortController` zaman aşımı kontrolüyle veri çeker, HTTP hatalarını yakalayıp Türkçe hata mesajı üretir.
- **`src/services/firebase.ts`**: `.env` dosyasındaki `EXPO_PUBLIC_FIREBASE_*` değişkenleriyle Firebase uygulamasını, `Auth` ve `Firestore` nesnelerini başlatır (`IS_FIREBASE_CONFIGURED`).
- **`src/services/authService.ts`**: Firebase yapılandırılmışsa `createUserWithEmailAndPassword`, `signInWithEmailAndPassword`, `signOut` ve `onAuthStateChanged` kullanır; ortam değişkeni yoksa kesintisiz demo/test için `AsyncStorage` üzerinde aynı arayüzü çalıştırır.
- **`src/services/workoutService.ts`**: Kullanıcıya ait antrenmanların ekleme (`addDoc`), listeleme (`getDocs` + `where`), güncelleme (`updateDoc`) ve silme (`deleteDoc`) işlemlerini gerçekleştirir. Firestore `undefined` kabul etmediği için `photoUri` alanını `null` olarak normalize eder.
- **`src/services/profileService.ts`**: Sporcu profil bilgilerini ve avatar görselini Firestore `users` koleksiyonunda (`setDoc` / `getDoc`) veya yerel `AsyncStorage` içinde kalıcı saklar.
- **`src/services/mediaService.ts`**: `expo-image-picker` kullanarak kamera ve galeri izinlerini ister; kullanıcı izin vermezse `status: 'denied'` döndürür ve `Linking.openSettings()` ile cihaz ayarlarını açma olanağı sağlar.

### Bileşenler (`src/components/`) ve Ekranlar (`src/screens/`)
- **`AppHeader.tsx`, `CustomButton.tsx`, `FormInput.tsx`, `SearchBar.tsx`, `StatCard.tsx`, `MuscleGroupSelector.tsx`, `WorkoutCard.tsx`, `ExerciseCard.tsx`, `MuscleBreakdownCard.tsx`**: Tekrarı önlemek için ayrıştırılmış, temaya bağlı modüler arayüz bileşenleridir.
- **`PhotoPickerField.tsx`**: Kamera/galeri fotoğraf seçme, önizleme, kaldırma ve izin reddedildiğinde kullanıcıyı `"Cihaz Ayarlarını Aç"` butonuna yönlendirme mantığını kapsüller.
- **`WorkoutFormFields.tsx`**: `AddWorkoutScreen` ve `EditWorkoutScreen` ekranlarının paylaştığı ortak form alanlarını, `useRef` klavye odak zincirini, hızlı şablonları ve fotoğraf seçiciyi yönetir.
- **`ExerciseAnimationPlayer.tsx`**: `Animated.timing` kullanarak egzersizin başlangıç ve tepe sıkıştırma kareleri arasında yumuşak geçiş yapan oynat/duraklat ve hız kontrollü animasyon bileşenidir.
- **Ekranlar (10 adet, tamamı 300 satır altı):** `LoginScreen`, `RegisterScreen`, `HomeScreen`, `WorkoutListScreen` (`FlatList` + `SectionList`), `ExercisesScreen` (`FlatList` + `SectionList` + `RefreshControl`), `ExerciseDetailScreen`, `AddWorkoutScreen`, `EditWorkoutScreen`, `WorkoutDetailScreen` ve `ProfileScreen`.

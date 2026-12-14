import type { DifficultyLevel, MuscleGroup } from '../types';

export interface CuratedExerciseMeta {
  readonly turkishName: string;
  readonly muscleGroup: MuscleGroup;
}

export const CURATED_EXERCISES_TR: Readonly<Record<string, CuratedExerciseMeta>> = {
  'Barbell_Bench_Press_-_Medium_Grip': {
    turkishName: 'Düz Sehpa Halter Göğüs İtiş',
    muscleGroup: 'Göğüs',
  },
  Incline_Dumbbell_Press: {
    turkishName: 'Eğimli Sehpa El Ağırlığı Göğüs İtiş',
    muscleGroup: 'Göğüs',
  },
  Dumbbell_Flyes: {
    turkishName: 'Düz Sehpa El Ağırlığı Göğüs Açış',
    muscleGroup: 'Göğüs',
  },
  Pushups: {
    turkishName: 'Klasik Şınav',
    muscleGroup: 'Göğüs',
  },
  Cable_Crossover: {
    turkishName: 'Kablo İstasyonunda Göğüs Sıkıştırma',
    muscleGroup: 'Göğüs',
  },
  'Dips_-_Chest_Version': {
    turkishName: 'Paralel Demir Göğüs İtiş',
    muscleGroup: 'Göğüs',
  },
  Pullups: {
    turkishName: 'Geniş Tutuş Barfiks Çekiş',
    muscleGroup: 'Sırt',
  },
  'Wide-Grip_Lat_Pulldown': {
    turkishName: 'Geniş Tutuş Göğse Kanat Çekiş',
    muscleGroup: 'Sırt',
  },
  Bent_Over_Barbell_Row: {
    turkishName: 'Eğilerek Halter Sırt Çekiş',
    muscleGroup: 'Sırt',
  },
  'One-Arm_Dumbbell_Row': {
    turkishName: 'Sehpa Destekli Tek Kol El Ağırlığı Çekiş',
    muscleGroup: 'Sırt',
  },
  Seated_Cable_Rows: {
    turkishName: 'Oturarak Kablo Karna Çekiş',
    muscleGroup: 'Sırt',
  },
  Hyperextensions_Back_Extensions: {
    turkishName: 'Sehpada Alt Sırt ve Bel Uzatma',
    muscleGroup: 'Sırt',
  },
  Barbell_Squat: {
    turkishName: 'Halter ile Çömelme',
    muscleGroup: 'Bacak',
  },
  Romanian_Deadlift: {
    turkishName: 'Halter ile Arka Bacak Kaldırış',
    muscleGroup: 'Bacak',
  },
  Leg_Press: {
    turkishName: 'Eğimli Makinede Bacak İtiş',
    muscleGroup: 'Bacak',
  },
  Leg_Extensions: {
    turkishName: 'Makinede Ön Bacak Uzatma',
    muscleGroup: 'Bacak',
  },
  Lying_Leg_Curls: {
    turkishName: 'Yatarak Arka Bacak Bükme',
    muscleGroup: 'Bacak',
  },
  Standing_Calf_Raises: {
    turkishName: 'Ayakta Baldır Yükseltme',
    muscleGroup: 'Bacak',
  },
  Dumbbell_Shoulder_Press: {
    turkishName: 'Oturarak El Ağırlığı Omuz İtiş',
    muscleGroup: 'Omuz',
  },
  Side_Lateral_Raise: {
    turkishName: 'Ayakta El Ağırlığı Yana Açış',
    muscleGroup: 'Omuz',
  },
  Standing_Military_Press: {
    turkishName: 'Ayakta Halter Omuz İtiş',
    muscleGroup: 'Omuz',
  },
  Front_Dumbbell_Raise: {
    turkishName: 'Ayakta El Ağırlığı Öne Kaldırış',
    muscleGroup: 'Omuz',
  },
  Face_Pull: {
    turkishName: 'Halat ile Yüze Çekiş (Arka Omuz)',
    muscleGroup: 'Omuz',
  },
  Barbell_Curl: {
    turkishName: 'Ayakta Halter Ön Kol Bükme',
    muscleGroup: 'Kol',
  },
  Dumbbell_Alternate_Bicep_Curl: {
    turkishName: 'Dönüşümlü El Ağırlığı Ön Kol Bükme',
    muscleGroup: 'Kol',
  },
  Hammer_Curls: {
    turkishName: 'Çekiç Tutuş El Ağırlığı Ön Kol',
    muscleGroup: 'Kol',
  },
  Triceps_Pushdown: {
    turkishName: 'Kablo İstasyonunda Arka Kol İtiş',
    muscleGroup: 'Kol',
  },
  Lying_Triceps_Press: {
    turkishName: 'Yatarak Alna Halter Arka Kol Uzatma',
    muscleGroup: 'Kol',
  },
  Crunches: {
    turkishName: 'Temel Mekik (Karın Sıkıştırma)',
    muscleGroup: 'Karın',
  },
  Plank: {
    turkishName: 'Dirsek Üzerinde Gövde Sabitleme',
    muscleGroup: 'Karın',
  },
  Hanging_Leg_Raise: {
    turkishName: 'Demirde Asılarak Bacak Kaldırma',
    muscleGroup: 'Karın',
  },
  Russian_Twist: {
    turkishName: 'Oturarak Yan Karın Gövde Döndürme',
    muscleGroup: 'Karın',
  },
  Cable_Crunch: {
    turkishName: 'Diz Üstü Kablo Karın Sıkıştırma',
    muscleGroup: 'Karın',
  },
  Barbell_Deadlift: {
    turkishName: 'Klasik Halter Yerden Kaldırış',
    muscleGroup: 'Tüm Vücut',
  },
  'One-Arm_Kettlebell_Swings': {
    turkishName: 'Kulplu Ağırlık ile Kalça Savurma',
    muscleGroup: 'Tüm Vücut',
  },
  Clean_and_Press: {
    turkishName: 'Halter Omuza Alış ve Baş Üstü İtiş',
    muscleGroup: 'Tüm Vücut',
  },
};

export const CURATED_EXERCISE_ORDER: readonly string[] = Object.keys(
  CURATED_EXERCISES_TR
);

const EQUIPMENT_LABELS_TR: Readonly<Record<string, string>> = {
  barbell: 'Halter',
  dumbbell: 'El Ağırlığı',
  cable: 'Kablo İstasyonu',
  machine: 'Spor Makinesi',
  'body only': 'Vücut Ağırlığı',
  kettlebells: 'Kulplu Ağırlık',
  'e-z curl bar': 'Eğri Demir',
  other: 'Yardımcı Ekipman',
  bands: 'Direnç Bandı',
  'exercise ball': 'Denge Topu',
  'medicine ball': 'Sağlık Topu',
  'foam roll': 'Silindir Köpük',
};

const MUSCLE_NAMES_TR: Readonly<Record<string, string>> = {
  chest: 'Göğüs Kasları',
  lats: 'Kanat Kasları',
  'middle back': 'Orta Sırt Kasları',
  'lower back': 'Alt Sırt ve Bel',
  traps: 'Üst Sırt Kasları',
  shoulders: 'Omuz Kasları',
  biceps: 'Ön Kol (Pazu)',
  triceps: 'Arka Kol Kasları',
  forearms: 'Ön Kol ve Bilek',
  quadriceps: 'Ön Bacak Kasları',
  hamstrings: 'Arka Bacak Kasları',
  glutes: 'Kalça Kasları',
  calves: 'Baldır Kasları',
  abdominals: 'Karın Kasları',
  abductors: 'Dış Bacak Kasları',
  adductors: 'İç Bacak Kasları',
  neck: 'Boyun Destek Kasları',
};

export function localizeEquipment(rawEquipment: string | null): string {
  if (!rawEquipment) {
    return 'Vücut Ağırlığı';
  }
  return EQUIPMENT_LABELS_TR[rawEquipment.toLowerCase()] ?? 'Spor Ekipmanı';
}

export function localizeMuscles(
  primary: string[],
  secondary: string[],
  fallbackGroup: MuscleGroup
): string[] {
  const result = new Set<string>();
  for (const item of [...primary, ...secondary.slice(0, 2)]) {
    const label = MUSCLE_NAMES_TR[item.toLowerCase()];
    if (label) {
      result.add(label);
    }
  }
  if (result.size === 0) {
    result.add(`${fallbackGroup} Kas Grubu`);
  }
  return Array.from(result);
}

export function localizeDifficultyAndPlan(
  rawLevel: string,
  muscleGroup: MuscleGroup
): { difficulty: DifficultyLevel; recommendedPlan: string } {
  const normalized = rawLevel.toLowerCase();
  if (normalized === 'expert') {
    return { difficulty: 'İleri', recommendedPlan: '4 Set × 6-8 Tekrar' };
  }
  if (normalized === 'intermediate') {
    return { difficulty: 'Orta', recommendedPlan: '4 Set × 10-12 Tekrar' };
  }
  if (muscleGroup === 'Karın') {
    return { difficulty: 'Başlangıç', recommendedPlan: '3 Set × 15-20 Tekrar' };
  }
  return { difficulty: 'Başlangıç', recommendedPlan: '3 Set × 12 Tekrar' };
}

export function buildTurkishStepsAndSummary(
  turkishTitle: string,
  muscleGroup: MuscleGroup,
  equipmentLabel: string,
  localizedMuscles: string[]
): { description: string; steps: string[] } {
  const muscleText = localizedMuscles.join(', ').toLowerCase();
  const description = `${turkishTitle}, ${muscleText} gruplarını hedefleyen temel bir ${muscleGroup.toLowerCase()} hareketidir. Yukarıdaki canlı animasyondaki başlangıç ve bitiş açılarını takip ederek hareketi savurmadan, tam kas kontrolüyle uygulayın.`;

  const steps: string[] = [
    `1. Hazırlık: ${equipmentLabel} kurulumunu tamamlayın, ayaklarınızı dengeli yerleştirip omurganızı doğal ve dik konuma alın.`,
    `2. Uygulanış: Animasyonun ikinci aşamasındaki tepe noktasına ulaşırken nefes verin ve ${muscleGroup.toLowerCase()} kaslarınızı 1 saniye boyunca güçlüce sıkıştırın.`,
    `3. Kontrol: Ağırlığı veya vücudunuzu yaklaşık 2 saniyede kontrollü biçimde başlangıç konumuna indirirken nefes alın ve eklemlerinizi kilitlemekten kaçının.`,
  ];

  return { description, steps };
}

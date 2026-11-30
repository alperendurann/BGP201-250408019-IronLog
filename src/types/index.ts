export type MuscleGroup =
  | 'Göğüs'
  | 'Sırt'
  | 'Bacak'
  | 'Omuz'
  | 'Kol'
  | 'Karın'
  | 'Tüm Vücut';

export interface Workout {
  id: string;
  title: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weightKg: number;
  durationMin: number;
  notes: string;
  date: string;
}

export interface WorkoutFormValues {
  title: string;
  muscleGroup: MuscleGroup;
  sets: string;
  reps: string;
  weightKg: string;
  durationMin: string;
  notes: string;
}

export interface WorkoutFormErrors {
  title?: string;
  sets?: string;
  reps?: string;
  weightKg?: string;
  durationMin?: string;
}

export interface AthleteProfile {
  athleteName: string;
  weeklyTargetWorkouts: number;
  favoriteMuscleGroup: MuscleGroup;
}

export interface WorkoutSummaryStats {
  totalWorkouts: number;
  totalSets: number;
  totalVolumeKg: number;
  totalDurationMin: number;
}

export interface WgerCategory {
  id: number;
  name: string;
}

export interface WgerMuscle {
  id: number;
  name: string;
  name_en: string;
}

export interface WgerEquipment {
  id: number;
  name: string;
}

export interface WgerTranslation {
  id: number;
  name: string;
  description: string;
  language: number;
}

export interface WgerExerciseItem {
  id: number;
  category: WgerCategory;
  muscles: WgerMuscle[];
  muscles_secondary: WgerMuscle[];
  equipment: WgerEquipment[];
  translations: WgerTranslation[];
}

export interface WgerExerciseResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: WgerExerciseItem[];
}

export interface ApiExercise {
  id: number;
  name: string;
  muscleGroup: MuscleGroup;
  categoryLabel: string;
  equipmentLabel: string;
  primaryMuscles: string[];
  description: string;
}

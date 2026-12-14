export type MuscleGroup =
  | 'Göğüs'
  | 'Sırt'
  | 'Bacak'
  | 'Omuz'
  | 'Kol'
  | 'Karın'
  | 'Tüm Vücut';

export type DifficultyLevel = 'Başlangıç' | 'Orta' | 'İleri';

export type MediaPickStatus = 'success' | 'cancelled' | 'denied' | 'error';

export interface MediaPickResult {
  status: MediaPickStatus;
  uri?: string;
  message?: string;
}

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthFormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export interface Workout {
  id: string;
  uid?: string;
  title: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weightKg: number;
  durationMin: number;
  notes: string;
  photoUri?: string;
  date: string;
}

export interface WorkoutFormValues {
  title: string;
  muscleGroup: MuscleGroup | null;
  sets: string;
  reps: string;
  weightKg: string;
  durationMin: string;
  notes: string;
  photoUri?: string;
}

export interface WorkoutFormErrors {
  title?: string;
  muscleGroup?: string;
  sets?: string;
  reps?: string;
  weightKg?: string;
  durationMin?: string;
}

export interface AthleteProfile {
  athleteName: string;
  bodyWeightKg: number;
  weeklyTargetWorkouts: number;
  favoriteMuscleGroup: MuscleGroup;
  avatarUri?: string;
}

export interface ProfileFormErrors {
  athleteName?: string;
  bodyWeightKg?: string;
  weeklyTargetWorkouts?: string;
}

export interface WorkoutSummaryStats {
  totalWorkouts: number;
  totalSets: number;
  totalVolumeKg: number;
  totalDurationMin: number;
  maxWeightKg: number;
}

export interface RemoteExerciseRaw {
  id: string;
  name: string;
  level: string;
  equipment: string | null;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions: string[];
  category: string;
  images: string[];
}

export interface ApiExercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipmentLabel: string;
  difficulty: DifficultyLevel;
  recommendedPlan: string;
  primaryMuscles: string[];
  description: string;
  steps: string[];
  frameUrls: readonly [string, string];
}

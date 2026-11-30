import React, { createContext, useMemo, useState } from 'react';
import type {
  AthleteProfile,
  MuscleGroup,
  Workout,
  WorkoutSummaryStats,
} from '../types';

export const MUSCLE_GROUPS: readonly MuscleGroup[] = [
  'Göğüs',
  'Sırt',
  'Bacak',
  'Omuz',
  'Kol',
  'Karın',
  'Tüm Vücut',
];

const INITIAL_WORKOUTS: Workout[] = [
  {
    id: 'w-1',
    title: 'Düz Sehpa Halter Göğüs Pres',
    muscleGroup: 'Göğüs',
    sets: 4,
    reps: 10,
    weightKg: 70,
    durationMin: 25,
    notes: 'Son sette kontrollü indiriş uygulandı, form çok temizdi.',
    date: '2026-11-28',
  },
  {
    id: 'w-2',
    title: 'Romen Halter Arka Bacak Kaldırış',
    muscleGroup: 'Bacak',
    sets: 4,
    reps: 8,
    weightKg: 95,
    durationMin: 30,
    notes: 'Arka bacak gerilimi korundu, bel düz tutuldu.',
    date: '2026-11-29',
  },
  {
    id: 'w-3',
    title: 'Geniş Tutuş Kanat Çekiş',
    muscleGroup: 'Sırt',
    sets: 3,
    reps: 12,
    weightKg: 55,
    durationMin: 20,
    notes: 'Omuzlar aşağıda sabitlendi, alt noktada tam sıkıştırma yapıldı.',
    date: '2026-11-30',
  },
];

const INITIAL_PROFILE: AthleteProfile = {
  athleteName: 'Alperen Duran',
  bodyWeightKg: 78,
  weeklyTargetWorkouts: 4,
  favoriteMuscleGroup: 'Göğüs',
};

export interface NewWorkoutInput {
  title: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weightKg: number;
  durationMin: number;
  notes: string;
}

export interface UpdateProfileInput {
  athleteName: string;
  bodyWeightKg: number;
  weeklyTargetWorkouts: number;
  favoriteMuscleGroup: MuscleGroup;
}

export interface WorkoutContextValue {
  workouts: Workout[];
  profile: AthleteProfile;
  stats: WorkoutSummaryStats;
  addWorkout: (input: NewWorkoutInput) => Workout;
  deleteWorkout: (workoutId: string) => void;
  updateProfile: (input: UpdateProfileInput) => void;
  getWorkoutById: (workoutId: string) => Workout | undefined;
}

export const WorkoutContext = createContext<WorkoutContextValue | undefined>(
  undefined
);

interface WorkoutProviderProps {
  children: React.ReactNode;
}

export function WorkoutProvider({
  children,
}: WorkoutProviderProps): React.JSX.Element {
  const [workouts, setWorkouts] = useState<Workout[]>(INITIAL_WORKOUTS);
  const [profile, setProfile] = useState<AthleteProfile>(INITIAL_PROFILE);

  const addWorkout = (input: NewWorkoutInput): Workout => {
    const todayIso = new Date().toISOString().split('T')[0] ?? '2026-11-30';
    const createdWorkout: Workout = {
      id: `w-${Date.now()}`,
      title: input.title.trim(),
      muscleGroup: input.muscleGroup,
      sets: input.sets,
      reps: input.reps,
      weightKg: input.weightKg,
      durationMin: input.durationMin,
      notes: input.notes.trim(),
      date: todayIso,
    };

    setWorkouts((prevWorkouts) => [createdWorkout, ...prevWorkouts]);
    return createdWorkout;
  };

  const deleteWorkout = (workoutId: string): void => {
    setWorkouts((prevWorkouts) =>
      prevWorkouts.filter((item) => item.id !== workoutId)
    );
  };

  const updateProfile = (input: UpdateProfileInput): void => {
    setProfile({
      athleteName: input.athleteName.trim(),
      bodyWeightKg: input.bodyWeightKg,
      weeklyTargetWorkouts: input.weeklyTargetWorkouts,
      favoriteMuscleGroup: input.favoriteMuscleGroup,
    });
  };

  const getWorkoutById = (workoutId: string): Workout | undefined => {
    return workouts.find((item) => item.id === workoutId);
  };

  const stats = useMemo<WorkoutSummaryStats>(() => {
    return workouts.reduce<WorkoutSummaryStats>(
      (acc, item) => ({
        totalWorkouts: acc.totalWorkouts + 1,
        totalSets: acc.totalSets + item.sets,
        totalVolumeKg: acc.totalVolumeKg + item.sets * item.reps * item.weightKg,
        totalDurationMin: acc.totalDurationMin + item.durationMin,
        maxWeightKg: Math.max(acc.maxWeightKg, item.weightKg),
      }),
      {
        totalWorkouts: 0,
        totalSets: 0,
        totalVolumeKg: 0,
        totalDurationMin: 0,
        maxWeightKg: 0,
      }
    );
  }, [workouts]);

  const contextValue: WorkoutContextValue = {
    workouts,
    profile,
    stats,
    addWorkout,
    deleteWorkout,
    updateProfile,
    getWorkoutById,
  };

  return (
    <WorkoutContext.Provider value={contextValue}>
      {children}
    </WorkoutContext.Provider>
  );
}

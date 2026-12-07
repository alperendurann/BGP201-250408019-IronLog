import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import {
  addWorkoutService,
  deleteWorkoutService,
  fetchUserWorkoutsService,
  updateWorkoutService,
  type WorkoutWritePayload,
} from '../services/workoutService';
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

const DEFAULT_PROFILE: AthleteProfile = {
  athleteName: 'Alperen Duran',
  bodyWeightKg: 78,
  weeklyTargetWorkouts: 4,
  favoriteMuscleGroup: 'Göğüs',
};

export interface UpdateProfileInput {
  athleteName: string;
  bodyWeightKg: number;
  weeklyTargetWorkouts: number;
  favoriteMuscleGroup: MuscleGroup;
}

export interface WorkoutContextValue {
  workouts: Workout[];
  isWorkoutsLoading: boolean;
  profile: AthleteProfile;
  stats: WorkoutSummaryStats;
  refreshWorkouts: () => Promise<void>;
  addWorkout: (input: WorkoutWritePayload) => Promise<Workout>;
  updateWorkout: (workoutId: string, input: WorkoutWritePayload) => Promise<void>;
  deleteWorkout: (workoutId: string) => Promise<void>;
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
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isWorkoutsLoading, setIsWorkoutsLoading] = useState<boolean>(false);
  const [profile, setProfile] = useState<AthleteProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    if (user?.displayName) {
      setProfile((prev) => ({ ...prev, athleteName: user.displayName }));
    }
  }, [user?.displayName]);

  const refreshWorkouts = useCallback(async (): Promise<void> => {
    if (!user) {
      setWorkouts([]);
      return;
    }
    setIsWorkoutsLoading(true);
    try {
      const items = await fetchUserWorkoutsService(user.uid);
      setWorkouts(items);
    } finally {
      setIsWorkoutsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void refreshWorkouts();
  }, [refreshWorkouts]);

  const addWorkout = async (input: WorkoutWritePayload): Promise<Workout> => {
    const uid = user?.uid ?? 'guest';
    const created = await addWorkoutService(uid, input);
    setWorkouts((prev) => [created, ...prev]);
    return created;
  };

  const updateWorkout = async (
    workoutId: string,
    input: WorkoutWritePayload
  ): Promise<void> => {
    const uid = user?.uid ?? 'guest';
    await updateWorkoutService(uid, workoutId, input);
    setWorkouts((prev) =>
      prev.map((item) =>
        item.id === workoutId
          ? {
              ...item,
              title: input.title.trim(),
              muscleGroup: input.muscleGroup,
              sets: input.sets,
              reps: input.reps,
              weightKg: input.weightKg,
              durationMin: input.durationMin,
              notes: input.notes.trim(),
            }
          : item
      )
    );
  };

  const deleteWorkout = async (workoutId: string): Promise<void> => {
    const uid = user?.uid ?? 'guest';
    await deleteWorkoutService(uid, workoutId);
    setWorkouts((prev) => prev.filter((item) => item.id !== workoutId));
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
    isWorkoutsLoading,
    profile,
    stats,
    refreshWorkouts,
    addWorkout,
    updateWorkout,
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

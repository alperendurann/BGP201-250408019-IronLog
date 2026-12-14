import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import {
  buildDefaultProfile,
  fetchUserProfileService,
  saveUserProfileService,
} from '../services/profileService';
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

export interface UpdateProfileInput {
  athleteName: string;
  bodyWeightKg: number;
  weeklyTargetWorkouts: number;
  favoriteMuscleGroup: MuscleGroup;
}

export interface WorkoutContextValue {
  workouts: Workout[];
  isWorkoutsLoading: boolean;
  workoutsError: string | null;
  profile: AthleteProfile;
  stats: WorkoutSummaryStats;
  refreshWorkouts: () => Promise<void>;
  addWorkout: (input: WorkoutWritePayload) => Promise<Workout>;
  updateWorkout: (workoutId: string, input: WorkoutWritePayload) => Promise<void>;
  deleteWorkout: (workoutId: string) => Promise<void>;
  updateProfile: (input: UpdateProfileInput) => Promise<void>;
  updateAvatarUri: (avatarUri: string | undefined) => Promise<void>;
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
  const [workoutsError, setWorkoutsError] = useState<string | null>(null);
  const [profile, setProfile] = useState<AthleteProfile>(() =>
    buildDefaultProfile('Sporcu')
  );

  const refreshWorkouts = useCallback(async (): Promise<void> => {
    if (!user) {
      setWorkouts([]);
      setWorkoutsError(null);
      setProfile(buildDefaultProfile('Sporcu'));
      return;
    }

    setIsWorkoutsLoading(true);
    setWorkoutsError(null);
    try {
      const [items, loadedProfile] = await Promise.all([
        fetchUserWorkoutsService(user.uid),
        fetchUserProfileService(user.uid, user.displayName),
      ]);
      setWorkouts(items);
      setProfile(loadedProfile);
    } catch (err: unknown) {
      setWorkoutsError(
        err instanceof Error
          ? err.message
          : 'Antrenman kayıtları yüklenirken bir hata oluştu.'
      );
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
              photoUri: input.photoUri ?? undefined,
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

  const updateProfile = async (input: UpdateProfileInput): Promise<void> => {
    const uid = user?.uid ?? 'guest';
    const nextProfile: AthleteProfile = {
      athleteName: input.athleteName.trim(),
      bodyWeightKg: input.bodyWeightKg,
      weeklyTargetWorkouts: input.weeklyTargetWorkouts,
      favoriteMuscleGroup: input.favoriteMuscleGroup,
      avatarUri: profile.avatarUri,
    };
    const saved = await saveUserProfileService(uid, nextProfile);
    setProfile(saved);
  };

  const updateAvatarUri = async (
    avatarUri: string | undefined
  ): Promise<void> => {
    const uid = user?.uid ?? 'guest';
    const nextProfile: AthleteProfile = {
      ...profile,
      avatarUri,
    };
    const saved = await saveUserProfileService(uid, nextProfile);
    setProfile(saved);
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
    workoutsError,
    profile,
    stats,
    refreshWorkouts,
    addWorkout,
    updateWorkout,
    deleteWorkout,
    updateProfile,
    updateAvatarUri,
    getWorkoutById,
  };

  return (
    <WorkoutContext.Provider value={contextValue}>
      {children}
    </WorkoutContext.Provider>
  );
}

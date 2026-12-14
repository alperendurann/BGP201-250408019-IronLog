import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import type { MuscleGroup, Workout } from '../types';
import { db, IS_FIREBASE_CONFIGURED } from './firebase';

export const WORKOUTS_COLLECTION = 'workouts';
const LOCAL_WORKOUTS_PREFIX = 'IRONLOG_WORKOUTS_';

export interface WorkoutWritePayload {
  title: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weightKg: number;
  durationMin: number;
  notes: string;
  photoUri?: string;
}

interface FirestoreWorkoutData {
  uid: string;
  title: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: number;
  weightKg: number;
  durationMin: number;
  notes: string;
  photoUri?: string | null;
  date: string;
}

export const INITIAL_SEED_WORKOUTS: Workout[] = [
  {
    id: 'w-1',
    title: 'Düz Sehpa Halter Göğüs İtiş',
    muscleGroup: 'Göğüs',
    sets: 4,
    reps: 10,
    weightKg: 70,
    durationMin: 25,
    notes: 'Son sette kontrollü indiriş uygulandı, form çok temizdi.',
    date: '2026-12-05',
  },
  {
    id: 'w-2',
    title: 'Halter ile Arka Bacak Kaldırış',
    muscleGroup: 'Bacak',
    sets: 4,
    reps: 8,
    weightKg: 95,
    durationMin: 30,
    notes: 'Arka bacak gerilimi korundu, bel düz tutuldu.',
    date: '2026-12-06',
  },
  {
    id: 'w-3',
    title: 'Geniş Tutuş Göğse Kanat Çekiş',
    muscleGroup: 'Sırt',
    sets: 3,
    reps: 12,
    weightKg: 55,
    durationMin: 20,
    notes: 'Omuzlar aşağıda sabitlendi, alt noktada tam sıkıştırma yapıldı.',
    date: '2026-12-07',
  },
];

const LEGACY_TITLE_UPGRADES: Readonly<Record<string, string>> = {
  'Düz Sehpa Halter Göğüs Pres': 'Düz Sehpa Halter Göğüs İtiş',
  'Romen Halter Arka Bacak Kaldırış': 'Halter ile Arka Bacak Kaldırış',
};

function normalizeCachedWorkouts(items: Workout[]): Workout[] {
  return items.map((item) => {
    const upgradedTitle = LEGACY_TITLE_UPGRADES[item.title];
    return upgradedTitle ? { ...item, title: upgradedTitle } : item;
  });
}

function getLocalStorageKey(uid: string): string {
  return `${LOCAL_WORKOUTS_PREFIX}${uid}`;
}

export async function fetchUserWorkoutsService(uid: string): Promise<Workout[]> {
  if (IS_FIREBASE_CONFIGURED && db) {
    const workoutsQuery = query(
      collection(db, WORKOUTS_COLLECTION),
      where('uid', '==', uid)
    );
    const snapshot = await getDocs(workoutsQuery);
    const items: Workout[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data() as FirestoreWorkoutData;
      return {
        id: docSnap.id,
        uid: data.uid,
        title: data.title,
        muscleGroup: data.muscleGroup,
        sets: data.sets,
        reps: data.reps,
        weightKg: data.weightKg,
        durationMin: data.durationMin,
        notes: data.notes,
        photoUri: data.photoUri ?? undefined,
        date: data.date,
      };
    });
    return items.sort((a, b) => b.date.localeCompare(a.date));
  }

  const raw = await AsyncStorage.getItem(getLocalStorageKey(uid));
  if (!raw) {
    await AsyncStorage.setItem(
      getLocalStorageKey(uid),
      JSON.stringify(INITIAL_SEED_WORKOUTS)
    );
    return INITIAL_SEED_WORKOUTS;
  }

  try {
    const parsed = JSON.parse(raw) as Workout[];
    return normalizeCachedWorkouts(parsed);
  } catch {
    return INITIAL_SEED_WORKOUTS;
  }
}

export async function addWorkoutService(
  uid: string,
  payload: WorkoutWritePayload
): Promise<Workout> {
  const todayIso = new Date().toISOString().split('T')[0] ?? '2026-12-14';
  const normalizedPhotoUri = payload.photoUri ?? undefined;

  if (IS_FIREBASE_CONFIGURED && db) {
    const docRef = await addDoc(collection(db, WORKOUTS_COLLECTION), {
      uid,
      title: payload.title.trim(),
      muscleGroup: payload.muscleGroup,
      sets: payload.sets,
      reps: payload.reps,
      weightKg: payload.weightKg,
      durationMin: payload.durationMin,
      notes: payload.notes.trim(),
      photoUri: normalizedPhotoUri ?? null,
      date: todayIso,
      createdAt: serverTimestamp(),
    });

    return {
      id: docRef.id,
      uid,
      title: payload.title.trim(),
      muscleGroup: payload.muscleGroup,
      sets: payload.sets,
      reps: payload.reps,
      weightKg: payload.weightKg,
      durationMin: payload.durationMin,
      notes: payload.notes.trim(),
      photoUri: normalizedPhotoUri,
      date: todayIso,
    };
  }

  const current = await fetchUserWorkoutsService(uid);
  const created: Workout = {
    id: `w-${Date.now()}`,
    uid,
    title: payload.title.trim(),
    muscleGroup: payload.muscleGroup,
    sets: payload.sets,
    reps: payload.reps,
    weightKg: payload.weightKg,
    durationMin: payload.durationMin,
    notes: payload.notes.trim(),
    photoUri: normalizedPhotoUri,
    date: todayIso,
  };
  await AsyncStorage.setItem(
    getLocalStorageKey(uid),
    JSON.stringify([created, ...current])
  );
  return created;
}

export async function updateWorkoutService(
  uid: string,
  workoutId: string,
  payload: WorkoutWritePayload
): Promise<void> {
  const normalizedPhotoUri = payload.photoUri ?? undefined;

  if (IS_FIREBASE_CONFIGURED && db) {
    const workoutRef = doc(db, WORKOUTS_COLLECTION, workoutId);
    await updateDoc(workoutRef, {
      title: payload.title.trim(),
      muscleGroup: payload.muscleGroup,
      sets: payload.sets,
      reps: payload.reps,
      weightKg: payload.weightKg,
      durationMin: payload.durationMin,
      notes: payload.notes.trim(),
      photoUri: normalizedPhotoUri ?? null,
    });
    return;
  }

  const current = await fetchUserWorkoutsService(uid);
  const updated = current.map((item) =>
    item.id === workoutId
      ? {
          ...item,
          title: payload.title.trim(),
          muscleGroup: payload.muscleGroup,
          sets: payload.sets,
          reps: payload.reps,
          weightKg: payload.weightKg,
          durationMin: payload.durationMin,
          notes: payload.notes.trim(),
          photoUri: normalizedPhotoUri,
        }
      : item
  );
  await AsyncStorage.setItem(getLocalStorageKey(uid), JSON.stringify(updated));
}

export async function deleteWorkoutService(
  uid: string,
  workoutId: string
): Promise<void> {
  if (IS_FIREBASE_CONFIGURED && db) {
    await deleteDoc(doc(db, WORKOUTS_COLLECTION, workoutId));
    return;
  }

  const current = await fetchUserWorkoutsService(uid);
  const remaining = current.filter((item) => item.id !== workoutId);
  await AsyncStorage.setItem(getLocalStorageKey(uid), JSON.stringify(remaining));
}

import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import type { AthleteProfile, MuscleGroup } from '../types';
import { db, IS_FIREBASE_CONFIGURED } from './firebase';

export const USERS_COLLECTION = 'users';
const LOCAL_PROFILE_PREFIX = 'IRONLOG_PROFILE_';

interface FirestoreProfileData {
  athleteName?: string;
  bodyWeightKg?: number;
  weeklyTargetWorkouts?: number;
  favoriteMuscleGroup?: MuscleGroup;
  avatarUri?: string | null;
}

export function buildDefaultProfile(athleteName: string): AthleteProfile {
  return {
    athleteName: athleteName.trim() || 'Sporcu',
    bodyWeightKg: 78,
    weeklyTargetWorkouts: 4,
    favoriteMuscleGroup: 'Göğüs',
    avatarUri: undefined,
  };
}

function getLocalProfileKey(uid: string): string {
  return `${LOCAL_PROFILE_PREFIX}${uid}`;
}

function normalizeProfile(
  raw: FirestoreProfileData,
  fallbackName: string
): AthleteProfile {
  const defaults = buildDefaultProfile(fallbackName);
  return {
    athleteName: raw.athleteName?.trim() || defaults.athleteName,
    bodyWeightKg:
      typeof raw.bodyWeightKg === 'number' && raw.bodyWeightKg > 0
        ? raw.bodyWeightKg
        : defaults.bodyWeightKg,
    weeklyTargetWorkouts:
      typeof raw.weeklyTargetWorkouts === 'number' && raw.weeklyTargetWorkouts > 0
        ? raw.weeklyTargetWorkouts
        : defaults.weeklyTargetWorkouts,
    favoriteMuscleGroup: raw.favoriteMuscleGroup ?? defaults.favoriteMuscleGroup,
    avatarUri: raw.avatarUri ?? undefined,
  };
}

export async function fetchUserProfileService(
  uid: string,
  fallbackName: string
): Promise<AthleteProfile> {
  if (IS_FIREBASE_CONFIGURED && db) {
    const profileRef = doc(db, USERS_COLLECTION, uid);
    const snapshot = await getDoc(profileRef);
    if (snapshot.exists()) {
      return normalizeProfile(
        snapshot.data() as FirestoreProfileData,
        fallbackName
      );
    }
    const defaults = buildDefaultProfile(fallbackName);
    await setDoc(profileRef, {
      ...defaults,
      avatarUri: null,
    });
    return defaults;
  }

  const raw = await AsyncStorage.getItem(getLocalProfileKey(uid));
  if (!raw) {
    const defaults = buildDefaultProfile(fallbackName);
    await AsyncStorage.setItem(
      getLocalProfileKey(uid),
      JSON.stringify(defaults)
    );
    return defaults;
  }

  try {
    return normalizeProfile(
      JSON.parse(raw) as FirestoreProfileData,
      fallbackName
    );
  } catch {
    return buildDefaultProfile(fallbackName);
  }
}

export async function saveUserProfileService(
  uid: string,
  profile: AthleteProfile
): Promise<AthleteProfile> {
  const normalized: AthleteProfile = {
    athleteName: profile.athleteName.trim() || 'Sporcu',
    bodyWeightKg: profile.bodyWeightKg,
    weeklyTargetWorkouts: profile.weeklyTargetWorkouts,
    favoriteMuscleGroup: profile.favoriteMuscleGroup,
    avatarUri: profile.avatarUri ?? undefined,
  };

  if (IS_FIREBASE_CONFIGURED && db) {
    const profileRef = doc(db, USERS_COLLECTION, uid);
    await setDoc(
      profileRef,
      {
        athleteName: normalized.athleteName,
        bodyWeightKg: normalized.bodyWeightKg,
        weeklyTargetWorkouts: normalized.weeklyTargetWorkouts,
        favoriteMuscleGroup: normalized.favoriteMuscleGroup,
        avatarUri: normalized.avatarUri ?? null,
      },
      { merge: true }
    );
    return normalized;
  }

  await AsyncStorage.setItem(
    getLocalProfileKey(uid),
    JSON.stringify(normalized)
  );
  return normalized;
}

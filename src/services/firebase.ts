import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
  type Auth,
} from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const FIREBASE_API_KEY = process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '';
const FIREBASE_PROJECT_ID = process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '';

export const FIREBASE_CONFIG: FirebaseOptions = {
  apiKey: FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
};

export const IS_FIREBASE_CONFIGURED: boolean =
  FIREBASE_API_KEY.trim().length > 0 && FIREBASE_PROJECT_ID.trim().length > 0;

let firebaseApp: FirebaseApp | null = null;
let firebaseAuth: Auth | null = null;
let firestoreDb: Firestore | null = null;

if (IS_FIREBASE_CONFIGURED) {
  const isAlreadyInitialized = getApps().length > 0;
  firebaseApp = isAlreadyInitialized ? getApp() : initializeApp(FIREBASE_CONFIG);
  try {
    firebaseAuth = isAlreadyInitialized
      ? getAuth(firebaseApp)
      : initializeAuth(firebaseApp, {
          persistence: getReactNativePersistence(AsyncStorage),
        });
  } catch {
    firebaseAuth = getAuth(firebaseApp);
  }
  firestoreDb = getFirestore(firebaseApp);
}

export const app: FirebaseApp | null = firebaseApp;
export const auth: Auth | null = firebaseAuth;
export const db: Firestore | null = firestoreDb;

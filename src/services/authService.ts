import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import type { AuthUser } from '../types';
import { auth, IS_FIREBASE_CONFIGURED } from './firebase';
import { buildDefaultProfile, saveUserProfileService } from './profileService';

const LOCAL_SESSION_KEY = 'IRONLOG_ACTIVE_SESSION_V2';
const LOCAL_USERS_KEY = 'IRONLOG_REGISTERED_USERS_V2';

interface StoredLocalAccount {
  uid: string;
  email: string;
  displayName: string;
  password: string;
}

function mapFirebaseUser(user: User): AuthUser {
  return {
    uid: user.uid,
    email: user.email ?? '',
    displayName: user.displayName ?? user.email?.split('@')[0] ?? 'Sporcu',
  };
}

function translateFirebaseAuthError(error: unknown): string {
  if (error instanceof Error) {
    const msg = error.message;
    if (msg.includes('auth/email-already-in-use')) {
      return 'Bu e-posta adresi ile zaten kayıtlı bir kullanıcı bulunuyor.';
    }
    if (
      msg.includes('auth/invalid-credential') ||
      msg.includes('auth/wrong-password') ||
      msg.includes('auth/user-not-found')
    ) {
      return 'E-posta adresi veya şifre hatalı.';
    }
    if (msg.includes('auth/invalid-email')) {
      return 'Geçerli bir e-posta adresi girin.';
    }
    if (msg.includes('auth/operation-not-allowed')) {
      return 'E-posta/Şifre ile giriş Firebase panelinde henüz etkinleştirilmemiş.';
    }
    if (msg.includes('auth/weak-password')) {
      return 'Şifre çok kısa. En az 6 karakterli bir şifre belirleyin.';
    }
    if (msg.includes('auth/too-many-requests')) {
      return 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.';
    }
    if (msg.includes('auth/network-request-failed')) {
      return 'Ağ bağlantısı kurulamadı. İnternet bağlantınızı kontrol edin.';
    }
    return error.message;
  }
  return 'Kimlik doğrulama sırasında beklenmeyen bir hata oluştu.';
}

async function readLocalAccounts(): Promise<StoredLocalAccount[]> {
  const raw = await AsyncStorage.getItem(LOCAL_USERS_KEY);
  if (!raw) {
    return [];
  }
  try {
    return JSON.parse(raw) as StoredLocalAccount[];
  } catch {
    return [];
  }
}

export function subscribeToAuthChanges(
  onUserChanged: (user: AuthUser | null) => void
): () => void {
  if (IS_FIREBASE_CONFIGURED && auth) {
    return onAuthStateChanged(auth, (firebaseUser) => {
      onUserChanged(firebaseUser ? mapFirebaseUser(firebaseUser) : null);
    });
  }

  void (async () => {
    const savedRaw = await AsyncStorage.getItem(LOCAL_SESSION_KEY);
    if (savedRaw) {
      try {
        onUserChanged(JSON.parse(savedRaw) as AuthUser);
        return;
      } catch {
        // Bozuk oturum kaydı varsa giriş ekranına yönlendir
      }
    }
    onUserChanged(null);
  })();

  return () => {};
}

export async function registerUserService(
  fullName: string,
  email: string,
  password: string
): Promise<AuthUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedName = fullName.trim();

  if (IS_FIREBASE_CONFIGURED && auth) {
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        normalizedEmail,
        password
      );
      await updateProfile(credential.user, { displayName: normalizedName });
      await saveUserProfileService(
        credential.user.uid,
        buildDefaultProfile(normalizedName)
      );
      return {
        uid: credential.user.uid,
        email: normalizedEmail,
        displayName: normalizedName,
      };
    } catch (err: unknown) {
      throw new Error(translateFirebaseAuthError(err));
    }
  }

  const accounts = await readLocalAccounts();
  if (accounts.some((acc) => acc.email === normalizedEmail)) {
    throw new Error('Bu e-posta adresi ile zaten kayıtlı bir kullanıcı bulunuyor.');
  }

  const createdAccount: StoredLocalAccount = {
    uid: `user-${Date.now()}`,
    email: normalizedEmail,
    displayName: normalizedName,
    password,
  };
  await AsyncStorage.setItem(
    LOCAL_USERS_KEY,
    JSON.stringify([...accounts, createdAccount])
  );

  const authUser: AuthUser = {
    uid: createdAccount.uid,
    email: createdAccount.email,
    displayName: createdAccount.displayName,
  };
  await AsyncStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(authUser));
  return authUser;
}

export async function loginUserService(
  email: string,
  password: string
): Promise<AuthUser> {
  const normalizedEmail = email.trim().toLowerCase();

  if (IS_FIREBASE_CONFIGURED && auth) {
    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        normalizedEmail,
        password
      );
      return mapFirebaseUser(credential.user);
    } catch (err: unknown) {
      throw new Error(translateFirebaseAuthError(err));
    }
  }

  const accounts = await readLocalAccounts();
  const matched = accounts.find(
    (acc) => acc.email === normalizedEmail && acc.password === password
  );
  if (!matched) {
    throw new Error(
      'E-posta adresi veya şifre hatalı. Bilgilerinizi kontrol edin veya yeni hesap oluşturun.'
    );
  }

  const authUser: AuthUser = {
    uid: matched.uid,
    email: matched.email,
    displayName: matched.displayName,
  };
  await AsyncStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(authUser));
  return authUser;
}

export async function logoutUserService(): Promise<void> {
  if (IS_FIREBASE_CONFIGURED && auth) {
    await signOut(auth);
  }
  await AsyncStorage.removeItem(LOCAL_SESSION_KEY);
}

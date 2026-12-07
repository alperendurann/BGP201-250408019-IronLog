import React, { createContext, useEffect, useState } from 'react';
import {
  loginUserService,
  logoutUserService,
  registerUserService,
  subscribeToAuthChanges,
} from '../services/authService';
import { IS_FIREBASE_CONFIGURED } from '../services/firebase';
import type { AuthUser } from '../types';

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthLoading: boolean;
  isCloudMode: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps): React.JSX.Element {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((resolvedUser) => {
      setUser(resolvedUser);
      setIsAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    const loggedInUser = await loginUserService(email, password);
    setUser(loggedInUser);
  };

  const register = async (
    fullName: string,
    email: string,
    password: string
  ): Promise<void> => {
    const createdUser = await registerUserService(fullName, email, password);
    setUser(createdUser);
  };

  const logout = async (): Promise<void> => {
    await logoutUserService();
    setUser(null);
  };

  const value: AuthContextValue = {
    user,
    isAuthLoading,
    isCloudMode: IS_FIREBASE_CONFIGURED,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

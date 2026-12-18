/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { LoginCredentials, User } from './auth.types';
import {
  clearStoredSession,
  getStoredSession,
  loginWithDemo,
  saveSession,
} from './auth.service';

export interface AuthContextValue {
  user: User | null;
  login: (credentials: LoginCredentials) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(() => getStoredSession()?.user ?? null);

  async function login(credentials: LoginCredentials): Promise<User> {
    const session = loginWithDemo(credentials);
    saveSession(session);
    setUser(session.user);
    return session.user;
  }

  function logout(): void {
    clearStoredSession();
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider.');
  }
  return context;
}

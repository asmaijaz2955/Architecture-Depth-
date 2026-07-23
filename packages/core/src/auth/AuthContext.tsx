import React, { createContext, useContext, useMemo, useState } from 'react';
import type { Role, User } from './types';

/**
 * There's no real backend behind this demo, so "signing in" just means
 * picking one of three fixed demo users. See RoleSwitcherScreen for the
 * picker UI this powers.
 */
export const DEMO_USERS: Record<Role, User> = {
  student: { id: 'user-student-1', name: 'Amara Student', role: 'student' },
  instructor: { id: 'user-instructor-1', name: 'Leo Instructor', role: 'instructor' },
  counselor: { id: 'user-counselor-1', name: 'Priya Counselor', role: 'counselor' },
};

type AuthContextValue = {
  user: User | null;
  signIn: (role: Role) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      signIn: role => setUser(DEMO_USERS[role]),
      signOut: () => setUser(null),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

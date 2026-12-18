import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  getDemoProfile,
  getDemoSessionActive,
  getDemoUser,
  isDemoAccountUser,
  isDemoIdentifier,
  setDemoSessionActive,
  validateDemoCredentials,
} from '../lib/demoAuth';
import {
  auth,
  browserLocalPersistence,
  browserSessionPersistence,
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  ensureUserProfile,
  googleProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  UserProfileRecord,
} from '../lib/firebase';

export interface AuthErrorDetails {
  message: string;
  needsConsoleSetup?: boolean;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfileRecord | null;
  authReady: boolean;
  isDemoUser: boolean;
  signInWithGoogle: (rememberMe?: boolean) => Promise<void>;
  signInWithEmail: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string) => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  completePasswordReset: (oobCode: string, newPassword: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshUserSession: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function formatFirebaseAuthError(error: unknown): AuthErrorDetails {
  const errObj = error as { code?: string; message?: string };
  const code = errObj?.code || '';
  switch (code) {
    case 'auth/operation-not-allowed':
      return {
        message:
          'Email/Password sign-in is not yet enabled on this Firebase project. Enable Email/Password in Firebase Console (Authentication -> Sign-in method), use Google Sign-In, or use the Demo Analyst account (ivan@autostart).',
        needsConsoleSetup: true,
      };
    case 'auth/unauthorized-domain':
      return {
        message:
          'This domain is not authorized in Firebase Authentication. Add this origin under Authentication -> Settings -> Authorized domains in Firebase Console.',
        needsConsoleSetup: true,
      };
    case 'auth/popup-closed-by-user':
      return { message: 'Sign-in window was closed before completing authentication.' };
    case 'auth/popup-blocked':
      return { message: 'Browser blocked the authentication popup. Please allow popups for this site and retry.' };
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return { message: 'Invalid email address or password. Please verify your credentials.' };
    case 'auth/email-already-in-use':
      return { message: 'An account with this email already exists. Please sign in instead.' };
    case 'auth/weak-password':
      return { message: 'Password must be at least 8 characters long with letters and numbers.' };
    case 'auth/too-many-requests':
      return { message: 'Too many authentication attempts. Please wait a moment and try again.' };
    case 'auth/expired-action-code':
    case 'auth/invalid-action-code':
      return { message: 'This password reset link is invalid or has expired. Request a new reset link.' };
    default:
      return { message: errObj?.message || 'Authentication failed. Please try again.' };
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const hydrateProfile = useCallback(async (u: User | null) => {
    if (!u) {
      setProfile(null);
      return;
    }
    try {
      const p = await ensureUserProfile(u);
      setProfile(p);
    } catch {
      // Permission errors on unverified accounts are handled gracefully in UI
      setProfile(null);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      if (nextUser) {
        setDemoSessionActive(false, true);
        setUser(nextUser);
        await hydrateProfile(nextUser);
        setAuthReady(true);
        return;
      }
      if (getDemoSessionActive()) {
        const demoProfile = getDemoProfile();
        const demoUser = getDemoUser(demoProfile.displayName);
        setUser(demoUser);
        setProfile(demoProfile);
        setAuthReady(true);
        return;
      }
      setUser(null);
      setProfile(null);
      setAuthReady(true);
    });
    return unsub;
  }, [hydrateProfile]);

  const signInWithGoogle = async (rememberMe = true) => {
    setDemoSessionActive(false, true);
    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    const cred = await signInWithPopup(auth, googleProvider);
    await hydrateProfile(cred.user);
  };

  const signInWithEmail = async (email: string, password: string, rememberMe = true) => {
    if (isDemoIdentifier(email)) {
      if (!validateDemoCredentials(email, password)) {
        const err = new Error('Invalid credentials for demo account ivan@autostart.') as Error & { code: string };
        err.code = 'auth/invalid-credential';
        throw err;
      }
      if (auth.currentUser) {
        await signOut(auth);
      }
      setDemoSessionActive(true, rememberMe);
      const demoProfile = getDemoProfile();
      const demoUser = getDemoUser(demoProfile.displayName);
      setUser(demoUser);
      setProfile(demoProfile);
      return;
    }

    setDemoSessionActive(false, true);
    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await hydrateProfile(cred.user);
  };

  const signUpWithEmail = async (name: string, email: string, password: string) => {
    if (isDemoIdentifier(email)) {
      const err = new Error('ivan@autostart is already provisioned as a Demo Analyst account.') as Error & {
        code: string;
      };
      err.code = 'auth/email-already-in-use';
      throw err;
    }
    setDemoSessionActive(false, true);
    await setPersistence(auth, browserLocalPersistence);
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    if (name.trim()) {
      await updateProfile(cred.user, { displayName: name.trim() });
    }
    try {
      await sendEmailVerification(cred.user);
    } catch {
      // Verification email dispatch best effort
    }
    await hydrateProfile(cred.user);
  };

  const requestPasswordReset = async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const completePasswordReset = async (oobCode: string, newPassword: string) => {
    await confirmPasswordReset(auth, oobCode, newPassword);
  };

  const resendVerificationEmail = async () => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      await sendEmailVerification(auth.currentUser);
    }
  };

  const refreshUserSession = async () => {
    if (isDemoAccountUser(user)) {
      const demoProfile = getDemoProfile();
      setUser(getDemoUser(demoProfile.displayName));
      setProfile(demoProfile);
      return;
    }
    if (auth.currentUser) {
      await auth.currentUser.reload();
      setUser({ ...auth.currentUser } as User);
      await hydrateProfile(auth.currentUser);
    }
  };

  const logout = async () => {
    setDemoSessionActive(false, true);
    if (auth.currentUser) {
      await signOut(auth);
    }
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isDemoUser: isDemoAccountUser(user),
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        requestPasswordReset,
        completePasswordReset,
        resendVerificationEmail,
        refreshUserSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

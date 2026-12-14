import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  auth,
  ensureStudentProfile,
  fetchQuizHistoryFromCloud,
  markTopicCompletedInCloud,
  saveQuizAttemptToCloud,
  signInWithGoogle,
  signOutStudent,
  updateStudentLanguage,
} from '../lib/firebase';
import type { Language, QuizAttempt, StudentProfile, SubjectId } from '../types/talga';

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: StudentProfile | null;
  quizHistory: QuizAttempt[];
  completedTopicIds: string[];
  language: Language;
  authLoading: boolean;
  syncError: string | null;
  setLanguage: (lang: Language) => void;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  markTopicCompleted: (topicId: string) => Promise<void>;
  recordQuizAttempt: (input: {
    subjectId: SubjectId;
    topicId: string;
    score: number;
    totalQuestions: number;
    accuracyPct: number;
  }) => Promise<void>;
  clearSyncError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const LOCAL_LANG_KEY = 'talga_language';
const LOCAL_TOPICS_KEY = 'talga_local_topics';
const LOCAL_QUIZZES_KEY = 'talga_local_quizzes';

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LOCAL_LANG_KEY);
    return saved === 'ka' ? 'ka' : 'en';
  } catch {
    return 'en';
  }
}

function readLocalTopics(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_TOPICS_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function readLocalQuizzes(): QuizAttempt[] {
  try {
    const raw = localStorage.getItem(LOCAL_QUIZZES_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as QuizAttempt[]) : [];
  } catch {
    return [];
  }
}

function formatFriendlyError(err: unknown, fallback: string, lang: Language): string {
  const raw = err instanceof Error ? err.message : typeof err === 'string' ? err : fallback;
  if (raw.includes('auth/popup-closed-by-user')) {
    return '';
  }
  if (raw.includes('auth/popup-blocked')) {
    return lang === 'ka'
      ? 'ბრაუზერმა შესვლის ფანჯარა დაბლოკა. გთხოვ დაუშვა popup ფანჯრები.'
      : 'Your browser blocked the sign-in popup. Please allow popups for this site and try again.';
  }
  if (raw.includes('auth/unauthorized-domain')) {
    return lang === 'ka'
      ? 'ეს დომენი Firebase Authentication-ში ავტორიზებული არ არის.'
      : 'This preview domain is not authorized in Firebase Authentication.';
  }
  if (raw.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(raw) as { error?: string };
      if (parsed.error) return parsed.error;
    } catch {
      // fall through
    }
  }
  return raw || fallback;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const [localCompletedTopics, setLocalCompletedTopics] = useState<string[]>(readLocalTopics);
  const [localQuizzes, setLocalQuizzes] = useState<QuizAttempt[]>(readLocalQuizzes);
  const [cloudQuizzes, setCloudQuizzes] = useState<QuizAttempt[]>([]);
  const [authLoading, setAuthLoading] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setSyncError(null);
      if (!firebaseUser) {
        setProfile(null);
        setCloudQuizzes([]);
        setAuthReady(true);
        return;
      }

      try {
        const studentProfile = await ensureStudentProfile(firebaseUser, language);
        setProfile(studentProfile);
        setLanguageState(studentProfile.preferredLanguage);
        try {
          localStorage.setItem(LOCAL_LANG_KEY, studentProfile.preferredLanguage);
        } catch {
          // ignore storage quota errors
        }
        const history = await fetchQuizHistoryFromCloud(firebaseUser.uid);
        setCloudQuizzes(history);
      } catch (err) {
        const msg = formatFriendlyError(err, 'Unable to load cloud student profile.', language);
        if (msg) setSyncError(msg);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  const setLanguage = useCallback(
    (nextLang: Language) => {
      setLanguageState(nextLang);
      try {
        localStorage.setItem(LOCAL_LANG_KEY, nextLang);
      } catch {
        // ignore
      }
      if (user) {
        setProfile((prev) => (prev ? { ...prev, preferredLanguage: nextLang } : prev));
        updateStudentLanguage(user.uid, nextLang).catch((err) => {
          setSyncError(err instanceof Error ? err.message : 'Failed to save language preference.');
        });
      }
    },
    [user]
  );

  const login = useCallback(async () => {
    setAuthLoading(true);
    setSyncError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = formatFriendlyError(err, 'Google sign-in failed.', language);
      if (msg) setSyncError(msg);
    } finally {
      setAuthLoading(false);
    }
  }, [language]);

  const logout = useCallback(async () => {
    setAuthLoading(true);
    setSyncError(null);
    try {
      await signOutStudent();
    } catch (err) {
      const msg = formatFriendlyError(err, 'Sign-out failed.', language);
      if (msg) setSyncError(msg);
    } finally {
      setAuthLoading(false);
    }
  }, [language]);

  const markTopicCompleted = useCallback(
    async (topicId: string) => {
      setSyncError(null);
      if (user && profile) {
        if (profile.completedTopicIds.includes(topicId)) return;
        try {
          const updated = await markTopicCompletedInCloud(
            user.uid,
            profile.completedTopicIds,
            topicId
          );
          setProfile((prev) => (prev ? { ...prev, completedTopicIds: updated } : prev));
        } catch (err) {
          const msg = formatFriendlyError(err, 'Could not save completed topic.', language);
          if (msg) setSyncError(msg);
        }
        return;
      }

      setLocalCompletedTopics((prev) => {
        if (prev.includes(topicId)) return prev;
        const next = [...prev, topicId].slice(0, 40);
        try {
          localStorage.setItem(LOCAL_TOPICS_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [user, profile, language]
  );

  const recordQuizAttempt = useCallback(
    async (input: {
      subjectId: SubjectId;
      topicId: string;
      score: number;
      totalQuestions: number;
      accuracyPct: number;
    }) => {
      setSyncError(null);
      if (user) {
        try {
          const saved = await saveQuizAttemptToCloud(user.uid, {
            ...input,
            language,
          });
          setCloudQuizzes((prev) => [saved, ...prev].slice(0, 25));
        } catch (err) {
          const msg = formatFriendlyError(err, 'Could not save quiz score to cloud.', language);
          if (msg) setSyncError(msg);
        }
        return;
      }

      const localAttempt: QuizAttempt = {
        id: `local-${Date.now()}`,
        uid: 'guest',
        subjectId: input.subjectId,
        topicId: input.topicId,
        score: input.score,
        totalQuestions: input.totalQuestions,
        accuracyPct: input.accuracyPct,
        language,
        createdAtMs: Date.now(),
      };
      setLocalQuizzes((prev) => {
        const next = [localAttempt, ...prev].slice(0, 25);
        try {
          localStorage.setItem(LOCAL_QUIZZES_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [user, language]
  );

  const completedTopicIds = user && profile ? profile.completedTopicIds : localCompletedTopics;
  const quizHistory = user ? cloudQuizzes : localQuizzes;

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        profile,
        quizHistory,
        completedTopicIds,
        language,
        authLoading,
        syncError,
        setLanguage,
        login,
        logout,
        markTopicCompleted,
        recordQuizAttempt,
        clearSyncError: () => setSyncError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { Language, QuizAttempt, StudentProfile, SubjectId } from '../types/talga';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function signOutStudent() {
  return signOut(auth);
}

function sanitizeDisplayName(user: User): string {
  const raw = user.displayName || user.email?.split('@')[0] || 'Student';
  return raw.trim().slice(0, 120) || 'Student';
}

function sanitizeEmail(user: User): string {
  return (user.email || 'student@example.com').trim().slice(0, 200);
}

export async function ensureStudentProfile(
  user: User,
  preferredLanguage: Language
): Promise<StudentProfile> {
  const profilePath = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data() as Partial<StudentProfile>;
      return {
        uid: user.uid,
        displayName: typeof data.displayName === 'string' ? data.displayName : sanitizeDisplayName(user),
        email: typeof data.email === 'string' ? data.email : sanitizeEmail(user),
        preferredLanguage: data.preferredLanguage === 'ka' ? 'ka' : 'en',
        completedTopicIds: Array.isArray(data.completedTopicIds)
          ? data.completedTopicIds.slice(0, 40)
          : [],
      };
    }

    const newProfile = {
      uid: user.uid,
      displayName: sanitizeDisplayName(user),
      email: sanitizeEmail(user),
      preferredLanguage,
      completedTopicIds: [] as string[],
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, newProfile);
    return {
      uid: newProfile.uid,
      displayName: newProfile.displayName,
      email: newProfile.email,
      preferredLanguage: newProfile.preferredLanguage,
      completedTopicIds: [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, profilePath);
  }
}

export async function updateStudentLanguage(uid: string, preferredLanguage: Language): Promise<void> {
  const profilePath = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      preferredLanguage,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, profilePath);
  }
}

export async function markTopicCompletedInCloud(
  uid: string,
  existingTopicIds: string[],
  topicId: string
): Promise<string[]> {
  const cleanId = topicId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  if (!cleanId) return existingTopicIds;
  if (existingTopicIds.includes(cleanId)) return existingTopicIds;

  const updated = [...existingTopicIds, cleanId].slice(0, 40);
  const profilePath = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      completedTopicIds: updated,
      updatedAt: serverTimestamp(),
    });
    return updated;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, profilePath);
  }
}

export async function saveQuizAttemptToCloud(
  uid: string,
  input: {
    subjectId: SubjectId;
    topicId: string;
    score: number;
    totalQuestions: number;
    accuracyPct: number;
    language: Language;
  }
): Promise<QuizAttempt> {
  const attemptsPath = `users/${uid}/quizAttempts`;
  const cleanTopicId = input.topicId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'mixed';
  const totalQuestions = Math.max(1, Math.min(100, Math.round(input.totalQuestions)));
  const score = Math.max(0, Math.min(totalQuestions, Math.round(input.score)));
  const accuracyPct = Math.max(0, Math.min(100, Math.round((score / totalQuestions) * 100)));

  try {
    const docRef = await addDoc(collection(db, 'users', uid, 'quizAttempts'), {
      uid,
      subjectId: input.subjectId,
      topicId: cleanTopicId,
      score,
      totalQuestions,
      accuracyPct,
      language: input.language,
      createdAt: serverTimestamp(),
    });

    return {
      id: docRef.id,
      uid,
      subjectId: input.subjectId,
      topicId: cleanTopicId,
      score,
      totalQuestions,
      accuracyPct,
      language: input.language,
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, attemptsPath);
  }
}

export async function fetchQuizHistoryFromCloud(uid: string): Promise<QuizAttempt[]> {
  const attemptsPath = `users/${uid}/quizAttempts`;
  try {
    const q = query(
      collection(db, 'users', uid, 'quizAttempts'),
      where('uid', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d): QuizAttempt => {
        const data = d.data() as {
          uid?: string;
          subjectId?: SubjectId;
          topicId?: string;
          score?: number;
          totalQuestions?: number;
          accuracyPct?: number;
          language?: Language;
          createdAt?: Timestamp | null;
        };
        return {
          id: d.id,
          uid: data.uid ?? uid,
          subjectId: data.subjectId ?? 'history',
          topicId: data.topicId ?? 'mixed',
          score: typeof data.score === 'number' ? data.score : 0,
          totalQuestions: typeof data.totalQuestions === 'number' ? data.totalQuestions : 1,
          accuracyPct: typeof data.accuracyPct === 'number' ? data.accuracyPct : 0,
          language: data.language === 'ka' ? 'ka' : 'en',
          createdAtMs: data.createdAt ? data.createdAt.toMillis() : Date.now(),
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs)
      .slice(0, 25);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, attemptsPath);
  }
}

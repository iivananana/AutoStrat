import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { SimulationState, WorkspaceId } from '../types/automotive';
import {
  deleteDemoScenario,
  DEMO_UID,
  getDemoProfile,
  isDemoAccountUser,
  listDemoScenarios,
  saveDemoScenario,
  updateDemoProfile,
} from './demoAuth';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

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

let connectionTested = false;
export async function testFirestoreConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testFirestoreConnection();

export type MotionPreference = 'full' | 'reduced' | 'off';
export type NumberFormatPreference = 'indian' | 'international';

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  email: string;
  motionPreference: MotionPreference;
  soundEnabled: boolean;
  soundVolume: number;
  numberFormat: NumberFormatPreference;
  defaultVehicleId: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface SavedScenarioRecord {
  id: string;
  ownerId: string;
  name: string;
  notes?: string;
  vehicleId: string;
  vehicleSlug: string;
  vehicleName: string;
  oemName: string;
  activeWorkspace: WorkspaceId;
  simState: SimulationState;
  summaryEbitdaCr: number;
  summaryEbitdaMarginPct: number;
  summaryShouldCostInr: number;
  createdAtIso: string;
  updatedAtIso: string;
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_\-]/g, '-').slice(0, 128);
  return cleaned || `id-${Date.now()}`;
}

function clampString(val: string, min: number, max: number, fallback: string): string {
  const trimmed = val.trim().slice(0, max);
  return trimmed.length >= min ? trimmed : fallback;
}

export async function ensureUserProfile(
  user: User,
  defaults?: Partial<Omit<UserProfileRecord, 'uid' | 'createdAt' | 'updatedAt'>>
): Promise<UserProfileRecord | null> {
  if (isDemoAccountUser(user)) {
    return defaults ? updateDemoProfile(defaults) : getDemoProfile();
  }
  const profilePath = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfileRecord;
    }
    if (!user.emailVerified) {
      return null;
    }
    const payload = {
      uid: user.uid,
      displayName: clampString(
        defaults?.displayName || user.displayName || user.email?.split('@')[0] || 'Analyst',
        1,
        120,
        'Analyst'
      ),
      email: clampString(user.email || 'user@autostrat.local', 3, 200, 'user@autostrat.local'),
      motionPreference: defaults?.motionPreference || 'full',
      soundEnabled: Boolean(defaults?.soundEnabled ?? false),
      soundVolume: Math.min(1, Math.max(0, Number(defaults?.soundVolume ?? 0.35))),
      numberFormat: defaults?.numberFormat || 'indian',
      defaultVehicleId: clampString(defaults?.defaultVehicleId || 'maruti-grand-vitara', 1, 80, 'maruti-grand-vitara'),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    return {
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, profilePath);
  }
}

export async function updateUserProfilePreferences(
  user: User,
  patch: Partial<Pick<UserProfileRecord, 'displayName' | 'motionPreference' | 'soundEnabled' | 'soundVolume' | 'numberFormat' | 'defaultVehicleId'>>
): Promise<void> {
  if (isDemoAccountUser(user)) {
    updateDemoProfile(patch);
    return;
  }
  if (!user.emailVerified) return;
  const profilePath = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await ensureUserProfile(user, patch);
      return;
    }
    const updatePayload: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (patch.displayName !== undefined) {
      updatePayload.displayName = clampString(patch.displayName, 1, 120, 'Analyst');
    }
    if (patch.motionPreference !== undefined) {
      updatePayload.motionPreference = patch.motionPreference;
    }
    if (patch.soundEnabled !== undefined) {
      updatePayload.soundEnabled = Boolean(patch.soundEnabled);
    }
    if (patch.soundVolume !== undefined) {
      updatePayload.soundVolume = Math.min(1, Math.max(0, Number(patch.soundVolume)));
    }
    if (patch.numberFormat !== undefined) {
      updatePayload.numberFormat = patch.numberFormat;
    }
    if (patch.defaultVehicleId !== undefined) {
      updatePayload.defaultVehicleId = clampString(patch.defaultVehicleId, 1, 80, 'maruti-grand-vitara');
    }
    await updateDoc(ref, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, profilePath);
  }
}

export async function listUserScenarios(userId: string): Promise<SavedScenarioRecord[]> {
  if (userId === DEMO_UID) {
    return listDemoScenarios();
  }
  const path = `users/${userId}/scenarios`;
  try {
    const q = query(
      collection(db, 'users', userId, 'scenarios'),
      where('ownerId', '==', userId),
      orderBy('updatedAt', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      const createdAtTs = data.createdAt as Timestamp | undefined;
      const updatedAtTs = data.updatedAt as Timestamp | undefined;
      return {
        id: d.id,
        ownerId: String(data.ownerId ?? userId),
        name: String(data.name ?? 'Untitled Scenario'),
        notes: typeof data.notes === 'string' ? data.notes : undefined,
        vehicleId: String(data.vehicleId ?? ''),
        vehicleSlug: String(data.vehicleSlug ?? ''),
        vehicleName: String(data.vehicleName ?? ''),
        oemName: String(data.oemName ?? ''),
        activeWorkspace: (data.activeWorkspace as WorkspaceId) ?? 'profit-pool',
        simState: data.simState as SimulationState,
        summaryEbitdaCr: Number(data.summaryEbitdaCr ?? 0),
        summaryEbitdaMarginPct: Number(data.summaryEbitdaMarginPct ?? 0),
        summaryShouldCostInr: Number(data.summaryShouldCostInr ?? 0),
        createdAtIso: createdAtTs?.toDate ? createdAtTs.toDate().toISOString() : new Date().toISOString(),
        updatedAtIso: updatedAtTs?.toDate ? updatedAtTs.toDate().toISOString() : new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveUserScenario(
  user: User,
  input: {
    name: string;
    notes?: string;
    vehicleId: string;
    vehicleSlug: string;
    vehicleName: string;
    oemName: string;
    activeWorkspace: WorkspaceId;
    simState: SimulationState;
    summaryEbitdaCr: number;
    summaryEbitdaMarginPct: number;
    summaryShouldCostInr: number;
  }
): Promise<SavedScenarioRecord> {
  if (isDemoAccountUser(user)) {
    return saveDemoScenario(input);
  }
  if (!user.emailVerified) {
    throw new Error('EMAIL_VERIFICATION_REQUIRED');
  }
  await ensureUserProfile(user);
  const scenarioId = sanitizeId(`scn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
  const path = `users/${user.uid}/scenarios/${scenarioId}`;
  try {
    const cleanNotes = input.notes ? input.notes.trim().slice(0, 500) : '';
    const docPayload: Record<string, unknown> = {
      ownerId: user.uid,
      name: clampString(input.name, 2, 120, 'Strategy Scenario'),
      vehicleId: clampString(input.vehicleId, 1, 80, 'maruti-grand-vitara'),
      vehicleSlug: clampString(input.vehicleSlug, 1, 80, 'grand-vitara'),
      vehicleName: clampString(input.vehicleName, 1, 100, 'Vehicle'),
      oemName: clampString(input.oemName, 1, 80, 'OEM'),
      activeWorkspace: input.activeWorkspace,
      simState: input.simState,
      summaryEbitdaCr: Number(input.summaryEbitdaCr.toFixed(2)),
      summaryEbitdaMarginPct: Number(input.summaryEbitdaMarginPct.toFixed(2)),
      summaryShouldCostInr: Math.round(input.summaryShouldCostInr),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (cleanNotes) {
      docPayload.notes = cleanNotes;
    }
    await setDoc(doc(db, 'users', user.uid, 'scenarios', scenarioId), docPayload);
    const nowIso = new Date().toISOString();
    return {
      id: scenarioId,
      ownerId: user.uid,
      name: String(docPayload.name),
      notes: cleanNotes || undefined,
      vehicleId: String(docPayload.vehicleId),
      vehicleSlug: String(docPayload.vehicleSlug),
      vehicleName: String(docPayload.vehicleName),
      oemName: String(docPayload.oemName),
      activeWorkspace: input.activeWorkspace,
      simState: input.simState,
      summaryEbitdaCr: Number(docPayload.summaryEbitdaCr),
      summaryEbitdaMarginPct: Number(docPayload.summaryEbitdaMarginPct),
      summaryShouldCostInr: Number(docPayload.summaryShouldCostInr),
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteUserScenario(user: User, scenarioId: string): Promise<void> {
  if (isDemoAccountUser(user)) {
    deleteDemoScenario(scenarioId);
    return;
  }
  if (!user.emailVerified) {
    throw new Error('EMAIL_VERIFICATION_REQUIRED');
  }
  const safeId = sanitizeId(scenarioId);
  const path = `users/${user.uid}/scenarios/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', user.uid, 'scenarios', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export {
  browserLocalPersistence,
  browserSessionPersistence,
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
};

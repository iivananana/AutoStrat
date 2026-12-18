import { User } from 'firebase/auth';
import { VEHICLE_CATALOG } from '../data/vehicles';
import { calculateBomOptimization, calculateProfitPool, getInitialSimulationState } from '../utils/calculations';
import { SavedScenarioRecord, UserProfileRecord } from './firebase';

export const DEMO_EMAIL = 'ivan@autostart';
export const DEMO_PASSWORD = 'autoivan11';
export const DEMO_UID = 'demo-ivan';

const DEMO_LOCAL_SESSION_KEY = 'autostrat_demo_session_v1';
const DEMO_TAB_SESSION_KEY = 'autostrat_demo_session_tab_v1';
const DEMO_PROFILE_KEY = 'autostrat_demo_profile_v1';
const DEMO_SCENARIOS_KEY = 'autostrat_demo_scenarios_v1';

export function isDemoAccountUser(user: User | null | undefined): boolean {
  return Boolean(user && user.uid === DEMO_UID);
}

export function isDemoIdentifier(identifier: string): boolean {
  return identifier.trim().toLowerCase() === DEMO_EMAIL;
}

export function validateDemoCredentials(identifier: string, password: string): boolean {
  return identifier.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
}

export function getDemoUser(displayNameOverride?: string): User {
  const profile = getDemoProfile();
  const displayName = displayNameOverride || profile.displayName || 'Ivan Vance';
  return {
    uid: DEMO_UID,
    email: DEMO_EMAIL,
    displayName,
    emailVerified: true,
    isAnonymous: false,
    phoneNumber: null,
    photoURL: null,
    providerId: 'autostrat-demo',
    providerData: [
      {
        providerId: 'password',
        uid: DEMO_EMAIL,
        displayName,
        email: DEMO_EMAIL,
        phoneNumber: null,
        photoURL: null,
      },
    ],
    metadata: {},
    refreshToken: '',
    tenantId: null,
    delete: async () => undefined,
    getIdToken: async () => 'demo-token',
    getIdTokenResult: async () =>
      ({
        token: 'demo-token',
        claims: { email_verified: true },
        authTime: new Date().toISOString(),
        issuedAtTime: new Date().toISOString(),
        expirationTime: new Date(Date.now() + 86400000).toISOString(),
        signInProvider: 'password',
        signInSecondFactor: null,
      }) as Awaited<ReturnType<User['getIdTokenResult']>>,
    reload: async () => undefined,
    toJSON: () => ({ uid: DEMO_UID, email: DEMO_EMAIL, displayName }),
  } as User;
}

export function getDemoSessionActive(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return (
      window.localStorage.getItem(DEMO_LOCAL_SESSION_KEY) === '1' ||
      window.sessionStorage.getItem(DEMO_TAB_SESSION_KEY) === '1'
    );
  } catch {
    return false;
  }
}

export function setDemoSessionActive(active: boolean, rememberMe = true): void {
  if (typeof window === 'undefined') return;
  try {
    if (!active) {
      window.localStorage.removeItem(DEMO_LOCAL_SESSION_KEY);
      window.sessionStorage.removeItem(DEMO_TAB_SESSION_KEY);
      return;
    }
    if (rememberMe) {
      window.localStorage.setItem(DEMO_LOCAL_SESSION_KEY, '1');
      window.sessionStorage.removeItem(DEMO_TAB_SESSION_KEY);
    } else {
      window.sessionStorage.setItem(DEMO_TAB_SESSION_KEY, '1');
      window.localStorage.removeItem(DEMO_LOCAL_SESSION_KEY);
    }
  } catch {
    // Ignore storage failures
  }
}

const DEFAULT_DEMO_PROFILE: UserProfileRecord = {
  uid: DEMO_UID,
  displayName: 'Ivan Vance',
  email: DEMO_EMAIL,
  motionPreference: 'full',
  soundEnabled: false,
  soundVolume: 0.35,
  numberFormat: 'indian',
  defaultVehicleId: 'maruti-grand-vitara',
};

export function getDemoProfile(): UserProfileRecord {
  if (typeof window === 'undefined') return DEFAULT_DEMO_PROFILE;
  try {
    const raw = window.localStorage.getItem(DEMO_PROFILE_KEY);
    if (!raw) {
      const seeded = {
        ...DEFAULT_DEMO_PROFILE,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as Partial<UserProfileRecord>;
    return {
      ...DEFAULT_DEMO_PROFILE,
      ...parsed,
      uid: DEMO_UID,
      email: DEMO_EMAIL,
    };
  } catch {
    return DEFAULT_DEMO_PROFILE;
  }
}

export function updateDemoProfile(
  patch: Partial<
    Pick<
      UserProfileRecord,
      'displayName' | 'motionPreference' | 'soundEnabled' | 'soundVolume' | 'numberFormat' | 'defaultVehicleId'
    >
  >
): UserProfileRecord {
  const current = getDemoProfile();
  const next: UserProfileRecord = {
    ...current,
    ...(patch.displayName !== undefined ? { displayName: patch.displayName.trim().slice(0, 120) || 'Ivan Vance' } : {}),
    ...(patch.motionPreference !== undefined ? { motionPreference: patch.motionPreference } : {}),
    ...(patch.soundEnabled !== undefined ? { soundEnabled: Boolean(patch.soundEnabled) } : {}),
    ...(patch.soundVolume !== undefined
      ? { soundVolume: Math.min(1, Math.max(0, Number(patch.soundVolume))) }
      : {}),
    ...(patch.numberFormat !== undefined ? { numberFormat: patch.numberFormat } : {}),
    ...(patch.defaultVehicleId !== undefined ? { defaultVehicleId: patch.defaultVehicleId } : {}),
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}

function buildSeededScenarios(): SavedScenarioRecord[] {
  const specs: Array<{
    id: string;
    vehicleId: string;
    name: string;
    notes: string;
    workspace: SavedScenarioRecord['activeWorkspace'];
    mutate: (sim: ReturnType<typeof getInitialSimulationState>) => ReturnType<typeof getInitialSimulationState>;
    daysAgo: number;
  }> = [
    {
      id: 'demo-scn-creta-stress',
      vehicleId: 'hyundai-creta',
      name: 'Creta FY26 Margin Stress & ADAS Mix Lift',
      notes: 'Models +8pp top-trim migration alongside 310 bps competitive discounting pressure.',
      workspace: 'profit-pool',
      daysAgo: 2,
      mutate: (sim) => ({
        ...sim,
        profitPool: {
          ...sim.profitPool,
          variableDiscountPct: 3.1,
          monthlyVolume: Math.round(sim.profitPool.monthlyVolume * 1.08),
        },
        variantMix: {
          ...sim.variantMix,
          topTrimSharePct: Math.min(48, sim.variantMix.topTrimSharePct + 8),
          baseTrimSharePct: Math.max(12, sim.variantMix.baseTrimSharePct - 8),
          sunroofAdasPackTakeRatePct: 54,
        },
      }),
    },
    {
      id: 'demo-scn-be6-pli',
      vehicleId: 'mahindra-be6',
      name: 'Mahindra BE 6 — 58% DVA & $82/kWh Cell Case',
      notes: 'Simulates localized LFP pack sourcing unlocking full PLI Auto incentive slab.',
      workspace: 'powertrain-tco',
      daysAgo: 5,
      mutate: (sim) => ({
        ...sim,
        tco: {
          ...sim.tco,
          cellCostUsdKwh: 82,
          dvaPct: 58,
          annualRunningKm: 18000,
        },
      }),
    },
    {
      id: 'demo-scn-grand-vitara-cafe',
      vehicleId: 'maruti-grand-vitara',
      name: 'Grand Vitara — Strong Hybrid CAFE-III Buffer',
      notes: 'Evaluates 34% Strong Hybrid mix impact on FY29 BEE mass-linked CO2 compliance.',
      workspace: 'cafe-compliance',
      daysAgo: 8,
      mutate: (sim) => ({
        ...sim,
        cafe: {
          ...sim.cafe,
          hybridSharePct: 34,
          bevSharePct: 8,
          iceSharePct: 58,
        },
      }),
    },
    {
      id: 'demo-scn-byd-seal-ckd',
      vehicleId: 'byd-seal',
      name: 'BYD Seal — CKD Localization vs CBU Tariff Case',
      notes: 'Stress-tests local battery-pack & interior assembly hub migration to Chennai-Oragadam.',
      workspace: 'bom-teardown',
      daysAgo: 12,
      mutate: (sim) => ({
        ...sim,
        bom: {
          ...sim.bom,
          localizationRatePct: 48,
          importDutyPct: 15,
          clusterId: 'chennai-oragadam',
        },
      }),
    },
  ];

  const rows: SavedScenarioRecord[] = [];
  for (const spec of specs) {
    const vehicle = VEHICLE_CATALOG.find((v) => v.id === spec.vehicleId);
    if (!vehicle) continue;
    const simState = spec.mutate(getInitialSimulationState(vehicle));
    const profit = calculateProfitPool(simState.profitPool);
    const bom = calculateBomOptimization(vehicle, simState.bom);
    const ts = new Date(Date.now() - spec.daysAgo * 86400_000).toISOString();
    rows.push({
      id: spec.id,
      ownerId: DEMO_UID,
      name: spec.name,
      notes: spec.notes,
      vehicleId: vehicle.id,
      vehicleSlug: vehicle.slug,
      vehicleName: vehicle.name,
      oemName: vehicle.oemName,
      activeWorkspace: spec.workspace,
      simState,
      summaryEbitdaCr: Number(profit.ebitdaCr.toFixed(2)),
      summaryEbitdaMarginPct: Number(profit.ebitdaMarginPct.toFixed(2)),
      summaryShouldCostInr: Math.round(bom.targetShouldCostInr),
      createdAtIso: ts,
      updatedAtIso: ts,
    });
  }
  return rows;
}

export function listDemoScenarios(): SavedScenarioRecord[] {
  if (typeof window === 'undefined') return buildSeededScenarios();
  try {
    const raw = window.localStorage.getItem(DEMO_SCENARIOS_KEY);
    if (!raw) {
      const seeded = buildSeededScenarios();
      window.localStorage.setItem(DEMO_SCENARIOS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as SavedScenarioRecord[];
    return Array.isArray(parsed) ? parsed : buildSeededScenarios();
  } catch {
    return buildSeededScenarios();
  }
}

export function saveDemoScenario(
  input: Omit<SavedScenarioRecord, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>
): SavedScenarioRecord {
  const current = listDemoScenarios();
  const nowIso = new Date().toISOString();
  const record: SavedScenarioRecord = {
    id: `demo-scn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ownerId: DEMO_UID,
    name: input.name.trim().slice(0, 120) || 'Strategy Scenario',
    notes: input.notes ? input.notes.trim().slice(0, 500) : undefined,
    vehicleId: input.vehicleId,
    vehicleSlug: input.vehicleSlug,
    vehicleName: input.vehicleName,
    oemName: input.oemName,
    activeWorkspace: input.activeWorkspace,
    simState: input.simState,
    summaryEbitdaCr: Number(input.summaryEbitdaCr.toFixed(2)),
    summaryEbitdaMarginPct: Number(input.summaryEbitdaMarginPct.toFixed(2)),
    summaryShouldCostInr: Math.round(input.summaryShouldCostInr),
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
  const updated = [record, ...current].slice(0, 50);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DEMO_SCENARIOS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  }
  return record;
}

export function deleteDemoScenario(scenarioId: string): void {
  const current = listDemoScenarios();
  const next = current.filter((item) => item.id !== scenarioId);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DEMO_SCENARIOS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
}

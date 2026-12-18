import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { MotionPreference, NumberFormatPreference, updateUserProfilePreferences } from '../lib/firebase';
import { soundEngine } from '../lib/sound';
import { useAuth } from './AuthContext';

const PREF_STORAGE_KEY = 'autostrat_ui_prefs_v1';

interface StoredPrefs {
  motionPreference: MotionPreference;
  soundEnabled: boolean;
  soundVolume: number;
  numberFormat: NumberFormatPreference;
  defaultVehicleId: string;
}

const DEFAULT_PREFS: StoredPrefs = {
  motionPreference: 'full',
  soundEnabled: false,
  soundVolume: 0.35,
  numberFormat: 'indian',
  defaultVehicleId: 'maruti-grand-vitara',
};

function readLocalPrefs(): StoredPrefs {
  try {
    const raw = localStorage.getItem(PREF_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<StoredPrefs>;
    return {
      motionPreference: parsed.motionPreference || 'full',
      soundEnabled: Boolean(parsed.soundEnabled ?? false),
      soundVolume: typeof parsed.soundVolume === 'number' ? Math.min(1, Math.max(0, parsed.soundVolume)) : 0.35,
      numberFormat: parsed.numberFormat === 'international' ? 'international' : 'indian',
      defaultVehicleId: parsed.defaultVehicleId || 'maruti-grand-vitara',
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

interface PreferencesContextValue extends StoredPrefs {
  effectiveMotion: MotionPreference;
  setMotionPreference: (mode: MotionPreference) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setSoundVolume: (vol: number) => void;
  setNumberFormat: (fmt: NumberFormatPreference) => void;
  setDefaultVehicleId: (id: string) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, profile } = useAuth();
  const [prefs, setPrefs] = useState<StoredPrefs>(() => readLocalPrefs());
  const [systemReducedMotion, setSystemReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listener = (e: MediaQueryListEvent) => setSystemReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    if (profile) {
      setPrefs({
        motionPreference: profile.motionPreference || 'full',
        soundEnabled: Boolean(profile.soundEnabled),
        soundVolume: typeof profile.soundVolume === 'number' ? profile.soundVolume : 0.35,
        numberFormat: profile.numberFormat === 'international' ? 'international' : 'indian',
        defaultVehicleId: profile.defaultVehicleId || 'maruti-grand-vitara',
      });
    }
  }, [profile]);

  const effectiveMotion: MotionPreference =
    systemReducedMotion && prefs.motionPreference === 'full' ? 'reduced' : prefs.motionPreference;

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', effectiveMotion);
    soundEngine.setEnabled(prefs.soundEnabled);
    soundEngine.setVolume(prefs.soundVolume);
    try {
      localStorage.setItem(PREF_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage failure
    }
  }, [prefs, effectiveMotion]);

  const persistPatch = useCallback(
    (patch: Partial<StoredPrefs>) => {
      setPrefs((prev) => ({ ...prev, ...patch }));
      if (user && user.emailVerified) {
        void updateUserProfilePreferences(user, patch).catch(() => {
          // Non-fatal preference sync error
        });
      }
    },
    [user]
  );

  const setMotionPreference = (motionPreference: MotionPreference) => persistPatch({ motionPreference });
  const setSoundEnabled = (soundEnabled: boolean) => {
    soundEngine.setEnabled(soundEnabled);
    if (soundEnabled) soundEngine.play('ready');
    persistPatch({ soundEnabled });
  };
  const setSoundVolume = (soundVolume: number) => {
    const clamped = Math.min(1, Math.max(0, soundVolume));
    soundEngine.setVolume(clamped);
    persistPatch({ soundVolume: clamped });
  };
  const setNumberFormat = (numberFormat: NumberFormatPreference) => persistPatch({ numberFormat });
  const setDefaultVehicleId = (defaultVehicleId: string) => persistPatch({ defaultVehicleId });

  return (
    <PreferencesContext.Provider
      value={{
        ...prefs,
        effectiveMotion,
        setMotionPreference,
        setSoundEnabled,
        setSoundVolume,
        setNumberFormat,
        setDefaultVehicleId,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
};

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used inside PreferencesProvider');
  return ctx;
}

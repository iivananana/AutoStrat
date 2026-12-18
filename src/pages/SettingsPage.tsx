import React, { useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  LogOut,
  Mail,
  ShieldAlert,
  Volume2,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { VEHICLE_CATALOG } from '../data/vehicles';
import { MotionPreference, NumberFormatPreference, updateProfile, updateUserProfilePreferences } from '../lib/firebase';
import { navigate } from '../lib/router';
import { SoundCue, soundEngine } from '../lib/sound';

export const SettingsPage: React.FC = () => {
  const { user, profile, isDemoUser, resendVerificationEmail, refreshUserSession, logout } = useAuth();
  const {
    motionPreference,
    effectiveMotion,
    soundEnabled,
    soundVolume,
    numberFormat,
    defaultVehicleId,
    setMotionPreference,
    setSoundEnabled,
    setSoundVolume,
    setNumberFormat,
    setDefaultVehicleId,
  } = usePreferences();

  const [displayName, setDisplayName] = useState(
    profile?.displayName || user?.displayName || user?.email?.split('@')[0] || ''
  );
  const [savingName, setSavingName] = useState(false);
  const [nameSavedMsg, setNameSavedMsg] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [verifyFeedback, setVerifyFeedback] = useState<string | null>(null);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !displayName.trim()) return;
    setSavingName(true);
    setNameSavedMsg(null);
    try {
      if (!isDemoUser) {
        await updateProfile(user, { displayName: displayName.trim() });
      }
      if (user.emailVerified) {
        await updateUserProfilePreferences(user, { displayName: displayName.trim() });
      }
      if (isDemoUser) {
        await refreshUserSession();
      }
      soundEngine.play('confirm');
      setNameSavedMsg('Display name updated.');
    } catch {
      soundEngine.play('warn');
      setNameSavedMsg('Unable to save profile name right now.');
    } finally {
      setSavingName(false);
    }
  };

  const testCue = (cue: SoundCue) => {
    if (!soundEnabled) {
      setSoundEnabled(true);
    }
    soundEngine.setEnabled(true);
    soundEngine.setVolume(soundVolume);
    soundEngine.play(cue);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="border-b border-[#252528] pb-4">
        <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
          Workstation Configuration
        </div>
        <h1 className="font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
          Account &amp; Interface Preferences
        </h1>
        <p className="text-xs text-[#A1A1AA] mt-1">
          Configure analyst profile details, motion intensity, mechanical audio cues, and currency display formats.
        </p>
      </div>

      {/* Analyst Profile */}
      <form
        onSubmit={handleSaveName}
        className="bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">Analyst Identity</h2>
          <span className="font-mono text-[11px] text-[#71717A]">{user?.email}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="settings-name" className="block text-xs text-[#A1A1AA] mb-1.5">
              Display Name
            </label>
            <input
              id="settings-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={120}
              className="w-full bg-[#080809] border border-[#252528] rounded-sm px-3 py-2 text-sm text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            />
          </div>

          <div>
            <label htmlFor="settings-default-vehicle" className="block text-xs text-[#A1A1AA] mb-1.5">
              Default Workbench Vehicle
            </label>
            <select
              id="settings-default-vehicle"
              value={defaultVehicleId}
              onChange={(e) => {
                soundEngine.play('tick');
                setDefaultVehicleId(e.target.value);
              }}
              className="w-full bg-[#080809] border border-[#252528] rounded-sm px-3 py-2 text-sm text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            >
              {VEHICLE_CATALOG.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.oemName} — {v.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {nameSavedMsg ? (
            <span className="text-xs text-[#10B981]">{nameSavedMsg}</span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            disabled={savingName}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52] disabled:opacity-60"
          >
            {savingName && <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.75} />}
            <span>Save Profile</span>
          </button>
        </div>
      </form>

      {/* Motion & Formatting */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-3">
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">Motion Intensity</h2>
          <p className="text-xs text-[#A1A1AA]">
            Controls View Transitions, gallery reveals, and chart animation speed. Effective mode:{' '}
            <span className="font-mono text-[#E5A93C] uppercase">{effectiveMotion}</span>.
          </p>
          <div className="grid grid-cols-3 gap-2 pt-1">
            {(['full', 'reduced', 'off'] as MotionPreference[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  soundEngine.play('tick');
                  setMotionPreference(mode);
                }}
                className={`px-3 py-2 text-xs font-medium capitalize rounded-sm border transition-colors ${
                  motionPreference === mode
                    ? 'bg-[#151518] border-[#E5A93C] text-[#F5F5F7]'
                    : 'bg-[#080809] border-[#252528] text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-3">
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">Currency &amp; Number Format</h2>
          <p className="text-xs text-[#A1A1AA]">
            Switch valuation figures between Indian conventions (Cr / L) and International scale (M / K).
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {(
              [
                { id: 'indian', label: 'Indian (Cr / Lakhs)' },
                { id: 'international', label: 'International (M / K)' },
              ] as Array<{ id: NumberFormatPreference; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  soundEngine.play('tick');
                  setNumberFormat(opt.id);
                }}
                className={`px-3 py-2 text-xs font-medium rounded-sm border transition-colors ${
                  numberFormat === opt.id
                    ? 'bg-[#151518] border-[#E5A93C] text-[#F5F5F7]'
                    : 'bg-[#080809] border-[#252528] text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sound Feedback */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Volume2 className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
            <div>
              <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
                Mechanical Audio Feedback
              </h2>
              <p className="text-xs text-[#A1A1AA]">
                Opt-in tactile sound cues for slider ticks, vehicle switches, and saved scenarios. Muted by default.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={soundEnabled}
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm border transition-colors ${
              soundEnabled
                ? 'bg-[#E5A93C] border-[#E5A93C] text-[#080809]'
                : 'bg-[#080809] border-[#252528] text-[#A1A1AA]'
            }`}
          >
            {soundEnabled ? 'Enabled' : 'Muted'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#252528] items-center">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#A1A1AA]">Output Volume</span>
              <span className="font-mono text-[#E5A93C] tabular-nums">
                {Math.round(soundVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={soundVolume}
              onChange={(e) => setSoundVolume(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['activate', 'tick', 'confirm', 'complete'] as SoundCue[]).map((cue) => (
              <button
                key={cue}
                type="button"
                onClick={() => testCue(cue)}
                className="px-2.5 py-1.5 text-[11px] font-mono bg-[#080809] border border-[#252528] rounded-sm text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-[#E5A93C]"
              >
                Test {cue}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Email Verification & Session */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold">
            {isDemoUser ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" strokeWidth={1.5} />
                <span className="text-[#10B981]">Demo Analyst Access Active</span>
              </>
            ) : user?.emailVerified ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" strokeWidth={1.5} />
                <span className="text-[#10B981]">Email Verified</span>
              </>
            ) : (
              <>
                <ShieldAlert className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
                <span className="text-[#E5A93C]">Email Verification Pending</span>
              </>
            )}
          </div>
          <p className="text-xs text-[#A1A1AA]">
            {isDemoUser
              ? 'Signed in with workstation demo credentials (ivan@autostart). Scenarios and preferences persist locally across reloads.'
              : user?.emailVerified
                ? 'Your account has full Firestore persistence permissions.'
                : 'Verify your email inbox link to enable saving and syncing scenarios.'}
          </p>
          {verifyFeedback && <p className="text-xs text-[#E5A93C]">{verifyFeedback}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!user?.emailVerified && (
            <>
              <button
                type="button"
                disabled={resending}
                onClick={() => {
                  setResending(true);
                  void resendVerificationEmail()
                    .then(() => setVerifyFeedback('Verification email sent. Check your inbox.'))
                    .finally(() => setResending(false));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#151518] border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>{resending ? 'Sending...' : 'Resend Link'}</span>
              </button>
              <button
                type="button"
                onClick={() => void refreshUserSession()}
                className="px-3 py-2 text-xs font-medium text-[#E5A93C] hover:underline"
              >
                Refresh Status
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => void logout().then(() => navigate('/', { replace: true }))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#080809] border border-[#EF4444]/60 rounded-sm text-[#EF4444] hover:bg-[#EF4444]/10"
          >
            <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
};

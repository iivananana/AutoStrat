import React, { useState } from 'react';
import { AlertTriangle, Bookmark, CheckCircle2, Loader2, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { formatCrores, formatInrExact } from '../lib/format';
import { saveUserScenario } from '../lib/firebase';
import { soundEngine } from '../lib/sound';
import {
  BomOptimizationResult,
  ProfitPoolResult,
  SimulationState,
  VehicleModel,
  WorkspaceId,
} from '../types/automotive';

interface SaveScenarioModalProps {
  open: boolean;
  onClose: () => void;
  vehicle: VehicleModel;
  activeWorkspace: WorkspaceId;
  simState: SimulationState;
  profitResult: ProfitPoolResult;
  bomResult: BomOptimizationResult;
  onSaved?: () => void;
}

export const SaveScenarioModal: React.FC<SaveScenarioModalProps> = ({
  open,
  onClose,
  vehicle,
  activeWorkspace,
  simState,
  profitResult,
  bomResult,
  onSaved,
}) => {
  const { user, isDemoUser, resendVerificationEmail, refreshUserSession } = useAuth();
  const { numberFormat } = usePreferences();

  const [name, setName] = useState(
    `${vehicle.name} — FY26 Strategy Case`
  );
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [resending, setResending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedOk, setSavedOk] = useState(false);

  React.useEffect(() => {
    if (open) {
      setName(`${vehicle.name} — ${new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} Case`);
      setNotes('');
      setErrorMsg(null);
      setSavedOk(false);
    }
  }, [open, vehicle.name]);

  if (!open) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (name.trim().length < 2) {
      setErrorMsg('Enter a scenario title (at least 2 characters).');
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    try {
      await saveUserScenario(user, {
        name: name.trim(),
        notes: notes.trim() || undefined,
        vehicleId: vehicle.id,
        vehicleSlug: vehicle.slug,
        vehicleName: vehicle.name,
        oemName: vehicle.oemName,
        activeWorkspace,
        simState,
        summaryEbitdaCr: profitResult.ebitdaCr,
        summaryEbitdaMarginPct: profitResult.ebitdaMarginPct,
        summaryShouldCostInr: bomResult.targetShouldCostInr,
      });
      soundEngine.play('complete');
      setSavedOk(true);
      onSaved?.();
      setTimeout(() => {
        onClose();
      }, 900);
    } catch (err) {
      soundEngine.play('warn');
      if (err instanceof Error && err.message === 'EMAIL_VERIFICATION_REQUIRED') {
        setErrorMsg(
          'Verify your email address before persisting cloud scenarios. Check your inbox or click Resend below.'
        );
      } else {
        setErrorMsg('Could not save scenario to Firestore. Please try again.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      await resendVerificationEmail();
      setErrorMsg('Verification link dispatched. Verify via your inbox, then click Refresh Status.');
    } catch {
      setErrorMsg('Unable to send verification email right now.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080809]/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Save Simulation Scenario"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#101012] border border-[#252528] rounded-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#252528] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
            <h2 className="font-display text-base font-semibold text-[#F5F5F7]">
              Save Scenario to Workspace
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-[#71717A] hover:text-[#F5F5F7] p-1"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-5 space-y-4">
          <div className="bg-[#080809] border border-[#252528] rounded-sm p-3 grid grid-cols-3 gap-3 font-mono text-xs tabular-nums">
            <div>
              <div className="text-[10px] text-[#71717A] uppercase">Vehicle</div>
              <div className="text-[#F5F5F7] font-semibold truncate mt-0.5">{vehicle.name}</div>
            </div>
            <div>
              <div className="text-[10px] text-[#71717A] uppercase">EBITDA</div>
              <div
                className={`font-semibold mt-0.5 ${
                  profitResult.ebitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                }`}
              >
                {formatCrores(profitResult.ebitdaCr, numberFormat)} ({profitResult.ebitdaMarginPct.toFixed(1)}%)
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#71717A] uppercase">Should-Cost</div>
              <div className="text-[#E5A93C] font-semibold mt-0.5">
                {formatInrExact(bomResult.targetShouldCostInr, numberFormat)}
              </div>
            </div>
          </div>

          {user && !user.emailVerified && (
            <div className="bg-[#151518] border border-[#E5A93C]/50 rounded-sm p-3 space-y-2 text-xs">
              <div className="flex items-start gap-2 text-[#E5A93C]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>
                  Email verification is required to write scenarios under cloud security rules.
                </span>
              </div>
              <div className="flex items-center gap-3 pl-6">
                <button
                  type="button"
                  disabled={resending}
                  onClick={handleResend}
                  className="text-xs font-medium text-[#F5F5F7] underline hover:text-[#E5A93C]"
                >
                  {resending ? 'Sending...' : 'Resend verification email'}
                </button>
                <button
                  type="button"
                  onClick={() => void refreshUserSession()}
                  className="text-xs font-medium text-[#E5A93C] hover:underline"
                >
                  Refresh Status
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-[#151518] border border-[#EF4444]/60 rounded-sm p-3 text-xs text-[#EF4444]">
              {errorMsg}
            </div>
          )}

          {savedOk && (
            <div className="bg-[#151518] border border-[#10B981]/60 rounded-sm p-3 flex items-center gap-2 text-xs text-[#10B981]">
              <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>
                {isDemoUser
                  ? 'Scenario saved to your Demo Analyst ledger.'
                  : 'Scenario persisted cleanly to your Firestore collection.'}
              </span>
            </div>
          )}

          <div>
            <label htmlFor="scenario-name" className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
              Scenario Name
            </label>
            <input
              id="scenario-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={120}
              className="w-full bg-[#080809] border border-[#252528] rounded-sm px-3 py-2 text-sm text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            />
          </div>

          <div>
            <label htmlFor="scenario-notes" className="block text-xs font-medium text-[#A1A1AA] mb-1.5">
              Assumption Notes (Optional)
            </label>
            <textarea
              id="scenario-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={500}
              placeholder="e.g., Localized inverter sourcing in Pune-Chakan + 250 bps festival discount stress test"
              className="w-full bg-[#080809] border border-[#252528] rounded-sm px-3 py-2 text-xs text-[#F5F5F7] placeholder-[#71717A] focus:outline-none focus:border-[#E5A93C]"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#A1A1AA] bg-[#151518] border border-[#252528] rounded-sm hover:text-[#F5F5F7]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || savedOk || Boolean(user && !user.emailVerified)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52] disabled:opacity-50 transition-colors"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.75} />}
              <span>Save Scenario</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

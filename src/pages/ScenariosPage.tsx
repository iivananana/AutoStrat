import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  Loader2,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { VEHICLE_CATALOG } from '../data/vehicles';
import { deleteUserScenario, listUserScenarios, SavedScenarioRecord } from '../lib/firebase';
import { formatCrores, formatInrExact } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { calculateBomOptimization, calculateProfitPool } from '../utils/calculations';
import { VehicleImage } from '../components/VehicleImage';

interface ScenariosPageProps {
  onLoadScenario: (scenario: SavedScenarioRecord) => void;
  onOpenSaveModal: () => void;
  refreshTrigger: number;
}

export const ScenariosPage: React.FC<ScenariosPageProps> = ({
  onLoadScenario,
  onOpenSaveModal,
  refreshTrigger,
}) => {
  const { user, resendVerificationEmail, refreshUserSession } = useAuth();
  const { numberFormat } = usePreferences();

  const [scenarios, setScenarios] = useState<SavedScenarioRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  const loadList = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const items = await listUserScenarios(user.uid);
      setScenarios(items);
    } catch {
      setScenarios([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadList();
  }, [loadList, refreshTrigger]);

  const handleDelete = async (id: string) => {
    if (!user) return;
    setDeletingId(id);
    try {
      await deleteUserScenario(user, id);
      soundEngine.play('tick');
      setScenarios((prev) => prev.filter((s) => s.id !== id));
      setConfirmDeleteId(null);
    } catch {
      soundEngine.play('warn');
      setBannerMsg('Failed to delete scenario. Ensure your email address is verified.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#252528] pb-4">
        <div>
          <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
            Cloud Simulation Ledger
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
            Saved Strategy Scenarios
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Review saved unit-economic assumptions, compare EBITDA deltas against OEM baselines, and restore any workspace state.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadList()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#101012] border border-[#252528] rounded-sm text-[#A1A1AA] hover:text-[#F5F5F7]"
          >
            <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={onOpenSaveModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52]"
          >
            <Bookmark className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Save Active State</span>
          </button>
        </div>
      </div>

      {user && !user.emailVerified && (
        <div className="bg-[#101012] border border-[#E5A93C]/50 rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start gap-2.5 text-[#E5A93C]">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
            <span>
              Your account email ({user.email}) is not yet verified. Verify your inbox link to write or delete cloud scenarios.
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={resending}
              onClick={() => {
                setResending(true);
                void resendVerificationEmail()
                  .then(() => setBannerMsg('Verification link sent to your inbox.'))
                  .finally(() => setResending(false));
              }}
              className="px-3 py-1.5 bg-[#151518] border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
            >
              {resending ? 'Sending...' : 'Resend Link'}
            </button>
            <button
              type="button"
              onClick={() => void refreshUserSession()}
              className="text-[#E5A93C] hover:underline"
            >
              Refresh Status
            </button>
          </div>
        </div>
      )}

      {bannerMsg && (
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3 text-xs text-[#A1A1AA]">
          {bannerMsg}
        </div>
      )}

      {loading ? (
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-12 flex items-center justify-center gap-2 text-xs text-[#A1A1AA]">
          <Loader2 className="w-4 h-4 animate-spin text-[#E5A93C]" strokeWidth={1.5} />
          <span>Loading saved scenarios...</span>
        </div>
      ) : scenarios.length === 0 ? (
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-10 text-center space-y-3">
          <Bookmark className="w-6 h-6 text-[#71717A] mx-auto" strokeWidth={1.5} />
          <h2 className="font-display text-base font-semibold text-[#F5F5F7]">
            No Scenarios Persisted Yet
          </h2>
          <p className="text-xs text-[#A1A1AA] max-w-md mx-auto">
            Modify volume, ASP, localization, or powertrain parameters inside any simulator and save snapshots here to compare outcomes.
          </p>
          <button
            type="button"
            onClick={() => navigate('/app/unit-economics')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52]"
          >
            <span>Go to Unit Economics</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scenarios.map((sc) => {
            const vehicle = VEHICLE_CATALOG.find((v) => v.id === sc.vehicleId);
            const baselineEbitda = vehicle
              ? calculateProfitPool(vehicle.profitPoolDefaults).ebitdaCr
              : sc.summaryEbitdaCr;
            const baselineShouldCost = vehicle
              ? calculateBomOptimization(vehicle, vehicle.bomDefaults).targetShouldCostInr
              : sc.summaryShouldCostInr;
            const ebitdaDelta = sc.summaryEbitdaCr - baselineEbitda;
            const bomDelta = sc.summaryShouldCostInr - baselineShouldCost;

            return (
              <div
                key={sc.id}
                className="bg-[#101012] border border-[#252528] rounded-sm overflow-hidden flex flex-col"
              >
                <div className="p-4 flex items-start gap-4 border-b border-[#252528]">
                  {vehicle && (
                    <div className="w-28 aspect-video bg-[#121215] border border-[#252528] rounded-sm overflow-hidden shrink-0">
                      <VehicleImage vehicle={vehicle} compact />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#E5A93C]">
                      {sc.oemName} · {sc.vehicleName}
                    </div>
                    <h2 className="font-display text-base font-semibold text-[#F5F5F7] truncate mt-0.5">
                      {sc.name}
                    </h2>
                    {sc.notes && (
                      <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-2">{sc.notes}</p>
                    )}
                    <div className="text-[10.5px] font-mono text-[#71717A] mt-2">
                      Saved {new Date(sc.updatedAtIso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </div>
                  </div>
                </div>

                <div className="p-4 grid grid-cols-2 gap-4 font-mono text-xs tabular-nums bg-[#080809]/60">
                  <div>
                    <div className="text-[10px] text-[#71717A] uppercase">Scenario EBITDA</div>
                    <div className="text-sm font-semibold text-[#F5F5F7] mt-0.5">
                      {formatCrores(sc.summaryEbitdaCr, numberFormat)} ({sc.summaryEbitdaMarginPct.toFixed(1)}%)
                    </div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        ebitdaDelta >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                      }`}
                    >
                      {ebitdaDelta >= 0 ? '+' : ''}
                      {formatCrores(ebitdaDelta, numberFormat)} vs baseline
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] text-[#71717A] uppercase">Should-Cost Target</div>
                    <div className="text-sm font-semibold text-[#E5A93C] mt-0.5">
                      {formatInrExact(sc.summaryShouldCostInr, numberFormat)}
                    </div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        bomDelta <= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                      }`}
                    >
                      {bomDelta <= 0 ? '' : '+'}
                      {formatInrExact(bomDelta, numberFormat)} vs baseline
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-[#252528] flex items-center justify-between gap-2">
                  {confirmDeleteId === sc.id ? (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-[#EF4444]">Confirm delete?</span>
                      <button
                        type="button"
                        disabled={deletingId === sc.id}
                        onClick={() => void handleDelete(sc.id)}
                        className="px-2.5 py-1 bg-[#EF4444] text-[#080809] font-semibold rounded-sm"
                      >
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2 py-1 text-[#A1A1AA] hover:text-[#F5F5F7]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(sc.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#71717A] hover:text-[#EF4444]"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Delete</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('activate');
                      onLoadScenario(sc);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#151518] border border-[#E5A93C] text-[#E5A93C] rounded-sm hover:bg-[#E5A93C] hover:text-[#080809] transition-colors"
                  >
                    <span>Load into Workbench</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { ArrowUpRight, BookmarkPlus } from 'lucide-react';
import { MANUFACTURING_CLUSTERS } from '../data/vehicles';
import { usePreferences } from '../contexts/PreferencesContext';
import { formatCrores, formatInrExact, formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { ProfitPoolResult, VehicleModel } from '../types/automotive';
import { VehicleImage } from './VehicleImage';

interface ActiveVehicleHeaderProps {
  vehicle: VehicleModel;
  exFactoryAspLakhs: number;
  estimatedBomInr: number;
  profitPool: ProfitPoolResult;
  onOpenSaveScenario?: () => void;
}

export const ActiveVehicleHeader: React.FC<ActiveVehicleHeaderProps> = ({
  vehicle,
  exFactoryAspLakhs,
  estimatedBomInr,
  profitPool,
  onOpenSaveScenario,
}) => {
  const { numberFormat } = usePreferences();
  const cluster = MANUFACTURING_CLUSTERS[vehicle.defaultCluster];

  return (
    <section
      aria-label="Active Vehicle Specification Header"
      className="bg-[#101012] border border-[#252528] rounded-sm p-3.5 lg:p-4"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="w-full lg:w-[240px] shrink-0 aspect-video rounded-sm border border-[#252528] overflow-hidden relative bg-[#121215]">
          <VehicleImage
            vehicle={vehicle}
            priority
            viewTransitionName={`vehicle-hero-${vehicle.slug}`}
          />
        </div>

        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-mono text-[#A1A1AA] truncate">
                {vehicle.oemName} · {cluster.name}
              </div>
              <h2 className="font-display text-xl font-semibold text-[#F5F5F7] tracking-tight truncate">
                {vehicle.name}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {vehicle.oemId !== 'custom' && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.play('activate');
                    navigate(`/app/vehicles/${vehicle.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F5F5F7] bg-[#151518] border border-[#252528] rounded-sm hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Showroom Detail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              )}
              {onOpenSaveScenario && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.play('activate');
                    onOpenSaveScenario();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#080809] bg-[#E5A93C] rounded-sm hover:bg-[#F0BC52] transition-colors whitespace-nowrap shrink-0"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Save Scenario</span>
                </button>
              )}
            </div>
          </div>

          <div className="text-xs text-[#A1A1AA] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{vehicle.segmentDetail}</span>
            <span aria-hidden="true">·</span>
            <span>{vehicle.powertrain}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#E5A93C]">
              Base Ex-Showroom {formatLakhs(vehicle.startingExShowroomLakhs, numberFormat)}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2.5 border-t border-[#252528]">
            <div>
              <div className="text-[11px] text-[#71717A]">Ex-Factory ASP</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#F5F5F7]">
                {formatLakhs(exFactoryAspLakhs, numberFormat)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#71717A]">Estimated BOM Cost</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#F5F5F7]">
                {formatInrExact(estimatedBomInr, numberFormat)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#71717A]">Model EBITDA Margin</div>
              <div
                className={`font-mono text-sm font-semibold tabular-nums ${
                  profitPool.ebitdaMarginPct >= 10
                    ? 'text-[#10B981]'
                    : profitPool.ebitdaMarginPct >= 0
                      ? 'text-[#E5A93C]'
                      : 'text-[#EF4444]'
                }`}
              >
                {profitPool.ebitdaMarginPct.toFixed(1)}% ({formatCrores(profitPool.ebitdaCr, numberFormat)})
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#71717A]">Quarterly Run-Rate Vol</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#F5F5F7]">
                {profitPool.quarterlyVolume.toLocaleString(numberFormat === 'indian' ? 'en-IN' : 'en-US')} units
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

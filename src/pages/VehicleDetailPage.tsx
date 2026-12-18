import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Building2,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Eye,
  EyeOff,
  Factory,
  Filter,
  GitMerge,
  Layers,
  Leaf,
  Maximize2,
  Percent,
  ShieldPlus,
  SlidersHorizontal,
  Store,
  TrendingUp,
  Warehouse,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import { VEHICLE_ASSET_MANIFEST } from '../data/assetManifest';
import { getBaselineBomTotalInr, getVehicleBySlug, MANUFACTURING_CLUSTERS } from '../data/vehicles';
import { formatCrores, formatInrExact, formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { calculatePowertrainTco, calculateProfitPool } from '../utils/calculations';
import { VehicleImage } from '../components/VehicleImage';
import { WorkspaceId } from '../types/automotive';

interface VehicleDetailPageProps {
  slug: string;
  onLaunchWorkspace: (vehicleId: string, workspaceRoute: string, workspaceId: WorkspaceId) => void;
}

export const VehicleDetailPage: React.FC<VehicleDetailPageProps> = ({
  slug,
  onLaunchWorkspace,
}) => {
  const { numberFormat } = usePreferences();
  const vehicle = getVehicleBySlug(slug);
  const manifest = vehicle ? VEHICLE_ASSET_MANIFEST[vehicle.slug] : undefined;

  const frames = useMemo(() => {
    const list: Array<{ label: string; path?: string; sourceUrl?: string }> = [];
    if (manifest?.status === 'acquired' && manifest.localPath) {
      list.push({ label: 'Primary', path: manifest.localPath, sourceUrl: manifest.sourceUrl });
    } else {
      list.push({ label: 'Spec Plate' });
    }
    if (manifest?.angles) {
      for (const ang of manifest.angles) {
        list.push({
          label: ang.angle.charAt(0).toUpperCase() + ang.angle.slice(1),
          path: ang.localPath,
          sourceUrl: ang.sourceUrl,
        });
      }
    }
    return list;
  }, [manifest]);

  const [frameIdx, setFrameIdx] = useState(0);
  const [showOverlay, setShowOverlay] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    setFrameIdx(0);
    setLightboxZoomed(false);
  }, [slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setFrameIdx((i) => (i + 1) % frames.length);
      } else if (e.key === 'ArrowLeft') {
        setFrameIdx((i) => (i - 1 + frames.length) % frames.length);
      } else if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [frames.length]);

  if (!vehicle) {
    return (
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-8 space-y-4">
        <h1 className="font-display text-xl font-semibold text-[#F5F5F7]">Vehicle Not Found</h1>
        <p className="text-xs text-[#A1A1AA]">
          No nameplate matching &ldquo;{slug}&rdquo; exists in the catalog.
        </p>
        <button
          type="button"
          onClick={() => navigate('/app/vehicles')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#151518] border border-[#252528] rounded-sm text-[#E5A93C]"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Back to Showroom</span>
        </button>
      </div>
    );
  }

  const profit = calculateProfitPool(vehicle.profitPoolDefaults);
  const tco = calculatePowertrainTco(vehicle, vehicle.tcoDefaults);
  const bomTotal = getBaselineBomTotalInr(vehicle);
  const cluster = MANUFACTURING_CLUSTERS[vehicle.defaultCluster];
  const activeFrame = frames[frameIdx] ?? frames[0];

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null || frames.length <= 1) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      soundEngine.play('tick');
      if (dx < 0) {
        setFrameIdx((i) => (i + 1) % frames.length);
      } else {
        setFrameIdx((i) => (i - 1 + frames.length) % frames.length);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('/app/vehicles')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Back to Vehicle Showroom</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowOverlay((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#101012] border border-[#252528] rounded-sm text-[#A1A1AA] hover:text-[#F5F5F7]"
          >
            {showOverlay ? <EyeOff className="w-3.5 h-3.5" strokeWidth={1.5} /> : <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />}
            <span>{showOverlay ? 'Hide Spec Overlay' : 'Show Spec Overlay'}</span>
          </button>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#101012] border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
          >
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Fullscreen Lightbox</span>
          </button>
        </div>
      </div>

      {/* Main Studio Viewer */}
      <div
        className="bg-[#121215] border border-[#252528] rounded-sm overflow-hidden relative select-none"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div className="aspect-[16/8] sm:aspect-[16/7] w-full relative">
          <VehicleImage
            vehicle={vehicle}
            anglePath={activeFrame?.path}
            priority
            viewTransitionName={`vehicle-hero-${vehicle.slug}`}
          />

          {showOverlay && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080809]/92 via-[#080809]/50 to-transparent p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none">
              <div>
                <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
                  {vehicle.oemName} · {vehicle.segmentDetail}
                </div>
                <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
                  {vehicle.name}
                </h1>
              </div>

              <div className="flex items-center gap-6 font-mono text-xs tabular-nums">
                <div>
                  <div className="text-[10px] text-[#71717A] uppercase">Ex-Showroom</div>
                  <div className="text-sm sm:text-base font-semibold text-[#E5A93C]">
                    {formatLakhs(vehicle.startingExShowroomLakhs, numberFormat)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#71717A] uppercase">Powertrain</div>
                  <div className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                    {vehicle.powertrain.split(' ')[0]}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#71717A] uppercase">Length / WB</div>
                  <div className="text-sm sm:text-base font-semibold text-[#F5F5F7]">
                    {vehicle.dimensions.lengthMm} / {vehicle.dimensions.wheelbaseMm} mm
                  </div>
                </div>
              </div>
            </div>
          )}

          {frames.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous angle"
                onClick={() => {
                  soundEngine.play('tick');
                  setFrameIdx((i) => (i - 1 + frames.length) % frames.length);
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#080809]/80 border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Next angle"
                onClick={() => {
                  soundEngine.play('tick');
                  setFrameIdx((i) => (i + 1) % frames.length);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#080809]/80 border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>

        {/* Angle Selector Strip with Miniature Previews */}
        <div className="px-4 py-3 bg-[#101012] border-t border-[#252528] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            {frames.map((frame, idx) => (
              <button
                key={`${frame.label}-${idx}`}
                type="button"
                onClick={() => {
                  soundEngine.play('tick');
                  setFrameIdx(idx);
                }}
                className={`inline-flex items-center gap-2 pr-3 pl-1.5 py-1 text-xs font-mono rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                  idx === frameIdx
                    ? 'bg-[#151518] border-[#E5A93C] text-[#E5A93C]'
                    : 'bg-[#080809] border-[#252528] text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-[#52525B]'
                }`}
              >
                {frame.path && (
                  <span className="w-10 h-6 rounded-sm overflow-hidden bg-[#121215] border border-[#252528] shrink-0">
                    <img
                      src={frame.path}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-cover"
                    />
                  </span>
                )}
                <span>{frame.label}</span>
              </button>
            ))}
          </div>
          <div className="text-[11px] font-mono text-[#71717A]">
            {manifest?.status === 'acquired'
              ? `Source: ${manifest.sourceUrl.replace(/^https?:\/\//, '').split('/')[0]} (${manifest.licenseStatus})`
              : 'Specification plate active (external OEM asset unavailable)'}
          </div>
        </div>
      </div>

      {/* Launch into Workbench Modules */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-3">
        <div className="text-xs font-semibold text-[#F5F5F7]">
          Launch {vehicle.name} Inside Simulation Modules
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {[
            { route: '/app/unit-economics', id: 'profit-pool' as WorkspaceId, label: 'Unit Economics', icon: TrendingUp },
            { route: '/app/variant-mix', id: 'variant-mix' as WorkspaceId, label: 'Variant Mix', icon: SlidersHorizontal },
            { route: '/app/bom', id: 'bom-teardown' as WorkspaceId, label: 'BOM & VAVE', icon: Layers },
            { route: '/app/powertrain', id: 'powertrain-tco' as WorkspaceId, label: 'Powertrain TCO', icon: Zap },
            { route: '/app/cafe-compliance', id: 'cafe-compliance' as WorkspaceId, label: 'CAFE-III & CO2', icon: Leaf },
            { route: '/app/manufacturing', id: 'plant-arbitrage' as WorkspaceId, label: 'Plant & Export', icon: Factory },
            { route: '/app/dealer-economics', id: 'dealer-stress' as WorkspaceId, label: 'Dealer Capital', icon: Warehouse },
            { route: '/app/on-road-financing', id: 'on-road-financing' as WorkspaceId, label: 'On-Road & Residual', icon: Calculator },
            { route: '/app/competitive-benchmark', id: 'competitive-benchmark' as WorkspaceId, label: 'Price-Value Matrix', icon: Crosshair },
            { route: '/app/cannibalization', id: 'cannibalization' as WorkspaceId, label: 'Cannibalization', icon: GitMerge },
            { route: '/app/baas', id: 'baas-model' as WorkspaceId, label: 'BaaS vs. Outright', icon: BatteryCharging },
            { route: '/app/price-elasticity', id: 'price-elasticity' as WorkspaceId, label: 'Price Elasticity', icon: Percent },
            { route: '/app/network-expansion', id: 'network-expansion' as WorkspaceId, label: 'Network Expansion', icon: Store },
            { route: '/app/launch-funnel', id: 'launch-funnel' as WorkspaceId, label: 'Launch Funnel & CAC', icon: Filter },
            { route: '/app/channel-mix', id: 'channel-mix' as WorkspaceId, label: 'Retail vs. Fleet', icon: Building2 },
            { route: '/app/aftersales-ltv', id: 'aftersales-ltv' as WorkspaceId, label: 'After-Sales LTV', icon: ShieldPlus },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  soundEngine.play('activate');
                  onLaunchWorkspace(vehicle.id, m.route, m.id);
                }}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#151518] border border-[#252528] rounded-sm text-xs font-medium text-[#F5F5F7] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-[#E5A93C]" strokeWidth={1.5} />
                  <span>{m.label}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Technical & Economic Baseline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-3">
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7] border-b border-[#252528] pb-2">
            Platform &amp; Dimensional Architecture
          </h2>
          <dl className="grid grid-cols-2 gap-y-3 gap-x-6 text-xs font-mono tabular-nums">
            <div>
              <dt className="text-[#71717A]">Body Configuration</dt>
              <dd className="text-[#F5F5F7] mt-0.5 capitalize">{vehicle.bodyType.replace('-', ' ')}</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Primary Cluster</dt>
              <dd className="text-[#F5F5F7] mt-0.5">{cluster.name}</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Overall Length</dt>
              <dd className="text-[#F5F5F7] mt-0.5">{vehicle.dimensions.lengthMm} mm</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Wheelbase</dt>
              <dd className="text-[#F5F5F7] mt-0.5">{vehicle.dimensions.wheelbaseMm} mm</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Ground Clearance</dt>
              <dd className="text-[#F5F5F7] mt-0.5">{vehicle.dimensions.groundClearanceMm} mm</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Estimated Curb Weight</dt>
              <dd className="text-[#F5F5F7] mt-0.5">{vehicle.dimensions.curbWeightKg} kg</dd>
            </div>
          </dl>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-3">
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7] border-b border-[#252528] pb-2">
            Baseline Financial Model Parameters
          </h2>
          <dl className="grid grid-cols-2 gap-y-3 gap-x-6 text-xs font-mono tabular-nums">
            <div>
              <dt className="text-[#71717A]">Ex-Factory ASP</dt>
              <dd className="text-[#F5F5F7] mt-0.5">
                {formatLakhs(vehicle.profitPoolDefaults.exFactoryAspLakhs, numberFormat)}
              </dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Direct BOM Total</dt>
              <dd className="text-[#F5F5F7] mt-0.5">{formatInrExact(bomTotal, numberFormat)}</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Baseline EBITDA Pool</dt>
              <dd className="text-[#10B981] mt-0.5">
                {formatCrores(profit.ebitdaCr, numberFormat)} ({profit.ebitdaMarginPct.toFixed(1)}%)
              </dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Localization Share</dt>
              <dd className="text-[#E5A93C] mt-0.5">{vehicle.bomDefaults.localizationRatePct}%</dd>
            </div>
            <div>
              <dt className="text-[#71717A]">5-Yr BEV vs ICE TCO Parity</dt>
              <dd className="text-[#F5F5F7] mt-0.5">
                {tco.crossoverKmIceVsBev !== null
                  ? `${tco.crossoverKmIceVsBev.toLocaleString('en-IN')} km/yr`
                  : '>50,000 km/yr'}
              </dd>
            </div>
            <div>
              <dt className="text-[#71717A]">Dealer Stock Baseline</dt>
              <dd className="text-[#F5F5F7] mt-0.5">{vehicle.dealerDefaults.dealerStockDays} days</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Fullscreen Lightbox with 1.75x Detail Zoom */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#080809]/95 flex flex-col justify-between p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen vehicle studio view"
        >
          <div className="flex items-center justify-between text-xs gap-3">
            <div className="font-mono text-[#F5F5F7]">
              {vehicle.oemName} {vehicle.name} · {activeFrame?.label}
            </div>
            <div className="flex items-center gap-2">
              {activeFrame?.path && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.play('tick');
                    setLightboxZoomed((z) => !z);
                  }}
                  aria-label={lightboxZoomed ? 'Reset zoom to 1x' : 'Zoom image 1.75x'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101012] border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
                >
                  {lightboxZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5 text-[#E5A93C]" strokeWidth={1.5} />
                      <span>1.0× Fit</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5 text-[#E5A93C]" strokeWidth={1.5} />
                      <span>1.75× Zoom</span>
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setLightboxZoomed(false);
                  setLightboxOpen(false);
                }}
                aria-label="Exit fullscreen lightbox"
                className="p-2 bg-[#101012] border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
          <div className="flex-1 min-h-0 flex items-center justify-center py-4 overflow-auto">
            <div
              onClick={() => activeFrame?.path && setLightboxZoomed((z) => !z)}
              className={`w-full max-w-6xl aspect-video border border-[#252528] rounded-sm overflow-hidden bg-[#121215] transition-transform duration-300 ${
                activeFrame?.path ? 'cursor-zoom-in' : ''
              } ${lightboxZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'}`}
            >
              <VehicleImage vehicle={vehicle} anglePath={activeFrame?.path} priority />
            </div>
          </div>
          {frames.length > 1 && (
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1">
              {frames.map((f, idx) => (
                <button
                  key={`${f.label}-${idx}`}
                  type="button"
                  onClick={() => {
                    soundEngine.play('tick');
                    setFrameIdx(idx);
                  }}
                  className={`px-3 py-1 text-xs font-mono rounded-sm border shrink-0 ${
                    idx === frameIdx
                      ? 'border-[#E5A93C] text-[#E5A93C] bg-[#151518]'
                      : 'border-[#252528] text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

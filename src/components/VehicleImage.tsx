import React, { useEffect, useState } from 'react';
import { VEHICLE_ASSET_MANIFEST } from '../data/assetManifest';
import { VehicleModel } from '../types/automotive';

interface VehicleImageProps {
  vehicle: Pick<
    VehicleModel,
    'id' | 'slug' | 'oemName' | 'name' | 'segmentDetail' | 'powertrain' | 'startingExShowroomLakhs'
  >;
  anglePath?: string;
  compact?: boolean;
  priority?: boolean;
  className?: string;
  viewTransitionName?: string;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({
  vehicle,
  anglePath,
  compact = false,
  priority = false,
  className = '',
  viewTransitionName,
}) => {
  const manifest = VEHICLE_ASSET_MANIFEST[vehicle.slug];
  const hasPrimaryAsset = Boolean(manifest && manifest.status === 'acquired' && manifest.localPath);

  const candidates = React.useMemo(() => {
    const list: string[] = [];
    if (anglePath) list.push(anglePath);
    if (hasPrimaryAsset && manifest?.localPath) {
      list.push(manifest.localPath);
    } else if (vehicle.slug && vehicle.slug !== 'custom-platform-x1') {
      list.push(`/cars/${vehicle.slug}.webp`);
    }
    if (vehicle.slug && vehicle.slug !== 'custom-platform-x1') {
      list.push(
        `/cars/tata-${vehicle.slug}.webp`,
        `/cars/${vehicle.slug}.png`,
        `/cars/${vehicle.slug}.jpg`,
      );
    }
    return Array.from(new Set(list));
  }, [anglePath, hasPrimaryAsset, manifest, vehicle.slug]);

  const [attemptIdx, setAttemptIdx] = useState(0);
  const [exhausted, setExhausted] = useState(!anglePath && !hasPrimaryAsset);

  useEffect(() => {
    setAttemptIdx(0);
    setExhausted(!anglePath && !hasPrimaryAsset);
  }, [anglePath, hasPrimaryAsset, vehicle.slug]);

  const activeSrc = candidates[attemptIdx];

  if (exhausted || !activeSrc) {
    return (
      <div
        className={`w-full h-full bg-[#121215] flex flex-col justify-between p-3 relative overflow-hidden ${className}`}
        style={viewTransitionName ? { viewTransitionName } : undefined}
        role="img"
        aria-label={`${vehicle.oemName} ${vehicle.name} engineering specification plate`}
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(229,169,60,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,169,60,0.08) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative flex items-center justify-between gap-2 text-[10px] font-mono tracking-wider uppercase text-[#E5A93C]">
          <span className="truncate">{vehicle.oemName}</span>
          <span className="text-[#71717A] shrink-0">SPEC PLATE</span>
        </div>

        <div className="relative my-auto py-1">
          <div
            className={`font-display font-semibold text-[#F5F5F7] tracking-tight leading-tight ${
              compact ? 'text-sm' : 'text-base'
            }`}
          >
            {vehicle.name}
          </div>
          <div className="text-[10.5px] text-[#A1A1AA] truncate mt-0.5">
            {vehicle.segmentDetail}
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-2 border-t border-[#252528] pt-1.5 font-mono text-[10px] tabular-nums text-[#71717A]">
          <span className="truncate">{vehicle.powertrain.split(' ')[0]}</span>
          <span className="text-[#E5A93C] shrink-0">
            ₹{vehicle.startingExShowroomLakhs.toFixed(2)}L
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#121215] flex items-center justify-center relative overflow-hidden ${className}`}
      style={viewTransitionName ? { viewTransitionName } : undefined}
    >
      <img
        key={activeSrc}
        src={activeSrc}
        alt={`${vehicle.oemName} ${vehicle.name} — ${vehicle.segmentDetail}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => {
          if (attemptIdx + 1 < candidates.length) {
            setAttemptIdx((i) => i + 1);
          } else {
            setExhausted(true);
          }
        }}
        className="w-full h-full object-contain transition-transform duration-500 ease-out animate-frame-fade"
      />
    </div>
  );
};

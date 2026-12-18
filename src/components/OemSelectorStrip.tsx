import React from 'react';
import { Search, X } from 'lucide-react';
import { OEM_TABS, OEM_TIERS, SEGMENT_FILTERS } from '../data/vehicles';
import { soundEngine } from '../lib/sound';
import {
  OEMId,
  OemTierId,
  PowertrainType,
  SegmentFilterId,
  VehicleBodyType,
  VehicleCategorySegment,
  VehicleModel,
} from '../types/automotive';
import { VehicleImage } from './VehicleImage';

interface OemSelectorStripProps {
  activeOemTier: OemTierId;
  onSelectOemTier: (tier: OemTierId) => void;
  activeOem: OEMId;
  onSelectOem: (oem: OEMId) => void;
  vehiclesForOem: VehicleModel[];
  allOemVehicleCount: number;
  activeSegmentFilter: SegmentFilterId;
  onSelectSegmentFilter: (segment: SegmentFilterId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeVehicleId: string;
  onSelectVehicle: (vehicleId: string) => void;
  customVehicle: VehicleModel;
  onUpdateCustomVehicle: (updated: VehicleModel) => void;
}

const BODY_TYPES: Array<{ id: VehicleBodyType; label: string; segment: VehicleCategorySegment }> = [
  { id: 'hatchback', label: 'Hatchback', segment: 'Hatchback' },
  { id: 'sedan', label: 'Sedan', segment: 'Sedan' },
  { id: 'micro-suv', label: 'Micro-SUV', segment: 'Micro & Compact SUV' },
  { id: 'compact-suv', label: 'Compact SUV', segment: 'Micro & Compact SUV' },
  { id: 'coupe-suv', label: 'Coupe SUV', segment: 'Mid-Size & Coupe SUV' },
  { id: 'mid-suv', label: 'Mid-SUV', segment: 'Mid-Size & Coupe SUV' },
  { id: 'three-row-suv', label: '3-Row SUV', segment: '3-Row SUV & MPV' },
  { id: 'mpv', label: 'MPV', segment: '3-Row SUV & MPV' },
  { id: 'ev-suv', label: 'Born-Electric SUV', segment: 'Electric / EV' },
  { id: 'roadster', label: 'Electric Roadster', segment: 'Electric / EV' },
];

const POWERTRAINS: PowertrainType[] = [
  'ICE (Petrol/Diesel)',
  'Strong Hybrid / ICE',
  'BEV (Born-Electric)',
  'Multi-Energy (ICE/EV)',
  'PHEV / Strong Hybrid',
];

export const OemSelectorStrip: React.FC<OemSelectorStripProps> = ({
  activeOemTier,
  onSelectOemTier,
  activeOem,
  onSelectOem,
  vehiclesForOem,
  allOemVehicleCount,
  activeSegmentFilter,
  onSelectSegmentFilter,
  searchQuery,
  onSearchChange,
  activeVehicleId,
  onSelectVehicle,
  customVehicle,
  onUpdateCustomVehicle,
}) => {
  const visibleOemTabs = React.useMemo(
    () =>
      OEM_TABS.filter(
        (oem) =>
          oem.id === 'custom' ||
          activeOemTier === 'all' ||
          oem.tier === activeOemTier
      ),
    [activeOemTier]
  );

  return (
    <section
      aria-label="OEM and Vehicle Selector Strip"
      className="border-b border-[#252528] bg-[#101012]"
    >
      {/* Row 0: OEM Tier Filter Bar */}
      <div className="px-4 lg:px-6 pt-2.5 pb-2 border-b border-[#252528]/70 bg-[#0C0C0E] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="OEM Tier Filter">
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#71717A] mr-2 shrink-0">
            OEM Tier
          </span>
          {OEM_TIERS.map((tier) => {
            const isTierActive = activeOemTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={isTierActive}
                onClick={() => {
                  soundEngine.play('tick');
                  onSelectOemTier(tier.id);
                }}
                className={`px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 rounded-sm border transition-colors ${
                  isTierActive
                    ? 'bg-[#151518] text-[#E5A93C] border-[#E5A93C]/80'
                    : 'bg-transparent text-[#A1A1AA] border-transparent hover:text-[#F5F5F7] hover:bg-[#151518]/60'
                }`}
              >
                {tier.label}
              </button>
            );
          })}
        </div>
        <div className="text-[11px] font-mono tabular-nums text-[#71717A] whitespace-nowrap shrink-0">
          {activeOem === 'custom'
            ? 'Custom Program Parameterization'
            : `${vehiclesForOem.length} of ${allOemVehicleCount} Models · Baseline Reference`}
        </div>
      </div>

      {/* Row 1: Filtered OEM Brand Tabs */}
      <div className="px-4 lg:px-6 py-2 border-b border-[#252528] flex items-center gap-1 overflow-x-auto" role="tablist" aria-label="OEM Brands">
        {visibleOemTabs.map((oem) => {
          const isActive = activeOem === oem.id;
          return (
            <button
              key={oem.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                soundEngine.play('activate');
                onSelectOem(oem.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 rounded-sm border transition-colors ${
                isActive
                  ? 'bg-[#151518] text-[#F5F5F7] border-[#E5A93C]'
                  : 'bg-transparent text-[#A1A1AA] border-transparent hover:text-[#F5F5F7] hover:bg-[#151518]/70'
              }`}
            >
              {oem.name}
            </button>
          );
        })}
      </div>

      {/* Row 2: Segment Filter Bar + Quick Search */}
      {activeOem !== 'custom' && (
        <div className="px-4 lg:px-6 py-2 border-b border-[#252528] bg-[#080809] flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div
            className="flex items-center gap-1 overflow-x-auto"
            role="group"
            aria-label="Vehicle Segment Filter"
          >
            {SEGMENT_FILTERS.map((seg) => {
              const isSegActive = activeSegmentFilter === seg.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  aria-pressed={isSegActive}
                  onClick={() => {
                    soundEngine.play('tick');
                    onSelectSegmentFilter(seg.id);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 rounded-sm border transition-colors ${
                    isSegActive
                      ? 'bg-[#151518] text-[#E5A93C] border-[#E5A93C]/70'
                      : 'bg-transparent text-[#A1A1AA] border-transparent hover:text-[#F5F5F7] hover:bg-[#151518]/60'
                  }`}
                >
                  {seg.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search
              className="w-3.5 h-3.5 text-[#71717A] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search model name..."
              aria-label="Search vehicles in brand lineup"
              className="w-full bg-[#151518] border border-[#252528] rounded-sm pl-8 pr-7 py-1 text-xs text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#E5A93C]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear model search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#F5F5F7]"
              >
                <X className="w-3 h-3" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Row 3: Horizontal Model Photo Gallery OR Custom Vehicle Editor */}
      {activeOem === 'custom' ? (
        <div className="px-4 lg:px-6 py-3 bg-[#080809] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3 items-end">
          <div className="space-y-1">
            <label htmlFor="custom-name" className="block text-[11px] font-medium text-[#A1A1AA]">
              Model Name
            </label>
            <input
              id="custom-name"
              type="text"
              value={customVehicle.name}
              onChange={(e) =>
                onUpdateCustomVehicle({ ...customVehicle, name: e.target.value })
              }
              className="w-full bg-[#151518] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="custom-body" className="block text-[11px] font-medium text-[#A1A1AA]">
              Body Style / Segment
            </label>
            <select
              id="custom-body"
              value={customVehicle.bodyType}
              onChange={(e) => {
                const bt = e.target.value as VehicleBodyType;
                const found = BODY_TYPES.find((b) => b.id === bt);
                onUpdateCustomVehicle({
                  ...customVehicle,
                  bodyType: bt,
                  segment: found ? found.segment : customVehicle.segment,
                  segmentDetail: found ? found.label : customVehicle.segmentDetail,
                });
              }}
              className="w-full bg-[#151518] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            >
              {BODY_TYPES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label} ({b.segment})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="custom-powertrain" className="block text-[11px] font-medium text-[#A1A1AA]">
              Powertrain
            </label>
            <select
              id="custom-powertrain"
              value={customVehicle.powertrain}
              onChange={(e) =>
                onUpdateCustomVehicle({
                  ...customVehicle,
                  powertrain: e.target.value as PowertrainType,
                })
              }
              className="w-full bg-[#151518] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            >
              {POWERTRAINS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="custom-price" className="block text-[11px] font-medium text-[#A1A1AA]">
              Starting Ex-Showroom (₹ Lakhs)
            </label>
            <input
              id="custom-price"
              type="number"
              min={3}
              max={250}
              step={0.1}
              value={customVehicle.startingExShowroomLakhs}
              onChange={(e) => {
                const val = parseFloat(e.target.value) || 10;
                onUpdateCustomVehicle({
                  ...customVehicle,
                  startingExShowroomLakhs: val,
                  profitPoolDefaults: {
                    ...customVehicle.profitPoolDefaults,
                    exFactoryAspLakhs: Number((val * 0.96).toFixed(2)),
                  },
                });
              }}
              className="w-full bg-[#151518] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="custom-vol" className="block text-[11px] font-medium text-[#A1A1AA]">
              Baseline Monthly Volume
            </label>
            <input
              id="custom-vol"
              type="number"
              min={10}
              max={30000}
              step={50}
              value={customVehicle.profitPoolDefaults.monthlyVolume}
              onChange={(e) => {
                const vol = parseInt(e.target.value, 10) || 1000;
                onUpdateCustomVehicle({
                  ...customVehicle,
                  profitPoolDefaults: {
                    ...customVehicle.profitPoolDefaults,
                    monthlyVolume: vol,
                  },
                });
              }}
              className="w-full bg-[#151518] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            />
          </div>
        </div>
      ) : vehiclesForOem.length === 0 ? (
        <div className="px-4 lg:px-6 py-6 bg-[#080809] flex items-center justify-between gap-4">
          <p className="text-xs text-[#A1A1AA]">
            No models match the active segment filter or search query.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectSegmentFilter('all');
              onSearchChange('');
            }}
            className="px-3 py-1.5 text-xs font-medium text-[#E5A93C] bg-[#151518] border border-[#252528] rounded-sm hover:border-[#E5A93C]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="px-4 lg:px-6 py-3 flex items-stretch gap-3 overflow-x-auto bg-[#080809]">
          {vehiclesForOem.map((vehicle) => {
            const isSelected = vehicle.id === activeVehicleId;
            return (
              <button
                key={vehicle.id}
                type="button"
                onClick={() => {
                  soundEngine.play('activate');
                  onSelectVehicle(vehicle.id);
                }}
                aria-pressed={isSelected}
                className={`group w-[210px] shrink-0 text-left rounded-sm border transition-colors overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E5A93C] ${
                  isSelected
                    ? 'bg-[#151518] border-[#E5A93C]'
                    : 'bg-[#101012] border-[#252528] hover:border-[#52525B] hover:bg-[#151518]/70'
                }`}
              >
                <div className="aspect-video w-full border-b border-[#252528] overflow-hidden bg-[#121215]">
                  <VehicleImage vehicle={vehicle} compact />
                </div>
                <div className="px-2.5 py-2 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F5F5F7] truncate">
                      {vehicle.name}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#E5A93C] shrink-0">
                      ₹{vehicle.startingExShowroomLakhs.toFixed(2)}L
                    </span>
                  </div>
                  <div className="text-[11px] text-[#A1A1AA] truncate">
                    {vehicle.segmentDetail} · {vehicle.powertrain.split(' ')[0]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};

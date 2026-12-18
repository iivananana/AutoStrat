import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { OEM_TABS, OEM_TIERS, SEGMENT_FILTERS, VEHICLE_CATALOG } from '../data/vehicles';
import { usePreferences } from '../contexts/PreferencesContext';
import { formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { calculateProfitPool } from '../utils/calculations';
import { VehicleImage } from '../components/VehicleImage';
import { OEMId, OemTierId, SegmentFilterId } from '../types/automotive';

interface VehiclesDirectoryPageProps {
  onSelectForWorkbench: (vehicleId: string) => void;
}

export const VehiclesDirectoryPage: React.FC<VehiclesDirectoryPageProps> = ({
  onSelectForWorkbench,
}) => {
  const { numberFormat } = usePreferences();
  const [tierFilter, setTierFilter] = useState<OemTierId>('all');
  const [oemFilter, setOemFilter] = useState<'all' | Exclude<OEMId, 'custom'>>('all');
  const [segmentFilter, setSegmentFilter] = useState<SegmentFilterId>('all');
  const [powertrainFilter, setPowertrainFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'volume-desc' | 'margin-desc'>('price-asc');
  const [query, setQuery] = useState('');

  const tierOemIds = useMemo(() => {
    return new Set(
      OEM_TABS.filter((o) => o.id !== 'custom' && (tierFilter === 'all' || o.tier === tierFilter)).map(
        (o) => o.id
      )
    );
  }, [tierFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = VEHICLE_CATALOG.filter((v) => {
      if (tierFilter !== 'all' && !tierOemIds.has(v.oemId)) return false;
      if (oemFilter !== 'all' && v.oemId !== oemFilter) return false;
      if (segmentFilter !== 'all' && v.segment !== segmentFilter) return false;
      if (powertrainFilter === 'ev' && !v.powertrain.includes('BEV')) return false;
      if (powertrainFilter === 'hybrid' && !v.powertrain.includes('Hybrid')) return false;
      if (powertrainFilter === 'ice' && (v.powertrain.includes('BEV') || v.powertrain.includes('Hybrid'))) return false;
      if (
        q &&
        !v.name.toLowerCase().includes(q) &&
        !v.oemName.toLowerCase().includes(q) &&
        !v.segmentDetail.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.startingExShowroomLakhs - b.startingExShowroomLakhs;
      if (sortBy === 'price-desc') return b.startingExShowroomLakhs - a.startingExShowroomLakhs;
      if (sortBy === 'volume-desc')
        return b.profitPoolDefaults.monthlyVolume - a.profitPoolDefaults.monthlyVolume;
      const mA = calculateProfitPool(a.profitPoolDefaults).ebitdaMarginPct;
      const mB = calculateProfitPool(b.profitPoolDefaults).ebitdaMarginPct;
      return mB - mA;
    });
  }, [tierFilter, tierOemIds, oemFilter, segmentFilter, powertrainFilter, sortBy, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#252528] pb-4">
        <div>
          <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
            Digital Automotive Showroom
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
            177-Model Intelligence Directory
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Inspect OEM studio photography, dimensional architecture, and baseline economics across 19 manufacturers.
          </p>
        </div>

        <div className="font-mono text-xs tabular-nums text-[#A1A1AA] shrink-0">
          Showing <span className="text-[#F5F5F7] font-semibold">{filtered.length}</span> of {VEHICLE_CATALOG.length} vehicles
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5 space-y-3">
        {/* OEM Tier Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[#252528]/70">
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#71717A] mr-1">
            OEM Tier
          </span>
          {OEM_TIERS.map((tier) => {
            const active = tierFilter === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  soundEngine.play('tick');
                  setTierFilter(tier.id);
                  if (tier.id !== 'all') {
                    const meta = OEM_TABS.find((o) => o.id === oemFilter);
                    if (oemFilter !== 'all' && (!meta || meta.tier !== tier.id)) {
                      setOemFilter('all');
                    }
                  }
                }}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-sm border whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#151518] border-[#E5A93C] text-[#E5A93C]'
                    : 'border-transparent text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {tier.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.play('tick');
              setOemFilter('all');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm border whitespace-nowrap shrink-0 ${
              oemFilter === 'all'
                ? 'bg-[#151518] border-[#E5A93C] text-[#F5F5F7]'
                : 'border-transparent text-[#A1A1AA] hover:text-[#F5F5F7]'
            }`}
          >
            {tierFilter === 'all'
              ? `All OEMs (${VEHICLE_CATALOG.length})`
              : `All in Tier (${VEHICLE_CATALOG.filter((v) => tierOemIds.has(v.oemId)).length})`}
          </button>
          {OEM_TABS.filter((o) => o.id !== 'custom' && (tierFilter === 'all' || o.tier === tierFilter)).map((oem) => {
            const active = oemFilter === oem.id;
            return (
              <button
                key={oem.id}
                type="button"
                onClick={() => {
                  soundEngine.play('tick');
                  setOemFilter(oem.id as Exclude<OEMId, 'custom'>);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm border whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#151518] border-[#E5A93C] text-[#F5F5F7]'
                    : 'border-transparent text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {oem.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 pt-2 border-t border-[#252528] items-center">
          <div className="md:col-span-4 relative">
            <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-2.5 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search model, OEM, or segment..."
              aria-label="Search vehicle directory"
              className="w-full bg-[#151518] border border-[#252528] rounded-sm pl-8 pr-7 py-1.5 text-xs text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#E5A93C]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#F5F5F7]"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by segment"
              value={segmentFilter}
              onChange={(e) => setSegmentFilter(e.target.value as SegmentFilterId)}
              className="w-full bg-[#151518] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            >
              {SEGMENT_FILTERS.map((s) => (
                <option key={s.id} value={s.id}>
                  Segment: {s.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by powertrain"
              value={powertrainFilter}
              onChange={(e) => setPowertrainFilter(e.target.value)}
              className="w-full bg-[#151518] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            >
              <option value="all">Powertrain: All</option>
              <option value="ev">BEV / Electric</option>
              <option value="hybrid">Strong Hybrid / PHEV</option>
              <option value="ice">ICE / Multi-Energy</option>
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#71717A] shrink-0" strokeWidth={1.5} />
            <select
              aria-label="Sort vehicles"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="w-full bg-[#151518] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            >
              <option value="price-asc">Sort: Ex-Showroom Low to High</option>
              <option value="price-desc">Sort: Ex-Showroom High to Low</option>
              <option value="volume-desc">Sort: Monthly Volume High to Low</option>
              <option value="margin-desc">Sort: Baseline EBITDA Margin</option>
            </select>
          </div>
        </div>
      </div>

      {/* Showroom Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-10 text-center space-y-3">
          <p className="text-sm text-[#A1A1AA]">No vehicles match your selected filters.</p>
          <button
            type="button"
            onClick={() => {
              setTierFilter('all');
              setOemFilter('all');
              setSegmentFilter('all');
              setPowertrainFilter('all');
              setQuery('');
            }}
            className="px-4 py-1.5 text-xs font-medium bg-[#151518] border border-[#252528] rounded-sm text-[#E5A93C] hover:border-[#E5A93C]"
          >
            Reset Directory Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((v) => {
            const pp = calculateProfitPool(v.profitPoolDefaults);
            return (
              <div
                key={v.id}
                className="group bg-[#101012] border border-[#252528] rounded-sm overflow-hidden hover:border-[#E5A93C]/80 transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.play('activate');
                    navigate(`/app/vehicles/${v.slug}`);
                  }}
                  className="text-left focus:outline-none"
                >
                  <div className="aspect-video w-full bg-[#121215] border-b border-[#252528] overflow-hidden">
                    <VehicleImage
                      vehicle={v}
                      viewTransitionName={`vehicle-hero-${v.slug}`}
                      className="group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-[10.5px] font-mono text-[#71717A] uppercase">
                      {v.oemName} · {v.segmentDetail}
                    </div>
                    <div className="flex items-baseline justify-between gap-2 mt-0.5">
                      <button
                        type="button"
                        onClick={() => navigate(`/app/vehicles/${v.slug}`)}
                        className="font-display text-base font-semibold text-[#F5F5F7] hover:text-[#E5A93C] truncate text-left"
                      >
                        {v.name}
                      </button>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#E5A93C] shrink-0">
                        {formatLakhs(v.startingExShowroomLakhs, numberFormat)}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#A1A1AA] mt-1 truncate">
                      {v.powertrain}
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[#252528] flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                    <span className="text-[#A1A1AA]">
                      EBITDA{' '}
                      <span className={pp.ebitdaMarginPct >= 10 ? 'text-[#10B981]' : 'text-[#E5A93C]'}>
                        {pp.ebitdaMarginPct.toFixed(1)}%
                      </span>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.play('activate');
                          onSelectForWorkbench(v.id);
                          navigate('/app/unit-economics');
                        }}
                        className="text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors"
                      >
                        Simulate
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.play('activate');
                          navigate(`/app/vehicles/${v.slug}`);
                        }}
                        className="inline-flex items-center gap-0.5 text-[#E5A93C] hover:text-[#F0BC52]"
                      >
                        <span>Detail</span>
                        <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BarChart3, Search } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { usePreferences } from '../contexts/PreferencesContext';
import { VEHICLE_CATALOG } from '../data/vehicles';
import { formatCrores, formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { VehicleCategorySegment } from '../types/automotive';
import { calculateProfitPool } from '../utils/calculations';
import {
  computePriceBandDensity,
  computeSegmentSummaries,
  PriceBandDensity,
} from '../utils/portfolioAnalytics';

interface MarketSegmentsPageProps {
  onSelectVehicleForWorkbench: (vehicleId: string) => void;
}

export const MarketSegmentsPage: React.FC<MarketSegmentsPageProps> = ({
  onSelectVehicleForWorkbench,
}) => {
  const { numberFormat } = usePreferences();
  const [selectedSegment, setSelectedSegment] = useState<VehicleCategorySegment | 'all'>('all');
  const [selectedBand, setSelectedBand] = useState<PriceBandDensity['bandId'] | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const segments = useMemo(() => computeSegmentSummaries(VEHICLE_CATALOG), []);
  const priceBands = useMemo(() => computePriceBandDensity(VEHICLE_CATALOG), []);

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VEHICLE_CATALOG.filter((v) => {
      if (selectedSegment !== 'all' && v.segment !== selectedSegment) return false;
      if (selectedBand !== 'all') {
        const p = v.startingExShowroomLakhs;
        if (selectedBand === 'sub-10l' && p >= 10) return false;
        if (selectedBand === '10l-20l' && (p < 10 || p >= 20)) return false;
        if (selectedBand === '20l-45l' && (p < 20 || p >= 45)) return false;
        if (selectedBand === '45l-1cr' && (p < 45 || p >= 100)) return false;
        if (selectedBand === 'above-1cr' && p < 100) return false;
      }
      if (q) {
        return (
          v.name.toLowerCase().includes(q) ||
          v.oemName.toLowerCase().includes(q) ||
          v.powertrain.toLowerCase().includes(q)
        );
      }
      return true;
    })
      .map((v) => ({
        vehicle: v,
        profit: calculateProfitPool(v.profitPoolDefaults),
      }))
      .sort((a, b) => b.profit.ebitdaCr - a.profit.ebitdaCr);
  }, [selectedSegment, selectedBand, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="border-b border-[#252528] pb-4">
        <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
          Segment White-Space &amp; Profit Pools
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
          Segment &amp; Price-Band Portfolio Explorer
        </h1>
        <p className="text-xs text-[#A1A1AA] mt-1">
          Analyze crowd density, EBITDA concentration, and EV penetration across all 6 passenger vehicle segments and 5 Indian showroom price ladders.
        </p>
      </div>

      {/* 6-Segment Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {segments.map((seg) => {
          const active = selectedSegment === seg.segment;
          return (
            <button
              key={seg.segment}
              type="button"
              onClick={() => {
                soundEngine.play('tick');
                setSelectedSegment(active ? 'all' : seg.segment);
              }}
              className={`text-left bg-[#101012] border rounded-sm p-4 transition-colors space-y-3 ${
                active ? 'border-[#E5A93C] bg-[#151518]' : 'border-[#252528] hover:border-[#E5A93C]/60'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-display text-base font-semibold text-[#F5F5F7]">
                    {seg.segment}
                  </div>
                  <div className="text-[11px] font-mono text-[#71717A] mt-0.5">
                    {seg.modelCount} Models · {seg.oemCount} OEMs · {seg.evCount} BEVs
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#E5A93C] tabular-nums">
                  {seg.avgEbitdaMarginPct.toFixed(1)}% Margin
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#252528] font-mono text-xs tabular-nums">
                <div>
                  <div className="text-[10px] text-[#71717A] uppercase">Qtr EBITDA</div>
                  <div className="text-[#10B981] font-semibold mt-0.5">
                    {formatCrores(seg.quarterlyEbitdaCr, numberFormat)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#71717A] uppercase">Qtr Vol</div>
                  <div className="text-[#F5F5F7] mt-0.5">
                    {seg.quarterlyVolume.toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#71717A] uppercase">Avg Sticker</div>
                  <div className="text-[#F5F5F7] mt-0.5">
                    {formatLakhs(seg.avgPriceLakhs, numberFormat)}
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-[#A1A1AA] flex items-center justify-between gap-2">
                <span className="truncate">
                  Profit Leader:{' '}
                  <span className="text-[#F5F5F7] font-medium">
                    {seg.topModel.oemName} {seg.topModel.name}
                  </span>
                </span>
                <span className="font-mono text-[#E5A93C] shrink-0">
                  {formatCrores(seg.topModel.ebitdaCr, numberFormat)}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Price-Band Density Chart + Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
                Quarterly EBITDA Pool by Price Ladder (₹ Cr)
              </h2>
              <p className="text-[11px] text-[#71717A]">
                Mass-market volume under ₹20L vs premium CBU/CKD margin bands
              </p>
            </div>
            <BarChart3 className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priceBands} margin={{ top: 8, right: 12, left: -8, bottom: 8 }}>
                <CartesianGrid stroke="#252528" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#252528' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#71717A', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#151518',
                    border: '1px solid #252528',
                    fontSize: '12px',
                    color: '#F5F5F7',
                    fontFamily: 'JetBrains Mono',
                  }}
                />
                <Bar
                  dataKey="quarterlyEbitdaCr"
                  name="Quarterly EBITDA (Cr)"
                  fill="#E5A93C"
                  radius={[2, 2, 0, 0]}
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-3">
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
            Filter by Price Band ({selectedBand === 'all' ? 'All Bands' : selectedBand})
          </h2>
          <div className="space-y-2">
            {priceBands.map((band) => {
              const active = selectedBand === band.bandId;
              return (
                <button
                  key={band.bandId}
                  type="button"
                  onClick={() => {
                    soundEngine.play('tick');
                    setSelectedBand(active ? 'all' : band.bandId);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-sm border flex items-center justify-between gap-2 text-xs transition-colors ${
                    active
                      ? 'bg-[#151518] border-[#E5A93C] text-[#F5F5F7]'
                      : 'bg-[#080809] border-[#252528] text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  <div>
                    <div className="font-medium text-[#F5F5F7]">{band.label}</div>
                    <div className="text-[10.5px] font-mono text-[#71717A]">
                      {band.modelCount} models ({band.evCount} BEVs)
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <div className="text-[#E5A93C] font-semibold">
                      {formatCrores(band.quarterlyEbitdaCr, numberFormat)}
                    </div>
                    <div className="text-[10.5px] text-[#10B981]">{band.avgMarginPct.toFixed(1)}% margin</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filtered White-Space Ledger */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm overflow-hidden">
        <div className="p-4 border-b border-[#252528] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
              Active Pool Models ({filteredModels.length} of {VEHICLE_CATALOG.length})
            </h2>
            <div className="text-[11px] font-mono text-[#71717A] mt-0.5">
              Segment: {selectedSegment === 'all' ? 'All' : selectedSegment} · Price Band:{' '}
              {selectedBand === 'all' ? 'All' : selectedBand}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(selectedSegment !== 'all' || selectedBand !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSegment('all');
                  setSelectedBand('all');
                  setSearchQuery('');
                }}
                className="px-2.5 py-1.5 text-xs bg-[#151518] border border-[#252528] rounded-sm text-[#E5A93C] hover:border-[#E5A93C]"
              >
                Reset Filters
              </button>
            )}
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-[#71717A] absolute left-2.5 top-1/2 -translate-y-1/2"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search OEM or model..."
                className="bg-[#080809] border border-[#252528] rounded-sm pl-8 pr-3 py-1.5 text-xs text-[#F5F5F7] placeholder-[#71717A] focus:outline-none focus:border-[#E5A93C]"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-[#252528] text-[10.5px] font-mono uppercase tracking-wider text-[#71717A]">
                <th className="p-3">Model</th>
                <th className="p-3">Segment</th>
                <th className="p-3">Powertrain</th>
                <th className="p-3 text-right">Ex-Showroom</th>
                <th className="p-3 text-right">Qtr Volume</th>
                <th className="p-3 text-right">Qtr EBITDA</th>
                <th className="p-3 text-right">Margin %</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252528] text-xs font-mono tabular-nums">
              {filteredModels.map(({ vehicle, profit }) => (
                <tr key={vehicle.id} className="hover:bg-[#151518]/60">
                  <td className="p-3 font-sans">
                    <button
                      type="button"
                      onClick={() => navigate(`/app/vehicles/${vehicle.slug}`)}
                      className="text-left hover:text-[#E5A93C]"
                    >
                      <div className="font-medium text-[#F5F5F7]">{vehicle.name}</div>
                      <div className="text-[10.5px] font-mono text-[#71717A]">{vehicle.oemName}</div>
                    </button>
                  </td>
                  <td className="p-3 font-sans text-[#A1A1AA]">{vehicle.segmentDetail}</td>
                  <td className="p-3 font-sans text-[#A1A1AA]">{vehicle.powertrain}</td>
                  <td className="p-3 text-right text-[#E5A93C]">
                    {formatLakhs(vehicle.startingExShowroomLakhs, numberFormat)}
                  </td>
                  <td className="p-3 text-right text-[#F5F5F7]">
                    {profit.quarterlyVolume.toLocaleString('en-IN')}
                  </td>
                  <td
                    className={`p-3 text-right font-semibold ${
                      profit.ebitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    {formatCrores(profit.ebitdaCr, numberFormat)}
                  </td>
                  <td className="p-3 text-right text-[#F5F5F7]">
                    {profit.ebitdaMarginPct.toFixed(1)}%
                  </td>
                  <td className="p-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.play('activate');
                        onSelectVehicleForWorkbench(vehicle.id);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#151518] border border-[#252528] rounded-sm text-[11px] font-sans font-medium text-[#E5A93C] hover:border-[#E5A93C]"
                    >
                      <span>Load</span>
                      <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

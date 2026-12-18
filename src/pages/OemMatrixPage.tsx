import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Building2, Layers, TrendingUp } from 'lucide-react';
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
import { OEM_TIERS, VEHICLE_CATALOG } from '../data/vehicles';
import { formatCrores, formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { OEMId, OemTierId } from '../types/automotive';
import { computeOemPortfolioSummaries, OemPortfolioSummary } from '../utils/portfolioAnalytics';
import { VehicleImage } from '../components/VehicleImage';

interface OemMatrixPageProps {
  onSelectVehicleForWorkbench: (vehicleId: string) => void;
}

type SortKey = 'ebitda' | 'revenue' | 'margin' | 'models' | 'localization' | 'asp';

const TIER_BADGE_LABELS: Record<Exclude<OemTierId, 'all'>, string> = {
  core: 'Core Volume',
  challenger: 'Global / Challenger',
  luxury: 'EV & Luxury',
};

export const OemMatrixPage: React.FC<OemMatrixPageProps> = ({ onSelectVehicleForWorkbench }) => {
  const { numberFormat } = usePreferences();
  const [tierFilter, setTierFilter] = useState<OemTierId>('all');
  const [sortKey, setSortKey] = useState<SortKey>('ebitda');
  const [inspectedOemId, setInspectedOemId] = useState<Exclude<OEMId, 'custom'>>('maruti');

  const summaries = useMemo(() => {
    const raw = computeOemPortfolioSummaries(VEHICLE_CATALOG, tierFilter);
    return [...raw].sort((a, b) => {
      switch (sortKey) {
        case 'revenue':
          return b.quarterlyRevenueCr - a.quarterlyRevenueCr;
        case 'margin':
          return b.ebitdaMarginPct - a.ebitdaMarginPct;
        case 'models':
          return b.modelCount - a.modelCount;
        case 'localization':
          return b.avgLocalizationPct - a.avgLocalizationPct;
        case 'asp':
          return b.weightedAspLakhs - a.weightedAspLakhs;
        case 'ebitda':
        default:
          return b.quarterlyEbitdaCr - a.quarterlyEbitdaCr;
      }
    });
  }, [tierFilter, sortKey]);

  const totals = useMemo(() => {
    const models = summaries.reduce((acc, r) => acc + r.modelCount, 0);
    const volume = summaries.reduce((acc, r) => acc + r.quarterlyVolume, 0);
    const revenue = summaries.reduce((acc, r) => acc + r.quarterlyRevenueCr, 0);
    const ebitda = summaries.reduce((acc, r) => acc + r.quarterlyEbitdaCr, 0);
    const margin = revenue > 0 ? (ebitda / revenue) * 100 : 0;
    return { models, volume, revenue, ebitda, margin };
  }, [summaries]);

  const activeOemSummary: OemPortfolioSummary | undefined = useMemo(
    () => summaries.find((s) => s.oemId === inspectedOemId) ?? summaries[0],
    [summaries, inspectedOemId]
  );

  const inspectedModels = useMemo(() => {
    if (!activeOemSummary) return [];
    return VEHICLE_CATALOG.filter((v) => v.oemId === activeOemSummary.oemId).sort(
      (a, b) => a.startingExShowroomLakhs - b.startingExShowroomLakhs
    );
  }, [activeOemSummary]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#252528] pb-4">
        <div>
          <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
            Manufacturer Portfolio Intelligence
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
            19-OEM Profit Pool &amp; Localization Matrix
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Compare all 19 manufacturers across Core Volume, Challenger, and EV &amp; Luxury tiers on quarterly revenue, EBITDA margin, weighted ASP, and BOM localization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="oem-matrix-sort" className="text-[11px] font-mono uppercase text-[#71717A]">
            Rank By
          </label>
          <select
            id="oem-matrix-sort"
            value={sortKey}
            onChange={(e) => {
              soundEngine.play('tick');
              setSortKey(e.target.value as SortKey);
            }}
            className="bg-[#101012] border border-[#252528] rounded-sm px-3 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
          >
            <option value="ebitda">Quarterly EBITDA</option>
            <option value="revenue">Quarterly Revenue</option>
            <option value="margin">EBITDA Margin %</option>
            <option value="models">Model Count</option>
            <option value="localization">Avg Localization %</option>
            <option value="asp">Weighted Ex-Factory ASP</option>
          </select>
        </div>
      </div>

      {/* Tier Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="OEM Tier Filter">
        {OEM_TIERS.map((tier) => {
          const active = tierFilter === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                soundEngine.play('tick');
                setTierFilter(tier.id);
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                active
                  ? 'bg-[#151518] border-[#E5A93C] text-[#E5A93C]'
                  : 'bg-[#101012] border-[#252528] text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              {tier.label}
            </button>
          );
        })}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Manufacturers Active</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F5F5F7] mt-1">
            {summaries.length} OEMs
          </div>
          <div className="text-[11px] font-mono text-[#71717A] mt-0.5">
            {totals.models} India-spec models
          </div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Combined Qtr Volume</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F5F5F7] mt-1">
            {totals.volume.toLocaleString('en-IN')} u
          </div>
          <div className="text-[11px] font-mono text-[#71717A] mt-0.5">Baseline quarterly run-rate</div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Aggregate Qtr Revenue</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F5F5F7] mt-1">
            {formatCrores(totals.revenue, numberFormat)}
          </div>
          <div className="text-[11px] font-mono text-[#71717A] mt-0.5">Ex-factory realization pool</div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Aggregate Qtr EBITDA</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-1">
            {formatCrores(totals.ebitda, numberFormat)}
          </div>
          <div className="text-[11px] font-mono text-[#71717A] mt-0.5">Weighted before tax</div>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Portfolio EBITDA Margin</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-1">
            {totals.margin.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono text-[#71717A] mt-0.5">Tier weighted average</div>
        </div>
      </div>

      {/* OEM Comparison Chart */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-[#F5F5F7]">
              Quarterly EBITDA &amp; Margin Comparison ({summaries.length} OEMs)
            </h2>
            <p className="text-[11px] text-[#71717A]">
              Champagne Gold bars represent quarterly model-level EBITDA pool (₹ Cr)
            </p>
          </div>
          <span className="font-mono text-[11px] text-[#E5A93C]">Click any table row below to inspect brand lineup</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={summaries} margin={{ top: 8, right: 12, left: -8, bottom: 20 }}>
              <CartesianGrid stroke="#252528" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="shortCode"
                interval={0}
                angle={-30}
                textAnchor="end"
                height={46}
                tick={{ fill: '#A1A1AA', fontSize: 10.5, fontFamily: 'JetBrains Mono' }}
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

      {/* Institutional OEM Matrix Table */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm overflow-x-auto">
        <div className="px-4 py-3 border-b border-[#252528] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
            <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
              OEM Financial &amp; Powertrain Matrix
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#71717A]">
            Sorted by {sortKey.toUpperCase()}
          </span>
        </div>

        <table className="w-full text-left border-collapse min-w-[820px]">
          <thead>
            <tr className="border-b border-[#252528] text-[10.5px] font-mono uppercase tracking-wider text-[#71717A]">
              <th className="p-3">Manufacturer</th>
              <th className="p-3">Tier</th>
              <th className="p-3 text-right">Models (I/H/E)</th>
              <th className="p-3 text-right">Wtd ASP</th>
              <th className="p-3 text-right">Loc. %</th>
              <th className="p-3 text-right">Qtr Volume</th>
              <th className="p-3 text-right">Qtr Revenue</th>
              <th className="p-3 text-right">Qtr EBITDA</th>
              <th className="p-3 text-right">EBITDA %</th>
              <th className="p-3 text-right">Price Band</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#252528] text-xs font-mono tabular-nums">
            {summaries.map((row) => {
              const selected = activeOemSummary?.oemId === row.oemId;
              return (
                <tr
                  key={row.oemId}
                  onClick={() => {
                    soundEngine.play('tick');
                    setInspectedOemId(row.oemId);
                  }}
                  className={`cursor-pointer transition-colors ${
                    selected ? 'bg-[#151518]' : 'hover:bg-[#151518]/60'
                  }`}
                >
                  <td className="p-3 font-sans">
                    <div className="font-medium text-[#F5F5F7] flex items-center gap-2">
                      {selected && <span className="w-1.5 h-1.5 bg-[#E5A93C] shrink-0" />}
                      <span>{row.oemName}</span>
                    </div>
                    <div className="text-[10.5px] font-mono text-[#71717A]">{row.shortCode}</div>
                  </td>
                  <td className="p-3 font-sans text-[11px] text-[#A1A1AA]">
                    {TIER_BADGE_LABELS[row.tier]}
                  </td>
                  <td className="p-3 text-right text-[#F5F5F7]">
                    {row.modelCount}{' '}
                    <span className="text-[10.5px] text-[#71717A]">
                      ({row.iceCount}/{row.hybridCount}/{row.evCount})
                    </span>
                  </td>
                  <td className="p-3 text-right text-[#A1A1AA]">
                    {formatLakhs(row.weightedAspLakhs, numberFormat)}
                  </td>
                  <td className="p-3 text-right text-[#E5A93C]">{row.avgLocalizationPct.toFixed(1)}%</td>
                  <td className="p-3 text-right text-[#F5F5F7]">
                    {row.quarterlyVolume.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-right text-[#F5F5F7]">
                    {formatCrores(row.quarterlyRevenueCr, numberFormat)}
                  </td>
                  <td
                    className={`p-3 text-right font-semibold ${
                      row.quarterlyEbitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    {formatCrores(row.quarterlyEbitdaCr, numberFormat)}
                  </td>
                  <td className="p-3 text-right text-[#E5A93C] font-semibold">
                    {row.ebitdaMarginPct.toFixed(1)}%
                  </td>
                  <td className="p-3 text-right text-[#A1A1AA]">
                    {formatLakhs(row.entryPriceLakhs, numberFormat)} –{' '}
                    {formatLakhs(row.topPriceLakhs, numberFormat)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected OEM Model Drilldown */}
      {activeOemSummary && (
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#252528] pb-3">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#E5A93C]">
                Brand Lineup Drilldown · {activeOemSummary.shortCode}
              </div>
              <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
                {activeOemSummary.oemName} ({inspectedModels.length} Models)
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-[#A1A1AA]">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#E5A93C]" strokeWidth={1.5} />
                Loc Avg {activeOemSummary.avgLocalizationPct.toFixed(1)}%
              </span>
              <span className="inline-flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={1.5} />
                EV Share {activeOemSummary.volumeWeightedEvSharePct.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {inspectedModels.map((model) => (
              <div
                key={model.id}
                className="bg-[#080809] border border-[#252528] rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-video w-full bg-[#121215] border-b border-[#252528]">
                  <VehicleImage vehicle={model} compact />
                </div>
                <div className="p-3 space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-display text-sm font-semibold text-[#F5F5F7] truncate">
                      {model.name}
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#E5A93C] shrink-0">
                      {formatLakhs(model.startingExShowroomLakhs, numberFormat)}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#A1A1AA] truncate">
                    {model.segmentDetail} · {model.powertrain.split(' ')[0]}
                  </div>
                  <div className="pt-2 border-t border-[#252528] flex items-center justify-between gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => navigate(`/app/vehicles/${model.slug}`)}
                      className="text-[#A1A1AA] hover:text-[#F5F5F7]"
                    >
                      Spec Sheet
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.play('activate');
                        onSelectVehicleForWorkbench(model.id);
                      }}
                      className="inline-flex items-center gap-1 text-[#E5A93C] font-semibold hover:text-[#F0BC52]"
                    >
                      <span>Simulate</span>
                      <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { findAutoMatchedRivals } from '../../data/vehicles';
import {
  CompetitiveBenchmarkInputs,
  CompetitiveBenchmarkResult,
  VehicleModel,
} from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface CompetitiveBenchmarkWorkspaceProps {
  vehicle: VehicleModel;
  catalog: VehicleModel[];
  inputs: CompetitiveBenchmarkInputs;
  result: CompetitiveBenchmarkResult;
  onChange: (next: CompetitiveBenchmarkInputs) => void;
}

export const CompetitiveBenchmarkWorkspace: React.FC<CompetitiveBenchmarkWorkspaceProps> = ({
  vehicle,
  catalog,
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<CompetitiveBenchmarkInputs>) => onChange({ ...inputs, ...patch });
  const rivalOptions = catalog.filter((m) => m.id !== vehicle.id);

  const handleRivalChange = (slot: 0 | 1 | 2, nextId: string) => {
    const nextRivals: [string, string, string] = [...inputs.rivalIds] as [string, string, string];
    nextRivals[slot] = nextId;
    update({ rivalIds: nextRivals });
  };

  const handleAutoMatch = () => {
    update({ rivalIds: findAutoMatchedRivals(vehicle, catalog) });
  };

  const verdictColor =
    result.whiteSpaceVerdict === 'Value Leader'
      ? 'text-[#10B981]'
      : result.whiteSpaceVerdict === 'Margin Stretched'
        ? 'text-[#EF4444]'
        : 'text-[#E5A93C]';

  const priceDeltaPositive = result.pricePositionDeltaPct <= 0;
  const valueAdvPositive = result.valueAdvantagePts >= 0;

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Win-Rate Probability</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.winRateProbabilityPct >= 52 ? 'text-[#10B981]' : 'text-[#E5A93C]'
            }`}
          >
            {result.winRateProbabilityPct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Cross-shop conversion odds
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Weighted Value Score</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            {result.activePoint.valueScore.toFixed(1)} / 100
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Includes +{inputs.brandEquityBufferPct.toFixed(1)}% equity buffer
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Price vs. Rival Mean</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              priceDeltaPositive ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {result.pricePositionDeltaPct >= 0 ? '+' : ''}
            {result.pricePositionDeltaPct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Tolerance ±{inputs.priceGapTolerancePct.toFixed(1)}%
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Feature-Value Edge</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              valueAdvPositive ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {result.valueAdvantagePts >= 0 ? '+' : ''}
            {result.valueAdvantagePts.toFixed(1)} pts
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            vs. 3-rival mean score
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Positioning Verdict</div>
          <div className={`font-mono text-lg font-semibold mt-0.5 ${verdictColor}`}>
            {result.whiteSpaceVerdict}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Active sticker ₹{result.activePoint.priceLakhs.toFixed(2)}L
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Rival Set &amp; Feature-Value Weights
            </h3>
            <button
              type="button"
              onClick={handleAutoMatch}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#E5A93C] hover:text-[#F0BC52]"
            >
              <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
              <span>Auto-Match</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {[0, 1, 2].map((slot) => (
              <div key={slot} className="space-y-1">
                <label
                  htmlFor={`rival-select-${slot}`}
                  className="block text-[11px] text-[#A1A1AA]"
                >
                  Segment Rival #{slot + 1}
                </label>
                <select
                  id={`rival-select-${slot}`}
                  value={inputs.rivalIds[slot]}
                  onChange={(e) => handleRivalChange(slot as 0 | 1 | 2, e.target.value)}
                  className="w-full bg-[#09090B] border border-[#27272D] rounded-sm px-2.5 py-1.5 text-xs text-[#F4F4F5] focus:outline-none focus:border-[#E5A93C]"
                >
                  {rivalOptions.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.oemName} {m.name} (₹{m.startingExShowroomLakhs.toFixed(2)}L)
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="border-t border-[#27272D] pt-3 space-y-3.5">
            <SliderControl
              label="Price Gap Tolerance Band (%)"
              value={inputs.priceGapTolerancePct}
              min={0}
              max={25}
              step={0.5}
              displayValue={`±${inputs.priceGapTolerancePct.toFixed(1)}%`}
              subLabel="Showroom willingness-to-pay ceiling vs rivals"
              onChange={(v) => update({ priceGapTolerancePct: v })}
            />

            <SliderControl
              label="Safety & ADAS Weighting (%)"
              value={inputs.safetyAdasWeightPct}
              min={10}
              max={70}
              step={1}
              displayValue={`${inputs.safetyAdasWeightPct}%`}
              onChange={(v) => update({ safetyAdasWeightPct: v })}
            />

            <SliderControl
              label="Powertrain & Dynamics Weighting (%)"
              value={inputs.performanceWeightPct}
              min={10}
              max={70}
              step={1}
              displayValue={`${inputs.performanceWeightPct}%`}
              onChange={(v) => update({ performanceWeightPct: v })}
            />

            <SliderControl
              label="Cabin Tech & Connectivity Weight (%)"
              value={inputs.cabinTechWeightPct}
              min={10}
              max={70}
              step={1}
              displayValue={`${inputs.cabinTechWeightPct}%`}
              onChange={(v) => update({ cabinTechWeightPct: v })}
            />

            <SliderControl
              label="Brand Equity Buffer (%)"
              value={inputs.brandEquityBufferPct}
              min={-10}
              max={20}
              step={0.5}
              displayValue={`${inputs.brandEquityBufferPct >= 0 ? '+' : ''}${inputs.brandEquityBufferPct.toFixed(1)}%`}
              subLabel="Resale trust, network reach & badge pull"
              onChange={(v) => update({ brandEquityBufferPct: v })}
            />
          </div>
        </div>

        {/* Right Charts & Parity Table */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Price-vs-Value White-Space Positioning Matrix
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Ex-showroom price (₹ Lakhs) vs. weighted value score (/100); bubble size reflects monthly demand
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#E5A93C] inline-block rounded-full" />
                  {vehicle.name}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#A1A1AA] inline-block rounded-full" />
                  Segment Rivals
                </span>
              </div>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 12, right: 20, left: 0, bottom: 8 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" />
                  <XAxis
                    type="number"
                    dataKey="priceLakhs"
                    name="Price"
                    domain={['auto', 'auto']}
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    tickFormatter={(v) => `₹${Number(v).toFixed(0)}L`}
                  />
                  <YAxis
                    type="number"
                    dataKey="valueScore"
                    name="Value Score"
                    domain={[50, 100]}
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <ZAxis type="number" dataKey="monthlyVolume" range={[180, 950]} />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3', stroke: '#71717A' }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const pt = payload[0].payload as CompetitiveBenchmarkResult['activePoint'];
                      return (
                        <div className="bg-[#09090B] border border-[#27272D] rounded-sm p-2.5 font-mono text-[11px] text-[#F4F4F5] space-y-1">
                          <div className="font-sans font-semibold text-[#E5A93C]">
                            {pt.oemName} {pt.name} {pt.isActive ? '(Active)' : ''}
                          </div>
                          <div>Ex-Showroom: ₹{pt.priceLakhs.toFixed(2)} Lakhs</div>
                          <div>Value Score: {pt.valueScore.toFixed(1)} / 100</div>
                          <div>Run-Rate: {pt.monthlyVolume.toLocaleString('en-IN')} units/mo</div>
                        </div>
                      );
                    }}
                  />
                  <Scatter data={result.scatterSeries} isAnimationActive={false}>
                    {result.scatterSeries.map((entry) => (
                      <Cell
                        key={entry.id}
                        fill={entry.isActive ? '#E5A93C' : '#A1A1AA'}
                        fillOpacity={entry.isActive ? 0.92 : 0.72}
                        stroke={entry.isActive ? '#F4F4F5' : '#27272D'}
                        strokeWidth={entry.isActive ? 1.5 : 1}
                      />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Side-by-Side Spec &amp; Variant Parity Table
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Attribute-level parity scoring against cross-shopped competitors
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#E5A93C]">
                4-Model Set
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Model</th>
                    <th className="py-2 px-2 text-left font-medium">Powertrain</th>
                    <th className="py-2 px-2 text-right font-medium">Price</th>
                    <th className="py-2 px-2 text-right font-medium">Safety</th>
                    <th className="py-2 px-2 text-right font-medium">Perf</th>
                    <th className="py-2 px-2 text-right font-medium">Tech</th>
                    <th className="py-2 px-2 text-right font-medium">Value Score</th>
                    <th className="py-2 px-2 text-right font-medium">Vol / Mo</th>
                  </tr>
                </thead>
                <tbody>
                  {result.scatterSeries.map((row) => (
                    <tr
                      key={row.id}
                      className={`border-b border-[#27272D] last:border-b-0 ${
                        row.isActive ? 'bg-[#1B1B20]/70' : ''
                      }`}
                    >
                      <td className="py-2.5 px-2 text-left font-sans">
                        <div className={`font-medium ${row.isActive ? 'text-[#E5A93C]' : 'text-[#F4F4F5]'}`}>
                          {row.oemName} {row.name}
                        </div>
                        <div className="text-[10.5px] font-mono text-[#71717A]">
                          {row.lengthMm}mm · WB {row.wheelbaseMm}mm
                        </div>
                      </td>
                      <td className="py-2.5 px-2 text-left font-sans text-[#A1A1AA]">
                        {row.powertrain.split(' ')[0]}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#F4F4F5]">
                        ₹{row.priceLakhs.toFixed(2)}L
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">{row.safetyScore}</td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">{row.performanceScore}</td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">{row.cabinTechScore}</td>
                      <td
                        className={`py-2.5 px-2 text-right font-semibold ${
                          row.isActive ? 'text-[#E5A93C]' : 'text-[#10B981]'
                        }`}
                      >
                        {row.valueScore.toFixed(1)}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">
                        {row.monthlyVolume.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

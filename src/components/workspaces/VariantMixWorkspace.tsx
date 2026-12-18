import React from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { VariantMixInputs, VariantMixResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface VariantMixWorkspaceProps {
  inputs: VariantMixInputs;
  result: VariantMixResult;
  onChange: (next: VariantMixInputs) => void;
}

export const VariantMixWorkspace: React.FC<VariantMixWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<VariantMixInputs>) => onChange({ ...inputs, ...patch });

  const { basePct, midPct, topPct } = result.normalizedShares;
  const liftPositive = result.mixShiftMarginLiftBps >= 0;
  const contribPositive = result.monthlyContributionLiftCr >= 0;

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Weighted Ex-Showroom</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.weightedExShowroomLakhs.toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Feature Packs +₹{result.blendedPackRevenueLakhs.toFixed(2)}L
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Blended Gross Margin</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            {result.weightedGrossMarginPct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Trim &amp; pack weighted
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Mix-Shift Margin Lift</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              liftPositive ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {liftPositive ? '+' : ''}
            {result.mixShiftMarginLiftBps} bps
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            vs. Base Portfolio Margin
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Monthly GP Lift</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              contribPositive ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {contribPositive ? '+' : '-'}₹{Math.abs(result.monthlyContributionLiftCr).toFixed(2)} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Incremental contribution
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Normalized Trim Split</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            {basePct.toFixed(0)} / {midPct.toFixed(0)} / {topPct.toFixed(0)}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Entry · Mid · Top (%)
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Trim Allocation &amp; Feature Pack Take-Rates
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">Auto-Normalized</span>
          </div>

          <SliderControl
            label="Entry / Base Trim Demand Weight"
            value={inputs.baseTrimSharePct}
            min={5}
            max={80}
            step={1}
            displayValue={`${basePct.toFixed(1)}% norm`}
            subLabel={`Raw input weight: ${inputs.baseTrimSharePct}`}
            onChange={(v) => update({ baseTrimSharePct: v })}
          />

          <SliderControl
            label="Mid Volume Trim Demand Weight"
            value={inputs.midTrimSharePct}
            min={10}
            max={80}
            step={1}
            displayValue={`${midPct.toFixed(1)}% norm`}
            subLabel={`Raw input weight: ${inputs.midTrimSharePct}`}
            onChange={(v) => update({ midTrimSharePct: v })}
          />

          <SliderControl
            label="Top Flagship Trim Demand Weight"
            value={inputs.topTrimSharePct}
            min={5}
            max={80}
            step={1}
            displayValue={`${topPct.toFixed(1)}% norm`}
            subLabel={`Raw input weight: ${inputs.topTrimSharePct}`}
            onChange={(v) => update({ topTrimSharePct: v })}
          />

          <SliderControl
            label="Panoramic Sunroof & ADAS Pack Attach (%)"
            value={inputs.sunroofAdasPackTakeRatePct}
            min={0}
            max={100}
            step={1}
            displayValue={`${inputs.sunroofAdasPackTakeRatePct}%`}
            subLabel="High-margin optional hardware kit (~52% GM)"
            onChange={(v) => update({ sunroofAdasPackTakeRatePct: v })}
          />

          <SliderControl
            label="Connected Telematics & OTA Suite Attach (%)"
            value={inputs.connectedTechAttachPct}
            min={0}
            max={100}
            step={1}
            displayValue={`${inputs.connectedTechAttachPct}%`}
            subLabel="Software & telematics margin uplift"
            onChange={(v) => update({ connectedTechAttachPct: v })}
          />

          {/* Normalized Trim Bar */}
          <div className="pt-2 border-t border-[#27272D] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
              <span>Portfolio Mix Balance</span>
              <span>100.0%</span>
            </div>
            <div className="h-2.5 w-full bg-[#09090B] border border-[#27272D] rounded-[1px] overflow-hidden flex">
              <div
                style={{ width: `${basePct}%` }}
                className="bg-[#71717A] h-full transition-all duration-150"
                title={`Entry ${basePct}%`}
              />
              <div
                style={{ width: `${midPct}%` }}
                className="bg-[#A1A1AA] h-full transition-all duration-150"
                title={`Mid ${midPct}%`}
              />
              <div
                style={{ width: `${topPct}%` }}
                className="bg-[#E5A93C] h-full transition-all duration-150"
                title={`Top ${topPct}%`}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-[#71717A]">
              <span>Entry {basePct}%</span>
              <span>Mid {midPct}%</span>
              <span className="text-[#E5A93C]">Top {topPct}%</span>
            </div>
          </div>
        </div>

        {/* Right Charts & Trim Breakdown */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Trim Realization Ladder vs. Gross Margin Profile
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Ex-showroom price ladder (₹ Lakhs) paired with trim gross margin expansion (%)
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#E5A93C] inline-block rounded-[1px]" />
                  Ex-Showroom (₹L)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#10B981] inline-block" />
                  Gross Margin (%)
                </span>
              </div>
            </div>

            <div className="h-[245px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={result.trimBreakdown} margin={{ top: 8, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="trim"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    yAxisId="left"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                    tickFormatter={(v) => `₹${v}L`}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#71717A"
                    tick={{ fill: '#10B981', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#09090B',
                      border: '1px solid #27272D',
                      borderRadius: '2px',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '11px',
                      color: '#F4F4F5',
                    }}
                    formatter={(val, name) => [
                      name === 'exShowroomLakhs'
                        ? `₹${Number(val).toFixed(2)} Lakhs`
                        : `${Number(val).toFixed(1)}%`,
                      name === 'exShowroomLakhs' ? 'Ex-Showroom Price' : 'Trim Gross Margin',
                    ]}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="exShowroomLakhs"
                    fill="#E5A93C"
                    fillOpacity={0.85}
                    barSize={42}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="marginPct"
                    stroke="#10B981"
                    strokeWidth={2}
                    dot={{ r: 4, fill: '#10B981', strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Trim-Level Unit Profit Ledger
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Per-unit gross profit generation across entry, core volume, and flagship variants
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#E5A93C]">
                Blended GP: ₹{((result.weightedExShowroomLakhs * result.weightedGrossMarginPct) / 100).toFixed(2)}L / unit
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Variant Tier</th>
                    <th className="py-2 px-2 text-right font-medium">Mix Share</th>
                    <th className="py-2 px-2 text-right font-medium">Ex-Showroom</th>
                    <th className="py-2 px-2 text-right font-medium">Gross Margin</th>
                    <th className="py-2 px-2 text-right font-medium">Unit Gross Profit</th>
                  </tr>
                </thead>
                <tbody>
                  {result.trimBreakdown.map((row) => (
                    <tr key={row.trim} className="border-b border-[#27272D] last:border-b-0">
                      <td className="py-2.5 px-2 text-left font-sans font-medium text-[#F4F4F5]">
                        {row.trim}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">
                        {row.sharePct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#F4F4F5]">
                        ₹{row.exShowroomLakhs.toFixed(2)} L
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#10B981]">
                        {row.marginPct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#E5A93C] font-semibold">
                        ₹{row.unitGrossProfitLakhs.toFixed(2)} L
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

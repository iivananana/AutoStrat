import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CannibalizationInputs, CannibalizationResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface CannibalizationWorkspaceProps {
  inputs: CannibalizationInputs;
  result: CannibalizationResult;
  onChange: (next: CannibalizationInputs) => void;
}

export const CannibalizationWorkspace: React.FC<CannibalizationWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<CannibalizationInputs>) => onChange({ ...inputs, ...patch });
  const currentSpacing = inputs.higherSegmentBaseMidLakhs - inputs.lowerSegmentTopTrimLakhs;
  const ebitdaPositive = result.blendedBrandEbitdaImpactCr >= 0;

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Net New Conquest</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-0.5">
            {result.netNewConquestUnits.toLocaleString('en-IN')} / mo
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {(100 - result.cannibalizationSharePct).toFixed(1)}% incremental demand
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Internal Cannibalized</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#EF4444] mt-0.5">
            {result.internalCannibalizedUnits.toLocaleString('en-IN')} / mo
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {result.cannibalizationSharePct.toFixed(1)}% intra-OEM shift
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Blended Brand EBITDA</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              ebitdaPositive ? 'text-[#E5A93C]' : 'text-[#EF4444]'
            }`}
          >
            ₹{result.blendedBrandEbitdaImpactCr.toFixed(1)} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Quarterly net portfolio impact
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Current Ladder Gap</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              currentSpacing >= result.recommendedPriceSpacingLakhs ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {currentSpacing >= 0 ? '+' : ''}₹{currentSpacing.toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Overlap exposure ₹{result.effectiveOverlapBandLakhs.toFixed(2)}L
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Optimal Entry Target</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.recommendedHigherEntryLakhs.toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#E5A93C] mt-0.5">
            Spacing +₹{result.recommendedPriceSpacingLakhs.toFixed(2)}L
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Price-Ladder Overlap Parameters
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">Portfolio Matrix</span>
          </div>

          <SliderControl
            label="Lower-Segment Top Trim Price (₹ Lakhs)"
            value={inputs.lowerSegmentTopTrimLakhs}
            min={5}
            max={45}
            step={0.1}
            displayValue={`₹${inputs.lowerSegmentTopTrimLakhs.toFixed(2)} L`}
            subLabel="Anchor price of outgoing top-spec sibling trim"
            onChange={(v) => update({ lowerSegmentTopTrimLakhs: v })}
          />

          <SliderControl
            label="Higher-Segment Base/Mid Trim Price (₹ Lakhs)"
            value={inputs.higherSegmentBaseMidLakhs}
            min={6}
            max={60}
            step={0.1}
            displayValue={`₹${inputs.higherSegmentBaseMidLakhs.toFixed(2)} L`}
            subLabel="Entry/mid positioning of upper-tier SUV or sedan"
            onChange={(v) => update({ higherSegmentBaseMidLakhs: v })}
          />

          <SliderControl
            label="Price Overlap Window (₹ Lakhs)"
            value={inputs.priceOverlapWindowLakhs}
            min={0.5}
            max={6.0}
            step={0.1}
            displayValue={`₹${inputs.priceOverlapWindowLakhs.toFixed(2)} L`}
            subLabel="Showroom cross-shop EMI tolerance band"
            onChange={(v) => update({ priceOverlapWindowLakhs: v })}
          />

          <SliderControl
            label="Cross-Shop Substitution Rate (%)"
            value={inputs.crossShopSubstitutionPct}
            min={5}
            max={65}
            step={1}
            displayValue={`${inputs.crossShopSubstitutionPct}%`}
            subLabel="Share of walk-in buyers trading across internal trims"
            onChange={(v) => update({ crossShopSubstitutionPct: v })}
          />

          <div className="p-3 bg-[#09090B] border border-[#27272D] rounded-sm space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#E5A93C]">
              Price-Spacing Recommendation
            </div>
            <p className="text-[11.5px] text-[#A1A1AA] leading-relaxed">
              Position higher-segment entry pricing at{' '}
              <span className="font-mono text-[#F4F4F5]">
                ₹{result.recommendedHigherEntryLakhs.toFixed(2)}L
              </span>{' '}
              (₹{result.recommendedPriceSpacingLakhs.toFixed(2)}L clean ladder gap above ₹
              {inputs.lowerSegmentTopTrimLakhs.toFixed(2)}L) to protect OEM gross margin pools.
            </p>
          </div>
        </div>

        {/* Right Charts & Ledger */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Volume Decomposition: Net Conquest vs. Internal Cannibalization
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Monthly volume split across tight overlap, current ladder, optimal spacing, and wide tiering
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#10B981] inline-block rounded-[1px]" />
                  Net New Conquest
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#EF4444] inline-block rounded-[1px]" />
                  Cannibalized
                </span>
              </div>
            </div>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.volumeDecompositionSeries} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="scenario"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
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
                  />
                  <Bar
                    dataKey="netNewConquest"
                    name="Net New Conquest (units)"
                    stackId="vol"
                    fill="#10B981"
                    barSize={44}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="internalCannibalized"
                    name="Internal Cannibalized (units)"
                    stackId="vol"
                    fill="#EF4444"
                    barSize={44}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <h3 className="text-xs font-semibold text-[#F4F4F5] mb-3">
              Price-Spacing Sensitivity Ledger (Quarterly Brand EBITDA Impact)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Ladder Scenario</th>
                    <th className="py-2 px-2 text-right font-medium">Net New Conquest</th>
                    <th className="py-2 px-2 text-right font-medium">Cannibalized</th>
                    <th className="py-2 px-2 text-right font-medium">Blended Brand EBITDA</th>
                  </tr>
                </thead>
                <tbody>
                  {result.volumeDecompositionSeries.map((row) => {
                    const isCurrent = row.scenario === 'Current Ladder';
                    return (
                      <tr
                        key={row.scenario}
                        className={`border-b border-[#27272D] last:border-b-0 ${
                          isCurrent ? 'bg-[#1B1B20]/70' : ''
                        }`}
                      >
                        <td className="py-2.5 px-2 text-left font-sans font-medium text-[#F4F4F5]">
                          {row.scenario}
                        </td>
                        <td className="py-2.5 px-2 text-right text-[#10B981]">
                          {row.netNewConquest.toLocaleString('en-IN')} u/mo
                        </td>
                        <td className="py-2.5 px-2 text-right text-[#EF4444]">
                          {row.internalCannibalized.toLocaleString('en-IN')} u/mo
                        </td>
                        <td className="py-2.5 px-2 text-right font-semibold text-[#E5A93C]">
                          ₹{row.netBrandEbitdaCr.toFixed(1)} Cr
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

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
import { PriceElasticityInputs, PriceElasticityResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface PriceElasticityWorkspaceProps {
  inputs: PriceElasticityInputs;
  result: PriceElasticityResult;
  onChange: (next: PriceElasticityInputs) => void;
}

export const PriceElasticityWorkspace: React.FC<PriceElasticityWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<PriceElasticityInputs>) => onChange({ ...inputs, ...patch });
  const profitPositive = result.quarterlyNetContributionDeltaCr >= 0;
  const volPositive = result.incrementalUnitsMonthly >= 0;
  const totalPromoInr =
    inputs.cashFestiveDiscountInr +
    inputs.exchangeLoyaltyBonusInr +
    inputs.bundleInsuranceWarrantyCostInr;

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Projected Monthly Vol</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            {result.projectedMonthlyUnits.toLocaleString('en-IN')} u
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Base {result.baselineMonthlyUnits.toLocaleString('en-IN')} u/mo
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Incremental Demand</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              volPositive ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {volPositive ? '+' : ''}
            {result.incrementalUnitsMonthly.toLocaleString('en-IN')} / mo
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Effective price {result.effectivePriceDeltaPct >= 0 ? '+' : ''}
            {result.effectivePriceDeltaPct.toFixed(1)}%
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Qtr Contribution Delta</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              profitPositive ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {profitPositive ? '+' : '-'}₹{Math.abs(result.quarterlyNetContributionDeltaCr).toFixed(2)} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Net quarterly GP variance
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Discount Efficiency</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.discountEfficiencyRatio >= 1.0 ? 'text-[#10B981]' : 'text-[#E5A93C]'
            }`}
          >
            {result.discountEfficiencyRatio.toFixed(2)}x
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Incremental GP / Promo spend
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Total Consumer Promo</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            ₹{totalPromoInr.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Cash + Exchange + Bundle
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Pricing &amp; Promotional Levers
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">
              ε = {inputs.priceElasticityCoeff.toFixed(2)}
            </span>
          </div>

          <SliderControl
            label="Ex-Showroom Price Adjustment (%)"
            value={inputs.exShowroomPriceChangePct}
            min={-5}
            max={5}
            step={0.25}
            displayValue={`${inputs.exShowroomPriceChangePct >= 0 ? '+' : ''}${inputs.exShowroomPriceChangePct.toFixed(2)}%`}
            onChange={(v) => update({ exShowroomPriceChangePct: v })}
          />

          <SliderControl
            label="Cash / Festive Consumer Discount (₹)"
            value={inputs.cashFestiveDiscountInr}
            min={0}
            max={150000}
            step={2500}
            displayValue={`₹${inputs.cashFestiveDiscountInr.toLocaleString('en-IN')}`}
            onChange={(v) => update({ cashFestiveDiscountInr: v })}
          />

          <SliderControl
            label="Exchange & Loyalty Upgrade Bonus (₹)"
            value={inputs.exchangeLoyaltyBonusInr}
            min={0}
            max={100000}
            step={2500}
            displayValue={`₹${inputs.exchangeLoyaltyBonusInr.toLocaleString('en-IN')}`}
            onChange={(v) => update({ exchangeLoyaltyBonusInr: v })}
          />

          <SliderControl
            label="Free Insurance / Ext. Warranty Bundle (₹)"
            value={inputs.bundleInsuranceWarrantyCostInr}
            min={0}
            max={120000}
            step={2500}
            displayValue={`₹${inputs.bundleInsuranceWarrantyCostInr.toLocaleString('en-IN')}`}
            onChange={(v) => update({ bundleInsuranceWarrantyCostInr: v })}
          />

          <SliderControl
            label="Segment Price Elasticity Coefficient"
            value={inputs.priceElasticityCoeff}
            min={-2.2}
            max={-0.8}
            step={0.05}
            displayValue={inputs.priceElasticityCoeff.toFixed(2)}
            subLabel="-0.8 inelastic flagship to -2.2 price-sensitive hatch"
            onChange={(v) => update({ priceElasticityCoeff: v })}
          />
        </div>

        {/* Right ComposedChart & Sensitivity Table */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Demand-Margin Trade-Off Curve (-5% to +5% List Price)
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Projected monthly retail volume (bars) vs. quarterly net contribution profit delta (line)
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#E5A93C] inline-block rounded-[1px]" />
                  Monthly Volume
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#10B981] inline-block" />
                  Qtr Profit Delta (₹ Cr)
                </span>
              </div>
            </div>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={result.tradeoffCurve} margin={{ top: 8, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="priceStepLabel"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    yAxisId="left"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#71717A"
                    tick={{ fill: '#10B981', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                    tickFormatter={(v) => `₹${v}`}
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
                    yAxisId="left"
                    dataKey="projectedUnits"
                    name="Monthly Volume (u)"
                    fill="#E5A93C"
                    fillOpacity={0.85}
                    barSize={36}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="quarterlyProfitDeltaCr"
                    name="Qtr Profit Delta (₹ Cr)"
                    stroke="#10B981"
                    strokeWidth={2}
                    dot={{ r: 3.5, fill: '#10B981', strokeWidth: 0 }}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <h3 className="text-xs font-semibold text-[#F4F4F5] mb-3">
              Elasticity Step Table (With Active Promo Package Applied)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">List Price Move</th>
                    <th className="py-2 px-2 text-right font-medium">Projected Volume</th>
                    <th className="py-2 px-2 text-right font-medium">Delta vs Base</th>
                    <th className="py-2 px-2 text-right font-medium">Qtr Contribution Delta</th>
                  </tr>
                </thead>
                <tbody>
                  {result.tradeoffCurve.map((row) => {
                    const volDiff = row.projectedUnits - result.baselineMonthlyUnits;
                    const pos = row.quarterlyProfitDeltaCr >= 0;
                    return (
                      <tr key={row.priceStepLabel} className="border-b border-[#27272D] last:border-b-0">
                        <td className="py-2 px-2 text-left text-[#F4F4F5]">{row.priceStepLabel}</td>
                        <td className="py-2 px-2 text-right text-[#A1A1AA]">
                          {row.projectedUnits.toLocaleString('en-IN')} u/mo
                        </td>
                        <td
                          className={`py-2 px-2 text-right ${
                            volDiff >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                          }`}
                        >
                          {volDiff >= 0 ? '+' : ''}
                          {volDiff.toLocaleString('en-IN')}
                        </td>
                        <td
                          className={`py-2 px-2 text-right font-semibold ${
                            pos ? 'text-[#10B981]' : 'text-[#EF4444]'
                          }`}
                        >
                          {pos ? '+' : '-'}₹{Math.abs(row.quarterlyProfitDeltaCr).toFixed(2)} Cr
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

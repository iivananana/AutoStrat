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
import { ProfitPoolInputs, ProfitPoolResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface ProfitPoolWorkspaceProps {
  inputs: ProfitPoolInputs;
  baselineDefaults: ProfitPoolInputs;
  result: ProfitPoolResult;
  onChange: (next: ProfitPoolInputs) => void;
}

export const ProfitPoolWorkspace: React.FC<ProfitPoolWorkspaceProps> = ({
  inputs,
  baselineDefaults,
  result,
  onChange,
}) => {
  const update = (patch: Partial<ProfitPoolInputs>) => onChange({ ...inputs, ...patch });

  const volMin = baselineDefaults.monthlyVolume < 500 ? 10 : 500;
  const volMax = Math.max(25000, Math.ceil((baselineDefaults.monthlyVolume * 2) / 500) * 500);
  const volStep = baselineDefaults.monthlyVolume < 500 ? 5 : 50;

  const aspMin = Math.min(2.5, Math.floor(baselineDefaults.exFactoryAspLakhs * 0.5 * 10) / 10);
  const aspMax = Math.max(40, Math.ceil(baselineDefaults.exFactoryAspLakhs * 1.5));
  const aspStep = baselineDefaults.exFactoryAspLakhs > 50 ? 0.5 : 0.05;

  const fixedMax = Math.max(650, Math.ceil(baselineDefaults.fixedOverheadCrQuarter * 2));

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Quarterly Revenue</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.quarterlyRevenueCr.toLocaleString('en-IN')} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Net ASP ₹{result.netAspLakhs.toFixed(2)}L
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Quarterly EBITDA</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.ebitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {result.ebitdaCr >= 0 ? '' : '-'}₹{Math.abs(result.ebitdaCr).toLocaleString('en-IN')} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {result.ebitdaCr >= 0 ? 'Net Profit Pool' : 'Operating Loss'}
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">EBITDA Margin</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.ebitdaMarginPct >= 10
                ? 'text-[#10B981]'
                : result.ebitdaMarginPct >= 0
                  ? 'text-[#E5A93C]'
                  : 'text-[#EF4444]'
            }`}
          >
            {result.ebitdaMarginPct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            GP ₹{result.grossProfitCr.toLocaleString('en-IN')} Cr
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Contribution / Vehicle</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.contributionMarginPerVehicleInr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            ₹{result.contributionMarginPerVehicleInr.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            After {inputs.variableDiscountPct.toFixed(1)}% disc.
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Operating Leverage</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            {result.operatingLeverageMultiplier.toFixed(2)}x
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            OEM Share {inputs.modelRevenueSharePct.toFixed(1)}%
          </div>
        </div>
      </div>

      {/* Main Grid: Controls + Visuals */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Control Column */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Unit Economics Parameters
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">Quarterly Run-Rate</span>
          </div>

          <SliderControl
            label="Monthly Volume (Units)"
            value={inputs.monthlyVolume}
            min={volMin}
            max={volMax}
            step={volStep}
            displayValue={`${inputs.monthlyVolume.toLocaleString('en-IN')} u/mo`}
            subLabel={`Quarterly: ${result.quarterlyVolume.toLocaleString('en-IN')} units`}
            onChange={(v) => update({ monthlyVolume: v })}
          />

          <SliderControl
            label="Ex-Factory ASP (₹ Lakhs)"
            value={inputs.exFactoryAspLakhs}
            min={aspMin}
            max={aspMax}
            step={aspStep}
            displayValue={`₹${inputs.exFactoryAspLakhs.toFixed(2)} L`}
            subLabel={`Net Realization: ₹${result.netAspLakhs.toFixed(2)} L`}
            onChange={(v) => update({ exFactoryAspLakhs: v })}
          />

          <SliderControl
            label="Gross Margin (%)"
            value={inputs.grossMarginPct}
            min={10.0}
            max={35.0}
            step={0.1}
            displayValue={`${inputs.grossMarginPct.toFixed(1)}%`}
            onChange={(v) => update({ grossMarginPct: v })}
          />

          <SliderControl
            label="Variable Dealer / Consumer Discounting (%)"
            value={inputs.variableDiscountPct}
            min={0.0}
            max={10.0}
            step={0.1}
            displayValue={`${inputs.variableDiscountPct.toFixed(1)}%`}
            onChange={(v) => update({ variableDiscountPct: v })}
          />

          <SliderControl
            label="Fixed Plant Overhead (₹ Cr / Quarter)"
            value={inputs.fixedOverheadCrQuarter}
            min={1}
            max={fixedMax}
            step={1}
            displayValue={`₹${inputs.fixedOverheadCrQuarter} Cr`}
            onChange={(v) => update({ fixedOverheadCrQuarter: v })}
          />

          <SliderControl
            label="Model Revenue Share (%)"
            value={inputs.modelRevenueSharePct}
            min={0.5}
            max={50.0}
            step={0.1}
            displayValue={`${inputs.modelRevenueSharePct.toFixed(1)}%`}
            subLabel={`Implied OEM Qtr Rev: ₹${result.impliedOemQuarterlyTotalCr.toLocaleString('en-IN')} Cr`}
            onChange={(v) => update({ modelRevenueSharePct: v })}
          />
        </div>

        {/* Right Charts & Sensitivity Matrix */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          {/* Dual-Axis Bar/Line Chart */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Volume vs. Quarterly Profit Pool Trajectory
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Quarterly Revenue (₹ Cr) vs. Model EBITDA (₹ Cr) across monthly volume bands
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#E5A93C] inline-block rounded-[1px]" />
                  Revenue (₹ Cr)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#10B981] inline-block" />
                  EBITDA (₹ Cr)
                </span>
              </div>
            </div>

            <div className="h-[245px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={result.chartSeries} margin={{ top: 8, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="volumeLabel"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    yAxisId="left"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                    tickFormatter={(v) => `₹${v}`}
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
                    formatter={(val, name) => [
                      `₹${Number(val).toLocaleString('en-IN')} Cr`,
                      name === 'revenueCr' ? 'Quarterly Revenue' : 'Quarterly EBITDA',
                    ]}
                    labelFormatter={(label) => `Monthly Volume: ${label} units`}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="revenueCr"
                    fill="#E5A93C"
                    fillOpacity={0.82}
                    barSize={26}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="ebitdaCr"
                    stroke="#10B981"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#10B981', strokeWidth: 0 }}
                    activeDot={{ r: 5 }}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 5x5 Sensitivity Matrix Table */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  5x5 EBITDA Sensitivity Matrix (Monthly Volume vs. Ex-Factory ASP)
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Quarterly EBITDA (₹ Cr) and Margin (%) across -25%/+25% volume and -10%/+10% ASP shifts
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#E5A93C]">
                Active Cell Outlined in Gold
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Vol / ASP</th>
                    {result.sensitivityMatrix.aspHeaders.map((asp, idx) => (
                      <th key={idx} className="py-2 px-2 text-right font-medium">
                        ₹{asp.toFixed(2)}L
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.sensitivityMatrix.rows.map((row) => (
                    <tr key={row.volume} className="border-b border-[#27272D] last:border-b-0">
                      <td className="py-2 px-2 text-left text-[#F4F4F5] font-medium whitespace-nowrap">
                        {row.volume.toLocaleString('en-IN')} u
                      </td>
                      {row.cells.map((cell, idx) => {
                        const isPositive = cell.ebitdaCr >= 0;
                        return (
                          <td
                            key={idx}
                            className={`py-1.5 px-2 text-right transition-colors ${
                              isPositive
                                ? 'bg-[#10B981]/10 text-[#10B981]'
                                : 'bg-[#EF4444]/12 text-[#EF4444]'
                            } ${cell.isBaseline ? 'ring-1 ring-inset ring-[#E5A93C] font-semibold' : ''}`}
                          >
                            <div>
                              {isPositive ? '+' : '-'}₹{Math.abs(cell.ebitdaCr).toFixed(1)}Cr
                            </div>
                            <div className="text-[10px] opacity-80">
                              {cell.ebitdaMarginPct.toFixed(1)}%
                            </div>
                          </td>
                        );
                      })}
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

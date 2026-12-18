import React from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BaasModelInputs, BaasModelResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface BaasModelWorkspaceProps {
  inputs: BaasModelInputs;
  result: BaasModelResult;
  onChange: (next: BaasModelInputs) => void;
}

export const BaasModelWorkspace: React.FC<BaasModelWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<BaasModelInputs>) => onChange({ ...inputs, ...patch });
  const maxChassis = Math.max(12, Number((result.outrightPriceLakhs - 0.5).toFixed(1)));
  const sixtyMoDelta = result.sixtyMonthBaasTotalLakhs - result.sixtyMonthOutrightTotalLakhs;

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Showroom Conversion Lift</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-0.5">
            +{result.showroomConversionLiftPct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Sticker relief -₹{result.upfrontStickerDiscountLakhs.toFixed(2)}L
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Monthly Battery Billing</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            ₹{result.monthlySubscriptionOutflowInr.toLocaleString('en-IN')} / mo
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Floor {inputs.minMonthlyAssuredKm.toLocaleString('en-IN')} km @ ₹{inputs.batterySubscriptionInrKm.toFixed(1)}/km
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Customer Crossover</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            {result.crossoverMonth !== null ? `Month ${result.crossoverMonth}` : '> 60 Months'}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            BaaS vs. Outright EV parity
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">OEM Battery Payback</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.oemBatteryAssetPaybackMonths <= 48 ? 'text-[#10B981]' : 'text-[#E5A93C]'
            }`}
          >
            {result.oemBatteryAssetPaybackMonths} Months
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            WACC {inputs.oemBatteryCostOfCapitalPct.toFixed(2)}%
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">60-Mo Outflow Delta</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              sixtyMoDelta <= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {sixtyMoDelta >= 0 ? '+' : '-'}₹{Math.abs(sixtyMoDelta).toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            ₹{result.sixtyMonthBaasTotalLakhs.toFixed(2)}L vs ₹{result.sixtyMonthOutrightTotalLakhs.toFixed(2)}L
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              BaaS Structuring &amp; Usage Assumptions
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">
              Outright ₹{result.outrightPriceLakhs.toFixed(2)}L
            </span>
          </div>

          <SliderControl
            label="Upfront Chassis Sticker Price (₹ Lakhs)"
            value={Math.min(maxChassis, inputs.upfrontChassisLakhs)}
            min={4}
            max={maxChassis}
            step={0.1}
            displayValue={`₹${inputs.upfrontChassisLakhs.toFixed(2)} L`}
            subLabel="Excludes decoupled traction battery pack capex"
            onChange={(v) => update({ upfrontChassisLakhs: v })}
          />

          <SliderControl
            label="Battery Subscription Rate (₹ / km)"
            value={inputs.batterySubscriptionInrKm}
            min={1.5}
            max={8.5}
            step={0.1}
            displayValue={`₹${inputs.batterySubscriptionInrKm.toFixed(1)} / km`}
            onChange={(v) => update({ batterySubscriptionInrKm: v })}
          />

          <SliderControl
            label="Minimum Monthly Assured Running (km)"
            value={inputs.minMonthlyAssuredKm}
            min={500}
            max={2500}
            step={50}
            displayValue={`${inputs.minMonthlyAssuredKm.toLocaleString('en-IN')} km`}
            subLabel="Take-or-pay monthly billing floor"
            onChange={(v) => update({ minMonthlyAssuredKm: v })}
          />

          <SliderControl
            label="Actual Monthly Customer Driving (km)"
            value={inputs.monthlyCustomerRunningKm}
            min={400}
            max={4500}
            step={50}
            displayValue={`${inputs.monthlyCustomerRunningKm.toLocaleString('en-IN')} km/mo`}
            onChange={(v) => update({ monthlyCustomerRunningKm: v })}
          />

          <SliderControl
            label="OEM Battery Pool Cost of Capital (%)"
            value={inputs.oemBatteryCostOfCapitalPct}
            min={6}
            max={16}
            step={0.25}
            displayValue={`${inputs.oemBatteryCostOfCapitalPct.toFixed(2)}%`}
            subLabel="Balance-sheet / NBFC pool financing WACC"
            onChange={(v) => update({ oemBatteryCostOfCapitalPct: v })}
          />
        </div>

        {/* Right Crossover LineChart & Schedule */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  60-Month Cumulative Customer Outflow: BaaS vs. Outright EV
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Cumulative chassis + battery rental cashflow vs. upfront outright ex-showroom sticker (₹ Lakhs)
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#E5A93C] inline-block" />
                  BaaS Cumulative
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#A1A1AA] inline-block" />
                  Outright EV
                </span>
              </div>
            </div>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={result.crossoverCurve} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="monthLabel"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                    tickFormatter={(v) => `₹${v}L`}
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
                    formatter={(val, name) => [`₹${Number(val).toFixed(2)} Lakhs`, String(name)]}
                  />
                  <Line
                    type="monotone"
                    dataKey="baasCumulativeLakhs"
                    name="BaaS Cumulative"
                    stroke="#E5A93C"
                    strokeWidth={2.25}
                    dot={{ r: 3, fill: '#E5A93C', strokeWidth: 0 }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="outrightCumulativeLakhs"
                    name="Outright Sticker"
                    stroke="#A1A1AA"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <h3 className="text-xs font-semibold text-[#F4F4F5] mb-3">
              Cumulative Outflow Horizon Snapshot (Months 0–60)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Horizon</th>
                    <th className="py-2 px-2 text-right font-medium">BaaS Outflow</th>
                    <th className="py-2 px-2 text-right font-medium">Outright Price</th>
                    <th className="py-2 px-2 text-right font-medium">Customer Variance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.crossoverCurve
                    .filter((_, idx) => idx % 2 === 0)
                    .map((row) => {
                      const diff = row.baasCumulativeLakhs - row.outrightCumulativeLakhs;
                      return (
                        <tr key={row.monthLabel} className="border-b border-[#27272D] last:border-b-0">
                          <td className="py-2 px-2 text-left text-[#F4F4F5]">Month {row.month}</td>
                          <td className="py-2 px-2 text-right text-[#E5A93C]">
                            ₹{row.baasCumulativeLakhs.toFixed(2)} L
                          </td>
                          <td className="py-2 px-2 text-right text-[#A1A1AA]">
                            ₹{row.outrightCumulativeLakhs.toFixed(2)} L
                          </td>
                          <td
                            className={`py-2 px-2 text-right font-semibold ${
                              diff <= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                            }`}
                          >
                            {diff >= 0 ? '+' : '-'}₹{Math.abs(diff).toFixed(2)} L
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

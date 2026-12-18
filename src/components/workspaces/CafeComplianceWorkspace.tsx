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
import { CafeComplianceInputs, CafeComplianceResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface CafeComplianceWorkspaceProps {
  inputs: CafeComplianceInputs;
  result: CafeComplianceResult;
  onChange: (next: CafeComplianceInputs) => void;
}

export const CafeComplianceWorkspace: React.FC<CafeComplianceWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<CafeComplianceInputs>) => onChange({ ...inputs, ...patch });

  const statusTone =
    result.status === 'Surplus' || result.status === 'Compliant'
      ? 'text-[#10B981]'
      : result.status === 'At Risk'
        ? 'text-[#E5A93C]'
        : 'text-[#EF4444]';

  const deltaStr =
    result.complianceDeltaGkm <= 0
      ? `-${Math.abs(result.complianceDeltaGkm).toFixed(1)} g/km`
      : `+${result.complianceDeltaGkm.toFixed(1)} g/km`;

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Weighted Fleet CO2</div>
          <div className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${statusTone}`}>
            {result.weightedFleetCo2Gkm.toFixed(1)} g/km
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            ICE Baseline {result.modelBaseCo2Gkm.toFixed(1)} g/km
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">CAFE-III Weight Limit</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            {result.cafeTargetGkm.toFixed(1)} g/km
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Curb Mass {inputs.fleetCurbWeightKg} kg
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Compliance Status</div>
          <div className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${statusTone}`}>
            {result.status}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Delta {deltaStr}
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">
            {result.isCreditSurplus ? 'Pooling Credit / Unit' : 'BEE Penalty / Unit'}
          </div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.isCreditSurplus ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {result.isCreditSurplus ? '+' : '-'}₹
            {Math.abs(result.penaltyPerUnitInr).toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {inputs.evSuperCreditFactor.toFixed(1)}x EV super-credit
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Annual Portfolio Impact</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.isCreditSurplus ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {result.isCreditSurplus ? '+' : '-'}₹{result.netPenaltyOrCreditCr.toFixed(1)} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {inputs.annualPortfolioVolume.toLocaleString('en-IN')} units/yr
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Fleet Mass, Powertrain &amp; Regulatory Inputs
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">BEE CAFE-III</span>
          </div>

          <SliderControl
            label="Fleet Average Curb Weight (kg)"
            value={inputs.fleetCurbWeightKg}
            min={800}
            max={2500}
            step={10}
            displayValue={`${inputs.fleetCurbWeightKg} kg`}
            subLabel={`Weight-adjusted ceiling: ${result.cafeTargetGkm.toFixed(1)} g/km`}
            onChange={(v) => update({ fleetCurbWeightKg: v })}
          />

          <SliderControl
            label="ICE Fleet Weight"
            value={inputs.iceSharePct}
            min={0}
            max={100}
            step={1}
            displayValue={`${result.normalizedMix.icePct.toFixed(1)}% norm`}
            onChange={(v) => update({ iceSharePct: v })}
          />

          <SliderControl
            label="Strong Hybrid Fleet Weight"
            value={inputs.hybridSharePct}
            min={0}
            max={100}
            step={1}
            displayValue={`${result.normalizedMix.hybridPct.toFixed(1)}% norm`}
            onChange={(v) => update({ hybridSharePct: v })}
          />

          <SliderControl
            label="BEV Zero-Tailpipe Weight"
            value={inputs.bevSharePct}
            min={0}
            max={100}
            step={1}
            displayValue={`${result.normalizedMix.bevPct.toFixed(1)}% norm`}
            onChange={(v) => update({ bevSharePct: v })}
          />

          <SliderControl
            label="EV Super-Credit Multiplier"
            value={inputs.evSuperCreditFactor}
            min={1.0}
            max={3.0}
            step={0.1}
            displayValue={`${inputs.evSuperCreditFactor.toFixed(1)}x`}
            subLabel="Multiplier applied to zero-emission denominator"
            onChange={(v) => update({ evSuperCreditFactor: v })}
          />

          <SliderControl
            label="Annual Fleet Dispatch Volume"
            value={inputs.annualPortfolioVolume}
            min={10000}
            max={350000}
            step={5000}
            displayValue={`${inputs.annualPortfolioVolume.toLocaleString('en-IN')} u/yr`}
            onChange={(v) => update({ annualPortfolioVolume: v })}
          />
        </div>

        {/* Right Trajectory & Penalty Matrix */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  FY27–FY31 CAFE Tightening Glidepath vs. Portfolio Actuals
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Statutory CO2 limit tightening (g/km) vs. modeled fleet emissions as BEV mix expands
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#E5A93C] inline-block rounded-[1px]" />
                  Fleet Actual (g/km)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#10B981] inline-block" />
                  Target Limit (g/km)
                </span>
              </div>
            </div>

            <div className="h-[245px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={result.trajectorySeries} margin={{ top: 8, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="yearLabel"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                    tickFormatter={(v) => `${v}`}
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
                      `${Number(val).toFixed(1)} g/km`,
                      name === 'fleetActualGkm' ? 'Fleet Actual CO2' : 'BEE Target Ceiling',
                    ]}
                  />
                  <Bar
                    dataKey="fleetActualGkm"
                    fill="#E5A93C"
                    fillOpacity={0.82}
                    barSize={32}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="targetLimitGkm"
                    stroke="#10B981"
                    strokeWidth={2}
                    strokeDasharray="4 3"
                    dot={{ r: 3.5, fill: '#10B981', strokeWidth: 0 }}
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
                  BEE Statutory Penalty Slabs &amp; Normalized Mix Breakdown
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Energy Conservation Amendment penalty thresholds per vehicle sold
                </p>
              </div>
              <span className={`font-mono text-xs font-semibold ${statusTone}`}>
                Status: {result.status} ({deltaStr})
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs tabular-nums">
              <div
                className={`p-3 rounded-sm border ${
                  result.isCreditSurplus
                    ? 'border-[#10B981] bg-[#10B981]/10'
                    : 'border-[#27272D] bg-[#09090B]'
                }`}
              >
                <div className="text-[10.5px] text-[#A1A1AA] uppercase">Compliant / Surplus</div>
                <div className="text-sm font-semibold text-[#10B981] mt-1">
                  &le; {result.cafeTargetGkm.toFixed(1)} g/km
                </div>
                <div className="text-[11px] text-[#71717A] mt-1">
                  ₹0 penalty; eligible for carbon pooling credits
                </div>
              </div>

              <div
                className={`p-3 rounded-sm border ${
                  result.status === 'At Risk'
                    ? 'border-[#E5A93C] bg-[#E5A93C]/10'
                    : 'border-[#27272D] bg-[#09090B]'
                }`}
              >
                <div className="text-[10.5px] text-[#A1A1AA] uppercase">Tier-1 Overshoot (0–4.7)</div>
                <div className="text-sm font-semibold text-[#E5A93C] mt-1">₹25,000 / unit</div>
                <div className="text-[11px] text-[#71717A] mt-1">
                  Triggered when fleet exceeds target up to +4.7 g/km
                </div>
              </div>

              <div
                className={`p-3 rounded-sm border ${
                  result.status === 'Penalty'
                    ? 'border-[#EF4444] bg-[#EF4444]/10'
                    : 'border-[#27272D] bg-[#09090B]'
                }`}
              >
                <div className="text-[10.5px] text-[#A1A1AA] uppercase">Tier-2 Overshoot (&gt;4.7)</div>
                <div className="text-sm font-semibold text-[#EF4444] mt-1">₹50,000 / unit</div>
                <div className="text-[11px] text-[#71717A] mt-1">
                  Maximum statutory penalty slab per non-compliant car
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

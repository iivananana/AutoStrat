import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PowertrainTcoInputs, PowertrainTcoResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface PowertrainTcoWorkspaceProps {
  inputs: PowertrainTcoInputs;
  result: PowertrainTcoResult;
  onChange: (next: PowertrainTcoInputs) => void;
}

export const PowertrainTcoWorkspace: React.FC<PowertrainTcoWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<PowertrainTcoInputs>) => onChange({ ...inputs, ...patch });

  return (
    <div className="space-y-4">
      {/* Side-by-Side ICE vs Strong Hybrid vs BEV Comparison Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F4F4F5]">ICE Baseline</span>
            <span className="font-mono text-[11px] text-[#A1A1AA]">Petrol / Diesel</span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#27272D]">
            <div>
              <div className="text-[11px] text-[#71717A]">Est. On-Road Price</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#F4F4F5]">
                ₹{result.iceOnRoadLakhs.toFixed(2)}L
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#71717A]">5-Yr Total TCO</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#A1A1AA]">
                ₹{result.fiveYearSelectedBreakdown.iceTotalLakhs.toFixed(2)}L
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F4F4F5]">Strong Hybrid</span>
            <span className="font-mono text-[11px] text-[#E5A93C]">e-CVT HEV</span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#27272D]">
            <div>
              <div className="text-[11px] text-[#71717A]">Est. On-Road Price</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#F4F4F5]">
                ₹{result.hybridOnRoadLakhs.toFixed(2)}L
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#71717A]">5-Yr Total TCO</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#E5A93C]">
                ₹{result.fiveYearSelectedBreakdown.hybridTotalLakhs.toFixed(2)}L
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F4F4F5]">BEV Architecture</span>
            <span
              className={`font-mono text-[11px] ${
                inputs.pliActive && result.pliEligible ? 'text-[#10B981]' : 'text-[#EF4444]'
              }`}
            >
              {inputs.pliActive && result.pliEligible
                ? `PLI +${result.pliRatePct.toFixed(1)}%`
                : 'PLI Inactive'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#27272D]">
            <div>
              <div className="text-[11px] text-[#71717A]">Est. On-Road Price</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#F4F4F5]">
                ₹{result.bevOnRoadLakhs.toFixed(2)}L
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#71717A]">5-Yr Total TCO</div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#10B981]">
                ₹{result.fiveYearSelectedBreakdown.bevTotalLakhs.toFixed(2)}L
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Controls + Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Controls Column */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Battery, Energy &amp; PLI Policy Controls
            </h3>
          </div>

          {/* PLI Scheme Toggle */}
          <div className="bg-[#1B1B20] rounded-sm p-3 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-[#F4F4F5]">
                PLI Auto Scheme (13–18% Incentive)
              </div>
              <div className="text-[11px] text-[#A1A1AA]">
                {result.pliEligible
                  ? `Eligible at ${inputs.dvaPct}% DVA (${result.pliRatePct}% payout)`
                  : `Ineligible: DVA (${inputs.dvaPct}%) below 50% threshold`}
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={inputs.pliActive}
              aria-label="Toggle PLI Scheme Active"
              onClick={() => update({ pliActive: !inputs.pliActive })}
              className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                inputs.pliActive
                  ? 'bg-[#E5A93C] border-[#F3D17A] text-[#09090B]'
                  : 'bg-[#09090B] border-[#27272D] text-[#A1A1AA]'
              }`}
            >
              {inputs.pliActive ? 'ACTIVE' : 'EXPIRED'}
            </button>
          </div>

          <SliderControl
            label="Battery Pack Size (kWh)"
            value={inputs.batteryPackKwh}
            min={15}
            max={100}
            step={0.1}
            displayValue={`${inputs.batteryPackKwh.toFixed(1)} kWh`}
            onChange={(v) => update({ batteryPackKwh: v })}
          />

          <SliderControl
            label="Pack-Adjusted Cell Cost ($/kWh)"
            value={inputs.cellCostUsdKwh}
            min={65}
            max={145}
            step={1}
            displayValue={`$${inputs.cellCostUsdKwh}/kWh`}
            onChange={(v) => update({ cellCostUsdKwh: v })}
          />

          <SliderControl
            label="Domestic Value Addition (DVA %)"
            value={inputs.dvaPct}
            min={15}
            max={85}
            step={1}
            displayValue={`${inputs.dvaPct}%`}
            subLabel="Minimum 50% DVA mandated for PLI eligibility"
            onChange={(v) => update({ dvaPct: v })}
          />

          <SliderControl
            label="Annual Running Distance (km)"
            value={inputs.annualRunningKm}
            min={5000}
            max={35000}
            step={500}
            displayValue={`${inputs.annualRunningKm.toLocaleString('en-IN')} km/yr`}
            onChange={(v) => update({ annualRunningKm: v })}
          />

          <SliderControl
            label="Fuel Price (₹ / Litre)"
            value={inputs.fuelPriceInrL}
            min={85}
            max={125}
            step={0.5}
            displayValue={`₹${inputs.fuelPriceInrL.toFixed(1)}/L`}
            onChange={(v) => update({ fuelPriceInrL: v })}
          />

          <SliderControl
            label="Electricity Tariff (₹ / kWh)"
            value={inputs.electricityTariffInrKwh}
            min={4.0}
            max={18.0}
            step={0.2}
            displayValue={`₹${inputs.electricityTariffInrKwh.toFixed(1)}/kWh`}
            onChange={(v) => update({ electricityTariffInrKwh: v })}
          />
        </div>

        {/* Right Charts */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          {/* 5-Year TCO Crossover Line Chart */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  5-Year Customer TCO Crossover Curve (₹ Lakhs)
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  BEV parity vs. ICE achieved at{' '}
                  <span className="font-mono text-[#10B981]">
                    {result.crossoverKmIceVsBev !== null
                      ? `${result.crossoverKmIceVsBev.toLocaleString('en-IN')} km/yr`
                      : '>50,000 km/yr'}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#A1A1AA] inline-block" />
                  ICE
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#E5A93C] inline-block" />
                  Strong Hybrid
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#10B981] inline-block" />
                  BEV
                </span>
              </div>
            </div>

            <div className="h-[245px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={result.tcoCurve} margin={{ top: 8, right: 32, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="annualKmLabel"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    tickFormatter={(v) => `₹${v}L`}
                    axisLine={{ stroke: '#27272D' }}
                    domain={['auto', 'auto']}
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
                      `₹${Number(val).toFixed(2)}L`,
                      name === 'iceTcoLakhs'
                        ? 'ICE 5-Yr TCO'
                        : name === 'hybridTcoLakhs'
                          ? 'Strong Hybrid 5-Yr TCO'
                          : 'BEV 5-Yr TCO',
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="iceTcoLakhs"
                    stroke="#A1A1AA"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#A1A1AA' }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="hybridTcoLakhs"
                    stroke="#E5A93C"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#E5A93C' }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="bevTcoLakhs"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#10B981' }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* OEM Gross Margin Comparison With vs Without PLI */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  OEM Gross Margin (%) — Without PLI vs. With PLI Support
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  BEV margin uplift depends on PLI activation and DVA &ge; 50% compliance
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#52525B] inline-block rounded-[1px]" />
                  Without PLI
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#E5A93C] inline-block rounded-[1px]" />
                  With PLI Active
                </span>
              </div>
            </div>

            <div className="h-[205px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={result.marginComparison}
                  margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="powertrain"
                    stroke="#71717A"
                    tick={{ fill: '#F4F4F5', fontSize: 11 }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    tickFormatter={(v) => `${v}%`}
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
                    formatter={(val, name) => [
                      `${Number(val).toFixed(1)}%`,
                      name === 'marginWithoutPliPct' ? 'Without PLI' : 'With Active PLI',
                    ]}
                  />
                  <Bar
                    dataKey="marginWithoutPliPct"
                    fill="#52525B"
                    barSize={28}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="marginWithPliPct"
                    fill="#E5A93C"
                    barSize={28}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

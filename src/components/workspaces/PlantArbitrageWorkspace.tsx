import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PlantArbitrageInputs, PlantArbitrageResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface PlantArbitrageWorkspaceProps {
  inputs: PlantArbitrageInputs;
  baselineDefaults: PlantArbitrageInputs;
  result: PlantArbitrageResult;
  onChange: (next: PlantArbitrageInputs) => void;
}

export const PlantArbitrageWorkspace: React.FC<PlantArbitrageWorkspaceProps> = ({
  inputs,
  baselineDefaults,
  result,
  onChange,
}) => {
  const update = (patch: Partial<PlantArbitrageInputs>) => onChange({ ...inputs, ...patch });
  const barWidthPct = Math.min(100, Math.max(0, result.utilizationPct));
  const utilColor =
    result.utilizationPct >= 85
      ? '#10B981'
      : result.utilizationPct >= 65
        ? '#E5A93C'
        : '#EF4444';

  const capMax = Math.max(300000, Math.ceil(baselineDefaults.annualCapacityUnits * 1.5));
  const capMin = baselineDefaults.annualCapacityUnits < 10000 ? 500 : 10000;
  const capStep = baselineDefaults.annualCapacityUnits < 10000 ? 100 : 1000;

  const domMax = Math.max(250000, Math.ceil(baselineDefaults.domesticVolumeAnnual * 1.5));
  const domMin = baselineDefaults.domesticVolumeAnnual < 5000 ? 100 : 5000;
  const domStep = baselineDefaults.domesticVolumeAnnual < 5000 ? 50 : 200;

  const expMax = Math.max(80000, Math.ceil(baselineDefaults.exportVolumeAnnual * 2));
  const expStep = expMax > 20000 ? 200 : 50;

  return (
    <div className="space-y-4">
      {/* Capacity Utilization Progress Bar & KPIs */}
      <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Annual Line Capacity Utilization
            </h3>
            <p className="text-[11px] text-[#A1A1AA] font-mono tabular-nums">
              {result.totalAnnualVolume.toLocaleString('en-IN')} scheduled units /{' '}
              {inputs.annualCapacityUnits.toLocaleString('en-IN')} installed capacity
            </p>
          </div>
          <div className="text-right">
            <span
              className="font-mono text-xl font-semibold tabular-nums"
              style={{ color: utilColor }}
            >
              {result.utilizationPct.toFixed(1)}%
            </span>
          </div>
        </div>

        <div
          className="w-full h-2.5 bg-[#1B1B20] border border-[#27272D] rounded-sm overflow-hidden"
          role="progressbar"
          aria-valuenow={Math.round(result.utilizationPct)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Plant Capacity Utilization"
        >
          <div
            className="h-full transition-all duration-150"
            style={{ width: `${barWidthPct}%`, backgroundColor: utilColor }}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-[#27272D]">
          <div>
            <div className="text-[11px] text-[#71717A]">Fixed Cost Absorption / Unit</div>
            <div className="font-mono text-sm font-semibold tabular-nums text-[#F4F4F5]">
              ₹{result.fixedCostPerVehicleInr.toLocaleString('en-IN')}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#71717A]">Domestic EBITDA (Annual)</div>
            <div
              className={`font-mono text-sm font-semibold tabular-nums ${
                result.domesticEbitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
              }`}
            >
              ₹{result.domesticEbitdaCr.toLocaleString('en-IN')} Cr
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#71717A]">Export Arbitrage EBITDA</div>
            <div
              className={`font-mono text-sm font-semibold tabular-nums ${
                result.exportEbitdaCr >= 0 ? 'text-[#E5A93C]' : 'text-[#EF4444]'
              }`}
            >
              ₹{result.exportEbitdaCr.toLocaleString('en-IN')} Cr
            </div>
          </div>
          <div>
            <div className="text-[11px] text-[#71717A]">Commodity Inflation Drag</div>
            <div className="font-mono text-sm font-semibold tabular-nums text-[#EF4444]">
              -₹{result.commodityDragCr.toLocaleString('en-IN')} Cr
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: Sliders + Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Capacity &amp; Export Allocation Levers
            </h3>
          </div>

          <SliderControl
            label="Annual Installed Capacity (Units)"
            value={inputs.annualCapacityUnits}
            min={capMin}
            max={capMax}
            step={capStep}
            displayValue={`${inputs.annualCapacityUnits.toLocaleString('en-IN')} u/yr`}
            onChange={(v) => update({ annualCapacityUnits: v })}
          />

          <SliderControl
            label="Domestic Volume (Annual Units)"
            value={inputs.domesticVolumeAnnual}
            min={domMin}
            max={domMax}
            step={domStep}
            displayValue={`${inputs.domesticVolumeAnnual.toLocaleString('en-IN')} u/yr`}
            onChange={(v) => update({ domesticVolumeAnnual: v })}
          />

          <SliderControl
            label="Export Volume (Annual Units)"
            value={inputs.exportVolumeAnnual}
            min={0}
            max={expMax}
            step={expStep}
            displayValue={`${inputs.exportVolumeAnnual.toLocaleString('en-IN')} u/yr`}
            onChange={(v) => update({ exportVolumeAnnual: v })}
          />

          <SliderControl
            label="Export Realization Premium (%)"
            value={inputs.exportPremiumPct}
            min={0}
            max={25}
            step={0.1}
            displayValue={`+${inputs.exportPremiumPct.toFixed(1)}%`}
            subLabel="FOB export price premium vs. domestic ex-factory"
            onChange={(v) => update({ exportPremiumPct: v })}
          />

          <SliderControl
            label="Commodity Inflation Index (%)"
            value={inputs.commodityInflationPct}
            min={-5.0}
            max={12.0}
            step={0.1}
            displayValue={`${inputs.commodityInflationPct >= 0 ? '+' : ''}${inputs.commodityInflationPct.toFixed(1)}%`}
            subLabel="HRC Steel, Aluminum, Copper & Lithium carbonate basket"
            onChange={(v) => update({ commodityInflationPct: v })}
          />
        </div>

        <div className="xl:col-span-8 space-y-4 min-w-0">
          {/* Fixed-Cost Absorption Curve */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="mb-3">
              <h3 className="text-xs font-semibold text-[#F4F4F5]">
                Fixed-Cost Absorption Curve per Vehicle (₹ / Unit vs. Utilization %)
              </h3>
              <p className="text-[11px] text-[#A1A1AA]">
                Hyperbolic overhead dilution across 40% to 105% plant utilization bands
              </p>
            </div>

            <div className="h-[225px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={result.absorptionCurve}
                  margin={{ top: 8, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="utilizationLabel"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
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
                    formatter={(val) => [
                      `₹${Number(val).toLocaleString('en-IN')}/unit`,
                      'Fixed Overhead / Vehicle',
                    ]}
                    labelFormatter={(label) => `Utilization Band: ${label}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="fixedCostPerUnitInr"
                    stroke="#E5A93C"
                    strokeWidth={2}
                    fill="#E5A93C"
                    fillOpacity={0.16}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Domestic vs Export EBITDA Contribution */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="mb-3">
              <h3 className="text-xs font-semibold text-[#F4F4F5]">
                Domestic PV vs. Export Arbitrage EBITDA Contribution (₹ Cr / Year)
              </h3>
              <p className="text-[11px] text-[#A1A1AA]">
                Combined Annual EBITDA: ₹{result.totalEbitdaCr.toLocaleString('en-IN')} Cr
              </p>
            </div>

            <div className="h-[205px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={result.ebitdaMixSeries}
                  margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="channel"
                    stroke="#71717A"
                    tick={{ fill: '#F4F4F5', fontSize: 11 }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    tickFormatter={(v) => `₹${v}`}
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
                    formatter={(val, _name, item) => [
                      `₹${Number(val).toLocaleString('en-IN')} Cr (${item?.payload?.marginPct ?? 0}% margin)`,
                      'Channel EBITDA',
                    ]}
                  />
                  <Bar dataKey="ebitdaCr" barSize={44} radius={[1, 1, 0, 0]} isAnimationActive={false}>
                    {result.ebitdaMixSeries.map((entry, idx) => (
                      <Cell
                        key={entry.channel}
                        fill={
                          entry.ebitdaCr < 0
                            ? '#EF4444'
                            : idx === 0
                              ? '#10B981'
                              : '#E5A93C'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

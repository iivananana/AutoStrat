import React, { useMemo, useState } from 'react';
import { ArrowRight, Leaf, Scale, ShieldCheck } from 'lucide-react';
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
import { VEHICLE_CATALOG } from '../data/vehicles';
import { formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { VehicleModel } from '../types/automotive';
import { SliderControl } from '../components/SliderControl';
import {
  calculateStateComparisonForVehicle,
  CUSTOMS_DUTY_REGIMES,
  STATE_POLICY_MATRIX,
} from '../utils/portfolioAnalytics';

interface RegulatoryRadarPageProps {
  activeVehicle: VehicleModel;
}

export const RegulatoryRadarPage: React.FC<RegulatoryRadarPageProps> = ({ activeVehicle }) => {
  const { numberFormat } = usePreferences();
  const [selectedVehicleId, setSelectedVehicleId] = useState(activeVehicle.id);
  const [fleetCurbMassKg, setFleetCurbMassKg] = useState(activeVehicle.dimensions.curbWeightKg || 1280);

  const selectedVehicle = useMemo(
    () => VEHICLE_CATALOG.find((v) => v.id === selectedVehicleId) ?? activeVehicle,
    [selectedVehicleId, activeVehicle]
  );

  const stateComparison = useMemo(
    () => calculateStateComparisonForVehicle(selectedVehicle),
    [selectedVehicle]
  );

  const lowestOnRoadState = useMemo(
    () => [...stateComparison].sort((a, b) => a.onRoadPriceLakhs - b.onRoadPriceLakhs)[0],
    [stateComparison]
  );
  const highestOnRoadState = useMemo(
    () => [...stateComparison].sort((a, b) => b.onRoadPriceLakhs - a.onRoadPriceLakhs)[0],
    [stateComparison]
  );

  const cafeTargets = useMemo(() => {
    const baseFy27 = Math.max(76, Math.min(138, 91.7 + (fleetCurbMassKg - 1100) * 0.036));
    const fy29 = Number((baseFy27 * 0.91).toFixed(1));
    const fy31 = Number((baseFy27 * 0.83).toFixed(1));
    return {
      fy27: Number(baseFy27.toFixed(1)),
      fy29,
      fy31,
    };
  }, [fleetCurbMassKg]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#252528] pb-4">
        <div>
          <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
            India Policy, Tax &amp; Compliance Intelligence
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
            State RTO, CAFE-III &amp; PLI Regulatory Matrix
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Compare state road-tax slabs across 10 major Indian states, model BEE CAFE-III weight-adjusted CO2 ceilings, and inspect PLI / customs regimes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="reg-vehicle-select" className="text-[11px] font-mono uppercase text-[#71717A]">
            Vehicle
          </label>
          <select
            id="reg-vehicle-select"
            value={selectedVehicle.id}
            onChange={(e) => {
              soundEngine.play('tick');
              setSelectedVehicleId(e.target.value);
            }}
            className="bg-[#101012] border border-[#252528] rounded-sm px-3 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C] max-w-[260px]"
          >
            {VEHICLE_CATALOG.map((v) => (
              <option key={v.id} value={v.id}>
                {v.oemName} — {v.name} ({formatLakhs(v.startingExShowroomLakhs, numberFormat)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* State On-Road Arbitrage KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-4">
          <div className="text-[11px] text-[#A1A1AA]">Selected Ex-Showroom</div>
          <div className="font-mono text-lg font-semibold text-[#F5F5F7] tabular-nums mt-1">
            {formatLakhs(selectedVehicle.startingExShowroomLakhs, numberFormat)}
          </div>
          <div className="text-[11px] font-mono text-[#E5A93C] mt-0.5">
            {selectedVehicle.oemName} {selectedVehicle.name} · {selectedVehicle.powertrain.split(' ')[0]}
          </div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-4">
          <div className="text-[11px] text-[#A1A1AA]">Lowest State On-Road ({lowestOnRoadState?.code})</div>
          <div className="font-mono text-lg font-semibold text-[#10B981] tabular-nums mt-1">
            {formatLakhs(lowestOnRoadState?.onRoadPriceLakhs ?? 0, numberFormat)}
          </div>
          <div className="text-[11px] font-mono text-[#71717A] mt-0.5">
            RTO {lowestOnRoadState?.effectiveRtoPct}% ({formatLakhs(lowestOnRoadState?.rtoAmountLakhs ?? 0, numberFormat)})
          </div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-4">
          <div className="text-[11px] text-[#A1A1AA]">Peak Interstate Spread ({highestOnRoadState?.code} vs {lowestOnRoadState?.code})</div>
          <div className="font-mono text-lg font-semibold text-[#E5A93C] tabular-nums mt-1">
            +{formatLakhs((highestOnRoadState?.onRoadPriceLakhs ?? 0) - (lowestOnRoadState?.onRoadPriceLakhs ?? 0), numberFormat)}
          </div>
          <div className="text-[11px] font-mono text-[#71717A] mt-0.5">
            Peak On-Road {formatLakhs(highestOnRoadState?.onRoadPriceLakhs ?? 0, numberFormat)} in {highestOnRoadState?.code}
          </div>
        </div>
      </div>

      {/* State On-Road Chart & Policy Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
              On-Road Price by State (₹ Lakhs)
            </h2>
            <Scale className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stateComparison} margin={{ top: 8, right: 12, left: -12, bottom: 8 }}>
                <CartesianGrid stroke="#252528" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="code"
                  tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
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
                  dataKey="onRoadPriceLakhs"
                  name="On-Road Price (Lakhs)"
                  fill="#E5A93C"
                  radius={[2, 2, 0, 0]}
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#101012] border border-[#252528] rounded-sm overflow-x-auto">
          <div className="px-4 py-3 border-b border-[#252528] flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
              10-State RTO &amp; EV Waiver Schedule
            </h2>
            <span className="font-mono text-[11px] text-[#71717A]">Incl. 1% TCS (&gt;₹10L) &amp; Insurance</span>
          </div>

          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#252528] text-[10.5px] font-mono uppercase tracking-wider text-[#71717A]">
                <th className="p-3">State</th>
                <th className="p-3">EV Road Tax</th>
                <th className="p-3 text-right">Applied RTO %</th>
                <th className="p-3 text-right">RTO Tax</th>
                <th className="p-3 text-right">On-Road Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252528] text-xs font-mono tabular-nums">
              {stateComparison.map((row) => {
                const policy = STATE_POLICY_MATRIX.find((p) => p.code === row.code);
                return (
                  <tr key={row.code} className="hover:bg-[#151518]/60">
                    <td className="p-3 font-sans">
                      <div className="font-medium text-[#F5F5F7]">{row.stateName}</div>
                      <div className="text-[10.5px] text-[#71717A]">{policy?.policyNote}</div>
                    </td>
                    <td className="p-3 font-sans text-[11px]">
                      <span
                        className={
                          row.roadTaxWaiverStatus === '100% Exempt'
                            ? 'text-[#10B981]'
                            : row.roadTaxWaiverStatus === 'Partial Waiver'
                              ? 'text-[#E5A93C]'
                              : 'text-[#A1A1AA]'
                        }
                      >
                        {row.roadTaxWaiverStatus}
                      </span>
                    </td>
                    <td className="p-3 text-right text-[#A1A1AA]">{row.effectiveRtoPct.toFixed(1)}%</td>
                    <td className="p-3 text-right text-[#F5F5F7]">
                      {formatLakhs(row.rtoAmountLakhs, numberFormat)}
                    </td>
                    <td className="p-3 text-right font-semibold text-[#E5A93C]">
                      {formatLakhs(row.onRoadPriceLakhs, numberFormat)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* CAFE-III Weight Glidepath & Customs Regimes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#10B981]" strokeWidth={1.5} />
              <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
                BEE CAFE-III Mass-Linked Ceiling
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/cafe-compliance')}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E5A93C] hover:underline"
            >
              <span>Open CAFE Simulator</span>
              <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
            </button>
          </div>

          <SliderControl
            label="Fleet Average Curb Mass (kg)"
            value={fleetCurbMassKg}
            min={900}
            max={2300}
            step={20}
            displayValue={`${fleetCurbMassKg} kg`}
            onChange={setFleetCurbMassKg}
          />

          <div className="grid grid-cols-3 gap-2.5 pt-2 font-mono text-xs tabular-nums">
            <div className="bg-[#080809] border border-[#252528] rounded-sm p-3">
              <div className="text-[10px] text-[#71717A] uppercase">FY27 Limit</div>
              <div className="text-base font-semibold text-[#F5F5F7] mt-1">{cafeTargets.fy27} g/km</div>
            </div>
            <div className="bg-[#080809] border border-[#252528] rounded-sm p-3">
              <div className="text-[10px] text-[#71717A] uppercase">FY29 Step</div>
              <div className="text-base font-semibold text-[#E5A93C] mt-1">{cafeTargets.fy29} g/km</div>
            </div>
            <div className="bg-[#080809] border border-[#252528] rounded-sm p-3">
              <div className="text-[10px] text-[#71717A] uppercase">FY31 Target</div>
              <div className="text-base font-semibold text-[#10B981] mt-1">{cafeTargets.fy31} g/km</div>
            </div>
          </div>

          <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
            Heavier SUVs receive higher statutory g/km allowances under the mass-linked curve, while BEVs earn 3x super-credit weighting in fleet compliance pools.
          </p>
        </div>

        <div className="lg:col-span-7 bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
              <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
                Indian Customs Duty &amp; PLI-Auto Eligibility Matrix
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/powertrain')}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E5A93C] hover:underline"
            >
              <span>Test PLI Threshold</span>
              <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
            </button>
          </div>

          <div className="divide-y divide-[#252528] border border-[#252528] rounded-sm">
            {CUSTOMS_DUTY_REGIMES.map((item) => (
              <div key={item.regime} className="p-3 bg-[#080809] grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div>
                  <div className="font-semibold text-[#F5F5F7]">{item.regime}</div>
                  <div className="text-[10.5px] text-[#71717A] mt-0.5">{item.exampleOems}</div>
                </div>
                <div className="font-mono text-[#E5A93C] sm:self-center">{item.dutyPct}</div>
                <div className="text-[11px] text-[#A1A1AA] sm:self-center">{item.pliStatus}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

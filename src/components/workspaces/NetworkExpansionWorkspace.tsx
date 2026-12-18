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
import { NetworkExpansionInputs, NetworkExpansionResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface NetworkExpansionWorkspaceProps {
  inputs: NetworkExpansionInputs;
  result: NetworkExpansionResult;
  onChange: (next: NetworkExpansionInputs) => void;
}

export const NetworkExpansionWorkspace: React.FC<NetworkExpansionWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<NetworkExpansionInputs>) => onChange({ ...inputs, ...patch });
  const { icePct, cngPct, evPct } = result.normalizedPowertrainMix;

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Network Expansion ROI</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.networkExpansionRoiPct >= 22 ? 'text-[#10B981]' : 'text-[#E5A93C]'
            }`}
          >
            {result.networkExpansionRoiPct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Annualized dealer return
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Blended Outlet Payback</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            {result.blendedPaybackMonths} Months
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Metro {inputs.metroSalesSplitPct}% / Upcountry {result.tier23RuralSplitPct}%
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Tier-3 Lean Payback</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-0.5">
            {result.tier3OutletPaybackMonths} Months
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Capex ₹{inputs.tier3LeanCapexLakhs}L / outlet
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Metro Flagship Payback</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            {result.metroOutletPaybackMonths} Months
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Capex ₹{inputs.tier1FlagshipCapexCr.toFixed(2)} Cr / flagship
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Blended Outlet Capex</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.blendedOutletCapexLakhs.toFixed(1)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {inputs.monthlyOutletThroughputUnits} cars / outlet / mo
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Network Footprint &amp; Outlet Capex
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">Auto-Normalized Mix</span>
          </div>

          <SliderControl
            label="Metro Tier-1 Sales Split (%)"
            value={inputs.metroSalesSplitPct}
            min={15}
            max={85}
            step={1}
            displayValue={`${inputs.metroSalesSplitPct}% Metro / ${result.tier23RuralSplitPct}% T2-3`}
            onChange={(v) => update({ metroSalesSplitPct: v })}
          />

          <SliderControl
            label="Tier-1 Flagship Showroom Capex (₹ Cr)"
            value={inputs.tier1FlagshipCapexCr}
            min={1.5}
            max={12}
            step={0.25}
            displayValue={`₹${inputs.tier1FlagshipCapexCr.toFixed(2)} Cr`}
            onChange={(v) => update({ tier1FlagshipCapexCr: v })}
          />

          <SliderControl
            label="Tier-3 / Rural Lean Outlet Capex (₹ Lakhs)"
            value={inputs.tier3LeanCapexLakhs}
            min={18}
            max={140}
            step={2}
            displayValue={`₹${inputs.tier3LeanCapexLakhs} L`}
            onChange={(v) => update({ tier3LeanCapexLakhs: v })}
          />

          <SliderControl
            label="Monthly Outlet Throughput (units)"
            value={inputs.monthlyOutletThroughputUnits}
            min={8}
            max={90}
            step={1}
            displayValue={`${inputs.monthlyOutletThroughputUnits} cars/mo`}
            onChange={(v) => update({ monthlyOutletThroughputUnits: v })}
          />

          <div className="border-t border-[#27272D] pt-3 space-y-3">
            <SliderControl
              label="Regional ICE Mix Weight (%)"
              value={inputs.iceMixPct}
              min={0}
              max={100}
              step={1}
              displayValue={`${icePct.toFixed(1)}% norm`}
              onChange={(v) => update({ iceMixPct: v })}
            />
            <SliderControl
              label="Regional CNG Mix Weight (%)"
              value={inputs.cngMixPct}
              min={0}
              max={100}
              step={1}
              displayValue={`${cngPct.toFixed(1)}% norm`}
              onChange={(v) => update({ cngMixPct: v })}
            />
            <SliderControl
              label="Regional EV Mix Weight (%)"
              value={inputs.evMixPct}
              min={0}
              max={100}
              step={1}
              displayValue={`${evPct.toFixed(1)}% norm`}
              onChange={(v) => update({ evMixPct: v })}
            />
          </div>
        </div>

        {/* Right Regional Mix Chart & Table */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Regional Powertrain Mix Across Metro, Tier-2 &amp; Tier-3 / Rural Markets
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Normalized ICE, CNG, and EV demand skew across dealer tiers (%)
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#A1A1AA] inline-block rounded-[1px]" />
                  ICE
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#10B981] inline-block rounded-[1px]" />
                  CNG
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#E5A93C] inline-block rounded-[1px]" />
                  EV
                </span>
              </div>
            </div>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.regionalMixSeries} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="region"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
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
                  />
                  <Bar dataKey="iceSharePct" name="ICE (%)" stackId="pt" fill="#A1A1AA" barSize={46} isAnimationActive={false} />
                  <Bar dataKey="cngSharePct" name="CNG (%)" stackId="pt" fill="#10B981" barSize={46} isAnimationActive={false} />
                  <Bar
                    dataKey="evSharePct"
                    name="EV (%)"
                    stackId="pt"
                    fill="#E5A93C"
                    barSize={46}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <h3 className="text-xs font-semibold text-[#F4F4F5] mb-3">
              Tier-Wise Dealer Economics &amp; Payback Ledger
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Market Tier</th>
                    <th className="py-2 px-2 text-right font-medium">Sales Share</th>
                    <th className="py-2 px-2 text-right font-medium">ICE</th>
                    <th className="py-2 px-2 text-right font-medium">CNG</th>
                    <th className="py-2 px-2 text-right font-medium">EV</th>
                    <th className="py-2 px-2 text-right font-medium">Outlet Payback</th>
                  </tr>
                </thead>
                <tbody>
                  {result.regionalMixSeries.map((row) => (
                    <tr key={row.region} className="border-b border-[#27272D] last:border-b-0">
                      <td className="py-2.5 px-2 text-left font-sans font-medium text-[#F4F4F5]">
                        {row.region}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#F4F4F5]">
                        {row.salesSharePct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">
                        {row.iceSharePct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#10B981]">
                        {row.cngSharePct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#E5A93C]">
                        {row.evSharePct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 text-right font-semibold text-[#F4F4F5]">
                        {row.paybackMonths} mo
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

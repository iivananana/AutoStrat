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
import { ChannelMixInputs, ChannelMixResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface ChannelMixWorkspaceProps {
  inputs: ChannelMixInputs;
  result: ChannelMixResult;
  onChange: (next: ChannelMixInputs) => void;
}

export const ChannelMixWorkspace: React.FC<ChannelMixWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<ChannelMixInputs>) => onChange({ ...inputs, ...patch });
  const { retailPct, corporatePct, fleetPct } = result.normalizedShares;
  const healthTone =
    result.brandResaleHealthIndex >= 75
      ? 'text-[#10B981]'
      : result.brandResaleHealthIndex >= 55
        ? 'text-[#E5A93C]'
        : 'text-[#EF4444]';

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Blended Realization</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.blendedRealizationLakhs.toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Net wholesale ASP
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Blended Contrib. Margin</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            {result.blendedContributionMarginPct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Channel-weighted GP%
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Quarterly Channel EBITDA</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.quarterlyChannelEbitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            ₹{result.quarterlyChannelEbitdaCr.toFixed(1)} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Post fixed overhead
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Resale Health Index</div>
          <div className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${healthTone}`}>
            {result.brandResaleHealthIndex} / 100
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Secondary equity score
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Normalized Channel Mix</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            {retailPct.toFixed(0)} / {corporatePct.toFixed(0)} / {fleetPct.toFixed(0)}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Retail · Lease · Fleet (%)
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Channel Allocation &amp; Fleet Terms
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">Auto-Normalized</span>
          </div>

          <SliderControl
            label="Private Retail Share Weight (%)"
            value={inputs.privateRetailSharePct}
            min={10}
            max={95}
            step={1}
            displayValue={`${retailPct.toFixed(1)}% norm`}
            onChange={(v) => update({ privateRetailSharePct: v })}
          />

          <SliderControl
            label="Corporate Lease & Subscription Weight (%)"
            value={inputs.corporateLeaseSubSharePct}
            min={0}
            max={60}
            step={1}
            displayValue={`${corporatePct.toFixed(1)}% norm`}
            onChange={(v) => update({ corporateLeaseSubSharePct: v })}
          />

          <SliderControl
            label="Cab-Aggregator & Govt Tender Weight (%)"
            value={inputs.fleetGovtTenderSharePct}
            min={0}
            max={65}
            step={1}
            displayValue={`${fleetPct.toFixed(1)}% norm`}
            onChange={(v) => update({ fleetGovtTenderSharePct: v })}
          />

          <SliderControl
            label="Bulk Fleet Tender Discount (%)"
            value={inputs.bulkFleetDiscountPct}
            min={2}
            max={18}
            step={0.25}
            displayValue={`${inputs.bulkFleetDiscountPct.toFixed(2)}%`}
            onChange={(v) => update({ bulkFleetDiscountPct: v })}
          />

          <SliderControl
            label="Secondary Market Resale Drag (%)"
            value={inputs.secondaryResaleDragPct}
            min={0}
            max={15}
            step={0.5}
            displayValue={`${inputs.secondaryResaleDragPct.toFixed(1)}%`}
            subLabel="Used-car residual penalty from fleet saturation"
            onChange={(v) => update({ secondaryResaleDragPct: v })}
          />
        </div>

        {/* Right Chart & Table */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Channel Revenue Pool vs. Contribution Margin Profile
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Quarterly channel revenue and gross profit (₹ Cr) against contribution margin (%)
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#E5A93C] inline-block rounded-[1px]" />
                  Revenue (₹ Cr)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#10B981] inline-block rounded-[1px]" />
                  Gross Profit (₹ Cr)
                </span>
              </div>
            </div>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={result.channelBreakdown} margin={{ top: 8, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="channel"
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
                    tick={{ fill: '#F4F4F5', fontSize: 11, fontFamily: 'JetBrains Mono' }}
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
                  <Bar
                    yAxisId="left"
                    dataKey="quarterlyRevCr"
                    name="Qtr Revenue (₹ Cr)"
                    fill="#E5A93C"
                    fillOpacity={0.85}
                    barSize={32}
                    isAnimationActive={false}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="quarterlyGpCr"
                    name="Qtr Gross Profit (₹ Cr)"
                    fill="#10B981"
                    barSize={32}
                    isAnimationActive={false}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="marginPct"
                    name="Margin (%)"
                    stroke="#F4F4F5"
                    strokeWidth={2}
                    dot={{ r: 3.5, fill: '#F4F4F5', strokeWidth: 0 }}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <h3 className="text-xs font-semibold text-[#F4F4F5] mb-3">
              Channel Realization &amp; Profitability Ledger
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Channel</th>
                    <th className="py-2 px-2 text-right font-medium">Share</th>
                    <th className="py-2 px-2 text-right font-medium">Net ASP</th>
                    <th className="py-2 px-2 text-right font-medium">Margin %</th>
                    <th className="py-2 px-2 text-right font-medium">Qtr Revenue</th>
                    <th className="py-2 px-2 text-right font-medium">Qtr Gross Profit</th>
                  </tr>
                </thead>
                <tbody>
                  {result.channelBreakdown.map((row) => (
                    <tr key={row.channel} className="border-b border-[#27272D] last:border-b-0">
                      <td className="py-2.5 px-2 text-left font-sans font-medium text-[#F4F4F5]">
                        {row.channel}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">
                        {row.sharePct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#F4F4F5]">
                        ₹{row.aspLakhs.toFixed(2)} L
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#E5A93C]">
                        {row.marginPct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">
                        ₹{row.quarterlyRevCr.toFixed(1)} Cr
                      </td>
                      <td className="py-2.5 px-2 text-right font-semibold text-[#10B981]">
                        ₹{row.quarterlyGpCr.toFixed(1)} Cr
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

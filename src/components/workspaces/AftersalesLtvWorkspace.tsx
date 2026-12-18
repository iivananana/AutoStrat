import React from 'react';
import {
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AftersalesLtvInputs, AftersalesLtvResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface AftersalesLtvWorkspaceProps {
  inputs: AftersalesLtvInputs;
  result: AftersalesLtvResult;
  onChange: (next: AftersalesLtvInputs) => void;
}

export const AftersalesLtvWorkspace: React.FC<AftersalesLtvWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<AftersalesLtvInputs>) => onChange({ ...inputs, ...patch });

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">7-Yr Profit / Customer</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            ₹{result.totalSevenYearProfitPerCustomerInr.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Total OEM lifecycle margin
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Front-End Vehicle Margin</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.frontEndVehicleMarginInr.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {result.frontEndSharePct.toFixed(1)}% of 7-yr LTV
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Back-End Lifecycle LTV</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-0.5">
            ₹{result.backEndLifecycleMarginInr.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {result.backEndSharePct.toFixed(1)}% of 7-yr LTV
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">7-Yr Spares &amp; Service</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.sevenYearSparesServiceProfitInr.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            At {inputs.serviceRetentionPct}% retention
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Warranty + Telematics</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-0.5">
            ₹
            {(
              result.sevenYearWarrantyInsuranceProfitInr +
              result.sevenYearConnectedDigitalProfitInr
            ).toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {inputs.warrantyInsuranceAttachPct}% attach · ₹{inputs.connectedTelematicsArpuInrYr}/yr
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              After-Sales Retention &amp; Digital ARPU
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">7-Year Horizon</span>
          </div>

          <SliderControl
            label="Authorized Service Retention Rate (%)"
            value={inputs.serviceRetentionPct}
            min={25}
            max={92}
            step={1}
            displayValue={`${inputs.serviceRetentionPct}%`}
            subLabel="Share of owners serviced inside OEM bay network"
            onChange={(v) => update({ serviceRetentionPct: v })}
          />

          <SliderControl
            label="Annual Spare Parts & Consumables Spend (₹)"
            value={inputs.annualSparesSpendInr}
            min={5000}
            max={45000}
            step={500}
            displayValue={`₹${inputs.annualSparesSpendInr.toLocaleString('en-IN')} / yr`}
            onChange={(v) => update({ annualSparesSpendInr: v })}
          />

          <SliderControl
            label="Extended Warranty & Insurance Renewal (%)"
            value={inputs.warrantyInsuranceAttachPct}
            min={15}
            max={95}
            step={1}
            displayValue={`${inputs.warrantyInsuranceAttachPct}%`}
            onChange={(v) => update({ warrantyInsuranceAttachPct: v })}
          />

          <SliderControl
            label="Connected-Car Telematics ARPU (₹ / yr)"
            value={inputs.connectedTelematicsArpuInrYr}
            min={0}
            max={12000}
            step={250}
            displayValue={`₹${inputs.connectedTelematicsArpuInrYr.toLocaleString('en-IN')} / yr`}
            subLabel="72% gross margin software & OTA recurring pack"
            onChange={(v) => update({ connectedTelematicsArpuInrYr: v })}
          />

          {/* Lifecycle Split Bar */}
          <div className="pt-2 border-t border-[#27272D] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
              <span>Front-End vs. Back-End Margin Split</span>
              <span>100.0%</span>
            </div>
            <div className="h-2.5 w-full bg-[#09090B] border border-[#27272D] rounded-[1px] overflow-hidden flex">
              <div
                style={{ width: `${result.frontEndSharePct}%` }}
                className="bg-[#A1A1AA] h-full transition-all duration-150"
              />
              <div
                style={{ width: `${result.backEndSharePct}%` }}
                className="bg-[#10B981] h-full transition-all duration-150"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-[#71717A]">
              <span>Front-End {result.frontEndSharePct.toFixed(1)}%</span>
              <span className="text-[#10B981]">Back-End LTV {result.backEndSharePct.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Right Waterfall Chart & Ledger */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  7-Year Cumulative Customer LTV Waterfall (₹ per Vehicle)
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Incremental stage contribution (bars) compounding into cumulative lifecycle profit (line)
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#10B981] inline-block rounded-[1px]" />
                  Stage Margin
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#E5A93C] inline-block" />
                  Cumulative LTV
                </span>
              </div>
            </div>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={result.ltvWaterfallSeries} margin={{ top: 8, right: 20, left: 4, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="stage"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 10.5, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                    tickFormatter={(v) => `₹${(Number(v) / 1000).toFixed(0)}k`}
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
                      `₹${Number(val).toLocaleString('en-IN')}`,
                      String(name),
                    ]}
                  />
                  <Bar dataKey="profitInr" name="Stage Profit (₹)" barSize={32} radius={[1, 1, 0, 0]} isAnimationActive={false}>
                    {result.ltvWaterfallSeries.map((entry) => (
                      <Cell
                        key={entry.stage}
                        fill={
                          entry.tone === 'accent'
                            ? '#E5A93C'
                            : entry.tone === 'positive'
                              ? '#10B981'
                              : '#A1A1AA'
                        }
                      />
                    ))}
                  </Bar>
                  <Line
                    type="monotone"
                    dataKey="cumulativeInr"
                    name="Cumulative LTV (₹)"
                    stroke="#E5A93C"
                    strokeWidth={2}
                    dot={{ r: 3.5, fill: '#E5A93C', strokeWidth: 0 }}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <h3 className="text-xs font-semibold text-[#F4F4F5] mb-3">
              7-Year Lifecycle Margin Accumulation Ledger
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Lifecycle Stage</th>
                    <th className="py-2 px-2 text-right font-medium">Stage Contribution</th>
                    <th className="py-2 px-2 text-right font-medium">Cumulative Profit / Car</th>
                  </tr>
                </thead>
                <tbody>
                  {result.ltvWaterfallSeries.map((row) => (
                    <tr key={row.stage} className="border-b border-[#27272D] last:border-b-0">
                      <td className="py-2 px-2 text-left font-sans font-medium text-[#F4F4F5]">
                        {row.stage}
                      </td>
                      <td className="py-2 px-2 text-right text-[#10B981]">
                        ₹{row.profitInr.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2 px-2 text-right font-semibold text-[#E5A93C]">
                        ₹{row.cumulativeInr.toLocaleString('en-IN')}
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

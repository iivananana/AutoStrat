import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LaunchFunnelInputs, LaunchFunnelResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface LaunchFunnelWorkspaceProps {
  inputs: LaunchFunnelInputs;
  result: LaunchFunnelResult;
  onChange: (next: LaunchFunnelInputs) => void;
}

export const LaunchFunnelWorkspace: React.FC<LaunchFunnelWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<LaunchFunnelInputs>) => onChange({ ...inputs, ...patch });
  const highChurn = result.cancellationRatePct >= 18;

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Net Quarterly Deliveries</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-0.5">
            {result.netDeliveries.toLocaleString('en-IN')} units
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            From {result.grossBookings.toLocaleString('en-IN')} gross bookings
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Net CAC / Delivered Car</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            ₹{result.netCacPerDeliveredCarInr.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Spend ₹{inputs.quarterlyCampaignSpendCr.toFixed(1)} Cr / qtr
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Wait-Period Churn Rate</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              highChurn ? 'text-[#EF4444]' : 'text-[#E5A93C]'
            }`}
          >
            {result.cancellationRatePct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {inputs.deliveryWaitingWeeks}-week lead time
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Cancelled Bookings</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#EF4444] mt-0.5">
            {result.cancelledUnits.toLocaleString('en-IN')} units
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Lost waiting-queue conversions
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Forfeited Revenue</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#EF4444] mt-0.5">
            ₹{result.waitingPeriodRevenueLossCr.toFixed(1)} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Quarterly churn value drag
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Launch Funnel &amp; Lead-Time Controls
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">
              {result.qualifiedLeads.toLocaleString('en-IN')} Leads
            </span>
          </div>

          <SliderControl
            label="Quarterly Campaign & Digital Spend (₹ Cr)"
            value={inputs.quarterlyCampaignSpendCr}
            min={1}
            max={80}
            step={0.5}
            displayValue={`₹${inputs.quarterlyCampaignSpendCr.toFixed(1)} Cr`}
            onChange={(v) => update({ quarterlyCampaignSpendCr: v })}
          />

          <SliderControl
            label="Cost per Qualified Lead (₹)"
            value={inputs.costPerQualifiedLeadInr}
            min={250}
            max={3500}
            step={50}
            displayValue={`₹${inputs.costPerQualifiedLeadInr.toLocaleString('en-IN')}`}
            onChange={(v) => update({ costPerQualifiedLeadInr: v })}
          />

          <SliderControl
            label="Lead-to-Test-Drive Conversion (%)"
            value={inputs.leadToTestDrivePct}
            min={10}
            max={65}
            step={1}
            displayValue={`${inputs.leadToTestDrivePct}%`}
            onChange={(v) => update({ leadToTestDrivePct: v })}
          />

          <SliderControl
            label="Test-Drive-to-Booking Rate (%)"
            value={inputs.testDriveToBookingPct}
            min={10}
            max={60}
            step={1}
            displayValue={`${inputs.testDriveToBookingPct}%`}
            onChange={(v) => update({ testDriveToBookingPct: v })}
          />

          <SliderControl
            label="Delivery Waiting Period (Weeks)"
            value={inputs.deliveryWaitingWeeks}
            min={1}
            max={24}
            step={1}
            displayValue={`${inputs.deliveryWaitingWeeks} wks`}
            subLabel="Above 6 weeks accelerates rival defection"
            onChange={(v) => update({ deliveryWaitingWeeks: v })}
          />
        </div>

        {/* Right Funnel Chart & Stage Ledger */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Marketing-to-Delivery Conversion Funnel (Quarterly Units)
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Top-of-funnel leads cascading through test drives, gross bookings, and net retail deliveries
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#E5A93C]">
                End-to-End Yield{' '}
                {result.qualifiedLeads > 0
                  ? ((result.netDeliveries / result.qualifiedLeads) * 100).toFixed(1)
                  : '0.0'}
                %
              </span>
            </div>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.funnelStages} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="stage"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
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
                    formatter={(val) => [`${Number(val).toLocaleString('en-IN')} accounts`, 'Stage Volume']}
                  />
                  <Bar dataKey="count" barSize={48} radius={[1, 1, 0, 0]} isAnimationActive={false}>
                    {result.funnelStages.map((entry, idx) => (
                      <Cell
                        key={entry.stage}
                        fill={
                          idx === 3
                            ? '#10B981'
                            : idx === 2
                              ? '#E5A93C'
                              : idx === 1
                                ? '#A1A1AA'
                                : '#71717A'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <h3 className="text-xs font-semibold text-[#F4F4F5] mb-3">
              Funnel Stage Conversion &amp; Attrition Audit
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-[#27272D] text-[#A1A1AA]">
                    <th className="py-2 px-2 text-left font-medium">Funnel Stage</th>
                    <th className="py-2 px-2 text-right font-medium">Volume</th>
                    <th className="py-2 px-2 text-right font-medium">Top-of-Funnel Share</th>
                  </tr>
                </thead>
                <tbody>
                  {result.funnelStages.map((row) => (
                    <tr key={row.stage} className="border-b border-[#27272D] last:border-b-0">
                      <td className="py-2.5 px-2 text-left font-sans font-medium text-[#F4F4F5]">
                        {row.stage}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#E5A93C]">
                        {row.count.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2.5 px-2 text-right text-[#A1A1AA]">
                        {row.conversionPct.toFixed(1)}%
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

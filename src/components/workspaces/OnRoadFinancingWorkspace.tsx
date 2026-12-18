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
import { OnRoadFinancingInputs, OnRoadFinancingResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface OnRoadFinancingWorkspaceProps {
  inputs: OnRoadFinancingInputs;
  result: OnRoadFinancingResult;
  onChange: (next: OnRoadFinancingInputs) => void;
}

export const OnRoadFinancingWorkspace: React.FC<OnRoadFinancingWorkspaceProps> = ({
  inputs,
  result,
  onChange,
}) => {
  const update = (patch: Partial<OnRoadFinancingInputs>) => onChange({ ...inputs, ...patch });

  return (
    <div className="space-y-4">
      {/* Live KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">On-Road Price</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.onRoadPriceLakhs.toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Ex-Showroom ₹{result.exShowroomLakhs.toFixed(2)}L
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Monthly EMI</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            ₹{result.monthlyEmiInr.toLocaleString('en-IN')}/mo
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {inputs.loanTenureMonths}m @ {inputs.loanInterestAprPct.toFixed(1)}% APR
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Total Interest Outflow</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#EF4444] mt-0.5">
            ₹{result.totalInterestPayableLakhs.toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Principal ₹{result.loanPrincipalLakhs.toFixed(2)}L
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Year-5 Residual Value</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-0.5">
            ₹{result.fiveYearResidualLakhs.toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {result.fiveYearRetentionPct}% Value Retention
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Net 5-Yr Cost After Resale</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.netCostAfterResaleLakhs.toFixed(2)} L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            True 60-mo capital burn
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Registration, Credit &amp; Resale Parameters
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">Retail Economics</span>
          </div>

          <SliderControl
            label="State RTO &amp; Road Tax (%)"
            value={inputs.stateRtoTaxPct}
            min={0}
            max={22}
            step={0.5}
            displayValue={`${inputs.stateRtoTaxPct.toFixed(1)}%`}
            subLabel={`RTO Outlay: ₹${result.rtoAmountLakhs.toFixed(2)}L (0–2% EV / 10–20% ICE)`}
            onChange={(v) => update({ stateRtoTaxPct: v })}
          />

          <SliderControl
            label="Zero-Dep Comprehensive Insurance (₹L)"
            value={inputs.insuranceZeroDepLakhs}
            min={0.15}
            max={3.5}
            step={0.05}
            displayValue={`₹${inputs.insuranceZeroDepLakhs.toFixed(2)} L`}
            onChange={(v) => update({ insuranceZeroDepLakhs: v })}
          />

          <SliderControl
            label="Buyer Down Payment (%)"
            value={inputs.downPaymentPct}
            min={10}
            max={60}
            step={1}
            displayValue={`${inputs.downPaymentPct}% (₹${result.downPaymentLakhs.toFixed(2)}L)`}
            onChange={(v) => update({ downPaymentPct: v })}
          />

          <SliderControl
            label="Auto Loan Tenure (Months)"
            value={inputs.loanTenureMonths}
            min={12}
            max={84}
            step={6}
            displayValue={`${inputs.loanTenureMonths} months`}
            onChange={(v) => update({ loanTenureMonths: v })}
          />

          <SliderControl
            label="Auto Loan Interest APR (%)"
            value={inputs.loanInterestAprPct}
            min={6.5}
            max={14.5}
            step={0.1}
            displayValue={`${inputs.loanInterestAprPct.toFixed(1)}%`}
            onChange={(v) => update({ loanInterestAprPct: v })}
          />

          <SliderControl
            label="Brand Resale Strength Modifier (%)"
            value={inputs.resaleStrengthModifierPct}
            min={-10}
            max={10}
            step={1}
            displayValue={`${inputs.resaleStrengthModifierPct >= 0 ? '+' : ''}${inputs.resaleStrengthModifierPct}%`}
            subLabel="Adjusts 5-year used-car market demand retention"
            onChange={(v) => update({ resaleStrengthModifierPct: v })}
          />
        </div>

        {/* Right Charts & Cost Breakdown */}
        <div className="xl:col-span-8 space-y-4 min-w-0">
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  5-Year Depreciation Curve vs. Amortizing Loan Principal
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Track vehicle resale value, outstanding debt, and net owner equity across Years 0–5
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-[#71717A] inline-block rounded-[1px]" />
                  Loan Balance (₹L)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#E5A93C] inline-block" />
                  Vehicle Value (₹L)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-0.5 bg-[#10B981] inline-block" />
                  Owner Equity (₹L)
                </span>
              </div>
            </div>

            <div className="h-[245px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={result.depreciationCurve} margin={{ top: 8, right: 20, left: 0, bottom: 0 }}>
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
                    formatter={(val, name) => [
                      `₹${Number(val).toFixed(2)} Lakhs`,
                      name === 'loanBalanceLakhs'
                        ? 'Remaining Loan Balance'
                        : name === 'vehicleValueLakhs'
                          ? 'Market Resale Value'
                          : 'Owner Net Equity',
                    ]}
                  />
                  <Bar
                    dataKey="loanBalanceLakhs"
                    fill="#71717A"
                    fillOpacity={0.55}
                    barSize={26}
                    radius={[1, 1, 0, 0]}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="vehicleValueLakhs"
                    stroke="#E5A93C"
                    strokeWidth={2}
                    dot={{ r: 3.5, fill: '#E5A93C', strokeWidth: 0 }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="ownerEquityLakhs"
                    stroke="#10B981"
                    strokeWidth={2}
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
                  On-Road Acquisition Cost Stack
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Statutory taxes, TCS, insurance, and financing principal itemized in ₹ Lakhs
                </p>
              </div>
              <span className="font-mono text-xs text-[#E5A93C]">
                Total On-Road: ₹{result.onRoadPriceLakhs.toFixed(2)} L
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 font-mono text-xs tabular-nums">
              <div className="p-2.5 bg-[#09090B] border border-[#27272D] rounded-sm">
                <div className="text-[10px] text-[#71717A] uppercase">Ex-Showroom</div>
                <div className="text-[#F4F4F5] font-semibold mt-1">
                  ₹{result.exShowroomLakhs.toFixed(2)}L
                </div>
              </div>
              <div className="p-2.5 bg-[#09090B] border border-[#27272D] rounded-sm">
                <div className="text-[10px] text-[#71717A] uppercase">State RTO</div>
                <div className="text-[#F4F4F5] font-semibold mt-1">
                  ₹{result.rtoAmountLakhs.toFixed(2)}L
                </div>
              </div>
              <div className="p-2.5 bg-[#09090B] border border-[#27272D] rounded-sm">
                <div className="text-[10px] text-[#71717A] uppercase">TCS + FASTag</div>
                <div className="text-[#F4F4F5] font-semibold mt-1">
                  ₹{result.tcsAndFastagLakhs.toFixed(2)}L
                </div>
              </div>
              <div className="p-2.5 bg-[#09090B] border border-[#27272D] rounded-sm">
                <div className="text-[10px] text-[#71717A] uppercase">Zero-Dep Ins.</div>
                <div className="text-[#F4F4F5] font-semibold mt-1">
                  ₹{result.insuranceLakhs.toFixed(2)}L
                </div>
              </div>
              <div className="p-2.5 bg-[#09090B] border border-[#27272D] rounded-sm">
                <div className="text-[10px] text-[#71717A] uppercase">Down Payment</div>
                <div className="text-[#E5A93C] font-semibold mt-1">
                  ₹{result.downPaymentLakhs.toFixed(2)}L
                </div>
              </div>
              <div className="p-2.5 bg-[#09090B] border border-[#27272D] rounded-sm">
                <div className="text-[10px] text-[#71717A] uppercase">Loan Principal</div>
                <div className="text-[#10B981] font-semibold mt-1">
                  ₹{result.loanPrincipalLakhs.toFixed(2)}L
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

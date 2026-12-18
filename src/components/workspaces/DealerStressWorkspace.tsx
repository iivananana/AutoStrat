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
import { DealerStressInputs, DealerStressResult } from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface DealerStressWorkspaceProps {
  inputs: DealerStressInputs;
  baselineDefaults: DealerStressInputs;
  result: DealerStressResult;
  onChange: (next: DealerStressInputs) => void;
}

export const DealerStressWorkspace: React.FC<DealerStressWorkspaceProps> = ({
  inputs,
  baselineDefaults,
  result,
  onChange,
}) => {
  const update = (patch: Partial<DealerStressInputs>) => onChange({ ...inputs, ...patch });

  const flowMin = baselineDefaults.monthlyRetail < 500 ? 10 : 500;
  const flowMax = Math.max(25000, Math.ceil((baselineDefaults.monthlyWholesale * 2) / 500) * 500);
  const flowStep = baselineDefaults.monthlyRetail < 500 ? 5 : 50;

  return (
    <div className="space-y-4">
      {/* KPI Readout Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Working Capital Locked</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{result.workingCapitalLockedCr.toLocaleString('en-IN')} Cr
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {result.activeDealerStockUnits.toLocaleString('en-IN')} vehicles in yard
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Daily Interest Burn / Vehicle</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            ₹{result.dailyInterestBurnPerVehicleInr.toLocaleString('en-IN')} / day
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            ₹{result.monthlyFloorplanDragCr.toFixed(2)} Cr/mo channel carry
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">FADA 21-Day Variance</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.stockDaysDelta <= 0
                ? 'text-[#10B981]'
                : result.stockDaysDelta <= 9
                  ? 'text-[#E5A93C]'
                  : 'text-[#EF4444]'
            }`}
          >
            {result.stockDaysDelta >= 0 ? '+' : ''}
            {result.stockDaysDelta} Days
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Active: {inputs.dealerStockDays}d vs. 21d Norm
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Net Dealer Gross Margin</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.netDealerMarginPct >= 2.0
                ? 'text-[#10B981]'
                : result.netDealerMarginPct >= 0.5
                  ? 'text-[#E5A93C]'
                  : 'text-[#EF4444]'
            }`}
          >
            {result.netDealerMarginPct.toFixed(2)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Base {result.baseDealerMarginPct.toFixed(1)}% front-end
          </div>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-4 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Channel Inventory &amp; Floorplan Stress Levers
            </h3>
          </div>

          <SliderControl
            label="Monthly Wholesale Dispatches"
            value={inputs.monthlyWholesale}
            min={flowMin}
            max={flowMax}
            step={flowStep}
            displayValue={`${inputs.monthlyWholesale.toLocaleString('en-IN')} u/mo`}
            onChange={(v) => update({ monthlyWholesale: v })}
          />

          <SliderControl
            label="Monthly Retail Off-Take (VAHAN)"
            value={inputs.monthlyRetail}
            min={flowMin}
            max={flowMax}
            step={flowStep}
            displayValue={`${inputs.monthlyRetail.toLocaleString('en-IN')} u/mo`}
            subLabel={`Monthly Stock Delta: ${result.monthlyNetAccretionUnits >= 0 ? '+' : ''}${result.monthlyNetAccretionUnits.toLocaleString('en-IN')} units`}
            onChange={(v) => update({ monthlyRetail: v })}
          />

          <SliderControl
            label="Dealer Stock Days (vs. 21-Day FADA Norm)"
            value={inputs.dealerStockDays}
            min={15}
            max={60}
            step={1}
            displayValue={`${inputs.dealerStockDays} Days`}
            subLabel={
              inputs.dealerStockDays > 21
                ? `Over-stocked by ${inputs.dealerStockDays - 21} days`
                : `Healthy buffer (${21 - inputs.dealerStockDays}d under FADA limit)`
            }
            onChange={(v) => update({ dealerStockDays: v })}
          />

          <SliderControl
            label="Floorplan Interest Rate (% p.a.)"
            value={inputs.floorplanInterestPct}
            min={7.5}
            max={14.5}
            step={0.1}
            displayValue={`${inputs.floorplanInterestPct.toFixed(1)}% APR`}
            onChange={(v) => update({ floorplanInterestPct: v })}
          />

          <SliderControl
            label="Year-End VIN Discounting (%)"
            value={inputs.yearEndVinDiscountPct}
            min={0.0}
            max={8.0}
            step={0.1}
            displayValue={`${inputs.yearEndVinDiscountPct.toFixed(1)}%`}
            subLabel="Dealer-borne clearance discount on aging VIN stock"
            onChange={(v) => update({ yearEndVinDiscountPct: v })}
          />
        </div>

        <div className="xl:col-span-8 space-y-4 min-w-0">
          {/* Net Dealer Gross Margin Erosion Waterfall */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xs font-semibold text-[#F4F4F5]">
                  Net Dealer Gross Margin Erosion Waterfall (%)
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Erosion from front-end wholesale margin due to floorplan interest carry and VIN clearance
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#A1A1AA]">
                FADA Benchmark: 21 Days
              </span>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={result.erosionWaterfall}
                  margin={{ top: 10, right: 20, left: 0, bottom: 4 }}
                >
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="stage"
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
                    formatter={(_val, _name, item) => {
                      const d = item?.payload?.deltaPct ?? 0;
                      return [`${d >= 0 ? '+' : ''}${Number(d).toFixed(2)}%`, 'Margin Impact'];
                    }}
                  />
                  <Bar dataKey="pct" barSize={42} radius={[1, 1, 0, 0]} isAnimationActive={false}>
                    {result.erosionWaterfall.map((entry) => {
                      const fill =
                        entry.tone === 'positive'
                          ? '#10B981'
                          : entry.tone === 'negative'
                            ? '#EF4444'
                            : entry.tone === 'accent'
                              ? '#E5A93C'
                              : '#71717A';
                      return <Cell key={entry.stage} fill={fill} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* FADA Risk Diagnostic Breakdown (Hairline-divided, zero nested borders) */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <h3 className="text-xs font-semibold text-[#F4F4F5] mb-3 pb-2 border-b border-[#27272D]">
              Channel Stress Diagnostic Summary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#27272D] text-xs">
              <div className="pb-3 sm:pb-0 sm:pr-4">
                <div className="text-[11px] text-[#A1A1AA]">Monthly Wholesale vs. Retail Gap</div>
                <div
                  className={`font-mono text-sm font-semibold tabular-nums mt-1 ${
                    result.monthlyNetAccretionUnits > 0 ? 'text-[#E5A93C]' : 'text-[#10B981]'
                  }`}
                >
                  {result.monthlyNetAccretionUnits >= 0 ? '+' : ''}
                  {result.monthlyNetAccretionUnits.toLocaleString('en-IN')} units/mo
                </div>
                <div className="text-[11px] text-[#71717A] mt-0.5">
                  {result.monthlyNetAccretionUnits > 0
                    ? 'Net inventory build at dealership yards'
                    : 'Healthy channel destocking pace'}
                </div>
              </div>

              <div className="py-3 sm:py-0 sm:px-4">
                <div className="text-[11px] text-[#A1A1AA]">Floorplan Margin Drag</div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#EF4444] mt-1">
                  -{result.floorplanDragPct.toFixed(2)}%
                </div>
                <div className="text-[11px] text-[#71717A] mt-0.5">
                  Interest carry over {inputs.dealerStockDays} inventory days
                </div>
              </div>

              <div className="pt-3 sm:pt-0 sm:pl-4">
                <div className="text-[11px] text-[#A1A1AA]">VIN Discounting Drag</div>
                <div className="font-mono text-sm font-semibold tabular-nums text-[#EF4444] mt-1">
                  -{result.vinDiscountDragPct.toFixed(2)}%
                </div>
                <div className="text-[11px] text-[#71717A] mt-0.5">
                  Dealer-absorbed clearance share
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

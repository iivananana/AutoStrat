import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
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
import { MANUFACTURING_CLUSTERS, SUBSYSTEM_LABELS } from '../../data/vehicles';
import {
  BomOptimizationResult,
  BomOptimizerInputs,
  ManufacturingClusterId,
  SubsystemId,
  VehicleModel,
} from '../../types/automotive';
import { SliderControl } from '../SliderControl';

interface BomTeardownWorkspaceProps {
  vehicle: VehicleModel;
  inputs: BomOptimizerInputs;
  result: BomOptimizationResult;
  onChange: (next: BomOptimizerInputs) => void;
}

const SUBSYSTEM_ORDER: SubsystemId[] = [
  'powertrain',
  'biw',
  'electronics',
  'chassis',
  'interior',
  'thermal',
];

export const BomTeardownWorkspace: React.FC<BomTeardownWorkspaceProps> = ({
  vehicle,
  inputs,
  result,
  onChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const cluster = MANUFACTURING_CLUSTERS[inputs.clusterId];

  const updateSubsystem = (id: SubsystemId, costInr: number) => {
    onChange({
      ...inputs,
      subsystems: {
        ...inputs.subsystems,
        [id]: costInr,
      },
    });
  };

  const filteredComponents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return vehicle.components;
    return vehicle.components.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        SUBSYSTEM_LABELS[c.subsystem].toLowerCase().includes(q) ||
        c.status.toLowerCase().includes(q) ||
        MANUFACTURING_CLUSTERS[c.recommendedCluster].name.toLowerCase().includes(q)
    );
  }, [searchQuery, vehicle.components]);

  return (
    <div className="space-y-4">
      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Direct BOM Subtotal</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F4F4F5] mt-0.5">
            ₹{(result.baselineBomInr / 100000).toFixed(2)}L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            ₹{result.baselineBomInr.toLocaleString('en-IN')} / unit
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Should-Cost Target BOM</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            ₹{(result.targetShouldCostInr / 100000).toFixed(2)}L
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Incl. duty &amp; cluster freight
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Net VAVE Impact / Unit</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
              result.netVaveSavingsInr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {result.netVaveSavingsInr >= 0 ? '+' : '-'}₹
            {Math.abs(result.netVaveSavingsInr).toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {result.netVaveSavingsPct >= 0 ? 'Savings' : 'Cost Creep'}:{' '}
            {Math.abs(result.netVaveSavingsPct).toFixed(2)}%
          </div>
        </div>

        <div className="bg-[#121215] border border-[#27272D] rounded-sm p-3">
          <div className="text-[11px] text-[#A1A1AA]">Import Duty Exposure</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
            ₹{result.importDutyDragInr.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {result.importedSharePct}% imported content
          </div>
        </div>
      </div>

      {/* Main Split: Controls + Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="xl:col-span-5 bg-[#121215] border border-[#27272D] rounded-sm p-4 space-y-4">
          <div className="border-b border-[#27272D] pb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Subsystem Allocation &amp; Localization Levers
            </h3>
            <span className="font-mono text-[11px] text-[#71717A]">6 Subsystems</span>
          </div>

          {/* Cluster Dropdown */}
          <div className="space-y-1.5">
            <label htmlFor="cluster-select" className="block text-xs font-medium text-[#A1A1AA]">
              Target Indian Manufacturing Cluster
            </label>
            <select
              id="cluster-select"
              value={inputs.clusterId}
              onChange={(e) =>
                onChange({ ...inputs, clusterId: e.target.value as ManufacturingClusterId })
              }
              className="w-full bg-[#1B1B20] border border-[#27272D] rounded-sm px-2.5 py-2 text-xs text-[#F4F4F5] focus:outline-none focus:border-[#E5A93C]"
            >
              {Object.values(MANUFACTURING_CLUSTERS).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.state})
                </option>
              ))}
            </select>
            <div className="bg-[#1B1B20] rounded-sm p-2.5 text-[11px] text-[#A1A1AA] space-y-1">
              <div className="flex items-center justify-between font-mono tabular-nums text-[#F4F4F5]">
                <span>Supplier Density: {cluster.supplierDensityScore}/100</span>
                <span>Freight: ₹{cluster.logisticsCostPerUnitInr.toLocaleString('en-IN')}/u</span>
              </div>
              <p className="leading-relaxed">{cluster.strengths}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-[#27272D]">
            <SliderControl
              label="Localization Rate (%)"
              value={inputs.localizationRatePct}
              min={10}
              max={98}
              step={1}
              displayValue={`${inputs.localizationRatePct}%`}
              onChange={(v) => onChange({ ...inputs, localizationRatePct: v })}
            />
            <SliderControl
              label="Weighted Import Duty (%)"
              value={inputs.importDutyPct}
              min={2.5}
              max={35.0}
              step={0.5}
              displayValue={`${inputs.importDutyPct.toFixed(1)}%`}
              onChange={(v) => onChange({ ...inputs, importDutyPct: v })}
            />
          </div>

          {/* 6 Subsystem Cost Sliders */}
          <div className="space-y-3 pt-2 border-t border-[#27272D]">
            {SUBSYSTEM_ORDER.map((subId) => {
              const val = inputs.subsystems[subId];
              const baseVal = vehicle.bomDefaults.subsystems[subId];
              const maxCost = Math.max(subId === 'powertrain' ? 850000 : 350000, Math.ceil(baseVal * 2 / 10000) * 10000);
              const step = maxCost > 1000000 ? 5000 : 1000;
              return (
                <SliderControl
                  key={subId}
                  label={SUBSYSTEM_LABELS[subId]}
                  value={val}
                  min={15000}
                  max={maxCost}
                  step={step}
                  displayValue={`₹${val.toLocaleString('en-IN')}`}
                  onChange={(v) => updateSubsystem(subId, v)}
                />
              );
            })}
          </div>
        </div>

        {/* Right Visuals */}
        <div className="xl:col-span-7 space-y-4 min-w-0">
          {/* Ranked Cost-Driver Bar Chart */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="mb-3">
              <h3 className="text-xs font-semibold text-[#F4F4F5]">
                Ranked Subsystem Cost Drivers (₹ / Vehicle)
              </h3>
              <p className="text-[11px] text-[#A1A1AA]">
                Sorted descending by landed unit allocation and share of total BOM
              </p>
            </div>

            <div className="h-[225px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={result.rankedSubsystems}
                  layout="vertical"
                  margin={{ top: 4, right: 24, left: 10, bottom: 4 }}
                >
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                    axisLine={{ stroke: '#27272D' }}
                  />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={165}
                    stroke="#71717A"
                    tick={{ fill: '#F4F4F5', fontSize: 11 }}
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
                      `₹${Number(val).toLocaleString('en-IN')} (${item?.payload?.sharePct ?? 0}%)`,
                      'Subsystem Cost',
                    ]}
                  />
                  <Bar dataKey="costInr" barSize={18} radius={[0, 1, 1, 0]} isAnimationActive={false}>
                    {result.rankedSubsystems.map((entry, idx) => (
                      <Cell
                        key={entry.id}
                        fill={idx === 0 ? '#E5A93C' : idx === 1 ? '#A1A1AA' : '#52525B'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Should-Cost Savings Waterfall */}
          <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
            <div className="mb-3">
              <h3 className="text-xs font-semibold text-[#F4F4F5]">
                Should-Cost VAVE Savings Bridge (₹ / Vehicle)
              </h3>
              <p className="text-[11px] text-[#A1A1AA]">
                Impact of localization delta, duty optimization, and regional cluster shift
              </p>
            </div>

            <div className="h-[205px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={result.waterfallSeries}
                  margin={{ top: 8, right: 16, left: 4, bottom: 4 }}
                >
                  <CartesianGrid stroke="#27272D" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="stage"
                    stroke="#71717A"
                    tick={{ fill: '#A1A1AA', fontSize: 10.5 }}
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
                    formatter={(_val, _name, item) => {
                      const d = item?.payload?.deltaInr ?? 0;
                      const sign = item?.payload?.isTotal ? '' : d < 0 ? '-' : '+';
                      return [`${sign}₹${Math.abs(d).toLocaleString('en-IN')}`, 'Bridge Impact'];
                    }}
                  />
                  <Bar dataKey="valueInr" barSize={32} radius={[1, 1, 0, 0]} isAnimationActive={false}>
                    {result.waterfallSeries.map((entry) => {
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
        </div>
      </div>

      {/* Searchable Component-Level Teardown Table */}
      <div className="bg-[#121215] border border-[#27272D] rounded-sm p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-xs font-semibold text-[#F4F4F5]">
              Component-Level Teardown &amp; Tier-1 Sourcing Matrix
            </h3>
            <p className="text-[11px] text-[#A1A1AA]">
              Search across components, subsystems, import status, or recommended supplier clusters
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search
              className="w-3.5 h-3.5 text-[#71717A] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter components or cluster..."
              aria-label="Filter teardown components"
              className="w-full bg-[#1B1B20] border border-[#27272D] rounded-sm pl-8 pr-3 py-1.5 text-xs text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none focus:border-[#E5A93C]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#27272D] text-[#A1A1AA] text-[11px]">
                <th className="py-2 px-2 text-left font-medium">Component</th>
                <th className="py-2 px-2 text-left font-medium">Subsystem</th>
                <th className="py-2 px-2 text-right font-medium">% of Vehicle Cost</th>
                <th className="py-2 px-2 text-left font-medium">Sourcing Status</th>
                <th className="py-2 px-2 text-left font-medium">Recommended Tier-1 Cluster</th>
              </tr>
            </thead>
            <tbody>
              {filteredComponents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-xs text-[#71717A]">
                    No teardown components match &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredComponents.map((comp) => {
                  const statusTone =
                    comp.status === 'Local'
                      ? 'text-[#10B981]'
                      : comp.status === 'Imported'
                        ? 'text-[#EF4444]'
                        : 'text-[#E5A93C]';
                  return (
                    <tr
                      key={comp.id}
                      className="border-b border-[#27272D] last:border-b-0 hover:bg-[#1B1B20]/70 transition-colors"
                    >
                      <td className="py-2 px-2 text-[#F4F4F5] font-medium">
                        <div>{comp.name}</div>
                        <div className="text-[11px] text-[#71717A] font-normal">
                          {comp.tier1SupplierNote}
                        </div>
                      </td>
                      <td className="py-2 px-2 text-[#A1A1AA] whitespace-nowrap">
                        {SUBSYSTEM_LABELS[comp.subsystem]}
                      </td>
                      <td className="py-2 px-2 text-right font-mono tabular-nums text-[#F4F4F5]">
                        {comp.costSharePct.toFixed(1)}%
                      </td>
                      <td className={`py-2 px-2 font-mono text-[11px] whitespace-nowrap ${statusTone}`}>
                        {comp.status}
                      </td>
                      <td className="py-2 px-2 text-[#A1A1AA] whitespace-nowrap">
                        {MANUFACTURING_CLUSTERS[comp.recommendedCluster].name}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

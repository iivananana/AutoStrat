import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { usePreferences } from '../contexts/PreferencesContext';
import { getBaselineBomTotalInr, OEM_TABS, VEHICLE_CATALOG } from '../data/vehicles';
import { formatCrores, formatInrExact, formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import {
  calculateDealerStress,
  calculatePlantArbitrage,
  calculatePowertrainTco,
  calculateProfitPool,
} from '../utils/calculations';
import { VehicleImage } from '../components/VehicleImage';

const PRESETS: Array<{ label: string; ids: string[] }> = [
  {
    label: 'Mid-SUV Leaders',
    ids: ['maruti-grand-vitara', 'hyundai-creta', 'kia-seltos', 'skoda-kushaq'],
  },
  {
    label: 'Born-Electric SUVs',
    ids: ['mahindra-be6', 'tata-curvv-ev', 'byd-atto-3', 'hyundai-creta-ev'],
  },
  {
    label: 'Compact Sub-4m SUVs',
    ids: ['tata-nexon', 'maruti-brezza', 'kia-sonet', 'mahindra-xuv3xo'],
  },
  {
    label: 'Luxury Executive Sedans',
    ids: ['bmw-3-series-lwb', 'mb-c-class', 'audi-a4', 'bmw-5-series-lwb'],
  },
];

export const BenchmarkingPage: React.FC = () => {
  const { numberFormat } = usePreferences();
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'maruti-grand-vitara',
    'hyundai-creta',
    'toyota-hyryder',
  ]);
  const [addVehicleId, setAddVehicleId] = useState<string>(VEHICLE_CATALOG[0].id);

  const selectedVehicles = useMemo(
    () =>
      selectedIds
        .map((id) => VEHICLE_CATALOG.find((v) => v.id === id))
        .filter((v): v is NonNullable<typeof v> => Boolean(v)),
    [selectedIds]
  );

  const rows = useMemo(() => {
    return selectedVehicles.map((v) => {
      const profit = calculateProfitPool(v.profitPoolDefaults);
      const tco = calculatePowertrainTco(v, v.tcoDefaults);
      const plant = calculatePlantArbitrage(v, v.plantDefaults);
      const dealer = calculateDealerStress(v, v.dealerDefaults);
      const bomTotal = getBaselineBomTotalInr(v);
      return {
        vehicle: v,
        profit,
        tco,
        plant,
        dealer,
        bomTotal,
      };
    });
  }, [selectedVehicles]);

  const chartData = useMemo(
    () =>
      rows.map((r) => ({
        name: r.vehicle.name,
        grossMarginPct: Number(r.vehicle.profitPoolDefaults.grossMarginPct.toFixed(1)),
        ebitdaMarginPct: Number(r.profit.ebitdaMarginPct.toFixed(1)),
        utilizationPct: Number(r.plant.utilizationPct.toFixed(1)),
      })),
    [rows]
  );

  const handleAdd = () => {
    if (selectedIds.includes(addVehicleId) || selectedIds.length >= 4) return;
    soundEngine.play('activate');
    setSelectedIds((prev) => [...prev, addVehicleId]);
  };

  const handleRemove = (id: string) => {
    if (selectedIds.length <= 2) return;
    soundEngine.play('tick');
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#252528] pb-4">
        <div>
          <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
            Competitive Intelligence
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
            Multi-Model Unit Economics Benchmarking
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Compare 2 to 4 Indian passenger vehicles across ASP, BOM structure, EBITDA margin, TCO parity, and channel economics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                soundEngine.play('activate');
                setSelectedIds(p.ids);
              }}
              className="px-3 py-1.5 text-xs font-medium bg-[#101012] border border-[#252528] rounded-sm text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-[#E5A93C]"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Selection Bar */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {selectedVehicles.map((v) => (
            <div
              key={v.id}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#151518] border border-[#E5A93C]/60 rounded-sm text-xs"
            >
              <span className="font-medium text-[#F5F5F7]">
                {v.oemName.split(' ')[0]} {v.name}
              </span>
              {selectedVehicles.length > 2 && (
                <button
                  type="button"
                  aria-label={`Remove ${v.name}`}
                  onClick={() => handleRemove(v.id)}
                  className="text-[#71717A] hover:text-[#EF4444]"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              )}
            </div>
          ))}
        </div>

        {selectedIds.length < 4 && (
          <div className="flex items-center gap-2">
            <select
              aria-label="Add vehicle to benchmark"
              value={addVehicleId}
              onChange={(e) => setAddVehicleId(e.target.value)}
              className="bg-[#080809] border border-[#252528] rounded-sm px-2.5 py-1.5 text-xs text-[#F5F5F7] focus:outline-none focus:border-[#E5A93C]"
            >
              {OEM_TABS.filter((o) => o.id !== 'custom').map((oem) => (
                <optgroup key={oem.id} label={oem.name}>
                  {VEHICLE_CATALOG.filter((v) => v.oemId === oem.id).map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} (₹{v.startingExShowroomLakhs.toFixed(2)}L)
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#E5A93C] text-[#080809] text-xs font-semibold rounded-sm hover:bg-[#F0BC52]"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Add ({selectedIds.length}/4)</span>
            </button>
          </div>
        )}
      </div>

      {/* Visual Side-by-Side Matrix */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-[#252528]">
              <th className="p-4 w-52 text-[11px] font-mono uppercase tracking-wider text-[#71717A] align-bottom">
                Metric
              </th>
              {rows.map((r) => (
                <th key={r.vehicle.id} className="p-4 align-top min-w-[200px] border-l border-[#252528]">
                  <div className="aspect-video w-full bg-[#121215] border border-[#252528] rounded-sm overflow-hidden mb-3">
                    <VehicleImage vehicle={r.vehicle} compact />
                  </div>
                  <div className="text-[10.5px] font-mono uppercase text-[#E5A93C]">
                    {r.vehicle.oemName}
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <span className="font-display text-sm font-semibold text-[#F5F5F7]">
                      {r.vehicle.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/app/vehicles/${r.vehicle.slug}`)}
                      aria-label={`Inspect ${r.vehicle.name}`}
                      className="text-[#71717A] hover:text-[#E5A93C]"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#252528] text-xs font-mono tabular-nums">
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Segment &amp; Powertrain</td>
              {rows.map((r) => (
                <td key={r.vehicle.id} className="p-3.5 border-l border-[#252528] font-sans text-[#F5F5F7]">
                  {r.vehicle.segmentDetail} · {r.vehicle.powertrain.split(' ')[0]}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Starting Ex-Showroom</td>
              {rows.map((r) => (
                <td key={r.vehicle.id} className="p-3.5 border-l border-[#252528] text-[#F5F5F7]">
                  {formatLakhs(r.vehicle.startingExShowroomLakhs, numberFormat)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Ex-Factory ASP</td>
              {rows.map((r) => (
                <td key={r.vehicle.id} className="p-3.5 border-l border-[#252528] text-[#F5F5F7]">
                  {formatLakhs(r.vehicle.profitPoolDefaults.exFactoryAspLakhs, numberFormat)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Monthly Volume Baseline</td>
              {rows.map((r) => (
                <td key={r.vehicle.id} className="p-3.5 border-l border-[#252528] text-[#F5F5F7]">
                  {r.vehicle.profitPoolDefaults.monthlyVolume.toLocaleString('en-IN')} units
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Direct BOM Cost</td>
              {rows.map((r) => (
                <td key={r.vehicle.id} className="p-3.5 border-l border-[#252528] text-[#E5A93C]">
                  {formatInrExact(r.bomTotal, numberFormat)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Quarterly Revenue</td>
              {rows.map((r) => (
                <td key={r.vehicle.id} className="p-3.5 border-l border-[#252528] text-[#F5F5F7]">
                  {formatCrores(r.profit.quarterlyRevenueCr, numberFormat)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Quarterly EBITDA</td>
              {rows.map((r) => (
                <td
                  key={r.vehicle.id}
                  className={`p-3.5 border-l border-[#252528] font-semibold ${
                    r.profit.ebitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                  }`}
                >
                  {formatCrores(r.profit.ebitdaCr, numberFormat)} ({r.profit.ebitdaMarginPct.toFixed(1)}%)
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">5-Yr BEV TCO</td>
              {rows.map((r) => (
                <td key={r.vehicle.id} className="p-3.5 border-l border-[#252528] text-[#F5F5F7]">
                  {formatLakhs(r.tco.fiveYearSelectedBreakdown.bevTotalLakhs, numberFormat)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Plant Utilization</td>
              {rows.map((r) => (
                <td key={r.vehicle.id} className="p-3.5 border-l border-[#252528] text-[#F5F5F7]">
                  {r.plant.utilizationPct.toFixed(1)}%
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3.5 font-sans text-[#A1A1AA]">Net Dealer Margin</td>
              {rows.map((r) => (
                <td
                  key={r.vehicle.id}
                  className={`p-3.5 border-l border-[#252528] ${
                    r.dealer.netDealerMarginPct >= 1.5 ? 'text-[#10B981]' : 'text-[#E5A93C]'
                  }`}
                >
                  {r.dealer.netDealerMarginPct.toFixed(2)}%
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Comparative Margin Chart */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-3">
        <div>
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
            Margin &amp; Capacity Utilization Comparison (%)
          </h2>
          <p className="text-[11px] text-[#71717A]">
            Gross margin vs net EBITDA margin and baseline plant utilization across selected models
          </p>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid stroke="#252528" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#A1A1AA', fontSize: 11 }}
                axisLine={{ stroke: '#252528' }}
                tickLine={false}
              />
              <YAxis tick={{ fill: '#71717A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151518',
                  border: '1px solid #252528',
                  fontSize: '12px',
                  color: '#F5F5F7',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="grossMarginPct" name="Gross Margin %" fill="#A1A1AA" radius={[2, 2, 0, 0]} />
              <Bar dataKey="ebitdaMarginPct" name="EBITDA Margin %" fill="#E5A93C" radius={[2, 2, 0, 0]} />
              <Bar dataKey="utilizationPct" name="Plant Util %" fill="#10B981" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

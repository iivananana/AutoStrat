import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BatteryCharging,
  Bookmark,
  Building2,
  Calculator,
  Crosshair,
  Factory,
  Filter,
  GitCompareArrows,
  GitMerge,
  Grid3X3,
  Layers,
  Leaf,
  Percent,
  Scale,
  ShieldPlus,
  SlidersHorizontal,
  Store,
  TrendingUp,
  Warehouse,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { OEM_TABS, VEHICLE_CATALOG } from '../data/vehicles';
import { listUserScenarios, SavedScenarioRecord } from '../lib/firebase';
import { formatCrores, formatInrExact, formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import {
  calculateAftersalesLtv,
  calculateBaasModel,
  calculateBomOptimization,
  calculateCafeCompliance,
  calculateCannibalization,
  calculateChannelMix,
  calculateCompetitiveBenchmark,
  calculateDealerStress,
  calculateLaunchFunnel,
  calculateNetworkExpansion,
  calculateOnRoadFinancing,
  calculatePlantArbitrage,
  calculatePowertrainTco,
  calculatePriceElasticity,
  calculateProfitPool,
  calculateVariantMix,
} from '../utils/calculations';
import { VehicleImage } from '../components/VehicleImage';
import { SimulationState, VehicleModel, WorkspaceId } from '../types/automotive';

interface OverviewPageProps {
  activeVehicle: VehicleModel;
  simState: SimulationState;
  onLoadScenario: (scenario: SavedScenarioRecord) => void;
  onLaunchWorkspace: (workspaceRoute: string, workspaceId: WorkspaceId) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  activeVehicle,
  simState,
  onLoadScenario,
  onLaunchWorkspace,
}) => {
  const { user } = useAuth();
  const { numberFormat } = usePreferences();
  const [recentScenarios, setRecentScenarios] = useState<SavedScenarioRecord[]>([]);
  const [scenariosLoading, setScenariosLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setScenariosLoading(true);
    listUserScenarios(user.uid)
      .then((rows) => setRecentScenarios(rows.slice(0, 4)))
      .catch(() => setRecentScenarios([]))
      .finally(() => setScenariosLoading(false));
  }, [user]);

  const profitResult = useMemo(() => calculateProfitPool(simState.profitPool), [simState.profitPool]);
  const variantMixResult = useMemo(
    () => calculateVariantMix(activeVehicle, simState.variantMix),
    [activeVehicle, simState.variantMix]
  );
  const bomResult = useMemo(
    () => calculateBomOptimization(activeVehicle, simState.bom),
    [activeVehicle, simState.bom]
  );
  const tcoResult = useMemo(
    () => calculatePowertrainTco(activeVehicle, simState.tco),
    [activeVehicle, simState.tco]
  );
  const cafeResult = useMemo(
    () => calculateCafeCompliance(activeVehicle, simState.cafe),
    [activeVehicle, simState.cafe]
  );
  const plantResult = useMemo(
    () => calculatePlantArbitrage(activeVehicle, simState.plant),
    [activeVehicle, simState.plant]
  );
  const dealerResult = useMemo(
    () => calculateDealerStress(activeVehicle, simState.dealer),
    [activeVehicle, simState.dealer]
  );
  const onRoadResult = useMemo(
    () => calculateOnRoadFinancing(activeVehicle, simState.onRoad),
    [activeVehicle, simState.onRoad]
  );
  const competitiveResult = useMemo(
    () => calculateCompetitiveBenchmark(activeVehicle, VEHICLE_CATALOG, simState.competitive),
    [activeVehicle, simState.competitive]
  );
  const cannibalizationResult = useMemo(
    () => calculateCannibalization(activeVehicle, simState.cannibalization),
    [activeVehicle, simState.cannibalization]
  );
  const baasResult = useMemo(
    () => calculateBaasModel(activeVehicle, simState.baas),
    [activeVehicle, simState.baas]
  );
  const elasticityResult = useMemo(
    () => calculatePriceElasticity(activeVehicle, simState.elasticity),
    [activeVehicle, simState.elasticity]
  );
  const networkResult = useMemo(
    () => calculateNetworkExpansion(activeVehicle, simState.network),
    [activeVehicle, simState.network]
  );
  const funnelResult = useMemo(
    () => calculateLaunchFunnel(activeVehicle, simState.funnel),
    [activeVehicle, simState.funnel]
  );
  const channelMixResult = useMemo(
    () => calculateChannelMix(activeVehicle, simState.channelMix),
    [activeVehicle, simState.channelMix]
  );
  const aftersalesResult = useMemo(
    () => calculateAftersalesLtv(activeVehicle, simState.aftersales),
    [activeVehicle, simState.aftersales]
  );

  const oemComparisonData = useMemo(() => {
    return OEM_TABS.filter((o) => o.id !== 'custom').map((oem) => {
      const models = VEHICLE_CATALOG.filter((v) => v.oemId === oem.id);
      let totalRevCr = 0;
      let totalEbitdaCr = 0;
      for (const m of models) {
        const res = calculateProfitPool(m.profitPoolDefaults);
        totalRevCr += res.quarterlyRevenueCr;
        totalEbitdaCr += res.ebitdaCr;
      }
      const avgMarginPct = totalRevCr > 0 ? (totalEbitdaCr / totalRevCr) * 100 : 0;
      return {
        oem: oem.shortCode,
        modelsCount: models.length,
        quarterlyEbitdaCr: Number(totalEbitdaCr.toFixed(0)),
        ebitdaMarginPct: Number(avgMarginPct.toFixed(1)),
      };
    });
  }, []);

  const modules: Array<{
    title: string;
    route: string;
    workspaceId: WorkspaceId;
    metric: string;
    desc: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }> = [
    {
      title: 'Profit-Pool & Unit Econ',
      route: '/app/unit-economics',
      workspaceId: 'profit-pool',
      metric: `${formatCrores(profitResult.ebitdaCr, numberFormat)} (${profitResult.ebitdaMarginPct.toFixed(1)}%)`,
      desc: 'Volume elasticity, discounting drag & 5×5 matrix',
      icon: TrendingUp,
    },
    {
      title: 'Variant Mix & Features',
      route: '/app/variant-mix',
      workspaceId: 'variant-mix',
      metric: `${variantMixResult.weightedGrossMarginPct.toFixed(1)}% GM`,
      desc: 'Entry/Mid/Top trim mix, ADAS & sunroof pack lift',
      icon: SlidersHorizontal,
    },
    {
      title: 'BOM & VAVE Teardown',
      route: '/app/bom',
      workspaceId: 'bom-teardown',
      metric: formatInrExact(bomResult.targetShouldCostInr, numberFormat),
      desc: '6-subsystem teardown & Tier-1 localization hubs',
      icon: Layers,
    },
    {
      title: 'Powertrain TCO & PLI',
      route: '/app/powertrain',
      workspaceId: 'powertrain-tco',
      metric: `BEV ${formatLakhs(tcoResult.fiveYearSelectedBreakdown.bevTotalLakhs, numberFormat)}`,
      desc: 'ICE vs Hybrid vs BEV parity & 13–18% PLI eligibility',
      icon: Zap,
    },
    {
      title: 'CAFE-III Compliance',
      route: '/app/cafe-compliance',
      workspaceId: 'cafe-compliance',
      metric: `${cafeResult.weightedFleetCo2Gkm.toFixed(1)} g/km (${cafeResult.status})`,
      desc: 'Weight-linked CO2 ceiling, super-credits & BEE fines',
      icon: Leaf,
    },
    {
      title: 'Plant & Export Arbitrage',
      route: '/app/manufacturing',
      workspaceId: 'plant-arbitrage',
      metric: `${plantResult.utilizationPct.toFixed(1)}% Utilized`,
      desc: 'Capacity absorption & export FOB margin arbitrage',
      icon: Factory,
    },
    {
      title: 'Dealer Working Capital',
      route: '/app/dealer-economics',
      workspaceId: 'dealer-stress',
      metric: `${dealerResult.netDealerMarginPct.toFixed(2)}% Net Margin`,
      desc: 'FADA 21-day norm, floorplan burn & VIN drag',
      icon: Warehouse,
    },
    {
      title: 'On-Road & 5-Yr Residual',
      route: '/app/on-road-financing',
      workspaceId: 'on-road-financing',
      metric: `${formatLakhs(onRoadResult.onRoadPriceLakhs, numberFormat)} · ₹${onRoadResult.monthlyEmiInr.toLocaleString('en-IN')}/m`,
      desc: 'State RTO, EMI outflow & Year-5 resale retention',
      icon: Calculator,
    },
    {
      title: 'Price-Value Benchmarking',
      route: '/app/competitive-benchmark',
      workspaceId: 'competitive-benchmark',
      metric: `${competitiveResult.winRateProbabilityPct.toFixed(1)}% Win Odds`,
      desc: 'White-space pricing, 3 rivals & spec parity score',
      icon: Crosshair,
    },
    {
      title: 'Portfolio Cannibalization',
      route: '/app/cannibalization',
      workspaceId: 'cannibalization',
      metric: `${cannibalizationResult.cannibalizationSharePct.toFixed(1)}% Overlap Shift`,
      desc: 'Net conquest vs internal price-ladder substitution',
      icon: GitMerge,
    },
    {
      title: 'BaaS vs. Outright EV',
      route: '/app/baas',
      workspaceId: 'baas-model',
      metric: `+${baasResult.showroomConversionLiftPct.toFixed(1)}% Conv. Lift`,
      desc: 'Battery subscription per-km & 60-mo crossover curve',
      icon: BatteryCharging,
    },
    {
      title: 'Price Elasticity & Promos',
      route: '/app/price-elasticity',
      workspaceId: 'price-elasticity',
      metric: `${elasticityResult.discountEfficiencyRatio.toFixed(2)}x Promo ROI`,
      desc: 'Demand-margin trade-off across festive & cash offers',
      icon: Percent,
    },
    {
      title: 'Metro vs. Tier-2/3 Network',
      route: '/app/network-expansion',
      workspaceId: 'network-expansion',
      metric: `${networkResult.networkExpansionRoiPct.toFixed(1)}% Network ROI`,
      desc: 'Lean rural outlet payback & CNG/ICE/EV regional mix',
      icon: Store,
    },
    {
      title: 'Launch Funnel & CAC',
      route: '/app/launch-funnel',
      workspaceId: 'launch-funnel',
      metric: `₹${funnelResult.netCacPerDeliveredCarInr.toLocaleString('en-IN')} CAC`,
      desc: 'Leads to deliveries & waiting-period cancellation drag',
      icon: Filter,
    },
    {
      title: 'Retail vs. Fleet Mix',
      route: '/app/channel-mix',
      workspaceId: 'channel-mix',
      metric: `${channelMixResult.brandResaleHealthIndex}/100 Equity`,
      desc: 'Private retail, corporate lease & fleet resale trade-off',
      icon: Building2,
    },
    {
      title: 'After-Sales & Connected LTV',
      route: '/app/aftersales-ltv',
      workspaceId: 'aftersales-ltv',
      metric: `₹${aftersalesResult.totalSevenYearProfitPerCustomerInr.toLocaleString('en-IN')} LTV`,
      desc: '7-year spares, warranty & connected telematics margin',
      icon: ShieldPlus,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#252528] pb-4">
        <div>
          <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
            Strategic Command Overview
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
            Active Program: {activeVehicle.oemName} {activeVehicle.name}
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">
            {activeVehicle.segmentDetail} · {activeVehicle.powertrain} · Starting Ex-Showroom{' '}
            {formatLakhs(activeVehicle.startingExShowroomLakhs, numberFormat)}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.play('activate');
              navigate('/app/benchmarking');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#101012] border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
          >
            <GitCompareArrows className="w-3.5 h-3.5 text-[#E5A93C]" strokeWidth={1.5} />
            <span>Compare Models</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.play('activate');
              onLaunchWorkspace('/app/unit-economics', 'profit-pool');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52]"
          >
            <span>Open Simulators</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Top KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Quarterly Revenue</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F5F5F7] mt-1">
            {formatCrores(profitResult.quarterlyRevenueCr, numberFormat)}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {profitResult.quarterlyVolume.toLocaleString('en-IN')} units / qtr
          </div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Quarterly EBITDA</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-1 ${
              profitResult.ebitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {formatCrores(profitResult.ebitdaCr, numberFormat)}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Margin {profitResult.ebitdaMarginPct.toFixed(1)}%
          </div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Should-Cost Target BOM</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-1">
            {formatInrExact(bomResult.targetShouldCostInr, numberFormat)}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {bomResult.localizedSharePct}% localized
          </div>
        </div>

        <div className="bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Plant Absorption</div>
          <div className="font-mono text-lg font-semibold tabular-nums text-[#F5F5F7] mt-1">
            {plantResult.utilizationPct.toFixed(1)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            Fixed {formatInrExact(plantResult.fixedCostPerVehicleInr, numberFormat)}/unit
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1 bg-[#101012] border border-[#252528] rounded-sm p-3.5">
          <div className="text-[11px] text-[#A1A1AA]">Net Dealer Margin</div>
          <div
            className={`font-mono text-lg font-semibold tabular-nums mt-1 ${
              dealerResult.netDealerMarginPct >= 1.5
                ? 'text-[#10B981]'
                : dealerResult.netDealerMarginPct >= 0
                  ? 'text-[#E5A93C]'
                  : 'text-[#EF4444]'
            }`}
          >
            {dealerResult.netDealerMarginPct.toFixed(2)}%
          </div>
          <div className="text-[11px] font-mono tabular-nums text-[#71717A] mt-0.5">
            {simState.dealer.dealerStockDays}d stock ({dealerResult.stockDaysDelta >= 0 ? `+${dealerResult.stockDaysDelta}d` : `${dealerResult.stockDaysDelta}d`})
          </div>
        </div>
      </div>

      {/* Middle Split: Active Vehicle Studio Card + 6-OEM Profit Pool Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-[#101012] border border-[#252528] rounded-sm overflow-hidden flex flex-col">
          <div className="aspect-video w-full bg-[#121215] border-b border-[#252528]">
            <VehicleImage vehicle={activeVehicle} priority />
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#E5A93C]">
                  {activeVehicle.oemName}
                </div>
                <h2 className="font-display text-lg font-semibold text-[#F5F5F7] mt-0.5">
                  {activeVehicle.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/app/vehicles/${activeVehicle.slug}`)}
                className="inline-flex items-center gap-1 text-xs text-[#E5A93C] hover:text-[#F0BC52]"
              >
                <span>Showroom Specs</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#252528] font-mono text-xs tabular-nums">
              <div>
                <div className="text-[10px] text-[#71717A]">Length</div>
                <div className="text-[#F5F5F7] mt-0.5">{activeVehicle.dimensions.lengthMm} mm</div>
              </div>
              <div>
                <div className="text-[10px] text-[#71717A]">Wheelbase</div>
                <div className="text-[#F5F5F7] mt-0.5">{activeVehicle.dimensions.wheelbaseMm} mm</div>
              </div>
              <div>
                <div className="text-[10px] text-[#71717A]">Curb Mass</div>
                <div className="text-[#F5F5F7] mt-0.5">{activeVehicle.dimensions.curbWeightKg} kg</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#101012] border border-[#252528] rounded-sm p-4 flex flex-col justify-between">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <div>
              <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
                OEM Quarterly Baseline Profit Pool (177-Model Portfolio · 19 OEMs)
              </h2>
              <p className="text-[11px] text-[#71717A]">
                Aggregate model-level quarterly EBITDA across all cataloged vehicles per OEM
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#E5A93C]">INR Crores</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={oemComparisonData} margin={{ top: 8, right: 12, left: -8, bottom: 16 }}>
                <CartesianGrid stroke="#252528" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="oem"
                  interval={0}
                  angle={-35}
                  textAnchor="end"
                  height={44}
                  tick={{ fill: '#A1A1AA', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#252528' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#71717A', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#151518',
                    border: '1px solid #252528',
                    fontSize: '12px',
                    color: '#F5F5F7',
                  }}
                />
                <Bar dataKey="quarterlyEbitdaCr" name="Quarterly EBITDA (Cr)" fill="#E5A93C" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 8 Analytical Modules Strip */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
            Simulation Workbenches (16 Engines)
          </h2>
          <span className="text-[11px] font-mono text-[#71717A]">
            Synced state for {activeVehicle.name}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {modules.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.route}
                type="button"
                onClick={() => {
                  soundEngine.play('activate');
                  onLaunchWorkspace(m.route, m.workspaceId);
                }}
                className="text-left bg-[#101012] border border-[#252528] rounded-sm p-3.5 hover:border-[#E5A93C] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#F5F5F7]">{m.title}</div>
                  <div className="font-mono text-sm font-semibold tabular-nums text-[#E5A93C] mt-1">
                    {m.metric}
                  </div>
                  <div className="text-[11px] text-[#71717A] mt-1 leading-snug">{m.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dedicated Portfolio & Policy Ledgers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          {
            title: '19-OEM Portfolio Matrix',
            subtitle: 'Compare Core, Challenger & Luxury manufacturers on EBITDA pool, localization & ASP.',
            route: '/app/oem-intelligence',
            tag: '19 OEMs',
            icon: Grid3X3,
          },
          {
            title: 'Segment & Price-Band Explorer',
            subtitle: 'Explore crowd density & profit concentration across 6 segments and 5 price ladders.',
            route: '/app/segment-heatmap',
            tag: '6 Segments',
            icon: BarChart3,
          },
          {
            title: 'State RTO, CAFE-III & PLI Radar',
            subtitle: '10-state EV vs ICE on-road tax parity, BEE mass-linked CO2 & customs duty bands.',
            route: '/app/regulatory-radar',
            tag: '10 States',
            icon: Scale,
          },
        ].map((ledger) => {
          const Icon = ledger.icon;
          return (
            <button
              key={ledger.route}
              type="button"
              onClick={() => {
                soundEngine.play('activate');
                navigate(ledger.route);
              }}
              className="text-left bg-[#101012] border border-[#252528] rounded-sm p-4 hover:border-[#E5A93C] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5F5F7]">
                  <Icon className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
                  <span>{ledger.title}</span>
                </span>
                <span className="font-mono text-[10.5px] text-[#E5A93C]">{ledger.tag}</span>
              </div>
              <div className="text-[11px] text-[#A1A1AA] leading-relaxed">{ledger.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Recent Saved Scenarios */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
            <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
              Recent Saved Scenarios
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/app/scenarios')}
            className="text-xs text-[#E5A93C] hover:underline"
          >
            View All Scenarios &rarr;
          </button>
        </div>

        {scenariosLoading ? (
          <div className="text-xs text-[#71717A] py-4">Loading cloud scenarios...</div>
        ) : recentScenarios.length === 0 ? (
          <div className="text-xs text-[#A1A1AA] py-3 flex flex-wrap items-center justify-between gap-2">
            <span>No scenarios saved yet. Adjust parameters in any simulator and click Save Scenario.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {recentScenarios.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  soundEngine.play('activate');
                  onLoadScenario(sc);
                }}
                className="text-left bg-[#080809] border border-[#252528] rounded-sm p-3 hover:border-[#E5A93C] transition-colors space-y-2"
              >
                <div className="text-xs font-medium text-[#F5F5F7] truncate">{sc.name}</div>
                <div className="text-[11px] text-[#71717A] truncate">
                  {sc.oemName} {sc.vehicleName}
                </div>
                <div className="pt-2 border-t border-[#252528] flex items-center justify-between font-mono text-[11px] tabular-nums">
                  <span className={sc.summaryEbitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}>
                    {formatCrores(sc.summaryEbitdaCr, numberFormat)}
                  </span>
                  <span className="text-[#E5A93C]">{sc.summaryEbitdaMarginPct.toFixed(1)}%</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

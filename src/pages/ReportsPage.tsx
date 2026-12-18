import React, { useMemo } from 'react';
import { Download, FileCode2, FileSpreadsheet } from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import { formatCrores, formatInrExact, formatLakhs } from '../lib/format';
import { soundEngine } from '../lib/sound';
import { VEHICLE_CATALOG } from '../data/vehicles';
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
import { SimulationState, VehicleModel } from '../types/automotive';

interface ReportsPageProps {
  activeVehicle: VehicleModel;
  simState: SimulationState;
}

const EQUATIONS = [
  {
    engine: '1. Profit-Pool & Operating Leverage',
    formula:
      'Net ASP = ASP × (1 - Discount%); Quarterly Gross Profit = (Q_Vol × ASP × (GM% - Discount%)) / 100; EBITDA = Gross Profit - Fixed Overhead; DOL = Gross Profit / EBITDA.',
    source: 'OEM quarterly filings normalized to model share & GST-excluded ex-factory realization.',
  },
  {
    engine: '2. Variant Mix & Feature-Margin Optimizer',
    formula:
      'Weighted Ex-Showroom = Sum(TrimShare% × TrimPrice) + PackRevenue; Weighted GP = Sum(TrimShare% × TrimGP) + PackRevenue × 52%; Mix Lift (bps) = (Weighted GM% - Base GM%) × 100.',
    source: 'India PV variant pricing ladders across entry, core volume, and flagship trims with Sunroof/ADAS packs.',
  },
  {
    engine: '3. Six-Subsystem BOM & VAVE Should-Cost',
    formula:
      'Landed Base BOM = Sum(6 Subsystems) + Imported Share × Base Duty; Should-Cost = Landed Base BOM - (Localization Gain + Duty Shift Gain + Cluster Logistics Delta).',
    source: 'Indian PV teardown weights across Chakan, Oragadam, Sanand, and Manesar Tier-1 clusters.',
  },
  {
    engine: '4. Powertrain 5-Yr TCO Parity & PLI Gate',
    formula:
      'BEV PliRate = 0 if DVA < 50% else min(18%, 13% + (DVA - 50)/10); 5-Yr TCO = On-Road Capex + (5 × Annual km × (Energy/km + Maint/km)).',
    source: 'Ministry of Heavy Industries PLI-Auto AAT guidelines (13–18% slab, 50% DVA floor).',
  },
  {
    engine: '5. CAFE-III Weight-Linked CO2 & Super-Credits',
    formula:
      'Target Ceiling = clamp(91.7 + (CurbMass - 1100) × 0.036); Fleet CO2 = (ICE% × BaseCO2 + Hybrid% × 0.72 × BaseCO2) / (ICE% + Hybrid% + BEV% × SuperCredit).',
    source: 'Bureau of Energy Efficiency (BEE) India CAFE-III mass-linked glidepath & Energy Conservation penalty tiers.',
  },
  {
    engine: '6. Plant Absorption & Export Arbitrage',
    formula:
      'Fixed/Unit = Annual Fixed Overhead / (Domestic + Export Volume); Export Margin = Base GM% + 0.65 × Export FOB Premium% - 0.55 × Commodity Drag%.',
    source: 'OEM annual capacity disclosures and FOB export realization spreads.',
  },
  {
    engine: '7. Dealer Floorplan & FADA Norm',
    formula:
      'Floorplan Daily Burn = (Wholesale Invoice × APR%) / 365; Net Dealer Margin = 4.8% - ((StockDays / 365) × APR% × 1.1) - (0.65 × Distress VIN Discount%).',
    source: 'FADA 21-day optimum inventory norm & Indian dealership floorplan financing structure.',
  },
  {
    engine: '8. On-Road Acquisition, EMI & 5-Year Residual',
    formula:
      'On-Road = Ex-Showroom + RTO% + TCS(1% > ₹10L) + Insurance; EMI = P × r × (1+r)^n / ((1+r)^n - 1); Net 5-Yr Burn = On-Road + Total Interest - Year-5 Residual.',
    source: 'State RTO tax slabs, standard auto loan amortization, and 5-year Indian used-car retention curves.',
  },
  {
    engine: '9. Competitive Benchmarking & Price-Value Matrix',
    formula:
      'Weighted Value Score = w_Safety×Safety + w_Perf×Perf + w_Tech×Tech + EquityBuffer×0.75; Win Odds = 1 / (1 + exp(-(ValueEdge×0.12 - PricePenalty×0.1 + Equity×0.08))).',
    source: 'Segment rival pricing parity, active/passive ADAS scoring, and cross-shop conversion elasticity.',
  },
  {
    engine: '10. Portfolio Cannibalization & Price-Ladder Overlap',
    formula:
      'Cannibalized Share% = ProximityFactor(Gap, OverlapWindow) × CrossShopSubstitution% × 1.15; Net Brand EBITDA = Conquest×HigherGP + Cannibalized×(HigherGP - LowerGP).',
    source: 'Intra-OEM sibling price ladder spacing and cross-shop substitution modeling.',
  },
  {
    engine: '11. Battery-as-a-Service (BaaS) vs. Outright EV Model',
    formula:
      'Monthly Rental = max(MinAssuredKm, RunningKm) × Rate/km; Crossover Month = ceil(BatteryCapex / MonthlyRental); OEM Payback = BatteryCapex / (0.88×Rental - MonthlyWACC).',
    source: 'Indian EV battery decoupling structures, take-or-pay floor billing, and NBFC pool cost of capital.',
  },
  {
    engine: '12. Price Elasticity & Promotional Offer Optimizer',
    formula:
      'Effective Delta% = ListPriceMove% - (TotalPromo / ASP)%; ProjectedVol = BaseVol × (1 + Elasticity × EffectiveDelta%); Promo Efficiency = IncrementalGP / PromoOutlay.',
    source: 'Segment price elasticity curves (-0.8 to -2.2) across festive cash, exchange, and insurance bundles.',
  },
  {
    engine: '13. Metro vs. Tier-2/3 & Rural Network Expansion',
    formula:
      'Blended Capex = Metro%×Tier1Capex + Upcountry%×Tier3Capex; Outlet Payback = Capex / (Throughput × DealerMargin - FixedOpex); Network ROI = 12×BlendedProfit / BlendedCapex.',
    source: 'Tier-1 flagship vs. Tier-3 lean showroom capex benchmarks and regional ICE/CNG/EV mix.',
  },
  {
    engine: '14. Launch Funnel, Marketing CAC & Waiting-Period Churn',
    formula:
      'Bookings = (Spend / CPL) × TD% × Book%; Wait Churn% = f(WaitingWeeks > 3); Net Deliveries = Bookings × (1 - Churn%); Net CAC = Spend / NetDeliveries.',
    source: 'OEM launch demand funnel yield benchmarks and booking backlog attrition curves.',
  },
  {
    engine: '15. Retail vs. Fleet, B2B & Subscription Mix Optimizer',
    formula:
      'Blended ASP = Sum(ChannelShare% × NetChannelASP); Resale Health Index = clamp(92 - Fleet%×0.68 - ResaleDrag%×2.1, 28, 98).',
    source: 'Wholesale channel margin spreads across private retail, corporate lease, and tender fleets.',
  },
  {
    engine: '16. After-Sales, Spares & Connected-Car LTV Engine',
    formula:
      '7-Yr LTV = FrontEndOEMMargin + SparesProfit(Retention%, 7yr) + WarrantyAttachProfit + 7×TelematicsARPU×0.72; Lifecycle Split = BackEnd / TotalLTV.',
    source: '7-year authorized service bay retention, genuine parts margin, and connected OTA software ARPU.',
  },
];

function triggerBlobDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ activeVehicle, simState }) => {
  const { numberFormat } = usePreferences();

  const baseProfit = useMemo(
    () => calculateProfitPool(activeVehicle.profitPoolDefaults),
    [activeVehicle]
  );
  const activeProfit = useMemo(
    () => calculateProfitPool(simState.profitPool),
    [simState.profitPool]
  );

  const baseVariant = useMemo(
    () => calculateVariantMix(activeVehicle, activeVehicle.variantMixDefaults),
    [activeVehicle]
  );
  const activeVariant = useMemo(
    () => calculateVariantMix(activeVehicle, simState.variantMix),
    [activeVehicle, simState.variantMix]
  );

  const baseBom = useMemo(
    () => calculateBomOptimization(activeVehicle, activeVehicle.bomDefaults),
    [activeVehicle]
  );
  const activeBom = useMemo(
    () => calculateBomOptimization(activeVehicle, simState.bom),
    [activeVehicle, simState.bom]
  );

  const baseTco = useMemo(
    () => calculatePowertrainTco(activeVehicle, activeVehicle.tcoDefaults),
    [activeVehicle]
  );
  const activeTco = useMemo(
    () => calculatePowertrainTco(activeVehicle, simState.tco),
    [activeVehicle, simState.tco]
  );

  const baseCafe = useMemo(
    () => calculateCafeCompliance(activeVehicle, activeVehicle.cafeDefaults),
    [activeVehicle]
  );
  const activeCafe = useMemo(
    () => calculateCafeCompliance(activeVehicle, simState.cafe),
    [activeVehicle, simState.cafe]
  );

  const basePlant = useMemo(
    () => calculatePlantArbitrage(activeVehicle, activeVehicle.plantDefaults),
    [activeVehicle]
  );
  const activePlant = useMemo(
    () => calculatePlantArbitrage(activeVehicle, simState.plant),
    [activeVehicle, simState.plant]
  );

  const baseDealer = useMemo(
    () => calculateDealerStress(activeVehicle, activeVehicle.dealerDefaults),
    [activeVehicle]
  );
  const activeDealer = useMemo(
    () => calculateDealerStress(activeVehicle, simState.dealer),
    [activeVehicle, simState.dealer]
  );

  const baseOnRoad = useMemo(
    () => calculateOnRoadFinancing(activeVehicle, activeVehicle.onRoadDefaults),
    [activeVehicle]
  );
  const activeOnRoad = useMemo(
    () => calculateOnRoadFinancing(activeVehicle, simState.onRoad),
    [activeVehicle, simState.onRoad]
  );

  const baseCompetitive = useMemo(
    () => calculateCompetitiveBenchmark(activeVehicle, VEHICLE_CATALOG, activeVehicle.competitiveDefaults),
    [activeVehicle]
  );
  const activeCompetitive = useMemo(
    () => calculateCompetitiveBenchmark(activeVehicle, VEHICLE_CATALOG, simState.competitive),
    [activeVehicle, simState.competitive]
  );

  const baseCannibalization = useMemo(
    () => calculateCannibalization(activeVehicle, activeVehicle.cannibalizationDefaults),
    [activeVehicle]
  );
  const activeCannibalization = useMemo(
    () => calculateCannibalization(activeVehicle, simState.cannibalization),
    [activeVehicle, simState.cannibalization]
  );

  const baseBaas = useMemo(
    () => calculateBaasModel(activeVehicle, activeVehicle.baasDefaults),
    [activeVehicle]
  );
  const activeBaas = useMemo(
    () => calculateBaasModel(activeVehicle, simState.baas),
    [activeVehicle, simState.baas]
  );

  const baseElasticity = useMemo(
    () => calculatePriceElasticity(activeVehicle, activeVehicle.elasticityDefaults),
    [activeVehicle]
  );
  const activeElasticity = useMemo(
    () => calculatePriceElasticity(activeVehicle, simState.elasticity),
    [activeVehicle, simState.elasticity]
  );

  const baseNetwork = useMemo(
    () => calculateNetworkExpansion(activeVehicle, activeVehicle.networkDefaults),
    [activeVehicle]
  );
  const activeNetwork = useMemo(
    () => calculateNetworkExpansion(activeVehicle, simState.network),
    [activeVehicle, simState.network]
  );

  const baseFunnel = useMemo(
    () => calculateLaunchFunnel(activeVehicle, activeVehicle.funnelDefaults),
    [activeVehicle]
  );
  const activeFunnel = useMemo(
    () => calculateLaunchFunnel(activeVehicle, simState.funnel),
    [activeVehicle, simState.funnel]
  );

  const baseChannelMix = useMemo(
    () => calculateChannelMix(activeVehicle, activeVehicle.channelMixDefaults),
    [activeVehicle]
  );
  const activeChannelMix = useMemo(
    () => calculateChannelMix(activeVehicle, simState.channelMix),
    [activeVehicle, simState.channelMix]
  );

  const baseAftersales = useMemo(
    () => calculateAftersalesLtv(activeVehicle, activeVehicle.aftersalesDefaults),
    [activeVehicle]
  );
  const activeAftersales = useMemo(
    () => calculateAftersalesLtv(activeVehicle, simState.aftersales),
    [activeVehicle, simState.aftersales]
  );

  const auditRows = [
    {
      metric: 'Monthly Volume (units)',
      baseline: activeVehicle.profitPoolDefaults.monthlyVolume.toLocaleString('en-IN'),
      simulated: simState.profitPool.monthlyVolume.toLocaleString('en-IN'),
      delta: `${(simState.profitPool.monthlyVolume - activeVehicle.profitPoolDefaults.monthlyVolume).toLocaleString('en-IN')} units`,
    },
    {
      metric: 'Ex-Factory ASP',
      baseline: formatLakhs(activeVehicle.profitPoolDefaults.exFactoryAspLakhs, numberFormat),
      simulated: formatLakhs(simState.profitPool.exFactoryAspLakhs, numberFormat),
      delta: `${(simState.profitPool.exFactoryAspLakhs - activeVehicle.profitPoolDefaults.exFactoryAspLakhs).toFixed(2)}L`,
    },
    {
      metric: 'Quarterly EBITDA',
      baseline: `${formatCrores(baseProfit.ebitdaCr, numberFormat)} (${baseProfit.ebitdaMarginPct.toFixed(1)}%)`,
      simulated: `${formatCrores(activeProfit.ebitdaCr, numberFormat)} (${activeProfit.ebitdaMarginPct.toFixed(1)}%)`,
      delta: formatCrores(activeProfit.ebitdaCr - baseProfit.ebitdaCr, numberFormat),
    },
    {
      metric: 'Variant-Weighted Gross Margin %',
      baseline: `${baseVariant.weightedGrossMarginPct.toFixed(1)}% (${formatLakhs(baseVariant.weightedExShowroomLakhs, numberFormat)})`,
      simulated: `${activeVariant.weightedGrossMarginPct.toFixed(1)}% (${formatLakhs(activeVariant.weightedExShowroomLakhs, numberFormat)})`,
      delta: `${(activeVariant.weightedGrossMarginPct - baseVariant.weightedGrossMarginPct).toFixed(1)} pp`,
    },
    {
      metric: 'Should-Cost Target BOM',
      baseline: formatInrExact(baseBom.targetShouldCostInr, numberFormat),
      simulated: formatInrExact(activeBom.targetShouldCostInr, numberFormat),
      delta: formatInrExact(activeBom.targetShouldCostInr - baseBom.targetShouldCostInr, numberFormat),
    },
    {
      metric: '5-Yr BEV TCO',
      baseline: formatLakhs(baseTco.fiveYearSelectedBreakdown.bevTotalLakhs, numberFormat),
      simulated: formatLakhs(activeTco.fiveYearSelectedBreakdown.bevTotalLakhs, numberFormat),
      delta: `${(activeTco.fiveYearSelectedBreakdown.bevTotalLakhs - baseTco.fiveYearSelectedBreakdown.bevTotalLakhs).toFixed(2)}L`,
    },
    {
      metric: 'CAFE-III Fleet CO2 (g/km)',
      baseline: `${baseCafe.weightedFleetCo2Gkm.toFixed(1)} g/km (${baseCafe.status})`,
      simulated: `${activeCafe.weightedFleetCo2Gkm.toFixed(1)} g/km (${activeCafe.status})`,
      delta: `${(activeCafe.weightedFleetCo2Gkm - baseCafe.weightedFleetCo2Gkm).toFixed(1)} g/km`,
    },
    {
      metric: 'Plant Utilization %',
      baseline: `${basePlant.utilizationPct.toFixed(1)}%`,
      simulated: `${activePlant.utilizationPct.toFixed(1)}%`,
      delta: `${(activePlant.utilizationPct - basePlant.utilizationPct).toFixed(1)} pp`,
    },
    {
      metric: 'Net Dealer Margin %',
      baseline: `${baseDealer.netDealerMarginPct.toFixed(2)}%`,
      simulated: `${activeDealer.netDealerMarginPct.toFixed(2)}%`,
      delta: `${(activeDealer.netDealerMarginPct - baseDealer.netDealerMarginPct).toFixed(2)} pp`,
    },
    {
      metric: 'On-Road Price & Year-5 Residual',
      baseline: `${formatLakhs(baseOnRoad.onRoadPriceLakhs, numberFormat)} (${baseOnRoad.fiveYearRetentionPct}% res.)`,
      simulated: `${formatLakhs(activeOnRoad.onRoadPriceLakhs, numberFormat)} (${activeOnRoad.fiveYearRetentionPct}% res.)`,
      delta: `${(activeOnRoad.onRoadPriceLakhs - baseOnRoad.onRoadPriceLakhs).toFixed(2)}L`,
    },
    {
      metric: 'Competitive Win-Rate Odds',
      baseline: `${baseCompetitive.winRateProbabilityPct.toFixed(1)}% (${baseCompetitive.whiteSpaceVerdict})`,
      simulated: `${activeCompetitive.winRateProbabilityPct.toFixed(1)}% (${activeCompetitive.whiteSpaceVerdict})`,
      delta: `${(activeCompetitive.winRateProbabilityPct - baseCompetitive.winRateProbabilityPct).toFixed(1)} pp`,
    },
    {
      metric: 'Portfolio Cannibalization Shift',
      baseline: `${baseCannibalization.cannibalizationSharePct.toFixed(1)}% (₹${baseCannibalization.blendedBrandEbitdaImpactCr.toFixed(1)} Cr)`,
      simulated: `${activeCannibalization.cannibalizationSharePct.toFixed(1)}% (₹${activeCannibalization.blendedBrandEbitdaImpactCr.toFixed(1)} Cr)`,
      delta: `${(activeCannibalization.cannibalizationSharePct - baseCannibalization.cannibalizationSharePct).toFixed(1)} pp`,
    },
    {
      metric: 'BaaS Conversion Lift & Payback',
      baseline: `+${baseBaas.showroomConversionLiftPct.toFixed(1)}% (${baseBaas.oemBatteryAssetPaybackMonths}m)`,
      simulated: `+${activeBaas.showroomConversionLiftPct.toFixed(1)}% (${activeBaas.oemBatteryAssetPaybackMonths}m)`,
      delta: `${(activeBaas.showroomConversionLiftPct - baseBaas.showroomConversionLiftPct).toFixed(1)} pp`,
    },
    {
      metric: 'Price Elasticity Qtr GP Delta',
      baseline: `${formatCrores(baseElasticity.quarterlyNetContributionDeltaCr, numberFormat)} (${baseElasticity.discountEfficiencyRatio.toFixed(2)}x)`,
      simulated: `${formatCrores(activeElasticity.quarterlyNetContributionDeltaCr, numberFormat)} (${activeElasticity.discountEfficiencyRatio.toFixed(2)}x)`,
      delta: formatCrores(activeElasticity.quarterlyNetContributionDeltaCr - baseElasticity.quarterlyNetContributionDeltaCr, numberFormat),
    },
    {
      metric: 'Network Expansion ROI %',
      baseline: `${baseNetwork.networkExpansionRoiPct.toFixed(1)}% (${baseNetwork.blendedPaybackMonths}m payback)`,
      simulated: `${activeNetwork.networkExpansionRoiPct.toFixed(1)}% (${activeNetwork.blendedPaybackMonths}m payback)`,
      delta: `${(activeNetwork.networkExpansionRoiPct - baseNetwork.networkExpansionRoiPct).toFixed(1)} pp`,
    },
    {
      metric: 'Net CAC & Wait-Period Churn',
      baseline: `${formatInrExact(baseFunnel.netCacPerDeliveredCarInr, numberFormat)} (${baseFunnel.cancellationRatePct.toFixed(1)}%)`,
      simulated: `${formatInrExact(activeFunnel.netCacPerDeliveredCarInr, numberFormat)} (${activeFunnel.cancellationRatePct.toFixed(1)}%)`,
      delta: formatInrExact(activeFunnel.netCacPerDeliveredCarInr - baseFunnel.netCacPerDeliveredCarInr, numberFormat),
    },
    {
      metric: 'Channel Margin & Resale Health',
      baseline: `${baseChannelMix.blendedContributionMarginPct.toFixed(1)}% (${baseChannelMix.brandResaleHealthIndex}/100)`,
      simulated: `${activeChannelMix.blendedContributionMarginPct.toFixed(1)}% (${activeChannelMix.brandResaleHealthIndex}/100)`,
      delta: `${(activeChannelMix.blendedContributionMarginPct - baseChannelMix.blendedContributionMarginPct).toFixed(1)} pp`,
    },
    {
      metric: '7-Yr Customer Lifecycle LTV',
      baseline: `${formatInrExact(baseAftersales.totalSevenYearProfitPerCustomerInr, numberFormat)} (${baseAftersales.backEndSharePct}% back-end)`,
      simulated: `${formatInrExact(activeAftersales.totalSevenYearProfitPerCustomerInr, numberFormat)} (${activeAftersales.backEndSharePct}% back-end)`,
      delta: formatInrExact(activeAftersales.totalSevenYearProfitPerCustomerInr - baseAftersales.totalSevenYearProfitPerCustomerInr, numberFormat),
    },
  ];

  const handleExportCsv = () => {
    soundEngine.play('confirm');
    const header = 'Metric,OEM Baseline,Simulated Assumption,Delta';
    const lines = auditRows.map(
      (r) =>
        `"${r.metric}","${r.baseline}","${r.simulated}","${r.delta}"`
    );
    const csv = [
      `AUTOSTRAT Unit Economics Audit — ${activeVehicle.oemName} ${activeVehicle.name}`,
      `Exported,${new Date().toISOString()}`,
      '',
      header,
      ...lines,
    ].join('\n');
    triggerBlobDownload(`autostrat-${activeVehicle.slug}-audit.csv`, csv, 'text/csv;charset=utf-8');
  };

  const handleExportJson = () => {
    soundEngine.play('confirm');
    const payload = {
      exportedAt: new Date().toISOString(),
      vehicle: {
        id: activeVehicle.id,
        slug: activeVehicle.slug,
        oemName: activeVehicle.oemName,
        name: activeVehicle.name,
        segmentDetail: activeVehicle.segmentDetail,
        powertrain: activeVehicle.powertrain,
        startingExShowroomLakhs: activeVehicle.startingExShowroomLakhs,
      },
      simulationInputs: simState,
      calculatedOutputs: {
        profitPool: activeProfit,
        variantMix: activeVariant,
        bomOptimization: activeBom,
        powertrainTco: activeTco,
        cafeCompliance: activeCafe,
        plantArbitrage: activePlant,
        dealerStress: activeDealer,
        onRoadFinancing: activeOnRoad,
        competitiveBenchmark: activeCompetitive,
        cannibalization: activeCannibalization,
        baasModel: activeBaas,
        priceElasticity: activeElasticity,
        networkExpansion: activeNetwork,
        launchFunnel: activeFunnel,
        channelMix: activeChannelMix,
        aftersalesLtv: activeAftersales,
      },
    };
    triggerBlobDownload(
      `autostrat-${activeVehicle.slug}-snapshot.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#252528] pb-4">
        <div>
          <div className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#E5A93C]">
            Auditable Model Documentation
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight mt-0.5">
            Methodology Ledger &amp; Data Exports
          </h1>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Inspect every deterministic equation and export baseline vs simulated parameters for {activeVehicle.oemName} {activeVehicle.name}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#101012] border border-[#252528] rounded-sm text-[#F5F5F7] hover:border-[#E5A93C]"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#E5A93C]" strokeWidth={1.5} />
            <span>Export CSV Ledger</span>
            <Download className="w-3.5 h-3.5 text-[#71717A]" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52]"
          >
            <FileCode2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Export Full JSON Snapshot</span>
          </button>
        </div>
      </div>

      {/* Baseline vs Simulation Audit Table */}
      <div className="bg-[#101012] border border-[#252528] rounded-sm overflow-x-auto">
        <div className="px-4 py-3 border-b border-[#252528] flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
            OEM Baseline vs. Active Simulation Delta ({activeVehicle.name})
          </h2>
          <span className="font-mono text-[11px] text-[#71717A]">Real-time ledger</span>
        </div>
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-[#252528] text-[11px] font-mono uppercase tracking-wider text-[#71717A]">
              <th className="p-3.5">Metric</th>
              <th className="p-3.5">OEM Baseline</th>
              <th className="p-3.5">Active Simulation</th>
              <th className="p-3.5">Variance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#252528] text-xs font-mono tabular-nums">
            {auditRows.map((row) => (
              <tr key={row.metric} className="hover:bg-[#151518]/50">
                <td className="p-3.5 font-sans font-medium text-[#F5F5F7]">{row.metric}</td>
                <td className="p-3.5 text-[#A1A1AA]">{row.baseline}</td>
                <td className="p-3.5 text-[#E5A93C] font-semibold">{row.simulated}</td>
                <td className="p-3.5 text-[#F5F5F7]">{row.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Deterministic Equations Reference */}
      <div className="space-y-3">
        <h2 className="font-display text-sm font-semibold text-[#F5F5F7]">
          Deterministic Engine Formulas &amp; Industry References
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {EQUATIONS.map((eq) => (
            <div
              key={eq.engine}
              className="bg-[#101012] border border-[#252528] rounded-sm p-4 space-y-2"
            >
              <div className="text-xs font-semibold text-[#E5A93C]">{eq.engine}</div>
              <div className="font-mono text-[11.5px] text-[#F5F5F7] bg-[#080809] border border-[#252528] rounded-sm p-3 leading-relaxed">
                {eq.formula}
              </div>
              <div className="text-[11px] text-[#A1A1AA]">Basis: {eq.source}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

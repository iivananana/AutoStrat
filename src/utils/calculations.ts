import {
  findAutoMatchedRivals,
  MANUFACTURING_CLUSTERS,
  SUBSYSTEM_LABELS,
} from '../data/vehicles';
import {
  AftersalesLtvInputs,
  AftersalesLtvResult,
  BaasModelInputs,
  BaasModelResult,
  BomOptimizationResult,
  BomOptimizerInputs,
  CafeComplianceInputs,
  CafeComplianceResult,
  CannibalizationInputs,
  CannibalizationResult,
  ChannelMixInputs,
  ChannelMixResult,
  CompetitiveBenchmarkInputs,
  CompetitiveBenchmarkResult,
  CompetitiveModelPoint,
  DealerStressInputs,
  DealerStressResult,
  LaunchFunnelInputs,
  LaunchFunnelResult,
  NetworkExpansionInputs,
  NetworkExpansionResult,
  OnRoadFinancingInputs,
  OnRoadFinancingResult,
  PlantArbitrageInputs,
  PlantArbitrageResult,
  PowertrainTcoInputs,
  PowertrainTcoResult,
  PriceElasticityInputs,
  PriceElasticityResult,
  ProfitPoolInputs,
  ProfitPoolResult,
  SimulationState,
  SubsystemId,
  VariantMixInputs,
  VariantMixResult,
  VehicleModel,
  WorkspaceId,
} from '../types/automotive';

/**
 * 1. Profit-Pool & Unit Economics Engine
 * 1 Cr INR = 100 Lakhs INR = 10,000,000 INR
 */
export function calculateProfitPool(inputs: ProfitPoolInputs): ProfitPoolResult {
  const quarterlyVolume = Math.max(1, inputs.monthlyVolume) * 3;
  const netAspLakhs = Math.max(0.5, inputs.exFactoryAspLakhs * (1 - inputs.variableDiscountPct / 100));
  const quarterlyRevenueCr = (quarterlyVolume * netAspLakhs) / 100;

  // Gross margin applies on ex-factory realization; discounting directly compresses contribution margin
  const grossProfitBeforeDiscCr = (quarterlyVolume * inputs.exFactoryAspLakhs * (inputs.grossMarginPct / 100)) / 100;
  const discountDragCr = (quarterlyVolume * inputs.exFactoryAspLakhs * (inputs.variableDiscountPct / 100)) / 100;
  const grossProfitCr = grossProfitBeforeDiscCr - discountDragCr;

  const contributionMarginPerVehicleInr =
    quarterlyVolume > 0 ? (grossProfitCr * 10_000_000) / quarterlyVolume : 0;

  const ebitdaCr = grossProfitCr - inputs.fixedOverheadCrQuarter;
  const ebitdaMarginPct = quarterlyRevenueCr > 0 ? (ebitdaCr / quarterlyRevenueCr) * 100 : 0;

  // Degree of Operating Leverage = Contribution Margin / EBITDA (capped cleanly near break-even)
  const operatingLeverageMultiplier =
    Math.abs(ebitdaCr) > 1
      ? Number((grossProfitCr / ebitdaCr).toFixed(2))
      : grossProfitCr >= 0
        ? 9.99
        : -9.99;

  const impliedOemQuarterlyTotalCr =
    inputs.modelRevenueSharePct > 0
      ? quarterlyRevenueCr / (inputs.modelRevenueSharePct / 100)
      : quarterlyRevenueCr;

  // Chart series across 7 volume steps (-40% to +40% around active volume)
  const volumeMultipliers = [0.6, 0.75, 0.9, 1.0, 1.15, 1.3, 1.45];
  const chartSeries = volumeMultipliers.map((mult) => {
    const vol = Math.round(inputs.monthlyVolume * mult);
    const qVol = vol * 3;
    const revCr = (qVol * netAspLakhs) / 100;
    const gpCr =
      (qVol * inputs.exFactoryAspLakhs * ((inputs.grossMarginPct - inputs.variableDiscountPct) / 100)) /
      100;
    const ebCr = gpCr - inputs.fixedOverheadCrQuarter;
    return {
      volumeLabel: `${(vol / 1000).toFixed(1)}k`,
      volume: vol,
      revenueCr: Number(revCr.toFixed(1)),
      ebitdaCr: Number(ebCr.toFixed(1)),
    };
  });

  // 5x5 Sensitivity Matrix: ASP steps (-10%, -5%, Base, +5%, +10%) vs Volume steps (-25%, -12.5%, Base, +12.5%, +25%)
  const aspScales = [0.9, 0.95, 1.0, 1.05, 1.1];
  const volScales = [0.75, 0.875, 1.0, 1.125, 1.25];
  const aspHeaders = aspScales.map((s) => Number((inputs.exFactoryAspLakhs * s).toFixed(2)));

  const rows = volScales.map((vScale) => {
    const vol = Math.round(inputs.monthlyVolume * vScale);
    const qVol = vol * 3;
    const cells = aspScales.map((aScale, idx) => {
      const cellAsp = aspHeaders[idx];
      const cellNetAsp = cellAsp * (1 - inputs.variableDiscountPct / 100);
      const cellRevCr = (qVol * cellNetAsp) / 100;
      const cellGpCr =
        (qVol * cellAsp * ((inputs.grossMarginPct - inputs.variableDiscountPct) / 100)) / 100;
      const cellEbitdaCr = cellGpCr - inputs.fixedOverheadCrQuarter;
      const cellEbitdaMarginPct = cellRevCr > 0 ? (cellEbitdaCr / cellRevCr) * 100 : 0;
      return {
        asp: cellAsp,
        ebitdaCr: Number(cellEbitdaCr.toFixed(1)),
        ebitdaMarginPct: Number(cellEbitdaMarginPct.toFixed(1)),
        isBaseline: vScale === 1.0 && aScale === 1.0,
      };
    });
    return { volume: vol, cells };
  });

  return {
    quarterlyVolume,
    quarterlyRevenueCr: Number(quarterlyRevenueCr.toFixed(1)),
    netAspLakhs: Number(netAspLakhs.toFixed(2)),
    contributionMarginPerVehicleInr: Math.round(contributionMarginPerVehicleInr),
    grossProfitCr: Number(grossProfitCr.toFixed(1)),
    ebitdaCr: Number(ebitdaCr.toFixed(1)),
    ebitdaMarginPct: Number(ebitdaMarginPct.toFixed(1)),
    operatingLeverageMultiplier,
    impliedOemQuarterlyTotalCr: Number(impliedOemQuarterlyTotalCr.toFixed(1)),
    chartSeries,
    sensitivityMatrix: {
      aspHeaders,
      rows,
    },
  };
}

/**
 * 2. Vehicle BOM, Teardown & Sourcing Optimizer
 */
export function calculateBomOptimization(
  vehicle: VehicleModel,
  inputs: BomOptimizerInputs
): BomOptimizationResult {
  const s = inputs.subsystems;
  const totalBomInr = s.powertrain + s.biw + s.electronics + s.chassis + s.interior + s.thermal;
  const cluster = MANUFACTURING_CLUSTERS[inputs.clusterId];
  const baseCluster = MANUFACTURING_CLUSTERS[vehicle.defaultCluster];

  const localizedSharePct = Math.min(99, Math.max(30, inputs.localizationRatePct));
  const importedSharePct = 100 - localizedSharePct;

  // Import duty applies to the imported portion of BOM
  const importDutyDragInr = Math.round(
    totalBomInr * (importedSharePct / 100) * (inputs.importDutyPct / 100)
  );

  // Localization savings vs baseline vehicle localization rate (each +1% local saves ~0.22% landed BOM + duty avoidance)
  const deltaLocPct = localizedSharePct - vehicle.bomDefaults.localizationRatePct;
  const localizationSavingsInr = Math.round(
    totalBomInr * (deltaLocPct / 100) * (0.18 + inputs.importDutyPct / 100)
  );

  // Duty reduction lever relative to baseline duty
  const deltaDutyPct = vehicle.bomDefaults.importDutyPct - inputs.importDutyPct;
  const dutyReductionSavingsInr = Math.round(
    totalBomInr * (importedSharePct / 100) * (deltaDutyPct / 100)
  );

  // Cluster logistics delta + regional localization bonus
  const logisticsDelta = baseCluster.logisticsCostPerUnitInr - cluster.logisticsCostPerUnitInr;
  const clusterBonus = Math.round(
    totalBomInr * ((cluster.localizationBonusPct - baseCluster.localizationBonusPct) / 100) * 0.45
  );
  const clusterLogisticsImpactInr = Math.round(logisticsDelta + clusterBonus);

  const baselineWithDutyInr = totalBomInr + Math.round(
    totalBomInr * ((100 - vehicle.bomDefaults.localizationRatePct) / 100) * (vehicle.bomDefaults.importDutyPct / 100)
  );

  const netVaveSavingsInr = localizationSavingsInr + dutyReductionSavingsInr + clusterLogisticsImpactInr;
  const targetShouldCostInr = Math.max(100000, baselineWithDutyInr - netVaveSavingsInr);
  const netVaveSavingsPct = baselineWithDutyInr > 0 ? (netVaveSavingsInr / baselineWithDutyInr) * 100 : 0;

  const subsystemKeys: SubsystemId[] = [
    'powertrain',
    'biw',
    'electronics',
    'chassis',
    'interior',
    'thermal',
  ];

  const importExposureMap: Record<SubsystemId, number> = {
    powertrain: vehicle.powertrain.includes('BEV') ? 48 : vehicle.powertrain.includes('Hybrid') ? 32 : 12,
    biw: 6,
    electronics: 54,
    chassis: 11,
    interior: 14,
    thermal: vehicle.powertrain.includes('BEV') ? 28 : 10,
  };

  const rankedSubsystems = subsystemKeys
    .map((id) => {
      const costInr = s[id];
      const sharePct = totalBomInr > 0 ? (costInr / totalBomInr) * 100 : 0;
      const adjustedImport = Math.max(
        2,
        Math.round(importExposureMap[id] * (importedSharePct / Math.max(1, 100 - vehicle.bomDefaults.localizationRatePct)))
      );
      return {
        id,
        label: SUBSYSTEM_LABELS[id],
        costInr,
        sharePct: Number(sharePct.toFixed(1)),
        importExposurePct: Math.min(95, adjustedImport),
      };
    })
    .sort((a, b) => b.costInr - a.costInr);

  const waterfallSeries: BomOptimizationResult['waterfallSeries'] = [
    {
      stage: 'Landed Base BOM',
      valueInr: baselineWithDutyInr,
      deltaInr: baselineWithDutyInr,
      isTotal: true,
      tone: 'neutral',
    },
    {
      stage: 'Localization VAVE',
      valueInr: Math.abs(localizationSavingsInr),
      deltaInr: -localizationSavingsInr,
      tone: localizationSavingsInr >= 0 ? 'positive' : 'negative',
    },
    {
      stage: 'Duty / FTA Shift',
      valueInr: Math.abs(dutyReductionSavingsInr),
      deltaInr: -dutyReductionSavingsInr,
      tone: dutyReductionSavingsInr >= 0 ? 'positive' : 'negative',
    },
    {
      stage: 'Cluster Logistics',
      valueInr: Math.abs(clusterLogisticsImpactInr),
      deltaInr: -clusterLogisticsImpactInr,
      tone: clusterLogisticsImpactInr >= 0 ? 'positive' : 'negative',
    },
    {
      stage: 'Should-Cost Target',
      valueInr: targetShouldCostInr,
      deltaInr: targetShouldCostInr,
      isTotal: true,
      tone: 'accent',
    },
  ];

  return {
    baselineBomInr: totalBomInr,
    localizedSharePct,
    importedSharePct,
    importDutyDragInr,
    localizationSavingsInr,
    dutyReductionSavingsInr,
    clusterLogisticsImpactInr,
    targetShouldCostInr,
    netVaveSavingsInr,
    netVaveSavingsPct: Number(netVaveSavingsPct.toFixed(2)),
    rankedSubsystems,
    waterfallSeries,
  };
}

/**
 * 3. Powertrain TCO & PLI Policy Simulator
 */
export function calculatePowertrainTco(
  vehicle: VehicleModel,
  inputs: PowertrainTcoInputs
): PowertrainTcoResult {
  const basePriceLakhs = vehicle.startingExShowroomLakhs;

  // Derive realistic ICE, Strong Hybrid, and BEV on-road equivalents (incl. state road tax & GST differential)
  const isNativeBev = vehicle.powertrain.includes('BEV');
  const iceExShowroom = isNativeBev ? Math.max(8.5, basePriceLakhs * 0.78) : basePriceLakhs;
  const hybridExShowroom = iceExShowroom + 2.45; // Strong hybrid e-CVT + ~1.5kWh Li-ion premium

  // Battery pack impact on BEV price (INR/USD = 85)
  const usdInr = 85;
  const packCostLakhs = (inputs.batteryPackKwh * inputs.cellCostUsdKwh * 1.24 * usdInr) / 100000;
  const baseBevGliderLakhs = iceExShowroom * 0.84;

  // PLI Auto Scheme: 13%-18% incentive on AAT (BEV/FCEV) if DVA >= 50%
  const pliEligible = inputs.dvaPct >= 50;
  const pliRatePct = !inputs.pliActive || !pliEligible
    ? 0
    : Math.min(18, 13 + ((inputs.dvaPct - 50) / 50) * 5);

  const bevExFactoryBaseLakhs = baseBevGliderLakhs + packCostLakhs;
  const pliBenefitLakhs = bevExFactoryBaseLakhs * (pliRatePct / 100);
  // OEM retains ~55% of PLI to bolster margin and passes ~45% into customer pricing competitiveness
  const bevExShowroom = Math.max(
    iceExShowroom * 0.98,
    bevExFactoryBaseLakhs * 1.05 - pliBenefitLakhs * 0.45
  );

  // On-road multipliers in India: ICE ~1.16x (RTO + insurance), Hybrid ~1.13x, BEV ~1.04x (RTO waivers)
  const iceOnRoadLakhs = Number((iceExShowroom * 1.16).toFixed(2));
  const hybridOnRoadLakhs = Number((hybridExShowroom * 1.13).toFixed(2));
  const bevOnRoadLakhs = Number((bevExShowroom * 1.04).toFixed(2));

  // Running & Maintenance cost per km (INR/km)
  const iceMileageKmL = vehicle.dimensions.curbWeightKg > 1550 ? 13.5 : 16.5;
  const hybridMileageKmL = iceMileageKmL * 1.48;
  const bevEfficiencyKmKwh = vehicle.dimensions.curbWeightKg > 1750 ? 6.2 : 7.4;

  const iceFuelPerKm = inputs.fuelPriceInrL / iceMileageKmL;
  const hybridFuelPerKm = inputs.fuelPriceInrL / hybridMileageKmL;
  const bevEnergyPerKm = inputs.electricityTariffInrKwh / bevEfficiencyKmKwh;

  // 5-yr maintenance per km
  const iceMaintPerKm = 1.05;
  const hybridMaintPerKm = 0.92;
  const bevMaintPerKm = 0.44;

  const iceOpexPerKm = iceFuelPerKm + iceMaintPerKm;
  const hybridOpexPerKm = hybridFuelPerKm + hybridMaintPerKm;
  const bevOpexPerKm = bevEnergyPerKm + bevMaintPerKm;

  // Crossover annual km over 5 years: OnRoad_BEV + 5*km*bevOpex = OnRoad_ICE + 5*km*iceOpex
  const opexDiffIceBev = iceOpexPerKm - bevOpexPerKm;
  const capexDiffIceBevInr = (bevOnRoadLakhs - iceOnRoadLakhs) * 100000;
  const crossoverKmIceVsBev =
    opexDiffIceBev > 0.1
      ? Math.max(0, Math.round(capexDiffIceBevInr / (5 * opexDiffIceBev)))
      : null;

  const opexDiffIceHybrid = iceOpexPerKm - hybridOpexPerKm;
  const capexDiffIceHybridInr = (hybridOnRoadLakhs - iceOnRoadLakhs) * 100000;
  const crossoverKmIceVsHybrid =
    opexDiffIceHybrid > 0.1
      ? Math.max(0, Math.round(capexDiffIceHybridInr / (5 * opexDiffIceHybrid)))
      : null;

  const kmSteps = [5000, 10000, 15000, 20000, 25000, 30000, 35000];
  const tcoCurve = kmSteps.map((km) => {
    const fiveYrKm = km * 5;
    return {
      annualKmLabel: `${(km / 1000).toFixed(0)}k km/yr`,
      annualKm: km,
      iceTcoLakhs: Number((iceOnRoadLakhs + (fiveYrKm * iceOpexPerKm) / 100000).toFixed(2)),
      hybridTcoLakhs: Number((hybridOnRoadLakhs + (fiveYrKm * hybridOpexPerKm) / 100000).toFixed(2)),
      bevTcoLakhs: Number((bevOnRoadLakhs + (fiveYrKm * bevOpexPerKm) / 100000).toFixed(2)),
    };
  });

  const selFiveYrKm = inputs.annualRunningKm * 5;
  const fiveYearSelectedBreakdown = {
    iceTotalLakhs: Number((iceOnRoadLakhs + (selFiveYrKm * iceOpexPerKm) / 100000).toFixed(2)),
    hybridTotalLakhs: Number((hybridOnRoadLakhs + (selFiveYrKm * hybridOpexPerKm) / 100000).toFixed(2)),
    bevTotalLakhs: Number((bevOnRoadLakhs + (selFiveYrKm * bevOpexPerKm) / 100000).toFixed(2)),
  };

  const baseGross = vehicle.profitPoolDefaults.grossMarginPct;
  const bevMarginNoPli = Number(Math.max(6.5, baseGross - 6.8 - (inputs.cellCostUsdKwh - 92) * 0.08).toFixed(1));
  const bevMarginWithPli = Number((bevMarginNoPli + (pliEligible && inputs.pliActive ? pliRatePct * 0.55 : 0)).toFixed(1));

  const marginComparison = [
    {
      powertrain: 'ICE Baseline',
      marginWithoutPliPct: Number(baseGross.toFixed(1)),
      marginWithPliPct: Number(baseGross.toFixed(1)),
    },
    {
      powertrain: 'Strong Hybrid',
      marginWithoutPliPct: Number((baseGross - 2.4).toFixed(1)),
      marginWithPliPct: Number((baseGross - 2.4).toFixed(1)),
    },
    {
      powertrain: 'BEV (AAT)',
      marginWithoutPliPct: bevMarginNoPli,
      marginWithPliPct: bevMarginWithPli,
    },
  ];

  return {
    iceOnRoadLakhs,
    hybridOnRoadLakhs,
    bevOnRoadLakhs,
    pliRatePct: Number(pliRatePct.toFixed(1)),
    pliEligible,
    pliBenefitPerUnitInr: Math.round(pliBenefitLakhs * 100000),
    crossoverKmIceVsBev,
    crossoverKmIceVsHybrid,
    tcoCurve,
    fiveYearSelectedBreakdown,
    marginComparison,
  };
}

/**
 * 4. Plant Utilization & Export Arbitrage
 */
export function calculatePlantArbitrage(
  vehicle: VehicleModel,
  inputs: PlantArbitrageInputs
): PlantArbitrageResult {
  const totalAnnualVolume = inputs.domesticVolumeAnnual + inputs.exportVolumeAnnual;
  const capacity = Math.max(500, inputs.annualCapacityUnits);
  const utilizationPct = Math.min(115, (totalAnnualVolume / capacity) * 100);
  const unabsorbedCapacityUnits = Math.max(0, capacity - totalAnnualVolume);

  // Annualized fixed plant overhead in INR
  const annualFixedOverheadInr = vehicle.profitPoolDefaults.fixedOverheadCrQuarter * 4 * 10_000_000;
  const fixedCostPerVehicleInr =
    totalAnnualVolume > 0 ? Math.round(annualFixedOverheadInr / totalAnnualVolume) : 0;

  const aspLakhs = vehicle.profitPoolDefaults.exFactoryAspLakhs;
  const baseGrossMarginPct = vehicle.profitPoolDefaults.grossMarginPct;
  // Commodity inflation compresses gross margin ~0.55x of index change
  const commodityMarginDragPct = inputs.commodityInflationPct * 0.55;
  const netDomGrossMarginPct = baseGrossMarginPct - vehicle.profitPoolDefaults.variableDiscountPct - commodityMarginDragPct;

  const domesticRevCr = (inputs.domesticVolumeAnnual * aspLakhs) / 100;
  const domesticGpCr = domesticRevCr * (netDomGrossMarginPct / 100);
  const domFixedShare = totalAnnualVolume > 0 ? inputs.domesticVolumeAnnual / totalAnnualVolume : 0.8;
  const domesticEbitdaCr = domesticGpCr - (vehicle.profitPoolDefaults.fixedOverheadCrQuarter * 4 * domFixedShare);

  // Export ASP carries Export Realization Premium & zero domestic consumer discounting
  const exportAspLakhs = aspLakhs * (1 + inputs.exportPremiumPct / 100);
  const exportRevCr = (inputs.exportVolumeAnnual * exportAspLakhs) / 100;
  const exportGrossMarginPct =
    baseGrossMarginPct + inputs.exportPremiumPct * 0.65 - commodityMarginDragPct;
  const exportGpCr = exportRevCr * (exportGrossMarginPct / 100);
  const expFixedShare = totalAnnualVolume > 0 ? inputs.exportVolumeAnnual / totalAnnualVolume : 0.2;
  const exportEbitdaCr = exportGpCr - (vehicle.profitPoolDefaults.fixedOverheadCrQuarter * 4 * expFixedShare);

  const totalEbitdaCr = domesticEbitdaCr + exportEbitdaCr;
  const commodityDragCr = ((domesticRevCr + exportRevCr) * commodityMarginDragPct) / 100;

  const bands = [40, 55, 70, 85, 95, 105];
  const absorptionCurve = bands.map((bandPct) => {
    const bandUnits = capacity * (bandPct / 100);
    const fixedPerUnit = Math.round(annualFixedOverheadInr / bandUnits);
    return {
      utilizationLabel: `${bandPct}%`,
      utilizationPct: bandPct,
      fixedCostPerUnitInr: fixedPerUnit,
      isCurrentBand: Math.abs(utilizationPct - bandPct) <= 7.5,
    };
  });

  const ebitdaMixSeries = [
    {
      channel: 'Domestic PV',
      ebitdaCr: Number(domesticEbitdaCr.toFixed(1)),
      marginPct: domesticRevCr > 0 ? Number(((domesticEbitdaCr / domesticRevCr) * 100).toFixed(1)) : 0,
      volume: inputs.domesticVolumeAnnual,
    },
    {
      channel: 'Export Arbitrage',
      ebitdaCr: Number(exportEbitdaCr.toFixed(1)),
      marginPct: exportRevCr > 0 ? Number(((exportEbitdaCr / exportRevCr) * 100).toFixed(1)) : 0,
      volume: inputs.exportVolumeAnnual,
    },
  ];

  return {
    totalAnnualVolume,
    utilizationPct: Number(utilizationPct.toFixed(1)),
    unabsorbedCapacityUnits,
    fixedCostPerVehicleInr,
    domesticEbitdaCr: Number(domesticEbitdaCr.toFixed(1)),
    exportEbitdaCr: Number(exportEbitdaCr.toFixed(1)),
    totalEbitdaCr: Number(totalEbitdaCr.toFixed(1)),
    commodityDragCr: Number(commodityDragCr.toFixed(1)),
    absorptionCurve,
    ebitdaMixSeries,
  };
}

/**
 * 5. Dealer Inventory & Working Capital Stress Test
 */
export function calculateDealerStress(
  vehicle: VehicleModel,
  inputs: DealerStressInputs
): DealerStressResult {
  const fadaNormDays = 21;
  const stockDaysDelta = inputs.dealerStockDays - fadaNormDays;
  const monthlyNetAccretionUnits = inputs.monthlyWholesale - inputs.monthlyRetail;

  // Active dealer pipeline inventory based on retail run-rate and stock days, adjusted for monthly accretion
  const dailyRetail = Math.max(0.5, inputs.monthlyRetail / 30);
  const activeDealerStockUnits = Math.max(
    0,
    Math.round(dailyRetail * inputs.dealerStockDays + Math.max(0, monthlyNetAccretionUnits))
  );

  // Wholesale invoice price to dealer ~ Ex-factory ASP * 1.18 (GST+Cess funded on floorplan)
  const dealerUnitCostLakhs = vehicle.profitPoolDefaults.exFactoryAspLakhs * 1.18;
  const workingCapitalLockedCr = (activeDealerStockUnits * dealerUnitCostLakhs) / 100;

  const dailyInterestBurnPerVehicleInr = Math.round(
    (dealerUnitCostLakhs * 100000 * (inputs.floorplanInterestPct / 100)) / 365
  );

  const monthlyFloorplanDragCr =
    (activeDealerStockUnits * dailyInterestBurnPerVehicleInr * 30) / 10_000_000;

  // Standard Indian PV dealer front-end gross margin ~ 4.8% of wholesale invoice
  const baseDealerMarginPct = 4.8;
  const floorplanDragPct =
    (inputs.dealerStockDays / 365) * inputs.floorplanInterestPct * 1.1; // slight compounding/insurance overhead
  const vinDiscountDragPct = inputs.yearEndVinDiscountPct * 0.65; // dealer bears ~65% of distress VIN clearance
  const netDealerMarginPct = baseDealerMarginPct - floorplanDragPct - vinDiscountDragPct;

  const erosionWaterfall: DealerStressResult['erosionWaterfall'] = [
    {
      stage: 'Base Dealer Margin',
      pct: Number(baseDealerMarginPct.toFixed(2)),
      deltaPct: Number(baseDealerMarginPct.toFixed(2)),
      tone: 'neutral',
    },
    {
      stage: 'Floorplan Interest',
      pct: Number(floorplanDragPct.toFixed(2)),
      deltaPct: Number((-floorplanDragPct).toFixed(2)),
      tone: 'negative',
    },
    {
      stage: 'VIN Clearance Drag',
      pct: Number(vinDiscountDragPct.toFixed(2)),
      deltaPct: Number((-vinDiscountDragPct).toFixed(2)),
      tone: 'negative',
    },
    {
      stage: 'Net Dealer Margin',
      pct: Number(netDealerMarginPct.toFixed(2)),
      deltaPct: Number(netDealerMarginPct.toFixed(2)),
      tone: netDealerMarginPct > 1.5 ? 'positive' : netDealerMarginPct > 0 ? 'accent' : 'negative',
    },
  ];

  return {
    fadaNormDays,
    stockDaysDelta,
    monthlyNetAccretionUnits,
    activeDealerStockUnits,
    workingCapitalLockedCr: Number(workingCapitalLockedCr.toFixed(1)),
    dailyInterestBurnPerVehicleInr,
    monthlyFloorplanDragCr: Number(monthlyFloorplanDragCr.toFixed(2)),
    baseDealerMarginPct,
    floorplanDragPct: Number(floorplanDragPct.toFixed(2)),
    vinDiscountDragPct: Number(vinDiscountDragPct.toFixed(2)),
    netDealerMarginPct: Number(netDealerMarginPct.toFixed(2)),
    erosionWaterfall,
  };
}

/**
 * 6. Variant Mix & Feature-Margin Optimizer
 */
export function calculateVariantMix(
  vehicle: VehicleModel,
  inputs: VariantMixInputs
): VariantMixResult {
  const totalWeight = Math.max(1, inputs.baseTrimSharePct + inputs.midTrimSharePct + inputs.topTrimSharePct);
  const basePct = Number(((inputs.baseTrimSharePct / totalWeight) * 100).toFixed(1));
  const midPct = Number(((inputs.midTrimSharePct / totalWeight) * 100).toFixed(1));
  const topPct = Number((100 - basePct - midPct).toFixed(1));

  const basePrice = vehicle.startingExShowroomLakhs;
  const baseGross = Math.max(12, vehicle.profitPoolDefaults.grossMarginPct - 4.2);
  const midPrice = Number((basePrice * 1.15).toFixed(2));
  const midGross = Number((vehicle.profitPoolDefaults.grossMarginPct + 0.8).toFixed(1));
  const topPrice = Number((basePrice * 1.34).toFixed(2));
  const topGross = Number((vehicle.profitPoolDefaults.grossMarginPct + 6.4).toFixed(1));

  // Optional Sunroof/ADAS/Connected-Tech pack uplift
  const packValueLakhs = basePrice >= 20 ? 1.35 : basePrice >= 10 ? 0.92 : 0.64;
  const blendedPackRevenueLakhs =
    (inputs.sunroofAdasPackTakeRatePct / 100) * packValueLakhs +
    (inputs.connectedTechAttachPct / 100) * 0.24;
  const packMarginPct = 52; // software & packaged feature kits carry ~52% incremental margin

  const baseTrimWeightedPrice =
    basePrice * (basePct / 100) + midPrice * (midPct / 100) + topPrice * (topPct / 100);
  const weightedExShowroomLakhs = Number((baseTrimWeightedPrice + blendedPackRevenueLakhs).toFixed(2));

  const baseGpLakhs = basePrice * (baseGross / 100);
  const midGpLakhs = midPrice * (midGross / 100);
  const topGpLakhs = topPrice * (topGross / 100);
  const packGpLakhs = blendedPackRevenueLakhs * (packMarginPct / 100);

  const weightedGpLakhs =
    baseGpLakhs * (basePct / 100) +
    midGpLakhs * (midPct / 100) +
    topGpLakhs * (topPct / 100) +
    packGpLakhs;

  const weightedGrossMarginPct =
    weightedExShowroomLakhs > 0 ? Number(((weightedGpLakhs / weightedExShowroomLakhs) * 100).toFixed(1)) : 0;

  // Baseline comparison: vehicle's default gross margin on unshifted base realization
  const baselineMixMarginPct = vehicle.profitPoolDefaults.grossMarginPct;
  const mixShiftMarginLiftBps = Math.round((weightedGrossMarginPct - baselineMixMarginPct) * 100);

  const baselineGpPerUnitLakhs = vehicle.profitPoolDefaults.exFactoryAspLakhs * (baselineMixMarginPct / 100);
  const monthlyContributionLiftCr = Number(
    (((weightedGpLakhs - baselineGpPerUnitLakhs) * vehicle.profitPoolDefaults.monthlyVolume) / 100).toFixed(2)
  );

  const trimBreakdown = [
    {
      trim: 'Entry / Base',
      sharePct: basePct,
      exShowroomLakhs: Number(basePrice.toFixed(2)),
      marginPct: Number(baseGross.toFixed(1)),
      unitGrossProfitLakhs: Number(baseGpLakhs.toFixed(2)),
    },
    {
      trim: 'Mid Volume',
      sharePct: midPct,
      exShowroomLakhs: midPrice,
      marginPct: midGross,
      unitGrossProfitLakhs: Number(midGpLakhs.toFixed(2)),
    },
    {
      trim: 'Top Flagship',
      sharePct: topPct,
      exShowroomLakhs: topPrice,
      marginPct: topGross,
      unitGrossProfitLakhs: Number(topGpLakhs.toFixed(2)),
    },
  ];

  return {
    normalizedShares: { basePct, midPct, topPct },
    weightedExShowroomLakhs,
    weightedGrossMarginPct,
    mixShiftMarginLiftBps,
    monthlyContributionLiftCr,
    blendedPackRevenueLakhs: Number(blendedPackRevenueLakhs.toFixed(2)),
    trimBreakdown,
  };
}

/**
 * 7. CAFE-III & Carbon Credit Compliance Simulator
 */
export function calculateCafeCompliance(
  vehicle: VehicleModel,
  inputs: CafeComplianceInputs
): CafeComplianceResult {
  const totalShare = Math.max(1, inputs.iceSharePct + inputs.hybridSharePct + inputs.bevSharePct);
  const icePct = Number(((inputs.iceSharePct / totalShare) * 100).toFixed(1));
  const hybridPct = Number(((inputs.hybridSharePct / totalShare) * 100).toFixed(1));
  const bevPct = Number((100 - icePct - hybridPct).toFixed(1));

  // India CAFE-III mass-linked CO2 ceiling curve (g/km): lighter entry cars face ~88 g/km; heavy SUVs ~118 g/km
  const weightDelta = inputs.fleetCurbWeightKg - 1100;
  const cafeTargetGkm = Number(Math.max(82, Math.min(138, 91.7 + weightDelta * 0.036)).toFixed(1));

  // Baseline ICE CO2 scaled cleanly by curb weight & powertrain class
  const modelBaseCo2Gkm = Number(
    Math.max(98, Math.min(215, 114 + (inputs.fleetCurbWeightKg - 950) * 0.068)).toFixed(1)
  );
  const hybridCo2Gkm = modelBaseCo2Gkm * 0.72; // Strong hybrid achieves ~28% tailpipe CO2 drop

  // Super-credit volume-weighted CAFE-III formula: EVs count 0 g/km tailpipe & multiply denominator
  const superCreditMultiplier = Math.max(1, inputs.evSuperCreditFactor);
  const weightedNumerator =
    (icePct / 100) * modelBaseCo2Gkm + (hybridPct / 100) * hybridCo2Gkm;
  const weightedDenominator =
    icePct / 100 + hybridPct / 100 + (bevPct / 100) * superCreditMultiplier;

  const weightedFleetCo2Gkm = Number(
    (weightedDenominator > 0 ? weightedNumerator / weightedDenominator : 0).toFixed(1)
  );
  const complianceDeltaGkm = Number((weightedFleetCo2Gkm - cafeTargetGkm).toFixed(1));

  const status: CafeComplianceResult['status'] =
    complianceDeltaGkm <= -8
      ? 'Surplus'
      : complianceDeltaGkm <= 0
        ? 'Compliant'
        : complianceDeltaGkm <= 4.7
          ? 'At Risk'
          : 'Penalty';

  // India BEE CAFE statutory penalty tiers: ₹25,000/car if >0..4.7 g/km; ₹50,000/car if >4.7 g/km; surplus pooling credit ₹14,500/car equivalent
  const penaltyPerUnitInr =
    complianceDeltaGkm > 4.7
      ? 50000
      : complianceDeltaGkm > 0
        ? 25000
        : complianceDeltaGkm < 0
          ? -Math.round(Math.min(18000, Math.abs(complianceDeltaGkm) * 850))
          : 0;

  const isCreditSurplus = complianceDeltaGkm <= 0;
  const netPenaltyOrCreditCr = Number(
    ((Math.abs(penaltyPerUnitInr) * inputs.annualPortfolioVolume) / 10_000_000).toFixed(1)
  );

  // 5-year BEE tightening path (FY27 -> FY31)
  const trajectorySeries = [
    { year: 'FY27', targetMult: 1.12, evBoost: 0 },
    { year: 'FY28', targetMult: 1.06, evBoost: 4 },
    { year: 'FY29', targetMult: 1.0, evBoost: 8 },
    { year: 'FY30', targetMult: 0.94, evBoost: 13 },
    { year: 'FY31', targetMult: 0.89, evBoost: 18 },
  ].map((step) => {
    const yrTarget = Number((cafeTargetGkm * step.targetMult).toFixed(1));
    const yrBev = Math.min(100, bevPct + step.evBoost);
    const yrIce = Math.max(0, icePct - step.evBoost);
    const yrHyb = Math.max(0, 100 - yrBev - yrIce);
    const yrNum = (yrIce / 100) * modelBaseCo2Gkm + (yrHyb / 100) * hybridCo2Gkm;
    const yrDen = yrIce / 100 + yrHyb / 100 + (yrBev / 100) * superCreditMultiplier;
    return {
      yearLabel: step.year,
      targetLimitGkm: yrTarget,
      fleetActualGkm: Number((yrDen > 0 ? yrNum / yrDen : 0).toFixed(1)),
    };
  });

  return {
    normalizedMix: { icePct, hybridPct, bevPct },
    cafeTargetGkm,
    modelBaseCo2Gkm,
    weightedFleetCo2Gkm,
    complianceDeltaGkm,
    status,
    penaltyPerUnitInr,
    netPenaltyOrCreditCr,
    isCreditSurplus,
    trajectorySeries,
  };
}

/**
 * 8. On-Road, Financing & 5-Year Residual Value Calculator
 */
export function calculateOnRoadFinancing(
  vehicle: VehicleModel,
  inputs: OnRoadFinancingInputs
): OnRoadFinancingResult {
  const exShowroomLakhs = Number(vehicle.startingExShowroomLakhs.toFixed(2));
  const rtoAmountLakhs = Number(((exShowroomLakhs * inputs.stateRtoTaxPct) / 100).toFixed(2));
  const tcsLakhs = exShowroomLakhs > 10 ? exShowroomLakhs * 0.01 : 0;
  const tcsAndFastagLakhs = Number((tcsLakhs + 0.08).toFixed(2));
  const insuranceLakhs = Number(inputs.insuranceZeroDepLakhs.toFixed(2));

  const onRoadPriceLakhs = Number(
    (exShowroomLakhs + rtoAmountLakhs + tcsAndFastagLakhs + insuranceLakhs).toFixed(2)
  );

  const downPaymentLakhs = Number(((onRoadPriceLakhs * inputs.downPaymentPct) / 100).toFixed(2));
  const loanPrincipalLakhs = Number(Math.max(0, onRoadPriceLakhs - downPaymentLakhs).toFixed(2));

  const principalInr = loanPrincipalLakhs * 100000;
  const monthlyRate = inputs.loanInterestAprPct / 12 / 100;
  const n = Math.max(12, inputs.loanTenureMonths);

  let monthlyEmiInr = 0;
  if (principalInr > 0) {
    if (monthlyRate === 0) {
      monthlyEmiInr = Math.round(principalInr / n);
    } else {
      const factor = Math.pow(1 + monthlyRate, n);
      monthlyEmiInr = Math.round((principalInr * monthlyRate * factor) / (factor - 1));
    }
  }

  const totalRepaymentLakhs = (monthlyEmiInr * n) / 100000;
  const totalInterestPayableLakhs = Number(Math.max(0, totalRepaymentLakhs - loanPrincipalLakhs).toFixed(2));

  // Indian 5-year residual curve (15% Yr1 drive-off, ~9-10% subsequent yrs adjusted by brand modifier)
  const isEv = vehicle.powertrain.includes('BEV');
  const baseFiveYearRetention = (isEv ? 47 : 54) + inputs.resaleStrengthModifierPct;
  const clampedFiveYrPct = Math.max(30, Math.min(72, baseFiveYearRetention));

  const retentionTrajectory = [
    100,
    Math.round(82 + inputs.resaleStrengthModifierPct * 0.4),
    Math.round(72 + inputs.resaleStrengthModifierPct * 0.55),
    Math.round(64 + inputs.resaleStrengthModifierPct * 0.7),
    Math.round(58 + inputs.resaleStrengthModifierPct * 0.85),
    clampedFiveYrPct,
  ];

  const depreciationCurve = retentionTrajectory.map((retPct, yrIdx) => {
    const vehicleValueLakhs = Number(((exShowroomLakhs * retPct) / 100).toFixed(2));
    const monthsElapsed = Math.min(n, yrIdx * 12);
    let loanBalanceLakhs = 0;
    if (principalInr > 0 && monthsElapsed < n) {
      if (monthlyRate === 0) {
        loanBalanceLakhs = Number(((principalInr * (1 - monthsElapsed / n)) / 100000).toFixed(2));
      } else {
        const factorN = Math.pow(1 + monthlyRate, n);
        const factorM = Math.pow(1 + monthlyRate, monthsElapsed);
        const balInr = (principalInr * (factorN - factorM)) / (factorN - 1);
        loanBalanceLakhs = Number((Math.max(0, balInr) / 100000).toFixed(2));
      }
    }
    const ownerEquityLakhs = Number((vehicleValueLakhs - loanBalanceLakhs).toFixed(2));
    return {
      yearLabel: yrIdx === 0 ? 'Delivery' : `Year ${yrIdx}`,
      vehicleValueLakhs,
      loanBalanceLakhs,
      ownerEquityLakhs,
    };
  });

  const fiveYearResidualLakhs = depreciationCurve[5].vehicleValueLakhs;
  const netCostAfterResaleLakhs = Number(
    (onRoadPriceLakhs + totalInterestPayableLakhs - fiveYearResidualLakhs).toFixed(2)
  );

  return {
    exShowroomLakhs,
    rtoAmountLakhs,
    tcsAndFastagLakhs,
    insuranceLakhs,
    onRoadPriceLakhs,
    downPaymentLakhs,
    loanPrincipalLakhs,
    monthlyEmiInr,
    totalInterestPayableLakhs,
    fiveYearResidualLakhs,
    fiveYearRetentionPct: clampedFiveYrPct,
    netCostAfterResaleLakhs,
    depreciationCurve,
  };
}

/**
 * Dynamic Bottom Executive Briefing Observations (2 crisp quantitative points per workspace)
 */
export function generateExecutiveBriefing(
  workspaceId: WorkspaceId,
  vehicle: VehicleModel,
  state: SimulationState
): [string, string] {
  switch (workspaceId) {
    case 'profit-pool': {
      const res = calculateProfitPool(state.profitPool);
      const breakEvenVolMonthly = Math.round(
        (state.profitPool.fixedOverheadCrQuarter * 10_000_000) /
          Math.max(1000, res.contributionMarginPerVehicleInr) /
          3
      );
      return [
        `${vehicle.name} generates ₹${res.ebitdaCr.toFixed(1)} Cr quarterly EBITDA (${res.ebitdaMarginPct.toFixed(1)}% margin) at ${state.profitPool.monthlyVolume.toLocaleString('en-IN')} units/mo; break-even sits at ${breakEvenVolMonthly.toLocaleString('en-IN')} units/mo.`,
        `Every 100 bps increase in consumer discounting erodes ₹${((res.quarterlyVolume * state.profitPool.exFactoryAspLakhs * 0.01) / 100).toFixed(1)} Cr/quarter directly from contribution margin (Operating Leverage: ${res.operatingLeverageMultiplier}x).`,
      ];
    }
    case 'variant-mix': {
      const res = calculateVariantMix(vehicle, state.variantMix);
      return [
        `Blended mix (${res.normalizedShares.basePct}% Entry / ${res.normalizedShares.midPct}% Mid / ${res.normalizedShares.topPct}% Top) lifts weighted ex-showroom realization to ₹${res.weightedExShowroomLakhs.toFixed(2)}L (+₹${res.blendedPackRevenueLakhs.toFixed(2)}L feature packs).`,
        `Upward trim migration shifts portfolio gross margin to ${res.weightedGrossMarginPct.toFixed(1)}% (${res.mixShiftMarginLiftBps >= 0 ? `+${res.mixShiftMarginLiftBps}` : res.mixShiftMarginLiftBps} bps vs. base mix), adding ₹${res.monthlyContributionLiftCr.toFixed(2)} Cr/month gross profit.`,
      ];
    }
    case 'bom-teardown': {
      const res = calculateBomOptimization(vehicle, state.bom);
      const cluster = MANUFACTURING_CLUSTERS[state.bom.clusterId];
      const topSub = res.rankedSubsystems[0];
      return [
        `Should-cost target BOM stands at ₹${(res.targetShouldCostInr / 100000).toFixed(2)}L/unit (${res.netVaveSavingsInr >= 0 ? 'saving' : 'adding'} ₹${Math.abs(res.netVaveSavingsInr).toLocaleString('en-IN')} vs. landed baseline); ${topSub.label} represents ${topSub.sharePct}% of vehicle cost.`,
        `Sourcing via ${cluster.name} at ${res.localizedSharePct}% localization caps import duty drag at ₹${res.importDutyDragInr.toLocaleString('en-IN')}/unit with ₹${cluster.logisticsCostPerUnitInr.toLocaleString('en-IN')}/unit inbound freight.`,
      ];
    }
    case 'powertrain-tco': {
      const res = calculatePowertrainTco(vehicle, state.tco);
      const crossoverStr =
        res.crossoverKmIceVsBev !== null
          ? `${res.crossoverKmIceVsBev.toLocaleString('en-IN')} km/yr`
          : 'above 50,000 km/yr';
      const bevMargin = res.marginComparison[2];
      return [
        `At ₹${state.tco.fuelPriceInrL.toFixed(1)}/L fuel and ₹${state.tco.electricityTariffInrKwh.toFixed(1)}/kWh tariff, 5-year BEV TCO (₹${res.fiveYearSelectedBreakdown.bevTotalLakhs}L) reaches parity with ICE (₹${res.fiveYearSelectedBreakdown.iceTotalLakhs}L) at ${crossoverStr}.`,
        `${state.tco.pliActive && res.pliEligible ? `PLI active (${res.pliRatePct}% incentive at ${state.tco.dvaPct}% DVA) lifts BEV gross margin by +${(bevMargin.marginWithPliPct - bevMargin.marginWithoutPliPct).toFixed(1)} percentage points to ${bevMargin.marginWithPliPct}%.` : `PLI support inactive or DVA (${state.tco.dvaPct}%) below 50% threshold; BEV gross margin remains compressed at ${bevMargin.marginWithoutPliPct}%.`}`,
      ];
    }
    case 'cafe-compliance': {
      const res = calculateCafeCompliance(vehicle, state.cafe);
      return [
        `Super-credit weighted fleet emission stands at ${res.weightedFleetCo2Gkm} g/km against a ${res.cafeTargetGkm} g/km CAFE-III weight target (${res.complianceDeltaGkm <= 0 ? `${Math.abs(res.complianceDeltaGkm)} g/km surplus` : `+${res.complianceDeltaGkm} g/km overshoot`}).`,
        `${res.isCreditSurplus ? `Zero penalty exposure — carbon pooling value generates ₹${res.netPenaltyOrCreditCr.toFixed(1)} Cr annual credit headroom across ${state.cafe.annualPortfolioVolume.toLocaleString('en-IN')} units.` : `Compliance shortfall triggers ₹${res.penaltyPerUnitInr.toLocaleString('en-IN')}/unit statutory penalty (₹${res.netPenaltyOrCreditCr.toFixed(1)} Cr annual fleet drag).`}`,
      ];
    }
    case 'plant-arbitrage': {
      const res = calculatePlantArbitrage(vehicle, state.plant);
      const expSharePct =
        res.totalAnnualVolume > 0
          ? ((state.plant.exportVolumeAnnual / res.totalAnnualVolume) * 100).toFixed(1)
          : '0.0';
      return [
        `Line utilization at ${res.utilizationPct}% absorbs ₹${res.fixedCostPerVehicleInr.toLocaleString('en-IN')}/unit in fixed plant overhead, leaving ${res.unabsorbedCapacityUnits.toLocaleString('en-IN')} units of unutilized annual headroom.`,
        `Export allocation (${expSharePct}% of volume at +${state.plant.exportPremiumPct}% realization premium) contributes ₹${res.exportEbitdaCr.toFixed(1)} Cr EBITDA, offsetting ₹${res.commodityDragCr.toFixed(1)} Cr commodity inflation.`,
      ];
    }
    case 'dealer-stress': {
      const res = calculateDealerStress(vehicle, state.dealer);
      return [
        `Channel inventory of ${res.activeDealerStockUnits.toLocaleString('en-IN')} units (${state.dealer.dealerStockDays} days, ${res.stockDaysDelta >= 0 ? `+${res.stockDaysDelta}` : res.stockDaysDelta}d vs. 21-day FADA norm) locks ₹${res.workingCapitalLockedCr.toFixed(1)} Cr in dealer working capital.`,
        `Each unsold vehicle burns ₹${res.dailyInterestBurnPerVehicleInr.toLocaleString('en-IN')}/day at ${state.dealer.floorplanInterestPct}% floorplan APR, compressing net dealer gross margin from ${res.baseDealerMarginPct}% to ${res.netDealerMarginPct}%.`,
      ];
    }
    case 'on-road-financing': {
      const res = calculateOnRoadFinancing(vehicle, state.onRoad);
      return [
        `On-road acquisition lands at ₹${res.onRoadPriceLakhs.toFixed(2)}L (incl. ₹${res.rtoAmountLakhs.toFixed(2)}L state RTO); at ${state.onRoad.downPaymentPct}% down and ${state.onRoad.loanInterestAprPct}% APR over ${state.onRoad.loanTenureMonths} months, EMI equals ₹${res.monthlyEmiInr.toLocaleString('en-IN')}/mo.`,
        `Projected Year-5 residual retains ${res.fiveYearRetentionPct}% (₹${res.fiveYearResidualLakhs.toFixed(2)}L resale), yielding a net 5-year capital depreciation cost of ₹${res.netCostAfterResaleLakhs.toFixed(2)}L.`,
      ];
    }
    case 'competitive-benchmark': {
      const res = calculateCompetitiveBenchmark(vehicle, [vehicle], state.competitive);
      return [
        `${vehicle.name} positions at ₹${res.activePoint.priceLakhs.toFixed(2)}L (${res.pricePositionDeltaPct >= 0 ? `+${res.pricePositionDeltaPct}` : res.pricePositionDeltaPct}% vs. segment rival mean) with a ${res.activePoint.valueScore}/100 weighted feature-value score (${res.whiteSpaceVerdict}).`,
        `Cross-shop win-rate probability registers ${res.winRateProbabilityPct.toFixed(1)}% within a ±${state.competitive.priceGapTolerancePct}% price tolerance band (+${state.competitive.brandEquityBufferPct}% brand equity buffer).`,
      ];
    }
    case 'cannibalization': {
      const res = calculateCannibalization(vehicle, state.cannibalization);
      return [
        `At ₹${state.cannibalization.lowerSegmentTopTrimLakhs.toFixed(2)}L vs. ₹${state.cannibalization.higherSegmentBaseMidLakhs.toFixed(2)}L ladder overlap, ${res.cannibalizationSharePct.toFixed(1)}% (${res.internalCannibalizedUnits.toLocaleString('en-IN')} units/mo) shifts internally vs. ${res.netNewConquestUnits.toLocaleString('en-IN')} net conquest units.`,
        `Blended quarterly portfolio EBITDA lands at ₹${res.blendedBrandEbitdaImpactCr.toFixed(1)} Cr; widening higher-segment entry pricing to ₹${res.recommendedHigherEntryLakhs.toFixed(2)}L creates ₹${res.recommendedPriceSpacingLakhs.toFixed(2)}L clean ladder spacing.`,
      ];
    }
    case 'baas-model': {
      const res = calculateBaasModel(vehicle, state.baas);
      return [
        `BaaS decouples ₹${res.upfrontStickerDiscountLakhs.toFixed(2)}L battery capex off upfront sticker (₹${state.baas.upfrontChassisLakhs.toFixed(2)}L chassis), lifting showroom conversion by +${res.showroomConversionLiftPct.toFixed(1)}% with ₹${res.monthlySubscriptionOutflowInr.toLocaleString('en-IN')}/mo subscription.`,
        `Customer cumulative BaaS vs. outright break-even occurs at ${res.crossoverMonth !== null ? `Month ${res.crossoverMonth}` : 'beyond 60 months'}, while OEM battery capital pays back in ${res.oemBatteryAssetPaybackMonths} months at ${state.baas.oemBatteryCostOfCapitalPct}% WACC.`,
      ];
    }
    case 'price-elasticity': {
      const res = calculatePriceElasticity(vehicle, state.elasticity);
      return [
        `Net ${res.effectivePriceDeltaPct >= 0 ? `+${res.effectivePriceDeltaPct}` : res.effectivePriceDeltaPct}% effective price move at ${state.elasticity.priceElasticityCoeff.toFixed(2)} elasticity shifts monthly demand by ${res.incrementalUnitsMonthly >= 0 ? `+${res.incrementalUnitsMonthly}` : res.incrementalUnitsMonthly} units to ${res.projectedMonthlyUnits.toLocaleString('en-IN')}/mo.`,
        `Quarterly contribution delta moves ${res.quarterlyNetContributionDeltaCr >= 0 ? `+₹${res.quarterlyNetContributionDeltaCr.toFixed(2)}` : `-₹${Math.abs(res.quarterlyNetContributionDeltaCr).toFixed(2)}`} Cr with a ${res.discountEfficiencyRatio.toFixed(2)}x promo efficiency ratio.`,
      ];
    }
    case 'network-expansion': {
      const res = calculateNetworkExpansion(vehicle, state.network);
      return [
        `${state.network.metroSalesSplitPct}% Metro / ${res.tier23RuralSplitPct}% Tier-2/3 mix blends showroom capex to ₹${res.blendedOutletCapexLakhs.toFixed(1)}L/outlet (${res.normalizedPowertrainMix.icePct}% ICE / ${res.normalizedPowertrainMix.cngPct}% CNG / ${res.normalizedPowertrainMix.evPct}% EV).`,
        `At ${state.network.monthlyOutletThroughputUnits} cars/outlet/mo, lean Tier-3 outlets pay back in ${res.tier3OutletPaybackMonths} months vs. ${res.metroOutletPaybackMonths} months for Metro flagships (${res.networkExpansionRoiPct.toFixed(1)}% annual network ROI).`,
      ];
    }
    case 'launch-funnel': {
      const res = calculateLaunchFunnel(vehicle, state.funnel);
      return [
        `₹${state.funnel.quarterlyCampaignSpendCr.toFixed(1)} Cr quarterly spend generates ${res.qualifiedLeads.toLocaleString('en-IN')} leads, ${res.grossBookings.toLocaleString('en-IN')} bookings, and ${res.netDeliveries.toLocaleString('en-IN')} net deliveries (₹${res.netCacPerDeliveredCarInr.toLocaleString('en-IN')} net CAC/unit).`,
        `A ${state.funnel.deliveryWaitingWeeks}-week delivery wait triggers ${res.cancellationRatePct.toFixed(1)}% booking churn (${res.cancelledUnits.toLocaleString('en-IN')} cancelled orders), forfeiting ₹${res.waitingPeriodRevenueLossCr.toFixed(1)} Cr quarterly revenue.`,
      ];
    }
    case 'channel-mix': {
      const res = calculateChannelMix(vehicle, state.channelMix);
      return [
        `Blended channel mix (${res.normalizedShares.retailPct}% Retail / ${res.normalizedShares.corporatePct}% Lease / ${res.normalizedShares.fleetPct}% Fleet) yields ₹${res.blendedRealizationLakhs.toFixed(2)}L/unit realization and ${res.blendedContributionMarginPct.toFixed(1)}% contribution margin.`,
        `Fleet tender discounting (${state.channelMix.bulkFleetDiscountPct}%) and ${state.channelMix.secondaryResaleDragPct}% secondary drag set Brand Resale Health Index at ${res.brandResaleHealthIndex}/100 (₹${res.quarterlyChannelEbitdaCr.toFixed(1)} Cr quarterly EBITDA).`,
      ];
    }
    case 'aftersales-ltv': {
      const res = calculateAftersalesLtv(vehicle, state.aftersales);
      return [
        `7-year customer lifecycle profit reaches ₹${res.totalSevenYearProfitPerCustomerInr.toLocaleString('en-IN')}/car — combining ₹${res.frontEndVehicleMarginInr.toLocaleString('en-IN')} front-end OEM margin (${res.frontEndSharePct}%) with ₹${res.backEndLifecycleMarginInr.toLocaleString('en-IN')} back-end LTV (${res.backEndSharePct}%).`,
        `Authorized service retention (${state.aftersales.serviceRetentionPct}%) plus ${state.aftersales.warrantyInsuranceAttachPct}% warranty attach and ₹${state.aftersales.connectedTelematicsArpuInrYr.toLocaleString('en-IN')}/yr telematics add ₹${(res.sevenYearSparesServiceProfitInr + res.sevenYearConnectedDigitalProfitInr).toLocaleString('en-IN')} per owner.`,
      ];
    }
  }
}

/**
 * 9. Competitive Benchmarking & Price-Value Matrix
 */
function scoreVehicleAttributes(
  model: VehicleModel
): { safetyScore: number; performanceScore: number; cabinTechScore: number } {
  const isEv = model.powertrain.includes('BEV');
  const isHybrid = model.powertrain.includes('Hybrid');
  const priceBand = Math.min(1, model.startingExShowroomLakhs / 45);
  const elecShare =
    model.bomDefaults.subsystems.electronics /
    Math.max(
      1,
      model.bomDefaults.subsystems.powertrain +
        model.bomDefaults.subsystems.biw +
        model.bomDefaults.subsystems.electronics +
        model.bomDefaults.subsystems.chassis +
        model.bomDefaults.subsystems.interior +
        model.bomDefaults.subsystems.thermal
    );

  const safetyBase =
    model.oemId === 'tata' ||
    model.oemId === 'mahindra' ||
    model.oemId === 'bmw' ||
    model.oemId === 'mercedes' ||
    model.oemId === 'audi' ||
    model.oemId === 'skoda' ||
    model.oemId === 'volkswagen'
      ? 80
      : model.oemId === 'hyundai' ||
          model.oemId === 'toyota' ||
          model.oemId === 'kia' ||
          model.oemId === 'honda' ||
          model.oemId === 'jeep' ||
          model.oemId === 'byd' ||
          model.oemId === 'vinfast'
        ? 76
        : 71;
  const safetyScore = Math.min(
    98,
    Math.round(safetyBase + priceBand * 12 + (model.variantMixDefaults.sunroofAdasPackTakeRatePct / 100) * 6)
  );

  const perfBase = isEv ? 82 : isHybrid ? 75 : 69;
  const performanceScore = Math.min(
    98,
    Math.round(perfBase + priceBand * 13 + (model.dimensions.wheelbaseMm > 2650 ? 4 : 0))
  );

  const cabinTechScore = Math.min(
    98,
    Math.round(
      62 +
        elecShare * 95 +
        (model.variantMixDefaults.connectedTechAttachPct / 100) * 14 +
        (model.oemId === 'mg' ||
        model.oemId === 'hyundai' ||
        model.oemId === 'mahindra' ||
        model.oemId === 'kia' ||
        model.oemId === 'byd' ||
        model.oemId === 'bmw' ||
        model.oemId === 'mercedes' ||
        model.oemId === 'audi'
          ? 5
          : 0)
    )
  );

  return { safetyScore, performanceScore, cabinTechScore };
}

export function calculateCompetitiveBenchmark(
  vehicle: VehicleModel,
  catalog: VehicleModel[],
  inputs: CompetitiveBenchmarkInputs
): CompetitiveBenchmarkResult {
  const weightSum = Math.max(
    1,
    inputs.safetyAdasWeightPct + inputs.performanceWeightPct + inputs.cabinTechWeightPct
  );
  const wSafety = inputs.safetyAdasWeightPct / weightSum;
  const wPerf = inputs.performanceWeightPct / weightSum;
  const wTech = inputs.cabinTechWeightPct / weightSum;

  const fallbackRivals = findAutoMatchedRivals(vehicle, catalog.length > 3 ? catalog : [vehicle]);
  const selectedIds = inputs.rivalIds.map((id, idx) => {
    const found = catalog.find((c) => c.id === id && c.id !== vehicle.id);
    if (found) return found.id;
    return fallbackRivals[idx];
  });

  const buildPoint = (model: VehicleModel, isActive: boolean): CompetitiveModelPoint => {
    const attrs = scoreVehicleAttributes(model);
    const rawValue =
      attrs.safetyScore * wSafety + attrs.performanceScore * wPerf + attrs.cabinTechScore * wTech;
    const equityAdjust = isActive ? inputs.brandEquityBufferPct * 0.75 : 0;
    return {
      id: model.id,
      name: model.name,
      oemName: model.oemName,
      priceLakhs: Number(model.startingExShowroomLakhs.toFixed(2)),
      valueScore: Number(Math.min(99, Math.max(40, rawValue + equityAdjust)).toFixed(1)),
      monthlyVolume: model.profitPoolDefaults.monthlyVolume,
      isActive,
      safetyScore: attrs.safetyScore,
      performanceScore: attrs.performanceScore,
      cabinTechScore: attrs.cabinTechScore,
      powertrain: model.powertrain,
      lengthMm: model.dimensions.lengthMm,
      wheelbaseMm: model.dimensions.wheelbaseMm,
    };
  };

  const activePoint = buildPoint(vehicle, true);
  const rivalPoints = selectedIds
    .map((id) => catalog.find((m) => m.id === id))
    .filter((m): m is VehicleModel => Boolean(m))
    .map((m) => buildPoint(m, false));

  const rivalMeanPrice =
    rivalPoints.length > 0
      ? rivalPoints.reduce((s, r) => s + r.priceLakhs, 0) / rivalPoints.length
      : activePoint.priceLakhs;
  const rivalMeanValue =
    rivalPoints.length > 0
      ? rivalPoints.reduce((s, r) => s + r.valueScore, 0) / rivalPoints.length
      : activePoint.valueScore;

  const pricePositionDeltaPct =
    rivalMeanPrice > 0
      ? Number((((activePoint.priceLakhs - rivalMeanPrice) / rivalMeanPrice) * 100).toFixed(1))
      : 0;
  const valueAdvantagePts = Number((activePoint.valueScore - rivalMeanValue).toFixed(1));

  // Win-rate logistic model combining value edge, price tolerance headroom, and brand buffer
  const pricePenalty =
    pricePositionDeltaPct > inputs.priceGapTolerancePct
      ? (pricePositionDeltaPct - inputs.priceGapTolerancePct) * 1.4
      : pricePositionDeltaPct * 0.45;
  const logit = (valueAdvantagePts * 0.12 - pricePenalty * 0.1 + inputs.brandEquityBufferPct * 0.08);
  const winRateProbabilityPct = Number(
    Math.min(92, Math.max(8, (1 / (1 + Math.exp(-logit))) * 100)).toFixed(1)
  );

  const whiteSpaceVerdict: CompetitiveBenchmarkResult['whiteSpaceVerdict'] =
    valueAdvantagePts >= 2 && pricePositionDeltaPct <= 3
      ? 'Value Leader'
      : pricePositionDeltaPct > inputs.priceGapTolerancePct
        ? 'Margin Stretched'
        : pricePositionDeltaPct > 3
          ? 'Premium Priced'
          : 'Balanced Parity';

  return {
    activePoint,
    rivalPoints,
    scatterSeries: [activePoint, ...rivalPoints],
    winRateProbabilityPct,
    pricePositionDeltaPct,
    valueAdvantagePts,
    whiteSpaceVerdict,
  };
}

/**
 * 10. Portfolio Cannibalization & Price-Ladder Overlap
 */
export function calculateCannibalization(
  vehicle: VehicleModel,
  inputs: CannibalizationInputs
): CannibalizationResult {
  const grossLaunchVolumeMonthly = Math.max(100, vehicle.profitPoolDefaults.monthlyVolume);
  const gapLakhs = inputs.higherSegmentBaseMidLakhs - inputs.lowerSegmentTopTrimLakhs;
  const effectiveOverlapBandLakhs = Number(
    Math.max(0, inputs.priceOverlapWindowLakhs - gapLakhs).toFixed(2)
  );

  const gmRate = vehicle.profitPoolDefaults.grossMarginPct / 100;
  const lowerTrimGpLakhs = inputs.lowerSegmentTopTrimLakhs * 0.255;
  const higherEntryGpLakhs = inputs.higherSegmentBaseMidLakhs * gmRate;

  const computeForGap = (testGap: number) => {
    const proximityFactor =
      testGap <= 0
        ? 1.0
        : Math.max(0.06, 1 - testGap / Math.max(0.5, inputs.priceOverlapWindowLakhs * 1.45));
    const sharePct = Math.min(72, Math.max(2, proximityFactor * inputs.crossShopSubstitutionPct * 1.15));
    const cannUnits = Math.round(grossLaunchVolumeMonthly * (sharePct / 100));
    const conquestUnits = Math.max(0, grossLaunchVolumeMonthly - cannUnits);
    const netBrandEbitdaCr =
      (conquestUnits * 3 * higherEntryGpLakhs +
        cannUnits * 3 * (higherEntryGpLakhs - lowerTrimGpLakhs)) /
      100;
    return {
      sharePct: Number(sharePct.toFixed(1)),
      cannUnits,
      conquestUnits,
      netBrandEbitdaCr: Number(netBrandEbitdaCr.toFixed(1)),
    };
  };

  const active = computeForGap(gapLakhs);
  const recommendedPriceSpacingLakhs = Number(
    Math.max(1.25, inputs.priceOverlapWindowLakhs * 1.25).toFixed(2)
  );
  const recommendedHigherEntryLakhs = Number(
    (inputs.lowerSegmentTopTrimLakhs + recommendedPriceSpacingLakhs).toFixed(2)
  );

  const scenarios = [
    { label: 'Tight Overlap', gap: gapLakhs - 1.0 },
    { label: 'Current Ladder', gap: gapLakhs },
    { label: 'Optimal Spacing', gap: recommendedPriceSpacingLakhs },
    { label: 'Wide Tiering', gap: recommendedPriceSpacingLakhs + 1.5 },
  ];

  const volumeDecompositionSeries = scenarios.map((sc) => {
    const res = computeForGap(sc.gap);
    return {
      scenario: sc.label,
      netNewConquest: res.conquestUnits,
      internalCannibalized: res.cannUnits,
      netBrandEbitdaCr: res.netBrandEbitdaCr,
    };
  });

  return {
    effectiveOverlapBandLakhs,
    grossLaunchVolumeMonthly,
    netNewConquestUnits: active.conquestUnits,
    internalCannibalizedUnits: active.cannUnits,
    cannibalizationSharePct: active.sharePct,
    blendedBrandEbitdaImpactCr: active.netBrandEbitdaCr,
    recommendedPriceSpacingLakhs,
    recommendedHigherEntryLakhs,
    volumeDecompositionSeries,
  };
}

/**
 * 11. Battery-as-a-Service (BaaS) vs. Outright EV Model
 */
export function calculateBaasModel(
  vehicle: VehicleModel,
  inputs: BaasModelInputs
): BaasModelResult {
  const outrightPriceLakhs = Number(vehicle.startingExShowroomLakhs.toFixed(2));
  const upfrontStickerDiscountLakhs = Number(
    Math.max(0.4, outrightPriceLakhs - inputs.upfrontChassisLakhs).toFixed(2)
  );
  const billableKm = Math.max(inputs.minMonthlyAssuredKm, inputs.monthlyCustomerRunningKm);
  const monthlySubscriptionOutflowInr = Math.round(billableKm * inputs.batterySubscriptionInrKm);

  const discountRatioPct = outrightPriceLakhs > 0 ? (upfrontStickerDiscountLakhs / outrightPriceLakhs) * 100 : 0;
  const showroomConversionLiftPct = Number(
    Math.min(48, Math.max(2, discountRatioPct * 1.05)).toFixed(1)
  );

  const batteryCapexInr = upfrontStickerDiscountLakhs * 100000;
  const monthlyFinanceChargeInr =
    (batteryCapexInr * (inputs.oemBatteryCostOfCapitalPct / 100)) / 12;
  const monthlyNetRecoveryInr = monthlySubscriptionOutflowInr * 0.88 - monthlyFinanceChargeInr;
  const oemBatteryAssetPaybackMonths =
    monthlyNetRecoveryInr > 250
      ? Math.min(120, Math.max(12, Math.round(batteryCapexInr / monthlyNetRecoveryInr)))
      : 120;

  let crossoverMonth: number | null = null;
  if (monthlySubscriptionOutflowInr > 0) {
    const exactMonth = Math.ceil(batteryCapexInr / monthlySubscriptionOutflowInr);
    crossoverMonth = exactMonth <= 60 ? exactMonth : null;
  }

  const monthSteps = [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60];
  const crossoverCurve = monthSteps.map((m) => ({
    monthLabel: `M${m}`,
    month: m,
    baasCumulativeLakhs: Number(
      (inputs.upfrontChassisLakhs + (m * monthlySubscriptionOutflowInr) / 100000).toFixed(2)
    ),
    outrightCumulativeLakhs: outrightPriceLakhs,
  }));

  const sixtyMonthBaasTotalLakhs = crossoverCurve[crossoverCurve.length - 1].baasCumulativeLakhs;

  return {
    outrightPriceLakhs,
    upfrontStickerDiscountLakhs,
    monthlySubscriptionOutflowInr,
    showroomConversionLiftPct,
    oemBatteryAssetPaybackMonths,
    crossoverMonth,
    sixtyMonthBaasTotalLakhs,
    sixtyMonthOutrightTotalLakhs: outrightPriceLakhs,
    crossoverCurve,
  };
}

/**
 * 12. Price Elasticity & Promotional Offer Optimizer
 */
export function calculatePriceElasticity(
  vehicle: VehicleModel,
  inputs: PriceElasticityInputs
): PriceElasticityResult {
  const baselineMonthlyUnits = Math.max(50, vehicle.profitPoolDefaults.monthlyVolume);
  const baseAspLakhs = vehicle.profitPoolDefaults.exFactoryAspLakhs;
  const baseAspInr = baseAspLakhs * 100000;
  const baseGmRate = vehicle.profitPoolDefaults.grossMarginPct / 100;
  const unitVariableCostInr = baseAspInr * (1 - baseGmRate);
  const baselineUnitGpInr = baseAspInr * baseGmRate;

  const totalPromoInr =
    inputs.cashFestiveDiscountInr +
    inputs.exchangeLoyaltyBonusInr +
    inputs.bundleInsuranceWarrantyCostInr;

  const computeStep = (pricePct: number) => {
    const promoPct = baseAspInr > 0 ? (totalPromoInr / baseAspInr) * 100 : 0;
    const effectiveDeltaPct = pricePct - promoPct;
    const demandMultiplier = Math.max(
      0.3,
      1 + (inputs.priceElasticityCoeff * effectiveDeltaPct) / 100
    );
    const projectedUnits = Math.round(baselineMonthlyUnits * demandMultiplier);
    const realizedAspInr = baseAspInr * (1 + pricePct / 100);
    const newUnitGpInr = realizedAspInr - unitVariableCostInr - totalPromoInr;

    const baseQtrGpCr = (baselineMonthlyUnits * 3 * baselineUnitGpInr) / 10_000_000;
    const newQtrGpCr = (projectedUnits * 3 * newUnitGpInr) / 10_000_000;
    const quarterlyProfitDeltaCr = Number((newQtrGpCr - baseQtrGpCr).toFixed(2));
    return {
      effectiveDeltaPct: Number(effectiveDeltaPct.toFixed(1)),
      projectedUnits,
      quarterlyProfitDeltaCr,
    };
  };

  const active = computeStep(inputs.exShowroomPriceChangePct);
  const incrementalUnitsMonthly = active.projectedUnits - baselineMonthlyUnits;

  const quarterlyPromoOutlayInr = Math.max(1, active.projectedUnits * 3 * totalPromoInr);
  const incrementalVolumeGpInr =
    Math.max(0, incrementalUnitsMonthly) * 3 * Math.max(0, baselineUnitGpInr - totalPromoInr);
  const discountEfficiencyRatio =
    totalPromoInr > 0
      ? Number((incrementalVolumeGpInr / quarterlyPromoOutlayInr).toFixed(2))
      : 1.0;

  const steps = [-5, -3.5, -2, 0, 2, 3.5, 5];
  const tradeoffCurve = steps.map((step) => {
    const res = computeStep(step);
    return {
      priceStepLabel: `${step > 0 ? `+${step}` : step}%`,
      priceDeltaPct: step,
      projectedUnits: res.projectedUnits,
      quarterlyProfitDeltaCr: res.quarterlyProfitDeltaCr,
    };
  });

  return {
    effectivePriceDeltaPct: active.effectiveDeltaPct,
    baselineMonthlyUnits,
    projectedMonthlyUnits: active.projectedUnits,
    incrementalUnitsMonthly,
    quarterlyNetContributionDeltaCr: active.quarterlyProfitDeltaCr,
    discountEfficiencyRatio,
    tradeoffCurve,
  };
}

/**
 * 13. Metro vs. Tier-2/3 & Rural Network Expansion
 */
export function calculateNetworkExpansion(
  vehicle: VehicleModel,
  inputs: NetworkExpansionInputs
): NetworkExpansionResult {
  const tier23RuralSplitPct = 100 - inputs.metroSalesSplitPct;
  const ptSum = Math.max(1, inputs.iceMixPct + inputs.cngMixPct + inputs.evMixPct);
  const icePct = Number(((inputs.iceMixPct / ptSum) * 100).toFixed(1));
  const cngPct = Number(((inputs.cngMixPct / ptSum) * 100).toFixed(1));
  const evPct = Number((100 - icePct - cngPct).toFixed(1));

  const tier1CapexLakhs = inputs.tier1FlagshipCapexCr * 100;
  const tier3CapexLakhs = inputs.tier3LeanCapexLakhs;
  const blendedOutletCapexLakhs = Number(
    (
      tier1CapexLakhs * (inputs.metroSalesSplitPct / 100) +
      tier3CapexLakhs * (tier23RuralSplitPct / 100)
    ).toFixed(1)
  );

  // Per-outlet dealer profit per sold car (front-end retail margin + service bay absorptive gross profit)
  const frontEndDealerPerCarLakhs = vehicle.startingExShowroomLakhs * 0.044;
  const serviceBayPerCarLakhs = 0.16;
  const unitDealerContributionLakhs = frontEndDealerPerCarLakhs + serviceBayPerCarLakhs;

  const metroMonthlyProfitLakhs = Math.max(
    1.5,
    inputs.monthlyOutletThroughputUnits * 1.35 * unitDealerContributionLakhs - 14.5
  );
  const tier3MonthlyProfitLakhs = Math.max(
    0.9,
    inputs.monthlyOutletThroughputUnits * 0.65 * unitDealerContributionLakhs - 3.2
  );

  const metroOutletPaybackMonths = Math.min(
    140,
    Math.max(8, Math.round(tier1CapexLakhs / metroMonthlyProfitLakhs))
  );
  const tier3OutletPaybackMonths = Math.min(
    140,
    Math.max(6, Math.round(tier3CapexLakhs / tier3MonthlyProfitLakhs))
  );
  const blendedPaybackMonths = Math.round(
    metroOutletPaybackMonths * (inputs.metroSalesSplitPct / 100) +
      tier3OutletPaybackMonths * (tier23RuralSplitPct / 100)
  );

  const blendedMonthlyProfitLakhs =
    metroMonthlyProfitLakhs * (inputs.metroSalesSplitPct / 100) +
    tier3MonthlyProfitLakhs * (tier23RuralSplitPct / 100);
  const networkExpansionRoiPct =
    blendedOutletCapexLakhs > 0
      ? Number((((blendedMonthlyProfitLakhs * 12) / blendedOutletCapexLakhs) * 100).toFixed(1))
      : 0;

  const tier2Share = Number((tier23RuralSplitPct * 0.56).toFixed(1));
  const tier3Share = Number((tier23RuralSplitPct - tier2Share).toFixed(1));

  const regionalMixSeries = [
    {
      region: 'Metro Tier-1',
      salesSharePct: inputs.metroSalesSplitPct,
      iceSharePct: Number(Math.max(10, icePct - 12).toFixed(1)),
      cngSharePct: Number(Math.max(4, cngPct - 8).toFixed(1)),
      evSharePct: Number(Math.min(82, evPct + 20).toFixed(1)),
      paybackMonths: metroOutletPaybackMonths,
    },
    {
      region: 'Tier-2 Hubs',
      salesSharePct: tier2Share,
      iceSharePct: icePct,
      cngSharePct: cngPct,
      evSharePct: evPct,
      paybackMonths: blendedPaybackMonths,
    },
    {
      region: 'Tier-3 / Rural',
      salesSharePct: tier3Share,
      iceSharePct: Number(Math.min(84, icePct + 10).toFixed(1)),
      cngSharePct: Number(Math.min(55, cngPct + 10).toFixed(1)),
      evSharePct: Number(Math.max(2, evPct - 20).toFixed(1)),
      paybackMonths: tier3OutletPaybackMonths,
    },
  ];

  return {
    tier23RuralSplitPct,
    normalizedPowertrainMix: { icePct, cngPct, evPct },
    blendedOutletCapexLakhs,
    metroOutletPaybackMonths,
    tier3OutletPaybackMonths,
    blendedPaybackMonths,
    networkExpansionRoiPct,
    regionalMixSeries,
  };
}

/**
 * 14. Launch Funnel, Marketing CAC & Waiting-Period Churn
 */
export function calculateLaunchFunnel(
  vehicle: VehicleModel,
  inputs: LaunchFunnelInputs
): LaunchFunnelResult {
  const spendInr = inputs.quarterlyCampaignSpendCr * 10_000_000;
  const qualifiedLeads = Math.round(spendInr / Math.max(100, inputs.costPerQualifiedLeadInr));
  const testDrives = Math.round(qualifiedLeads * (inputs.leadToTestDrivePct / 100));
  const grossBookings = Math.round(testDrives * (inputs.testDriveToBookingPct / 100));

  const cancellationRatePct = Number(
    Math.min(
      62,
      Math.max(
        2,
        inputs.deliveryWaitingWeeks <= 3
          ? inputs.deliveryWaitingWeeks * 1.2
          : 3.6 + Math.pow(inputs.deliveryWaitingWeeks - 3, 1.28) * 1.65
      )
    ).toFixed(1)
  );

  const cancelledUnits = Math.round(grossBookings * (cancellationRatePct / 100));
  const netDeliveries = Math.max(0, grossBookings - cancelledUnits);
  const waitingPeriodRevenueLossCr = Number(
    ((cancelledUnits * vehicle.startingExShowroomLakhs) / 100).toFixed(1)
  );
  const netCacPerDeliveredCarInr =
    netDeliveries > 0 ? Math.round(spendInr / netDeliveries) : Math.round(spendInr);

  const funnelStages = [
    {
      stage: 'Qualified Leads',
      count: qualifiedLeads,
      conversionPct: 100,
    },
    {
      stage: 'Test Drives',
      count: testDrives,
      conversionPct: inputs.leadToTestDrivePct,
    },
    {
      stage: 'Gross Bookings',
      count: grossBookings,
      conversionPct: Number(
        (qualifiedLeads > 0 ? (grossBookings / qualifiedLeads) * 100 : 0).toFixed(1)
      ),
    },
    {
      stage: 'Net Deliveries',
      count: netDeliveries,
      conversionPct: Number(
        (qualifiedLeads > 0 ? (netDeliveries / qualifiedLeads) * 100 : 0).toFixed(1)
      ),
    },
  ];

  return {
    qualifiedLeads,
    testDrives,
    grossBookings,
    cancellationRatePct,
    cancelledUnits,
    netDeliveries,
    waitingPeriodRevenueLossCr,
    netCacPerDeliveredCarInr,
    funnelStages,
  };
}

/**
 * 15. Retail vs. Fleet, B2B & Subscription Mix Optimizer
 */
export function calculateChannelMix(
  vehicle: VehicleModel,
  inputs: ChannelMixInputs
): ChannelMixResult {
  const totalShare = Math.max(
    1,
    inputs.privateRetailSharePct + inputs.corporateLeaseSubSharePct + inputs.fleetGovtTenderSharePct
  );
  const retailPct = Number(((inputs.privateRetailSharePct / totalShare) * 100).toFixed(1));
  const corporatePct = Number(((inputs.corporateLeaseSubSharePct / totalShare) * 100).toFixed(1));
  const fleetPct = Number((100 - retailPct - corporatePct).toFixed(1));

  const qVol = vehicle.profitPoolDefaults.monthlyVolume * 3;
  const baseAsp = vehicle.profitPoolDefaults.exFactoryAspLakhs;
  const baseDisc = vehicle.profitPoolDefaults.variableDiscountPct;
  const baseGm = vehicle.profitPoolDefaults.grossMarginPct;

  const retailAsp = baseAsp * (1 - baseDisc / 100);
  const retailMargin = baseGm - baseDisc;

  const corpDisc = inputs.bulkFleetDiscountPct * 0.45;
  const corpAsp = baseAsp * (1 - corpDisc / 100);
  const corpMargin = Math.max(4, baseGm - corpDisc - 0.8);

  const fleetAsp = baseAsp * (1 - inputs.bulkFleetDiscountPct / 100);
  const fleetMargin = Math.max(2, baseGm - inputs.bulkFleetDiscountPct - 1.5);

  const retailRevCr = (qVol * (retailPct / 100) * retailAsp) / 100;
  const corpRevCr = (qVol * (corporatePct / 100) * corpAsp) / 100;
  const fleetRevCr = (qVol * (fleetPct / 100) * fleetAsp) / 100;

  const retailGpCr = retailRevCr * (retailMargin / 100);
  const corpGpCr = corpRevCr * (corpMargin / 100);
  const fleetGpCr = fleetRevCr * (fleetMargin / 100);

  const totalRevCr = retailRevCr + corpRevCr + fleetRevCr;
  const totalGpCr = retailGpCr + corpGpCr + fleetGpCr;

  const blendedRealizationLakhs = Number(
    (qVol > 0 ? (totalRevCr * 100) / qVol : retailAsp).toFixed(2)
  );
  const blendedContributionMarginPct = Number(
    (totalRevCr > 0 ? (totalGpCr / totalRevCr) * 100 : retailMargin).toFixed(1)
  );

  const quarterlyChannelEbitdaCr = Number(
    (totalGpCr - vehicle.profitPoolDefaults.fixedOverheadCrQuarter).toFixed(1)
  );

  const brandResaleHealthIndex = Math.round(
    Math.min(
      98,
      Math.max(
        28,
        92 - fleetPct * 0.68 - inputs.secondaryResaleDragPct * 2.1 + (retailPct > 75 ? 4 : 0)
      )
    )
  );

  const channelBreakdown = [
    {
      channel: 'Private Retail',
      sharePct: retailPct,
      aspLakhs: Number(retailAsp.toFixed(2)),
      marginPct: Number(retailMargin.toFixed(1)),
      quarterlyRevCr: Number(retailRevCr.toFixed(1)),
      quarterlyGpCr: Number(retailGpCr.toFixed(1)),
    },
    {
      channel: 'Corporate / Sub',
      sharePct: corporatePct,
      aspLakhs: Number(corpAsp.toFixed(2)),
      marginPct: Number(corpMargin.toFixed(1)),
      quarterlyRevCr: Number(corpRevCr.toFixed(1)),
      quarterlyGpCr: Number(corpGpCr.toFixed(1)),
    },
    {
      channel: 'Fleet & Tenders',
      sharePct: fleetPct,
      aspLakhs: Number(fleetAsp.toFixed(2)),
      marginPct: Number(fleetMargin.toFixed(1)),
      quarterlyRevCr: Number(fleetRevCr.toFixed(1)),
      quarterlyGpCr: Number(fleetGpCr.toFixed(1)),
    },
  ];

  return {
    normalizedShares: { retailPct, corporatePct, fleetPct },
    blendedRealizationLakhs,
    blendedContributionMarginPct,
    brandResaleHealthIndex,
    quarterlyChannelEbitdaCr,
    channelBreakdown,
  };
}

/**
 * 16. After-Sales, Spares & Connected-Car LTV Engine
 */
export function calculateAftersalesLtv(
  vehicle: VehicleModel,
  inputs: AftersalesLtvInputs
): AftersalesLtvResult {
  const netRate =
    Math.max(0.04, (vehicle.profitPoolDefaults.grossMarginPct - vehicle.profitPoolDefaults.variableDiscountPct) / 100) *
    0.58;
  const frontEndVehicleMarginInr = Math.round(
    vehicle.profitPoolDefaults.exFactoryAspLakhs * 100000 * netRate
  );

  const retention = inputs.serviceRetentionPct / 100;
  const yr12Service = Math.round(inputs.annualSparesSpendInr * 2 * Math.min(1, retention * 1.12) * 0.38);
  const yr35Spares = Math.round(inputs.annualSparesSpendInr * 3 * retention * 0.44);
  const yr67Retention = Math.round(inputs.annualSparesSpendInr * 2 * (retention * 0.78) * 0.46);
  const sevenYearSparesServiceProfitInr = yr12Service + yr35Spares + yr67Retention;

  const sevenYearWarrantyInsuranceProfitInr = Math.round(
    vehicle.startingExShowroomLakhs * 100000 * 0.021 * (inputs.warrantyInsuranceAttachPct / 100) * 0.56
  );
  const sevenYearConnectedDigitalProfitInr = Math.round(
    inputs.connectedTelematicsArpuInrYr * 7 * 0.72
  );

  const backEndLifecycleMarginInr =
    sevenYearSparesServiceProfitInr +
    sevenYearWarrantyInsuranceProfitInr +
    sevenYearConnectedDigitalProfitInr;

  const totalSevenYearProfitPerCustomerInr = frontEndVehicleMarginInr + backEndLifecycleMarginInr;

  const frontEndSharePct =
    totalSevenYearProfitPerCustomerInr > 0
      ? Number(((frontEndVehicleMarginInr / totalSevenYearProfitPerCustomerInr) * 100).toFixed(1))
      : 100;
  const backEndSharePct = Number((100 - frontEndSharePct).toFixed(1));

  let running = frontEndVehicleMarginInr;
  const ltvWaterfallSeries: AftersalesLtvResult['ltvWaterfallSeries'] = [
    {
      stage: 'Front-End OEM',
      profitInr: frontEndVehicleMarginInr,
      cumulativeInr: running,
      tone: 'neutral',
    },
    {
      stage: 'Yr 1–2 Service',
      profitInr: yr12Service,
      cumulativeInr: (running += yr12Service),
      tone: 'positive',
    },
    {
      stage: 'Yr 3–5 Spares',
      profitInr: yr35Spares,
      cumulativeInr: (running += yr35Spares),
      tone: 'positive',
    },
    {
      stage: 'Yr 6–7 Retention',
      profitInr: yr67Retention,
      cumulativeInr: (running += yr67Retention),
      tone: 'positive',
    },
    {
      stage: 'Warranty / Ins.',
      profitInr: sevenYearWarrantyInsuranceProfitInr,
      cumulativeInr: (running += sevenYearWarrantyInsuranceProfitInr),
      tone: 'positive',
    },
    {
      stage: 'Connected OTA',
      profitInr: sevenYearConnectedDigitalProfitInr,
      cumulativeInr: (running += sevenYearConnectedDigitalProfitInr),
      tone: 'positive',
    },
    {
      stage: '7-Yr Total LTV',
      profitInr: totalSevenYearProfitPerCustomerInr,
      cumulativeInr: totalSevenYearProfitPerCustomerInr,
      tone: 'accent',
    },
  ];

  return {
    frontEndVehicleMarginInr,
    sevenYearSparesServiceProfitInr,
    sevenYearWarrantyInsuranceProfitInr,
    sevenYearConnectedDigitalProfitInr,
    backEndLifecycleMarginInr,
    totalSevenYearProfitPerCustomerInr,
    frontEndSharePct,
    backEndSharePct,
    ltvWaterfallSeries,
  };
}

export function getInitialSimulationState(vehicle: VehicleModel): SimulationState {
  return {
    profitPool: { ...vehicle.profitPoolDefaults },
    variantMix: { ...vehicle.variantMixDefaults },
    bom: {
      ...vehicle.bomDefaults,
      subsystems: { ...vehicle.bomDefaults.subsystems },
    },
    tco: { ...vehicle.tcoDefaults },
    cafe: { ...vehicle.cafeDefaults },
    plant: { ...vehicle.plantDefaults },
    dealer: { ...vehicle.dealerDefaults },
    onRoad: { ...vehicle.onRoadDefaults },
    competitive: {
      ...vehicle.competitiveDefaults,
      rivalIds: [...vehicle.competitiveDefaults.rivalIds],
    },
    cannibalization: { ...vehicle.cannibalizationDefaults },
    baas: { ...vehicle.baasDefaults },
    elasticity: { ...vehicle.elasticityDefaults },
    network: { ...vehicle.networkDefaults },
    funnel: { ...vehicle.funnelDefaults },
    channelMix: { ...vehicle.channelMixDefaults },
    aftersales: { ...vehicle.aftersalesDefaults },
  };
}

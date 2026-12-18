export type OEMId =
  | 'maruti'
  | 'hyundai'
  | 'tata'
  | 'mahindra'
  | 'toyota'
  | 'mg'
  | 'kia'
  | 'honda'
  | 'skoda'
  | 'renault'
  | 'nissan'
  | 'volkswagen'
  | 'vinfast'
  | 'citroen'
  | 'jeep'
  | 'byd'
  | 'bmw'
  | 'mercedes'
  | 'audi'
  | 'custom';

export type OemTierId = 'all' | 'core' | 'challenger' | 'luxury';

export type SegmentFilterId =
  | 'all'
  | 'Hatchback'
  | 'Sedan'
  | 'Micro & Compact SUV'
  | 'Mid-Size & Coupe SUV'
  | '3-Row SUV & MPV'
  | 'Electric / EV';

export type VehicleCategorySegment = Exclude<SegmentFilterId, 'all'>;

export type WorkspaceId =
  | 'profit-pool'
  | 'variant-mix'
  | 'bom-teardown'
  | 'powertrain-tco'
  | 'cafe-compliance'
  | 'plant-arbitrage'
  | 'dealer-stress'
  | 'on-road-financing'
  | 'competitive-benchmark'
  | 'cannibalization'
  | 'baas-model'
  | 'price-elasticity'
  | 'network-expansion'
  | 'launch-funnel'
  | 'channel-mix'
  | 'aftersales-ltv';

export type VehicleBodyType =
  | 'hatchback'
  | 'sedan'
  | 'micro-suv'
  | 'compact-suv'
  | 'coupe-suv'
  | 'mid-suv'
  | 'three-row-suv'
  | 'mpv'
  | 'ev-suv'
  | 'roadster';

export type PowertrainType =
  | 'ICE (Petrol/Diesel)'
  | 'Strong Hybrid / ICE'
  | 'BEV (Born-Electric)'
  | 'Multi-Energy (ICE/EV)'
  | 'PHEV / Strong Hybrid';

export type ManufacturingClusterId =
  | 'pune-chakan'
  | 'chennai-oragadam'
  | 'sanand-gujarat'
  | 'ncr-manesar';

export type SubsystemId =
  | 'powertrain'
  | 'biw'
  | 'electronics'
  | 'chassis'
  | 'interior'
  | 'thermal';

export interface ManufacturingCluster {
  id: ManufacturingClusterId;
  name: string;
  state: string;
  logisticsCostPerUnitInr: number;
  supplierDensityScore: number;
  localizationBonusPct: number;
  strengths: string;
}

export interface BomComponent {
  id: string;
  name: string;
  subsystem: SubsystemId;
  costSharePct: number;
  status: 'Local' | 'Imported' | 'CKD / Semi-Local';
  recommendedCluster: ManufacturingClusterId;
  tier1SupplierNote: string;
}

export interface SubsystemAllocation {
  powertrain: number;
  biw: number;
  electronics: number;
  chassis: number;
  interior: number;
  thermal: number;
}

export interface VehicleDimensions {
  lengthMm: number;
  wheelbaseMm: number;
  groundClearanceMm: number;
  curbWeightKg: number;
}

export interface ProfitPoolInputs {
  monthlyVolume: number;
  exFactoryAspLakhs: number;
  grossMarginPct: number;
  variableDiscountPct: number;
  fixedOverheadCrQuarter: number;
  modelRevenueSharePct: number;
}

export interface BomOptimizerInputs {
  subsystems: SubsystemAllocation;
  localizationRatePct: number;
  importDutyPct: number;
  clusterId: ManufacturingClusterId;
}

export interface PowertrainTcoInputs {
  batteryPackKwh: number;
  cellCostUsdKwh: number;
  dvaPct: number;
  annualRunningKm: number;
  fuelPriceInrL: number;
  electricityTariffInrKwh: number;
  pliActive: boolean;
}

export interface PlantArbitrageInputs {
  annualCapacityUnits: number;
  domesticVolumeAnnual: number;
  exportVolumeAnnual: number;
  exportPremiumPct: number;
  commodityInflationPct: number;
}

export interface DealerStressInputs {
  monthlyWholesale: number;
  monthlyRetail: number;
  dealerStockDays: number;
  floorplanInterestPct: number;
  yearEndVinDiscountPct: number;
}

export interface VariantMixInputs {
  baseTrimSharePct: number;
  midTrimSharePct: number;
  topTrimSharePct: number;
  sunroofAdasPackTakeRatePct: number;
  connectedTechAttachPct: number;
}

export interface CafeComplianceInputs {
  fleetCurbWeightKg: number;
  iceSharePct: number;
  hybridSharePct: number;
  bevSharePct: number;
  evSuperCreditFactor: number;
  annualPortfolioVolume: number;
}

export interface OnRoadFinancingInputs {
  stateRtoTaxPct: number;
  insuranceZeroDepLakhs: number;
  downPaymentPct: number;
  loanTenureMonths: number;
  loanInterestAprPct: number;
  resaleStrengthModifierPct: number;
}

export interface VehicleModel {
  id: string;
  slug: string;
  oemId: OEMId;
  oemName: string;
  name: string;
  segment: VehicleCategorySegment;
  segmentDetail: string;
  bodyType: VehicleBodyType;
  paintFinish?: string;
  powertrain: PowertrainType;
  startingExShowroomLakhs: number;
  imageUrl?: string;
  dimensions: VehicleDimensions;
  defaultCluster: ManufacturingClusterId;
  profitPoolDefaults: ProfitPoolInputs;
  variantMixDefaults: VariantMixInputs;
  bomDefaults: BomOptimizerInputs;
  tcoDefaults: PowertrainTcoInputs;
  cafeDefaults: CafeComplianceInputs;
  plantDefaults: PlantArbitrageInputs;
  dealerDefaults: DealerStressInputs;
  onRoadDefaults: OnRoadFinancingInputs;
  competitiveDefaults: CompetitiveBenchmarkInputs;
  cannibalizationDefaults: CannibalizationInputs;
  baasDefaults: BaasModelInputs;
  elasticityDefaults: PriceElasticityInputs;
  networkDefaults: NetworkExpansionInputs;
  funnelDefaults: LaunchFunnelInputs;
  channelMixDefaults: ChannelMixInputs;
  aftersalesDefaults: AftersalesLtvInputs;
  components: BomComponent[];
}

export interface SimulationState {
  profitPool: ProfitPoolInputs;
  variantMix: VariantMixInputs;
  bom: BomOptimizerInputs;
  tco: PowertrainTcoInputs;
  cafe: CafeComplianceInputs;
  plant: PlantArbitrageInputs;
  dealer: DealerStressInputs;
  onRoad: OnRoadFinancingInputs;
  competitive: CompetitiveBenchmarkInputs;
  cannibalization: CannibalizationInputs;
  baas: BaasModelInputs;
  elasticity: PriceElasticityInputs;
  network: NetworkExpansionInputs;
  funnel: LaunchFunnelInputs;
  channelMix: ChannelMixInputs;
  aftersales: AftersalesLtvInputs;
}

export interface ProfitPoolResult {
  quarterlyVolume: number;
  quarterlyRevenueCr: number;
  netAspLakhs: number;
  contributionMarginPerVehicleInr: number;
  grossProfitCr: number;
  ebitdaCr: number;
  ebitdaMarginPct: number;
  operatingLeverageMultiplier: number;
  impliedOemQuarterlyTotalCr: number;
  chartSeries: Array<{
    volumeLabel: string;
    volume: number;
    revenueCr: number;
    ebitdaCr: number;
  }>;
  sensitivityMatrix: {
    aspHeaders: number[];
    rows: Array<{
      volume: number;
      cells: Array<{
        asp: number;
        ebitdaCr: number;
        ebitdaMarginPct: number;
        isBaseline: boolean;
      }>;
    }>;
  };
}

export interface BomOptimizationResult {
  baselineBomInr: number;
  localizedSharePct: number;
  importedSharePct: number;
  importDutyDragInr: number;
  localizationSavingsInr: number;
  dutyReductionSavingsInr: number;
  clusterLogisticsImpactInr: number;
  targetShouldCostInr: number;
  netVaveSavingsInr: number;
  netVaveSavingsPct: number;
  rankedSubsystems: Array<{
    id: SubsystemId;
    label: string;
    costInr: number;
    sharePct: number;
    importExposurePct: number;
  }>;
  waterfallSeries: Array<{
    stage: string;
    valueInr: number;
    deltaInr: number;
    isTotal?: boolean;
    tone: 'neutral' | 'positive' | 'negative' | 'accent';
  }>;
}

export interface PowertrainTcoResult {
  iceOnRoadLakhs: number;
  hybridOnRoadLakhs: number;
  bevOnRoadLakhs: number;
  pliRatePct: number;
  pliEligible: boolean;
  pliBenefitPerUnitInr: number;
  crossoverKmIceVsBev: number | null;
  crossoverKmIceVsHybrid: number | null;
  tcoCurve: Array<{
    annualKmLabel: string;
    annualKm: number;
    iceTcoLakhs: number;
    hybridTcoLakhs: number;
    bevTcoLakhs: number;
  }>;
  fiveYearSelectedBreakdown: {
    iceTotalLakhs: number;
    hybridTotalLakhs: number;
    bevTotalLakhs: number;
  };
  marginComparison: Array<{
    powertrain: string;
    marginWithoutPliPct: number;
    marginWithPliPct: number;
  }>;
}

export interface PlantArbitrageResult {
  totalAnnualVolume: number;
  utilizationPct: number;
  unabsorbedCapacityUnits: number;
  fixedCostPerVehicleInr: number;
  domesticEbitdaCr: number;
  exportEbitdaCr: number;
  totalEbitdaCr: number;
  commodityDragCr: number;
  absorptionCurve: Array<{
    utilizationLabel: string;
    utilizationPct: number;
    fixedCostPerUnitInr: number;
    isCurrentBand: boolean;
  }>;
  ebitdaMixSeries: Array<{
    channel: string;
    ebitdaCr: number;
    marginPct: number;
    volume: number;
  }>;
}

export interface DealerStressResult {
  fadaNormDays: number;
  stockDaysDelta: number;
  monthlyNetAccretionUnits: number;
  activeDealerStockUnits: number;
  workingCapitalLockedCr: number;
  dailyInterestBurnPerVehicleInr: number;
  monthlyFloorplanDragCr: number;
  baseDealerMarginPct: number;
  floorplanDragPct: number;
  vinDiscountDragPct: number;
  netDealerMarginPct: number;
  erosionWaterfall: Array<{
    stage: string;
    pct: number;
    deltaPct: number;
    tone: 'neutral' | 'positive' | 'negative' | 'accent';
  }>;
}

export interface VariantMixResult {
  normalizedShares: {
    basePct: number;
    midPct: number;
    topPct: number;
  };
  weightedExShowroomLakhs: number;
  weightedGrossMarginPct: number;
  mixShiftMarginLiftBps: number;
  monthlyContributionLiftCr: number;
  blendedPackRevenueLakhs: number;
  trimBreakdown: Array<{
    trim: string;
    sharePct: number;
    exShowroomLakhs: number;
    marginPct: number;
    unitGrossProfitLakhs: number;
  }>;
}

export interface CafeComplianceResult {
  normalizedMix: {
    icePct: number;
    hybridPct: number;
    bevPct: number;
  };
  cafeTargetGkm: number;
  modelBaseCo2Gkm: number;
  weightedFleetCo2Gkm: number;
  complianceDeltaGkm: number;
  status: 'Surplus' | 'Compliant' | 'At Risk' | 'Penalty';
  penaltyPerUnitInr: number;
  netPenaltyOrCreditCr: number;
  isCreditSurplus: boolean;
  trajectorySeries: Array<{
    yearLabel: string;
    targetLimitGkm: number;
    fleetActualGkm: number;
  }>;
}

export interface OnRoadFinancingResult {
  exShowroomLakhs: number;
  rtoAmountLakhs: number;
  tcsAndFastagLakhs: number;
  insuranceLakhs: number;
  onRoadPriceLakhs: number;
  downPaymentLakhs: number;
  loanPrincipalLakhs: number;
  monthlyEmiInr: number;
  totalInterestPayableLakhs: number;
  fiveYearResidualLakhs: number;
  fiveYearRetentionPct: number;
  netCostAfterResaleLakhs: number;
  depreciationCurve: Array<{
    yearLabel: string;
    vehicleValueLakhs: number;
    loanBalanceLakhs: number;
    ownerEquityLakhs: number;
  }>;
}

export interface CompetitiveBenchmarkInputs {
  rivalIds: [string, string, string];
  priceGapTolerancePct: number;
  safetyAdasWeightPct: number;
  performanceWeightPct: number;
  cabinTechWeightPct: number;
  brandEquityBufferPct: number;
}

export interface CompetitiveModelPoint {
  id: string;
  name: string;
  oemName: string;
  priceLakhs: number;
  valueScore: number;
  monthlyVolume: number;
  isActive: boolean;
  safetyScore: number;
  performanceScore: number;
  cabinTechScore: number;
  powertrain: PowertrainType;
  lengthMm: number;
  wheelbaseMm: number;
}

export interface CompetitiveBenchmarkResult {
  activePoint: CompetitiveModelPoint;
  rivalPoints: CompetitiveModelPoint[];
  scatterSeries: CompetitiveModelPoint[];
  winRateProbabilityPct: number;
  pricePositionDeltaPct: number;
  valueAdvantagePts: number;
  whiteSpaceVerdict: 'Value Leader' | 'Premium Priced' | 'Balanced Parity' | 'Margin Stretched';
}

export interface CannibalizationInputs {
  lowerSegmentTopTrimLakhs: number;
  higherSegmentBaseMidLakhs: number;
  priceOverlapWindowLakhs: number;
  crossShopSubstitutionPct: number;
}

export interface CannibalizationResult {
  effectiveOverlapBandLakhs: number;
  grossLaunchVolumeMonthly: number;
  netNewConquestUnits: number;
  internalCannibalizedUnits: number;
  cannibalizationSharePct: number;
  blendedBrandEbitdaImpactCr: number;
  recommendedPriceSpacingLakhs: number;
  recommendedHigherEntryLakhs: number;
  volumeDecompositionSeries: Array<{
    scenario: string;
    netNewConquest: number;
    internalCannibalized: number;
    netBrandEbitdaCr: number;
  }>;
}

export interface BaasModelInputs {
  upfrontChassisLakhs: number;
  batterySubscriptionInrKm: number;
  minMonthlyAssuredKm: number;
  monthlyCustomerRunningKm: number;
  oemBatteryCostOfCapitalPct: number;
}

export interface BaasModelResult {
  outrightPriceLakhs: number;
  upfrontStickerDiscountLakhs: number;
  monthlySubscriptionOutflowInr: number;
  showroomConversionLiftPct: number;
  oemBatteryAssetPaybackMonths: number;
  crossoverMonth: number | null;
  sixtyMonthBaasTotalLakhs: number;
  sixtyMonthOutrightTotalLakhs: number;
  crossoverCurve: Array<{
    monthLabel: string;
    month: number;
    baasCumulativeLakhs: number;
    outrightCumulativeLakhs: number;
  }>;
}

export interface PriceElasticityInputs {
  exShowroomPriceChangePct: number;
  cashFestiveDiscountInr: number;
  exchangeLoyaltyBonusInr: number;
  bundleInsuranceWarrantyCostInr: number;
  priceElasticityCoeff: number;
}

export interface PriceElasticityResult {
  effectivePriceDeltaPct: number;
  baselineMonthlyUnits: number;
  projectedMonthlyUnits: number;
  incrementalUnitsMonthly: number;
  quarterlyNetContributionDeltaCr: number;
  discountEfficiencyRatio: number;
  tradeoffCurve: Array<{
    priceStepLabel: string;
    priceDeltaPct: number;
    projectedUnits: number;
    quarterlyProfitDeltaCr: number;
  }>;
}

export interface NetworkExpansionInputs {
  metroSalesSplitPct: number;
  tier1FlagshipCapexCr: number;
  tier3LeanCapexLakhs: number;
  iceMixPct: number;
  cngMixPct: number;
  evMixPct: number;
  monthlyOutletThroughputUnits: number;
}

export interface NetworkExpansionResult {
  tier23RuralSplitPct: number;
  normalizedPowertrainMix: {
    icePct: number;
    cngPct: number;
    evPct: number;
  };
  blendedOutletCapexLakhs: number;
  metroOutletPaybackMonths: number;
  tier3OutletPaybackMonths: number;
  blendedPaybackMonths: number;
  networkExpansionRoiPct: number;
  regionalMixSeries: Array<{
    region: string;
    salesSharePct: number;
    iceSharePct: number;
    cngSharePct: number;
    evSharePct: number;
    paybackMonths: number;
  }>;
}

export interface LaunchFunnelInputs {
  quarterlyCampaignSpendCr: number;
  costPerQualifiedLeadInr: number;
  leadToTestDrivePct: number;
  testDriveToBookingPct: number;
  deliveryWaitingWeeks: number;
}

export interface LaunchFunnelResult {
  qualifiedLeads: number;
  testDrives: number;
  grossBookings: number;
  cancellationRatePct: number;
  cancelledUnits: number;
  netDeliveries: number;
  waitingPeriodRevenueLossCr: number;
  netCacPerDeliveredCarInr: number;
  funnelStages: Array<{
    stage: string;
    count: number;
    conversionPct: number;
  }>;
}

export interface ChannelMixInputs {
  privateRetailSharePct: number;
  corporateLeaseSubSharePct: number;
  fleetGovtTenderSharePct: number;
  bulkFleetDiscountPct: number;
  secondaryResaleDragPct: number;
}

export interface ChannelMixResult {
  normalizedShares: {
    retailPct: number;
    corporatePct: number;
    fleetPct: number;
  };
  blendedRealizationLakhs: number;
  blendedContributionMarginPct: number;
  brandResaleHealthIndex: number;
  quarterlyChannelEbitdaCr: number;
  channelBreakdown: Array<{
    channel: string;
    sharePct: number;
    aspLakhs: number;
    marginPct: number;
    quarterlyRevCr: number;
    quarterlyGpCr: number;
  }>;
}

export interface AftersalesLtvInputs {
  serviceRetentionPct: number;
  annualSparesSpendInr: number;
  warrantyInsuranceAttachPct: number;
  connectedTelematicsArpuInrYr: number;
}

export interface AftersalesLtvResult {
  frontEndVehicleMarginInr: number;
  sevenYearSparesServiceProfitInr: number;
  sevenYearWarrantyInsuranceProfitInr: number;
  sevenYearConnectedDigitalProfitInr: number;
  backEndLifecycleMarginInr: number;
  totalSevenYearProfitPerCustomerInr: number;
  frontEndSharePct: number;
  backEndSharePct: number;
  ltvWaterfallSeries: Array<{
    stage: string;
    profitInr: number;
    cumulativeInr: number;
    tone: 'neutral' | 'positive' | 'accent';
  }>;
}

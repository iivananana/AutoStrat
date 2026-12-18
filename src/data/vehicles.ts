import {
  BomComponent,
  ManufacturingCluster,
  ManufacturingClusterId,
  OEMId,
  OemTierId,
  PowertrainType,
  SegmentFilterId,
  SubsystemId,
  VehicleBodyType,
  VehicleCategorySegment,
  VehicleDimensions,
  VehicleModel,
} from '../types/automotive';

export const OEM_TIERS: Array<{ id: OemTierId; label: string }> = [
  { id: 'core', label: 'Core Volume Leaders (6)' },
  { id: 'challenger', label: 'Global & Challenger OEMs (7)' },
  { id: 'luxury', label: 'EV & Luxury OEMs (6)' },
  { id: 'all', label: 'All 19 OEMs' },
];

export const OEM_TABS: Array<{
  id: OEMId;
  name: string;
  shortCode: string;
  tier: Exclude<OemTierId, 'all'> | 'custom';
}> = [
  { id: 'maruti', name: 'Maruti Suzuki', shortCode: 'MSIL', tier: 'core' },
  { id: 'hyundai', name: 'Hyundai', shortCode: 'HMIL', tier: 'core' },
  { id: 'tata', name: 'Tata Motors', shortCode: 'TMPV', tier: 'core' },
  { id: 'mahindra', name: 'Mahindra', shortCode: 'M&M', tier: 'core' },
  { id: 'toyota', name: 'Toyota', shortCode: 'TKM', tier: 'core' },
  { id: 'mg', name: 'JSW MG Motor', shortCode: 'MG', tier: 'core' },
  { id: 'kia', name: 'Kia', shortCode: 'KIA', tier: 'challenger' },
  { id: 'honda', name: 'Honda', shortCode: 'HCIL', tier: 'challenger' },
  { id: 'skoda', name: 'Škoda', shortCode: 'SKODA', tier: 'challenger' },
  { id: 'renault', name: 'Renault', shortCode: 'REN', tier: 'challenger' },
  { id: 'nissan', name: 'Nissan', shortCode: 'NMI', tier: 'challenger' },
  { id: 'volkswagen', name: 'Volkswagen', shortCode: 'VW', tier: 'challenger' },
  { id: 'citroen', name: 'Citroën', shortCode: 'CIT', tier: 'challenger' },
  { id: 'vinfast', name: 'VinFast', shortCode: 'VFS', tier: 'luxury' },
  { id: 'byd', name: 'BYD', shortCode: 'BYD', tier: 'luxury' },
  { id: 'jeep', name: 'Jeep', shortCode: 'JEEP', tier: 'luxury' },
  { id: 'bmw', name: 'BMW', shortCode: 'BMW', tier: 'luxury' },
  { id: 'mercedes', name: 'Mercedes-Benz', shortCode: 'MBIL', tier: 'luxury' },
  { id: 'audi', name: 'Audi', shortCode: 'AUDI', tier: 'luxury' },
  { id: 'custom', name: 'Custom Vehicle', shortCode: 'CUSTOM', tier: 'custom' },
];

export const SEGMENT_FILTERS: Array<{ id: SegmentFilterId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'Hatchback', label: 'Hatchback' },
  { id: 'Sedan', label: 'Sedan' },
  { id: 'Micro & Compact SUV', label: 'Micro & Compact SUV' },
  { id: 'Mid-Size & Coupe SUV', label: 'Mid-Size & Coupe SUV' },
  { id: '3-Row SUV & MPV', label: '3-Row SUV & MPV' },
  { id: 'Electric / EV', label: 'Electric / EV' },
];

export const SUBSYSTEM_LABELS: Record<SubsystemId, string> = {
  powertrain: 'Powertrain / Battery Pack',
  biw: 'Body-in-White (Steel/Alu)',
  electronics: 'Electronics & ADAS',
  chassis: 'Chassis & Suspension',
  interior: 'Interior & Seating',
  thermal: 'Thermal / HVAC',
};

export const MANUFACTURING_CLUSTERS: Record<ManufacturingClusterId, ManufacturingCluster> = {
  'pune-chakan': {
    id: 'pune-chakan',
    name: 'Pune-Chakan Auto Corridor',
    state: 'Maharashtra',
    logisticsCostPerUnitInr: 14200,
    supplierDensityScore: 94,
    localizationBonusPct: 3.4,
    strengths: 'Deep Tier-1 forging, BIW stamping, ADAS assembly & west-coast export port access (JNPT).',
  },
  'chennai-oragadam': {
    id: 'chennai-oragadam',
    name: 'Chennai-Oragadam Belt',
    state: 'Tamil Nadu',
    logisticsCostPerUnitInr: 12800,
    supplierDensityScore: 96,
    localizationBonusPct: 4.1,
    strengths: 'Dense global powertrain, EV electronics & Ennore/Kattupalli Ro-Ro export terminal proximity.',
  },
  'sanand-gujarat': {
    id: 'sanand-gujarat',
    name: 'Sanand-Gujarat Hub',
    state: 'Gujarat',
    logisticsCostPerUnitInr: 13500,
    supplierDensityScore: 87,
    localizationBonusPct: 2.8,
    strengths: 'High-throughput EV battery pack assembly, Mundra export corridor & competitive power tariffs.',
  },
  'ncr-manesar': {
    id: 'ncr-manesar',
    name: 'NCR-Manesar Cluster',
    state: 'Haryana',
    logisticsCostPerUnitInr: 15100,
    supplierDensityScore: 92,
    localizationBonusPct: 3.1,
    strengths: 'Unmatched high-volume ICE/hybrid Tier-2 ecosystem, North India dispatch velocity & vendor scale.',
  },
};

function buildComponents(
  powertrainType: 'ice' | 'hybrid' | 'bev',
  primaryCluster: ManufacturingClusterId
): BomComponent[] {
  const isBev = powertrainType === 'bev';
  const isHybrid = powertrainType === 'hybrid';
  return [
    {
      id: 'c1',
      name: isBev
        ? 'LFP / NMC Prismatic Cell Pack & BMS'
        : isHybrid
          ? 'Atkinson Cycle Engine + e-CVT Transaxle'
          : 'Engine & Transmission Powerpack Assembly',
      subsystem: 'powertrain',
      costSharePct: isBev ? 31.5 : isHybrid ? 22.8 : 19.2,
      status: isBev ? 'Imported' : isHybrid ? 'CKD / Semi-Local' : 'Local',
      recommendedCluster: isBev ? 'chennai-oragadam' : primaryCluster,
      tier1SupplierNote: isBev
        ? 'Pack assembly localized; prismatic cells imported at concessional BCD'
        : isHybrid
          ? 'Transaxle CKD import; block casting localized'
          : 'Machining & casting fully localized across Tier-1 foundries',
    },
    {
      id: 'c2',
      name: isBev
        ? 'SiC Traction Inverter & e-Axle Drive Unit'
        : 'Exhaust Aftertreatment & Catalytic System',
      subsystem: 'powertrain',
      costSharePct: isBev ? 7.8 : 4.2,
      status: isBev ? 'CKD / Semi-Local' : 'Local',
      recommendedCluster: 'pune-chakan',
      tier1SupplierNote: isBev
        ? 'Power electronics wafers imported; housing & busbars local'
        : 'BS6 Phase-2 substrate coating localized',
    },
    {
      id: 'c3',
      name: 'AHSS / Hot-Stamped BIW Unibody & Closures',
      subsystem: 'biw',
      costSharePct: isBev ? 14.2 : 17.6,
      status: 'Local',
      recommendedCluster: primaryCluster,
      tier1SupplierNote: 'Cold-rolled AHSS coils & press-shop stamping within 40km radius',
    },
    {
      id: 'c4',
      name: 'Roof Panel & Acoustic Laminated Glazing',
      subsystem: 'biw',
      costSharePct: 4.1,
      status: 'Local',
      recommendedCluster: 'chennai-oragadam',
      tier1SupplierNote: 'Tempered laminated solar glass sourced domestically',
    },
    {
      id: 'c5',
      name: 'ADAS Radar, Front Camera & Domain ECU',
      subsystem: 'electronics',
      costSharePct: 6.4,
      status: 'Imported',
      recommendedCluster: 'pune-chakan',
      tier1SupplierNote: 'SoC & 77GHz radar module imported; PCB SMT line local',
    },
    {
      id: 'c6',
      name: 'Cockpit Infotainment Display & Connected Telematics',
      subsystem: 'electronics',
      costSharePct: 5.3,
      status: 'CKD / Semi-Local',
      recommendedCluster: 'ncr-manesar',
      tier1SupplierNote: 'Display glass imported; bezel & software integration local',
    },
    {
      id: 'c7',
      name: 'Main Wiring Harness & Zone Body Controllers',
      subsystem: 'electronics',
      costSharePct: 3.4,
      status: 'Local',
      recommendedCluster: 'chennai-oragadam',
      tier1SupplierNote: 'Copper harness routing localized; sealed connectors semi-local',
    },
    {
      id: 'c8',
      name: 'Front Suspension Subframe, Struts & Dampers',
      subsystem: 'chassis',
      costSharePct: 6.9,
      status: 'Local',
      recommendedCluster: 'pune-chakan',
      tier1SupplierNote: 'Dampers & forged knuckles localized across Tier-1 vendors',
    },
    {
      id: 'c9',
      name: 'Wheels, Low-RR Tires & Braking / ESC Module',
      subsystem: 'chassis',
      costSharePct: 5.5,
      status: 'Local',
      recommendedCluster: 'sanand-gujarat',
      tier1SupplierNote: 'ESC valves semi-local; alloy/steel wheels & radial tires local',
    },
    {
      id: 'c10',
      name: 'Seat Frames, Cushion Foam & Cockpit IP Trim',
      subsystem: 'interior',
      costSharePct: 6.8,
      status: 'Local',
      recommendedCluster: 'ncr-manesar',
      tier1SupplierNote: 'JIT seat sequencing within 15km supplier park',
    },
    {
      id: 'c11',
      name: 'Acoustic NVH Trim, Steering & Airbag Restraints',
      subsystem: 'interior',
      costSharePct: 3.8,
      status: 'CKD / Semi-Local',
      recommendedCluster: 'ncr-manesar',
      tier1SupplierNote: 'Airbag inflators imported; textile & molding localized',
    },
    {
      id: 'c12',
      name: isBev
        ? 'Heat Pump & Battery Liquid Chiller Loop'
        : 'HVAC Compressor & Condenser Thermal Module',
      subsystem: 'thermal',
      costSharePct: isBev ? 4.7 : 3.5,
      status: isBev ? 'CKD / Semi-Local' : 'Local',
      recommendedCluster: 'chennai-oragadam',
      tier1SupplierNote: isBev
        ? 'Multi-way coolant valves imported; aluminum brazed plates local'
        : 'Variable displacement compressor localized',
    },
  ];
}

const BODY_DIMENSIONS: Record<VehicleBodyType, { lengthMm: number; wheelbaseMm: number; groundClearanceMm: number; curbWeightKg: number }> = {
  hatchback: { lengthMm: 3860, wheelbaseMm: 2450, groundClearanceMm: 168, curbWeightKg: 940 },
  sedan: { lengthMm: 4390, wheelbaseMm: 2610, groundClearanceMm: 165, curbWeightKg: 1120 },
  'micro-suv': { lengthMm: 3825, wheelbaseMm: 2450, groundClearanceMm: 187, curbWeightKg: 1045 },
  'compact-suv': { lengthMm: 3995, wheelbaseMm: 2500, groundClearanceMm: 198, curbWeightKg: 1190 },
  'coupe-suv': { lengthMm: 4340, wheelbaseMm: 2620, groundClearanceMm: 204, curbWeightKg: 1410 },
  'mid-suv': { lengthMm: 4345, wheelbaseMm: 2610, groundClearanceMm: 205, curbWeightKg: 1340 },
  'three-row-suv': { lengthMm: 4680, wheelbaseMm: 2755, groundClearanceMm: 205, curbWeightKg: 1790 },
  mpv: { lengthMm: 4540, wheelbaseMm: 2780, groundClearanceMm: 185, curbWeightKg: 1480 },
  'ev-suv': { lengthMm: 4420, wheelbaseMm: 2740, groundClearanceMm: 195, curbWeightKg: 1720 },
  roadster: { lengthMm: 4535, wheelbaseMm: 2690, groundClearanceMm: 132, curbWeightKg: 1885 },
};

interface SeedSpec {
  id: string;
  slug?: string;
  oemId: Exclude<OEMId, 'custom'>;
  oemName: string;
  name: string;
  segment: VehicleCategorySegment;
  segmentDetail: string;
  bodyType: VehicleBodyType;
  powertrain: PowertrainType;
  priceLakhs: number;
  monthlyVolume: number;
  paintFinish: string;
  cluster: ManufacturingClusterId;
  batteryKwh?: number;
  grossMarginPct?: number;
  localizationPct?: number;
  importDutyPct?: number;
  exportAnnual?: number;
  dimensionsOverride?: Partial<VehicleDimensions>;
}

const SLUG_OVERRIDES: Record<string, string> = {
  'maruti-spresso': 's-presso',
  'maruti-wagonr': 'wagon-r',
  'maruti-evitara': 'e-vitara',
  'hyundai-nios': 'grand-i10-nios',
  'hyundai-i20-nline': 'i20-n-line',
  'hyundai-creta-ev': 'creta-electric',
  'hyundai-ioniq5': 'ioniq-5',
  'mahindra-xuv3xo': 'xuv-3xo',
  'mahindra-thar-og': 'thar',
  'mahindra-xuv3xo-ev': 'xuv-3xo-ev',
  'mahindra-xuv7xo': 'xuv-7xo',
  'mahindra-be6': 'be-6',
  'mahindra-xev9s': 'xev-9s',
  'mahindra-xev9e': 'xev-9e',
  'toyota-taisor': 'urban-cruiser-taisor',
  'toyota-hyryder': 'urban-cruiser-hyryder',
  'toyota-hycross': 'innova-hycross',
  'toyota-crysta': 'innova-crysta',
  'toyota-ebella': 'urban-cruiser-ebella',
  'toyota-legender': 'fortuner-legender',
  'toyota-lc300': 'land-cruiser-300',
  'mg-tomahawk-ev': 'hector-tomahawk-ev',
  'mg-tomahawk-phev': 'hector-tomahawk-phev',
  'custom-platform-x1': 'custom-platform-x1',
};

export function toModelSlug(specId: string, name: string): string {
  if (SLUG_OVERRIDES[specId]) return SLUG_OVERRIDES[specId];
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function makeModel(spec: SeedSpec): VehicleModel {
  const isEv = spec.segment === 'Electric / EV' || spec.powertrain.includes('BEV');
  const isHybrid = spec.powertrain.includes('Hybrid');
  const isCbu = spec.priceLakhs >= 50;

  // Realistic net Ex-Factory ASP calibration (accounts for trim mix & GST/Cess)
  const aspFactor = isEv ? 1.03 : spec.priceLakhs > 25 ? 0.94 : spec.priceLakhs < 6 ? 1.02 : 0.98;
  const exFactoryAspLakhs = Number((spec.priceLakhs * aspFactor).toFixed(2));

  const defaultGross =
    spec.grossMarginPct ??
    (isEv
      ? spec.priceLakhs > 40
        ? 21.5
        : 16.8
      : spec.priceLakhs > 30
        ? 27.5
        : spec.priceLakhs > 12
          ? 24.4
          : spec.priceLakhs > 7
            ? 21.5
            : 18.8);

  const bomRatio = isEv ? 0.74 : spec.priceLakhs > 30 ? 0.64 : 0.68;
  const totalBomInr = Math.round(exFactoryAspLakhs * 100000 * bomRatio);

  const weights = isEv
    ? { powertrain: 0.44, biw: 0.14, electronics: 0.16, chassis: 0.11, interior: 0.09, thermal: 0.06 }
    : isHybrid
      ? { powertrain: 0.33, biw: 0.2, electronics: 0.16, chassis: 0.13, interior: 0.12, thermal: 0.06 }
      : { powertrain: 0.29, biw: 0.21, electronics: 0.16, chassis: 0.14, interior: 0.14, thermal: 0.06 };

  const round1k = (v: number) => Math.max(18000, Math.round(v / 1000) * 1000);

  const subsystems = {
    powertrain: round1k(totalBomInr * weights.powertrain),
    biw: round1k(totalBomInr * weights.biw),
    electronics: round1k(totalBomInr * weights.electronics),
    chassis: round1k(totalBomInr * weights.chassis),
    interior: round1k(totalBomInr * weights.interior),
    thermal: round1k(totalBomInr * weights.thermal),
  };

  const quarterlyVolume = spec.monthlyVolume * 3;
  const quarterlyRevCr = (quarterlyVolume * exFactoryAspLakhs) / 100;
  // Calibrate fixed overhead so baseline EBITDA margin lands realistically around 9%-16% (ICE) / 5%-10% (EV)
  const targetEbitdaMargin = isEv ? 0.075 : spec.priceLakhs > 25 ? 0.165 : 0.132;
  const discountPct = spec.monthlyVolume > 10000 ? 2.1 : isCbu ? 1.2 : 2.4;
  const gpRate = (defaultGross - discountPct) / 100;
  const rawOverhead = quarterlyRevCr * Math.max(0.04, gpRate - targetEbitdaMargin);
  const fixedOverheadCrQuarter =
    rawOverhead >= 4 ? Math.round(rawOverhead) : Math.max(0.4, Number(rawOverhead.toFixed(1)));

  const localizationRatePct =
    spec.localizationPct ??
    (isCbu ? 28 : isEv ? 66 : isHybrid ? 80 : spec.oemId === 'maruti' ? 94 : 88);

  const importDutyPct =
    spec.importDutyPct ?? (isCbu ? 27.5 : isEv ? 14.5 : isHybrid ? 12.5 : 10.5);
  const batteryPackKwh =
    spec.batteryKwh ??
    (isEv
      ? spec.priceLakhs < 11
        ? 30
        : spec.priceLakhs < 16
          ? 45
          : spec.priceLakhs < 25
            ? 59
            : 79
      : 48);

  const annualDom = spec.monthlyVolume * 12;
  const annualExp = spec.exportAnnual ?? Math.round(annualDom * (isCbu ? 0 : 0.1));
  const annualCap = Math.max(300, Math.round(((annualDom + annualExp) / 0.84) / 100) * 100);

  const stockDays = spec.monthlyVolume > 12000 ? 22 : spec.priceLakhs > 30 ? 19 : 25;

  const baseDim = BODY_DIMENSIONS[spec.bodyType];
  const dims = {
    ...baseDim,
    curbWeightKg: isEv ? Math.round(baseDim.curbWeightKg * 1.18) : baseDim.curbWeightKg,
    ...spec.dimensionsOverride,
  };

  const isRoadsterOrFlagship = spec.priceLakhs >= 40;
  const rtoDefaultPct = isEv ? 2.5 : spec.priceLakhs > 20 ? 14.5 : spec.priceLakhs > 10 ? 12.0 : 9.5;
  const insuranceDefaultLakhs = Number((spec.priceLakhs * (isEv ? 0.036 : 0.032) + 0.14).toFixed(2));

  return {
    id: spec.id,
    slug: spec.slug ?? toModelSlug(spec.id, spec.name),
    oemId: spec.oemId,
    oemName: spec.oemName,
    name: spec.name,
    segment: spec.segment,
    segmentDetail: spec.segmentDetail,
    bodyType: spec.bodyType,
    paintFinish: spec.paintFinish,
    powertrain: spec.powertrain,
    startingExShowroomLakhs: spec.priceLakhs,
    dimensions: dims,
    defaultCluster: spec.cluster,
    profitPoolDefaults: {
      monthlyVolume: spec.monthlyVolume,
      exFactoryAspLakhs,
      grossMarginPct: defaultGross,
      variableDiscountPct: discountPct,
      fixedOverheadCrQuarter,
      modelRevenueSharePct: Number(Math.min(42, Math.max(1.5, (spec.monthlyVolume / 55000) * 100)).toFixed(1)),
    },
    variantMixDefaults: {
      baseTrimSharePct: isRoadsterOrFlagship ? 10 : isEv ? 22 : 28,
      midTrimSharePct: isRoadsterOrFlagship ? 30 : 44,
      topTrimSharePct: isRoadsterOrFlagship ? 60 : isEv ? 34 : 28,
      sunroofAdasPackTakeRatePct: isRoadsterOrFlagship ? 75 : spec.priceLakhs >= 10 ? 38 : 16,
      connectedTechAttachPct: isEv ? 82 : spec.priceLakhs >= 12 ? 64 : 32,
    },
    bomDefaults: {
      subsystems,
      localizationRatePct,
      importDutyPct,
      clusterId: spec.cluster,
    },
    tcoDefaults: {
      batteryPackKwh,
      cellCostUsdKwh: isEv ? 94 : 102,
      dvaPct: isCbu ? 25 : isEv ? 56 : 54,
      annualRunningKm: isEv ? 17000 : 14500,
      fuelPriceInrL: spec.priceLakhs > 22 && !isEv ? 94.5 : 103.5,
      electricityTariffInrKwh: 8.2,
      pliActive: !isCbu && (isEv || isHybrid || spec.priceLakhs > 10),
    },
    cafeDefaults: {
      fleetCurbWeightKg: dims.curbWeightKg,
      iceSharePct: isEv ? 0 : isHybrid ? 35 : 82,
      hybridSharePct: isEv ? 0 : isHybrid ? 50 : 10,
      bevSharePct: isEv ? 100 : isHybrid ? 15 : 8,
      evSuperCreditFactor: 2.5,
      annualPortfolioVolume: Math.max(2400, annualDom),
    },
    plantDefaults: {
      annualCapacityUnits: annualCap,
      domesticVolumeAnnual: annualDom,
      exportVolumeAnnual: annualExp,
      exportPremiumPct: isCbu ? 0 : spec.priceLakhs > 14 ? 14.5 : 9.5,
      commodityInflationPct: 2.1,
    },
    dealerDefaults: {
      monthlyWholesale: Math.round(spec.monthlyVolume * 1.03),
      monthlyRetail: spec.monthlyVolume,
      dealerStockDays: stockDays,
      floorplanInterestPct: 10.2,
      yearEndVinDiscountPct: stockDays > 24 ? 2.2 : 1.5,
    },
    onRoadDefaults: {
      stateRtoTaxPct: rtoDefaultPct,
      insuranceZeroDepLakhs: insuranceDefaultLakhs,
      downPaymentPct: 20,
      loanTenureMonths: 60,
      loanInterestAprPct: isEv ? 8.65 : 9.15,
      resaleStrengthModifierPct: spec.oemId === 'toyota' ? 8 : spec.oemId === 'maruti' ? 5 : isEv ? -4 : 0,
    },
    competitiveDefaults: {
      rivalIds: ['hyundai-creta', 'maruti-grand-vitara', 'tata-curvv'],
      priceGapTolerancePct: 8,
      safetyAdasWeightPct: 35,
      performanceWeightPct: 30,
      cabinTechWeightPct: 35,
      brandEquityBufferPct: spec.oemId === 'toyota' ? 8 : spec.oemId === 'maruti' ? 5 : spec.oemId === 'hyundai' ? 4 : 2,
    },
    cannibalizationDefaults: {
      lowerSegmentTopTrimLakhs: Number(Math.max(5.5, spec.priceLakhs * 0.94).toFixed(2)),
      higherSegmentBaseMidLakhs: Number((spec.priceLakhs * 1.02).toFixed(2)),
      priceOverlapWindowLakhs: spec.priceLakhs > 18 ? 2.4 : 1.5,
      crossShopSubstitutionPct: spec.priceLakhs < 15 ? 28 : 22,
    },
    baasDefaults: {
      upfrontChassisLakhs: Number(
        Math.max(4.5, spec.priceLakhs - (isEv ? (batteryPackKwh * 0.088) : spec.priceLakhs * 0.28)).toFixed(2)
      ),
      batterySubscriptionInrKm: spec.priceLakhs < 12 ? 2.9 : spec.priceLakhs < 22 ? 3.8 : 4.9,
      minMonthlyAssuredKm: 1200,
      monthlyCustomerRunningKm: isEv ? 1550 : 1250,
      oemBatteryCostOfCapitalPct: 9.5,
    },
    elasticityDefaults: {
      exShowroomPriceChangePct: 0,
      cashFestiveDiscountInr: spec.priceLakhs > 20 ? 35000 : 20000,
      exchangeLoyaltyBonusInr: spec.priceLakhs > 20 ? 25000 : 15000,
      bundleInsuranceWarrantyCostInr: spec.priceLakhs > 15 ? 18000 : 10000,
      priceElasticityCoeff: isCbu ? -0.9 : spec.priceLakhs < 8 ? -1.7 : -1.35,
    },
    networkDefaults: {
      metroSalesSplitPct: isEv ? 68 : spec.priceLakhs > 25 ? 72 : 46,
      tier1FlagshipCapexCr: spec.priceLakhs > 25 ? 8.5 : 6.2,
      tier3LeanCapexLakhs: 92,
      iceMixPct: isEv ? 22 : isHybrid ? 46 : 60,
      cngMixPct: isEv ? 8 : spec.priceLakhs > 18 ? 6 : 28,
      evMixPct: isEv ? 70 : isHybrid ? 18 : 12,
      monthlyOutletThroughputUnits: spec.monthlyVolume > 10000 ? 52 : spec.monthlyVolume > 3000 ? 34 : 18,
    },
    funnelDefaults: {
      quarterlyCampaignSpendCr: Math.max(4, Number(((spec.monthlyVolume * spec.priceLakhs) * 0.0022).toFixed(1))),
      costPerQualifiedLeadInr: isEv ? 1150 : spec.priceLakhs > 20 ? 1450 : 780,
      leadToTestDrivePct: isEv ? 32 : 28,
      testDriveToBookingPct: spec.monthlyVolume > 10000 ? 34 : 26,
      deliveryWaitingWeeks: spec.monthlyVolume > 12000 ? 10 : isEv ? 7 : 5,
    },
    channelMixDefaults: {
      privateRetailSharePct: spec.oemId === 'maruti' && spec.segment === 'Sedan' ? 62 : 76,
      corporateLeaseSubSharePct: isEv ? 18 : 13,
      fleetGovtTenderSharePct: isEv ? 12 : 11,
      bulkFleetDiscountPct: 8.5,
      secondaryResaleDragPct: spec.oemId === 'toyota' ? 2.2 : 4.2,
    },
    aftersalesDefaults: {
      serviceRetentionPct: spec.oemId === 'maruti' || spec.oemId === 'toyota' ? 78 : 70,
      annualSparesSpendInr: isEv ? 7200 : spec.priceLakhs > 22 ? 22500 : 11800,
      warrantyInsuranceAttachPct: isEv ? 74 : 62,
      connectedTelematicsArpuInrYr: isEv ? 4800 : spec.priceLakhs > 12 ? 3600 : 1800,
    },
    components: buildComponents(isEv ? 'bev' : isHybrid ? 'hybrid' : 'ice', spec.cluster),
  };
}

export const VEHICLE_CATALOG: VehicleModel[] = [
  // ==================== MARUTI SUZUKI (16 MODELS) ====================
  makeModel({ id: 'maruti-spresso', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'S-Presso', segment: 'Hatchback', segmentDetail: 'Mini Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 3.50, monthlyVolume: 2400, paintFinish: 'titanium', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-alto-k10', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Alto K10', segment: 'Hatchback', segmentDetail: 'Entry Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 3.70, monthlyVolume: 8600, paintFinish: 'alabaster', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-celerio', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Celerio', segment: 'Hatchback', segmentDetail: 'Compact Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 4.70, monthlyVolume: 3100, paintFinish: 'graphite', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-wagonr', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Wagon R', segment: 'Hatchback', segmentDetail: 'Tall-Boy Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 4.99, monthlyVolume: 16400, paintFinish: 'alabaster', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-swift', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Swift', segment: 'Hatchback', segmentDetail: 'Sport Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 5.84, monthlyVolume: 15200, paintFinish: 'champagne', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'maruti-baleno', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Baleno', segment: 'Hatchback', segmentDetail: 'Premium Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 5.99, monthlyVolume: 14800, paintFinish: 'titanium', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'maruti-dzire', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Dzire', segment: 'Sedan', segmentDetail: 'Compact Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 6.34, monthlyVolume: 13900, paintFinish: 'champagne', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-fronx', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Fronx', segment: 'Micro & Compact SUV', segmentDetail: 'Crossover SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 6.95, monthlyVolume: 14600, paintFinish: 'bronze', cluster: 'sanand-gujarat', exportAnnual: 44000 }),
  makeModel({ id: 'maruti-brezza', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Brezza', segment: 'Micro & Compact SUV', segmentDetail: 'Compact SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 7.55, monthlyVolume: 16200, paintFinish: 'graphite', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-ertiga', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Ertiga', segment: '3-Row SUV & MPV', segmentDetail: '7-Seat MPV', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 8.95, monthlyVolume: 15600, paintFinish: 'alabaster', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-victoris', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Victoris', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Mid-SUV', bodyType: 'mid-suv', powertrain: 'Strong Hybrid / ICE', priceLakhs: 10.60, monthlyVolume: 7400, paintFinish: 'champagne', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-grand-vitara', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Grand Vitara', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Mid-SUV Hybrid', bodyType: 'mid-suv', powertrain: 'Strong Hybrid / ICE', priceLakhs: 10.77, monthlyVolume: 10800, paintFinish: 'titanium', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-xl6', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'XL6', segment: '3-Row SUV & MPV', segmentDetail: '6-Seat Executive MPV', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 11.67, monthlyVolume: 3600, paintFinish: 'obsidian', cluster: 'ncr-manesar' }),
  makeModel({ id: 'maruti-jimny', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Jimny', segment: 'Micro & Compact SUV', segmentDetail: '4x4 Off-Road SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 12.69, monthlyVolume: 1400, paintFinish: 'bronze', cluster: 'ncr-manesar', exportAnnual: 28000 }),
  makeModel({ id: 'maruti-evitara', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'e Vitara', segment: 'Electric / EV', segmentDetail: 'Born-Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 16.19, monthlyVolume: 4200, paintFinish: 'champagne', cluster: 'sanand-gujarat', batteryKwh: 61.0, exportAnnual: 32000 }),
  makeModel({ id: 'maruti-invicto', oemId: 'maruti', oemName: 'Maruti Suzuki', name: 'Invicto', segment: '3-Row SUV & MPV', segmentDetail: 'Flagship Hybrid MPV', bodyType: 'mpv', powertrain: 'Strong Hybrid / ICE', priceLakhs: 25.27, monthlyVolume: 550, paintFinish: 'obsidian', cluster: 'ncr-manesar' }),

  // ==================== HYUNDAI (12 MODELS) ====================
  makeModel({ id: 'hyundai-nios', oemId: 'hyundai', oemName: 'Hyundai', name: 'Grand i10 Nios', segment: 'Hatchback', segmentDetail: 'Compact Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 5.60, monthlyVolume: 5600, paintFinish: 'alabaster', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-exter', oemId: 'hyundai', oemName: 'Hyundai', name: 'Exter', segment: 'Micro & Compact SUV', segmentDetail: 'Micro-SUV', bodyType: 'micro-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 5.81, monthlyVolume: 7100, paintFinish: 'champagne', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-aura', oemId: 'hyundai', oemName: 'Hyundai', name: 'Aura', segment: 'Sedan', segmentDetail: 'Compact Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 6.00, monthlyVolume: 4600, paintFinish: 'titanium', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-i20', oemId: 'hyundai', oemName: 'Hyundai', name: 'i20', segment: 'Hatchback', segmentDetail: 'Premium Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 6.00, monthlyVolume: 5400, paintFinish: 'graphite', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-venue', oemId: 'hyundai', oemName: 'Hyundai', name: 'Venue', segment: 'Micro & Compact SUV', segmentDetail: 'Compact SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 8.00, monthlyVolume: 10500, paintFinish: 'obsidian', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-i20-nline', oemId: 'hyundai', oemName: 'Hyundai', name: 'i20 N Line', segment: 'Hatchback', segmentDetail: 'Performance Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 9.32, monthlyVolume: 1200, paintFinish: 'obsidian', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-bayon', oemId: 'hyundai', oemName: 'Hyundai', name: 'Bayon', segment: 'Micro & Compact SUV', segmentDetail: 'Crossover SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 10.00, monthlyVolume: 4800, paintFinish: 'titanium', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-creta', oemId: 'hyundai', oemName: 'Hyundai', name: 'Creta', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 10.96, monthlyVolume: 15800, paintFinish: 'titanium', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-verna', oemId: 'hyundai', oemName: 'Hyundai', name: 'Verna', segment: 'Sedan', segmentDetail: 'Executive Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 10.99, monthlyVolume: 2100, paintFinish: 'obsidian', cluster: 'chennai-oragadam', exportAnnual: 19200 }),
  makeModel({ id: 'hyundai-alcazar', oemId: 'hyundai', oemName: 'Hyundai', name: 'Alcazar', segment: '3-Row SUV & MPV', segmentDetail: '3-Row SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 14.53, monthlyVolume: 2600, paintFinish: 'champagne', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'hyundai-creta-ev', oemId: 'hyundai', oemName: 'Hyundai', name: 'Creta Electric', segment: 'Electric / EV', segmentDetail: 'BEV SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 18.03, monthlyVolume: 3800, paintFinish: 'alabaster', cluster: 'chennai-oragadam', batteryKwh: 51.4 }),
  makeModel({ id: 'hyundai-ioniq5', oemId: 'hyundai', oemName: 'Hyundai', name: 'Ioniq 5', segment: 'Electric / EV', segmentDetail: 'Flagship E-GMP Crossover', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 55.70, monthlyVolume: 180, paintFinish: 'titanium', cluster: 'chennai-oragadam', batteryKwh: 72.6, localizationPct: 34 }),

  // ==================== TATA MOTORS (15 MODELS) ====================
  makeModel({ id: 'tata-tiago', oemId: 'tata', oemName: 'Tata Motors', name: 'Tiago', segment: 'Hatchback', segmentDetail: 'Entry Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 4.80, monthlyVolume: 5400, paintFinish: 'titanium', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'tata-aeris', oemId: 'tata', oemName: 'Tata Motors', name: 'Aeris', segment: 'Sedan', segmentDetail: 'Compact Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 5.30, monthlyVolume: 2200, paintFinish: 'alabaster', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'tata-punch', oemId: 'tata', oemName: 'Tata Motors', name: 'Punch', segment: 'Micro & Compact SUV', segmentDetail: 'Micro-SUV', bodyType: 'micro-suv', powertrain: 'Multi-Energy (ICE/EV)', priceLakhs: 5.80, monthlyVolume: 17500, paintFinish: 'bronze', cluster: 'pune-chakan' }),
  makeModel({ id: 'tata-altroz', oemId: 'tata', oemName: 'Tata Motors', name: 'Altroz', segment: 'Hatchback', segmentDetail: 'Premium Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 6.00, monthlyVolume: 3900, paintFinish: 'champagne', cluster: 'pune-chakan' }),
  makeModel({ id: 'tata-tiago-ev', oemId: 'tata', oemName: 'Tata Motors', name: 'Tiago EV', segment: 'Electric / EV', segmentDetail: 'Electric Hatchback', bodyType: 'hatchback', powertrain: 'BEV (Born-Electric)', priceLakhs: 6.99, monthlyVolume: 2600, paintFinish: 'alabaster', cluster: 'sanand-gujarat', batteryKwh: 24.0 }),
  makeModel({ id: 'tata-nexon', oemId: 'tata', oemName: 'Tata Motors', name: 'Nexon', segment: 'Micro & Compact SUV', segmentDetail: 'Compact SUV', bodyType: 'compact-suv', powertrain: 'Multi-Energy (ICE/EV)', priceLakhs: 7.45, monthlyVolume: 14200, paintFinish: 'graphite', cluster: 'pune-chakan' }),
  makeModel({ id: 'tata-punch-ev', oemId: 'tata', oemName: 'Tata Motors', name: 'Punch EV', segment: 'Electric / EV', segmentDetail: 'Electric Micro-SUV', bodyType: 'micro-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 9.89, monthlyVolume: 3100, paintFinish: 'champagne', cluster: 'sanand-gujarat', batteryKwh: 35.0 }),
  makeModel({ id: 'tata-curvv', oemId: 'tata', oemName: 'Tata Motors', name: 'Curvv', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Coupe SUV', bodyType: 'coupe-suv', powertrain: 'Multi-Energy (ICE/EV)', priceLakhs: 10.00, monthlyVolume: 5100, paintFinish: 'bronze', cluster: 'pune-chakan' }),
  makeModel({ id: 'tata-sierra', oemId: 'tata', oemName: 'Tata Motors', name: 'Sierra', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Mid-SUV', bodyType: 'mid-suv', powertrain: 'Multi-Energy (ICE/EV)', priceLakhs: 11.59, monthlyVolume: 5600, paintFinish: 'bronze', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'tata-nexon-ev', oemId: 'tata', oemName: 'Tata Motors', name: 'Nexon EV', segment: 'Electric / EV', segmentDetail: 'Electric Compact SUV', bodyType: 'compact-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 12.49, monthlyVolume: 2900, paintFinish: 'obsidian', cluster: 'pune-chakan', batteryKwh: 45.0 }),
  makeModel({ id: 'tata-harrier', oemId: 'tata', oemName: 'Tata Motors', name: 'Harrier', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'D-Segment SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 13.00, monthlyVolume: 2300, paintFinish: 'obsidian', cluster: 'pune-chakan' }),
  makeModel({ id: 'tata-safari', oemId: 'tata', oemName: 'Tata Motors', name: 'Safari', segment: '3-Row SUV & MPV', segmentDetail: '3-Row Flagship SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 13.40, monthlyVolume: 2100, paintFinish: 'champagne', cluster: 'pune-chakan' }),
  makeModel({ id: 'tata-curvv-ev', oemId: 'tata', oemName: 'Tata Motors', name: 'Curvv EV', segment: 'Electric / EV', segmentDetail: 'Electric Coupe SUV', bodyType: 'coupe-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 17.29, monthlyVolume: 2200, paintFinish: 'alabaster', cluster: 'pune-chakan', batteryKwh: 55.0 }),
  makeModel({ id: 'tata-sierra-ev', oemId: 'tata', oemName: 'Tata Motors', name: 'Sierra EV', segment: 'Electric / EV', segmentDetail: 'Born-Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 18.89, monthlyVolume: 2500, paintFinish: 'champagne', cluster: 'sanand-gujarat', batteryKwh: 65.0 }),
  makeModel({ id: 'tata-harrier-ev', oemId: 'tata', oemName: 'Tata Motors', name: 'Harrier EV', segment: 'Electric / EV', segmentDetail: 'AWD Flagship EV SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 21.89, monthlyVolume: 1850, paintFinish: 'obsidian', cluster: 'pune-chakan', batteryKwh: 75.0 }),

  // ==================== MAHINDRA (11 MODELS) ====================
  makeModel({ id: 'mahindra-xuv3xo', oemId: 'mahindra', oemName: 'Mahindra', name: 'XUV 3XO', segment: 'Micro & Compact SUV', segmentDetail: 'Compact SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 7.79, monthlyVolume: 10200, paintFinish: 'champagne', cluster: 'pune-chakan' }),
  makeModel({ id: 'mahindra-bolero', oemId: 'mahindra', oemName: 'Mahindra', name: 'Bolero', segment: '3-Row SUV & MPV', segmentDetail: 'Utility Ladder-Frame', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 8.49, monthlyVolume: 8900, paintFinish: 'alabaster', cluster: 'pune-chakan' }),
  makeModel({ id: 'mahindra-thar-og', oemId: 'mahindra', oemName: 'Mahindra', name: 'Thar OG', segment: 'Micro & Compact SUV', segmentDetail: '3-Door Lifestyle 4x4', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 10.32, monthlyVolume: 3800, paintFinish: 'obsidian', cluster: 'pune-chakan' }),
  makeModel({ id: 'mahindra-bolero-neo-plus', oemId: 'mahindra', oemName: 'Mahindra', name: 'Bolero Neo Plus', segment: '3-Row SUV & MPV', segmentDetail: '9-Seat Rugged SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 11.46, monthlyVolume: 2100, paintFinish: 'graphite', cluster: 'pune-chakan' }),
  makeModel({ id: 'mahindra-thar-roxx', oemId: 'mahindra', oemName: 'Mahindra', name: 'Thar Roxx', segment: 'Mid-Size & Coupe SUV', segmentDetail: '5-Door Lifestyle SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 12.52, monthlyVolume: 6400, paintFinish: 'alabaster', cluster: 'pune-chakan' }),
  makeModel({ id: 'mahindra-scorpio-n', oemId: 'mahindra', oemName: 'Mahindra', name: 'Scorpio-N', segment: '3-Row SUV & MPV', segmentDetail: 'Body-on-Frame SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 13.69, monthlyVolume: 13800, paintFinish: 'obsidian', cluster: 'pune-chakan' }),
  makeModel({ id: 'mahindra-xuv3xo-ev', oemId: 'mahindra', oemName: 'Mahindra', name: 'XUV 3XO EV', segment: 'Electric / EV', segmentDetail: 'Electric Compact SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 13.89, monthlyVolume: 1900, paintFinish: 'titanium', cluster: 'pune-chakan', batteryKwh: 39.4 }),
  makeModel({ id: 'mahindra-xuv7xo', oemId: 'mahindra', oemName: 'Mahindra', name: 'XUV 7XO', segment: '3-Row SUV & MPV', segmentDetail: 'Premium 3-Row SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 13.99, monthlyVolume: 8200, paintFinish: 'obsidian', cluster: 'pune-chakan' }),
  makeModel({ id: 'mahindra-be6', oemId: 'mahindra', oemName: 'Mahindra', name: 'BE 6', segment: 'Electric / EV', segmentDetail: 'Born-Electric INGLO SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 15.45, monthlyVolume: 4200, paintFinish: 'titanium', cluster: 'pune-chakan', batteryKwh: 59.0 }),
  makeModel({ id: 'mahindra-xev9s', oemId: 'mahindra', oemName: 'Mahindra', name: 'XEV 9S', segment: 'Electric / EV', segmentDetail: '3-Row Born-Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 16.64, monthlyVolume: 2800, paintFinish: 'champagne', cluster: 'pune-chakan', batteryKwh: 79.0 }),
  makeModel({ id: 'mahindra-xev9e', oemId: 'mahindra', oemName: 'Mahindra', name: 'XEV 9e', segment: 'Electric / EV', segmentDetail: 'Electric Coupe SUV', bodyType: 'coupe-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 18.20, monthlyVolume: 3100, paintFinish: 'bronze', cluster: 'pune-chakan', batteryKwh: 79.0 }),

  // ==================== TOYOTA (13 MODELS) ====================
  makeModel({ id: 'toyota-glanza', oemId: 'toyota', oemName: 'Toyota', name: 'Glanza', segment: 'Hatchback', segmentDetail: 'Premium Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 6.99, monthlyVolume: 4300, paintFinish: 'titanium', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'toyota-taisor', oemId: 'toyota', oemName: 'Toyota', name: 'Urban Cruiser Taisor', segment: 'Micro & Compact SUV', segmentDetail: 'Compact Crossover', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 7.43, monthlyVolume: 3100, paintFinish: 'bronze', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'toyota-rumion', oemId: 'toyota', oemName: 'Toyota', name: 'Rumion', segment: '3-Row SUV & MPV', segmentDetail: '7-Seat MPV', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 9.79, monthlyVolume: 2200, paintFinish: 'alabaster', cluster: 'ncr-manesar' }),
  makeModel({ id: 'toyota-hyryder', oemId: 'toyota', oemName: 'Toyota', name: 'Urban Cruiser Hyryder', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Strong Hybrid SUV', bodyType: 'mid-suv', powertrain: 'Strong Hybrid / ICE', priceLakhs: 12.82, monthlyVolume: 5600, paintFinish: 'champagne', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'toyota-hycross', oemId: 'toyota', oemName: 'Toyota', name: 'Innova Hycross', segment: '3-Row SUV & MPV', segmentDetail: 'Strong Hybrid MPV', bodyType: 'mpv', powertrain: 'Strong Hybrid / ICE', priceLakhs: 19.59, monthlyVolume: 6400, paintFinish: 'obsidian', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'toyota-crysta', oemId: 'toyota', oemName: 'Toyota', name: 'Innova Crysta', segment: '3-Row SUV & MPV', segmentDetail: 'Ladder-Frame Diesel MPV', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 19.95, monthlyVolume: 3900, paintFinish: 'titanium', cluster: 'chennai-oragadam' }),
  makeModel({ id: 'toyota-ebella', oemId: 'toyota', oemName: 'Toyota', name: 'Urban Cruiser Ebella', segment: 'Electric / EV', segmentDetail: 'Born-Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 23.60, monthlyVolume: 1400, paintFinish: 'champagne', cluster: 'sanand-gujarat', batteryKwh: 61.0 }),
  makeModel({ id: 'toyota-hilux', oemId: 'toyota', oemName: 'Toyota', name: 'Hilux', segment: '3-Row SUV & MPV', segmentDetail: '4x4 Lifestyle Utility', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 31.99, monthlyVolume: 420, paintFinish: 'bronze', cluster: 'chennai-oragadam', localizationPct: 45 }),
  makeModel({ id: 'toyota-fortuner', oemId: 'toyota', oemName: 'Toyota', name: 'Fortuner', segment: '3-Row SUV & MPV', segmentDetail: 'Full-Size 4x4 SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 35.11, monthlyVolume: 3100, paintFinish: 'alabaster', cluster: 'chennai-oragadam', grossMarginPct: 28.5 }),
  makeModel({ id: 'toyota-legender', oemId: 'toyota', oemName: 'Toyota', name: 'Fortuner Legender', segment: '3-Row SUV & MPV', segmentDetail: 'Luxury 4x4 SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 43.35, monthlyVolume: 850, paintFinish: 'obsidian', cluster: 'chennai-oragadam', grossMarginPct: 29.5 }),
  makeModel({ id: 'toyota-camry', oemId: 'toyota', oemName: 'Toyota', name: 'Camry', segment: 'Sedan', segmentDetail: 'Executive Hybrid Sedan', bodyType: 'sedan', powertrain: 'Strong Hybrid / ICE', priceLakhs: 48.69, monthlyVolume: 310, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 42 }),
  makeModel({ id: 'toyota-vellfire', oemId: 'toyota', oemName: 'Toyota', name: 'Vellfire', segment: '3-Row SUV & MPV', segmentDetail: 'Ultra-Luxury Hybrid MPV', bodyType: 'mpv', powertrain: 'Strong Hybrid / ICE', priceLakhs: 120.00, monthlyVolume: 110, paintFinish: 'alabaster', cluster: 'chennai-oragadam', localizationPct: 18 }),
  makeModel({ id: 'toyota-lc300', oemId: 'toyota', oemName: 'Toyota', name: 'Land Cruiser 300', segment: '3-Row SUV & MPV', segmentDetail: 'Flagship V6 4x4 SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 218.00, monthlyVolume: 45, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 12 }),

  // ==================== JSW MG MOTOR (10 MODELS) ====================
  makeModel({ id: 'mg-comet-ev', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Comet EV', segment: 'Electric / EV', segmentDetail: 'Urban Electric Micro-Hatch', bodyType: 'hatchback', powertrain: 'BEV (Born-Electric)', priceLakhs: 7.90, monthlyVolume: 1250, paintFinish: 'alabaster', cluster: 'sanand-gujarat', batteryKwh: 17.3 }),
  makeModel({ id: 'mg-astor', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Astor', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'ADAS Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 9.79, monthlyVolume: 1450, paintFinish: 'titanium', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'mg-hector', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Hector', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Connected Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 12.14, monthlyVolume: 1850, paintFinish: 'graphite', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'mg-windsor-ev', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Windsor EV', segment: 'Electric / EV', segmentDetail: 'CUV Aero-Lounge EV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 14.85, monthlyVolume: 3600, paintFinish: 'champagne', cluster: 'sanand-gujarat', batteryKwh: 38.0 }),
  makeModel({ id: 'mg-zs-ev', oemId: 'mg', oemName: 'JSW MG Motor', name: 'ZS EV', segment: 'Electric / EV', segmentDetail: 'Global Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 17.99, monthlyVolume: 850, paintFinish: 'alabaster', cluster: 'sanand-gujarat', batteryKwh: 50.3 }),
  makeModel({ id: 'mg-hector-plus', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Hector Plus', segment: '3-Row SUV & MPV', segmentDetail: '6/7-Seat Connected SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 18.00, monthlyVolume: 900, paintFinish: 'obsidian', cluster: 'sanand-gujarat' }),
  makeModel({ id: 'mg-tomahawk-ev', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Hector Tomahawk EV', segment: 'Electric / EV', segmentDetail: 'Long-Range Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 20.25, monthlyVolume: 1100, paintFinish: 'titanium', cluster: 'sanand-gujarat', batteryKwh: 64.0 }),
  makeModel({ id: 'mg-tomahawk-phev', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Hector Tomahawk PHEV', segment: '3-Row SUV & MPV', segmentDetail: 'Plug-In Hybrid 3-Row SUV', bodyType: 'three-row-suv', powertrain: 'PHEV / Strong Hybrid', priceLakhs: 25.70, monthlyVolume: 650, paintFinish: 'bronze', cluster: 'sanand-gujarat', batteryKwh: 21.0 }),
  makeModel({ id: 'mg-majestor', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Majestor', segment: '3-Row SUV & MPV', segmentDetail: 'Full-Size Luxury D+ SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 43.49, monthlyVolume: 480, paintFinish: 'obsidian', cluster: 'sanand-gujarat', localizationPct: 48 }),
  makeModel({ id: 'mg-cyberster', oemId: 'mg', oemName: 'JSW MG Motor', name: 'Cyberster', segment: 'Electric / EV', segmentDetail: 'Electric Convertible Roadster', bodyType: 'roadster', powertrain: 'BEV (Born-Electric)', priceLakhs: 82.49, monthlyVolume: 40, paintFinish: 'champagne', cluster: 'sanand-gujarat', batteryKwh: 77.0, localizationPct: 20 }),

  // ==================== KIA INDIA (11 MODELS) ====================
  makeModel({ id: 'kia-sonet', oemId: 'kia', oemName: 'Kia', name: 'Sonet', segment: 'Micro & Compact SUV', segmentDetail: 'Compact SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 7.45, monthlyVolume: 8600, paintFinish: 'graphite', cluster: 'chennai-oragadam', localizationPct: 86, exportAnnual: 22000 }),
  makeModel({ id: 'kia-syros', oemId: 'kia', oemName: 'Kia', name: 'Syros', segment: 'Micro & Compact SUV', segmentDetail: 'Tall-Boy Urban SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 8.42, monthlyVolume: 5200, paintFinish: 'champagne', cluster: 'chennai-oragadam', localizationPct: 84 }),
  makeModel({ id: 'kia-syros-ev', oemId: 'kia', oemName: 'Kia', name: 'Syros EV', segment: 'Electric / EV', segmentDetail: 'Compact Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 10.76, monthlyVolume: 2400, paintFinish: 'alabaster', cluster: 'chennai-oragadam', batteryKwh: 42.0, localizationPct: 68 }),
  makeModel({ id: 'kia-carens', oemId: 'kia', oemName: 'Kia', name: 'Carens', segment: '3-Row SUV & MPV', segmentDetail: '3-Row Recreational Vehicle', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 11.12, monthlyVolume: 4900, paintFinish: 'titanium', cluster: 'chennai-oragadam', localizationPct: 85 }),
  makeModel({ id: 'kia-seltos', oemId: 'kia', oemName: 'Kia', name: 'Seltos', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 11.25, monthlyVolume: 6800, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 84, exportAnnual: 18500 }),
  makeModel({ id: 'kia-carens-clavis', oemId: 'kia', oemName: 'Kia', name: 'Carens Clavis', segment: '3-Row SUV & MPV', segmentDetail: 'Executive 3-Row MPV', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 11.39, monthlyVolume: 3200, paintFinish: 'champagne', cluster: 'chennai-oragadam', localizationPct: 83 }),
  makeModel({ id: 'kia-carens-clavis-ev', oemId: 'kia', oemName: 'Kia', name: 'Carens Clavis EV', segment: 'Electric / EV', segmentDetail: 'Electric 3-Row MPV', bodyType: 'mpv', powertrain: 'BEV (Born-Electric)', priceLakhs: 18.04, monthlyVolume: 1600, paintFinish: 'alabaster', cluster: 'chennai-oragadam', batteryKwh: 51.4, localizationPct: 64 }),
  makeModel({ id: 'kia-sorento', oemId: 'kia', oemName: 'Kia', name: 'Sorento', segment: '3-Row SUV & MPV', segmentDetail: 'Hybrid 3-Row Flagship SUV', bodyType: 'three-row-suv', powertrain: 'Strong Hybrid / ICE', priceLakhs: 27.99, monthlyVolume: 450, paintFinish: 'graphite', cluster: 'chennai-oragadam', localizationPct: 48, importDutyPct: 25 }),
  makeModel({ id: 'kia-carnival', oemId: 'kia', oemName: 'Kia', name: 'Carnival', segment: '3-Row SUV & MPV', segmentDetail: 'Luxury Limousine MPV', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 59.65, monthlyVolume: 140, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 16, importDutyPct: 70, dimensionsOverride: { lengthMm: 5155, wheelbaseMm: 3090, curbWeightKg: 2140 } }),
  makeModel({ id: 'kia-ev6', oemId: 'kia', oemName: 'Kia', name: 'EV6', segment: 'Electric / EV', segmentDetail: 'E-GMP Performance Crossover', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 65.98, monthlyVolume: 85, paintFinish: 'obsidian', cluster: 'chennai-oragadam', batteryKwh: 84.0, localizationPct: 14, importDutyPct: 70 }),
  makeModel({ id: 'kia-ev9', oemId: 'kia', oemName: 'Kia', name: 'EV9', segment: 'Electric / EV', segmentDetail: 'Flagship 3-Row Electric SUV', bodyType: 'three-row-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 130.00, monthlyVolume: 25, paintFinish: 'alabaster', cluster: 'chennai-oragadam', batteryKwh: 99.8, localizationPct: 12, importDutyPct: 100, dimensionsOverride: { lengthMm: 5015, wheelbaseMm: 3100, curbWeightKg: 2560 } }),

  // ==================== HONDA CARS INDIA (5 MODELS) ====================
  makeModel({ id: 'honda-amaze', oemId: 'honda', oemName: 'Honda', name: 'Amaze', segment: 'Sedan', segmentDetail: 'ADAS Compact Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 7.65, monthlyVolume: 3200, paintFinish: 'alabaster', cluster: 'ncr-manesar', localizationPct: 91 }),
  makeModel({ id: 'honda-elevate', oemId: 'honda', oemName: 'Honda', name: 'Elevate', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 11.69, monthlyVolume: 2600, paintFinish: 'bronze', cluster: 'ncr-manesar', localizationPct: 89, exportAnnual: 24000 }),
  makeModel({ id: 'honda-city', oemId: 'honda', oemName: 'Honda', name: 'City', segment: 'Sedan', segmentDetail: 'Executive Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 11.82, monthlyVolume: 1150, paintFinish: 'titanium', cluster: 'ncr-manesar', localizationPct: 88 }),
  makeModel({ id: 'honda-alpha-ev', oemId: 'honda', oemName: 'Honda', name: 'Alpha EV', segment: 'Electric / EV', segmentDetail: 'Urban Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 18.99, monthlyVolume: 950, paintFinish: 'alabaster', cluster: 'ncr-manesar', batteryKwh: 55.0, localizationPct: 66 }),
  makeModel({ id: 'honda-city-ehev', oemId: 'honda', oemName: 'Honda', name: 'City e:HEV', segment: 'Sedan', segmentDetail: 'Strong Hybrid Sedan', bodyType: 'sedan', powertrain: 'Strong Hybrid / ICE', priceLakhs: 19.89, monthlyVolume: 240, paintFinish: 'obsidian', cluster: 'ncr-manesar', localizationPct: 72, importDutyPct: 16 }),

  // ==================== ŠKODA AUTO INDIA (7 MODELS) ====================
  makeModel({ id: 'skoda-kylaq', oemId: 'skoda', oemName: 'Škoda', name: 'Kylaq', segment: 'Micro & Compact SUV', segmentDetail: 'MQB-A0-IN Compact SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 7.59, monthlyVolume: 4100, paintFinish: 'bronze', cluster: 'pune-chakan', localizationPct: 90 }),
  makeModel({ id: 'skoda-slavia', oemId: 'skoda', oemName: 'Škoda', name: 'Slavia', segment: 'Sedan', segmentDetail: 'MQB-A0-IN Executive Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 10.00, monthlyVolume: 1450, paintFinish: 'champagne', cluster: 'pune-chakan', localizationPct: 88 }),
  makeModel({ id: 'skoda-kushaq', oemId: 'skoda', oemName: 'Škoda', name: 'Kushaq', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'MQB-A0-IN Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 10.69, monthlyVolume: 1750, paintFinish: 'graphite', cluster: 'pune-chakan', localizationPct: 88 }),
  makeModel({ id: 'skoda-octavia-facelift', oemId: 'skoda', oemName: 'Škoda', name: 'Octavia Facelift', segment: 'Sedan', segmentDetail: 'D-Segment Executive Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 35.00, monthlyVolume: 180, paintFinish: 'titanium', cluster: 'pune-chakan', localizationPct: 38, importDutyPct: 30, dimensionsOverride: { lengthMm: 4698, wheelbaseMm: 2686, curbWeightKg: 1435 } }),
  makeModel({ id: 'skoda-kodiaq', oemId: 'skoda', oemName: 'Škoda', name: 'Kodiaq', segment: '3-Row SUV & MPV', segmentDetail: 'CKD 3-Row Luxury SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 36.99, monthlyVolume: 260, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 42, importDutyPct: 25 }),
  makeModel({ id: 'skoda-octavia-rs', oemId: 'skoda', oemName: 'Škoda', name: 'Octavia RS', segment: 'Sedan', segmentDetail: 'CBU Performance Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 56.69, monthlyVolume: 45, paintFinish: 'champagne', cluster: 'pune-chakan', localizationPct: 15, importDutyPct: 70, dimensionsOverride: { lengthMm: 4709, wheelbaseMm: 2681, curbWeightKg: 1520 } }),
  makeModel({ id: 'skoda-kodiaq-rs', oemId: 'skoda', oemName: 'Škoda', name: 'Kodiaq RS', segment: '3-Row SUV & MPV', segmentDetail: 'Performance 3-Row SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 66.99, monthlyVolume: 30, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 15, importDutyPct: 70 }),

  // ==================== RENAULT INDIA (3 MODELS) ====================
  makeModel({ id: 'renault-kwid', oemId: 'renault', oemName: 'Renault', name: 'Kwid', segment: 'Hatchback', segmentDetail: 'Entry Crossover Hatch', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 4.70, monthlyVolume: 1100, paintFinish: 'alabaster', cluster: 'chennai-oragadam', localizationPct: 92 }),
  makeModel({ id: 'renault-kiger', oemId: 'renault', oemName: 'Renault', name: 'Kiger', segment: 'Micro & Compact SUV', segmentDetail: 'Compact Turbo SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 5.81, monthlyVolume: 1350, paintFinish: 'bronze', cluster: 'chennai-oragadam', localizationPct: 90 }),
  makeModel({ id: 'renault-triber', oemId: 'renault', oemName: 'Renault', name: 'Triber', segment: '3-Row SUV & MPV', segmentDetail: 'Sub-4m 7-Seat MPV', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 6.00, monthlyVolume: 2100, paintFinish: 'titanium', cluster: 'chennai-oragadam', localizationPct: 91, dimensionsOverride: { lengthMm: 3990, wheelbaseMm: 2636, curbWeightKg: 965 } }),

  // ==================== NISSAN INDIA (4 MODELS) ====================
  makeModel({ id: 'nissan-magnite', oemId: 'nissan', oemName: 'Nissan', name: 'Magnite', segment: 'Micro & Compact SUV', segmentDetail: 'Compact SUV', bodyType: 'compact-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 5.69, monthlyVolume: 2850, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 90, exportAnnual: 18000 }),
  makeModel({ id: 'nissan-gravite', oemId: 'nissan', oemName: 'Nissan', name: 'Gravite', segment: 'Micro & Compact SUV', segmentDetail: 'Urban Crossover SUV', bodyType: 'micro-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 5.73, monthlyVolume: 1400, paintFinish: 'titanium', cluster: 'chennai-oragadam', localizationPct: 88 }),
  makeModel({ id: 'nissan-tekton', oemId: 'nissan', oemName: 'Nissan', name: 'Tekton', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 10.49, monthlyVolume: 2200, paintFinish: 'champagne', cluster: 'chennai-oragadam', localizationPct: 85 }),
  makeModel({ id: 'nissan-x-trail', oemId: 'nissan', oemName: 'Nissan', name: 'X-Trail', segment: '3-Row SUV & MPV', segmentDetail: 'CBU Mild-Hybrid 3-Row SUV', bodyType: 'three-row-suv', powertrain: 'Strong Hybrid / ICE', priceLakhs: 48.20, monthlyVolume: 55, paintFinish: 'alabaster', cluster: 'chennai-oragadam', localizationPct: 16, importDutyPct: 70 }),

  // ==================== VOLKSWAGEN INDIA (5 MODELS) ====================
  makeModel({ id: 'vw-virtus', oemId: 'volkswagen', oemName: 'Volkswagen', name: 'Virtus', segment: 'Sedan', segmentDetail: 'MQB-A0-IN GT Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 10.71, monthlyVolume: 1950, paintFinish: 'champagne', cluster: 'pune-chakan', localizationPct: 89 }),
  makeModel({ id: 'vw-taigun', oemId: 'volkswagen', oemName: 'Volkswagen', name: 'Taigun', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'MQB-A0-IN GT SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 11.00, monthlyVolume: 1850, paintFinish: 'graphite', cluster: 'pune-chakan', localizationPct: 89 }),
  makeModel({ id: 'vw-tayron', oemId: 'volkswagen', oemName: 'Volkswagen', name: 'Tayron', segment: '3-Row SUV & MPV', segmentDetail: 'CKD 7-Seat SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 41.99, monthlyVolume: 160, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 38, importDutyPct: 27.5 }),
  makeModel({ id: 'vw-tiguan-r-line', oemId: 'volkswagen', oemName: 'Volkswagen', name: 'Tiguan R-Line', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'CBU Performance AWD SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 47.11, monthlyVolume: 120, paintFinish: 'titanium', cluster: 'pune-chakan', localizationPct: 22, importDutyPct: 60 }),
  makeModel({ id: 'vw-golf-gti', oemId: 'volkswagen', oemName: 'Volkswagen', name: 'Golf GTI', segment: 'Hatchback', segmentDetail: 'CBU Hot Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 50.91, monthlyVolume: 35, paintFinish: 'alabaster', cluster: 'pune-chakan', localizationPct: 12, importDutyPct: 70, dimensionsOverride: { lengthMm: 4289, wheelbaseMm: 2627, curbWeightKg: 1454 } }),

  // ==================== VINFAST INDIA (4 MODELS) ====================
  makeModel({ id: 'vinfast-vf6', oemId: 'vinfast', oemName: 'VinFast', name: 'VF6', segment: 'Electric / EV', segmentDetail: 'Born-Electric Compact SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 18.19, monthlyVolume: 900, paintFinish: 'champagne', cluster: 'chennai-oragadam', batteryKwh: 59.6, localizationPct: 52, importDutyPct: 18 }),
  makeModel({ id: 'vinfast-vf-mpv-7', oemId: 'vinfast', oemName: 'VinFast', name: 'VF MPV 7', segment: '3-Row SUV & MPV', segmentDetail: '7-Seat Electric MPV', bodyType: 'mpv', powertrain: 'BEV (Born-Electric)', priceLakhs: 20.39, monthlyVolume: 420, paintFinish: 'alabaster', cluster: 'chennai-oragadam', batteryKwh: 64.0, localizationPct: 48, importDutyPct: 22 }),
  makeModel({ id: 'vinfast-vf7', oemId: 'vinfast', oemName: 'VinFast', name: 'VF7', segment: 'Electric / EV', segmentDetail: 'Born-Electric Flagship SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 22.99, monthlyVolume: 680, paintFinish: 'obsidian', cluster: 'chennai-oragadam', batteryKwh: 75.3, localizationPct: 50, importDutyPct: 18 }),
  makeModel({ id: 'vinfast-limo-green', oemId: 'vinfast', oemName: 'VinFast', name: 'Limo Green', segment: '3-Row SUV & MPV', segmentDetail: '7-Seat Commercial & Fleet EV MPV', bodyType: 'mpv', powertrain: 'BEV (Born-Electric)', priceLakhs: 22.99, monthlyVolume: 540, paintFinish: 'graphite', cluster: 'chennai-oragadam', batteryKwh: 60.1, localizationPct: 46, importDutyPct: 22 }),

  // ==================== CITROËN INDIA (5 MODELS) ====================
  makeModel({ id: 'citroen-c3-x', oemId: 'citroen', oemName: 'Citroën', name: 'C3 X', segment: 'Hatchback', segmentDetail: 'Cross-Hatchback', bodyType: 'hatchback', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 4.99, monthlyVolume: 480, paintFinish: 'alabaster', cluster: 'chennai-oragadam', localizationPct: 89 }),
  makeModel({ id: 'citroen-basalt-x', oemId: 'citroen', oemName: 'Citroën', name: 'Basalt X', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'Coupe SUV', bodyType: 'coupe-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 8.55, monthlyVolume: 620, paintFinish: 'bronze', cluster: 'chennai-oragadam', localizationPct: 88 }),
  makeModel({ id: 'citroen-aircross-x', oemId: 'citroen', oemName: 'Citroën', name: 'Aircross X', segment: '3-Row SUV & MPV', segmentDetail: '5+2 Mid-SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 8.89, monthlyVolume: 510, paintFinish: 'titanium', cluster: 'chennai-oragadam', localizationPct: 88 }),
  makeModel({ id: 'citroen-ec3-x', oemId: 'citroen', oemName: 'Citroën', name: 'eC3 X', segment: 'Electric / EV', segmentDetail: 'Urban Electric Hatch', bodyType: 'hatchback', powertrain: 'BEV (Born-Electric)', priceLakhs: 12.09, monthlyVolume: 340, paintFinish: 'alabaster', cluster: 'chennai-oragadam', batteryKwh: 29.2, localizationPct: 68 }),
  makeModel({ id: 'citroen-c5-aircross', oemId: 'citroen', oemName: 'Citroën', name: 'C5 Aircross', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'CKD Flagship Comfort SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 37.32, monthlyVolume: 35, paintFinish: 'graphite', cluster: 'chennai-oragadam', localizationPct: 34, importDutyPct: 30 }),

  // ==================== JEEP INDIA (4 MODELS) ====================
  makeModel({ id: 'jeep-compass', oemId: 'jeep', oemName: 'Jeep', name: 'Compass', segment: 'Mid-Size & Coupe SUV', segmentDetail: '4x4 Premium SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 18.29, monthlyVolume: 340, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 68, exportAnnual: 4500 }),
  makeModel({ id: 'jeep-meridian', oemId: 'jeep', oemName: 'Jeep', name: 'Meridian', segment: '3-Row SUV & MPV', segmentDetail: '3-Row Executive 4x4 SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 23.33, monthlyVolume: 240, paintFinish: 'bronze', cluster: 'pune-chakan', localizationPct: 62 }),
  makeModel({ id: 'jeep-grand-cherokee', oemId: 'jeep', oemName: 'Jeep', name: 'Grand Cherokee', segment: '3-Row SUV & MPV', segmentDetail: 'CKD Flagship Luxury 4x4', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 63.00, monthlyVolume: 45, paintFinish: 'alabaster', cluster: 'pune-chakan', localizationPct: 24, importDutyPct: 35, dimensionsOverride: { lengthMm: 4914, wheelbaseMm: 2964, curbWeightKg: 2150 } }),
  makeModel({ id: 'jeep-wrangler', oemId: 'jeep', oemName: 'Jeep', name: 'Wrangler', segment: '3-Row SUV & MPV', segmentDetail: 'Trail-Rated Rubicon 4x4', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 67.70, monthlyVolume: 55, paintFinish: 'graphite', cluster: 'pune-chakan', localizationPct: 22, importDutyPct: 35 }),

  // ==================== BYD INDIA (4 MODELS) ====================
  makeModel({ id: 'byd-atto-3', oemId: 'byd', oemName: 'BYD', name: 'Atto 3', segment: 'Electric / EV', segmentDetail: 'Blade-Battery E-Platform SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 24.99, monthlyVolume: 380, paintFinish: 'titanium', cluster: 'chennai-oragadam', batteryKwh: 60.48, localizationPct: 34, importDutyPct: 25 }),
  makeModel({ id: 'byd-emax-7', oemId: 'byd', oemName: 'BYD', name: 'eMAX 7', segment: '3-Row SUV & MPV', segmentDetail: 'Electric 3-Row Executive MPV', bodyType: 'mpv', powertrain: 'BEV (Born-Electric)', priceLakhs: 26.90, monthlyVolume: 320, paintFinish: 'obsidian', cluster: 'chennai-oragadam', batteryKwh: 71.8, localizationPct: 32, importDutyPct: 25 }),
  makeModel({ id: 'byd-seal', oemId: 'byd', oemName: 'BYD', name: 'Seal', segment: 'Electric / EV', segmentDetail: 'Cell-to-Body Electric Sedan', bodyType: 'sedan', powertrain: 'BEV (Born-Electric)', priceLakhs: 41.50, monthlyVolume: 210, paintFinish: 'obsidian', cluster: 'chennai-oragadam', batteryKwh: 82.56, localizationPct: 14, importDutyPct: 70 }),
  makeModel({ id: 'byd-sealion-7', oemId: 'byd', oemName: 'BYD', name: 'Sealion 7', segment: 'Electric / EV', segmentDetail: 'Performance Electric Coupe SUV', bodyType: 'coupe-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 41.90, monthlyVolume: 260, paintFinish: 'graphite', cluster: 'chennai-oragadam', batteryKwh: 82.56, localizationPct: 14, importDutyPct: 70 }),

  // ==================== BMW INDIA (18 MODELS) ====================
  makeModel({ id: 'bmw-2-series-gc', slug: '2-series-gran-coupe', oemId: 'bmw', oemName: 'BMW', name: '2 Series Gran Coupe', segment: 'Sedan', segmentDetail: 'Entry Luxury Coupe Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 45.80, monthlyVolume: 220, paintFinish: 'alabaster', cluster: 'chennai-oragadam', localizationPct: 42, importDutyPct: 25, grossMarginPct: 28.5 }),
  makeModel({ id: 'bmw-x1-lwb', slug: 'x1-lwb', oemId: 'bmw', oemName: 'BMW', name: 'X1 LWB', segment: 'Micro & Compact SUV', segmentDetail: 'CKD Luxury Compact SAV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 49.90, monthlyVolume: 380, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 45, importDutyPct: 25, grossMarginPct: 29.0 }),
  makeModel({ id: 'bmw-ix1-lwb', slug: 'ix1-lwb', oemId: 'bmw', oemName: 'BMW', name: 'iX1 LWB', segment: 'Electric / EV', segmentDetail: 'CKD Electric Long-Wheelbase SAV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 54.70, monthlyVolume: 210, paintFinish: 'titanium', cluster: 'chennai-oragadam', batteryKwh: 66.4, localizationPct: 42, importDutyPct: 20, grossMarginPct: 23.5 }),
  makeModel({ id: 'bmw-3-series-lwb', slug: '3-series-lwb', oemId: 'bmw', oemName: 'BMW', name: '3 Series LWB', segment: 'Sedan', segmentDetail: 'CKD Executive Sports Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 60.60, monthlyVolume: 290, paintFinish: 'graphite', cluster: 'chennai-oragadam', localizationPct: 44, importDutyPct: 25, grossMarginPct: 29.5 }),
  makeModel({ id: 'bmw-x3', slug: 'x3', oemId: 'bmw', oemName: 'BMW', name: 'X3', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'CKD Luxury Mid-Size SAV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 69.90, monthlyVolume: 240, paintFinish: 'titanium', cluster: 'chennai-oragadam', localizationPct: 42, importDutyPct: 25, grossMarginPct: 29.5 }),
  makeModel({ id: 'bmw-i4', slug: 'i4', oemId: 'bmw', oemName: 'BMW', name: 'i4', segment: 'Electric / EV', segmentDetail: 'CBU Electric Gran Coupe', bodyType: 'sedan', powertrain: 'BEV (Born-Electric)', priceLakhs: 72.50, monthlyVolume: 42, paintFinish: 'alabaster', cluster: 'chennai-oragadam', batteryKwh: 83.9, localizationPct: 14, importDutyPct: 70 }),
  makeModel({ id: 'bmw-5-series-lwb', slug: '5-series-lwb', oemId: 'bmw', oemName: 'BMW', name: '5 Series LWB', segment: 'Sedan', segmentDetail: 'CKD Business Limousine', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 76.60, monthlyVolume: 215, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 40, importDutyPct: 25, grossMarginPct: 30.0, dimensionsOverride: { lengthMm: 5175, wheelbaseMm: 3105, curbWeightKg: 1840 } }),
  makeModel({ id: 'bmw-i5-lwb', slug: 'i5-lwb', oemId: 'bmw', oemName: 'BMW', name: 'i5 LWB', segment: 'Electric / EV', segmentDetail: 'Electric Business Limousine', bodyType: 'sedan', powertrain: 'BEV (Born-Electric)', priceLakhs: 79.60, monthlyVolume: 48, paintFinish: 'champagne', cluster: 'chennai-oragadam', batteryKwh: 81.2, localizationPct: 36, importDutyPct: 25, dimensionsOverride: { lengthMm: 5175, wheelbaseMm: 3105, curbWeightKg: 2195 } }),
  makeModel({ id: 'bmw-z4', slug: 'z4', oemId: 'bmw', oemName: 'BMW', name: 'Z4', segment: 'Sedan', segmentDetail: 'CBU Convertible Roadster', bodyType: 'roadster', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 90.50, monthlyVolume: 18, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 12, importDutyPct: 100 }),
  makeModel({ id: 'bmw-x5', slug: 'x5', oemId: 'bmw', oemName: 'BMW', name: 'X5', segment: '3-Row SUV & MPV', segmentDetail: 'CKD Luxury Flagship SAV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 96.90, monthlyVolume: 135, paintFinish: 'graphite', cluster: 'chennai-oragadam', localizationPct: 36, importDutyPct: 30, grossMarginPct: 30.5 }),
  makeModel({ id: 'bmw-m2', slug: 'm2', oemId: 'bmw', oemName: 'BMW', name: 'M2', segment: 'Sedan', segmentDetail: 'CBU Motorsport Coupe', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 106.00, monthlyVolume: 16, paintFinish: 'titanium', cluster: 'chennai-oragadam', localizationPct: 12, importDutyPct: 100 }),
  makeModel({ id: 'bmw-x7', slug: 'x7', oemId: 'bmw', oemName: 'BMW', name: 'X7', segment: '3-Row SUV & MPV', segmentDetail: 'CKD 3-Row Ultra-Luxury SAV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 126.00, monthlyVolume: 110, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 34, importDutyPct: 30, grossMarginPct: 31.0, dimensionsOverride: { lengthMm: 5181, wheelbaseMm: 3105, curbWeightKg: 2490 } }),
  makeModel({ id: 'bmw-ix', slug: 'ix', oemId: 'bmw', oemName: 'BMW', name: 'iX', segment: 'Electric / EV', segmentDetail: 'CBU Flagship Electric SAV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 140.00, monthlyVolume: 35, paintFinish: 'bronze', cluster: 'chennai-oragadam', batteryKwh: 111.5, localizationPct: 12, importDutyPct: 100 }),
  makeModel({ id: 'bmw-m4-comp', slug: 'm4-competition', oemId: 'bmw', oemName: 'BMW', name: 'M4 Competition', segment: 'Sedan', segmentDetail: 'CBU M xDrive Performance Coupe', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 163.00, monthlyVolume: 14, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 10, importDutyPct: 100 }),
  makeModel({ id: 'bmw-7-series', slug: '7-series', oemId: 'bmw', oemName: 'BMW', name: '7 Series', segment: 'Sedan', segmentDetail: 'CKD Chauffeur Flagship Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 195.00, monthlyVolume: 65, paintFinish: 'obsidian', cluster: 'chennai-oragadam', localizationPct: 32, importDutyPct: 30, grossMarginPct: 31.5, dimensionsOverride: { lengthMm: 5391, wheelbaseMm: 3215, curbWeightKg: 2245 } }),
  makeModel({ id: 'bmw-i7', slug: 'i7', oemId: 'bmw', oemName: 'BMW', name: 'i7', segment: 'Electric / EV', segmentDetail: 'CBU Ultra-Luxury Electric Sedan', bodyType: 'sedan', powertrain: 'BEV (Born-Electric)', priceLakhs: 195.00, monthlyVolume: 38, paintFinish: 'champagne', cluster: 'chennai-oragadam', batteryKwh: 101.7, localizationPct: 12, importDutyPct: 100, dimensionsOverride: { lengthMm: 5391, wheelbaseMm: 3215, curbWeightKg: 2640 } }),
  makeModel({ id: 'bmw-m5', slug: 'm5', oemId: 'bmw', oemName: 'BMW', name: 'M5', segment: 'Sedan', segmentDetail: 'CBU M Hybrid V8 Super-Sedan', bodyType: 'sedan', powertrain: 'PHEV / Strong Hybrid', priceLakhs: 212.00, monthlyVolume: 12, paintFinish: 'graphite', cluster: 'chennai-oragadam', batteryKwh: 18.6, localizationPct: 10, importDutyPct: 100 }),
  makeModel({ id: 'bmw-xm', slug: 'xm', oemId: 'bmw', oemName: 'BMW', name: 'XM', segment: '3-Row SUV & MPV', segmentDetail: 'CBU M Hybrid Flagship SUV', bodyType: 'three-row-suv', powertrain: 'PHEV / Strong Hybrid', priceLakhs: 255.00, monthlyVolume: 10, paintFinish: 'champagne', cluster: 'chennai-oragadam', batteryKwh: 25.7, localizationPct: 10, importDutyPct: 100, dimensionsOverride: { lengthMm: 5110, wheelbaseMm: 3105, curbWeightKg: 2710 } }),

  // ==================== MERCEDES-BENZ INDIA (18 MODELS) ====================
  makeModel({ id: 'mb-gla', slug: 'gla', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'GLA', segment: 'Micro & Compact SUV', segmentDetail: 'CKD Luxury Compact SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 51.80, monthlyVolume: 310, paintFinish: 'alabaster', cluster: 'pune-chakan', localizationPct: 44, importDutyPct: 25, grossMarginPct: 29.0 }),
  makeModel({ id: 'mb-cla-electric', slug: 'cla-electric', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'CLA Electric', segment: 'Electric / EV', segmentDetail: 'MMA 800V Electric Coupe Sedan', bodyType: 'sedan', powertrain: 'BEV (Born-Electric)', priceLakhs: 56.50, monthlyVolume: 85, paintFinish: 'champagne', cluster: 'pune-chakan', batteryKwh: 85.0, localizationPct: 18, importDutyPct: 70 }),
  makeModel({ id: 'mb-c-class', slug: 'c-class', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'C-Class', segment: 'Sedan', segmentDetail: 'CKD Executive Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 61.20, monthlyVolume: 265, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 44, importDutyPct: 25, grossMarginPct: 29.5 }),
  makeModel({ id: 'mb-glc', slug: 'glc', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'GLC', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'CKD Luxury Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 77.00, monthlyVolume: 280, paintFinish: 'titanium', cluster: 'pune-chakan', localizationPct: 42, importDutyPct: 25, grossMarginPct: 30.0 }),
  makeModel({ id: 'mb-glc-electric', slug: 'glc-electric', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'GLC Electric', segment: 'Electric / EV', segmentDetail: 'MB.EA Electric Mid-SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 78.50, monthlyVolume: 65, paintFinish: 'graphite', cluster: 'pune-chakan', batteryKwh: 94.0, localizationPct: 18, importDutyPct: 70 }),
  makeModel({ id: 'mb-e-class-lwb', slug: 'e-class-lwb', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'E-Class LWB', segment: 'Sedan', segmentDetail: 'CKD Long-Wheelbase Executive Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 81.50, monthlyVolume: 360, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 46, importDutyPct: 25, grossMarginPct: 30.5, dimensionsOverride: { lengthMm: 5092, wheelbaseMm: 3094, curbWeightKg: 1920 } }),
  makeModel({ id: 'mb-gle', slug: 'gle', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'GLE', segment: '3-Row SUV & MPV', segmentDetail: 'CKD Luxury Executive SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 100.00, monthlyVolume: 195, paintFinish: 'alabaster', cluster: 'pune-chakan', localizationPct: 38, importDutyPct: 30, grossMarginPct: 31.0 }),
  makeModel({ id: 'mb-cle-cabriolet', slug: 'cle-cabriolet', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'CLE Cabriolet', segment: 'Sedan', segmentDetail: 'CBU 4-Seat Soft-Top Cabriolet', bodyType: 'roadster', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 115.00, monthlyVolume: 18, paintFinish: 'titanium', cluster: 'pune-chakan', localizationPct: 12, importDutyPct: 100 }),
  makeModel({ id: 'mb-s-class', slug: 's-class', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'S-Class', segment: 'Sedan', segmentDetail: 'CKD Ultra-Luxury Flagship Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 129.00, monthlyVolume: 75, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 34, importDutyPct: 30, grossMarginPct: 31.5, dimensionsOverride: { lengthMm: 5289, wheelbaseMm: 3216, curbWeightKg: 2110 } }),
  makeModel({ id: 'mb-eqs', slug: 'eqs', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'EQS', segment: 'Electric / EV', segmentDetail: 'CKD Flagship Electric Limousine', bodyType: 'sedan', powertrain: 'BEV (Born-Electric)', priceLakhs: 130.00, monthlyVolume: 32, paintFinish: 'obsidian', cluster: 'pune-chakan', batteryKwh: 107.8, localizationPct: 28, importDutyPct: 35, dimensionsOverride: { lengthMm: 5216, wheelbaseMm: 3210, curbWeightKg: 2585 } }),
  makeModel({ id: 'mb-eqs-suv', slug: 'eqs-suv', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'EQS SUV', segment: 'Electric / EV', segmentDetail: 'CKD 3-Row Flagship Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 133.00, monthlyVolume: 45, paintFinish: 'alabaster', cluster: 'pune-chakan', batteryKwh: 122.0, localizationPct: 28, importDutyPct: 35, dimensionsOverride: { lengthMm: 5125, wheelbaseMm: 3210, curbWeightKg: 2810 } }),
  makeModel({ id: 'mb-gls', slug: 'gls', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'GLS', segment: '3-Row SUV & MPV', segmentDetail: 'CKD S-Class of SUVs', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 138.00, monthlyVolume: 145, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 34, importDutyPct: 30, grossMarginPct: 31.5, dimensionsOverride: { lengthMm: 5207, wheelbaseMm: 3135, curbWeightKg: 2495 } }),
  makeModel({ id: 'mb-v-class', slug: 'v-class', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'V-Class', segment: '3-Row SUV & MPV', segmentDetail: 'CBU Executive Lounge MPV', bodyType: 'mpv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 140.00, monthlyVolume: 28, paintFinish: 'graphite', cluster: 'pune-chakan', localizationPct: 12, importDutyPct: 100, dimensionsOverride: { lengthMm: 5370, wheelbaseMm: 3430, curbWeightKg: 2290 } }),
  makeModel({ id: 'mb-maybach-eqs-suv', slug: 'maybach-eqs-suv', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'Maybach EQS SUV', segment: 'Electric / EV', segmentDetail: 'CBU Bespoke Electric Ultra-SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 240.00, monthlyVolume: 14, paintFinish: 'champagne', cluster: 'pune-chakan', batteryKwh: 118.0, localizationPct: 10, importDutyPct: 100, grossMarginPct: 32.0 }),
  makeModel({ id: 'mb-maybach-gls', slug: 'maybach-gls', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'Maybach GLS', segment: '3-Row SUV & MPV', segmentDetail: 'CBU V8 Ultra-Luxury SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 275.00, monthlyVolume: 24, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 10, importDutyPct: 100, grossMarginPct: 33.0 }),
  makeModel({ id: 'mb-g-class', slug: 'g-class', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'G-Class', segment: '3-Row SUV & MPV', segmentDetail: 'CBU Ladder-Frame Off-Road Icon', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 290.00, monthlyVolume: 22, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 10, importDutyPct: 100, grossMarginPct: 33.5 }),
  makeModel({ id: 'mb-g-class-electric', slug: 'g-class-electric', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'G-Class Electric', segment: 'Electric / EV', segmentDetail: 'CBU Quad-Motor G580 EQ', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 310.00, monthlyVolume: 15, paintFinish: 'titanium', cluster: 'pune-chakan', batteryKwh: 116.0, localizationPct: 10, importDutyPct: 100, grossMarginPct: 31.0 }),
  makeModel({ id: 'mb-maybach-s-class', slug: 'maybach-s-class', oemId: 'mercedes', oemName: 'Mercedes-Benz', name: 'Maybach S-Class', segment: 'Sedan', segmentDetail: 'CBU V12/V8 Bespoke Limousine', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 320.00, monthlyVolume: 18, paintFinish: 'champagne', cluster: 'pune-chakan', localizationPct: 12, importDutyPct: 100, grossMarginPct: 34.0, dimensionsOverride: { lengthMm: 5469, wheelbaseMm: 3396, curbWeightKg: 2350 } }),

  // ==================== AUDI INDIA (12 MODELS) ====================
  makeModel({ id: 'audi-a4', slug: 'a4', oemId: 'audi', oemName: 'Audi', name: 'A4', segment: 'Sedan', segmentDetail: 'CKD Executive Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 46.88, monthlyVolume: 140, paintFinish: 'alabaster', cluster: 'pune-chakan', localizationPct: 40, importDutyPct: 25, grossMarginPct: 28.5 }),
  makeModel({ id: 'audi-q3', slug: 'q3', oemId: 'audi', oemName: 'Audi', name: 'Q3', segment: 'Micro & Compact SUV', segmentDetail: 'CKD Luxury Compact SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 51.99, monthlyVolume: 165, paintFinish: 'titanium', cluster: 'pune-chakan', localizationPct: 42, importDutyPct: 25, grossMarginPct: 29.0 }),
  makeModel({ id: 'audi-q3-sportback', slug: 'q3-sportback', oemId: 'audi', oemName: 'Audi', name: 'Q3 Sportback', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'CKD Luxury Coupe SUV', bodyType: 'coupe-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 54.25, monthlyVolume: 75, paintFinish: 'bronze', cluster: 'pune-chakan', localizationPct: 40, importDutyPct: 25, grossMarginPct: 29.5 }),
  makeModel({ id: 'audi-a6', slug: 'a6', oemId: 'audi', oemName: 'Audi', name: 'A6', segment: 'Sedan', segmentDetail: 'CKD Business Sedan', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 64.81, monthlyVolume: 110, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 38, importDutyPct: 25, grossMarginPct: 29.5 }),
  makeModel({ id: 'audi-q5', slug: 'q5', oemId: 'audi', oemName: 'Audi', name: 'Q5', segment: 'Mid-Size & Coupe SUV', segmentDetail: 'CKD Quattro Mid-SUV', bodyType: 'mid-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 65.55, monthlyVolume: 135, paintFinish: 'graphite', cluster: 'pune-chakan', localizationPct: 40, importDutyPct: 25, grossMarginPct: 30.0 }),
  makeModel({ id: 'audi-s5-sportback', slug: 's5-sportback', oemId: 'audi', oemName: 'Audi', name: 'S5 Sportback', segment: 'Sedan', segmentDetail: 'CBU V6 TFSI Sportback', bodyType: 'sedan', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 73.57, monthlyVolume: 16, paintFinish: 'champagne', cluster: 'pune-chakan', localizationPct: 12, importDutyPct: 100 }),
  makeModel({ id: 'audi-q7', slug: 'q7', oemId: 'audi', oemName: 'Audi', name: 'Q7', segment: '3-Row SUV & MPV', segmentDetail: 'CKD 7-Seat Quattro SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 87.17, monthlyVolume: 95, paintFinish: 'obsidian', cluster: 'pune-chakan', localizationPct: 36, importDutyPct: 30, grossMarginPct: 30.5 }),
  makeModel({ id: 'audi-q8', slug: 'q8', oemId: 'audi', oemName: 'Audi', name: 'Q8', segment: '3-Row SUV & MPV', segmentDetail: 'CBU Flagship Coupe SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 113.10, monthlyVolume: 34, paintFinish: 'champagne', cluster: 'pune-chakan', localizationPct: 14, importDutyPct: 100, grossMarginPct: 31.0 }),
  makeModel({ id: 'audi-q8-etron', slug: 'q8-e-tron', oemId: 'audi', oemName: 'Audi', name: 'Q8 e-tron', segment: 'Electric / EV', segmentDetail: 'CBU Flagship Electric SUV', bodyType: 'ev-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 115.00, monthlyVolume: 24, paintFinish: 'titanium', cluster: 'pune-chakan', batteryKwh: 114.0, localizationPct: 12, importDutyPct: 100 }),
  makeModel({ id: 'audi-q8-sportback-etron', slug: 'q8-sportback-e-tron', oemId: 'audi', oemName: 'Audi', name: 'Q8 Sportback e-tron', segment: 'Electric / EV', segmentDetail: 'CBU Electric Coupe SUV', bodyType: 'coupe-suv', powertrain: 'BEV (Born-Electric)', priceLakhs: 119.00, monthlyVolume: 18, paintFinish: 'bronze', cluster: 'pune-chakan', batteryKwh: 114.0, localizationPct: 12, importDutyPct: 100 }),
  makeModel({ id: 'audi-etron-gt', slug: 'e-tron-gt', oemId: 'audi', oemName: 'Audi', name: 'e-tron GT', segment: 'Electric / EV', segmentDetail: 'CBU 800V Electric Grand Tourer', bodyType: 'sedan', powertrain: 'BEV (Born-Electric)', priceLakhs: 172.00, monthlyVolume: 10, paintFinish: 'obsidian', cluster: 'pune-chakan', batteryKwh: 93.4, localizationPct: 10, importDutyPct: 100 }),
  makeModel({ id: 'audi-rs-q8', slug: 'rs-q8', oemId: 'audi', oemName: 'Audi', name: 'RS Q8', segment: '3-Row SUV & MPV', segmentDetail: 'CBU V8 Biturbo Performance SUV', bodyType: 'three-row-suv', powertrain: 'ICE (Petrol/Diesel)', priceLakhs: 233.83, monthlyVolume: 12, paintFinish: 'graphite', cluster: 'pune-chakan', localizationPct: 10, importDutyPct: 100, grossMarginPct: 32.5 }),
];

export function findAutoMatchedRivals(
  vehicle: VehicleModel,
  catalog: VehicleModel[]
): [string, string, string] {
  const candidates = catalog
    .filter((v) => v.id !== vehicle.id)
    .map((v) => {
      const sameSegment = v.segment === vehicle.segment ? 0 : 1;
      const diffOem = v.oemId !== vehicle.oemId ? 0 : 0.35;
      const priceDist = Math.abs(v.startingExShowroomLakhs - vehicle.startingExShowroomLakhs) / Math.max(4, vehicle.startingExShowroomLakhs);
      return { id: v.id, score: sameSegment * 4 + diffOem + priceDist };
    })
    .sort((a, b) => a.score - b.score);

  const picks = candidates.slice(0, 3).map((c) => c.id);
  while (picks.length < 3) {
    picks.push(catalog[picks.length]?.id ?? vehicle.id);
  }
  return [picks[0], picks[1], picks[2]];
}

for (const model of VEHICLE_CATALOG) {
  model.competitiveDefaults.rivalIds = findAutoMatchedRivals(model, VEHICLE_CATALOG);
}

export function createCustomVehicleTemplate(): VehicleModel {
  const model = makeModel({
    id: 'custom-platform-x1',
    oemId: 'maruti', // placeholder before override below
    oemName: 'Custom Vehicle Program',
    name: 'Platform X1 Concept',
    segment: 'Mid-Size & Coupe SUV',
    segmentDetail: 'Custom Concept Architecture',
    bodyType: 'mid-suv',
    powertrain: 'BEV (Born-Electric)',
    priceLakhs: 16.5,
    monthlyVolume: 5000,
    paintFinish: 'champagne',
    cluster: 'pune-chakan',
    batteryKwh: 56.0,
  });
  model.competitiveDefaults.rivalIds = findAutoMatchedRivals(model, VEHICLE_CATALOG);
  return model;
}

export function createCustomVehicle(): VehicleModel {
  const base = createCustomVehicleTemplate();
  return {
    ...base,
    oemId: 'custom',
  };
}

export function getBaselineBomTotalInr(vehicle: VehicleModel): number {
  const s = vehicle.bomDefaults.subsystems;
  return s.powertrain + s.biw + s.electronics + s.chassis + s.interior + s.thermal;
}

export function getVehicleBySlug(slug: string): VehicleModel | undefined {
  return VEHICLE_CATALOG.find((v) => v.slug === slug || v.id === slug);
}


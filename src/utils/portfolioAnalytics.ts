import { OEM_TABS, VEHICLE_CATALOG } from '../data/vehicles';
import { OEMId, OemTierId, VehicleCategorySegment, VehicleModel } from '../types/automotive';
import { calculateProfitPool } from './calculations';

export interface OemPortfolioSummary {
  oemId: Exclude<OEMId, 'custom'>;
  oemName: string;
  shortCode: string;
  tier: Exclude<OemTierId, 'all' | 'custom'>;
  modelCount: number;
  evCount: number;
  hybridCount: number;
  iceCount: number;
  volumeWeightedEvSharePct: number;
  weightedAspLakhs: number;
  quarterlyVolume: number;
  quarterlyRevenueCr: number;
  quarterlyEbitdaCr: number;
  ebitdaMarginPct: number;
  avgLocalizationPct: number;
  entryPriceLakhs: number;
  topPriceLakhs: number;
  flagshipModelName: string;
  flagshipModelSlug: string;
}

export interface SegmentSummary {
  segment: VehicleCategorySegment;
  modelCount: number;
  oemCount: number;
  evCount: number;
  quarterlyVolume: number;
  quarterlyRevenueCr: number;
  quarterlyEbitdaCr: number;
  avgEbitdaMarginPct: number;
  minPriceLakhs: number;
  maxPriceLakhs: number;
  avgPriceLakhs: number;
  topModel: {
    id: string;
    slug: string;
    name: string;
    oemName: string;
    ebitdaCr: number;
  };
}

export interface PriceBandDensity {
  bandId: 'sub-10l' | '10l-20l' | '20l-45l' | '45l-1cr' | 'above-1cr';
  label: string;
  modelCount: number;
  evCount: number;
  quarterlyVolume: number;
  quarterlyEbitdaCr: number;
  avgMarginPct: number;
}

export interface StatePolicyRow {
  code: string;
  stateName: string;
  iceSub10RtoPct: number;
  iceMidRtoPct: number;
  iceLuxuryRtoPct: number;
  evRtoPct: number;
  roadTaxWaiverStatus: '100% Exempt' | 'Partial Waiver' | 'Standard Slab';
  policyNote: string;
}

export const STATE_POLICY_MATRIX: StatePolicyRow[] = [
  {
    code: 'MH',
    stateName: 'Maharashtra (Mumbai / Pune)',
    iceSub10RtoPct: 11.0,
    iceMidRtoPct: 12.0,
    iceLuxuryRtoPct: 13.0,
    evRtoPct: 0.0,
    roadTaxWaiverStatus: '100% Exempt',
    policyNote: 'Full EV road tax & registration waiver; 1% extra cess on luxury ICE >₹20L.',
  },
  {
    code: 'DL',
    stateName: 'Delhi NCR',
    iceSub10RtoPct: 7.0,
    iceMidRtoPct: 10.0,
    iceLuxuryRtoPct: 12.5,
    evRtoPct: 0.0,
    roadTaxWaiverStatus: '100% Exempt',
    policyNote: 'EV policy waives road tax across private BEV registrations.',
  },
  {
    code: 'KA',
    stateName: 'Karnataka (Bengaluru)',
    iceSub10RtoPct: 14.0,
    iceMidRtoPct: 17.0,
    iceLuxuryRtoPct: 18.0,
    evRtoPct: 4.0,
    roadTaxWaiverStatus: 'Partial Waiver',
    policyNote: 'Highest ICE RTO slabs nationally; 10% life tax applied on EVs above ₹25L threshold.',
  },
  {
    code: 'TN',
    stateName: 'Tamil Nadu (Chennai)',
    iceSub10RtoPct: 10.0,
    iceMidRtoPct: 15.0,
    iceLuxuryRtoPct: 18.0,
    evRtoPct: 0.0,
    roadTaxWaiverStatus: '100% Exempt',
    policyNote: '100% motor vehicle tax exemption extended for battery electric PVs through FY26.',
  },
  {
    code: 'GJ',
    stateName: 'Gujarat (Ahmedabad / Sanand)',
    iceSub10RtoPct: 6.0,
    iceMidRtoPct: 6.0,
    iceLuxuryRtoPct: 8.0,
    evRtoPct: 1.0,
    roadTaxWaiverStatus: 'Partial Waiver',
    policyNote: 'Lowest base ICE RTO among industrial states, keeping ICE-to-EV acquisition spread wide.',
  },
  {
    code: 'UP',
    stateName: 'Uttar Pradesh (Noida / Lucknow)',
    iceSub10RtoPct: 8.0,
    iceMidRtoPct: 10.0,
    iceLuxuryRtoPct: 11.0,
    evRtoPct: 0.0,
    roadTaxWaiverStatus: '100% Exempt',
    policyNote: '100% RTO exemption on locally manufactured & EV models plus Strong Hybrid waivers.',
  },
  {
    code: 'TS',
    stateName: 'Telangana (Hyderabad)',
    iceSub10RtoPct: 12.0,
    iceMidRtoPct: 14.0,
    iceLuxuryRtoPct: 17.0,
    evRtoPct: 0.0,
    roadTaxWaiverStatus: '100% Exempt',
    policyNote: 'Telangana EV & ESS policy grants full road tax and registration exemption.',
  },
  {
    code: 'HR',
    stateName: 'Haryana (Gurugram / Manesar)',
    iceSub10RtoPct: 8.0,
    iceMidRtoPct: 9.0,
    iceLuxuryRtoPct: 10.0,
    evRtoPct: 0.0,
    roadTaxWaiverStatus: '100% Exempt',
    policyNote: 'Competitive NCR registration rates with targeted BEV purchase subsidies.',
  },
  {
    code: 'KL',
    stateName: 'Kerala (Kochi / Trivandrum)',
    iceSub10RtoPct: 11.0,
    iceMidRtoPct: 15.0,
    iceLuxuryRtoPct: 21.0,
    evRtoPct: 5.0,
    roadTaxWaiverStatus: 'Standard Slab',
    policyNote: '21% luxury ICE slab creates one of India’s strongest EV on-road tax arbitrages.',
  },
  {
    code: 'RJ',
    stateName: 'Rajasthan (Jaipur)',
    iceSub10RtoPct: 8.0,
    iceMidRtoPct: 10.0,
    iceLuxuryRtoPct: 12.0,
    evRtoPct: 0.0,
    roadTaxWaiverStatus: '100% Exempt',
    policyNote: 'Full EV road tax exemption supporting entry-SUV and compact EV adoption.',
  },
];

export interface StateOnRoadComparison {
  code: string;
  stateName: string;
  effectiveRtoPct: number;
  rtoAmountLakhs: number;
  tcsLakhs: number;
  insuranceLakhs: number;
  onRoadPriceLakhs: number;
  roadTaxWaiverStatus: StatePolicyRow['roadTaxWaiverStatus'];
}

export function calculateStateComparisonForVehicle(
  vehicle: VehicleModel,
  exShowroomLakhs: number = vehicle.startingExShowroomLakhs
): StateOnRoadComparison[] {
  const isEv = vehicle.powertrain.toLowerCase().includes('bev') || vehicle.segment === 'Electric / EV';
  const tcsLakhs = exShowroomLakhs > 10 ? exShowroomLakhs * 0.01 : 0;
  const insuranceLakhs = exShowroomLakhs * (isEv ? 0.036 : 0.033);

  return STATE_POLICY_MATRIX.map((state) => {
    let effectiveRtoPct = state.evRtoPct;
    if (!isEv) {
      if (exShowroomLakhs < 10) effectiveRtoPct = state.iceSub10RtoPct;
      else if (exShowroomLakhs <= 20) effectiveRtoPct = state.iceMidRtoPct;
      else effectiveRtoPct = state.iceLuxuryRtoPct;
    } else if (state.code === 'KA' && exShowroomLakhs > 25) {
      effectiveRtoPct = 10.0;
    }
    const rtoAmountLakhs = Number((exShowroomLakhs * (effectiveRtoPct / 100)).toFixed(2));
    const onRoadPriceLakhs = Number(
      (exShowroomLakhs + rtoAmountLakhs + tcsLakhs + insuranceLakhs).toFixed(2)
    );
    return {
      code: state.code,
      stateName: state.stateName,
      effectiveRtoPct,
      rtoAmountLakhs,
      tcsLakhs: Number(tcsLakhs.toFixed(2)),
      insuranceLakhs: Number(insuranceLakhs.toFixed(2)),
      onRoadPriceLakhs,
      roadTaxWaiverStatus: state.roadTaxWaiverStatus,
    };
  });
}

export function computeOemPortfolioSummaries(
  catalog: VehicleModel[] = VEHICLE_CATALOG,
  tierFilter: OemTierId = 'all'
): OemPortfolioSummary[] {
  const validOems = OEM_TABS.filter(
    (o) =>
      o.id !== 'custom' &&
      o.tier !== 'custom' &&
      (tierFilter === 'all' || o.tier === tierFilter)
  );

  return validOems.map((oem) => {
    const models = catalog.filter((v) => v.oemId === oem.id);
    let quarterlyVolume = 0;
    let quarterlyRevenueCr = 0;
    let quarterlyEbitdaCr = 0;
    let evQuarterlyVol = 0;
    let aspWeightedSum = 0;
    let locSum = 0;
    let evCount = 0;
    let hybridCount = 0;
    let iceCount = 0;

    for (const m of models) {
      const pp = calculateProfitPool(m.profitPoolDefaults);
      quarterlyVolume += pp.quarterlyVolume;
      quarterlyRevenueCr += pp.quarterlyRevenueCr;
      quarterlyEbitdaCr += pp.ebitdaCr;
      aspWeightedSum += m.profitPoolDefaults.exFactoryAspLakhs * pp.quarterlyVolume;
      locSum += m.bomDefaults.localizationRatePct;

      const pt = m.powertrain.toLowerCase();
      if (pt.includes('bev') || m.segment === 'Electric / EV') {
        evCount += 1;
        evQuarterlyVol += pp.quarterlyVolume;
      } else if (pt.includes('hybrid') || pt.includes('plug-in')) {
        hybridCount += 1;
      } else {
        iceCount += 1;
      }
    }

    const sortedByPrice = [...models].sort(
      (a, b) => a.startingExShowroomLakhs - b.startingExShowroomLakhs
    );
    const entryModel = sortedByPrice[0];
    const flagshipModel = sortedByPrice[sortedByPrice.length - 1];

    return {
      oemId: oem.id as Exclude<OEMId, 'custom'>,
      oemName: oem.name,
      shortCode: oem.shortCode,
      tier: oem.tier as Exclude<OemTierId, 'all' | 'custom'>,
      modelCount: models.length,
      evCount,
      hybridCount,
      iceCount,
      volumeWeightedEvSharePct:
        quarterlyVolume > 0 ? Number(((evQuarterlyVol / quarterlyVolume) * 100).toFixed(1)) : 0,
      weightedAspLakhs:
        quarterlyVolume > 0 ? Number((aspWeightedSum / quarterlyVolume).toFixed(2)) : 0,
      quarterlyVolume,
      quarterlyRevenueCr: Number(quarterlyRevenueCr.toFixed(1)),
      quarterlyEbitdaCr: Number(quarterlyEbitdaCr.toFixed(1)),
      ebitdaMarginPct:
        quarterlyRevenueCr > 0
          ? Number(((quarterlyEbitdaCr / quarterlyRevenueCr) * 100).toFixed(1))
          : 0,
      avgLocalizationPct: models.length > 0 ? Number((locSum / models.length).toFixed(1)) : 0,
      entryPriceLakhs: entryModel ? entryModel.startingExShowroomLakhs : 0,
      topPriceLakhs: flagshipModel ? flagshipModel.startingExShowroomLakhs : 0,
      flagshipModelName: flagshipModel ? flagshipModel.name : '-',
      flagshipModelSlug: flagshipModel ? flagshipModel.slug : '',
    };
  });
}

const ORDERED_SEGMENTS: VehicleCategorySegment[] = [
  'Hatchback',
  'Sedan',
  'Micro & Compact SUV',
  'Mid-Size & Coupe SUV',
  '3-Row SUV & MPV',
  'Electric / EV',
];

export function computeSegmentSummaries(catalog: VehicleModel[] = VEHICLE_CATALOG): SegmentSummary[] {
  return ORDERED_SEGMENTS.map((segment) => {
    const models = catalog.filter((v) => v.segment === segment);
    const oems = new Set(models.map((m) => m.oemId));
    let quarterlyVolume = 0;
    let quarterlyRevenueCr = 0;
    let quarterlyEbitdaCr = 0;
    let priceSum = 0;
    let evCount = 0;
    let minPrice = Number.POSITIVE_INFINITY;
    let maxPrice = 0;
    let topModel = {
      id: '',
      slug: '',
      name: '-',
      oemName: '-',
      ebitdaCr: Number.NEGATIVE_INFINITY,
    };

    for (const m of models) {
      const pp = calculateProfitPool(m.profitPoolDefaults);
      quarterlyVolume += pp.quarterlyVolume;
      quarterlyRevenueCr += pp.quarterlyRevenueCr;
      quarterlyEbitdaCr += pp.ebitdaCr;
      priceSum += m.startingExShowroomLakhs;
      if (m.startingExShowroomLakhs < minPrice) minPrice = m.startingExShowroomLakhs;
      if (m.startingExShowroomLakhs > maxPrice) maxPrice = m.startingExShowroomLakhs;
      if (m.powertrain.toLowerCase().includes('bev') || m.segment === 'Electric / EV') {
        evCount += 1;
      }
      if (pp.ebitdaCr > topModel.ebitdaCr) {
        topModel = {
          id: m.id,
          slug: m.slug,
          name: m.name,
          oemName: m.oemName,
          ebitdaCr: Number(pp.ebitdaCr.toFixed(1)),
        };
      }
    }

    return {
      segment,
      modelCount: models.length,
      oemCount: oems.size,
      evCount,
      quarterlyVolume,
      quarterlyRevenueCr: Number(quarterlyRevenueCr.toFixed(1)),
      quarterlyEbitdaCr: Number(quarterlyEbitdaCr.toFixed(1)),
      avgEbitdaMarginPct:
        quarterlyRevenueCr > 0
          ? Number(((quarterlyEbitdaCr / quarterlyRevenueCr) * 100).toFixed(1))
          : 0,
      minPriceLakhs: Number.isFinite(minPrice) ? minPrice : 0,
      maxPriceLakhs: maxPrice,
      avgPriceLakhs: models.length > 0 ? Number((priceSum / models.length).toFixed(2)) : 0,
      topModel,
    };
  });
}

export function computePriceBandDensity(catalog: VehicleModel[] = VEHICLE_CATALOG): PriceBandDensity[] {
  const bands: Array<{
    bandId: PriceBandDensity['bandId'];
    label: string;
    match: (priceLakhs: number) => boolean;
  }> = [
    { bandId: 'sub-10l', label: 'Under ₹10L', match: (p) => p < 10 },
    { bandId: '10l-20l', label: '₹10L – ₹20L', match: (p) => p >= 10 && p < 20 },
    { bandId: '20l-45l', label: '₹20L – ₹45L', match: (p) => p >= 20 && p < 45 },
    { bandId: '45l-1cr', label: '₹45L – ₹1 Cr', match: (p) => p >= 45 && p < 100 },
    { bandId: 'above-1cr', label: 'Above ₹1 Cr', match: (p) => p >= 100 },
  ];

  return bands.map((band) => {
    const models = catalog.filter((v) => band.match(v.startingExShowroomLakhs));
    let quarterlyVolume = 0;
    let quarterlyRevenueCr = 0;
    let quarterlyEbitdaCr = 0;
    let evCount = 0;

    for (const m of models) {
      const pp = calculateProfitPool(m.profitPoolDefaults);
      quarterlyVolume += pp.quarterlyVolume;
      quarterlyRevenueCr += pp.quarterlyRevenueCr;
      quarterlyEbitdaCr += pp.ebitdaCr;
      if (m.powertrain.toLowerCase().includes('bev') || m.segment === 'Electric / EV') {
        evCount += 1;
      }
    }

    return {
      bandId: band.bandId,
      label: band.label,
      modelCount: models.length,
      evCount,
      quarterlyVolume,
      quarterlyEbitdaCr: Number(quarterlyEbitdaCr.toFixed(1)),
      avgMarginPct:
        quarterlyRevenueCr > 0
          ? Number(((quarterlyEbitdaCr / quarterlyRevenueCr) * 100).toFixed(1))
          : 0,
    };
  });
}

export const CUSTOMS_DUTY_REGIMES = [
  {
    regime: 'Localized Domestic Mfg (>60% DVA)',
    dutyPct: '0% Basic Customs (Localized Sub-Assemblies)',
    pliStatus: 'Eligible for 13%–18% PLI AAT Payout',
    exampleOems: 'Maruti Suzuki, Tata Motors, Mahindra, Hyundai, Kia',
  },
  {
    regime: 'SKD / CKD Kit Assembly (India Plant)',
    dutyPct: '15% – 35% Customs Duty',
    pliStatus: 'Non-PLI unless 50% DVA met within phased timeline',
    exampleOems: 'Škoda, Volkswagen, BMW, Mercedes-Benz, Jeep',
  },
  {
    regime: 'CBU Import (< $40,000 CIF)',
    dutyPct: '70% Customs Duty (77% w/ SWS)',
    pliStatus: 'Excluded from PLI; High Price-Elasticity Drag',
    exampleOems: 'Entry Global Specialty Imports',
  },
  {
    regime: 'CBU Import (>= $40,000 CIF) / EV Scheme',
    dutyPct: '100% Standard / 15% Concessional EV Scheme (₹4,150 Cr Capex)',
    pliStatus: 'Concessional 15% duty capped at 8,000 EVs/yr w/ 3-yr localization',
    exampleOems: 'BYD Seal, VinFast VF7/VF8, Luxury CBU Flagships',
  },
];

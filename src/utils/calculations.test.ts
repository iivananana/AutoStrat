import test from 'node:test';
import assert from 'node:assert/strict';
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
  generateExecutiveBriefing,
  getInitialSimulationState,
} from './calculations';

test('vehicle catalog contains all 177 requested 2026 Indian models across 19 OEMs', () => {
  assert.equal(VEHICLE_CATALOG.length, 177);
  const byOem = (oem: string) => VEHICLE_CATALOG.filter((v) => v.oemId === oem).length;
  // Core Volume Leaders (6) = 77
  assert.equal(byOem('maruti'), 16);
  assert.equal(byOem('hyundai'), 12);
  assert.equal(byOem('tata'), 15);
  assert.equal(byOem('mahindra'), 11);
  assert.equal(byOem('toyota'), 13);
  assert.equal(byOem('mg'), 10);
  // Global & Challenger OEMs (7) = 40
  assert.equal(byOem('kia'), 11);
  assert.equal(byOem('honda'), 5);
  assert.equal(byOem('skoda'), 7);
  assert.equal(byOem('renault'), 3);
  assert.equal(byOem('nissan'), 4);
  assert.equal(byOem('volkswagen'), 5);
  assert.equal(byOem('citroen'), 5);
  // EV & Luxury OEMs (6) = 60
  assert.equal(byOem('vinfast'), 4);
  assert.equal(byOem('byd'), 4);
  assert.equal(byOem('jeep'), 4);
  assert.equal(byOem('bmw'), 18);
  assert.equal(byOem('mercedes'), 18);
  assert.equal(byOem('audi'), 12);
});

test('low-volume luxury CBU and Challenger models compute valid profit pool & BOM economics', () => {
  const lc300 = VEHICLE_CATALOG.find((v) => v.id === 'toyota-lc300')!;
  const res = calculateProfitPool(lc300.profitPoolDefaults);
  assert.equal(res.quarterlyVolume, lc300.profitPoolDefaults.monthlyVolume * 3);
  assert.ok(res.quarterlyRevenueCr > 150);

  const bmw7 = VEHICLE_CATALOG.find((v) => v.id === 'bmw-7-series')!;
  const bmw7Profit = calculateProfitPool(bmw7.profitPoolDefaults);
  assert.ok(bmw7Profit.ebitdaCr > 0);
  assert.ok(bmw7.bomDefaults.importDutyPct >= 25);

  const seltos = VEHICLE_CATALOG.find((v) => v.id === 'kia-seltos')!;
  const seltosBench = calculateCompetitiveBenchmark(seltos, VEHICLE_CATALOG, seltos.competitiveDefaults);
  assert.equal(seltosBench.rivalPoints.length, 3);
});

test('profit-pool engine computes accurate quarterly revenue, EBITDA, and 5x5 sensitivity matrix', () => {
  const creta = VEHICLE_CATALOG.find((v) => v.id === 'hyundai-creta')!;
  const res = calculateProfitPool(creta.profitPoolDefaults);

  assert.equal(res.quarterlyVolume, 15800 * 3);
  assert.ok(res.quarterlyRevenueCr > 500);
  assert.ok(res.ebitdaCr > 0);
  assert.ok(res.ebitdaMarginPct > 5);
  assert.equal(res.chartSeries.length, 7);
  assert.equal(res.sensitivityMatrix.aspHeaders.length, 5);
  assert.equal(res.sensitivityMatrix.rows.length, 5);

  const center = res.sensitivityMatrix.rows[2].cells[2];
  assert.equal(center.isBaseline, true);
  assert.ok(
    res.sensitivityMatrix.rows[4].cells[4].ebitdaCr > res.sensitivityMatrix.rows[0].cells[0].ebitdaCr
  );
});

test('BOM teardown optimizer ranks subsystems and calculates localization/cluster savings', () => {
  const be6 = VEHICLE_CATALOG.find((v) => v.id === 'mahindra-be6')!;
  const baseline = calculateBomOptimization(be6, be6.bomDefaults);
  assert.equal(baseline.rankedSubsystems.length, 6);
  assert.equal(baseline.rankedSubsystems[0].id, 'powertrain');
  assert.equal(baseline.waterfallSeries.length, 5);

  const localized = calculateBomOptimization(be6, {
    ...be6.bomDefaults,
    localizationRatePct: 85,
    importDutyPct: 7.5,
    clusterId: 'chennai-oragadam',
  });
  assert.ok(localized.targetShouldCostInr < baseline.targetShouldCostInr);
  assert.ok(localized.netVaveSavingsInr > 0);
});

test('powertrain TCO simulator enforces 50% DVA threshold for PLI eligibility', () => {
  const nexon = VEHICLE_CATALOG.find((v) => v.id === 'tata-nexon')!;
  const withPli = calculatePowertrainTco(nexon, {
    ...nexon.tcoDefaults,
    dvaPct: 60,
    pliActive: true,
  });
  assert.equal(withPli.pliEligible, true);
  assert.ok(withPli.pliRatePct >= 13 && withPli.pliRatePct <= 18);

  const ineligible = calculatePowertrainTco(nexon, {
    ...nexon.tcoDefaults,
    dvaPct: 42,
    pliActive: true,
  });
  assert.equal(ineligible.pliEligible, false);
  assert.equal(ineligible.pliRatePct, 0);
  assert.ok(withPli.marginComparison[2].marginWithPliPct > ineligible.marginComparison[2].marginWithPliPct);
});

test('plant utilization & export arbitrage increases EBITDA when export premium rises', () => {
  const fronx = VEHICLE_CATALOG.find((v) => v.id === 'maruti-fronx')!;
  const base = calculatePlantArbitrage(fronx, fronx.plantDefaults);
  const boosted = calculatePlantArbitrage(fronx, {
    ...fronx.plantDefaults,
    exportPremiumPct: 22,
  });
  assert.ok(boosted.exportEbitdaCr > base.exportEbitdaCr);
  assert.ok(boosted.totalEbitdaCr > base.totalEbitdaCr);
});

test('dealer inventory stress test increases working capital lock and compresses net margin as stock days rise', () => {
  const harrier = VEHICLE_CATALOG.find((v) => v.id === 'tata-harrier')!;
  const lean = calculateDealerStress(harrier, {
    ...harrier.dealerDefaults,
    dealerStockDays: 18,
    yearEndVinDiscountPct: 1.0,
  });
  const stressed = calculateDealerStress(harrier, {
    ...harrier.dealerDefaults,
    dealerStockDays: 55,
    yearEndVinDiscountPct: 4.5,
  });
  assert.ok(stressed.workingCapitalLockedCr > lean.workingCapitalLockedCr);
  assert.ok(stressed.netDealerMarginPct < lean.netDealerMarginPct);
  assert.equal(stressed.fadaNormDays, 21);
});

test('variant mix optimizer shifts weighted ASP and gross margin upward as top trim share rises', () => {
  const creta = VEHICLE_CATALOG.find((v) => v.id === 'hyundai-creta')!;
  const baseMix = calculateVariantMix(creta, {
    baseTrimSharePct: 60,
    midTrimSharePct: 30,
    topTrimSharePct: 10,
    sunroofAdasPackTakeRatePct: 15,
    connectedTechAttachPct: 25,
  });
  const topRichMix = calculateVariantMix(creta, {
    baseTrimSharePct: 15,
    midTrimSharePct: 35,
    topTrimSharePct: 50,
    sunroofAdasPackTakeRatePct: 65,
    connectedTechAttachPct: 75,
  });
  assert.ok(topRichMix.weightedExShowroomLakhs > baseMix.weightedExShowroomLakhs);
  assert.ok(topRichMix.weightedGrossMarginPct > baseMix.weightedGrossMarginPct);
  assert.ok(topRichMix.monthlyContributionLiftCr > baseMix.monthlyContributionLiftCr);
  assert.equal(topRichMix.trimBreakdown.length, 3);
});

test('CAFE-III simulator eliminates statutory CO2 penalty when EV fleet mix rises', () => {
  const creta = VEHICLE_CATALOG.find((v) => v.id === 'hyundai-creta')!;
  const iceHeavy = calculateCafeCompliance(creta, {
    ...creta.cafeDefaults,
    iceSharePct: 92,
    hybridSharePct: 6,
    bevSharePct: 2,
  });
  const electrified = calculateCafeCompliance(creta, {
    ...creta.cafeDefaults,
    iceSharePct: 45,
    hybridSharePct: 25,
    bevSharePct: 30,
  });
  assert.ok(iceHeavy.weightedFleetCo2Gkm > electrified.weightedFleetCo2Gkm);
  assert.equal(electrified.isCreditSurplus, true);
  assert.equal(electrified.trajectorySeries.length, 5);
});

test('on-road financing & residual calculator computes accurate EMI and Year-5 equity', () => {
  const fortuner = VEHICLE_CATALOG.find((v) => v.id === 'toyota-fortuner')!;
  const cashDownHigh = calculateOnRoadFinancing(fortuner, {
    ...fortuner.onRoadDefaults,
    downPaymentPct: 40,
    loanTenureMonths: 48,
  });
  const cashDownLow = calculateOnRoadFinancing(fortuner, {
    ...fortuner.onRoadDefaults,
    downPaymentPct: 15,
    loanTenureMonths: 72,
  });
  assert.ok(cashDownLow.loanPrincipalLakhs > cashDownHigh.loanPrincipalLakhs);
  assert.ok(cashDownLow.totalInterestPayableLakhs > cashDownHigh.totalInterestPayableLakhs);
  assert.equal(cashDownHigh.depreciationCurve.length, 6);
  assert.ok(cashDownHigh.fiveYearResidualLakhs > 10);
});

test('Chapter 09 competitive benchmarking matches 3 segment rivals and boosts win rate with brand equity', () => {
  const creta = VEHICLE_CATALOG.find((v) => v.id === 'hyundai-creta')!;
  const lowBuf = calculateCompetitiveBenchmark(creta, VEHICLE_CATALOG, {
    ...creta.competitiveDefaults,
    brandEquityBufferPct: -2,
  });
  const highBuf = calculateCompetitiveBenchmark(creta, VEHICLE_CATALOG, {
    ...creta.competitiveDefaults,
    brandEquityBufferPct: 10,
  });
  assert.equal(lowBuf.rivalPoints.length, 3);
  assert.equal(lowBuf.scatterSeries.length, 4);
  assert.ok(highBuf.winRateProbabilityPct > lowBuf.winRateProbabilityPct);
});

test('Chapter 10 portfolio cannibalization compresses net conquest volume when price bands overlap', () => {
  const curvv = VEHICLE_CATALOG.find((v) => v.id === 'tata-curvv')!;
  const tightOverlap = calculateCannibalization(curvv, {
    lowerSegmentTopTrimLakhs: 10.5,
    higherSegmentBaseMidLakhs: 10.2,
    priceOverlapWindowLakhs: 2.0,
    crossShopSubstitutionPct: 45,
  });
  const wideGap = calculateCannibalization(curvv, {
    lowerSegmentTopTrimLakhs: 9.0,
    higherSegmentBaseMidLakhs: 12.2,
    priceOverlapWindowLakhs: 2.0,
    crossShopSubstitutionPct: 45,
  });
  assert.ok(tightOverlap.internalCannibalizedUnits > wideGap.internalCannibalizedUnits);
  assert.ok(wideGap.netNewConquestUnits > tightOverlap.netNewConquestUnits);
  assert.equal(tightOverlap.volumeDecompositionSeries.length, 4);
});

test('Chapter 11 BaaS model produces 60-month cumulative crossover curve and OEM payback months', () => {
  const windsor = VEHICLE_CATALOG.find((v) => v.id === 'mg-windsor-ev')!;
  const res = calculateBaasModel(windsor, {
    upfrontChassisLakhs: 10.5,
    batterySubscriptionInrKm: 3.9,
    minMonthlyAssuredKm: 1500,
    monthlyCustomerRunningKm: 2200,
    oemBatteryCostOfCapitalPct: 9.5,
  });
  assert.equal(res.crossoverCurve.length, 11);
  assert.ok(res.showroomConversionLiftPct > 10);
  assert.ok(res.oemBatteryAssetPaybackMonths >= 12 && res.oemBatteryAssetPaybackMonths <= 120);
  assert.ok(res.crossoverMonth !== null && res.crossoverMonth <= 60);

  const lowUsage = calculateBaasModel(windsor, {
    upfrontChassisLakhs: 10.5,
    batterySubscriptionInrKm: 3.9,
    minMonthlyAssuredKm: 1000,
    monthlyCustomerRunningKm: 1000,
    oemBatteryCostOfCapitalPct: 9.5,
  });
  assert.equal(lowUsage.crossoverMonth, null);
});

test('Chapter 12 price elasticity expands projected units under elastic price reductions', () => {
  const baleno = VEHICLE_CATALOG.find((v) => v.id === 'maruti-baleno')!;
  const cut = calculatePriceElasticity(baleno, {
    exShowroomPriceChangePct: -3,
    cashFestiveDiscountInr: 35000,
    exchangeLoyaltyBonusInr: 15000,
    bundleInsuranceWarrantyCostInr: 10000,
    priceElasticityCoeff: -1.8,
  });
  const hike = calculatePriceElasticity(baleno, {
    exShowroomPriceChangePct: 4,
    cashFestiveDiscountInr: 0,
    exchangeLoyaltyBonusInr: 0,
    bundleInsuranceWarrantyCostInr: 0,
    priceElasticityCoeff: -1.8,
  });
  assert.ok(cut.projectedMonthlyUnits > hike.projectedMonthlyUnits);
  assert.equal(cut.tradeoffCurve.length, 7);
});

test('Chapter 13 metro vs Tier-2/3 network expansion lowers payback months with lean rural outlets', () => {
  const punch = VEHICLE_CATALOG.find((v) => v.id === 'tata-punch')!;
  const metroHeavy = calculateNetworkExpansion(punch, {
    ...punch.networkDefaults,
    metroSalesSplitPct: 78,
  });
  const ruralHeavy = calculateNetworkExpansion(punch, {
    ...punch.networkDefaults,
    metroSalesSplitPct: 26,
  });
  assert.ok(ruralHeavy.blendedOutletCapexLakhs < metroHeavy.blendedOutletCapexLakhs);
  assert.ok(ruralHeavy.blendedPaybackMonths < metroHeavy.blendedPaybackMonths);
  assert.equal(ruralHeavy.regionalMixSeries.length, 3);
});

test('Chapter 14 launch funnel increases cancellation revenue loss as delivery waiting weeks rise', () => {
  const tharRoxx = VEHICLE_CATALOG.find((v) => v.id === 'mahindra-thar-roxx')!;
  const fastDelivery = calculateLaunchFunnel(tharRoxx, {
    ...tharRoxx.funnelDefaults,
    deliveryWaitingWeeks: 3,
  });
  const longWait = calculateLaunchFunnel(tharRoxx, {
    ...tharRoxx.funnelDefaults,
    deliveryWaitingWeeks: 20,
  });
  assert.ok(longWait.cancelledUnits > fastDelivery.cancelledUnits);
  assert.ok(longWait.netCacPerDeliveredCarInr > fastDelivery.netCacPerDeliveredCarInr);
  assert.equal(longWait.funnelStages.length, 4);
});

test('Chapter 15 retail vs fleet channel mix penalizes realization and resale health as fleet share rises', () => {
  const dzire = VEHICLE_CATALOG.find((v) => v.id === 'maruti-dzire')!;
  const retailFocused = calculateChannelMix(dzire, {
    privateRetailSharePct: 86,
    corporateLeaseSubSharePct: 10,
    fleetGovtTenderSharePct: 4,
    bulkFleetDiscountPct: 10,
    secondaryResaleDragPct: 4,
  });
  const fleetHeavy = calculateChannelMix(dzire, {
    privateRetailSharePct: 35,
    corporateLeaseSubSharePct: 20,
    fleetGovtTenderSharePct: 45,
    bulkFleetDiscountPct: 10,
    secondaryResaleDragPct: 4,
  });
  assert.ok(retailFocused.blendedRealizationLakhs > fleetHeavy.blendedRealizationLakhs);
  assert.ok(retailFocused.brandResaleHealthIndex > fleetHeavy.brandResaleHealthIndex);
  assert.equal(fleetHeavy.channelBreakdown.length, 3);
});

test('Chapter 16 aftersales LTV compounds 7-year lifecycle margin above front-end vehicle margin', () => {
  const creta = VEHICLE_CATALOG.find((v) => v.id === 'hyundai-creta')!;
  const res = calculateAftersalesLtv(creta, creta.aftersalesDefaults);
  assert.ok(res.backEndLifecycleMarginInr > 0);
  assert.ok(res.totalSevenYearProfitPerCustomerInr > res.frontEndVehicleMarginInr);
  assert.equal(Number((res.frontEndSharePct + res.backEndSharePct).toFixed(1)), 100);
  assert.equal(res.ltvWaterfallSeries.length, 7);
});

test('executive briefing generator produces 2 non-empty observations for all 16 workspaces', () => {
  const creta = VEHICLE_CATALOG[0];
  const state = getInitialSimulationState(creta);
  const workspaces = [
    'profit-pool',
    'variant-mix',
    'bom-teardown',
    'powertrain-tco',
    'cafe-compliance',
    'plant-arbitrage',
    'dealer-stress',
    'on-road-financing',
    'competitive-benchmark',
    'cannibalization',
    'baas-model',
    'price-elasticity',
    'network-expansion',
    'launch-funnel',
    'channel-mix',
    'aftersales-ltv',
  ] as const;

  for (const ws of workspaces) {
    const [o1, o2] = generateExecutiveBriefing(ws, creta, state);
    assert.ok(o1.length > 25, `Short obs 1 for ${ws}`);
    assert.ok(o2.length > 25, `Short obs 2 for ${ws}`);
  }
});

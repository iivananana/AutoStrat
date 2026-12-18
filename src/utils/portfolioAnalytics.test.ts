import test from 'node:test';
import assert from 'node:assert/strict';
import { VEHICLE_CATALOG } from '../data/vehicles';
import {
  calculateStateComparisonForVehicle,
  computeOemPortfolioSummaries,
  computePriceBandDensity,
  computeSegmentSummaries,
  STATE_POLICY_MATRIX,
} from './portfolioAnalytics';

test('computeOemPortfolioSummaries returns all 19 real OEMs summing to full 177-model catalog', () => {
  const allOems = computeOemPortfolioSummaries(VEHICLE_CATALOG, 'all');
  assert.equal(allOems.length, 19);

  const totalModels = allOems.reduce((sum, item) => sum + item.modelCount, 0);
  assert.equal(totalModels, VEHICLE_CATALOG.length);

  for (const row of allOems) {
    assert.ok(row.modelCount > 0, `${row.oemName} should have >=1 model`);
    assert.ok(row.quarterlyRevenueCr > 0);
    assert.equal(row.evCount + row.hybridCount + row.iceCount, row.modelCount);
  }
});

test('computeOemPortfolioSummaries filters cleanly by core, challenger, and luxury tiers', () => {
  const core = computeOemPortfolioSummaries(VEHICLE_CATALOG, 'core');
  const challenger = computeOemPortfolioSummaries(VEHICLE_CATALOG, 'challenger');
  const luxury = computeOemPortfolioSummaries(VEHICLE_CATALOG, 'luxury');

  assert.equal(core.length, 6);
  assert.equal(challenger.length, 7);
  assert.equal(luxury.length, 6);
});

test('computeSegmentSummaries & computePriceBandDensity preserve full catalog count', () => {
  const segments = computeSegmentSummaries(VEHICLE_CATALOG);
  assert.equal(segments.length, 6);
  const segCount = segments.reduce((sum, s) => sum + s.modelCount, 0);
  assert.equal(segCount, VEHICLE_CATALOG.length);

  const bands = computePriceBandDensity(VEHICLE_CATALOG);
  assert.equal(bands.length, 5);
  const bandCount = bands.reduce((sum, b) => sum + b.modelCount, 0);
  assert.equal(bandCount, VEHICLE_CATALOG.length);
});

test('calculateStateComparisonForVehicle rewards BEVs with lower RTO than ICE peers in exemption states', () => {
  const iceModel = VEHICLE_CATALOG.find((v) => v.id === 'hyundai-creta')!;
  const bevModel = VEHICLE_CATALOG.find((v) => v.id === 'mahindra-be6')!;

  const iceRows = calculateStateComparisonForVehicle(iceModel, 18.0);
  const bevRows = calculateStateComparisonForVehicle(bevModel, 18.0);

  assert.equal(iceRows.length, STATE_POLICY_MATRIX.length);
  assert.equal(bevRows.length, STATE_POLICY_MATRIX.length);

  const mhIce = iceRows.find((r) => r.code === 'MH')!;
  const mhBev = bevRows.find((r) => r.code === 'MH')!;
  assert.equal(mhBev.rtoAmountLakhs, 0);
  assert.ok(mhIce.onRoadPriceLakhs > mhBev.onRoadPriceLakhs);
});

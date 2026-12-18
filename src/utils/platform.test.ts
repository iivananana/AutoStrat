import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { ASSET_SUMMARY, HERO_ASSETS, VEHICLE_ASSET_MANIFEST } from '../data/assetManifest';
import { getVehicleBySlug, VEHICLE_CATALOG } from '../data/vehicles';
import { formatCrores, formatInrCompact, formatInrExact, formatLakhs } from '../lib/format';

test('all 177 vehicles have unique slugs aligned with assetManifest and existing local files', () => {
  const seen = new Set<string>();
  const seenPrimaryPaths = new Set<string>();
  let acquired = 0;
  let fallback = 0;
  let angleCount = 0;

  for (const v of VEHICLE_CATALOG) {
    assert.ok(v.slug && v.slug.length > 1, `Missing slug for ${v.id}`);
    assert.equal(seen.has(v.slug), false, `Duplicate slug ${v.slug}`);
    seen.add(v.slug);

    assert.equal(getVehicleBySlug(v.slug)?.id, v.id);

    const rec = VEHICLE_ASSET_MANIFEST[v.slug];
    assert.ok(rec, `Missing manifest entry for ${v.slug}`);
    if (rec.status === 'acquired') {
      acquired += 1;
      assert.ok(rec.localPath, `Missing localPath for ${v.slug}`);
      assert.equal(seenPrimaryPaths.has(rec.localPath), false, `Duplicate primary asset ${rec.localPath}`);
      seenPrimaryPaths.add(rec.localPath);
      const diskPath = resolve(process.cwd(), 'public', rec.localPath.replace(/^\//, ''));
      assert.equal(existsSync(diskPath), true, `Missing disk asset ${diskPath}`);

      for (const ang of rec.angles) {
        angleCount += 1;
        const angDiskPath = resolve(process.cwd(), 'public', ang.localPath.replace(/^\//, ''));
        assert.equal(existsSync(angDiskPath), true, `Missing angle disk asset ${angDiskPath}`);
      }
    } else {
      fallback += 1;
      assert.equal(rec.status, 'unavailable-fallback');
    }
  }

  assert.equal(seen.size, 177);
  assert.equal(acquired, ASSET_SUMMARY.acquiredCount);
  assert.equal(fallback, ASSET_SUMMARY.fallbackCount);
  assert.equal(angleCount, ASSET_SUMMARY.totalAngleAssets);
  assert.equal(acquired + fallback, 177);
});

test('all hero assets and audio cue files exist in public/', () => {
  for (const hero of HERO_ASSETS) {
    const diskPath = resolve(process.cwd(), 'public', hero.localPath.replace(/^\//, ''));
    assert.equal(existsSync(diskPath), true, `Missing hero image ${diskPath}`);
  }
  const cues = ['activate', 'tick', 'confirm', 'ready', 'complete', 'warn'];
  for (const cue of cues) {
    const diskPath = resolve(process.cwd(), 'public', 'audio', `${cue}.wav`);
    assert.equal(existsSync(diskPath), true, `Missing audio cue ${diskPath}`);
  }
});

test('formatting helpers switch accurately between Indian and International modes', () => {
  assert.equal(formatCrores(125.4, 'indian'), '₹125.4 Cr');
  assert.equal(formatCrores(125.4, 'international'), '₹1,254.0M');

  assert.equal(formatLakhs(14.5, 'indian'), '₹14.50L');
  assert.equal(formatLakhs(14.5, 'international'), '₹1,450.0K');

  assert.equal(formatInrExact(845000, 'indian'), '₹8,45,000');
  assert.equal(formatInrExact(845000, 'international'), '₹845,000');

  assert.equal(formatInrCompact(1250000, 'indian'), '₹12.50L');
  assert.equal(formatInrCompact(1250000, 'international'), '₹1.25M');
});

test('demo analyst credentials validate strictly and seed 4 strategy scenarios', async () => {
  const { listDemoScenarios, validateDemoCredentials } = await import('../lib/demoAuth');
  assert.equal(validateDemoCredentials('ivan@autostart', 'autoivan11'), true);
  assert.equal(validateDemoCredentials('IVAN@AUTOSTART', 'autoivan11'), true);
  assert.equal(validateDemoCredentials('ivan@autostart', 'wrongpass'), false);
  assert.equal(validateDemoCredentials('other@firm.com', 'autoivan11'), false);

  const seeded = listDemoScenarios();
  assert.equal(seeded.length, 4);
  for (const s of seeded) {
    assert.ok(s.vehicleId && s.simState && Number.isFinite(s.summaryEbitdaCr));
  }
});

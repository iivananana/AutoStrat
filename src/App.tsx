import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { ActiveVehicleHeader } from './components/ActiveVehicleHeader';
import { AppShell } from './components/AppShell';
import { CommandPalette } from './components/CommandPalette';
import { ExecutiveBriefingBar } from './components/ExecutiveBriefingBar';
import { LoadingCurtain } from './components/LoadingCurtain';
import { OemSelectorStrip } from './components/OemSelectorStrip';
import { SaveScenarioModal } from './components/SaveScenarioModal';
import { AftersalesLtvWorkspace } from './components/workspaces/AftersalesLtvWorkspace';
import { BaasModelWorkspace } from './components/workspaces/BaasModelWorkspace';
import { BomTeardownWorkspace } from './components/workspaces/BomTeardownWorkspace';
import { CafeComplianceWorkspace } from './components/workspaces/CafeComplianceWorkspace';
import { CannibalizationWorkspace } from './components/workspaces/CannibalizationWorkspace';
import { ChannelMixWorkspace } from './components/workspaces/ChannelMixWorkspace';
import { CompetitiveBenchmarkWorkspace } from './components/workspaces/CompetitiveBenchmarkWorkspace';
import { DealerStressWorkspace } from './components/workspaces/DealerStressWorkspace';
import { LaunchFunnelWorkspace } from './components/workspaces/LaunchFunnelWorkspace';
import { NetworkExpansionWorkspace } from './components/workspaces/NetworkExpansionWorkspace';
import { OnRoadFinancingWorkspace } from './components/workspaces/OnRoadFinancingWorkspace';
import { PlantArbitrageWorkspace } from './components/workspaces/PlantArbitrageWorkspace';
import { PowertrainTcoWorkspace } from './components/workspaces/PowertrainTcoWorkspace';
import { PriceElasticityWorkspace } from './components/workspaces/PriceElasticityWorkspace';
import { ProfitPoolWorkspace } from './components/workspaces/ProfitPoolWorkspace';
import { VariantMixWorkspace } from './components/workspaces/VariantMixWorkspace';
import { useAuth } from './contexts/AuthContext';
import { usePreferences } from './contexts/PreferencesContext';
import { createCustomVehicle, OEM_TABS, VEHICLE_CATALOG } from './data/vehicles';
import { SavedScenarioRecord } from './lib/firebase';
import { navigate, usePathname } from './lib/router';
import { soundEngine } from './lib/sound';
import { AuthPages } from './pages/AuthPages';
import { BenchmarkingPage } from './pages/BenchmarkingPage';
import { LandingPage } from './pages/LandingPage';
import { MarketSegmentsPage } from './pages/MarketSegmentsPage';
import { OemMatrixPage } from './pages/OemMatrixPage';
import { OverviewPage } from './pages/OverviewPage';
import { RegulatoryRadarPage } from './pages/RegulatoryRadarPage';
import { ReportsPage } from './pages/ReportsPage';
import { ScenariosPage } from './pages/ScenariosPage';
import { SettingsPage } from './pages/SettingsPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { VehiclesDirectoryPage } from './pages/VehiclesDirectoryPage';
import {
  OEMId,
  OemTierId,
  SegmentFilterId,
  SimulationState,
  VehicleModel,
  WorkspaceId,
} from './types/automotive';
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
} from './utils/calculations';

const ROUTE_TO_WORKSPACE: Record<string, { id: WorkspaceId; title: string; subtitle: string }> = {
  '/app/unit-economics': {
    id: 'profit-pool',
    title: 'Profit-Pool & Unit Economics Engine',
    subtitle: 'Volume, ASP, discounting & 5x5 EBITDA sensitivity',
  },
  '/app/variant-mix': {
    id: 'variant-mix',
    title: 'Variant Mix & Feature-Margin Optimizer',
    subtitle: 'Entry/Mid/Top trim mix, ADAS & sunroof packs & bps lift',
  },
  '/app/bom': {
    id: 'bom-teardown',
    title: 'Vehicle BOM, Teardown & Sourcing Optimizer',
    subtitle: '6-subsystem allocation, localization & Tier-1 clusters',
  },
  '/app/powertrain': {
    id: 'powertrain-tco',
    title: 'Powertrain TCO & PLI Policy Simulator',
    subtitle: 'ICE vs. Strong Hybrid vs. BEV parity & 13–18% PLI',
  },
  '/app/cafe-compliance': {
    id: 'cafe-compliance',
    title: 'CAFE-III & Carbon Credit Compliance Simulator',
    subtitle: 'Fleet weight-adjusted CO2 targets, EV super-credits & penalties',
  },
  '/app/manufacturing': {
    id: 'plant-arbitrage',
    title: 'Plant Utilization & Export Arbitrage',
    subtitle: 'Capacity absorption, export FOB premium & commodities',
  },
  '/app/dealer-economics': {
    id: 'dealer-stress',
    title: 'Dealer Inventory & Working Capital Stress Test',
    subtitle: 'FADA 21-day norm, floorplan burn & VIN margin erosion',
  },
  '/app/on-road-financing': {
    id: 'on-road-financing',
    title: 'On-Road, Financing & 5-Year Residual Calculator',
    subtitle: 'State RTO, monthly EMI, depreciation curve & buyer equity',
  },
  '/app/competitive-benchmark': {
    id: 'competitive-benchmark',
    title: 'Competitive Benchmarking & Price-Value Matrix',
    subtitle: 'White-space pricing and feature parity decide cross-shopped showroom conversions',
  },
  '/app/cannibalization': {
    id: 'cannibalization',
    title: 'Portfolio Cannibalization & Price-Ladder Overlap',
    subtitle: 'Overlapping top-trim and entry-SUV price bands shift margin internally without adding net volume',
  },
  '/app/baas': {
    id: 'baas-model',
    title: 'Battery-as-a-Service (BaaS) vs. Outright EV Model',
    subtitle: 'Decoupling battery capex lowers entry sticker friction while shifting financing onto the OEM balance sheet',
  },
  '/app/price-elasticity': {
    id: 'price-elasticity',
    title: 'Price Elasticity & Promotional Offer Optimizer',
    subtitle: 'Targeted consumer incentives expand volume only where price elasticity exceeds contribution dilution',
  },
  '/app/network-expansion': {
    id: 'network-expansion',
    title: 'Metro vs. Tier-2/3 & Rural Network Expansion',
    subtitle: 'Upcountry showroom economics hinge on lean capex, CNG/ICE mix, and service bay throughput',
  },
  '/app/launch-funnel': {
    id: 'launch-funnel',
    title: 'Launch Funnel, Marketing CAC & Waiting-Period Churn',
    subtitle: 'Campaign spend converts into revenue only when delivery lead times stay below buyer churn thresholds',
  },
  '/app/channel-mix': {
    id: 'channel-mix',
    title: 'Retail vs. Fleet, B2B & Subscription Mix Optimizer',
    subtitle: 'Institutional fleet orders absorb plant capacity today at the cost of lower realization and secondary resale drag',
  },
  '/app/aftersales-ltv': {
    id: 'aftersales-ltv',
    title: 'After-Sales, Spares & Connected-Car LTV Engine',
    subtitle: 'Seven-year service retention, spare parts, and digital subscriptions compound vehicle lifecycle margin',
  },
};

const WORKSPACE_TO_ROUTE: Record<WorkspaceId, string> = {
  'profit-pool': '/app/unit-economics',
  'variant-mix': '/app/variant-mix',
  'bom-teardown': '/app/bom',
  'powertrain-tco': '/app/powertrain',
  'cafe-compliance': '/app/cafe-compliance',
  'plant-arbitrage': '/app/manufacturing',
  'dealer-stress': '/app/dealer-economics',
  'on-road-financing': '/app/on-road-financing',
  'competitive-benchmark': '/app/competitive-benchmark',
  cannibalization: '/app/cannibalization',
  'baas-model': '/app/baas',
  'price-elasticity': '/app/price-elasticity',
  'network-expansion': '/app/network-expansion',
  'launch-funnel': '/app/launch-funnel',
  'channel-mix': '/app/channel-mix',
  'aftersales-ltv': '/app/aftersales-ltv',
};

function getSafeAuthRedirect(): string {
  if (typeof window === 'undefined') return '/app/overview';
  const raw = new URLSearchParams(window.location.search).get('redirect') || '/app/overview';
  return raw.startsWith('/') && !raw.startsWith('//') ? raw : '/app/overview';
}

export default function App() {
  const pathname = usePathname();
  const { user, authReady } = useAuth();
  const { defaultVehicleId } = usePreferences();

  const initialVehicle =
    VEHICLE_CATALOG.find((v) => v.id === defaultVehicleId) ??
    VEHICLE_CATALOG.find((v) => v.id === 'maruti-grand-vitara') ??
    VEHICLE_CATALOG[0];

  const initialTier: OemTierId = (() => {
    const t = OEM_TABS.find((o) => o.id === initialVehicle.oemId)?.tier;
    return t && t !== 'custom' ? t : 'core';
  })();

  const [activeOemTier, setActiveOemTier] = useState<OemTierId>(initialTier);
  const [activeOem, setActiveOem] = useState<OEMId>(initialVehicle.oemId);
  const [activeSegmentFilter, setActiveSegmentFilter] = useState<SegmentFilterId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeVehicleId, setActiveVehicleId] = useState<string>(initialVehicle.id);
  const [customVehicle, setCustomVehicle] = useState<VehicleModel>(() => createCustomVehicle());
  const [simState, setSimState] = useState<SimulationState>(() =>
    getInitialSimulationState(initialVehicle)
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [scenarioRefreshCounter, setScenarioRefreshCounter] = useState(0);

  const isAuthPage =
    pathname === '/login' ||
    pathname === '/signup' ||
    pathname === '/forgot-password' ||
    pathname === '/reset-password';
  const isAppRoute = pathname === '/app' || pathname.startsWith('/app/');

  // Route protection & authenticated auth-page redirect
  useEffect(() => {
    if (!authReady) return;
    if (isAppRoute && !user) {
      const target = `${window.location.pathname}${window.location.search}`;
      navigate(`/login?redirect=${encodeURIComponent(target)}`, {
        replace: true,
        transition: false,
      });
    } else if ((pathname === '/login' || pathname === '/signup') && user) {
      navigate(getSafeAuthRedirect(), { replace: true, transition: false });
    }
  }, [authReady, isAppRoute, pathname, user]);

  // Global Cmd/Ctrl + K command palette shortcut
  useEffect(() => {
    if (!user) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [user]);

  const allOemVehicles = useMemo(() => {
    if (activeOem === 'custom') return [customVehicle];
    return VEHICLE_CATALOG.filter((v) => v.oemId === activeOem);
  }, [activeOem, customVehicle]);

  const filteredVehiclesForOem = useMemo(() => {
    if (activeOem === 'custom') return [customVehicle];
    const q = searchQuery.trim().toLowerCase();
    return allOemVehicles.filter((v) => {
      const segMatch = activeSegmentFilter === 'all' || v.segment === activeSegmentFilter;
      const qMatch =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.segmentDetail.toLowerCase().includes(q) ||
        v.powertrain.toLowerCase().includes(q);
      return segMatch && qMatch;
    });
  }, [activeOem, allOemVehicles, activeSegmentFilter, searchQuery, customVehicle]);

  const activeVehicle = useMemo(() => {
    if (activeOem === 'custom' || activeVehicleId === customVehicle.id) {
      return customVehicle;
    }
    return VEHICLE_CATALOG.find((v) => v.id === activeVehicleId) ?? VEHICLE_CATALOG[0];
  }, [activeOem, activeVehicleId, customVehicle]);

  const handleSelectOem = useCallback(
    (oem: OEMId) => {
      setActiveOem(oem);
      setActiveSegmentFilter('all');
      setSearchQuery('');
      if (oem === 'custom') {
        setActiveVehicleId(customVehicle.id);
        setSimState(getInitialSimulationState(customVehicle));
      } else {
        const oemMeta = OEM_TABS.find((o) => o.id === oem);
        if (oemMeta && oemMeta.tier !== 'custom' && activeOemTier !== 'all') {
          setActiveOemTier(oemMeta.tier);
        }
        const first = VEHICLE_CATALOG.find((v) => v.oemId === oem);
        if (first) {
          setActiveVehicleId(first.id);
          setSimState(getInitialSimulationState(first));
        }
      }
    },
    [activeOemTier, customVehicle]
  );

  const handleSelectOemTier = useCallback(
    (tier: OemTierId) => {
      setActiveOemTier(tier);
      if (activeOem === 'custom') return;
      const currentMeta = OEM_TABS.find((o) => o.id === activeOem);
      if (tier !== 'all' && (!currentMeta || currentMeta.tier !== tier)) {
        const firstOemInTier = OEM_TABS.find((o) => o.tier === tier);
        if (firstOemInTier) {
          handleSelectOem(firstOemInTier.id);
        }
      }
    },
    [activeOem, handleSelectOem]
  );

  const handleSelectVehicle = useCallback(
    (vehicleId: string, navigateToRoute?: string) => {
      const target =
        vehicleId === customVehicle.id
          ? customVehicle
          : VEHICLE_CATALOG.find((v) => v.id === vehicleId);
      if (target) {
        const oemMeta = OEM_TABS.find((o) => o.id === target.oemId);
        if (oemMeta && oemMeta.tier !== 'custom' && activeOemTier !== 'all') {
          setActiveOemTier(oemMeta.tier);
        }
        setActiveOem(target.oemId);
        setActiveVehicleId(target.id);
        setSimState(getInitialSimulationState(target));
      }
      if (navigateToRoute) {
        navigate(navigateToRoute);
      }
    },
    [activeOemTier, customVehicle]
  );

  const handleUpdateCustomVehicle = (updated: VehicleModel) => {
    setCustomVehicle(updated);
    if (activeOem === 'custom') {
      setSimState(getInitialSimulationState(updated));
    }
  };

  const handleResetBaseline = useCallback(() => {
    soundEngine.play('tick');
    setSimState(getInitialSimulationState(activeVehicle));
  }, [activeVehicle]);

  const handleLoadScenario = useCallback(
    (scenario: SavedScenarioRecord) => {
      const target = VEHICLE_CATALOG.find((v) => v.id === scenario.vehicleId);
      if (target) {
        const oemMeta = OEM_TABS.find((o) => o.id === target.oemId);
        if (oemMeta && oemMeta.tier !== 'custom' && activeOemTier !== 'all') {
          setActiveOemTier(oemMeta.tier);
        }
        setActiveOem(target.oemId);
        setActiveVehicleId(target.id);
      }
      if (scenario.simState) {
        const fallback = getInitialSimulationState(target ?? activeVehicle);
        setSimState({ ...fallback, ...scenario.simState });
      }
      navigate(WORKSPACE_TO_ROUTE[scenario.activeWorkspace] || '/app/unit-economics');
    },
    [activeOemTier, activeVehicle]
  );

  const profitPoolResult = useMemo(
    () => calculateProfitPool(simState.profitPool),
    [simState.profitPool]
  );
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

  const activeWorkspaceMeta = ROUTE_TO_WORKSPACE[pathname];
  const currentWorkspaceId: WorkspaceId = activeWorkspaceMeta?.id ?? 'profit-pool';

  const briefingObservations = useMemo(
    () => generateExecutiveBriefing(currentWorkspaceId, activeVehicle, simState),
    [currentWorkspaceId, activeVehicle, simState]
  );

  // Public Editorial Landing Website
  if (pathname === '/') {
    return (
      <>
        <LoadingCurtain />
        <LandingPage />
      </>
    );
  }

  // Auth Pages
  if (isAuthPage) {
    if (!authReady) {
      return (
        <div className="min-h-screen bg-[#080809] text-[#A1A1AA] flex items-center justify-center gap-2 text-xs font-mono">
          <Loader2 className="w-4 h-4 animate-spin text-[#E5A93C]" strokeWidth={1.5} />
          <span>VERIFYING SESSION...</span>
        </div>
      );
    }
    if (pathname === '/signup') return <AuthPages mode="signup" />;
    if (pathname === '/forgot-password') return <AuthPages mode="forgot-password" />;
    if (pathname === '/reset-password') return <AuthPages mode="reset-password" />;
    return <AuthPages mode="login" />;
  }

  // Protected App Routes
  if (isAppRoute) {
    if (!authReady || !user) {
      return (
        <div className="min-h-screen bg-[#080809] text-[#A1A1AA] flex items-center justify-center gap-2 text-xs font-mono">
          <Loader2 className="w-4 h-4 animate-spin text-[#E5A93C]" strokeWidth={1.5} />
          <span>AUTHENTICATING WORKSPACE...</span>
        </div>
      );
    }

    const renderAppContent = () => {
      if (pathname === '/app' || pathname === '/app/overview') {
        return (
          <OverviewPage
            activeVehicle={activeVehicle}
            simState={simState}
            onLoadScenario={handleLoadScenario}
            onLaunchWorkspace={(route) => navigate(route)}
          />
        );
      }

      if (pathname === '/app/vehicles') {
        return (
          <VehiclesDirectoryPage
            onSelectForWorkbench={(vehicleId) => {
              handleSelectVehicle(vehicleId, '/app/unit-economics');
            }}
          />
        );
      }

      if (pathname.startsWith('/app/vehicles/')) {
        const slug = decodeURIComponent(pathname.replace('/app/vehicles/', '').split('/')[0] || '');
        return (
          <VehicleDetailPage
            slug={slug}
            onLaunchWorkspace={(vehicleId, route) => {
              handleSelectVehicle(vehicleId, route);
            }}
          />
        );
      }

      if (pathname === '/app/benchmarking') {
        return <BenchmarkingPage />;
      }

      if (pathname === '/app/oem-intelligence') {
        return (
          <OemMatrixPage
            onSelectVehicleForWorkbench={(vehicleId) => {
              handleSelectVehicle(vehicleId, '/app/unit-economics');
            }}
          />
        );
      }

      if (pathname === '/app/segment-heatmap') {
        return (
          <MarketSegmentsPage
            onSelectVehicleForWorkbench={(vehicleId) => {
              handleSelectVehicle(vehicleId, '/app/unit-economics');
            }}
          />
        );
      }

      if (pathname === '/app/regulatory-radar') {
        return <RegulatoryRadarPage activeVehicle={activeVehicle} />;
      }

      if (pathname === '/app/scenarios') {
        return (
          <ScenariosPage
            onLoadScenario={handleLoadScenario}
            onOpenSaveModal={() => setSaveModalOpen(true)}
            refreshTrigger={scenarioRefreshCounter}
          />
        );
      }

      if (pathname === '/app/reports') {
        return <ReportsPage activeVehicle={activeVehicle} simState={simState} />;
      }

      if (pathname === '/app/settings') {
        return <SettingsPage />;
      }

      if (activeWorkspaceMeta) {
        return (
          <div className="space-y-4">
            <OemSelectorStrip
              activeOemTier={activeOemTier}
              onSelectOemTier={handleSelectOemTier}
              activeOem={activeOem}
              onSelectOem={handleSelectOem}
              vehiclesForOem={filteredVehiclesForOem}
              allOemVehicleCount={allOemVehicles.length}
              activeSegmentFilter={activeSegmentFilter}
              onSelectSegmentFilter={setActiveSegmentFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeVehicleId={activeVehicle.id}
              onSelectVehicle={(id) => handleSelectVehicle(id)}
              customVehicle={customVehicle}
              onUpdateCustomVehicle={handleUpdateCustomVehicle}
            />

            <ActiveVehicleHeader
              vehicle={activeVehicle}
              exFactoryAspLakhs={simState.profitPool.exFactoryAspLakhs}
              estimatedBomInr={bomResult.baselineBomInr}
              profitPool={profitPoolResult}
              onOpenSaveScenario={() => setSaveModalOpen(true)}
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#252528] pb-2">
              <div>
                <h1 className="font-display text-lg font-semibold text-[#F5F5F7]">
                  {activeWorkspaceMeta.title}
                </h1>
                <p className="text-xs text-[#A1A1AA]">{activeWorkspaceMeta.subtitle}</p>
              </div>
              <div className="font-mono text-[11px] tabular-nums text-[#71717A]">
                Model: {activeVehicle.oemName} {activeVehicle.name}
              </div>
            </div>

            {activeWorkspaceMeta.id === 'profit-pool' && (
              <ProfitPoolWorkspace
                inputs={simState.profitPool}
                baselineDefaults={activeVehicle.profitPoolDefaults}
                result={profitPoolResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, profitPool: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'variant-mix' && (
              <VariantMixWorkspace
                inputs={simState.variantMix}
                result={variantMixResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, variantMix: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'bom-teardown' && (
              <BomTeardownWorkspace
                vehicle={activeVehicle}
                inputs={simState.bom}
                result={bomResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, bom: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'powertrain-tco' && (
              <PowertrainTcoWorkspace
                inputs={simState.tco}
                result={tcoResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, tco: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'cafe-compliance' && (
              <CafeComplianceWorkspace
                inputs={simState.cafe}
                result={cafeResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, cafe: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'plant-arbitrage' && (
              <PlantArbitrageWorkspace
                inputs={simState.plant}
                baselineDefaults={activeVehicle.plantDefaults}
                result={plantResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, plant: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'dealer-stress' && (
              <DealerStressWorkspace
                inputs={simState.dealer}
                baselineDefaults={activeVehicle.dealerDefaults}
                result={dealerResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, dealer: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'on-road-financing' && (
              <OnRoadFinancingWorkspace
                inputs={simState.onRoad}
                result={onRoadResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, onRoad: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'competitive-benchmark' && (
              <CompetitiveBenchmarkWorkspace
                vehicle={activeVehicle}
                catalog={VEHICLE_CATALOG}
                inputs={simState.competitive}
                result={competitiveResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, competitive: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'cannibalization' && (
              <CannibalizationWorkspace
                inputs={simState.cannibalization}
                result={cannibalizationResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, cannibalization: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'baas-model' && (
              <BaasModelWorkspace
                inputs={simState.baas}
                result={baasResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, baas: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'price-elasticity' && (
              <PriceElasticityWorkspace
                inputs={simState.elasticity}
                result={elasticityResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, elasticity: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'network-expansion' && (
              <NetworkExpansionWorkspace
                inputs={simState.network}
                result={networkResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, network: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'launch-funnel' && (
              <LaunchFunnelWorkspace
                inputs={simState.funnel}
                result={funnelResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, funnel: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'channel-mix' && (
              <ChannelMixWorkspace
                inputs={simState.channelMix}
                result={channelMixResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, channelMix: next }))}
              />
            )}

            {activeWorkspaceMeta.id === 'aftersales-ltv' && (
              <AftersalesLtvWorkspace
                inputs={simState.aftersales}
                result={aftersalesResult}
                onChange={(next) => setSimState((prev) => ({ ...prev, aftersales: next }))}
              />
            )}

            <ExecutiveBriefingBar
              observations={briefingObservations}
              onResetBaseline={handleResetBaseline}
            />
          </div>
        );
      }

      // Unknown /app/* fallback
      return (
        <OverviewPage
          activeVehicle={activeVehicle}
          simState={simState}
          onLoadScenario={handleLoadScenario}
          onLaunchWorkspace={(route) => navigate(route)}
        />
      );
    };

    return (
      <>
        <AppShell
          pathname={pathname}
          activeVehicle={activeVehicle}
          onSelectVehicle={(id) => handleSelectVehicle(id)}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenSaveModal={() => setSaveModalOpen(true)}
        >
          {renderAppContent()}
        </AppShell>

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectVehicle={(id, route) => handleSelectVehicle(id, route)}
          onOpenSaveModal={() => setSaveModalOpen(true)}
          onResetBaseline={handleResetBaseline}
        />

        <SaveScenarioModal
          open={saveModalOpen}
          onClose={() => setSaveModalOpen(false)}
          vehicle={activeVehicle}
          activeWorkspace={currentWorkspaceId}
          simState={simState}
          profitResult={profitPoolResult}
          bomResult={bomResult}
          onSaved={() => setScenarioRefreshCounter((c) => c + 1)}
        />
      </>
    );
  }

  // Top-level 404 Route
  return (
    <div className="min-h-screen bg-[#080809] text-[#F5F5F7] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-[#101012] border border-[#252528] rounded-sm p-8 space-y-4">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]">404</div>
        <h1 className="font-display text-2xl font-semibold">Route Not Found</h1>
        <p className="text-xs text-[#A1A1AA] leading-relaxed">
          No workspace or vehicle view exists at <span className="font-mono text-[#F5F5F7]">{pathname}</span>.
        </p>
        <button
          type="button"
          onClick={() => navigate('/', { replace: true })}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52]"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Return to AUTOSTRAT</span>
        </button>
      </div>
    </div>
  );
}

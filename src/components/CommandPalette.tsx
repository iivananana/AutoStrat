import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  BatteryCharging,
  Bookmark,
  Building2,
  Calculator,
  Car,
  Compass,
  Crosshair,
  Factory,
  FileSpreadsheet,
  Filter,
  GitCompareArrows,
  GitMerge,
  Grid3X3,
  Layers,
  LayoutDashboard,
  Leaf,
  Percent,
  RotateCcw,
  Scale,
  Search,
  Settings,
  ShieldPlus,
  SlidersHorizontal,
  Store,
  TrendingUp,
  Volume2,
  Warehouse,
  X,
  Zap,
} from 'lucide-react';
import { VEHICLE_CATALOG } from '../data/vehicles';
import { usePreferences } from '../contexts/PreferencesContext';
import { formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectVehicle: (vehicleId: string, navigateToRoute?: string) => void;
  onOpenSaveModal: () => void;
  onResetBaseline: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Modules' | 'Actions' | 'Vehicles';
  title: string;
  subtitle: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  onSelect: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectVehicle,
  onOpenSaveModal,
  onResetBaseline,
}) => {
  const { numberFormat, soundEnabled, setSoundEnabled } = usePreferences();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = [
      {
        id: 'nav-overview',
        group: 'Modules',
        title: 'Overview Dashboard',
        subtitle: 'Executive KPIs & OEM profit pools',
        keywords: 'overview dashboard home',
        icon: LayoutDashboard,
        onSelect: () => navigate('/app/overview'),
      },
      {
        id: 'nav-vehicles',
        group: 'Modules',
        title: '177-Model Showroom',
        subtitle: 'OEM photo catalog & technical specifications',
        keywords: 'vehicles showroom catalog directory',
        icon: Compass,
        onSelect: () => navigate('/app/vehicles'),
      },
      {
        id: 'nav-oem-matrix',
        group: 'Modules',
        title: '19-OEM Portfolio Matrix',
        subtitle: 'Manufacturer revenue, EBITDA margin, ASP & localization table',
        keywords: 'oem matrix portfolio tier manufacturers revenue ebitda',
        icon: Grid3X3,
        onSelect: () => navigate('/app/oem-intelligence'),
      },
      {
        id: 'nav-segment-heatmap',
        group: 'Modules',
        title: 'Segment & Price-Band Explorer',
        subtitle: '6 segments, 5 price ladders & profit-pool leaders',
        keywords: 'segment heatmap price band white space explorer',
        icon: BarChart3,
        onSelect: () => navigate('/app/segment-heatmap'),
      },
      {
        id: 'nav-regulatory-radar',
        group: 'Modules',
        title: 'India Policy, State RTO & PLI Radar',
        subtitle: '10-state RTO/EV waiver comparison & CAFE-III CO2 glidepath',
        keywords: 'policy rto state tax cafe pli customs regulatory radar',
        icon: Scale,
        onSelect: () => navigate('/app/regulatory-radar'),
      },
      {
        id: 'nav-unit-econ',
        group: 'Modules',
        title: 'Unit Economics & Profit-Pool',
        subtitle: 'ASP, volume, discounting & 5x5 EBITDA matrix',
        keywords: 'profit pool unit economics ebitda',
        icon: TrendingUp,
        onSelect: () => navigate('/app/unit-economics'),
      },
      {
        id: 'nav-variant-mix',
        group: 'Modules',
        title: 'Variant Mix & Feature-Margin',
        subtitle: 'Entry/Mid/Top trim mix, ADAS/sunroof packs & bps lift',
        keywords: 'variant mix trim sunroof adas feature margin',
        icon: SlidersHorizontal,
        onSelect: () => navigate('/app/variant-mix'),
      },
      {
        id: 'nav-bom',
        group: 'Modules',
        title: 'BOM & VAVE Teardown',
        subtitle: '6-subsystem allocation & Tier-1 manufacturing clusters',
        keywords: 'bom teardown vave sourcing clusters',
        icon: Layers,
        onSelect: () => navigate('/app/bom'),
      },
      {
        id: 'nav-powertrain',
        group: 'Modules',
        title: 'Powertrain TCO & PLI Policy',
        subtitle: 'ICE vs Hybrid vs BEV 5-year TCO parity',
        keywords: 'powertrain tco pli bev ev hybrid',
        icon: Zap,
        onSelect: () => navigate('/app/powertrain'),
      },
      {
        id: 'nav-cafe',
        group: 'Modules',
        title: 'CAFE-III & Carbon Credit Compliance',
        subtitle: 'Fleet mass CO2 limits, EV super-credits & BEE penalties',
        keywords: 'cafe co2 carbon credit compliance bee emission',
        icon: Leaf,
        onSelect: () => navigate('/app/cafe-compliance'),
      },
      {
        id: 'nav-manufacturing',
        group: 'Modules',
        title: 'Plant & Export Arbitrage',
        subtitle: 'Line utilization, fixed absorption & export FOB premium',
        keywords: 'plant manufacturing export arbitrage',
        icon: Factory,
        onSelect: () => navigate('/app/manufacturing'),
      },
      {
        id: 'nav-dealer',
        group: 'Modules',
        title: 'Dealer Working Capital',
        subtitle: 'FADA 21-day norm, floorplan burn & VIN margin erosion',
        keywords: 'dealer working capital inventory floorplan',
        icon: Warehouse,
        onSelect: () => navigate('/app/dealer-economics'),
      },
      {
        id: 'nav-on-road',
        group: 'Modules',
        title: 'On-Road, Financing & 5-Yr Residual',
        subtitle: 'State RTO, monthly EMI, depreciation curve & resale equity',
        keywords: 'on road financing emi loan rto residual depreciation',
        icon: Calculator,
        onSelect: () => navigate('/app/on-road-financing'),
      },
      {
        id: 'nav-competitive',
        group: 'Modules',
        title: 'Competitive Benchmarking & Price-Value',
        subtitle: 'Ch 09: White-space pricing, 3 segment rivals & win-rate odds',
        keywords: 'competitive benchmarking price value scatter rivals win rate',
        icon: Crosshair,
        onSelect: () => navigate('/app/competitive-benchmark'),
      },
      {
        id: 'nav-cannibalization',
        group: 'Modules',
        title: 'Portfolio Cannibalization & Price Ladder',
        subtitle: 'Ch 10: Cross-shop substitution, net conquest & spacing gap',
        keywords: 'cannibalization portfolio overlap price ladder conquest ebitda',
        icon: GitMerge,
        onSelect: () => navigate('/app/cannibalization'),
      },
      {
        id: 'nav-baas',
        group: 'Modules',
        title: 'BaaS vs. Outright EV Model',
        subtitle: 'Ch 11: Battery subscription per-km & 60-mo crossover curve',
        keywords: 'baas battery subscription ev crossover capex payback',
        icon: BatteryCharging,
        onSelect: () => navigate('/app/baas'),
      },
      {
        id: 'nav-elasticity',
        group: 'Modules',
        title: 'Price Elasticity & Promo Optimizer',
        subtitle: 'Ch 12: Demand-margin trade-off, discounts & promo ROI',
        keywords: 'price elasticity promo discount festive exchange demand',
        icon: Percent,
        onSelect: () => navigate('/app/price-elasticity'),
      },
      {
        id: 'nav-network',
        group: 'Modules',
        title: 'Metro vs. Tier-2/3 Network Expansion',
        subtitle: 'Ch 13: Regional CNG/ICE/EV mix & showroom capex payback',
        keywords: 'network expansion metro tier 2 tier 3 rural dealership payback',
        icon: Store,
        onSelect: () => navigate('/app/network-expansion'),
      },
      {
        id: 'nav-funnel',
        group: 'Modules',
        title: 'Launch Funnel, CAC & Wait Churn',
        subtitle: 'Ch 14: Leads to bookings, waiting-period churn & net CAC',
        keywords: 'launch funnel marketing cac waiting period cancellation churn',
        icon: Filter,
        onSelect: () => navigate('/app/launch-funnel'),
      },
      {
        id: 'nav-channel-mix',
        group: 'Modules',
        title: 'Retail vs. Fleet & Subscription Mix',
        subtitle: 'Ch 15: Retail, corporate lease, fleet discount & resale drag',
        keywords: 'channel mix retail fleet corporate lease subscription resale',
        icon: Building2,
        onSelect: () => navigate('/app/channel-mix'),
      },
      {
        id: 'nav-aftersales',
        group: 'Modules',
        title: 'After-Sales, Spares & Connected LTV',
        subtitle: 'Ch 16: 7-year service retention, spares, warranty & telematics',
        keywords: 'aftersales spares ltv lifecycle warranty telematics retention',
        icon: ShieldPlus,
        onSelect: () => navigate('/app/aftersales-ltv'),
      },
      {
        id: 'nav-benchmark',
        group: 'Modules',
        title: 'Multi-Model Benchmarking',
        subtitle: 'Side-by-side 2–4 vehicle financial comparison',
        keywords: 'benchmarking compare side by side',
        icon: GitCompareArrows,
        onSelect: () => navigate('/app/benchmarking'),
      },
      {
        id: 'nav-scenarios',
        group: 'Modules',
        title: 'Saved Scenarios',
        subtitle: 'Cloud-persisted assumptions & baseline deltas',
        keywords: 'scenarios saved cloud firestore',
        icon: Bookmark,
        onSelect: () => navigate('/app/scenarios'),
      },
      {
        id: 'nav-reports',
        group: 'Modules',
        title: 'Methodology & Exports',
        subtitle: 'Model equations, audit ledger & CSV/JSON export',
        keywords: 'reports methodology exports csv json',
        icon: FileSpreadsheet,
        onSelect: () => navigate('/app/reports'),
      },
      {
        id: 'nav-settings',
        group: 'Modules',
        title: 'Account & Preferences',
        subtitle: 'Motion intensity, sound cues, number formatting',
        keywords: 'settings preferences audio motion account',
        icon: Settings,
        onSelect: () => navigate('/app/settings'),
      },
    ];

    const actions: PaletteItem[] = [
      {
        id: 'act-save',
        group: 'Actions',
        title: 'Save Active Simulation Scenario',
        subtitle: 'Persist current assumptions to your cloud workspace',
        keywords: 'save scenario snapshot bookmark',
        icon: Bookmark,
        onSelect: () => onOpenSaveModal(),
      },
      {
        id: 'act-reset',
        group: 'Actions',
        title: 'Reset Active Model to OEM Baseline',
        subtitle: 'Restore verified baseline parameters across all 16 simulators',
        keywords: 'reset baseline defaults',
        icon: RotateCcw,
        onSelect: () => onResetBaseline(),
      },
      {
        id: 'act-sound',
        group: 'Actions',
        title: soundEnabled ? 'Mute Audio Feedback' : 'Enable Audio Feedback',
        subtitle: 'Toggle mechanical UI cue playback',
        keywords: 'sound audio mute volume',
        icon: Volume2,
        onSelect: () => setSoundEnabled(!soundEnabled),
      },
    ];

    const vehicleItems: PaletteItem[] = VEHICLE_CATALOG.map((v) => ({
      id: `veh-${v.id}`,
      group: 'Vehicles',
      title: `${v.oemName} ${v.name}`,
      subtitle: `${v.segmentDetail} · ${formatLakhs(v.startingExShowroomLakhs, numberFormat)} · ${v.powertrain.split(' ')[0]}`,
      keywords: `${v.oemName} ${v.name} ${v.segmentDetail} ${v.powertrain} ${v.slug}`,
      icon: Car,
      onSelect: () => onSelectVehicle(v.id, `/app/vehicles/${v.slug}`),
    }));

    return [...navItems, ...actions, ...vehicleItems];
  }, [numberFormat, onOpenSaveModal, onResetBaseline, onSelectVehicle, setSoundEnabled, soundEnabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.slice(0, 18);
    }
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 24);
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        soundEngine.play('activate');
        filtered[activeIndex].onSelect();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080809]/80 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#101012] border border-[#252528] rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[#252528]">
          <Search className="w-4 h-4 text-[#E5A93C] shrink-0" strokeWidth={1.5} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any of 177 vehicles, simulation modules, or actions..."
            className="flex-1 bg-transparent text-sm text-[#F5F5F7] placeholder-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-[#71717A] hover:text-[#F5F5F7]"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#252528]/60">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#71717A]">
              No modules, actions, or vehicles matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    soundEngine.play('activate');
                    item.onSelect();
                    onClose();
                  }}
                  className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                    isSelected ? 'bg-[#151518]' : 'hover:bg-[#151518]/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[#E5A93C]' : 'text-[#71717A]'
                      }`}
                      strokeWidth={1.5}
                    />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-medium text-[#F5F5F7] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#71717A] truncate">{item.subtitle}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] shrink-0">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#252528] bg-[#080809] flex items-center justify-between text-[11px] font-mono text-[#71717A]">
          <span>Arrows to navigate · Enter to open</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};

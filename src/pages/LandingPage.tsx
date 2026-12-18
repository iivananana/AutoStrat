import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import {
  CartesianGrid,
  ComposedChart,
  Bar,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { ASSET_SUMMARY, HERO_ASSETS, VEHICLE_ASSET_MANIFEST } from '../data/assetManifest';
import { OEM_TABS, OEM_TIERS, VEHICLE_CATALOG } from '../data/vehicles';
import { formatCrores, formatInrExact, formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { calculatePowertrainTco, calculateProfitPool } from '../utils/calculations';
import { SliderControl } from '../components/SliderControl';
import { VehicleImage } from '../components/VehicleImage';
import { OEMId, OemTierId } from '../types/automotive';

interface ChapterSpec {
  number: string;
  label: string;
  title: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
  badgeText?: string;
  image: string;
  imageAlt: string;
}

const CHAPTERS: ChapterSpec[] = [
  {
    number: '01',
    label: 'Unit Economics Engine',
    title: 'Engineering architecture sets the economic ceiling before a single unit ships.',
    summary:
      'Isolate net ex-factory realization after variable discounting, contribution margin per vehicle, operating leverage multipliers, and quarterly EBITDA sensitivity across 5×5 ASP and volume bands.',
    metricLabel: 'Coverage Universe',
    metricValue: '177 Models · 19 OEMs',
    badgeText: 'JSW MG MOTOR // CYBERSTER — 77 kWh AWD ROADSTER (₹82.49L)',
    image: '/hero/hero-cyberster-day.webp',
    imageAlt: 'JSW MG Cyberster 77 kWh AWD Roadster studio cutout',
  },
  {
    number: '02',
    label: 'Variant Mix Optimizer',
    title: 'Trim migration and high-margin feature packs expand portfolio realization.',
    summary:
      'Shift demand weights across Entry, Core Volume, and Flagship variants alongside Panoramic Sunroof, ADAS, and Connected Telematics attach rates to quantify basis-point margin lift.',
    metricLabel: 'Feature Pack Uplift',
    metricValue: '52% Software & Kit GM',
    image: '/hero/hero-mahindra-be6.webp',
    imageAlt: 'Mahindra BE 6 exterior profile',
  },
  {
    number: '03',
    label: 'BOM & VAVE Teardown',
    title: 'Six vehicle subsystems govern landed cost and Value Engineering ROI.',
    summary:
      'Deconstruct Powertrain, BIW, Electronics & ADAS, Chassis, Interior, and Thermal assemblies across Indian Tier-1 manufacturing hubs and customs duty regimes.',
    metricLabel: 'VAVE Cluster Benchmarks',
    metricValue: '4 Tier-1 Hubs',
    image: '/hero/hero-mahindra-xev.webp',
    imageAlt: 'Mahindra XEV born-electric architecture',
  },
  {
    number: '04',
    label: 'Powertrain TCO & PLI',
    title: 'ICE, Strong Hybrid, and BEV economics cross at measurable annual mileage.',
    summary:
      'Model pack-adjusted cell pricing ($/kWh), Domestic Value Addition thresholds, 13–18% PLI Auto Scheme eligibility, and 5-year customer TCO crossover curves.',
    metricLabel: 'PLI Compliance Gate',
    metricValue: '50% DVA Threshold',
    image: '/hero/hero-toyota-hyryder.webp',
    imageAlt: 'Toyota Urban Cruiser Hyryder hybrid',
  },
  {
    number: '05',
    label: 'CAFE-III Compliance',
    title: 'Weight-linked CO2 targets turn electrification into statutory credit equity.',
    summary:
      'Simulate BEE CAFE-III mass-linked CO2 ceilings across FY27–FY31 glidepaths, EV super-credit multipliers, carbon pooling surplus, and ₹25,000–₹50,000 statutory penalty avoidance.',
    metricLabel: 'BEE Glidepath',
    metricValue: 'FY27–FY31 CO2 Target',
    image: '/hero/hero-toyota-ebella.webp',
    imageAlt: 'Toyota Urban Cruiser Ebella',
  },
  {
    number: '06',
    label: 'Plant & Export Arbitrage',
    title: 'Line utilization and export FOB spreads absorb fixed factory overhead.',
    summary:
      'Balance domestic factory capacity utilization against export FOB realization premiums, commodity inflation pass-through, and unabsorbed plant headroom.',
    metricLabel: 'Fixed Cost Absorption',
    metricValue: 'Domestic vs Export FOB',
    image: '/cars/curvv.webp',
    imageAlt: 'Tata Curvv coupe SUV studio exterior',
  },
  {
    number: '07',
    label: 'Dealer Working Capital',
    title: 'Channel inventory days quietly decide front-end dealer solvency.',
    summary:
      'Benchmark dealer stock days against the FADA 21-day optimum, quantify daily floorplan interest burn per unsold VIN, and isolate distress clearance erosion.',
    metricLabel: 'Channel Benchmark',
    metricValue: '21-Day FADA Stock Norm',
    image: '/cars/creta.webp',
    imageAlt: 'Hyundai Creta mid-size SUV studio exterior',
  },
  {
    number: '08',
    label: 'On-Road & 5-Yr Residual',
    title: 'State RTO, credit APR, and resale retention determine buyer affordability.',
    summary:
      'Calculate true on-road acquisition outlay across state tax slabs, EMI amortization schedules, and Year-5 net capital cost after used-market residual retention.',
    metricLabel: 'Customer Affordability',
    metricValue: 'RTO · EMI · 5-Yr Resale',
    image: '/hero/hero-cyberster-night.webp',
    imageAlt: 'MG Cyberster studio night profile',
  },
  {
    number: '09',
    label: 'Competitive Benchmarking',
    title: 'White-space pricing and feature parity decide cross-shopped showroom conversions.',
    summary:
      'Benchmark every model against three segment rivals on a price-vs-value scatter matrix, calibrating ADAS, performance, and cabin tech weightings alongside brand equity buffers.',
    metricLabel: 'Conversion Modeling',
    metricValue: 'Price-Value Scatter',
    image: '/cars/grand-vitara.webp',
    imageAlt: 'Maruti Suzuki Grand Vitara studio exterior',
  },
  {
    number: '10',
    label: 'Portfolio Cannibalization',
    title: 'Overlapping top-trim and entry-SUV price bands shift margin internally without adding net volume.',
    summary:
      'Decompose launch demand into net-new conquest vs. intra-OEM substitution when top trims overlap upper-segment entry stickers, solving for blended EBITDA and optimal ladder spacing.',
    metricLabel: 'Ladder Guardrail',
    metricValue: 'Conquest vs. Shift',
    image: '/cars/xev-9e.webp',
    imageAlt: 'Mahindra XEV 9e flagship SUV studio exterior',
  },
  {
    number: '11',
    label: 'BaaS vs. Outright EV',
    title: 'Decoupling battery capex lowers entry sticker friction while shifting financing onto the OEM balance sheet.',
    summary:
      'Compare upfront chassis-only pricing plus per-km battery subscriptions against outright EV purchase across a 60-month cumulative cashflow curve and OEM WACC payback horizon.',
    metricLabel: 'Capex Decoupling',
    metricValue: '60-Mo Crossover Curve',
    image: '/cars/windsor-ev.webp',
    imageAlt: 'JSW MG Windsor EV studio exterior',
  },
  {
    number: '12',
    label: 'Price Elasticity & Promos',
    title: 'Targeted consumer incentives expand volume only where price elasticity exceeds contribution dilution.',
    summary:
      'Simulate -5% to +5% list price shifts alongside festive cash discounts, exchange bonuses, and bundled warranty packs to maximize quarterly contribution profit and promo ROI.',
    metricLabel: 'Elasticity Band',
    metricValue: '-0.8 to -2.2 Coeff.',
    image: '/cars/baleno.webp',
    imageAlt: 'Maruti Suzuki Baleno hatchback studio exterior',
  },
  {
    number: '13',
    label: 'Metro vs. Tier-2/3 Network',
    title: 'Upcountry showroom economics hinge on lean capex, CNG/ICE mix, and service bay throughput.',
    summary:
      'Compare high-capex Tier-1 city flagships against lean Tier-3/rural outlets across regional ICE, CNG, and EV demand skews, outlet payback periods, and expansion ROI.',
    metricLabel: 'Footprint Economics',
    metricValue: 'Metro vs. Lean Outlets',
    image: '/cars/punch.webp',
    imageAlt: 'Tata Punch compact SUV studio exterior',
  },
  {
    number: '14',
    label: 'Launch Funnel & CAC',
    title: 'Campaign spend converts into revenue only when delivery lead times stay below buyer churn thresholds.',
    summary:
      'Trace quarterly marketing spend from qualified leads and test drives to gross bookings, isolating waiting-period cancellation attrition and net CAC per delivered vehicle.',
    metricLabel: 'Backlog Attrition',
    metricValue: 'Lead-to-Delivery CAC',
    image: '/cars/thar-roxx.webp',
    imageAlt: 'Mahindra Thar Roxx studio exterior',
  },
  {
    number: '15',
    label: 'Retail vs. Fleet Mix',
    title: 'Institutional fleet orders absorb plant capacity today at the cost of lower realization and secondary resale drag.',
    summary:
      'Balance private retail, corporate lease/subscription, and tender fleet allocations to optimize blended realization, quarterly EBITDA, and used-market Brand Resale Health.',
    metricLabel: 'Channel Health',
    metricValue: 'Retail · Lease · Fleet',
    image: '/cars/dzire.webp',
    imageAlt: 'Maruti Suzuki Dzire sedan studio exterior',
  },
  {
    number: '16',
    label: 'After-Sales & Connected LTV',
    title: 'Seven-year service retention, spare parts, and digital subscriptions compound vehicle lifecycle margin.',
    summary:
      'Model the 7-year customer profit waterfall from front-end OEM margin through authorized bay retention, genuine parts, warranty attach, and recurring telematics ARPU.',
    metricLabel: 'Deterministic Engines',
    metricValue: '16 Live Simulators',
    image: '/cars/fortuner.webp',
    imageAlt: 'Toyota Fortuner SUV studio exterior',
  },
];

const DEMO_VEHICLES = [
  'maruti-grand-vitara',
  'hyundai-creta',
  'mahindra-be6',
  'tata-nexon-ev',
  'toyota-hycross',
  'mg-windsor-ev',
];

type FooterDrawerKey =
  | null
  | 'methodology'
  | 'sources'
  | 'privacy'
  | 'terms'
  | 'contact'
  | 'credits';

export const LandingPage: React.FC = () => {
  const { user } = useAuth();
  const { numberFormat, effectiveMotion } = usePreferences();
  const [scrolled, setScrolled] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [galleryTier, setGalleryTier] = useState<OemTierId>('core');
  const [galleryOem, setGalleryOem] = useState<Exclude<OEMId, 'custom'>>('maruti');
  const [demoVehicleId, setDemoVehicleId] = useState<string>('maruti-grand-vitara');
  const [demoVolume, setDemoVolume] = useState<number>(10800);
  const [demoDiscount, setDemoDiscount] = useState<number>(2.1);
  const [demoCellCost, setDemoCellCost] = useState<number>(94);
  const [demoDva, setDemoDva] = useState<number>(56);
  const [footerModal, setFooterModal] = useState<FooterDrawerKey>(null);
  const [telemetryCounts, setTelemetryCounts] = useState({ oems: 19, models: 177, engines: 16 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (effectiveMotion === 'off') {
      setTelemetryCounts({ oems: 19, models: 177, engines: 16 });
      return;
    }
    const duration = 900;
    const start = performance.now();
    let rafId = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setTelemetryCounts({
        oems: Math.max(1, Math.round(19 * eased)),
        models: Math.max(1, Math.round(177 * eased)),
        engines: Math.max(1, Math.round(16 * eased)),
      });
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [effectiveMotion]);

  const demoVehicle = useMemo(
    () => VEHICLE_CATALOG.find((v) => v.id === demoVehicleId) ?? VEHICLE_CATALOG[0],
    [demoVehicleId]
  );

  const handleSelectDemoVehicle = (id: string) => {
    const found = VEHICLE_CATALOG.find((v) => v.id === id);
    if (!found) return;
    soundEngine.play('activate');
    setDemoVehicleId(found.id);
    setDemoVolume(found.profitPoolDefaults.monthlyVolume);
    setDemoDiscount(found.profitPoolDefaults.variableDiscountPct);
    setDemoCellCost(found.tcoDefaults.cellCostUsdKwh);
    setDemoDva(found.tcoDefaults.dvaPct);
  };

  const demoProfit = useMemo(
    () =>
      calculateProfitPool({
        ...demoVehicle.profitPoolDefaults,
        monthlyVolume: demoVolume,
        variableDiscountPct: demoDiscount,
      }),
    [demoVehicle, demoVolume, demoDiscount]
  );

  const demoTco = useMemo(
    () =>
      calculatePowertrainTco(demoVehicle, {
        ...demoVehicle.tcoDefaults,
        cellCostUsdKwh: demoCellCost,
        dvaPct: demoDva,
      }),
    [demoVehicle, demoCellCost, demoDva]
  );

  const visibleGalleryOems = useMemo(
    () =>
      OEM_TABS.filter(
        (o) =>
          o.id !== 'custom' &&
          (galleryTier === 'all' || o.tier === galleryTier)
      ),
    [galleryTier]
  );

  const handleSelectGalleryTier = (tier: OemTierId) => {
    soundEngine.play('tick');
    setGalleryTier(tier);
    if (tier !== 'all') {
      const currentMeta = OEM_TABS.find((o) => o.id === galleryOem);
      if (!currentMeta || currentMeta.tier !== tier) {
        const firstOem = OEM_TABS.find((o) => o.tier === tier && o.id !== 'custom');
        if (firstOem) {
          setGalleryOem(firstOem.id as Exclude<OEMId, 'custom'>);
        }
      }
    }
  };

  const galleryVehicles = useMemo(
    () => VEHICLE_CATALOG.filter((v) => v.oemId === galleryOem),
    [galleryOem]
  );

  const launchApp = () => {
    soundEngine.play('activate');
    if (user) {
      navigate('/app/overview');
    } else {
      navigate('/login?redirect=/app/overview');
    }
  };

  const activeChapter = CHAPTERS[activeChapterIdx];
  const chapterBtnRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selectChapter = (nextIdx: number) => {
    setActiveChapterIdx(nextIdx);
    const target = chapterBtnRefs.current[nextIdx];
    if (target) {
      target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080809] text-[#F5F5F7]">
      {/* Sticky Minimal 3-Zone Editorial Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#080809]/92 backdrop-blur-md border-b border-[#252528]'
            : 'bg-gradient-to-b from-[#080809]/85 to-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-sm sm:text-base font-semibold tracking-[0.22em] text-[#F5F5F7] whitespace-nowrap shrink-0"
          >
            AUTOSTRAT
          </button>

          <nav
            aria-label="Primary Editorial Navigation"
            className="hidden lg:flex items-center gap-7 text-xs font-medium text-[#A1A1AA]"
          >
            <a href="#platform" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap shrink-0">
              Platform
            </a>
            <a href="#demo" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap shrink-0">
              Intelligence
            </a>
            <a href="#universe" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap shrink-0">
              Vehicle Universe
            </a>
            <a href="#methodology" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap shrink-0">
              Methodology
            </a>
            <a href="#about" className="hover:text-[#F5F5F7] transition-colors whitespace-nowrap shrink-0">
              About
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <button
                type="button"
                onClick={launchApp}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Workbench</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="px-3 py-1.5 text-xs font-medium text-[#F5F5F7] border border-[#252528] rounded-sm hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap shrink-0"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={launchApp}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Launch Workbench</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Full-Viewport Cinematic Hero */}
      <section className="relative min-h-[92vh] flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden border-b border-[#252528]">
        <img
          src="/hero/hero-cyberster-night.webp"
          alt="JSW MG Cyberster electric roadster in dark studio lighting"
          className={`absolute inset-0 w-full h-full object-cover object-center opacity-60 ${
            effectiveMotion === 'off' ? '' : 'animate-ambient-zoom'
          }`}
        />
        <div className="absolute inset-0 bg-precision-grid animate-precision-grid pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-[#080809]/65 to-[#080809]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080809]/92 via-[#080809]/55 to-transparent" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
              <span>Automotive Intelligence</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="text-[#A1A1AA]">Engineered for Decisions</span>
            </div>

            <h1
              className="font-display font-semibold tracking-tight text-[#F5F5F7] leading-[0.98]"
              style={{ fontSize: 'clamp(2.65rem, 6vw, 5.25rem)' }}
            >
              {['BEYOND', 'THE', 'MACHINE.'].map((word, idx) => (
                <span
                  key={word}
                  className={effectiveMotion === 'off' ? 'inline-block mr-[0.26em]' : 'inline-block mr-[0.26em] animate-word-reveal'}
                  style={
                    effectiveMotion === 'off'
                      ? undefined
                      : { animationDelay: `${idx * 110}ms` }
                  }
                >
                  {word}
                </span>
              ))}
            </h1>

            <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
              Understand the economics behind every vehicle. AUTOSTRAT models ex-factory profit pools,
              variant mix margin lift, six-subsystem BOM architecture, CAFE-III compliance, powertrain
              TCO parity, and dealership working capital across 177 passenger vehicles in India.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={launchApp}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Launch Workbench</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <a
                href="#platform"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium text-[#F5F5F7] bg-[#101012]/90 border border-[#252528] rounded-sm hover:border-[#E5A93C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore the Platform</span>
              </a>
            </div>

            <div className="pt-8 border-t border-[#252528]/80 grid grid-cols-3 gap-6 max-w-xl font-mono text-xs tabular-nums">
              <div>
                <div className="text-[11px] text-[#71717A] uppercase">OEM Coverage</div>
                <div className="text-[#F5F5F7] font-semibold mt-1">
                  {telemetryCounts.oems} OEMs
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#71717A] uppercase">Catalog Depth</div>
                <div className="text-[#F5F5F7] font-semibold mt-1">
                  {telemetryCounts.models} India-Spec Models
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#71717A] uppercase">Decision Engines</div>
                <div className="text-[#E5A93C] font-semibold mt-1">
                  {telemetryCounts.engines} Live Simulators
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Narrative 16-Chapter Storytelling */}
      <section id="platform" className="scroll-mt-16 border-b border-[#252528] bg-[#080809] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#252528] pb-8">
            <div className="space-y-3 max-w-2xl">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
                Architecture of Strategic Clarity
              </div>
              <h2
                className="font-display font-semibold tracking-tight text-[#F5F5F7]"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
              >
                Engineering meets corporate strategy across sixteen analytical engines.
              </h2>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                {activeChapter.number} / {String(CHAPTERS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Previous chapter"
                onClick={() => selectChapter((activeChapterIdx - 1 + CHAPTERS.length) % CHAPTERS.length)}
                className="p-2.5 bg-[#101012] border border-[#252528] rounded-sm text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-[#E5A93C] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Next chapter"
                onClick={() => selectChapter((activeChapterIdx + 1) % CHAPTERS.length)}
                className="p-2.5 bg-[#101012] border border-[#252528] rounded-sm text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-[#E5A93C] transition-colors"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Chapter Selector List with Champagne Gold Progress Rail */}
            <div className="lg:col-span-5 lg:max-h-[590px] lg:overflow-y-auto lg:pr-2">
              <div className="relative pl-4 border-l border-[#252528] space-y-1.5">
                <div
                  aria-hidden="true"
                  className="absolute left-[-1px] top-0 w-[2px] bg-[#E5A93C] transition-all duration-300"
                  style={{
                    height: `${((activeChapterIdx + 1) / CHAPTERS.length) * 100}%`,
                  }}
                />
                {CHAPTERS.map((chap, idx) => {
                  const active = idx === activeChapterIdx;
                  return (
                    <button
                      key={chap.number}
                      ref={(el) => {
                        chapterBtnRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => {
                        soundEngine.play('tick');
                        setActiveChapterIdx(idx);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-sm border transition-colors ${
                        active
                          ? 'bg-[#101012] border-[#E5A93C]'
                          : 'bg-transparent border-[#252528] hover:bg-[#101012]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span className={active ? 'text-[#E5A93C]' : 'text-[#71717A]'}>
                          CHAPTER {chap.number}
                        </span>
                        <span className="text-[#A1A1AA]">{chap.label}</span>
                      </div>
                      <div className="font-display text-sm font-medium text-[#F5F5F7] mt-1 leading-snug">
                        {chap.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Chapter Photography & Context Canvas */}
            <div className="lg:col-span-7 bg-[#101012] border border-[#252528] rounded-sm overflow-hidden sticky top-24">
              <div className="aspect-video w-full bg-[#121215] relative overflow-hidden border-b border-[#252528]">
                <img
                  key={activeChapter.number}
                  src={activeChapter.image}
                  alt={activeChapter.imageAlt}
                  className={`w-full h-full object-cover object-center ${
                    effectiveMotion === 'off' ? '' : 'animate-frame-fade'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101012] via-transparent to-transparent pointer-events-none" />
                {activeChapter.badgeText && (
                  <div className="absolute top-4 left-4 right-4 flex justify-start">
                    <div className="font-mono text-[10.5px] sm:text-xs text-[#E5A93C] bg-[#080809]/90 border border-[#252528] px-3 py-1.5 rounded-sm tracking-wider uppercase">
                      {activeChapter.badgeText}
                    </div>
                  </div>
                )}
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div className="font-mono text-xs text-[#E5A93C] tracking-wider uppercase">
                    Chapter {activeChapter.number} — {activeChapter.label}
                  </div>
                  <div className="font-mono text-xs text-[#F5F5F7] bg-[#080809]/85 border border-[#252528] px-2.5 py-1 rounded-sm tabular-nums">
                    {activeChapter.metricValue}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F5F7] leading-tight">
                  {activeChapter.title}
                </h3>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  {activeChapter.summary}
                </p>
                <div className="pt-4 border-t border-[#252528] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono text-[#71717A] uppercase">
                      {activeChapter.metricLabel}
                    </div>
                    <div className="font-mono text-sm font-semibold text-[#F5F5F7] mt-0.5 tabular-nums">
                      {activeChapter.metricValue}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={launchApp}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C] hover:text-[#F0BC52] transition-colors"
                  >
                    <span>Explore inside Workbench</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Vehicle Universe Gallery */}
      <section id="universe" className="scroll-mt-16 border-b border-[#252528] bg-[#101012] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
                  The Vehicle Universe
                </div>
                <h2
                  className="font-display font-semibold tracking-tight text-[#F5F5F7]"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                >
                  177 Indian Passenger Vehicles. Nineteen Manufacturers.
                </h2>
                <p className="text-sm text-[#A1A1AA]">
                  Authentic OEM showroom photography paired with baseline ex-showroom pricing and powertrain architecture across Core Volume, Challenger, and EV &amp; Luxury tiers.
                </p>
              </div>

              {/* OEM Tier Filter Bar */}
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Showroom OEM Tier Filter">
                {OEM_TIERS.map((tier) => {
                  const tierActive = galleryTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="tab"
                      aria-selected={tierActive}
                      onClick={() => handleSelectGalleryTier(tier.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                        tierActive
                          ? 'bg-[#151518] text-[#E5A93C] border-[#E5A93C]'
                          : 'bg-[#080809] text-[#A1A1AA] border-[#252528] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Brand Selector Strip */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[#252528]" role="tablist" aria-label="Showroom OEM Filter">
              {visibleGalleryOems.map((oem) => {
                const active = galleryOem === oem.id;
                const oemCount = VEHICLE_CATALOG.filter((v) => v.oemId === oem.id).length;
                return (
                  <button
                    key={oem.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      soundEngine.play('tick');
                      setGalleryOem(oem.id as Exclude<OEMId, 'custom'>);
                    }}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#151518] text-[#F5F5F7] border-[#E5A93C]'
                        : 'bg-[#080809] text-[#A1A1AA] border-[#252528] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {oem.name} ({oemCount})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryVehicles.map((v, idx) => (
              <div
                key={v.id}
                style={
                  effectiveMotion === 'off'
                    ? undefined
                    : { animationDelay: `${Math.min(idx * 25, 320)}ms` }
                }
                className={`group bg-[#080809] border border-[#252528] rounded-sm overflow-hidden hover:border-[#E5A93C] hover:shadow-[0_0_0_1px_rgba(229,169,60,0.22)] transition-all flex flex-col ${
                  effectiveMotion === 'off' ? '' : 'animate-card-stagger'
                }`}
              >
                <div className="aspect-video w-full bg-[#121215] border-b border-[#252528] overflow-hidden">
                  <VehicleImage vehicle={v} className="group-hover:scale-[1.03]" />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-[#F5F5F7] truncate">
                        {v.name}
                      </h3>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#E5A93C] shrink-0">
                        {formatLakhs(v.startingExShowroomLakhs, numberFormat)}
                      </span>
                    </div>
                    <div className="text-xs text-[#A1A1AA] mt-1">
                      {v.segmentDetail} · {v.powertrain.split(' ')[0]}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#252528] flex items-center justify-between text-[11px] font-mono tabular-nums text-[#71717A]">
                    <span>{v.dimensions.lengthMm} mm</span>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.play('activate');
                        if (user) {
                          navigate(`/app/vehicles/${v.slug}`);
                        } else {
                          navigate(`/login?redirect=/app/vehicles/${v.slug}`);
                        }
                      }}
                      className="text-[#F5F5F7] hover:text-[#E5A93C] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Inspect Model</span>
                      <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#252528] pt-6 text-xs text-[#A1A1AA]">
            <span className="font-mono tabular-nums">
              Displaying all {galleryVehicles.length} {OEM_TABS.find((o) => o.id === galleryOem)?.name} models ({VEHICLE_CATALOG.length} total cataloged across 19 OEMs).
            </span>
            <button
              type="button"
              onClick={launchApp}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C] hover:text-[#F0BC52]"
            >
              <span>Open 177-Model Showroom &amp; Benchmarking</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </section>

      {/* Architectural Powertrain Transition Strip: ICE vs Strong Hybrid vs BEV */}
      <section className="border-b border-[#252528] bg-[#080809] py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
                Powertrain Engineering Transitions
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F5F7] mt-1">
                Compare ICE, Strong Hybrid, and Born-Electric architectures in real time.
              </h2>
            </div>
            <span className="text-xs font-mono text-[#71717A]">
              Select an architecture to load directly in the live simulator below
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                id: 'hyundai-creta',
                arch: '01 / ICE Architecture',
                title: '1.5L NA / Turbo ICE Baseline',
                img: '/cars/creta.webp',
                spec: '85%+ Local DVA · Low Capex Entry · ~148 g/km CO2',
              },
              {
                id: 'maruti-grand-vitara',
                arch: '02 / Strong Hybrid Architecture',
                title: 'Series-Parallel e-CVT Bridge',
                img: '/hero/hero-toyota-hyryder.webp',
                spec: '27.9 km/l Efficiency · Zero Range Anxiety · CAFE Buffer',
              },
              {
                id: 'mahindra-be6',
                arch: '03 / Born-Electric BEV',
                title: 'Skateboard LFP / Blade Architecture',
                img: '/hero/hero-mahindra-be6.webp',
                spec: 'Zero Tailpipe CO2 · PLI 13–18% Gate · 5-Yr TCO Parity',
              },
            ].map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  handleSelectDemoVehicle(card.id);
                  document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`group text-left bg-[#101012] border rounded-sm overflow-hidden transition-all ${
                  demoVehicleId === card.id
                    ? 'border-[#E5A93C]'
                    : 'border-[#252528] hover:border-[#E5A93C]/70'
                }`}
              >
                <div className="aspect-[16/9] w-full bg-[#121215] border-b border-[#252528] overflow-hidden relative">
                  <img
                    src={card.img}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101012] via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-3 font-mono text-[10.5px] uppercase tracking-wider text-[#E5A93C]">
                    {card.arch}
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <div className="font-display text-sm font-semibold text-[#F5F5F7] group-hover:text-[#E5A93C] transition-colors">
                    {card.title}
                  </div>
                  <div className="text-[11px] font-mono text-[#A1A1AA]">{card.spec}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Unauthenticated Interactive Platform Demonstration */}
      <section id="demo" className="scroll-mt-16 border-b border-[#252528] bg-[#080809] bg-precision-grid py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
                Interactive Platform Demonstration
              </div>
              <h2
                className="font-display font-semibold tracking-tight text-[#F5F5F7]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Test live unit economics &amp; powertrain parity directly.
              </h2>
              <p className="text-sm text-[#A1A1AA]">
                Powered by AUTOSTRAT’s deterministic calculation engine. Adjust monthly volume, discounting,
                battery cell cost, and DVA compliance in real time.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {DEMO_VEHICLES.map((id) => {
                const v = VEHICLE_CATALOG.find((item) => item.id === id);
                if (!v) return null;
                const active = demoVehicle.id === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectDemoVehicle(id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#151518] text-[#E5A93C] border-[#E5A93C]'
                        : 'bg-[#101012] text-[#A1A1AA] border-[#252528] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {v.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-4 bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#252528]">
                <div className="w-24 aspect-video rounded-sm border border-[#252528] overflow-hidden shrink-0">
                  <VehicleImage vehicle={demoVehicle} compact />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#A1A1AA]">{demoVehicle.oemName}</div>
                  <div className="font-display text-base font-semibold text-[#F5F5F7] truncate">
                    {demoVehicle.name}
                  </div>
                  <div className="text-xs font-mono text-[#E5A93C]">
                    Base Ex-Showroom {formatLakhs(demoVehicle.startingExShowroomLakhs, numberFormat)}
                  </div>
                </div>
              </div>

              <SliderControl
                label="Monthly Volume Run-Rate"
                value={demoVolume}
                min={500}
                max={Math.max(25000, demoVehicle.profitPoolDefaults.monthlyVolume * 2)}
                step={100}
                displayValue={`${demoVolume.toLocaleString('en-IN')} u/mo`}
                onChange={setDemoVolume}
              />

              <SliderControl
                label="Variable Consumer Discounting"
                value={demoDiscount}
                min={0}
                max={9}
                step={0.1}
                displayValue={`${demoDiscount.toFixed(1)}%`}
                onChange={setDemoDiscount}
              />

              <SliderControl
                label="Battery Cell Cost Assumption"
                value={demoCellCost}
                min={65}
                max={140}
                step={1}
                displayValue={`$${demoCellCost}/kWh`}
                onChange={setDemoCellCost}
              />

              <SliderControl
                label="Domestic Value Addition (PLI Gate)"
                value={demoDva}
                min={20}
                max={80}
                step={1}
                displayValue={`${demoDva}% (${demoTco.pliEligible ? 'PLI Eligible' : 'Below 50%'})`}
                onChange={setDemoDva}
              />

              <div className="p-3 bg-[#151518] border border-[#252528] rounded-sm text-[11px] text-[#A1A1AA] leading-relaxed">
                <span className="text-[#E5A93C] font-mono uppercase">Baseline vs Simulation:</span>{' '}
                Starting ex-showroom pricing and physical dimensions reflect verified catalog baselines;
                realization margin, overhead allocation, and cell pricing are interactive user model inputs.
              </div>
            </div>

            <div className="xl:col-span-8 bg-[#101012] border border-[#252528] rounded-sm p-5 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-[#252528]">
                <div>
                  <div className="text-[11px] text-[#71717A]">Quarterly Revenue</div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-[#F5F5F7] mt-0.5">
                    {formatCrores(demoProfit.quarterlyRevenueCr, numberFormat)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#71717A]">Quarterly EBITDA</div>
                  <div
                    className={`font-mono text-lg font-semibold tabular-nums mt-0.5 ${
                      demoProfit.ebitdaCr >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    {formatCrores(demoProfit.ebitdaCr, numberFormat)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#71717A]">Contribution / Unit</div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-[#E5A93C] mt-0.5">
                    {formatInrExact(demoProfit.contributionMarginPerVehicleInr, numberFormat)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#71717A]">BEV 5-Yr Parity</div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] mt-0.5">
                    {demoTco.crossoverKmIceVsBev !== null
                      ? `${demoTco.crossoverKmIceVsBev.toLocaleString('en-IN')} km/yr`
                      : '>50k km/yr'}
                  </div>
                </div>
              </div>

              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={demoProfit.chartSeries} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke="#252528" strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="volumeLabel"
                      stroke="#71717A"
                      tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                      axisLine={{ stroke: '#252528' }}
                    />
                    <YAxis
                      yAxisId="left"
                      stroke="#71717A"
                      tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                      axisLine={{ stroke: '#252528' }}
                      tickFormatter={(v) => `₹${v}`}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      stroke="#71717A"
                      tick={{ fill: '#10B981', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                      axisLine={{ stroke: '#252528' }}
                      tickFormatter={(v) => `₹${v}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#080809',
                        border: '1px solid #252528',
                        borderRadius: '2px',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '11px',
                        color: '#F5F5F7',
                      }}
                    />
                    <Bar
                      yAxisId="left"
                      dataKey="revenueCr"
                      fill="#E5A93C"
                      fillOpacity={0.82}
                      barSize={28}
                      isAnimationActive={false}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="ebitdaCr"
                      stroke="#10B981"
                      strokeWidth={2}
                      dot={{ r: 3, fill: '#10B981' }}
                      isAnimationActive={false}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#252528] text-xs text-[#A1A1AA]">
                <span>
                  Unlock all 16 modules (Unit Economics, Variant Mix, BOM &amp; VAVE, Powertrain TCO, CAFE-III, Plant Arbitrage, Dealer Capital, On-Road &amp; Residual, Price-Value Matrix, Cannibalization, BaaS, Elasticity, Network Expansion, Launch Funnel, Channel Mix, and After-Sales LTV) + Cloud Scenarios.
                </span>
                <button
                  type="button"
                  onClick={launchApp}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93C] hover:text-[#F0BC52]"
                >
                  <span>Open Full Workbench</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Methodology & Credibility */}
      <section id="methodology" className="scroll-mt-16 border-b border-[#252528] bg-[#101012] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
              Methodology &amp; Analytical Rigor
            </div>
            <h2
              className="font-display font-semibold tracking-tight text-[#F5F5F7]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}
            >
              Transparent formulas. Verified assumptions. Zero black-box estimates.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            <div className="bg-[#080809] border border-[#252528] rounded-sm p-5 space-y-3">
              <TrendingUp className="w-5 h-5 text-[#E5A93C]" strokeWidth={1.5} />
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                Unit Economics &amp; Margin Pools
              </h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Computes net realization after variable discounting, quarterly contribution pools, fixed plant overhead absorption, and 5×5 ASP-volume EBITDA sensitivity.
              </p>
            </div>

            <div className="bg-[#080809] border border-[#252528] rounded-sm p-5 space-y-3">
              <Layers className="w-5 h-5 text-[#E5A93C]" strokeWidth={1.5} />
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                BOM Should-Cost &amp; VAVE
              </h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Allocates direct bill of materials across six subsystems and models customs duty drag, localization delta, and Tier-1 regional cluster freight impacts.
              </p>
            </div>

            <div className="bg-[#080809] border border-[#252528] rounded-sm p-5 space-y-3">
              <Zap className="w-5 h-5 text-[#E5A93C]" strokeWidth={1.5} />
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                Powertrain TCO &amp; PLI Policy
              </h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Evaluates ICE, Strong Hybrid, and BEV 5-year total cost of ownership alongside 50% DVA compliance for 13–18% PLI Auto Scheme margin uplift.
              </p>
            </div>

            <div className="bg-[#080809] border border-[#252528] rounded-sm p-5 space-y-3">
              <Database className="w-5 h-5 text-[#E5A93C]" strokeWidth={1.5} />
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                Data Sourcing &amp; Limits
              </h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Vehicle photography is sourced from official OEM portals (recorded in the Asset Manifest); financial baselines distinguish reference prices from illustrative modeling assumptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Executive "About" & Contact Section */}
      <section id="about" className="scroll-mt-16 border-b border-[#252528] bg-[#101012] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#E5A93C]">
                Executive Profile &amp; Contact
              </div>
              <h2
                className="font-display font-semibold tracking-tight text-[#F5F5F7] leading-[1.08]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Finance, Analytics, and Governance — Built for Institutional Precision.
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#A1A1AA] leading-relaxed">
              <p>
                <span className="text-[#F5F5F7] font-medium">Praktan Vishal Borate</span> is a corporate strategy
                and automotive finance specialist uniting rigorous analytical foundations (B.Com Honours at NMIMS and
                CS Executive) with institutional financial modeling, VAVE cost engineering, and CAFE-III / PLI
                regulatory economics.
              </p>
              <p>
                AUTOSTRAT translates component bills of materials, trim mix elasticity, factory capacity absorption,
                and dealer floorplan financing into deterministic decision architecture for product planners, OEM CFO
                teams, and automotive sector analysts.
              </p>
            </div>

            <div className="pt-2 border-t border-[#252528] space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#71717A]">
                Core Competencies
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 text-xs text-[#F5F5F7]">
                {[
                  'Business Analysis',
                  'Data Analysis',
                  'Corporate Law',
                  'Corporate Governance',
                  'Business Communications',
                  'Automotive Unit Economics',
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-2 py-1 border-b border-[#252528]/60">
                    <span className="w-1.5 h-1.5 bg-[#E5A93C] shrink-0" aria-hidden="true" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#080809] border border-[#252528] rounded-sm p-6 sm:p-8 space-y-5">
            <div className="border-b border-[#252528] pb-4">
              <div className="font-display text-xl font-semibold text-[#F5F5F7]">
                Praktan Vishal Borate
              </div>
              <div className="text-xs font-mono text-[#E5A93C] mt-1">
                Automotive Strategy · Corporate Finance &amp; Governance
              </div>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm">
              <a
                href="tel:+919594553525"
                className="flex items-center justify-between gap-3 py-2 border-b border-[#252528]/70 text-[#F5F5F7] hover:text-[#E5A93C] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E5A93C] shrink-0" strokeWidth={1.5} />
                  <span className="font-mono tabular-nums">+91 95945 53525</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A]" strokeWidth={1.5} />
              </a>

              <a
                href="mailto:boratepraktan05@gmail.com"
                className="flex items-center justify-between gap-3 py-2 border-b border-[#252528]/70 text-[#F5F5F7] hover:text-[#E5A93C] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-[#E5A93C] shrink-0" strokeWidth={1.5} />
                  <span className="font-mono truncate">boratepraktan05@gmail.com</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] shrink-0" strokeWidth={1.5} />
              </a>

              <a
                href="https://www.linkedin.com/in/boratepraktan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 py-2 border-b border-[#252528]/70 text-[#F5F5F7] hover:text-[#E5A93C] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <Linkedin className="w-4 h-4 text-[#E5A93C] shrink-0" strokeWidth={1.5} />
                  <span className="font-mono truncate">linkedin.com/in/boratepraktan</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] shrink-0" strokeWidth={1.5} />
              </a>

              <div className="flex items-center gap-2.5 py-1 text-[#A1A1AA]">
                <MapPin className="w-4 h-4 text-[#E5A93C] shrink-0" strokeWidth={1.5} />
                <span>Mumbai &amp; Navi Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="border-b border-[#252528] bg-[#080809] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <div className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#E5A93C]">
            AUTOSTRAT Platform
          </div>
          <h2
            className="font-display font-semibold tracking-tight text-[#F5F5F7] max-w-3xl mx-auto leading-[1.04]"
            style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.75rem)' }}
          >
            SEE THE BUSINESS BEHIND THE VEHICLE.
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto">
            Enter the full analytical workspace across all 177 models, 19 OEMs, and 16 economic &amp; strategy engines, save scenario snapshots, and benchmark OEM economics side by side.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={launchApp}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52] transition-colors"
            >
              <span>Launch AUTOSTRAT</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </section>

      {/* Minimal Editorial Footer */}
      <footer className="bg-[#080809] py-10 px-5 sm:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-[#71717A]">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold tracking-[0.2em] text-[#F5F5F7]">
              AUTOSTRAT
            </span>
            <span>·</span>
            <span>Automotive Strategy &amp; Unit Economics Intelligence</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#platform" className="hover:text-[#F5F5F7] transition-colors">
              Platform
            </a>
            <a href="#about" className="hover:text-[#F5F5F7] transition-colors">
              About
            </a>
            <button type="button" onClick={() => setFooterModal('methodology')} className="hover:text-[#F5F5F7]">
              Methodology
            </button>
            <button type="button" onClick={() => setFooterModal('sources')} className="hover:text-[#F5F5F7]">
              Data Sources
            </button>
            <button type="button" onClick={() => setFooterModal('privacy')} className="hover:text-[#F5F5F7]">
              Privacy
            </button>
            <button type="button" onClick={() => setFooterModal('terms')} className="hover:text-[#F5F5F7]">
              Terms
            </button>
            <button type="button" onClick={() => setFooterModal('contact')} className="hover:text-[#F5F5F7]">
              Contact
            </button>
            <button type="button" onClick={() => setFooterModal('credits')} className="text-[#E5A93C] hover:text-[#F0BC52]">
              Image Credits ({ASSET_SUMMARY.acquiredCount}/{ASSET_SUMMARY.totalModels})
            </button>
          </div>
        </div>
      </footer>

      {/* Footer Reference Modal */}
      {footerModal && (
        <div
          className="fixed inset-0 z-50 bg-[#080809]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#101012] border border-[#252528] rounded-sm max-w-2xl w-full max-h-[82vh] flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-[#252528] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E5A93C]" strokeWidth={1.5} />
                <h3 className="font-display text-sm font-semibold text-[#F5F5F7] uppercase tracking-wider">
                  {footerModal === 'credits'
                    ? 'OEM Photography & Asset Attribution Manifest'
                    : footerModal === 'methodology'
                      ? 'Financial & Engineering Methodology'
                      : footerModal === 'sources'
                        ? 'Data Sources & Analytical Scope'
                        : footerModal === 'privacy'
                          ? 'Privacy & Data Isolation'
                          : footerModal === 'terms'
                            ? 'Terms & Modeling Disclaimers'
                            : 'Platform Contact'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFooterModal(null)}
                aria-label="Close modal"
                className="p-1 text-[#A1A1AA] hover:text-[#F5F5F7]"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs text-[#A1A1AA] leading-relaxed">
              {footerModal === 'credits' && (
                <>
                  <p>
                    {ASSET_SUMMARY.acquiredCount} of {ASSET_SUMMARY.totalModels} vehicle primary photographs,{' '}
                    {ASSET_SUMMARY.totalAngleAssets} multi-angle gallery views, and {HERO_ASSETS.length} hero
                    assets were acquired from official Indian OEM websites and showroom portals and stored locally as
                    WebP assets. All external OEM photography is tagged{' '}
                    <span className="font-mono text-[#E5A93C]">development-only-unreviewed</span> for attribution and
                    licensing review prior to commercial redistribution. The remaining {ASSET_SUMMARY.fallbackCount}{' '}
                    models (WAF/403-protected manufacturer portals across VinFast, Mercedes-Benz, and Audi, plus
                    unpublished regional models) render structured specification plate fallbacks.
                  </p>
                  <div className="border border-[#252528] rounded-sm divide-y divide-[#252528] max-h-72 overflow-y-auto font-mono text-[11px]">
                    {Object.values(VEHICLE_ASSET_MANIFEST).map((rec) => (
                      <div key={rec.slug} className="px-3 py-2 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[#F5F5F7] truncate">
                            {rec.oemName} — {rec.name}
                          </div>
                          <div className="text-[#71717A] truncate">{rec.sourceUrl}</div>
                        </div>
                        <span
                          className={`shrink-0 ${
                            rec.status === 'acquired' ? 'text-[#10B981]' : 'text-[#E5A93C]'
                          }`}
                        >
                          {rec.status === 'acquired' ? `${rec.width}×${rec.height}` : 'SPEC PLATE'}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {footerModal === 'methodology' && (
                <div className="space-y-2">
                  <p>
                    AUTOSTRAT implements 16 deterministic financial and corporate strategy models: Quarterly Profit-Pool &amp; 5×5 ASP/Volume Sensitivity, Variant Mix &amp; Feature-Margin Optimization, Six-Subsystem BOM Should-Cost &amp; VAVE Bridge, ICE vs Strong Hybrid vs BEV 5-Year TCO with PLI 50% DVA Gating, CAFE-III Weight-Linked CO2 &amp; Super-Credit Compliance, Plant Fixed-Cost Absorption &amp; Export FOB Arbitrage, FADA 21-Day Dealer Floorplan Stress Testing, On-Road EMI &amp; 5-Year Residual Valuation, Competitive Price-Value Matrix, Portfolio Cannibalization Overlap, BaaS vs. Outright EV Model, Price Elasticity &amp; Promo Optimizer, Metro vs. Tier-2/3 Network Expansion, Launch Funnel &amp; Waiting-Period Churn, Retail vs. Fleet Channel Mix, and 7-Year After-Sales &amp; Connected-Car LTV.
                  </p>
                  <p>
                    All equations run synchronously client-side with zero probabilistic fabrication.
                  </p>
                </div>
              )}

              {footerModal === 'sources' && (
                <div className="space-y-2">
                  <p>
                    Publicly announced Indian passenger vehicle starting ex-showroom pricing, powertrain options, and
                    dimensional classifications anchor the 177-model catalog across 19 manufacturers spanning Core
                    Volume Leaders (Maruti Suzuki, Hyundai, Tata Motors, Mahindra, Toyota, JSW MG Motor), Global &amp;
                    Challenger OEMs (Kia, Honda, Škoda, Renault, Nissan, Volkswagen, Citroën), and EV &amp; Luxury OEMs
                    (VinFast, BYD, Jeep, BMW, Mercedes-Benz, Audi).
                  </p>
                  <p>
                    Internal OEM gross margin %, overhead allocations, BOM subsystem splits, and dealer stock days represent
                    illustrative institutional modeling baselines adjustable by the analyst.
                  </p>
                </div>
              )}

              {footerModal === 'privacy' && (
                <p>
                  Authenticated profiles and saved simulation scenarios are stored privately per authenticated user ID in
                  Firebase Firestore, enforced by zero-trust security rules requiring strict ownership (`ownerId == uid`)
                  and verified email tokens on writes.
                </p>
              )}

              {footerModal === 'terms' && (
                <p>
                  AUTOSTRAT outputs are decision-support models intended for strategic analysis and should not be
                  interpreted as audited OEM financial statements or investment advice.
                </p>
              )}

              {footerModal === 'contact' && (
                <div className="space-y-2">
                  <p>
                    Praktan Vishal Borate — Automotive Strategy, Corporate Finance &amp; Governance (Mumbai &amp; Navi Mumbai, India).
                  </p>
                  <p className="font-mono text-[#F5F5F7]">
                    Tel: +91 95945 53525 · Email: boratepraktan05@gmail.com
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  BatteryCharging,
  Bell,
  Bookmark,
  Building2,
  Calculator,
  Car,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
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
  LogOut,
  Menu,
  Percent,
  Scale,
  Search,
  Settings,
  ShieldPlus,
  SlidersHorizontal,
  Store,
  TrendingUp,
  Volume2,
  VolumeX,
  Warehouse,
  X,
  Zap,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { VEHICLE_CATALOG } from '../data/vehicles';
import { formatLakhs } from '../lib/format';
import { navigate } from '../lib/router';
import { soundEngine } from '../lib/sound';
import { VehicleModel } from '../types/automotive';

interface AppShellProps {
  pathname: string;
  activeVehicle: VehicleModel;
  onSelectVehicle: (vehicleId: string) => void;
  onOpenCommandPalette: () => void;
  onOpenSaveModal: () => void;
  children: React.ReactNode;
}

interface NavGroup {
  label: string;
  items: Array<{
    path: string;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Intelligence',
    items: [
      { path: '/app/overview', label: 'Overview', icon: LayoutDashboard },
      { path: '/app/vehicles', label: 'Vehicle Showroom', icon: Compass },
      { path: '/app/oem-intelligence', label: '19-OEM Matrix', icon: Grid3X3 },
      { path: '/app/segment-heatmap', label: 'Segment Explorer', icon: BarChart3 },
      { path: '/app/regulatory-radar', label: 'Policy & RTO Radar', icon: Scale },
      { path: '/app/benchmarking', label: 'Benchmarking', icon: GitCompareArrows },
    ],
  },
  {
    label: 'Decision Engines (01–08)',
    items: [
      { path: '/app/unit-economics', label: 'Unit Economics', icon: TrendingUp },
      { path: '/app/variant-mix', label: 'Variant Mix', icon: SlidersHorizontal },
      { path: '/app/bom', label: 'BOM & VAVE', icon: Layers },
      { path: '/app/powertrain', label: 'Powertrain & PLI', icon: Zap },
      { path: '/app/cafe-compliance', label: 'CAFE-III & CO2', icon: Leaf },
      { path: '/app/manufacturing', label: 'Plant & Export', icon: Factory },
      { path: '/app/dealer-economics', label: 'Dealer Capital', icon: Warehouse },
      { path: '/app/on-road-financing', label: 'On-Road & Residual', icon: Calculator },
    ],
  },
  {
    label: 'Strategy & GTM (09–16)',
    items: [
      { path: '/app/competitive-benchmark', label: 'Price-Value Matrix', icon: Crosshair },
      { path: '/app/cannibalization', label: 'Cannibalization', icon: GitMerge },
      { path: '/app/baas', label: 'BaaS vs. Outright', icon: BatteryCharging },
      { path: '/app/price-elasticity', label: 'Price Elasticity', icon: Percent },
      { path: '/app/network-expansion', label: 'Network Expansion', icon: Store },
      { path: '/app/launch-funnel', label: 'Launch Funnel & CAC', icon: Filter },
      { path: '/app/channel-mix', label: 'Retail vs. Fleet', icon: Building2 },
      { path: '/app/aftersales-ltv', label: 'After-Sales LTV', icon: ShieldPlus },
    ],
  },
  {
    label: 'Workspace',
    items: [
      { path: '/app/scenarios', label: 'Saved Scenarios', icon: Bookmark },
      { path: '/app/reports', label: 'Methodology & Exports', icon: FileSpreadsheet },
      { path: '/app/settings', label: 'Settings', icon: Settings },
    ],
  },
];

function getBreadcrumb(pathname: string, activeVehicle: VehicleModel): string[] {
  if (pathname.startsWith('/app/vehicles/')) {
    return ['Showroom', activeVehicle.name];
  }
  const match = NAV_GROUPS.flatMap((g) => g.items).find((i) => pathname === i.path);
  if (match) return ['Workbench', match.label];
  return ['Workbench', 'Overview'];
}

export const AppShell: React.FC<AppShellProps> = ({
  pathname,
  activeVehicle,
  onSelectVehicle,
  onOpenCommandPalette,
  onOpenSaveModal,
  children,
}) => {
  const { user, profile, isDemoUser, logout } = useAuth();
  const { soundEnabled, setSoundEnabled, numberFormat } = usePreferences();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [vehicleMenuOpen, setVehicleMenuOpen] = useState(false);
  const [vehicleQuery, setVehicleQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const vehicleMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (vehicleMenuRef.current && !vehicleMenuRef.current.contains(target)) {
        setVehicleMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const breadcrumbs = getBreadcrumb(pathname, activeVehicle);
  const filteredVehicles = useMemo(() => {
    const q = vehicleQuery.trim().toLowerCase();
    if (!q) return VEHICLE_CATALOG;
    return VEHICLE_CATALOG.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.oemName.toLowerCase().includes(q) ||
        v.segmentDetail.toLowerCase().includes(q)
    );
  }, [vehicleQuery]);

  const displayName =
    profile?.displayName || user?.displayName || user?.email?.split('@')[0] || 'Analyst';
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const handleNav = (path: string) => {
    soundEngine.play('tick');
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-[#080809] text-[#F5F5F7] flex">
      {/* Desktop Collapsible Left Sidebar */}
      <aside
        aria-label="Workspace Navigation"
        className={`hidden lg:flex flex-col border-r border-[#252528] bg-[#101012] shrink-0 transition-[width] duration-200 ${
          sidebarCollapsed ? 'w-16' : 'w-60'
        }`}
      >
        <div className="h-14 px-3.5 border-b border-[#252528] flex items-center justify-between gap-2">
          {!sidebarCollapsed && (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="font-display text-sm font-semibold tracking-[0.2em] text-[#F5F5F7] truncate"
            >
              AUTOSTRAT
            </button>
          )}
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 text-[#71717A] hover:text-[#F5F5F7] rounded-sm hover:bg-[#151518] mx-auto lg:mx-0"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2.5 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1">
              {!sidebarCollapsed && (
                <div className="px-2.5 pb-1 text-[10px] font-mono uppercase tracking-[0.16em] text-[#71717A]">
                  {group.label}
                </div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.path ||
                  (item.path === '/app/vehicles' && pathname.startsWith('/app/vehicles/'));
                return (
                  <button
                    key={item.path}
                    type="button"
                    title={sidebarCollapsed ? item.label : undefined}
                    onClick={() => handleNav(item.path)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-sm border text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#151518] border-[#E5A93C] text-[#F5F5F7]'
                        : 'border-transparent text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-[#151518]/60'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#E5A93C]' : 'text-[#71717A]'
                      }`}
                      strokeWidth={1.5}
                    />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-2.5 border-t border-[#252528]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full px-2.5 py-2 text-[11px] font-mono text-[#71717A] hover:text-[#E5A93C] text-left truncate"
          >
            {sidebarCollapsed ? 'Web' : 'Public Showcase →'}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#080809]/80 backdrop-blur-sm flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-68 max-w-[85vw] bg-[#101012] border-r border-[#252528] h-full flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-14 px-4 border-b border-[#252528] flex items-center justify-between">
              <span className="font-display text-sm font-semibold tracking-[0.2em] text-[#F5F5F7]">
                AUTOSTRAT
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-[#A1A1AA]"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-5">
              {NAV_GROUPS.map((group) => (
                <div key={group.label} className="space-y-1">
                  <div className="px-2 pb-1 text-[10px] font-mono uppercase tracking-[0.16em] text-[#71717A]">
                    {group.label}
                  </div>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.path;
                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleNav(item.path)}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-sm border text-xs font-medium ${
                          active
                            ? 'bg-[#151518] border-[#E5A93C] text-[#F5F5F7]'
                            : 'border-transparent text-[#A1A1AA]'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#E5A93C]' : 'text-[#71717A]'
                          }`}
                          strokeWidth={1.5}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Utility Bar */}
        <header className="sticky top-0 z-30 h-14 bg-[#080809]/92 backdrop-blur-md border-b border-[#252528] px-4 lg:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 text-[#A1A1AA] hover:text-[#F5F5F7] border border-[#252528] rounded-sm"
            >
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            </button>

            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs">
              <span className="text-[#71717A]">{breadcrumbs[0]}</span>
              <span className="text-[#71717A]">/</span>
              <span className="text-[#F5F5F7] font-medium truncate">{breadcrumbs[1]}</span>
            </nav>

            {/* Quick Vehicle Selector */}
            <div ref={vehicleMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setVehicleMenuOpen((o) => !o)}
                className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-[#101012] border border-[#252528] rounded-sm text-xs hover:border-[#E5A93C] transition-colors max-w-[230px]"
              >
                <Car className="w-3.5 h-3.5 text-[#E5A93C] shrink-0" strokeWidth={1.5} />
                <span className="truncate font-medium text-[#F5F5F7]">{activeVehicle.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#71717A] shrink-0" strokeWidth={1.5} />
              </button>

              {vehicleMenuOpen && (
                <div className="absolute left-0 mt-1.5 w-80 bg-[#101012] border border-[#252528] rounded-sm shadow-2xl z-40 overflow-hidden">
                  <div className="p-2 border-b border-[#252528] flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-[#71717A]" strokeWidth={1.5} />
                    <input
                      type="text"
                      value={vehicleQuery}
                      onChange={(e) => setVehicleQuery(e.target.value)}
                      placeholder="Filter 177 vehicles..."
                      className="flex-1 bg-transparent text-xs text-[#F5F5F7] placeholder-[#71717A] focus:outline-none"
                    />
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#252528]/50">
                    {filteredVehicles.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          soundEngine.play('activate');
                          onSelectVehicle(v.id);
                          setVehicleMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 flex items-center justify-between gap-2 text-xs hover:bg-[#151518] ${
                          v.id === activeVehicle.id ? 'bg-[#151518] text-[#E5A93C]' : 'text-[#F5F5F7]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-medium truncate">{v.name}</div>
                          <div className="text-[10.5px] text-[#71717A] truncate">
                            {v.oemName} · {v.segmentDetail}
                          </div>
                        </div>
                        <span className="font-mono text-[11px] tabular-nums text-[#A1A1AA] shrink-0">
                          {formatLakhs(v.startingExShowroomLakhs, numberFormat)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Cmd+K Search Button */}
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden md:inline-flex items-center gap-2 px-2.5 py-1.5 bg-[#101012] border border-[#252528] rounded-sm text-xs text-[#A1A1AA] hover:text-[#F5F5F7] hover:border-[#E5A93C] transition-colors"
            >
              <Search className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Command</span>
              <kbd className="font-mono text-[10px] text-[#71717A] border border-[#252528] px-1 rounded-sm">
                ⌘K
              </kbd>
            </button>

            {/* Save Scenario Shortcut */}
            <button
              type="button"
              onClick={() => {
                soundEngine.play('activate');
                onOpenSaveModal();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#E5A93C] text-[#080809] text-xs font-semibold rounded-sm hover:bg-[#F0BC52] transition-colors whitespace-nowrap"
            >
              <Bookmark className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Save Scenario</span>
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              aria-label={soundEnabled ? 'Mute sound feedback' : 'Enable sound feedback'}
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-1.5 border rounded-sm transition-colors ${
                soundEnabled
                  ? 'bg-[#151518] border-[#E5A93C] text-[#E5A93C]'
                  : 'bg-[#101012] border-[#252528] text-[#71717A] hover:text-[#F5F5F7]'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <VolumeX className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>

            {/* Notifications Popover */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                aria-label="Workspace notifications"
                onClick={() => setNotifOpen((o) => !o)}
                className="p-1.5 bg-[#101012] border border-[#252528] rounded-sm text-[#A1A1AA] hover:text-[#F5F5F7] relative"
              >
                <Bell className="w-4 h-4" strokeWidth={1.5} />
                {user && !user.emailVerified && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-1.5 w-72 bg-[#101012] border border-[#252528] rounded-sm p-3 shadow-2xl z-40 space-y-2.5 text-xs">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#E5A93C]">
                    Workspace Notices
                  </div>
                  {isDemoUser ? (
                    <div className="p-2.5 bg-[#151518] border border-[#252528] rounded-sm text-[#A1A1AA]">
                      Demo Analyst session active ({user?.email}). All 16 engines and scenario ledgers are unlocked for {activeVehicle.oemName} {activeVehicle.name}.
                    </div>
                  ) : user && !user.emailVerified ? (
                    <div className="p-2.5 bg-[#151518] border border-[#E5A93C]/50 rounded-sm space-y-1">
                      <div className="font-medium text-[#F5F5F7]">Verify Email Address</div>
                      <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
                        Verify your inbox link to persist cloud scenarios in Firestore.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          navigate('/app/settings');
                        }}
                        className="text-[11px] text-[#E5A93C] hover:underline"
                      >
                        Open Account Settings &rarr;
                      </button>
                    </div>
                  ) : (
                    <div className="p-2.5 bg-[#151518] border border-[#252528] rounded-sm text-[#A1A1AA]">
                      Cloud scenario sync is active for {activeVehicle.oemName} {activeVehicle.name}.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User Menu */}
            <div ref={userMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((o) => !o)}
                className="inline-flex items-center gap-2 pl-1.5 pr-2 py-1 bg-[#101012] border border-[#252528] rounded-sm hover:border-[#E5A93C] transition-colors"
              >
                <span className="w-6 h-6 rounded-sm bg-[#151518] border border-[#252528] text-[10px] font-mono font-semibold text-[#E5A93C] flex items-center justify-center">
                  {initials || 'AS'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#71717A]" strokeWidth={1.5} />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-60 bg-[#101012] border border-[#252528] rounded-sm shadow-2xl z-40 py-1 text-xs">
                  <div className="px-3 py-2 border-b border-[#252528]">
                    <div className="font-medium text-[#F5F5F7] truncate">{displayName}</div>
                    <div className="text-[11px] text-[#71717A] truncate">
                      {user?.email} {isDemoUser ? '· Demo' : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      navigate('/app/scenarios');
                    }}
                    className="w-full text-left px-3 py-2 text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-[#151518] flex items-center gap-2"
                  >
                    <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Saved Scenarios</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      navigate('/app/settings');
                    }}
                    className="w-full text-left px-3 py-2 text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-[#151518] flex items-center gap-2"
                  >
                    <Settings className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Settings</span>
                  </button>
                  <div className="my-1 border-t border-[#252528]" />
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      void logout().then(() => navigate('/', { replace: true }));
                    }}
                    className="w-full text-left px-3 py-2 text-[#EF4444] hover:bg-[#151518] flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Analytical Viewport */}
        <main className="flex-1 min-w-0 p-4 lg:p-6 flex flex-col gap-5">{children}</main>
      </div>
    </div>
  );
};

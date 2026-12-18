import React, { useState } from 'react';
import {
  Home,
  BarChart3,
  Star,
  Share2,
  Settings,
  RefreshCw,
  Check,
  Lock,
  Search,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export type AppScreenKey =
  | 'dashboard'
  | 'app-usage'
  | 'opportunity-cost'
  | 'weekly-reports'
  | 'goals'
  | 'recovery'
  | 'scrolling-bill'
  | 'settings';

interface PhoneFrameProps {
  time?: string;
  children: React.ReactNode;
  activeTab?: 'today' | 'reports' | 'goals' | 'share' | 'settings';
  onSelectTab?: (tab: 'today' | 'reports' | 'goals' | 'share' | 'settings') => void;
  showBottomNav?: boolean;
  compact?: boolean;
  /** Lock the screen to one height so the phone never resizes between screens. */
  fixedHeight?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  time = '18:44',
  children,
  activeTab = 'today',
  onSelectTab,
  showBottomNav = true,
  compact = false,
  fixedHeight = false,
}) => {
  const navItems: {
    id: 'today' | 'reports' | 'goals' | 'share' | 'settings';
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'today', label: 'Today', icon: <Home className="w-4 h-4" /> },
    { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'goals', label: 'Goals', icon: <Star className="w-4 h-4" /> },
    { id: 'share', label: 'Share', icon: <Share2 className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div
      className={`relative mx-auto rounded-[2.4rem] bg-[#E8E2F8] p-2.5 shadow-xl border border-[#171B4B]/10 ${
        compact ? 'w-full max-w-[300px]' : 'w-full max-w-[332px]'
      }`}
    >
      <div
        className={`bg-[#F4F0FF] rounded-[1.9rem] overflow-hidden flex flex-col border border-white/80 ${
          fixedHeight ? 'h-[680px]' : 'min-h-[540px]'
        }`}
      >
        {/* Android Status Bar */}
        <div className="px-5 pt-3 pb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#171B4B]/80">
          <span className="font-mono tabular-nums">{time}</span>
          <span className="flex items-center gap-1.5 text-[10px] text-[#171B4B]/60">
            <span>▾</span>
            <span>▴</span>
            <span className="inline-block w-2.5 h-3 border border-[#171B4B]/60 rounded-[2px] bg-[#171B4B]/70" />
          </span>
        </div>

        {/* Screen Body */}
        <div className="flex-1 min-h-0 px-4 pb-3 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {children}
        </div>

        {/* Material 3 Bottom Navigation */}
        {showBottomNav && (
          <div className="bg-white/95 border-t border-[#171B4B]/8 px-2 py-2 grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab?.(item.id)}
                  disabled={!onSelectTab}
                  className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-medium transition-colors ${
                    onSelectTab ? 'cursor-pointer' : 'cursor-default'
                  } ${
                    active
                      ? 'text-[#171B4B] font-semibold'
                      : 'text-[#171B4B]/55 hover:text-[#171B4B]'
                  }`}
                >
                  <span
                    className={`px-2.5 py-0.5 rounded-full mb-0.5 transition-colors ${
                      active ? 'bg-[#6424D9]/15 text-[#6424D9]' : ''
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

/* --- HERO COMPACT MOCKUP (Screen 6: Today) --- */
export const HeroPhoneMockup: React.FC = () => (
  <PhoneFrame time="18:44" activeTab="today" compact>
    <h4 className="text-xl font-bold text-[#171B4B] mb-2.5">Today</h4>

    <div className="wyl-hero-card rounded-2xl overflow-hidden text-white shadow-sm mb-2.5">
      <div className="h-1 w-full wyl-gradient-strip" />
      <div className="p-4">
        <p className="text-[9px] font-semibold tracking-wider text-white/70 uppercase">
          Time in selected apps
        </p>
        <p className="text-2xl font-extrabold font-mono tabular-nums mt-0.5">2h 40m</p>
        <p className="text-[9px] font-semibold tracking-wider text-white/70 uppercase mt-2.5">
          Estimated opportunity cost
        </p>
        <p className="text-xl font-extrabold font-mono tabular-nums text-[#FBBF24] mt-0.5">
          ₹667
        </p>
        <p className="text-[9.5px] text-white/75 mt-1.5 leading-snug font-mono tabular-nums">
          2h 40m × ₹500/hour × 50% = ₹667 (estimated)
        </p>
        <p className="text-[9.5px] text-white/60 mt-1">9 apps selected · so far today</p>
      </div>
    </div>

    <div className="flex items-center justify-between text-[10px] text-[#171B4B]/60 px-0.5 mb-2.5">
      <span>Data updated 2 min ago (6:42 pm)</span>
      <RefreshCw className="w-3 h-3 text-[#171B4B]/60" />
    </div>

    <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6 shadow-xs mb-2">
      <p className="text-xs font-bold text-[#171B4B]">Against your baseline</p>
      <p className="text-[10.5px] text-[#171B4B]/70 mt-0.5">Typical day: 3h 10m</p>
      <div className="h-1.5 rounded-full bg-[#F1EEF9] mt-2 overflow-hidden">
        <motion.div
          className="h-full rounded-full wyl-gradient-strip"
          initial={{ width: '0%' }}
          animate={{ width: '78%' }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <p className="text-[10px] text-[#059669] font-medium mt-1.5">
        30m below your typical day so far
      </p>
    </div>

    <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6 shadow-xs">
      <p className="text-xs font-bold text-[#171B4B]">Goal</p>
      <p className="text-[10.5px] text-[#171B4B]/80 mt-0.5">
        Stay within 3h a day in selected apps
      </p>
      <div className="h-1.5 rounded-full bg-[#F1EEF9] mt-2 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[#F59E0B]"
          initial={{ width: '0%' }}
          animate={{ width: '86%' }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <p className="text-[10px] text-[#171B4B]/60 mt-1.5">
        2h 40m of 3h today · on target 5 of 7 days
      </p>
    </div>
  </PhoneFrame>
);

/* --- INTERACTIVE 8-VIEW APP EXPLORER (Section 7) --- */
export const InteractiveAppShowcase: React.FC<{
  activeScreen: AppScreenKey;
  onChangeScreen: (screen: AppScreenKey) => void;
}> = ({ activeScreen, onChangeScreen }) => {
  const [freshText, setFreshText] = useState('Data updated 2 min ago (6:42 pm)');
  const [selectedApps, setSelectedApps] = useState<Record<string, boolean>>({
    Facebook: true,
    Instagram: true,
    Snapchat: true,
    Moj: true,
    Netflix: true,
    YouTube: true,
    Gmail: false,
  });
  const [shareCost, setShareCost] = useState(true);
  const [shareRate, setShareRate] = useState(false);
  const [shareApps, setShareApps] = useState(false);
  const [hourlyChip, setHourlyChip] = useState(500);
  const [factorPct, setFactorPct] = useState(50);

  const mapTabToBottomNav = (): 'today' | 'reports' | 'goals' | 'share' | 'settings' => {
    if (activeScreen === 'dashboard') return 'today';
    if (activeScreen === 'weekly-reports') return 'reports';
    if (activeScreen === 'goals' || activeScreen === 'recovery') return 'goals';
    if (activeScreen === 'scrolling-bill') return 'share';
    return 'settings';
  };

  const handleBottomTabClick = (tab: 'today' | 'reports' | 'goals' | 'share' | 'settings') => {
    if (tab === 'today') onChangeScreen('dashboard');
    if (tab === 'reports') onChangeScreen('weekly-reports');
    if (tab === 'goals') onChangeScreen('goals');
    if (tab === 'share') onChangeScreen('scrolling-bill');
    if (tab === 'settings') onChangeScreen('settings');
  };

  const showBottom = activeScreen !== 'app-usage' && activeScreen !== 'opportunity-cost';
  const checkedCount = Object.values(selectedApps).filter(Boolean).length;

  return (
    <PhoneFrame
      time={
        activeScreen === 'dashboard'
          ? '18:44'
          : activeScreen === 'weekly-reports'
          ? '18:45'
          : activeScreen === 'goals' || activeScreen === 'recovery'
          ? '18:46'
          : '18:47'
      }
      activeTab={mapTabToBottomNav()}
      onSelectTab={handleBottomTabClick}
      showBottomNav={showBottom}
      fixedHeight
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScreen}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2.5"
        >
          {/* 1. DASHBOARD (Today Screen 6) */}
          {activeScreen === 'dashboard' && (
            <>
              <h4 className="text-xl font-bold text-[#171B4B]">Today</h4>
              <div className="wyl-hero-card rounded-2xl overflow-hidden text-white">
                <div className="h-1 w-full wyl-gradient-strip" />
                <div className="p-4">
                  <p className="text-[9.5px] font-semibold tracking-wider text-white/70 uppercase">
                    Time in selected apps
                  </p>
                  <p className="text-2xl font-extrabold font-mono tabular-nums mt-0.5">2h 40m</p>
                  <p className="text-[9.5px] font-semibold tracking-wider text-white/70 uppercase mt-2">
                    Estimated opportunity cost
                  </p>
                  <p className="text-xl font-extrabold font-mono tabular-nums text-[#FBBF24]">
                    ₹667
                  </p>
                  <p className="text-[10px] text-white/75 mt-1 font-mono tabular-nums">
                    2h 40m × ₹500/hour × 50% = ₹667 (estimated)
                  </p>
                  <p className="text-[10px] text-white/60 mt-0.5">9 apps selected · so far today</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10.5px] text-[#171B4B]/65 px-0.5">
                <span>{freshText}</span>
                <button
                  type="button"
                  onClick={() => setFreshText('Data updated just now')}
                  className="p-1 rounded-md hover:bg-white cursor-pointer"
                  aria-label="Refresh usage figures"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6">
                <p className="text-xs font-bold text-[#171B4B]">Against your baseline</p>
                <p className="text-[11px] text-[#171B4B]/70 mt-0.5">Typical day: 3h 10m</p>
                <div className="h-1.5 rounded-full bg-[#F1EEF9] mt-2 overflow-hidden">
                  <div className="h-full w-[78%] rounded-full wyl-gradient-strip" />
                </div>
                <p className="text-[10.5px] text-[#059669] font-medium mt-1.5">
                  30m below your typical day so far
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6 space-y-2">
                <p className="text-xs font-bold text-[#171B4B]">Top apps today</p>
                {[
                  { letter: 'I', name: 'Instagram', time: '1h 5m', color: 'bg-[#E11D89]', pct: '78%' },
                  { letter: 'Y', name: 'YouTube', time: '48m', color: 'bg-[#DC2626]', pct: '58%' },
                  { letter: 'S', name: 'Snapchat', time: '27m', color: 'bg-[#FACC15] text-[#171B4B]', pct: '32%' },
                ].map((app) => (
                  <div key={app.name} className="flex items-center gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold text-white shrink-0 ${app.color}`}
                    >
                      {app.letter}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between text-[11px] font-medium text-[#171B4B]">
                        <span>{app.name}</span>
                        <span className="font-mono tabular-nums font-bold">{app.time}</span>
                      </div>
                      <div className="h-1 rounded-full bg-[#F1EEF9] mt-1 overflow-hidden">
                        <div className="h-full rounded-full bg-[#6424D9]" style={{ width: app.pct }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* 2. APP USAGE (Screen 4: Choose Apps + 7-day per-app breakdown) */}
          {activeScreen === 'app-usage' && (
            <>
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold text-[#6424D9]">Step 3 of 4 · Apps</p>
                <button
                  type="button"
                  onClick={() => onChangeScreen('dashboard')}
                  className="text-[10px] font-semibold text-[#6424D9] hover:underline cursor-pointer"
                >
                  Today
                </button>
              </div>
              <h4 className="text-lg font-bold text-[#171B4B]">Which apps count?</h4>
              <p className="text-[10px] text-[#171B4B]/70">
                Only the apps you tick feed your time and cost figures.
              </p>

              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white border border-[#171B4B]/12 text-[10.5px] text-[#171B4B]/50">
                <Search className="w-3.5 h-3.5" />
                <span>Search apps</span>
              </div>

              <div className="space-y-1.5">
                {[
                  { name: 'Instagram', usage: '7h 35m in last 7 days', badge: 'bg-[#E11D89]' },
                  { name: 'YouTube', usage: '5h 36m in last 7 days', badge: 'bg-[#DC2626]' },
                  { name: 'Snapchat', usage: '3h 09m in last 7 days', badge: 'bg-[#FACC15] text-[#171B4B]' },
                  { name: 'Netflix', usage: '2h 05m in last 7 days', badge: 'bg-[#171B4B]' },
                  { name: 'Moj', usage: '1h 38m in last 7 days', badge: 'bg-[#EA580C]' },
                  { name: 'Gmail', usage: '1h 20m in last 7 days', badge: 'bg-[#3978E8]' },
                ].map((app) => {
                  const checked = !!selectedApps[app.name];
                  return (
                    <button
                      key={app.name}
                      type="button"
                      onClick={() =>
                        setSelectedApps((prev) => ({ ...prev, [app.name]: !prev[app.name] }))
                      }
                      className="w-full flex items-center justify-between gap-2 bg-white px-2.5 py-2 rounded-xl border border-[#171B4B]/8 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold text-white ${app.badge}`}
                        >
                          {app.name[0]}
                        </span>
                        <div>
                          <p className="text-[11px] font-semibold text-[#171B4B]">{app.name}</p>
                          <p className="text-[9px] text-[#171B4B]/60">{app.usage}</p>
                        </div>
                      </div>
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          checked
                            ? 'bg-[#6424D9] border-[#6424D9] text-white'
                            : 'border-[#171B4B]/25 bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onChangeScreen('dashboard')}
                className="w-full py-2 rounded-full bg-[#6424D9] text-white text-xs font-semibold cursor-pointer"
              >
                Continue with {checkedCount} apps
              </button>
            </>
          )}

          {/* 3. OPPORTUNITY COST (Screen 5: Your Assumptions) */}
          {activeScreen === 'opportunity-cost' && (
            <>
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold text-[#6424D9]">Step 4 of 4 · Assumptions</p>
                <button
                  type="button"
                  onClick={() => onChangeScreen('dashboard')}
                  className="text-[10px] font-semibold text-[#6424D9] hover:underline cursor-pointer"
                >
                  Today
                </button>
              </div>
              <h4 className="text-lg font-bold text-[#171B4B] leading-tight">
                What is an hour worth to you?
              </h4>
              <p className="text-[10px] text-[#171B4B]/70">
                It’s an estimate, not money lost — and you can skip it anytime.
              </p>

              <div className="bg-white rounded-xl p-2.5 border border-[#6424D9]/40">
                <p className="text-[9px] text-[#6424D9] font-semibold">Hourly value (₹ per hour)</p>
                <p className="text-sm font-bold font-mono tabular-nums text-[#171B4B] mt-0.5">
                  ₹ {hourlyChip.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                {[100, 250, 500, 1000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setHourlyChip(val)}
                    className={`px-2 py-1 rounded-lg border cursor-pointer ${
                      hourlyChip === val
                        ? 'bg-[#6424D9] text-white border-[#6424D9] font-semibold'
                        : 'bg-white border-[#171B4B]/12 text-[#171B4B]'
                    }`}
                  >
                    ₹{val.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex justify-between items-center text-[10.5px] font-bold text-[#171B4B]">
                  <span>Productive-time factor</span>
                  <span className="font-mono">{factorPct}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={10}
                  value={factorPct}
                  onChange={(e) => setFactorPct(parseInt(e.target.value, 10))}
                  className="w-full wyl-slider mt-1.5"
                />
              </div>

              <div className="bg-white rounded-xl p-2.5 border border-[#171B4B]/8 text-[10px] text-[#171B4B]/75">
                <p className="font-bold text-[#171B4B] mb-0.5">Example</p>
                <p className="font-mono tabular-nums">
                  1h × ₹{hourlyChip.toLocaleString('en-IN')}/hour × {factorPct}% = ₹
                  {Math.round((hourlyChip * factorPct) / 100).toLocaleString('en-IN')} (estimated)
                </p>
              </div>

              <button
                type="button"
                onClick={() => onChangeScreen('dashboard')}
                className="w-full py-2.5 rounded-full bg-[#6424D9] text-white text-xs font-semibold cursor-pointer"
              >
                Show me my first report
              </button>
              <p className="text-center text-[10px] font-semibold text-[#6424D9]">
                Skip money — track time only
              </p>
            </>
          )}

          {/* 4. WEEKLY REPORTS (Screen 7) */}
          {activeScreen === 'weekly-reports' && (
            <>
              <h4 className="text-xl font-bold text-[#171B4B]">Reports</h4>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
                <span className="px-2.5 py-1 rounded-lg bg-[#6424D9] text-white inline-flex items-center gap-1">
                  <Check className="w-3 h-3" /> 7 days
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white text-[#171B4B]/80 border border-[#171B4B]/10">
                  30 days
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/70 text-[#171B4B]/55 border border-[#171B4B]/10 inline-flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" /> 90 days
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/70 text-[#171B4B]/55 border border-[#171B4B]/10 inline-flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" /> 1 year
                </span>
              </div>

              <div className="wyl-hero-card rounded-2xl overflow-hidden text-white">
                <div className="h-1 w-full wyl-gradient-strip" />
                <div className="p-3.5">
                  <p className="text-[9px] font-semibold tracking-wider text-white/70 uppercase">
                    Weekly Report · 30 Nov – 6 Dec
                  </p>
                  <p className="text-2xl font-extrabold font-mono tabular-nums mt-0.5">18h 40m</p>
                  <p className="text-[10px] text-white/70">time in selected apps</p>
                  <p className="text-xl font-extrabold font-mono tabular-nums text-[#FBBF24] mt-1.5">
                    ₹4,667
                  </p>
                  <p className="text-[10px] text-white/70">estimated opportunity cost*</p>

                  <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-white/15">
                    <div>
                      <p className="text-[9px] text-white/65">Vs baseline (per day)</p>
                      <p className="text-xs font-bold text-[#6EE7B7]">16% less</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-white/65">Time recovered</p>
                      <p className="text-xs font-bold text-[#6EE7B7]">3h 30m</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6">
                <p className="text-xs font-bold text-[#171B4B] mb-2">Trend against your baseline</p>
                <div className="relative h-24 flex items-end justify-between gap-1.5 pt-4 px-1">
                  <div
                    className="absolute left-0 right-0 border-t-2 border-dashed border-[#EA580C]/70"
                    style={{ top: '28%' }}
                  />
                  {[
                    { day: 'Mon', h: '76%' },
                    { day: 'Tue', h: '64%' },
                    { day: 'Wed', h: '84%' },
                    { day: 'Thu', h: '54%' },
                    { day: 'Fri', h: '70%' },
                    { day: 'Sat', h: '82%' },
                    { day: 'Sun', h: '58%' },
                  ].map((bar) => (
                    <div key={bar.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-[#6424D9] to-[#E11D89]"
                        style={{ height: bar.h }}
                      />
                      <span className="text-[9px] text-[#171B4B]/60">{bar.day}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[9.5px] text-[#171B4B]/60 mt-1.5">
                  Dashed line: your baseline of 3h 10m a day (26 Nov – 2 Dec).
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6 space-y-1.5">
                <p className="text-xs font-bold text-[#171B4B]">By category</p>
                <div className="flex justify-between text-[10.5px]">
                  <span>Social</span>
                  <span className="font-mono tabular-nums font-semibold">9h 20m · 50%</span>
                </div>
                <div className="flex justify-between text-[10.5px]">
                  <span>Video & short video</span>
                  <span className="font-mono tabular-nums font-semibold">7h · 38%</span>
                </div>
                <div className="flex justify-between text-[10.5px]">
                  <span>Games</span>
                  <span className="font-mono tabular-nums font-semibold">2h 20m · 13%</span>
                </div>
              </div>
            </>
          )}

          {/* 5. GOALS (Screen 8 Goal Setting & Active Goal) */}
          {activeScreen === 'goals' && (
            <>
              <h4 className="text-xl font-bold text-[#171B4B]">Goals & recovery</h4>

              <div className="bg-white rounded-2xl p-3.5 border border-[#6424D9]/35">
                <p className="text-xs font-bold text-[#171B4B]">Your goal (Free: 1 goal)</p>
                <p className="text-[11px] font-semibold text-[#6424D9] mt-1">Daily limit</p>
                <p className="text-[11px] text-[#171B4B]/80">Stay within 3h a day in selected apps</p>
                <div className="h-1.5 rounded-full bg-[#F1EEF9] mt-2 overflow-hidden">
                  <div className="h-full w-[86%] rounded-full bg-[#F59E0B]" />
                </div>
                <p className="text-[10px] text-[#171B4B]/60 mt-1.5">
                  Today: 2h 40m of 3h · on target 5/7 recent days
                </p>
                <div className="flex gap-3 mt-2 text-[10.5px] font-semibold text-[#6424D9]">
                  <span>Adjust</span>
                  <span className="text-[#171B4B]/50">Remove</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-[#171B4B]/6 space-y-2">
                <p className="text-xs font-bold text-[#171B4B]">Goal modes available</p>
                <div className="p-2.5 rounded-xl bg-[#F4F0FF] text-[10.5px]">
                  <p className="font-bold text-[#171B4B]">1. Daily limit</p>
                  <p className="text-[#171B4B]/70 mt-0.5">
                    Set a calm cap (e.g. at most 3h a day in selected apps).
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-[#ECFDF5] text-[10.5px]">
                  <p className="font-bold text-[#065F46]">2. Recover time each day</p>
                  <p className="text-[#065F46]/80 mt-0.5">
                    Aim for 30 minutes below your personal 7-day baseline.
                  </p>
                </div>
                <p className="text-[9.5px] text-[#171B4B]/55">
                  1 active goal on Free · Unlimited goals & archive in Pro.
                </p>
              </div>
            </>
          )}

          {/* 6. RECOVERY PROGRESS (Screen 8 Time Recovered & 7-Day Challenge) */}
          {activeScreen === 'recovery' && (
            <>
              <h4 className="text-xl font-bold text-[#171B4B]">Recovery progress</h4>

              <div className="bg-white rounded-2xl p-3.5 border border-[#10B981]/35">
                <p className="text-xs font-bold text-[#171B4B]">Time recovered</p>
                <p className="text-2xl font-extrabold font-mono tabular-nums text-[#059669] mt-0.5">
                  3h 30m
                </p>
                <p className="text-[10.5px] text-[#171B4B]/70 mt-1">
                  in the last 7 days, compared with your baseline of 3h 10m a day.
                </p>
                <p className="text-[9.5px] text-[#059669] mt-1 font-medium">
                  Celebrates time won back—never shows negative figures.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-[#171B4B]/6">
                <p className="text-xs font-bold text-[#171B4B] leading-snug">
                  Challenge: reclaim 30 minutes a day for 7 days
                </p>
                <div className="grid grid-cols-7 gap-1.5 my-3">
                  {[
                    { day: 1, state: 'done' },
                    { day: 2, state: 'done' },
                    { day: 3, state: 'missed' },
                    { day: 4, state: 'done' },
                    { day: 5, state: 'today' },
                    { day: 6, state: 'upcoming' },
                    { day: 7, state: 'upcoming' },
                  ].map((d) => (
                    <div
                      key={d.day}
                      className={`h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        d.state === 'done'
                          ? 'bg-[#059669] text-white'
                          : d.state === 'today'
                          ? 'bg-[#6424D9] text-white'
                          : 'bg-[#E2E0F0] text-[#171B4B]/70'
                      }`}
                    >
                      {d.day}
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-[#171B4B]/75">
                  3 of 7 days at 30 min or more · 2h 50m reclaimed in total
                </p>
                <p className="text-[10px] text-[#059669] mt-1 font-medium">
                  Today so far: 30m below your baseline
                </p>
              </div>
            </>
          )}

          {/* 7. SCROLLING BILL (Screen 9) */}
          {activeScreen === 'scrolling-bill' && (
            <>
              <h4 className="text-lg font-bold text-[#171B4B]">Your Scrolling Bill</h4>
              <p className="text-[10px] text-[#171B4B]/65">
                Preview exactly what you’ll share. Nothing is uploaded by WYL.
              </p>

              <div className="wyl-hero-card rounded-2xl p-3.5 text-white space-y-2">
                <p className="text-[8.5px] tracking-wider uppercase text-white/70 font-semibold">
                  WYL · What You Lost
                </p>
                <div className="h-0.5 w-full wyl-gradient-strip" />
                <div>
                  <p className="text-xs font-bold">My Scrolling Bill</p>
                  <p className="text-[9.5px] text-white/65">Week of 30 Nov – 6 Dec</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold font-mono tabular-nums">18h 40m</p>
                  <p className="text-[9.5px] text-white/70">time in selected apps</p>
                </div>
                {shareCost && (
                  <div>
                    <p className="text-lg font-extrabold font-mono tabular-nums text-[#FBBF24]">
                      ₹4,667
                    </p>
                    <p className="text-[9.5px] text-white/70">estimated opportunity cost*</p>
                  </div>
                )}
                {shareRate && (
                  <p className="text-[9px] font-mono text-white/80">
                    Assumptions: ₹500/hr · 50% factor
                  </p>
                )}
                {shareApps && (
                  <p className="text-[9px] text-white/80">
                    Top apps: Instagram, YouTube, Snapchat
                  </p>
                )}
                <p className="text-[10.5px] font-semibold text-[#6EE7B7]">
                  3h 30m recovered vs my baseline
                </p>
                <p className="text-[8.5px] text-white/55 pt-1 border-t border-white/10">
                  *Estimate from my own assumptions. Not money deducted or earnings proven lost.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6 space-y-2">
                <p className="text-[11px] font-bold text-[#171B4B]">What’s on the card</p>
                {[
                  { label: 'Estimated cost', state: shareCost, toggle: () => setShareCost(!shareCost) },
                  {
                    label: 'Show my hourly value and factor',
                    state: shareRate,
                    toggle: () => setShareRate(!shareRate),
                  },
                  { label: 'Show app names', state: shareApps, toggle: () => setShareApps(!shareApps) },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-[10.5px]">
                    <span className="text-[#171B4B]/80">{item.label}</span>
                    <button
                      type="button"
                      onClick={item.toggle}
                      className={`w-8 h-4.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        item.state ? 'bg-[#6424D9]' : 'bg-[#CBD5E1]'
                      }`}
                      aria-pressed={item.state}
                      aria-label={item.label}
                    >
                      <span
                        className={`block w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                          item.state ? 'translate-x-3.5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* 8. SETTINGS (Screen 10) */}
          {activeScreen === 'settings' && (
            <>
              <h4 className="text-xl font-bold text-[#171B4B]">Settings</h4>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6">
                <p className="text-xs font-bold text-[#171B4B]">Usage Access</p>
                <p className="text-[10.5px] text-[#059669] font-medium flex items-center gap-1 mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>On — WYL can read app usage</span>
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6">
                <p className="text-xs font-bold text-[#171B4B]">Apps & categories</p>
                <p className="text-[10px] text-[#171B4B]/70 mt-0.5">
                  9 apps count towards your figures.
                </p>
                <button
                  type="button"
                  onClick={() => onChangeScreen('app-usage')}
                  className="text-[10.5px] font-semibold text-[#6424D9] mt-1 hover:underline cursor-pointer"
                >
                  Edit selected apps
                </button>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6">
                <p className="text-xs font-bold text-[#171B4B]">Cost assumptions</p>
                <p className="text-[10px] text-[#171B4B]/70 mt-0.5">
                  ₹500/hour · Productive-time factor: 50%
                </p>
                <button
                  type="button"
                  onClick={() => onChangeScreen('opportunity-cost')}
                  className="text-[10.5px] font-semibold text-[#6424D9] mt-1 hover:underline cursor-pointer"
                >
                  Adjust assumptions
                </button>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-[#171B4B]/6 space-y-1.5">
                <p className="text-xs font-bold text-[#171B4B] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#6424D9]" />
                  <span>Privacy & data</span>
                </p>
                <p className="text-[10px] text-[#171B4B]/70">
                  Consent v1 given on 5 Dec 2026, 9:42 am
                </p>
                <p className="text-[10px] text-[#171B4B]/75">
                  • Stored encrypted on this phone only. Raw usage events are discarded after summing.
                </p>
                <p className="text-[10px] text-[#171B4B]/75">
                  • Cloud sync: Off · No ads, no analytics.
                </p>
                <div className="pt-1">
                  <span className="block text-center py-1.5 rounded-xl border border-[#DC2626]/35 text-[10px] font-semibold text-[#DC2626]">
                    Withdraw consent and delete all data
                  </span>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </PhoneFrame>
  );
};
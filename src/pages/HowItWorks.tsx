import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Clock,
  Eye,
  Flag,
  HeartHandshake,
  IndianRupee,
  Layers,
  Lock,
  Share2,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Target,
  TrendingDown,
} from 'lucide-react';
import { MotionConfig, motion, useScroll } from 'framer-motion';
import {
  AboutBridgeIllustration,
  BenefitSpotIllustration,
  PrivacyShieldIllustration,
} from '../components/WylIllustrations';
import { OpportunityCostCalculator } from '../components/OpportunityCostCalculator';
import {
  AppScreenKey,
  HeroPhoneMockup,
  InteractiveAppShowcase,
  PhoneFrame,
} from '../components/PhoneMockups';
import { ScrollingBillSection } from '../components/ScrollingBillSection';
import { SavedTimeSection } from '../components/SavedTimeSection';
import { EASE_SMOOTH, ProgressBar, Reveal } from '../components/MotionPrimitives';

const APP_EXPLORER_VIEWS: {
  id: AppScreenKey;
  title: string;
  subtitle: string;
  summary: string;
}[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    subtitle: 'Today screen',
    summary:
      'See time in selected apps so far today, optional INR opportunity cost, baseline comparison, and top apps.',
  },
  {
    id: 'app-usage',
    title: 'App usage',
    subtitle: 'Choose Apps',
    summary:
      'Inspect past 7-day usage per app by category and choose only the apps that should feed your figures.',
  },
  {
    id: 'opportunity-cost',
    title: 'Opportunity cost',
    subtitle: 'Personalised Time Value',
    summary:
      'Set your own hourly value in INR and productive-time factor—or switch money off for time-only tracking.',
  },
  {
    id: 'weekly-reports',
    title: 'Weekly reports',
    subtitle: 'Reports & Trends',
    summary:
      'Review 7-day totals, daily bar charts plotted against your 3h 10m baseline, and category breakdowns.',
  },
  {
    id: 'goals',
    title: 'Goals',
    subtitle: 'Daily limit or recovery',
    summary:
      'Set a calm daily limit or daily recovery target, and track how many recent days stayed on target.',
  },
  {
    id: 'recovery',
    title: 'Recovery progress',
    subtitle: '7-Day Reclaim Challenge',
    summary:
      'Celebrate time won back in mint green (3h 30m recovered) and follow the 30-minutes-a-day 7-day challenge.',
  },
  {
    id: 'scrolling-bill',
    title: 'Scrolling Bill',
    subtitle: 'Shareable summary card',
    summary:
      'Preview your weekly Scrolling Bill with privacy toggles before choosing where to share it.',
  },
  {
    id: 'settings',
    title: 'Settings',
    subtitle: 'Assumptions & Privacy',
    summary:
      'Manage Usage Access status, notifications, baseline resets, consent record, and one-tap data deletion.',
  },
];

interface FeatureItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
  ink: string;
  tile: string;
}

const FEATURE_ITEMS: FeatureItem[] = [
  {
    title: 'Usage Dashboard',
    desc: "Today's time, baseline and goal at a glance.",
    icon: <Layers className="w-5 h-5" />,
    ink: '#6424D9',
    tile: '#F1EBFF',
  },
  {
    title: 'App Usage Tracking',
    desc: 'Choose exactly which apps count.',
    icon: <Smartphone className="w-5 h-5" />,
    ink: '#2F6BDB',
    tile: '#E8F2FF',
  },
  {
    title: 'Opportunity Cost Estimation',
    desc: 'App hours turned into a clear ₹ estimate.',
    icon: <IndianRupee className="w-5 h-5" />,
    ink: '#B45309',
    tile: '#FFF4D6',
  },
  {
    title: 'Personalised Time Value',
    desc: 'Set your own hourly value, or turn money off.',
    icon: <Sliders className="w-5 h-5" />,
    ink: '#059669',
    tile: '#E4F8EE',
  },
  {
    title: 'Weekly Reports',
    desc: '7-day and 30-day summaries, with Sunday reminders.',
    icon: <CalendarDays className="w-5 h-5" />,
    ink: '#6424D9',
    tile: '#F1EBFF',
  },
  {
    title: 'Usage Trends',
    desc: 'Daily usage against your own baseline.',
    icon: <TrendingDown className="w-5 h-5" />,
    ink: '#2F6BDB',
    tile: '#E8F2FF',
  },
  {
    title: 'Personal Goals',
    desc: 'A daily limit or recovery goal, always adjustable.',
    icon: <Target className="w-5 h-5" />,
    ink: '#B45309',
    tile: '#FFF4D6',
  },
  {
    title: 'Time Recovery',
    desc: 'Time won back, shown positively.',
    icon: <Sparkles className="w-5 h-5" />,
    ink: '#059669',
    tile: '#E4F8EE',
  },
  {
    title: '7-Day Reclaim Challenge',
    desc: '30 minutes a day for 7 days. No streak penalties.',
    icon: <Flag className="w-5 h-5" />,
    ink: '#6424D9',
    tile: '#F1EBFF',
  },
  {
    title: 'Shareable Scrolling Bill',
    desc: 'A weekly card. Private by default.',
    icon: <Share2 className="w-5 h-5" />,
    ink: '#2F6BDB',
    tile: '#E8F2FF',
  },
  {
    title: 'Privacy Controls',
    desc: 'On-device, no account, erase in one tap.',
    icon: <ShieldCheck className="w-5 h-5" />,
    ink: '#059669',
    tile: '#E4F8EE',
  },
];

/** Section heading: title on the left, one line of support beside it. */
const SectionHeader: React.FC<{ children: React.ReactNode; lead?: string }> = ({ children, lead }) => (
  <Reveal className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2 lg:gap-8">
    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171B4B] tracking-tight leading-tight text-balance">
      {children}
    </h2>
    {lead && <p className="text-base text-[#171B4B]/65">{lead}</p>}
  </Reveal>
);

const SECTION_PAD = 'py-8 sm:py-10';
const CONTAINER = 'max-w-7xl mx-auto px-5 sm:px-8';
const SOFT_BG = 'bg-[#F7F8FC]';

export function HowItWorks() {
  const [dailyMinutesExample, setDailyMinutesExample] = useState<number>(30);
  const [activeAppScreen, setActiveAppScreen] = useState<AppScreenKey>('dashboard');
  const weeklyHours = (dailyMinutesExample * 7) / 60;
  const monthlyHours = (dailyMinutesExample * 30) / 60;
  const yearlyHours = (dailyMinutesExample * 365) / 60;

  const activeView =
    APP_EXPLORER_VIEWS.find((v) => v.id === activeAppScreen) ?? APP_EXPLORER_VIEWS[0];

  return (
    <div id="how-it-works">
      <h1 className={`${CONTAINER} pt-8 text-4xl font-extrabold`}>How It Works</h1>
          {/* 2. THE PROBLEM */}
          <section id="problem" className={`${SECTION_PAD} bg-white`}>
            <div className={`${CONTAINER} space-y-8`}>
              <SectionHeader>
                Where does your time go?
              </SectionHeader>

              <Reveal className="space-y-6">
                <div
                  className="flex"
                  role="group"
                  aria-label="Select illustrative daily scrolling duration"
                >
                  <div className="inline-flex p-1.5 bg-[#F7F8FC] rounded-full gap-1">
                    {[15, 30, 45, 60].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => setDailyMinutesExample(mins)}
                        aria-pressed={dailyMinutesExample === mins}
                        className={`px-6 py-3 rounded-full text-sm font-mono tabular-nums font-semibold wyl-press cursor-pointer ${
                          dailyMinutesExample === mins
                            ? 'bg-[#6424D9] text-white'
                            : 'text-[#171B4B]/65 hover:text-[#171B4B]'
                        }`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
                  {[
                    {
                      label: `${dailyMinutesExample} minutes daily`,
                      pct: Math.min(100, (dailyMinutesExample / 60) * 35),
                      color: 'bg-[#3978E8]',
                    },
                    {
                      label: `${weeklyHours.toFixed(1).replace(/\.0$/, '')} hours weekly`,
                      pct: Math.min(100, (weeklyHours / 7) * 55),
                      color: 'bg-[#6424D9]',
                    },
                    {
                      label: `${Math.round(monthlyHours)} hours monthly`,
                      pct: Math.min(100, (monthlyHours / 30) * 75),
                      color: 'bg-[#E11D89]',
                    },
                    {
                      label: `${yearlyHours.toFixed(1).replace(/\.0$/, '')} hours yearly`,
                      pct: 96,
                      color: 'bg-[#EA580C]',
                    },
                  ].map((row, i) => (
                    <div key={i} className="space-y-1.5">
                      <span className="text-base font-bold text-[#171B4B]">{row.label}</span>
                      <ProgressBar pct={row.pct} fillClassName={row.color} delay={i * 0.06} />
                    </div>
                  ))}
                </div>

                <p className="text-base sm:text-lg text-[#171B4B]/70">
                  That is over{' '}
                  <span className="font-bold text-[#EA580C]">
                    {(yearlyHours / 24).toFixed(1)} full days
                  </span>{' '}
                  a year, time for reading, fitness or family instead.
                </p>
                <p className="text-xs text-[#171B4B]/45 !mt-1">
                  Illustrative arithmetic, {dailyMinutesExample} min/day.
                </p>
              </Reveal>
            </div>
          </section>

          {/* 3. OPPORTUNITY COST CALCULATOR */}
          <section id="calculator" className={`${SECTION_PAD} bg-white`}>
            <div className={`${CONTAINER} space-y-4`}>
              <SectionHeader
                lead="An illustrative estimate from your own numbers."
              >
                What is your scrolling time worth?
              </SectionHeader>

              <Reveal delay={0.08}>
                <OpportunityCostCalculator />
              </Reveal>
            </div>
          </section>

          <SavedTimeSection />

          {/* 5. HOW WYL WORKS */}
          <section id="steps" className={`${SECTION_PAD} ${SOFT_BG}`}>
            <div className={`${CONTAINER} space-y-8`}>
              <SectionHeader>
                Four steps to time back
              </SectionHeader>

              <Reveal>
              <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6">
                <div aria-hidden="true" className="hidden lg:block absolute left-7 right-[18%] top-7 h-0.5 wyl-gradient-strip" />
                {[
                  {
                    step: '01',
                    title: 'Measure',
                    desc: 'Track the apps you select.',
                    icon: <Clock className="w-6 h-6" />,
                    accent: 'bg-[#E4EFFF] text-[#3978E8]',
                  },
                  {
                    step: '02',
                    title: 'Understand',
                    desc: 'Today’s time and ₹ estimate.',
                    icon: <IndianRupee className="w-6 h-6" />,
                    accent: 'bg-[#EDE6FF] text-[#6424D9]',
                  },
                  {
                    step: '03',
                    title: 'Reflect',
                    desc: 'Compare with your baseline.',
                    icon: <BarChart3 className="w-6 h-6" />,
                    accent: 'bg-[#FEF0C7] text-[#B45309]',
                  },
                  {
                    step: '04',
                    title: 'Reclaim',
                    desc: 'Set goals and win your time back.',
                    icon: <Sparkles className="w-6 h-6" />,
                    accent: 'bg-[#DDF6EA] text-[#059669]',
                  },
                ].map((item) => (
                  <div key={item.step} className="relative">
                    <span
                      className={`mb-3 w-14 h-14 rounded-full ring-8 ring-[#F7F8FC] flex items-center justify-center transition-transform duration-200 hover:-translate-y-1 ${item.accent}`}
                    >
                      {item.icon}
                    </span>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-[#6424D9]">Step {Number(item.step)}</p>
                      <h3 className="text-xl font-bold text-[#171B4B]">{item.title}</h3>
                      <p className="text-sm sm:text-base text-[#171B4B]/65 leading-snug">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              </Reveal>
            </div>
          </section>

          {/* 6. FEATURES */}
          <section id="features" className={`${SECTION_PAD} bg-white`}>
            <div className={`${CONTAINER} space-y-8`}>
              <SectionHeader
              >
                What’s in the app
              </SectionHeader>

              <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
                {FEATURE_ITEMS.map((feat) => (
                  <div key={feat.title} className="border-t border-[#171B4B]/12 py-3 transition-transform duration-200 hover:translate-x-1.5">
                    <div className="flex gap-3">
                      <div
                        className="shrink-0 mt-0.5"
                        style={{ color: feat.ink }}
                      >
                        {feat.icon}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#171B4B]">
                          {feat.title}
                        </h3>
                        <p className="text-sm text-[#171B4B]/65">
                          {feat.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              </Reveal>
            </div>
          </section>

          {/* 7. EXPLORE THE APP */}
          <section id="screens" className={`${SECTION_PAD} ${SOFT_BG}`}>
            <div className={`${CONTAINER} space-y-8`}>
              <SectionHeader
                lead="Pick a view, or tap inside the phone."
              >
                See inside the app
              </SectionHeader>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 lg:items-stretch">
                {/* Mobile / tablet: chips + active summary */}
                <div className="lg:hidden min-w-0 space-y-3 order-1">
                  <div className="-mx-5 px-5 sm:mx-0 sm:px-0 flex sm:flex-wrap sm:justify-center gap-2.5 overflow-x-auto snap-x pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {APP_EXPLORER_VIEWS.map((view) => {
                      const isActive = activeAppScreen === view.id;
                      return (
                        <button
                          key={view.id}
                          type="button"
                          onClick={() => setActiveAppScreen(view.id)}
                          aria-pressed={isActive}
                          className={`shrink-0 snap-start px-5 py-2.5 rounded-full text-sm font-semibold wyl-press cursor-pointer whitespace-nowrap ${
                            isActive
                              ? 'bg-[#6424D9] text-white'
                              : 'bg-white text-[#171B4B]/75 hover:text-[#6424D9]'
                          }`}
                        >
                          {view.title}
                        </button>
                      );
                    })}
                  </div>
                  <div className="text-center max-w-md mx-auto space-y-1.5">
                    <p className="text-sm font-semibold text-[#6424D9]">{activeView.subtitle}</p>
                    <p className="text-base text-[#171B4B]/70 leading-relaxed">
                      {activeView.summary}
                    </p>
                  </div>
                </div>

                {/* Desktop: vertical list, summary only on the active row */}
                <div className="hidden lg:block lg:col-span-7 order-1">
                  <ul className="h-full flex flex-col gap-2">
                    {APP_EXPLORER_VIEWS.map((view) => {
                      const isActive = activeAppScreen === view.id;
                      return (
                        <li key={view.id} className="flex-1 flex">
                          <button
                            type="button"
                            onClick={() => setActiveAppScreen(view.id)}
                            aria-pressed={isActive}
                            className={`w-full flex flex-col justify-center text-left rounded-xl px-5 py-2 transition-colors duration-200 ease-out cursor-pointer ${
                              isActive ? 'bg-white ring-2 ring-[#6424D9]' : 'bg-white/70 hover:bg-white'
                            }`}
                          >
                            <div className="flex items-baseline justify-between gap-4">
                              <h3
                                className={`text-base font-bold ${
                                  isActive ? 'text-[#6424D9]' : 'text-[#171B4B]'
                                }`}
                              >
                                {view.title}
                              </h3>
                              <span className="text-xs text-[#171B4B]/50">{view.subtitle}</span>
                            </div>
                            {isActive && (
                              <p className="text-sm text-[#171B4B]/65 mt-2 leading-relaxed">
                                {view.summary}
                              </p>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="lg:col-span-5 order-2 flex flex-col items-center">
                  <div className="w-full">
                    <InteractiveAppShowcase
                      activeScreen={activeAppScreen}
                      onChangeScreen={setActiveAppScreen}
                    />
                  </div>
                  <p className="text-xs text-[#171B4B]/50 mt-2 text-center max-w-xs">
                    Recreation of WYL Android screens with sample week data (30 Nov – 6 Dec 2026).
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 8. SCROLLING BILL */}
          <ScrollingBillSection />

          {/* 10. PRIVACY */}
          <section id="privacy" className={`${SECTION_PAD} bg-white`}>
            <div className={CONTAINER}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <Reveal className="lg:col-span-5">
                  <PrivacyShieldIllustration className="w-full h-auto max-w-sm mx-auto" />
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-7 space-y-5">
                  <div className="space-y-4">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171B4B] tracking-tight leading-[1.12] text-balance">
                      Your data stays yours
                    </h2>
                    <p className="text-base sm:text-lg text-[#171B4B]/65 leading-relaxed max-w-xl text-pretty">
                      Nothing is measured until you consent.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {[
                      {
                        icon: <Eye className="w-5 h-5 text-[#6424D9]" />,
                        title: 'Usage Access only',
                        desc: 'Reads only how long selected apps were open. Never messages, content, keystrokes, location, contacts or browsing.',
                      },
                      {
                        icon: <Lock className="w-5 h-5 text-[#059669]" />,
                        title: 'Encrypted on-device',
                        desc: 'Raw usage is summed into daily totals, then discarded. Totals stay encrypted on your phone.',
                      },
                      {
                        icon: <ShieldCheck className="w-5 h-5 text-[#3978E8]" />,
                        title: 'No account & Cloud Sync off',
                        desc: 'No sign-up needed. Cloud sync is off, with no ads, no analytics and no sale of data.',
                      },
                      {
                        icon: <HeartHandshake className="w-5 h-5 text-[#EA580C]" />,
                        title: 'Withdraw & erase anytime',
                        desc: 'One tap in Settings withdraws consent and deletes all your data and encryption key.',
                      },
                    ].map((item) => (
                      <div key={item.title} className="space-y-1">
                        <div className="flex items-center gap-3">
                          {item.icon}
                          <h3 className="text-base font-bold text-[#171B4B]">{item.title}</h3>
                        </div>
                        <p className="text-sm text-[#171B4B]/65 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

    </div>
  );
}
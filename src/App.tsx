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
import { MotionConfig, motion } from 'framer-motion';
import { Header } from './components/Header';
import { WylLogo } from './components/WylLogo';
import {
  AboutBridgeIllustration,
  BenefitSpotIllustration,
  HeroClockRingGraphic,
  HeroTimeIllustration,
  PrivacyShieldIllustration,
  TimeCompoundingGraphic,
} from './components/WylIllustrations';
import { OpportunityCostCalculator } from './components/OpportunityCostCalculator';
import {
  AppScreenKey,
  HeroPhoneMockup,
  InteractiveAppShowcase,
  PhoneFrame,
} from './components/PhoneMockups';
import { ScrollingBillSection } from './components/ScrollingBillSection';
import { InfoModals, ModalType } from './components/InfoModals';
import { AnimatedCounter, EASE_SMOOTH, Reveal } from './components/MotionPrimitives';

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
  tag: string;
  desc: string;
  icon: React.ReactNode;
}

const FEATURE_ITEMS: FeatureItem[] = [
  {
    title: 'Usage Dashboard',
    tag: 'Daily Check',
    desc: 'See how much time your chosen apps took today alongside your baseline, active goal, and top apps—all on one calm screen.',
    icon: <Layers className="w-5 h-5" />,
  },
  {
    title: 'App Usage Tracking',
    tag: 'Selective',
    desc: 'Choose which apps and categories count—like social, video & short video, or games—via Android Usage Access.',
    icon: <Smartphone className="w-5 h-5" />,
  },
  {
    title: 'Opportunity Cost Estimation',
    tag: 'Transparent Formula',
    desc: 'Turns selected app hours into an estimated INR figure using your own formula—always clearly labelled as an estimate.',
    icon: <IndianRupee className="w-5 h-5" />,
  },
  {
    title: 'Personalised Time Value',
    tag: 'User-Defined',
    desc: 'Pick your own hourly value (₹100, ₹250, ₹500, ₹1,000 or custom) and productive-time factor—or disable money anytime.',
    icon: <Sliders className="w-5 h-5" />,
  },
  {
    title: 'Weekly Reports',
    tag: 'Reflection',
    desc: '7-day and 30-day summaries on Free with category splits, formula footnotes, and optional Sunday report reminders.',
    icon: <CalendarDays className="w-5 h-5" />,
  },
  {
    title: 'Usage Trends',
    tag: 'Baseline View',
    desc: 'Plot daily usage bars against your personal 7-day baseline to spot gradual shifts without guesswork.',
    icon: <TrendingDown className="w-5 h-5" />,
  },
  {
    title: 'Personal Goals',
    tag: 'Daily Target',
    desc: 'Set a daily limit or daily recovery goal, and adjust or remove it smoothly whenever your routine changes.',
    icon: <Target className="w-5 h-5" />,
  },
  {
    title: 'Time Recovery',
    tag: 'Positive Framing',
    desc: 'Time saved against your baseline is highlighted in mint green—never shown as negative savings.',
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    title: '7-Day Reclaim Challenge',
    tag: 'No Guilt Trips',
    desc: 'Reclaim 30 minutes a day for 7 days with clear daily circles and zero streak penalties if you step away.',
    icon: <Flag className="w-5 h-5" />,
  },
  {
    title: 'Shareable Scrolling Bill',
    tag: 'Preview First',
    desc: 'Create a weekly summary card where hourly value and app names stay off by default until you decide otherwise.',
    icon: <Share2 className="w-5 h-5" />,
  },
  {
    title: 'Privacy Controls',
    tag: 'On-Device',
    desc: 'All totals remain encrypted on your phone with cloud sync off, no account required, and one-tap data erasure in Settings.',
    icon: <ShieldCheck className="w-5 h-5" />,
  },
];

const FEATURE_TINTS = [
  { soft: '#F1EBFF', tile: '#E4D8FF', ink: '#6424D9' },
  { soft: '#E8F2FF', tile: '#D2E4FF', ink: '#2F6BDB' },
  { soft: '#FFF4D6', tile: '#FDE7A6', ink: '#B45309' },
  { soft: '#E4F8EE', tile: '#C5EFDB', ink: '#059669' },
];

export default function App() {
  const [dailyMinutesExample, setDailyMinutesExample] = useState<number>(30);
  const [activeAppScreen, setActiveAppScreen] = useState<AppScreenKey>('dashboard');
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const weeklyHours = (dailyMinutesExample * 7) / 60;
  const monthlyHours = (dailyMinutesExample * 30) / 60;
  const yearlyHours = (dailyMinutesExample * 365) / 60;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col overflow-x-hidden bg-white text-[#171B4B]">
        <Header onOpenDownload={() => setActiveModal('download')} />

        <main className="flex-1 overflow-x-clip">
          {/* 1. HERO */}
          <section
            id="home"
            className="relative overflow-hidden bg-gradient-to-b from-[#EAF6FF]/75 via-white to-white pt-8 pb-14 sm:pt-16 sm:pb-24"
          >
            {/* Subtle geometric background pattern & soft gradient blobs */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.06, 1], opacity: [0.45, 0.65, 0.45] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-24 right-[-6%] w-[260px] h-[260px] sm:w-[440px] sm:h-[440px] rounded-full bg-[#F4F0FF] blur-3xl"
            />
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.6, 0.4] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute bottom-0 left-[-8%] w-[240px] h-[240px] sm:w-[380px] sm:h-[380px] rounded-full bg-[#EAF6FF] blur-3xl"
            />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                {/* Left Expressive Typography & Narrative */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_SMOOTH }}
                  className="lg:col-span-6 space-y-6"
                >
                  <p className="text-sm font-semibold text-[#6424D9]">
                    Every Scroll Has a Cost · What Could You Gain Instead?
                  </p>

                  <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-[#171B4B] tracking-[-0.03em] leading-[1.08] text-balance">
                    Your <span className="wyl-text-gradient">Time</span> Is{' '}
                    <span className="wyl-text-gradient">Worth</span> More Than You Think.
                  </h1>

                  <p className="text-base sm:text-lg text-[#171B4B]/75 leading-relaxed max-w-xl">
                    Every scroll takes a little of your time. WYL helps you understand where your time goes, what it could be worth and how you can make more room for what matters.
                  </p>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
                    <motion.a
                      href="#calculator"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#6424D9] hover:bg-[#521CB8] rounded-xl transition-colors duration-150 shadow-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6424D9] focus-visible:ring-offset-2"
                    >
                      <span>Discover WYL</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      href="#screens"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#171B4B] bg-[#F4F0FF] hover:bg-[#E7DFFF] rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6424D9]"
                    >
                      <span>Explore the App</span>
                    </motion.a>
                  </div>

                  {/* Large Numerical Typography Stats */}
                  <div className="pt-5 grid grid-cols-3 gap-3 sm:gap-4 border-t border-[#171B4B]/10 max-w-lg">
                    <div>
                      <p className="font-mono text-xl min-[400px]:text-2xl sm:text-3xl font-extrabold text-[#171B4B]">
                        <AnimatedCounter value={160} formatter={(m) => `${Math.floor(m / 60)}h ${Math.round(m % 60)}m`} />
                      </p>
                      <p className="text-xs text-[#171B4B]/65 mt-0.5">Sample daily check</p>
                    </div>
                    <div>
                      <p className="font-mono text-xl min-[400px]:text-2xl sm:text-3xl font-extrabold text-[#EA580C]">
                        <AnimatedCounter value={667} formatter={(v) => `₹${Math.round(v)}`} />
                      </p>
                      <p className="text-xs text-[#171B4B]/65 mt-0.5">Estimated value</p>
                    </div>
                    <div>
                      <p className="font-mono text-xl min-[400px]:text-2xl sm:text-3xl font-extrabold text-[#059669]">
                        <AnimatedCounter value={210} formatter={(m) => `${Math.floor(m / 60)}h ${Math.round(m % 60)}m`} />
                      </p>
                      <p className="text-xs text-[#171B4B]/65 mt-0.5">Weekly recovered</p>
                    </div>
                  </div>
                </motion.div>

                {/* Right: Floating Smartphone Mockup + Time Illustration + Clock Ring */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: EASE_SMOOTH }}
                  className="lg:col-span-6 relative"
                >
                  {/* Decorative curved trajectory behind phone */}
                  <svg
                    viewBox="0 0 420 420"
                    fill="none"
                    aria-hidden="true"
                    className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none opacity-65"
                  >
                    <circle cx="210" cy="210" r="185" stroke="#6424D9" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="6 8" />
                    <circle cx="210" cy="210" r="142" stroke="#3978E8" strokeOpacity="0.16" strokeWidth="1" />
                  </svg>

                  <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6">
                    <motion.div
                      animate={{ y: [0, -7, 0] }}
                      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-full max-w-[300px] z-10"
                    >
                      <HeroPhoneMockup />
                    </motion.div>

                    <div className="hidden sm:flex flex-col items-center gap-4 -ml-10 z-0">
                      <HeroTimeIllustration className="w-64 h-auto" />
                    </div>

                    {/* Floating Clock Ring Badge (top-left of phone) */}
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="hidden md:block absolute -top-3 left-0 lg:-left-6 z-20"
                    >
                      <HeroClockRingGraphic />
                    </motion.div>

                    {/* Floating Reclaimed Time Card (bottom-left of phone) */}
                    <motion.div
                      animate={{ y: [0, 5, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="hidden md:block absolute -bottom-4 left-2 lg:-left-4 z-20 bg-white rounded-2xl px-4 py-3 shadow-lg border border-[#10B981]/30"
                    >
                      <p className="text-[11px] font-semibold text-[#059669]">Weekly Progress</p>
                      <p className="font-mono tabular-nums text-base font-extrabold text-[#171B4B]">
                        3h 30m reclaimed
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 2. THE PROBLEM */}
          <section id="problem" className="relative py-14 sm:py-24 bg-[#EAF6FF]/65 overflow-hidden">

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
              <Reveal className="max-w-3xl space-y-4">
                <p className="text-sm font-semibold text-[#EA580C]">
                  You Scroll → Time Passes
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#171B4B] tracking-tight text-balance">
                  Where Does Your <span className="text-[#EA580C]">Time</span> Really Go?
                </h2>
                <p className="text-base sm:text-lg text-[#171B4B]/75 leading-relaxed">
                  A quick check between tasks or a few short videos before sleep feels tiny in the moment. Yet over weeks and months, small bits of time quietly <span className="font-semibold text-[#171B4B]">lost</span> to mindless scrolling add up into full days.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Animated 4-Stage Timeline */}
                <Reveal className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-8 border border-[#171B4B]/10 shadow-sm space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-[#171B4B]">
                        How Minutes Become Hours
                      </h3>
                      <p className="text-sm text-[#171B4B]/65 mt-0.5">
                        Illustrative timeline—tap a daily duration to compare.
                      </p>
                    </div>
                    <div
                      className="inline-flex p-1 bg-[#F4F0FF] rounded-xl gap-1 w-full sm:w-auto"
                      role="group"
                      aria-label="Select illustrative daily scrolling duration"
                    >
                      {[15, 30, 45, 60].map((mins) => (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => setDailyMinutesExample(mins)}
                          className={`flex-1 sm:flex-none px-3 py-2.5 sm:py-1.5 rounded-lg text-xs font-mono tabular-nums font-semibold transition-all cursor-pointer ${
                            dailyMinutesExample === mins
                              ? 'bg-[#6424D9] text-white shadow-xs'
                              : 'text-[#171B4B]/75 hover:text-[#171B4B]'
                          }`}
                        >
                          {mins}m
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline Bars */}
                  <div className="space-y-4">
                    {[
                      {
                        label: `${dailyMinutesExample} minutes daily`,
                        pct: Math.min(100, (dailyMinutesExample / 60) * 35),
                        color: 'bg-[#3978E8]',
                        note: 'One casual break scroll',
                      },
                      {
                        label: `${weeklyHours.toFixed(1).replace(/\.0$/, '')} hours weekly`,
                        pct: Math.min(100, (weeklyHours / 7) * 55),
                        color: 'bg-[#6424D9]',
                        note: 'An entire free evening every week',
                      },
                      {
                        label: `Approximately ${Math.round(monthlyHours)} hours monthly`,
                        pct: Math.min(100, (monthlyHours / 30) * 75),
                        color: 'bg-[#E11D89]',
                        note: 'Enough time to finish 2 full books',
                      },
                      {
                        label: `${yearlyHours.toFixed(1).replace(/\.0$/, '')} hours yearly`,
                        pct: 96,
                        color: 'bg-[#EA580C]',
                        note: `Over ${(yearlyHours / 24).toFixed(1)} full 24-hour days a year`,
                      },
                    ].map((row, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                          <span className="text-sm sm:text-base font-bold text-[#171B4B]">{row.label}</span>
                          <span className="font-mono tabular-nums text-[11px] sm:text-xs font-semibold text-[#171B4B]/70">
                            {row.note}
                          </span>
                        </div>
                        <div className="h-3 rounded-full bg-[#F4F0FF] overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${row.color}`}
                            initial={{ width: '0%' }}
                            whileInView={{ width: `${row.pct}%` }}
                            viewport={{ once: true }}
                            animate={{ width: `${row.pct}%` }}
                            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_SMOOTH }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-[#171B4B]/60 pt-2 border-t border-[#171B4B]/8">
                    Illustrative arithmetic comparison ({dailyMinutesExample} min/day across 7, 30, and 365 days)—shown to clarify how small daily habits accumulate.
                  </p>
                </Reveal>

                {/* Right: Calendar Grid & Circular Ring + Reclaim Ideas */}
                <Reveal delay={0.12} className="lg:col-span-5 space-y-4">
                  <TimeCompoundingGraphic
                    dailyMinutes={dailyMinutesExample}
                    yearlyHours={yearlyHours}
                  />

                  <div className="bg-white rounded-3xl p-6 border border-[#171B4B]/10 space-y-3">
                    <h3 className="text-base font-bold text-[#171B4B]">
                      What could {Math.round(monthlyHours)} hours a month feel like instead?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                      {[
                        {
                          title: 'Read at an unhurried pace',
                          detail: 'Finish chapters before bed instead of late-night feeds.',
                        },
                        {
                          title: 'Build a steady fitness habit',
                          detail: 'Fit three 30-minute walks or workouts into your week.',
                        },
                      ].map((idea) => (
                        <div
                          key={idea.title}
                          className="p-3.5 rounded-2xl bg-[#ECFDF5]/70 border border-[#10B981]/20"
                        >
                          <p className="text-sm font-bold text-[#065F46]">{idea.title}</p>
                          <p className="text-xs text-[#065F46]/80 mt-0.5">{idea.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* 3. OPPORTUNITY COST CALCULATOR */}
          <section id="calculator" className="relative py-14 sm:py-24 bg-[#F4F0FF]/55">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
              <Reveal className="max-w-3xl space-y-4">
                <p className="text-sm font-semibold text-[#EA580C]">
                  Opportunity Cost Adds Up
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#171B4B] tracking-tight text-balance">
                  What Could Your Scrolling Time Be <span className="wyl-text-gradient">Worth</span>?
                </h2>
                <p className="text-base sm:text-lg text-[#171B4B]/75 leading-relaxed">
                  Adjust your daily scrolling hours, an hourly value in INR, and the share of time you would realistically use productively. WYL calculates an illustrative estimate—never actual money deducted or guaranteed income.
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <OpportunityCostCalculator />
              </Reveal>
            </div>
          </section>

          {/* 4. INTRODUCING WYL */}
          <section id="about" className="py-14 sm:py-24 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <Reveal className="lg:col-span-5 order-2 lg:order-1">
                  <AboutBridgeIllustration className="w-full h-auto max-w-md mx-auto" />
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2 space-y-6">
                  <p className="text-sm font-semibold text-[#6424D9]">
                    WYL Makes It Visible
                  </p>
                  <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#171B4B] tracking-tight text-balance">
                    Meet WYL. Make Your <span className="text-[#6424D9]">Time</span> Count.
                  </h2>
                  <p className="text-base sm:text-lg text-[#171B4B]/75 leading-relaxed">
                    Most screen-time tools stop at raw numbers or strict blocking. WYL helps you recognise patterns across the apps you pick, understand what that time represents to you, and gradually recover hours—without guilt trips or streak anxiety.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    {[
                      'Recognise everyday scrolling patterns calmly',
                      'See selected app usage alongside estimated value',
                      'Compare each day against your own 7-day baseline',
                      'Set personal goals and track time recovered',
                    ].map((point) => (
                      <div key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base font-medium text-[#171B4B]">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* 5. HOW WYL WORKS */}
          <section id="how-it-works" className="relative py-14 sm:py-24 bg-[#EAF6FF]/50 overflow-hidden">
            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
              <Reveal className="max-w-2xl space-y-3">
                <p className="text-sm font-semibold text-[#6424D9]">
                  You Understand Your Habits
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#171B4B] tracking-tight text-balance">
                  Four Steps From Awareness to <span className="text-[#059669]">Reclaimed</span> Time.
                </h2>
              </Reveal>

              <div className="relative">
                {/* Animated connector line (desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-[#171B4B]/10 overflow-hidden"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.0, ease: EASE_SMOOTH }}
                    style={{ originX: 0 }}
                    className="h-full w-full wyl-gradient-strip"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                  {[
                    {
                      step: '01',
                      title: 'Measure',
                      desc: 'Track selected application usage.',
                      detail: 'Tick only the social, video, or game apps you want WYL to measure.',
                      icon: <Clock className="w-5 h-5" />,
                      accent: 'bg-[#EAF6FF] text-[#3978E8]',
                    },
                    {
                      step: '02',
                      title: 'Understand',
                      desc: 'See where your time goes.',
                      detail: 'View today’s time and an optional INR opportunity-cost estimate.',
                      icon: <IndianRupee className="w-5 h-5" />,
                      accent: 'bg-[#F4F0FF] text-[#6424D9]',
                    },
                    {
                      step: '03',
                      title: 'Reflect',
                      desc: 'Review reports and usage trends.',
                      detail: 'Compare daily and weekly habits against your own 7-day baseline.',
                      icon: <BarChart3 className="w-5 h-5" />,
                      accent: 'bg-[#FEF3C7] text-[#B45309]',
                    },
                    {
                      step: '04',
                      title: 'Reclaim',
                      desc: 'Set goals and work towards recovering time.',
                      detail: 'Celebrate time won back with gentle daily limits and a 7-day challenge.',
                      icon: <Sparkles className="w-5 h-5" />,
                      accent: 'bg-[#ECFDF5] text-[#059669]',
                    },
                  ].map((item, idx) => (
                    <Reveal key={item.step} delay={idx * 0.08}>
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                        className="bg-white rounded-3xl p-6 border border-[#171B4B]/10 shadow-xs h-full space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center ${item.accent}`}
                          >
                            {item.icon}
                          </span>
                          <span className="font-mono text-sm font-bold text-[#6424D9]">
                            {item.step}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-[#171B4B]">
                            {item.step} {item.title}
                          </h3>
                          <p className="text-sm font-semibold text-[#171B4B]/85 mt-1">
                            {item.desc}
                          </p>
                          <p className="text-xs sm:text-sm text-[#171B4B]/65 mt-2 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </motion.div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 6. FEATURES */}
          <section id="features" className="py-14 sm:py-28 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
              <Reveal className="max-w-3xl space-y-4">
                <p className="text-sm font-semibold text-[#6424D9] uppercase tracking-[0.18em]">
                  Documented Capabilities
                </p>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#171B4B] tracking-tight leading-[1.05] text-balance">
                  Small Changes. Better Use of Your <span className="wyl-text-gradient">Time</span>.
                </h2>
                <p className="text-base sm:text-lg text-[#171B4B]/70 max-w-xl">
                  Every feature confirmed in the WYL Android app, built to support calm awareness.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {FEATURE_ITEMS.map((feat, idx) => (
                  <Reveal
                    key={feat.title}
                    delay={(idx % 3) * 0.05}
                    className={`h-full ${idx === 0 ? 'md:col-span-2' : ''}`}
                  >
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                      className="group relative h-full flex flex-col gap-5 overflow-hidden rounded-3xl p-5 sm:p-7 border border-[#171B4B]/10 hover:border-transparent shadow-[0_1px_2px_rgba(23,27,75,0.04)] hover:shadow-[0_18px_40px_-16px_rgba(23,27,75,0.28)] transition-[border-color,box-shadow] duration-200"
                      style={{
                        backgroundImage: `linear-gradient(155deg, ${FEATURE_TINTS[idx % FEATURE_TINTS.length].soft} 0%, #FFFFFF 62%)`,
                      }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3"
                          style={{
                            background: FEATURE_TINTS[idx % FEATURE_TINTS.length].tile,
                            color: FEATURE_TINTS[idx % FEATURE_TINTS.length].ink,
                          }}
                        >
                          {feat.icon}
                        </div>
                        <span
                          className="text-[11px] font-semibold uppercase tracking-[0.12em] px-3 py-1 rounded-full bg-white/80 border"
                          style={{
                            color: FEATURE_TINTS[idx % FEATURE_TINTS.length].ink,
                            borderColor: FEATURE_TINTS[idx % FEATURE_TINTS.length].tile,
                          }}
                        >
                          {feat.tag}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl sm:text-2xl font-extrabold text-[#171B4B] tracking-tight leading-snug">
                          {feat.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#171B4B]/70 leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>
                      <span
                        aria-hidden
                        className="absolute left-0 bottom-0 h-1 w-0 group-hover:w-full transition-all duration-300"
                        style={{ background: FEATURE_TINTS[idx % FEATURE_TINTS.length].ink }}
                      />
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* 7. EXPLORE THE APP */}
          <section id="screens" className="py-14 sm:py-24 bg-[#EAF6FF]/55">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
              <Reveal className="max-w-2xl space-y-3">
                <p className="text-sm font-semibold text-[#6424D9]">
                  Explore the App
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#171B4B] tracking-tight text-balance">
                  Your Screen Time. Made <span className="text-[#3978E8]">Visible</span>.
                </h2>
                <p className="text-base sm:text-lg text-[#171B4B]/75">
                  Switch between all 8 views from the WYL Android application—or tap directly inside the phone preview.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-7 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 gap-3 sm:gap-3.5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none pb-2 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {APP_EXPLORER_VIEWS.map((view) => {
                    const isActive = activeAppScreen === view.id;
                    return (
                      <motion.button
                        key={view.id}
                        type="button"
                        onClick={() => setActiveAppScreen(view.id)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        className={`text-left rounded-2xl p-4 sm:p-5 border transition-colors duration-150 cursor-pointer shrink-0 basis-[72%] min-[480px]:basis-[55%] sm:basis-auto snap-start ${
                          isActive
                            ? 'bg-white border-[#6424D9] shadow-sm'
                            : 'bg-white/75 border-[#171B4B]/10 hover:bg-white hover:border-[#6424D9]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-[#171B4B]">{view.title}</h3>
                          {isActive && (
                            <span className="text-xs font-semibold text-[#6424D9]">Active</span>
                          )}
                        </div>
                        <p className="text-xs font-medium text-[#6424D9]/85 mt-0.5">
                          {view.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-[#171B4B]/70 mt-2 leading-relaxed">
                          {view.summary}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="lg:col-span-5 flex flex-col items-center">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-full"
                  >
                    <InteractiveAppShowcase
                      activeScreen={activeAppScreen}
                      onChangeScreen={setActiveAppScreen}
                    />
                  </motion.div>
                  <p className="text-xs text-[#171B4B]/55 mt-4 text-center max-w-xs">
                    Faithful recreation of WYL Android screens with sample week data (30 Nov – 6 Dec 2026).
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 8. SCROLLING BILL */}
          <ScrollingBillSection />

          {/* 9. BENEFITS */}
          <section id="benefits" className="py-14 sm:py-24 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
              <Reveal className="max-w-3xl space-y-4">
                <p className="text-sm font-semibold text-[#059669]">
                  You Reclaim Your Time
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#171B4B] tracking-tight text-balance">
                  More <span className="text-[#059669]">Time</span> for What Matters.
                </h2>
                <p className="text-base sm:text-lg text-[#171B4B]/75 leading-relaxed">
                  WYL helps you make intentional choices about your screen time without expecting you to abandon your phone. Even 30 reclaimed minutes a day opens space for what leaves you fulfilled.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    kind: 'learning' as const,
                    title: 'Learning',
                    desc: 'Dedicate quiet, uninterrupted time to courses, languages, or new creative skills.',
                  },
                  {
                    kind: 'reading' as const,
                    title: 'Reading',
                    desc: 'Swap evening feeds for a book or long-form articles you have been meaning to finish.',
                  },
                  {
                    kind: 'exercise' as const,
                    title: 'Exercise',
                    desc: 'Turn reclaimed scrolling breaks into brisk walks, stretching, yoga, or workouts.',
                  },
                  {
                    kind: 'family' as const,
                    title: 'Family time',
                    desc: 'Stay present during shared meals, conversations, and unhurried time together.',
                  },
                  {
                    kind: 'hobbies' as const,
                    title: 'Hobbies',
                    desc: 'Revisit music, sketching, cooking, or hands-on interests that recharge you.',
                  },
                  {
                    kind: 'development' as const,
                    title: 'Personal development',
                    desc: 'Protect focused blocks for personal goals, reflection, and meaningful projects.',
                  },
                ].map((item, idx) => (
                  <Reveal key={item.title} delay={(idx % 3) * 0.07}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                      className="rounded-3xl p-6 bg-white border border-[#171B4B]/10 hover:border-[#6424D9]/30 hover:shadow-md transition-all space-y-4 h-full"
                    >
                      <BenefitSpotIllustration kind={item.kind} />
                      <div>
                        <h3 className="text-lg font-bold text-[#171B4B]">{item.title}</h3>
                        <p className="text-sm text-[#171B4B]/70 mt-1.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  </Reveal>
                ))}
              </div>

              <Reveal>
                <div className="rounded-3xl bg-[#F4F0FF] p-6 sm:p-10 text-center space-y-3 border border-[#6424D9]/15">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6424D9]">
                    A Quiet Question Worth Asking
                  </p>
                  <p className="text-xl sm:text-3xl font-bold text-[#171B4B] text-balance">
                    “Am I spending my time the way I really want to?”
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          {/* 10. PRIVACY */}
          <section id="privacy" className="py-14 sm:py-24 bg-[#EAF6FF]/65">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <Reveal className="lg:col-span-5">
                  <PrivacyShieldIllustration className="w-full h-auto max-w-sm mx-auto" />
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
                  <p className="text-sm font-semibold text-[#059669]">
                    Privacy by Design
                  </p>
                  <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#171B4B] tracking-tight text-balance">
                    Your Data. Your <span className="text-[#6424D9]">Control</span>.
                  </h2>
                  <p className="text-base sm:text-lg text-[#171B4B]/75 leading-relaxed">
                    Before asking Android for any permission, WYL explains clearly what is read and what stays on your phone. Measurement only begins after your explicit consent.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        icon: <Eye className="w-5 h-5 text-[#6424D9]" />,
                        title: 'Usage Access permission only',
                        desc: 'Reads only how long selected apps were open on screen. Never reads messages, content, keystrokes, location, contacts, or browsing.',
                      },
                      {
                        icon: <Lock className="w-5 h-5 text-[#059669]" />,
                        title: 'Encrypted on-device storage',
                        desc: 'Raw usage events are read, summed into daily totals, and discarded. Totals remain encrypted on your phone.',
                      },
                      {
                        icon: <ShieldCheck className="w-5 h-5 text-[#3978E8]" />,
                        title: 'No account & Cloud Sync off',
                        desc: 'Works with no account or sign-up. Cloud sync is off, with no ads, no analytics, and no sale of data.',
                      },
                      {
                        icon: <HeartHandshake className="w-5 h-5 text-[#EA580C]" />,
                        title: 'Withdraw & erase anytime',
                        desc: 'In Settings, one tap withdraws consent and deletes all totals, baseline, goals, challenges, share images, and encryption key.',
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="bg-white rounded-2xl p-5 border border-[#171B4B]/8 space-y-2"
                      >
                        <div className="flex items-center gap-2.5">
                          {item.icon}
                          <h3 className="text-sm font-bold text-[#171B4B]">{item.title}</h3>
                        </div>
                        <p className="text-xs sm:text-sm text-[#171B4B]/70 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* 11. DOWNLOAD */}
          <section id="download" className="py-14 sm:py-24 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <Reveal>
                <div className="wyl-hero-card rounded-3xl sm:rounded-[2rem] overflow-hidden text-white shadow-xl">
                  <div className="h-1.5 w-full wyl-gradient-strip" />
                  <div className="p-6 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7 space-y-6">
                      <p className="text-xs font-semibold tracking-wider uppercase text-white/75">
                        WYL for Android · v1.0.0-beta
                      </p>
                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance">
                        Start Making Your <span className="text-[#FBBF24]">Time</span> Count.
                      </h2>
                      <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                        Understand your scrolling habits, discover what your time could be worth, and take a positive step towards reclaiming your day.
                      </p>

                      <div className="bg-white/10 rounded-2xl p-5 border border-white/12 space-y-2.5 max-w-xl">
                        <p className="text-sm font-bold text-white">
                          Quick Android Setup
                        </p>
                        <ol className="text-xs sm:text-sm text-white/85 space-y-1.5 list-decimal pl-5">
                          <li>Install WYL on Android (no account required).</li>
                          <li>Review and confirm the Privacy & Consent screen.</li>
                          <li>Switch on <strong>Permit usage access</strong> in Android settings.</li>
                          <li>Pick the apps to track and choose your optional INR value.</li>
                        </ol>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-1">
                        <motion.button
                          type="button"
                          onClick={() => setActiveModal('download')}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-xl bg-white text-[#171B4B] hover:bg-[#EAF6FF] font-bold text-sm sm:text-base transition-colors shadow-sm cursor-pointer"
                        >
                          <Smartphone className="w-5 h-5 text-[#6424D9]" />
                          <span>Get WYL for Android (Beta)</span>
                        </motion.button>
                        <span className="text-xs text-white/70">
                          Free tier included · On-device privacy
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex justify-center">
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-full max-w-[270px]"
                      >
                        <PhoneFrame time="9:41" showBottomNav={false} compact>
                          <div className="space-y-4 pt-2">
                            <h4 className="text-lg font-extrabold text-[#171B4B] leading-tight">
                              Every scroll has a cost.
                            </h4>
                            <p className="text-[10.5px] text-[#171B4B]/70 leading-relaxed">
                              WYL shows the time you spend in apps you choose, what that time could be worth to you, and helps you win it back.
                            </p>
                            <div className="w-16 h-16 rounded-2xl wyl-gradient-strip flex items-center justify-center text-white font-display font-extrabold text-lg shadow-sm">
                              WYL
                            </div>
                            <p className="text-[11px] font-bold text-[#6424D9]">
                              Know Your Loss. Reclaim Your Life.
                            </p>
                            <div className="space-y-2 text-[10px] text-[#171B4B]/80">
                              {[
                                ['01', 'Measure — time in apps you pick'],
                                ['02', 'Interpret — estimated value you control'],
                                ['03', 'Reflect — trends against your baseline'],
                                ['04', 'Recover — 7-day challenge, no guilt trips'],
                              ].map(([num, label]) => (
                                <div key={num} className="flex items-center gap-2">
                                  <span className="w-5 h-5 rounded-full wyl-gradient-strip text-white text-[9px] font-bold flex items-center justify-center shrink-0">
                                    {num}
                                  </span>
                                  <span>{label}</span>
                                </div>
                              ))}
                            </div>
                            <div className="pt-2">
                              <span className="block w-full py-2.5 rounded-full bg-[#6424D9] text-white text-center text-xs font-semibold">
                                Get started
                              </span>
                            </div>
                          </div>
                        </PhoneFrame>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        {/* 12. FOOTER */}
        <footer className="bg-[#171B4B] text-white py-12 sm:py-14 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
              <div className="md:col-span-5 space-y-4">
                <WylLogo showSubtext inverted />
                <p className="text-sm text-white/75 leading-relaxed max-w-sm">
                  A digital opportunity-cost tracker that helps you understand your phone scrolling habits, see what your time could be worth, and reclaim hours for what matters.
                </p>
                <p className="text-xs text-white/60">
                  {/* TODO: add verified contact email/phone supplied by client */}
                  A Taarruni product · Prepared by Codegres (OPC) Private Limited
                </p>
              </div>

              <div className="md:col-span-3 space-y-3">
                <h3 className="text-sm font-bold text-white">Navigation</h3>
                <ul className="space-y-1 text-sm text-white/75">
                  <li>
                    <a href="#about" className="inline-block py-1.5 hover:text-white transition-colors">
                      Introducing WYL
                    </a>
                  </li>
                  <li>
                    <a href="#calculator" className="inline-block py-1.5 hover:text-white transition-colors">
                      Opportunity Cost Calculator
                    </a>
                  </li>
                  <li>
                    <a href="#features" className="inline-block py-1.5 hover:text-white transition-colors">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#screens" className="inline-block py-1.5 hover:text-white transition-colors">
                      Explore the App
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveModal('download')}
                      className="py-1.5 hover:text-white transition-colors cursor-pointer"
                    >
                      Download App
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-4 space-y-3">
                <h3 className="text-sm font-bold text-white">Privacy & Information</h3>
                <ul className="space-y-1 text-sm text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveModal('privacy')}
                      className="py-1.5 hover:text-white transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveModal('terms')}
                      className="py-1.5 hover:text-white transition-colors cursor-pointer"
                    >
                      Terms and Conditions
                    </button>
                  </li>
                </ul>
                <p className="text-xs text-white/55 pt-2 leading-relaxed">
                  Opportunity-cost figures are estimates based on user-chosen assumptions, not guaranteed income or actual money deducted.
                </p>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
              <p>© 2026 WYL – What You Lost. Powered by Taarruni.</p>
              <p>Know Your Loss. Reclaim Your Life.</p>
            </div>
          </div>
        </footer>

        <InfoModals activeModal={activeModal} onClose={() => setActiveModal(null)} />
      </div>
    </MotionConfig>
  );
}
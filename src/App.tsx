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
  PrivacyShieldIllustration,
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
import { EASE_SMOOTH, ProgressBar, Reveal } from './components/MotionPrimitives';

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

/** Shared centred section heading: eyebrow, short title, one line of support. */
const SectionHeader: React.FC<{
  eyebrow: string;
  eyebrowColor?: string;
  children: React.ReactNode;
  lead?: string;
  align?: 'center' | 'left';
}> = ({ eyebrow, eyebrowColor = '#6424D9', children, lead, align = 'center' }) => (
  <Reveal
    className={`space-y-4 ${
      align === 'center' ? 'max-w-2xl mx-auto text-center' : 'max-w-xl'
    }`}
  >
    <p className="text-sm font-semibold" style={{ color: eyebrowColor }}>
      {eyebrow}
    </p>
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171B4B] tracking-tight leading-[1.12] text-balance">
      {children}
    </h2>
    {lead && (
      <p className="text-base sm:text-lg text-[#171B4B]/65 leading-relaxed text-pretty">
        {lead}
      </p>
    )}
  </Reveal>
);

const SECTION_PAD = 'py-24 sm:py-32 lg:py-40';
const CONTAINER = 'max-w-6xl mx-auto px-6 sm:px-10';
const SOFT_BG = 'bg-[#F7F8FC]';

export default function App() {
  const [dailyMinutesExample, setDailyMinutesExample] = useState<number>(30);
  const [activeAppScreen, setActiveAppScreen] = useState<AppScreenKey>('dashboard');
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const weeklyHours = (dailyMinutesExample * 7) / 60;
  const monthlyHours = (dailyMinutesExample * 30) / 60;
  const yearlyHours = (dailyMinutesExample * 365) / 60;

  const activeView =
    APP_EXPLORER_VIEWS.find((v) => v.id === activeAppScreen) ?? APP_EXPLORER_VIEWS[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col overflow-x-hidden bg-white text-[#171B4B]">
        <Header onOpenDownload={() => setActiveModal('download')} />

        <main className="flex-1 overflow-x-clip">
          {/* 1. HERO */}
          <section
            id="home"
            className="relative overflow-hidden bg-[#F7F8FC] pt-16 pb-24 sm:pt-28 sm:pb-40"
          >
            <div className={`relative ${CONTAINER}`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_SMOOTH }}
                  className="lg:col-span-6 space-y-10 text-center lg:text-left"
                >
                  <p className="text-sm font-semibold text-[#6424D9]">
                    Every scroll has a cost
                  </p>

                  <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold text-[#171B4B] tracking-[-0.03em] leading-[1.1] text-balance">
                    Your <span className="wyl-text-gradient">Time</span> Is{' '}
                    <span className="wyl-text-gradient">Worth</span> More Than You Think.
                  </h1>

                  <p className="text-lg text-[#171B4B]/65 leading-relaxed max-w-md mx-auto lg:mx-0 text-pretty">
                    See where your time goes, what it could be worth, and how to win it back.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 pt-2">
                    <a
                      href="#calculator"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-[#6424D9] hover:bg-[#521CB8] rounded-full wyl-press whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6424D9] focus-visible:ring-offset-2"
                    >
                      <span>Discover WYL</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#screens"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-[#6424D9] hover:bg-[#F4F0FF] rounded-full wyl-press whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6424D9]"
                    >
                      <span>Explore the App</span>
                    </a>
                  </div>

                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.12, ease: EASE_SMOOTH }}
                  className="lg:col-span-6 relative flex justify-center"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-4 sm:inset-x-12 top-8 bottom-0 rounded-[3rem] bg-[#EDE8FB]"
                  />
                  <div className="relative w-full max-w-[290px] pt-4 pb-8">
                    <HeroPhoneMockup />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 2. THE PROBLEM */}
          <section id="problem" className={`${SECTION_PAD} bg-white`}>
            <div className={`${CONTAINER} space-y-20 sm:space-y-24`}>
              <SectionHeader eyebrow="You scroll, time passes" eyebrowColor="#EA580C">
                Where Does Your <span className="text-[#EA580C]">Time</span> Really Go?
              </SectionHeader>

              <Reveal className="max-w-2xl mx-auto space-y-16">
                <div
                  className="flex justify-center"
                  role="group"
                  aria-label="Select illustrative daily scrolling duration"
                >
                  <div className="inline-flex p-1.5 bg-[#F7F8FC] rounded-full gap-1">
                    {[15, 30, 45, 60].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => setDailyMinutesExample(mins)}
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

                <div className="space-y-10">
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
                    <div key={i} className="space-y-3">
                      <span className="text-base sm:text-lg font-bold text-[#171B4B]">{row.label}</span>
                      <ProgressBar pct={row.pct} fillClassName={row.color} delay={i * 0.06} />
                    </div>
                  ))}
                </div>

                <p className="text-center text-lg sm:text-xl text-[#171B4B]/70 text-balance">
                  That is over{' '}
                  <span className="font-bold text-[#EA580C]">
                    {(yearlyHours / 24).toFixed(1)} full days
                  </span>{' '}
                  a year, time for reading, fitness or family instead.
                </p>
                <p className="text-center text-xs text-[#171B4B]/45 -mt-8">
                  Illustrative arithmetic, {dailyMinutesExample} min/day.
                </p>
              </Reveal>
            </div>
          </section>

          {/* 3. OPPORTUNITY COST CALCULATOR */}
          <section id="calculator" className={`${SECTION_PAD} ${SOFT_BG}`}>
            <div className={`${CONTAINER} space-y-16 sm:space-y-20`}>
              <SectionHeader
                eyebrow="Opportunity cost adds up"
                eyebrowColor="#EA580C"
                lead="An illustrative estimate from your own numbers."
              >
                What Could Your Scrolling Time Be <span className="wyl-text-gradient">Worth</span>?
              </SectionHeader>

              <Reveal delay={0.08}>
                <OpportunityCostCalculator />
              </Reveal>
            </div>
          </section>

          {/* 4. INTRODUCING WYL */}
          <section id="about" className={`${SECTION_PAD} bg-white`}>
            <div className={CONTAINER}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
                <Reveal className="lg:col-span-5 order-2 lg:order-1">
                  <AboutBridgeIllustration className="w-full h-auto max-w-md mx-auto" />
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2 space-y-8">
                  <div className="space-y-4">
                    <p className="text-sm font-semibold text-[#6424D9]">
                      WYL makes it visible
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171B4B] tracking-tight leading-[1.12] text-balance">
                      Meet WYL. Make Your <span className="text-[#6424D9]">Time</span> Count.
                    </h2>
                    <p className="text-base sm:text-lg text-[#171B4B]/65 leading-relaxed max-w-xl text-pretty">
                      Recover hours without guilt trips or streak anxiety.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {[
                      'See where your time goes',
                      'Compare against your own baseline',
                      'Set goals and track time recovered',
                    ].map((point) => (
                      <div key={point} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-[#171B4B]/85">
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
          <section id="how-it-works" className={`${SECTION_PAD} ${SOFT_BG}`}>
            <div className={`${CONTAINER} space-y-20 sm:space-y-24`}>
              <SectionHeader eyebrow="You understand your habits">
                Four Steps From Awareness to <span className="text-[#059669]">Reclaimed</span> Time.
              </SectionHeader>

              <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16">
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
                    desc: "See today's time and an optional ₹ estimate.",
                    icon: <IndianRupee className="w-6 h-6" />,
                    accent: 'bg-[#EDE6FF] text-[#6424D9]',
                  },
                  {
                    step: '03',
                    title: 'Reflect',
                    desc: 'Review reports against your own baseline.',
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
                  <div key={item.step} className="text-center space-y-5">
                    <span
                      className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${item.accent}`}
                    >
                      {item.icon}
                    </span>
                    <div className="space-y-2">
                      <p className="font-mono text-xs font-bold text-[#6424D9]">{item.step}</p>
                      <h3 className="text-xl font-bold text-[#171B4B]">{item.title}</h3>
                      <p className="text-sm sm:text-base text-[#171B4B]/65 leading-relaxed max-w-[15rem] mx-auto">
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
            <div className={`${CONTAINER} space-y-20 sm:space-y-28`}>
              <SectionHeader
                eyebrow="Features"
              >
                Small Changes. Better Use of Your <span className="wyl-text-gradient">Time</span>.
              </SectionHeader>

              <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-12 sm:gap-y-20">
                {FEATURE_ITEMS.map((feat) => (
                  <div key={feat.title}>
                    <div className="flex sm:block gap-5 sm:space-y-5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                        style={{ background: feat.tile, color: feat.ink }}
                      >
                        {feat.icon}
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-[#171B4B] tracking-tight">
                          {feat.title}
                        </h3>
                        <p className="text-[15px] text-[#171B4B]/65 leading-relaxed">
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
            <div className={`${CONTAINER} space-y-20 sm:space-y-24`}>
              <SectionHeader
                eyebrow="Explore the app"
                lead="Pick a view, or tap inside the phone."
              >
                Your Screen Time. Made <span className="text-[#3978E8]">Visible</span>.
              </SectionHeader>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Mobile / tablet: chips + active summary */}
                <div className="lg:hidden space-y-6 order-2">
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
                <div className="hidden lg:block lg:col-span-6 order-1">
                  <ul className="space-y-3">
                    {APP_EXPLORER_VIEWS.map((view) => {
                      const isActive = activeAppScreen === view.id;
                      return (
                        <li key={view.id}>
                          <button
                            type="button"
                            onClick={() => setActiveAppScreen(view.id)}
                            aria-pressed={isActive}
                            className={`w-full text-left rounded-2xl px-6 py-4 transition-colors duration-200 ease-out cursor-pointer ${
                              isActive ? 'bg-white' : 'hover:bg-white/60'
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

                <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
                  <div className="w-full">
                    <InteractiveAppShowcase
                      activeScreen={activeAppScreen}
                      onChangeScreen={setActiveAppScreen}
                    />
                  </div>
                  <p className="text-xs text-[#171B4B]/50 mt-6 text-center max-w-xs">
                    Recreation of WYL Android screens with sample week data (30 Nov – 6 Dec 2026).
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 8. SCROLLING BILL */}
          <ScrollingBillSection />

          {/* 9. BENEFITS */}
          <section id="benefits" className={`${SECTION_PAD} ${SOFT_BG}`}>
            <div className={`${CONTAINER} space-y-20 sm:space-y-24`}>
              <SectionHeader
                eyebrow="You reclaim your time"
                eyebrowColor="#059669"
                lead="Even 30 minutes a day makes room."
              >
                More <span className="text-[#059669]">Time</span> for What Matters.
              </SectionHeader>

              <Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
                {[
                  { kind: 'learning' as const, title: 'Learning', desc: 'Courses, languages, new skills.' },
                  { kind: 'reading' as const, title: 'Reading', desc: 'The book you meant to finish.' },
                  { kind: 'exercise' as const, title: 'Exercise', desc: 'Walks, yoga, workouts.' },
                  { kind: 'family' as const, title: 'Family time', desc: 'Be present at meals and in talk.' },
                  { kind: 'hobbies' as const, title: 'Hobbies', desc: 'Whatever recharges you.' },
                  { kind: 'development' as const, title: 'Personal development', desc: 'Focused time for your goals.' },
                ].map((item) => (
                  <div key={item.title}>
                    <div className="text-center space-y-6">
                      <div className="max-w-[220px] mx-auto">
                        <BenefitSpotIllustration kind={item.kind} />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-[#171B4B]">{item.title}</h3>
                        <p className="text-[15px] text-[#171B4B]/60">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              </Reveal>

              <Reveal>
                <div className="text-center space-y-5 max-w-2xl mx-auto pt-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6424D9]">
                    A quiet question worth asking
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-[#171B4B] text-balance leading-snug">
                    “Am I spending my time the way I really want to?”
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          {/* 10. PRIVACY */}
          <section id="privacy" className={`${SECTION_PAD} bg-white`}>
            <div className={CONTAINER}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
                <Reveal className="lg:col-span-5">
                  <PrivacyShieldIllustration className="w-full h-auto max-w-sm mx-auto" />
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-7 space-y-10">
                  <div className="space-y-4">
                    <p className="text-sm font-semibold text-[#059669]">
                      Privacy by design
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171B4B] tracking-tight leading-[1.12] text-balance">
                      Your Data. Your <span className="text-[#6424D9]">Control</span>.
                    </h2>
                    <p className="text-base sm:text-lg text-[#171B4B]/65 leading-relaxed max-w-xl text-pretty">
                      Nothing is measured until you consent.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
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
                      <div key={item.title} className="space-y-3">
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

          {/* 11. DOWNLOAD */}
          <section id="download" className={`pb-24 sm:pb-32 lg:pb-40 pt-4 bg-white`}>
            <div className={CONTAINER}>
              <Reveal>
                <div className="wyl-hero-card rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden text-white">
                  <div className="px-6 py-12 sm:p-14 lg:p-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
                      <p className="text-xs font-semibold tracking-wider uppercase text-white/70">
                        WYL for Android · v1.0.0-beta
                      </p>
                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
                        Start Making Your <span className="text-[#FBBF24]">Time</span> Count.
                      </h2>
                      <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-md mx-auto lg:mx-0">
                        Free to start. Private by design.
                      </p>

                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-center lg:justify-start gap-4 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveModal('download')}
                          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#171B4B] hover:bg-[#EAF6FF] font-bold text-base wyl-press cursor-pointer"
                        >
                          <Smartphone className="w-5 h-5 text-[#6424D9]" />
                          <span>Get WYL for Android (Beta)</span>
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex justify-center">
                      <div className="w-full max-w-[270px]">
                        <PhoneFrame time="9:41" showBottomNav={false} compact>
                          <div className="space-y-4 pt-2">
                            <h4 className="text-lg font-extrabold text-[#171B4B] leading-tight">
                              Every scroll has a cost.
                            </h4>
                            <p className="text-[10.5px] text-[#171B4B]/70 leading-relaxed">
                              WYL shows the time you spend in apps you choose, what that time could be worth to you, and helps you win it back.
                            </p>
                            <div className="w-16 h-16 rounded-2xl wyl-gradient-strip flex items-center justify-center text-white font-display font-extrabold text-lg">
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
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        {/* 12. FOOTER */}
        <footer className="bg-[#171B4B] text-white py-16 sm:py-20">
          <div className={CONTAINER}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-12">
              <div className="md:col-span-5 space-y-5">
                <WylLogo showSubtext inverted />
                <p className="text-xs text-white/55">
                  {/* TODO: add verified contact email/phone supplied by client */}
                  A Taarruni product · Prepared by Codegres (OPC) Private Limited
                </p>
              </div>

              <div className="md:col-span-3 space-y-4">
                <h3 className="text-sm font-bold text-white">Navigation</h3>
                <ul className="space-y-1 text-sm text-white/70">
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

              <div className="md:col-span-4 space-y-4">
                <h3 className="text-sm font-bold text-white">Privacy & Information</h3>
                <ul className="space-y-1 text-sm text-white/70">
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
                <p className="text-xs text-white/50 pt-2 leading-relaxed">
                  Opportunity-cost figures are estimates based on user-chosen assumptions, not guaranteed income or actual money deducted.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/55">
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
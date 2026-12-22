import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause, Phone, BookOpen, Map as MapIcon, Tv, HelpCircle, Moon, MessageCircle, BatteryLow, Smartphone } from 'lucide-react';
import { AREAS, CHOICE, INTRO, MOMENTS, SLIDES, STAGES, Stage, WHY_WYL } from '../content/home';
import type { MediaSlot } from '../types/media';
import { AnimatedCounter, Reveal } from '../components/MotionPrimitives';

const WRAP = 'max-w-7xl mx-auto px-5 sm:px-8';
const SECTION = 'py-8 sm:py-10';
const H2 = 'text-3xl sm:text-5xl font-extrabold tracking-tight text-balance';
const CTA = 'wyl-press rounded-full bg-[#6424D9] hover:bg-[#521CB8] text-white font-bold px-7 py-3.5 cursor-pointer';
const CHIP = 'wyl-press min-h-11 rounded-full px-4 text-sm font-semibold bg-[#F4F0FF] hover:bg-[#E7DFFF] aria-pressed:bg-[#6424D9] aria-pressed:text-white cursor-pointer';
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';
const RATIO = { '16:9': 'aspect-video', '4:3': 'aspect-[4/3]', '3:2': 'aspect-[3/2]' };
const AUTOPLAY_MS = 6000;
const VIDEO_MS = 10000; // one full loop of the clip

/** Image in a fixed-ratio box, or a tinted text tile when the slot has no file yet. */
function Picture({ slot, className = '' }: { slot: MediaSlot; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#F1EBFF] ${RATIO[slot.aspect]} ${className}`}>
      {slot.src ? (
        <img
          src={slot.src}
          alt={slot.alt}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: slot.position }}
        />
      ) : (
        <p aria-hidden="true" className="absolute inset-0 grid place-items-center p-6 text-center text-lg font-bold text-[#6424D9]">
          {slot.alt}
        </p>
      )}
    </div>
  );
}

/** Small speaker button on a video. Browsers only allow sound after a click, so clips start muted. */
function SoundButton({ on, onToggle, className = '' }: { on: boolean; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label="Video sound"
      aria-pressed={on}
      onClick={onToggle}
      className={`wyl-press absolute right-3 top-3 sm:right-5 sm:top-5 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#101334]/70 hover:bg-[#101334] text-white cursor-pointer ${className}`}
    >
      {on ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
    </button>
  );
}

function PlayButton({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-label={paused ? 'Play video' : 'Pause video'}
      onClick={onToggle}
      className="wyl-press absolute right-16 top-3 sm:right-[4.75rem] sm:top-5 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#101334]/70 hover:bg-[#101334] text-white cursor-pointer"
    >
      {paused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
    </button>
  );
}

function HeroSlider({ onDownload }: { onDownload: () => void }) {
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const startX = useRef(0);
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const region = useRef<HTMLDivElement>(null);
  const inView = useInView(region, { amount: 0.3 });
  const onVideo = SLIDES[index].type === 'video';
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  // A new slide always starts playing.
  useEffect(() => setPaused(false), [index]);

  // Sound switches off when the visitor leaves the clip.
  useEffect(() => {
    if (!onVideo || !inView) setSound(false);
  }, [onVideo, inView]);

  // Pictures change in turn until the visitor takes over.
  useEffect(() => {
    if (hold || sound || reduce || (onVideo && paused)) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), onVideo ? VIDEO_MS : AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, hold, sound, reduce, onVideo, paused]);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.muted = !sound;
    if (!paused && onVideo && inView && (!reduce || sound)) el.play().catch(() => {});
    else el.pause();
  }, [onVideo, inView, reduce, sound, paused]);

  const go = (n: number) => {
    setIndex((n + SLIDES.length) % SLIDES.length);
    setHold(true);
  };

  return (
    <div ref={region} className="bg-[#101334] text-white">
      <div className={`${WRAP} grid gap-6 py-6 lg:grid-cols-12 lg:gap-10 lg:h-[calc(100svh-4rem)] lg:min-h-[36rem] lg:max-h-[48rem]`}>
        <div className="min-w-0 lg:col-span-5 flex flex-col justify-center">
          <h1 className="text-4xl sm:text-5xl leading-[1.1] font-extrabold tracking-tight text-balance">{INTRO.title}</h1>
          <p className="mt-4 text-lg text-white/85">{INTRO.lead}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className={CTA} onClick={onDownload}>
              {INTRO.cta}
            </button>
            <a
              href="#why"
              onClick={(e) => {
                // Scroll without changing the hash, which the router uses.
                e.preventDefault();
                document.getElementById('why')?.scrollIntoView();
              }}
              className="wyl-press rounded-full border border-white/45 hover:bg-white/15 font-bold px-7 py-3.5">
              Why use WYL?
            </a>
          </div>
          <div role="group" aria-label="Life away from the screen" className="mt-8 grid grid-cols-2 gap-3">
            {SLIDES.map((s, n) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={n === index}
                onClick={() => go(n)}
                className="wyl-press min-h-14 rounded-2xl px-4 py-3 text-left font-bold bg-white/10 hover:bg-white/20 aria-pressed:bg-white aria-pressed:text-[#171B4B] cursor-pointer"
              >
                {s.headline}
              </button>
            ))}
          </div>
        </div>

        <div
          className="relative order-first lg:order-none lg:col-span-7 min-w-0 aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden rounded-3xl bg-[#171B4B] touch-pan-y"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHold(false)}
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            const moved = e.clientX - startX.current;
            if (Math.abs(moved) > 50) go(index + (moved < 0 ? 1 : -1));
          }}
        >
          {SLIDES.map((s, n) => (
            <div key={s.id} aria-hidden={n !== index} className={`absolute inset-0 motion-safe:transition-opacity duration-700 ${EASE} ${n === index ? 'opacity-100' : 'opacity-0'}`}>
              {s.type === 'video' ? (
                <video ref={video} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} src={s.src ?? undefined} poster={s.poster} muted loop={!sound} onEnded={() => {
                  setSound(false);
                  setIndex((n + 1) % SLIDES.length);
                }} playsInline preload="none" aria-label={s.alt} className="w-full h-full object-cover" />
              ) : (
                <img src={s.src ?? undefined} alt={s.alt} draggable={false} className="w-full h-full object-cover" />
              )}
            </div>
          ))}
          <p key={index} className="wyl-enter absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101334]/90 to-transparent p-5 pt-14 text-lg font-semibold">
            {SLIDES[index].caption}
          </p>
          {onVideo && (
            <>
              <PlayButton
                paused={!playing}
                onToggle={() => {
                  setPaused(playing);
                  if (playing) video.current?.pause();
                  else video.current?.play().catch(() => {});
                }}
              />
              <SoundButton on={sound} onToggle={() => setSound(!sound)} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const SWAPS = [
  { id: 'books', label: 'Read', each: 6, unit: 'books', note: 'at about 6 hours a book' },
  { id: 'walks', label: 'Walk', each: 0.5, unit: 'half-hour walks', note: 'out in the fresh air' },
  { id: 'sleep', label: 'Sleep', each: 8, unit: 'full nights of sleep', note: 'at 8 hours a night' },
  { id: 'family', label: 'Family', each: 1, unit: 'unhurried dinners', note: 'at an hour each' },
];

function YearOfScrolling() {
  const [daily, setDaily] = useState(1);
  const [swapId, setSwapId] = useState(SWAPS[0].id);
  const swap = SWAPS.find((s) => s.id === swapId) ?? SWAPS[0];
  const hours = Math.round(daily * 365);
  const days = Math.round(hours / 24);

  return (
    <Reveal className="mt-8 rounded-[2rem] wyl-hero-card text-white px-5 py-6 sm:px-10 sm:py-7">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
        <div>
          <label htmlFor="daily-scroll" className="block text-lg sm:text-xl">
            How long do you scroll each day?
          </label>
          <p className="mt-2 text-2xl font-extrabold font-display">
            {daily} {daily === 1 ? 'hour' : 'hours'}
          </p>
          <input
            id="daily-scroll"
            type="range"
            min={0.5}
            max={6}
            step={0.5}
            value={daily}
            onChange={(e) => setDaily(Number(e.target.value))}
            className="wyl-slider w-full max-w-md mt-1 cursor-pointer"
          />
          <p className="mt-2 font-mono text-6xl sm:text-7xl font-extrabold text-[#FBBF24]">
            <AnimatedCounter value={hours} />
          </p>
          <p className="text-lg sm:text-xl">hours a year</p>
        </div>

        <div className="rounded-3xl bg-white/10 p-5">
          <p className="text-lg font-bold">That is about {days} full days. Each square is one.</p>
          <div aria-hidden="true" className="mt-3 flex flex-wrap content-start gap-1 min-h-[5rem]">
            {Array.from({ length: days }, (_, n) => (
              <span key={n} className="wyl-enter w-3 h-3 rounded-sm bg-[#FBBF24] hover:scale-150 transition-transform" />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-white/15">
        <h3 className={H2}>{WHY_WYL.own.title}</h3>
        <div role="group" aria-label="Choose what to do with the time" className="mt-3 flex flex-wrap gap-2">
          {SWAPS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === swapId}
              onClick={() => setSwapId(s.id)}
              className="wyl-press min-h-11 rounded-full px-5 font-bold border border-white/35 hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-[#171B4B] cursor-pointer"
            >
              {s.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 text-xl sm:text-2xl">
          <strong className="text-[#FBBF24]">{Math.floor(hours / swap.each).toLocaleString('en-IN')}</strong> {swap.unit}, {swap.note}.
        </p>
        <p className="mt-1 text-white/75">Start with ten minutes today.</p>
      </div>
    </Reveal>
  );
}

const GOOD_ICONS = [Phone, BookOpen, MapIcon, Tv];
const BAD_ICONS = [HelpCircle, Moon, MessageCircle, BatteryLow];

/** Infographic: one phone, two directions. */
function PhoneSplit() {
  const sides = [
    { ...WHY_WYL.good, icons: GOOD_ICONS, order: 'lg:order-1', row: 'lg:flex-row-reverse lg:text-right', title_: 'lg:text-right text-[#047857]', dot: 'bg-[#047857]', line: 'bg-[#047857]/40', pill: 'bg-[#EAF8F1]' },
    { ...WHY_WYL.bad, icons: BAD_ICONS, order: 'lg:order-3', row: '', title_: 'text-[#C2410C]', dot: 'bg-[#C2410C]', line: 'bg-[#C2410C]/40', pill: 'bg-[#FFF1E8]' },
  ];

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-0 lg:items-center">
      <div aria-hidden="true" className="order-first lg:order-2 justify-self-center w-44 h-44 rounded-full p-3 bg-[conic-gradient(from_180deg,#047857_0_50%,#C2410C_50%_100%)]">
        <div className="w-full h-full rounded-full bg-white grid place-content-center justify-items-center text-center">
          <Smartphone className="w-14 h-14 text-[#6424D9]" strokeWidth={1.5} />
          <span className="mt-1 font-display font-extrabold">Your phone</span>
        </div>
      </div>

      {sides.map((side) => (
        <div key={side.title} className={side.order}>
          <h3 className={`text-xl sm:text-2xl font-extrabold ${side.title_}`}>{side.title}</h3>
          <ul className="mt-5 space-y-4">
            {side.items.map((item, n) => {
              const Icon = side.icons[n];
              return (
                <li key={item} className={`group flex items-center ${side.row}`}>
                  <span className={`relative z-10 shrink-0 w-14 h-14 grid place-items-center rounded-full text-white motion-safe:transition-transform group-hover:scale-110 ${side.dot}`}>
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <span aria-hidden="true" className={`w-4 h-0.5 ${side.line}`} />
                  <span className={`flex-1 rounded-2xl px-4 py-3 min-h-14 content-center font-semibold ${side.pill}`}>{item}</span>
                  <span aria-hidden="true" className={`hidden lg:block w-8 h-0.5 ${side.line}`} />
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function WhyWyl() {
  const [areaId, setAreaId] = useState(AREAS[0].id);
  const area = AREAS.find((a) => a.id === areaId) ?? AREAS[0];
  return (
    <section id="why" className={SECTION}>
      <div className={WRAP}>
        <Reveal className="max-w-3xl">
          <h2 className={H2}>{WHY_WYL.title}</h2>
          <p className="mt-4 text-lg sm:text-xl text-[#171B4B]/75">{WHY_WYL.lead}</p>
        </Reveal>

        <PhoneSplit />

        <Reveal className="mt-8">
          <h3 className={H2}>What happens to your day?</h3>
          <div role="group" aria-label="Choose a part of life" className="mt-5 flex flex-wrap gap-2">
            {AREAS.map((a) => (
              <button key={a.id} type="button" aria-pressed={a.id === areaId} onClick={() => setAreaId(a.id)} className={CHIP}>
                {a.label}
              </button>
            ))}
          </div>
        </Reveal>
        <div aria-live="polite" className="mt-6">
          <div key={area.id} className="wyl-enter grid lg:grid-cols-5 gap-5 items-stretch">
            <Picture slot={area.media} className="lg:col-span-3 rounded-3xl" />
            <div className="lg:col-span-2 grid gap-4">
              <div className="rounded-3xl bg-[#FFF1E8] p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-sm font-bold text-[#9A3412]">When scrolling takes over</p>
                <p className="mt-2 text-xl sm:text-2xl font-bold font-display">{area.drain}</p>
              </div>
              <div className="rounded-3xl bg-[#EAF8F1] p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-sm font-bold text-[#046C4E]">When you take it back</p>
                <p className="mt-2 text-xl sm:text-2xl font-bold font-display">{area.gain}</p>
              </div>
            </div>
          </div>
        </div>

        <YearOfScrolling />
      </div>
    </section>
  );
}

function StageExplorer() {
  const [activeId, setActiveId] = useState<Stage['id']>('why');
  const stage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <>
      <div role="group" aria-label="Choose a stage" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10">
        {STAGES.map((s, n) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === activeId}
            aria-controls="stage-panel"
            onClick={() => setActiveId(s.id)}
            className="group wyl-press relative h-44 sm:h-64 overflow-hidden rounded-3xl text-left text-white ring-offset-2 aria-pressed:ring-4 aria-pressed:ring-[#6424D9] cursor-pointer"
          >
            <img src={s.media.src ?? undefined} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover motion-safe:transition-transform duration-500 group-hover:scale-110" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#101334]/95 via-[#101334]/45 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
              <span className="block text-xs font-bold text-white/80">Stage {n + 1}</span>
              <span className="block font-display text-base sm:text-xl font-extrabold leading-snug">{s.title}</span>
              <span className="hidden sm:block text-sm text-white/80 mt-1">{s.teaser}</span>
            </span>
          </button>
        ))}
      </div>

      <div id="stage-panel" aria-live="polite" className="mt-5 rounded-3xl bg-white border border-[#171B4B]/10 p-4 sm:p-6">
        <div key={stage.id} className="wyl-enter grid gap-6 lg:grid-cols-2 lg:items-center">
          <figure>
            <Picture slot={stage.media} className="rounded-2xl" />
            <figcaption className="mt-2 text-sm text-[#171B4B]/65">{stage.media.caption}</figcaption>
          </figure>
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-balance">{stage.heading}</h3>
            <p className="mt-2 text-[#171B4B]/75">{stage.body}</p>
            <ul className="mt-4 divide-y divide-[#171B4B]/10">
              {stage.points.map(([term, detail]) => (
                <li key={term} className="py-2.5">
                  <strong className="block">{term}</strong>
                  <span className="text-[#171B4B]/70">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

function ThenAndNow() {
  const [reclaimed, setReclaimed] = useState(false);

  return (
    <>
      <div role="group" aria-label="Compare moments" className="inline-flex flex-wrap gap-2 mt-6">
        <button type="button" aria-pressed={!reclaimed} onClick={() => setReclaimed(false)} className={`${CHIP} text-[#171B4B]`}>
          Then: scrolling
        </button>
        <button type="button" aria-pressed={reclaimed} onClick={() => setReclaimed(true)} className={`${CHIP} text-[#171B4B]`}>
          Now: reclaimed
        </button>
      </div>

      <ul aria-live="polite" className="grid gap-5 sm:grid-cols-3 mt-6">
        {MOMENTS.map((m) => {
          const shown = reclaimed ? m.now : m.then;
          return (
            <li key={m.id}>
              <div className="grid">
                {[m.then, m.now].map((slot, n) => {
                  const active = (n === 1) === reclaimed;
                  return (
                    <div
                      key={slot.id}
                      aria-hidden={!active}
                      className={`[grid-area:1/1] motion-safe:transition-opacity duration-700 ${EASE} ${active ? 'opacity-100' : 'opacity-0'}`}
                    >
                      <Picture slot={slot} className="rounded-3xl" />
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-sm font-bold text-[#FBBF24]">{m.label}</p>
              <p className="text-lg font-semibold">{shown.caption}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function ScrollOrLookUp({ onDownload }: { onDownload: () => void }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.3 });
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const scene = CHOICE[index];
  const [sound, setSound] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  // A newly chosen clip always starts playing.
  useEffect(() => setPaused(false), [index]);

  useEffect(() => {
    if (!inView) setSound(false);
  }, [inView]);

  const toggleSound = () => {
    const el = videos.current[index];
    if (!el) return;
    el.muted = sound;
    if (!sound) {
      setPaused(false);
      el.play().catch(() => {});
    }
    setSound(!sound);
  };

  // Only the chosen clip plays, and only while it is on screen.
  useEffect(() => {
    videos.current.forEach((el, n) => {
      if (!el) return;
      el.muted = !(sound && n === index);
      if (!paused && n === index && inView && (!reduce || sound)) el.play().catch(() => {});
      else el.pause();
    });
  }, [index, inView, reduce, sound, paused]);

  const lookingUp = scene.id === 'lookup';

  return (
    // The background warms up when the visitor chooses to look up.
    <div ref={box} className={`motion-safe:transition-colors duration-700 ${lookingUp ? 'bg-[#F7F8FC]' : 'bg-[#EEF0F7]'} ${SECTION}`}>
      <div className={`${WRAP} grid gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center`}>
        <div aria-live="polite" className="lg:col-span-5 lg:min-h-[15rem] flex flex-col justify-end">
          <h2 key={scene.id} className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-balance">
            {scene.headline.split(' ').map((word, n) => (
              <span key={n}>
                <span className="wyl-word" style={{ animationDelay: `${n * 80}ms` }}>
                  {word}
                </span>{' '}
              </span>
            ))}
          </h2>
          <p key={`${scene.id}-caption`} className="wyl-enter mt-4 text-lg text-[#171B4B]/75">
            {scene.caption}
          </p>
        </div>

        <div className="lg:col-span-7 lg:row-span-2 lg:col-start-6 lg:row-start-1">
          <div className="relative aspect-video overflow-hidden rounded-3xl bg-[#171B4B] shadow-2xl shadow-[#171B4B]/20 ring-8 ring-white">
            {CHOICE.map((c, n) => (
              <video
                key={c.id}
                ref={(el) => {
                  videos.current[n] = el;
                }}
                src={c.src}
                poster={c.poster}
                muted
                loop
                playsInline
                preload="none"
                onPlay={() => n === index && setPlaying(true)}
                onPause={() => n === index && setPlaying(false)}
                aria-label={c.alt}
                aria-hidden={n !== index}
                className={`absolute inset-0 w-full h-full object-cover motion-safe:transition-[opacity,transform,filter] duration-1000 ${EASE} ${
                  n === index ? 'opacity-100' : 'opacity-0 motion-safe:scale-105'
                } ${c.id === 'scrolling' ? 'grayscale-[60%]' : ''}`}
              />
            ))}
            <PlayButton
              paused={!playing}
              onToggle={() => {
                const el = videos.current[index];
                setPaused(playing);
                if (playing) el?.pause();
                else el?.play().catch(() => {});
              }}
            />
            <SoundButton on={sound} onToggle={toggleSound} />
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-1 flex flex-col items-start gap-5">
          <div role="group" aria-label="What happens next?" className="inline-flex gap-1 rounded-full bg-white p-1.5 shadow-sm">
            {CHOICE.map((c, n) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={n === index}
                onClick={() => setIndex(n)}
                className="wyl-press min-h-11 rounded-full px-6 font-bold aria-pressed:bg-[#171B4B] aria-pressed:text-white cursor-pointer"
              >
                {c.button}
              </button>
            ))}
          </div>
          <button type="button" className={CTA} onClick={onDownload}>
            {INTRO.cta}
          </button>
        </div>
      </div>
    </div>
  );
}

const WHAT_TABS = [
  { Icon: Smartphone, label: 'You choose the apps', text: 'Pick which apps count. Nothing is measured until you agree.' },
  { Icon: BookOpen, label: 'Weekly reports', text: 'See today’s time, 7-day and 30-day summaries, and how your use changes.' },
  { Icon: Moon, label: 'Personal goals', text: 'Set a daily limit, or try the 7-day challenge of 30 minutes a day.' },
  { Icon: MessageCircle, label: 'Your privacy', text: 'No account needed. Your data stays on your device, and you can erase it in one tap.' },
];

function WhatIsWyl() {
  const [active, setActive] = useState(0);
  return (
    <section id="what" className={`bg-gradient-to-br from-[#F4F0FF] via-white to-[#FFF6DD] ${SECTION}`}>
      <Reveal className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center`}>
        <div>
          <h2 className={H2}>
            What is <span className="bg-gradient-to-r from-[#6424D9] to-[#C026D3] bg-clip-text text-transparent">WYL?</span>
          </h2>
          <p className="mt-4 text-xl leading-relaxed text-[#171B4B]/80">
            A free utility that shows where your scrolling time goes, so you can spend more of it on people and plans.
          </p>
          <div className="mt-6 grid gap-3">
            {WHAT_TABS.map((t, n) => (
              <div key={t.label} className={`rounded-2xl border-l-4 bg-white px-4 shadow-sm ${n === active ? 'border-[#6424D9] shadow-lg shadow-[#6424D9]/10' : 'border-transparent'}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={n === active}
                    onClick={() => setActive(n)}
                    className="group flex min-h-14 w-full items-center gap-4 py-3 text-left text-xl font-extrabold hover:text-[#6424D9] aria-expanded:text-[#6424D9] cursor-pointer"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#F1EBFF] text-[#6424D9] group-aria-expanded:bg-[#6424D9] group-aria-expanded:text-white">
                      <t.Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="flex-1">{t.label}</span>
                  </button>
                </h3>
                {n === active && <p className="wyl-enter pb-4 pl-[3.75rem] text-lg text-[#171B4B]/75">{t.text}</p>}
              </div>
            ))}
          </div>
        </div>
        <img
          src="https://images.pexels.com/photos/6457517/pexels-photo-6457517.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Friends chatting at a cafe table over coffee"
          loading="lazy"
          className="w-full aspect-[4/3] object-cover rounded-[2rem] shadow-2xl shadow-[#6424D9]/25"
        />
      </Reveal>
    </section>
  );
}

export function HomePage({ onDownload }: { onDownload: () => void }) {
  return (
    <>
      <section id="home">
        <HeroSlider onDownload={onDownload} />
      </section>

      <WhatIsWyl />

      <WhyWyl />

      <section id="stages" className={`bg-[#F7F8FC] ${SECTION}`}>
        <div className={WRAP}>
          <Reveal>
            <h2 className={H2}>The 4 stages</h2>
            <p className="mt-3 text-lg text-[#171B4B]/70">Tap a stage to look closer.</p>
          </Reveal>
          <StageExplorer />
        </div>
      </section>

      <section id="real-life" className={`bg-[#171B4B] text-white ${SECTION}`}>
        <div className={WRAP}>
          <Reveal>
            <h2 className={H2}>The same hours, spent differently</h2>
          </Reveal>
          <ThenAndNow />
          <a href="#how-it-works" className="inline-block mt-8 py-2 font-bold text-white underline underline-offset-4">
            See how WYL works
          </a>
        </div>
      </section>

      <section aria-label="Scroll or look up">
        <ScrollOrLookUp onDownload={onDownload} />
      </section>
    </>
  );
}
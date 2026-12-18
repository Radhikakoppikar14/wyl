import React, { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';

/** Expo-out easing: quick start, soft landing, no overshoot or bounce. */
export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Gentle fade-in + slide-up when a block enters the viewport (plays once).
 * Wrap a whole group (a grid, a header) in ONE Reveal rather than every child,
 * so the page never feels busy. Under prefers-reduced-motion the slide is
 * removed by MotionConfig and only a quick fade remains.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
}) => (
  <motion.div
    initial={{ opacity: 0, y: yOffset }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.6, delay, ease: EASE_SMOOTH }}
    className={className}
  >
    {children}
  </motion.div>
);

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  duration?: number;
  className?: string;
  formatter?: (val: number) => string;
}

/**
 * Smooth number transition. Counts up once when scrolled into view, then
 * glides to every new value (e.g. when a calculator slider moves).
 *
 * The number is driven by a MotionValue that writes straight to the DOM, so
 * React does not re-render on every frame (smoother on mobile). With
 * prefers-reduced-motion the value simply updates instantly.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  locale = 'en-IN',
  duration = 650,
  className = '',
  formatter,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduce = useReducedMotion();

  const motionValue = useMotionValue(reduce ? value : 0);

  // Keep the latest formatting rules in a ref so inline `formatter` arrows
  // from callers never restart the animation.
  const formatRef = useRef<(v: number) => string>(() => '');
  formatRef.current = (v: number) =>
    formatter
      ? formatter(v)
      : `${prefix}${v.toLocaleString(locale, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}${suffix}`;

  const text = useTransform(motionValue, (v) => formatRef.current(v));

  useEffect(() => {
    if (reduce) {
      motionValue.set(value);
      return;
    }
    if (!inView) return;
    const controls = animate(motionValue, value, {
      duration: duration / 1000,
      ease: EASE_SMOOTH,
    });
    return () => controls.stop();
  }, [value, inView, reduce, duration, motionValue]);

  return (
    <motion.span ref={ref} className={`tabular-nums ${className}`}>
      {text}
    </motion.span>
  );
};

interface ProgressBarProps {
  /** 0 – 100 */
  pct: number;
  /** Tailwind background class for the fill, e.g. "bg-[#6424D9]". */
  fillClassName: string;
  delay?: number;
}

/**
 * Horizontal bar that fills once when it scrolls into view, then eases to any
 * new percentage. (Replaces the old whileInView + animate combination, which
 * filled the bar on page load instead of on scroll.)
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ pct, fillClassName, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  return (
    <div ref={ref} className="h-2.5 rounded-full bg-[#F1F2F8] overflow-hidden">
      <motion.div
        className={`h-full rounded-full ${fillClassName}`}
        initial={false}
        animate={{ width: inView ? `${pct}%` : '0%' }}
        transition={{ duration: 0.6, delay, ease: EASE_SMOOTH }}
      />
    </div>
  );
};
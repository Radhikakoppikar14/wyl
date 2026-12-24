import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { Users } from 'lucide-react';

// One request per page load, shared by every mount.
let request: Promise<number> | null = null;
const loadCount = () =>
  (request ??= fetch('/api/visits', { cache: 'no-store', credentials: 'same-origin' })
    .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
    .then((data) => Number(data.count)));

export function VisitorCounter() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true });
  const reduce = useReducedMotion();
  const [total, setTotal] = useState<number | null>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    // On your own computer PHP isn't running, so preview the starting number there.
    const preview = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    loadCount()
      .then(setTotal)
      .catch(() => setTotal(preview ? 1000 : null));
  }, []);

  // Count up once the footer is on screen.
  useEffect(() => {
    if (total === null || !inView) return;
    if (reduce) {
      setShown(total);
      return;
    }
    const controls = animate(0, total, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [total, inView, reduce]);

  return (
    <div ref={box} className="inline-block overflow-hidden rounded-2xl bg-white/5 border border-white/10">
      <div className="h-0.5 w-full wyl-gradient-strip" />
      <div className="flex items-center gap-4 px-5 py-3">
        <Users className="w-6 h-6 text-white/70 shrink-0" aria-hidden="true" />
        <span className="h-9 w-px bg-white/10" />
        <p>
          <span className="block text-2xl font-extrabold leading-tight tracking-tight tabular-nums text-white">
            {total === null ? '—' : shown.toLocaleString('en-US')}
          </span>
          <span className="block text-[11px] uppercase tracking-widest text-white/55">Website visitors</span>
        </p>
      </div>
    </div>
  );
}
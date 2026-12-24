import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { Users } from 'lucide-react';

// The count lives on Vercel, so this works wherever the website is hosted.
const API = 'https://wyl-self.vercel.app/api/visits';
const SEEN = 'wyl_visitor';

// One request per page load, shared by every mount.
let request: Promise<number> | null = null;
const loadCount = () =>
  (request ??= (async () => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN) === '1';
    } catch {
      /* storage blocked */
    }
    const res = await fetch(seen ? API : `${API}?new=1`, { cache: 'no-store' });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    try {
      localStorage.setItem(SEEN, '1');
    } catch {
      /* storage blocked */
    }
    return Number(data.count);
  })());

export function VisitorCounter() {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true });
  const reduce = useReducedMotion();
  const [total, setTotal] = useState<number | null>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    loadCount().then(setTotal).catch(() => setTotal(null));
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
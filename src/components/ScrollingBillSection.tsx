import React, { useState } from 'react';
import { Check, Copy, Share2, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedCounter, Reveal } from './MotionPrimitives';

export const ScrollingBillSection: React.FC = () => {
  const [showCost, setShowCost] = useState(true);
  const [showAssumptions, setShowAssumptions] = useState(false);
  const [showTopApps, setShowTopApps] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareText =
    'You check your bank balance. When did you last check your scrolling bill? I reclaimed 3h 30m this week with WYL.';

  const handleCopyShareLine = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="scrolling-bill" className="py-20 sm:py-24 bg-[#F4F0FF]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Animated Sample Scrolling Bill */}
          <Reveal className="lg:col-span-6">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="wyl-hero-card rounded-3xl overflow-hidden text-white shadow-xl max-w-md mx-auto lg:mx-0"
            >
              <div className="h-1.5 w-full wyl-gradient-strip" />
              <div className="p-5 sm:p-8 space-y-5 sm:space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase text-white/75">
                    WYL · What You Lost
                  </span>
                  <span className="text-xs text-white/70">Illustrative sample</span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">My Scrolling Bill</h3>
                  <p className="text-sm text-white/70 mt-0.5">Week of 30 Nov – 6 Dec 2026</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div>
                    <p className="text-xs text-white/70">Total time spent</p>
                    <p className="font-mono text-3xl sm:text-4xl font-extrabold text-white mt-1">
                      <AnimatedCounter
                        value={1120}
                        formatter={(m) => `${Math.floor(m / 60)}h ${Math.round(m % 60)}m`}
                      />
                    </p>
                  </div>

                  <AnimatePresence>
                    {showCost && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="text-xs text-white/70">Estimated opportunity cost*</p>
                        <p className="font-mono text-3xl sm:text-4xl font-extrabold text-[#FBBF24] mt-1">
                          <AnimatedCounter
                            value={4667}
                            formatter={(val) => `₹${Math.round(val).toLocaleString('en-IN')}`}
                          />
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="rounded-2xl bg-white/10 p-4 border border-white/12 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-white/70">Time recovered</p>
                    <p className="font-mono tabular-nums text-lg font-bold text-[#6EE7B7]">
                      3h 30m recovered
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs text-white/70">Weekly summary</p>
                    <p className="font-mono tabular-nums text-sm font-semibold text-white">
                      16% less vs 3h 10m baseline
                    </p>
                  </div>
                </div>

                <AnimatePresence>
                  {showAssumptions && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-xs font-mono text-white/80 bg-white/8 rounded-xl px-3.5 py-2.5"
                    >
                      Assumptions: ₹500/hour × 50% productive-time factor
                    </motion.p>
                  )}

                  {showTopApps && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-xs text-white/85 bg-white/8 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1"
                    >
                      <span>Top apps: Instagram · YouTube · Snapchat</span>
                      <span className="font-mono text-white/65">9 selected</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-3 border-t border-white/15 space-y-1.5">
                  <p className="text-[11px] leading-relaxed text-white/70">
                    *Illustrative demonstration data from user-chosen assumptions. Not money deducted or earnings proven lost.
                  </p>
                  <p className="text-xs font-semibold text-white/90">
                    Know Your Loss. Reclaim Your Life. — WYL
                  </p>
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* Right: Story & Interactive Privacy Toggles */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#6424D9] mb-2">
                Scrolling Bill
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#171B4B] tracking-tight text-balance">
                Know Where Your Week Went.
              </h2>
              <p className="text-base sm:text-lg text-[#171B4B]/75 mt-4 leading-relaxed">
                Every Sunday, WYL turns your last 7 days into a clear, privacy-safe summary card. You preview the exact image before anything leaves your phone—and control what shows on it.
              </p>
            </div>

            <blockquote className="rounded-2xl bg-white p-5 border border-[#171B4B]/10 text-[#171B4B] italic">
              “You check your bank balance. When did you last check your scrolling bill?”
            </blockquote>

            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#171B4B]/10 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#171B4B]">
                  Customise your preview (privacy-safe by default)
                </h3>
                <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
              </div>

              <div className="space-y-3">
                {[
                  {
                    id: 'bill-cost',
                    label: 'Show estimated opportunity cost (₹)',
                    value: showCost,
                    onChange: () => setShowCost((v) => !v),
                  },
                  {
                    id: 'bill-assumptions',
                    label: 'Show my hourly value and factor (off by default)',
                    value: showAssumptions,
                    onChange: () => setShowAssumptions((v) => !v),
                  },
                  {
                    id: 'bill-apps',
                    label: 'Show top 3 app names (off by default)',
                    value: showTopApps,
                    onChange: () => setShowTopApps((v) => !v),
                  },
                ].map((toggle) => (
                  <label
                    key={toggle.id}
                    htmlFor={toggle.id}
                    className="flex items-center justify-between gap-4 cursor-pointer text-sm py-1 text-[#171B4B]/80"
                  >
                    <span>{toggle.label}</span>
                    <button
                      id={toggle.id}
                      type="button"
                      role="switch"
                      aria-checked={toggle.value}
                      onClick={toggle.onChange}
                      className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                        toggle.value ? 'bg-[#6424D9]' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                          toggle.value ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </label>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#171B4B]/8">
                <span className="text-xs text-[#171B4B]/65">
                  Comparing with friends uses time recovered—never income.
                </span>
                <button
                  type="button"
                  onClick={handleCopyShareLine}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-[#EAF6FF] text-[#171B4B] hover:bg-[#D7EBFB] transition-colors w-full sm:w-auto cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#059669]" />
                      <span>Copied share line</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#6424D9]" />
                      <Share2 className="w-3.5 h-3.5 text-[#6424D9]" />
                      <span>Copy sample share line</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
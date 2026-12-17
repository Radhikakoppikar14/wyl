import React, { useState } from 'react';
import { Calculator, Clock, IndianRupee, Eye, EyeOff, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedCounter, EASE_SMOOTH } from './MotionPrimitives';

const HOURLY_PRESETS = [100, 250, 500, 1000];

export function formatHoursMinutes(totalHours: number): string {
  const totalMinutes = Math.round(totalHours * 60);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export const OpportunityCostCalculator: React.FC = () => {
  const [dailyHours, setDailyHours] = useState<number>(2.5);
  const [hourlyValue, setHourlyValue] = useState<number>(500);
  const [productiveFactor, setProductiveFactor] = useState<number>(50);
  const [showMoneyEstimate, setShowMoneyEstimate] = useState<boolean>(true);

  const weeklyHours = dailyHours * 7;
  const monthlyHours = dailyHours * 30;

  const factorRatio = productiveFactor / 100;
  const dailyCost = dailyHours * hourlyValue * factorRatio;
  const weeklyCost = weeklyHours * hourlyValue * factorRatio;
  const monthlyCost = monthlyHours * hourlyValue * factorRatio;

  const dailyRedirectableHours = dailyHours * factorRatio;
  const weeklyRedirectableHours = weeklyHours * factorRatio;
  const monthlyRedirectableHours = monthlyHours * factorRatio;

  const ringRadius = 34;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - factorRatio);

  const handleReset = () => {
    setDailyHours(2.5);
    setHourlyValue(500);
    setProductiveFactor(50);
    setShowMoneyEstimate(true);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#171B4B]/10 shadow-sm overflow-hidden">
      <div className="h-1.5 w-full wyl-gradient-strip" />
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Inputs */}
        <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 space-y-7 sm:space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#171B4B]">
                Estimate Your Opportunity Cost
              </h3>
              <p className="text-sm text-[#171B4B]/65 mt-1">
                Adjust the sliders with your own assumptions—results animate live.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMoneyEstimate((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 text-xs font-semibold rounded-lg border border-[#171B4B]/12 text-[#171B4B]/80 hover:bg-[#F4F0FF] hover:text-[#6424D9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-pressed={!showMoneyEstimate}
              >
                {showMoneyEstimate ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Track time only</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Show ₹ estimate</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 text-xs font-semibold rounded-lg text-[#171B4B]/65 hover:text-[#171B4B] hover:bg-[#EAF6FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="Reset to sample values"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Input 1: Daily scrolling time */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <label
                htmlFor="calc-daily-hours"
                className="text-sm font-semibold text-[#171B4B] flex items-center gap-2"
              >
                <Clock className="w-4 h-4 text-[#6424D9]" />
                <span>Daily scrolling time</span>
              </label>
              <span className="font-mono tabular-nums text-xl font-extrabold text-[#6424D9]">
                {formatHoursMinutes(dailyHours)} / day
              </span>
            </div>
            <input
              id="calc-daily-hours"
              type="range"
              min={0.5}
              max={8}
              step={0.25}
              value={dailyHours}
              onChange={(e) => setDailyHours(parseFloat(e.target.value))}
              className="w-full wyl-slider"
              aria-label="Daily scrolling hours"
            />
            <div className="flex justify-between text-xs text-[#171B4B]/50 font-mono tabular-nums">
              <span>30m</span>
              <span>2h</span>
              <span>4h</span>
              <span>6h</span>
              <span>8h</span>
            </div>
          </div>

          {/* Input 2: Hourly value in INR */}
          <div className={`space-y-3 transition-opacity duration-200 ${!showMoneyEstimate ? 'opacity-45' : ''}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <label
                htmlFor="calc-hourly-value"
                className="text-sm font-semibold text-[#171B4B] flex items-center gap-2"
              >
                <IndianRupee className="w-4 h-4 text-[#EA580C]" />
                <span>Hourly value (₹ per hour)</span>
              </label>
              <span className="text-xs text-[#171B4B]/60">
                Earnings, study, or personal value
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 basis-full sm:basis-auto min-w-0 sm:min-w-[160px]">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-semibold text-[#171B4B]/70">
                  ₹
                </span>
                <input
                  id="calc-hourly-value"
                  type="number"
                  min={0}
                  max={50000}
                  step={50}
                  disabled={!showMoneyEstimate}
                  value={hourlyValue}
                  onChange={(e) => {
                    const val = Math.max(0, Math.min(50000, Number(e.target.value) || 0));
                    setHourlyValue(val);
                  }}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[#171B4B]/18 text-base font-mono tabular-nums font-semibold text-[#171B4B] focus:outline-none focus:ring-2 focus:ring-[#6424D9] focus:border-[#6424D9] disabled:bg-slate-50"
                />
              </div>
              <div className="grid grid-cols-4 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto" role="group" aria-label="Hourly value quick presets">
                {HOURLY_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    disabled={!showMoneyEstimate}
                    onClick={() => setHourlyValue(preset)}
                    className={`px-2 sm:px-3 py-2.5 sm:py-2 text-xs font-mono tabular-nums font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                      hourlyValue === preset && showMoneyEstimate
                        ? 'bg-[#6424D9] text-white border-[#6424D9]'
                        : 'bg-[#F4F0FF]/70 text-[#171B4B] border-[#171B4B]/10 hover:border-[#6424D9]/40'
                    }`}
                  >
                    ₹{preset.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Input 3: Productive-time factor */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <label
                htmlFor="calc-productive-factor"
                className="text-sm font-semibold text-[#171B4B] flex items-center gap-2"
              >
                <Calculator className="w-4 h-4 text-[#059669]" />
                <span>Productive-time factor</span>
              </label>
              <span className="font-mono tabular-nums text-xl font-extrabold text-[#059669]">
                {productiveFactor}%
              </span>
            </div>
            <input
              id="calc-productive-factor"
              type="range"
              min={0}
              max={100}
              step={5}
              value={productiveFactor}
              onChange={(e) => setProductiveFactor(parseInt(e.target.value, 10))}
              className="w-full wyl-slider"
              aria-label="Productive-time factor percentage"
            />
            <p className="text-xs text-[#171B4B]/65">
              The share of scrolling time you would realistically use for study, work, rest, or personal goals.
            </p>
          </div>

          {/* Visualised Difference Bar */}
          <div className="rounded-2xl bg-[#EAF6FF]/65 p-4 sm:p-5 border border-[#3978E8]/15 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-semibold text-[#171B4B]">
              <span>Monthly Time Breakdown (30 days)</span>
              <span className="font-mono tabular-nums text-[#3978E8]">
                {formatHoursMinutes(monthlyHours)} total
              </span>
            </div>
            <div className="h-4 w-full rounded-full bg-white border border-[#171B4B]/10 overflow-hidden flex">
              <motion.div
                className="h-full bg-[#10B981]"
                animate={{ width: `${productiveFactor}%` }}
                transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                title="Redirectable productive hours"
              />
              <motion.div
                className="h-full bg-[#F59E0B]/70"
                animate={{ width: `${100 - productiveFactor}%` }}
                transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                title="Remaining leisure scrolling"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#171B4B]/75">
              <span>
                <strong className="text-[#059669]">{formatHoursMinutes(monthlyRedirectableHours)}</strong> redirectable ({productiveFactor}%)
              </span>
              <span>
                <strong className="text-[#B45309]">{formatHoursMinutes(monthlyHours - monthlyRedirectableHours)}</strong> casual buffer ({100 - productiveFactor}%)
              </span>
            </div>
          </div>

          {/* Transparent Formula Box */}
          <div className="rounded-2xl bg-[#F4F0FF]/75 p-4 border border-[#6424D9]/12">
            <p className="text-xs font-semibold text-[#6424D9] mb-1">
              Transparent Formula
            </p>
            {showMoneyEstimate ? (
              <p className="font-mono tabular-nums text-xs sm:text-sm text-[#171B4B]">
                {formatHoursMinutes(dailyHours)}/day × ₹{hourlyValue.toLocaleString('en-IN')}/hr × {productiveFactor}% ={' '}
                <strong className="text-[#EA580C]">{formatINR(dailyCost)} / day</strong> (estimated)
              </p>
            ) : (
              <p className="font-mono tabular-nums text-xs sm:text-sm text-[#171B4B]">
                {formatHoursMinutes(dailyHours)}/day × {productiveFactor}% factor ={' '}
                <strong className="text-[#059669]">{formatHoursMinutes(dailyRedirectableHours)} / day</strong> redirectable time
              </p>
            )}
          </div>
        </div>

        {/* Right: Animated Live Results Panel with Circular Ring */}
        <div className="lg:col-span-5 wyl-hero-card text-white p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-white/70">
                  Your Estimated Summary
                </p>
                <p className="text-sm text-white/80 mt-1">
                  {showMoneyEstimate
                    ? 'Updated dynamically from your assumptions.'
                    : 'Time-only view enabled.'}
                </p>
              </div>
              {/* Circular Progress Ring */}
              <div className="relative w-20 h-20 shrink-0" aria-hidden="true">
                <svg viewBox="0 0 84 84" className="w-full h-full -rotate-90">
                  <circle
                    cx="42"
                    cy="42"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="7"
                  />
                  <motion.circle
                    cx="42"
                    cy="42"
                    r={ringRadius}
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    animate={{ strokeDashoffset: ringOffset }}
                    transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-mono tabular-nums text-sm font-extrabold text-white">
                    {productiveFactor}%
                  </span>
                  <span className="text-[9px] text-white/70">focus</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {showMoneyEstimate && (
                <>
                  <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-4 border border-white/12">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-white/75">Daily opportunity cost</span>
                      <span className="font-mono tabular-nums text-xs text-white/70">
                        {formatHoursMinutes(dailyHours)}
                      </span>
                    </div>
                    <div className="font-mono text-2xl min-[400px]:text-3xl sm:text-4xl font-extrabold text-[#FBBF24] mt-1">
                      <AnimatedCounter value={dailyCost} formatter={formatINR} duration={420} />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-4 border border-white/12">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-white/75">Weekly opportunity cost</span>
                      <span className="font-mono tabular-nums text-xs text-white/70">
                        {formatHoursMinutes(weeklyHours)}
                      </span>
                    </div>
                    <div className="font-mono text-2xl min-[400px]:text-3xl sm:text-4xl font-extrabold text-[#FBBF24] mt-1">
                      <AnimatedCounter value={weeklyCost} formatter={formatINR} duration={420} />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-4 border border-white/12">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-white/75">Monthly opportunity cost (30 days)</span>
                      <span className="font-mono tabular-nums text-xs text-white/70">
                        {formatHoursMinutes(monthlyHours)}
                      </span>
                    </div>
                    <div className="font-mono text-2xl min-[400px]:text-3xl sm:text-4xl font-extrabold text-[#FBBF24] mt-1">
                      <AnimatedCounter value={monthlyCost} formatter={formatINR} duration={420} />
                    </div>
                  </div>
                </>
              )}

              {/* Total hours spent scrolling */}
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-4 border border-white/12">
                <span className="text-xs text-white/75">Total hours spent scrolling (30 days)</span>
                <div className="font-mono text-2xl min-[400px]:text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  <AnimatedCounter
                    value={monthlyHours}
                    formatter={(val) => formatHoursMinutes(val)}
                    duration={420}
                  />
                </div>
                <p className="text-xs text-white/70 mt-1 font-mono tabular-nums">
                  {formatHoursMinutes(weeklyHours)} per week
                </p>
              </div>

              {/* Redirectable time */}
              <div className="rounded-2xl bg-[#10B981]/20 p-4 border border-[#10B981]/35">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#6EE7B7]">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Time you could redirect</span>
                </div>
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
                  <AnimatedCounter
                    value={weeklyRedirectableHours}
                    formatter={(val) => `${formatHoursMinutes(val)} / week`}
                    duration={420}
                  />
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-white/75 border-t border-white/12 pt-4">
            Illustrative estimate only: calculated from your chosen assumptions. This is not actual money lost, money deducted, or guaranteed income.
          </p>
        </div>
      </div>
    </div>
  );
};
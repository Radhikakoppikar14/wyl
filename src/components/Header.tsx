import React, { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { WylLogo } from './WylLogo';

interface HeaderProps {
  onOpenDownload: () => void;
}

const NAV_LINKS = [
  { label: 'Story', href: '#home', id: 'home' },
  { label: 'The 4 Stages', href: '#stages', id: 'stages' },
  { label: 'Real Life', href: '#real-life', id: 'real-life' },
  { label: 'How It Works', href: '#how-it-works', id: 'how-it-works' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenDownload }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;
    setActiveId(sections[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FEFEFE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand Title */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6424D9] rounded-lg"
          aria-label="WYL – What You Lost, home"
        >
          <WylLogo size="md" />
        </a>

        {/* Zone 2: 5 single-line nav links with animated active underline */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6424D9] rounded-sm ${
                  isActive
                    ? 'text-[#6424D9] font-semibold'
                    : 'text-[#171B4B]/75 hover:text-[#6424D9]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="wyl-nav-underline"
                    transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#6424D9]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href="https://play.google.com/store/apps/details?id=wyl.taarruni.whatyoulost"
            target="_blank"
            rel="noopener noreferrer"
            className="wyl-press inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 text-[13px] sm:text-sm font-semibold text-white bg-[#6424D9] hover:bg-[#521CB8] rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6424D9] focus-visible:ring-offset-2 cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Download<span className="hidden min-[400px]:inline"> App</span></span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#171B4B] hover:bg-[#F4F0FF] wyl-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6424D9] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-y-auto max-h-[calc(100dvh-4rem)] bg-[#FEFEFE]"
          >
            <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-3.5 text-base font-medium rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#F4F0FF] text-[#6424D9] font-semibold'
                        : 'text-[#171B4B] hover:bg-[#F4F0FF]/60 hover:text-[#6424D9]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
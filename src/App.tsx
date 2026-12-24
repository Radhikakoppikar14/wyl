import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { WylLogo } from './components/WylLogo';
import { InfoModals, ModalType } from './components/InfoModals';
import { HomePage } from './pages/HomePage';
import { HowItWorks } from './pages/HowItWorks';
import { VisitorCounter } from './components/VisitorCounter';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=wyl.taarruni.whatyoulost';
const openPlayStore = () => window.open(PLAY_STORE_URL, '_blank', 'noopener,noreferrer');
const CONTAINER = 'max-w-7xl mx-auto px-5 sm:px-8';
/** Anchors that live on the How It Works view. */
const HOW = ['how-it-works', 'calculator', 'saved-time', 'features', 'screens', 'privacy', 'steps', 'problem', 'scrolling-bill'];

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [hash, setHash] = useState(() => window.location.hash.slice(1));
  const view = HOW.includes(hash) ? 'how' : 'home';

  useEffect(() => {
    const onChange = () => setHash(window.location.hash.slice(1));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col overflow-x-clip bg-white text-[#171B4B]">
        {/* preventDefault keeps the hash router on the current view. */}
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('main')?.focus();
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#171B4B] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header key={view} onOpenDownload={openPlayStore} />
        <main id="main" tabIndex={-1} className="flex-1 overflow-x-clip focus:outline-none">
          {view === 'home' ? <HomePage onDownload={openPlayStore} /> : <HowItWorks />}
        </main>
        {/* 12. FOOTER */}
        <footer className="bg-[#171B4B] text-white py-8 sm:py-10">
          <div className={CONTAINER}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-12">
              <div className="md:col-span-5 space-y-5">
                <WylLogo showSubtext inverted />
                <p className="text-sm text-white/75 max-w-sm">
                  A free utility to help you notice mindless scrolling and get back to everyday life.
                </p>
                <p className="text-xs text-white/55">
                  {/* TODO: add verified contact email/phone supplied by client */}
                  A Taarruni product · Prepared by Codegres (OPC) Private Limited
                </p>
                <VisitorCounter />
              </div>

              <div className="md:col-span-3 space-y-4">
                <h3 className="text-sm font-bold text-white">Navigation</h3>
                <ul className="space-y-1 text-sm text-white/70">
                  <li>
                    <a href="#home" className="inline-block py-1.5 hover:text-white transition-colors">
                      Story
                    </a>
                  </li>
                  <li>
                    <a href="#stages" className="inline-block py-1.5 hover:text-white transition-colors">
                      The 4 Stages
                    </a>
                  </li>
                  <li>
                    <a href="#real-life" className="inline-block py-1.5 hover:text-white transition-colors">
                      Real Life
                    </a>
                  </li>
                  <li>
                    <a href="#how-it-works" className="inline-block py-1.5 hover:text-white transition-colors">
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1.5 hover:text-white transition-colors"
                    >
                      Download App
                    </a>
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
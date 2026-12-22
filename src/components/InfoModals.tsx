import React, { useEffect, useRef } from 'react';
import { X, Smartphone, Shield, FileText } from 'lucide-react';

export type ModalType = 'download' | 'privacy' | 'terms' | null;

interface InfoModalsProps {
  activeModal: ModalType;
  onClose: () => void;
}

export const InfoModals: React.FC<InfoModalsProps> = ({ activeModal, onClose }) => {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  // Dialog keyboard behaviour: focus moves in, Tab stays in, Escape closes, focus returns.
  useEffect(() => {
    if (!activeModal) return;
    const opener = document.activeElement as HTMLElement | null;
    const focusable = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href], button') ?? []);
    focusable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab') return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [activeModal]);

  if (!activeModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#171B4B]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wyl-modal-title"
      onClick={onClose}
    >
      <div
        ref={panel}
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full max-h-[90dvh] sm:max-h-[88vh] overflow-y-auto overscroll-contain shadow-2xl border border-[#171B4B]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full wyl-gradient-strip" />
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F4F0FF] text-[#6424D9] flex items-center justify-center shrink-0">
                {activeModal === 'download' && <Smartphone className="w-5 h-5" />}
                {activeModal === 'privacy' && <Shield className="w-5 h-5" />}
                {activeModal === 'terms' && <FileText className="w-5 h-5" />}
              </div>
              <div>
                <h3 id="wyl-modal-title" className="text-lg sm:text-xl font-bold text-[#171B4B]">
                  {activeModal === 'download' && 'WYL for Android (v1.0.0-beta)'}
                  {activeModal === 'privacy' && 'WYL Privacy Approach'}
                  {activeModal === 'terms' && 'Terms & Conditions'}
                </h3>
                <p className="text-xs text-[#171B4B]/60">
                  {activeModal === 'download' && 'For Android · No account needed'}
                  {activeModal === 'privacy' && 'Documented on-device privacy principles'}
                  {activeModal === 'terms' && 'WYL – What You Lost'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-11 h-11 sm:w-9 sm:h-9 shrink-0 rounded-xl flex items-center justify-center text-[#171B4B]/60 hover:bg-[#F4F0FF] hover:text-[#171B4B] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {activeModal === 'download' && (
            <div className="space-y-5 text-sm text-[#171B4B]/80">
              <div className="rounded-2xl bg-[#EAF6FF] p-4 border border-[#171B4B]/8">
                <p className="font-semibold text-[#171B4B]">
                  Android Beta Release Notice
                </p>
                <p className="text-xs text-[#171B4B]/75 mt-1 leading-relaxed">
                  WYL (v1.0.0-beta) is currently in beta testing for Android devices. Public store distribution and Google Play billing are not yet connected—no payment is taken during beta.
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="font-semibold text-[#171B4B]">
                  4-step setup once installed on Android:
                </p>
                <ol className="space-y-2 text-xs sm:text-sm list-decimal pl-5 text-[#171B4B]/80">
                  <li>Review and accept the plain-language Privacy & Consent screen.</li>
                  <li>Grant Android <strong>Usage Access</strong> permission in system settings.</li>
                  <li>Select which apps and categories count towards your figures.</li>
                  <li>Set your optional hourly value in INR & productive-time factor (or choose time-only mode).</li>
                </ol>
              </div>

              <div className="border-t border-[#171B4B]/10 pt-4 space-y-2">
                <a
                  href="/app-release%20(1).apk"
                  download
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-[#6424D9] hover:bg-[#521CB8] text-white text-sm font-semibold transition-colors"
                >
                  <Smartphone className="w-4 h-4" />
                  Download WYL for Android (3.1 MB)
                </a>
                <p className="text-xs text-[#171B4B]/60 leading-relaxed">
                  Your phone may ask you to allow installs from your browser, because this beta is not on Google Play yet.
                </p>
              </div>
            </div>
          )}

          {activeModal === 'privacy' && (
            <div className="space-y-3.5 text-sm text-[#171B4B]/80 leading-relaxed">
              <p>
                <strong>What WYL reads:</strong> Only how long selected apps were open on screen using Android’s Usage Access permission, plus your own app selections, hourly value, factor, and goals.
              </p>
              <p>
                <strong>What WYL never collects:</strong> No messages, screen content, keystrokes, location, contacts, or browsing history.
              </p>
              <p>
                <strong>On-device storage:</strong> Raw usage events are read, summed into daily totals, and immediately discarded. Totals and preferences are stored encrypted on your phone only.
              </p>
              <p>
                <strong>No account & no sync:</strong> The Android app requires no account or sign-up, keeps cloud sync off, and contains no ads, no third-party analytics, and no sale of data.
              </p>
              <p>
                <strong>Your control:</strong> You can withdraw consent and erase all stored data—including totals, baseline, settings, goals, challenges, share images, and the encryption key—inside Settings at any time.
              </p>
            </div>
          )}

          {activeModal === 'terms' && (
            <div className="space-y-3.5 text-sm text-[#171B4B]/80 leading-relaxed">
              <p>
                <strong>Purpose of estimates:</strong> WYL calculates opportunity-cost figures strictly from your own chosen hourly value, productive-time factor, and selected app usage. These figures are illustrative estimates only—never actual money deducted, proven earnings lost, or financial advice.
              </p>
              <p>
                <strong>Beta status:</strong> WYL is offered as Android v1.0.0-beta. Pro and Premium tiers shown in the application are indicative beta concepts; no payment is collected in the beta build.
              </p>
              <p>
                <strong>Product attribution:</strong> WYL – What You Lost is a Taarruni product, prepared by Codegres (OPC) Private Limited.
              </p>
            </div>
          )}

          <div className="pt-2 flex sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#F4F0FF] hover:bg-[#E7DFFF] text-[#171B4B] text-sm font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
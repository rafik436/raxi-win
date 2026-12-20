import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { GeometricBackground } from './components/GeometricBackground';
import { MenuDrawer } from './components/MenuDrawer';
import {
  loadPortalLinks,
  type PortalLinks,
  resetPortalLinks,
  savePortalLinks,
} from './config/links';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [links, setLinks] = useState<PortalLinks>(() => loadPortalLinks());

  useEffect(() => {
    setLinks(loadPortalLinks());
  }, []);

  const handleSaveLinks = (next: PortalLinks) => {
    setLinks(next);
    savePortalLinks(next);
  };

  const handleResetLinks = () => {
    const defaults = resetPortalLinks();
    setLinks(defaults);
  };

  return (
    <div
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-hidden bg-[#0d0304] text-[#fcf7ee]"
    >
      <GeometricBackground />

      {/* Minimal Top Navigation */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1320px] items-center justify-between gap-6 px-5 py-4 sm:px-10 sm:py-6">
        <BrandMark />

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e7b54c]/40 bg-[#1a0506]/75 text-[#fde9aa] backdrop-blur-sm transition-all duration-200 hover:border-[#fde9aa]/85 hover:bg-[#330909]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b54c]"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Main Single-Page Hero */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-start px-5 pb-6 pt-8 text-center sm:justify-center sm:px-10 sm:pb-16 sm:pt-4">
        {/* Small Golden Heading */}
        <div className="animate-fade-rise flex items-center justify-center gap-3 sm:gap-4">
          <span
            aria-hidden="true"
            className="hidden h-px w-8 bg-gradient-to-r from-transparent to-[#e7b54c]/80 sm:block"
          />
          <p className="font-sans text-[11px] font-semibold tracking-[0.26em] text-[#f0c45d] sm:text-xs sm:tracking-[0.34em]">
            RAXI WIN DIGITAL PLATFORM
          </p>
          <span
            aria-hidden="true"
            className="hidden h-px w-8 bg-gradient-to-l from-transparent to-[#e7b54c]/80 sm:block"
          />
        </div>

        {/* Main Display Heading */}
        <h1
          className="animate-fade-rise animate-delay-1 mt-3.5 font-display font-semibold leading-[1.08] tracking-[0.04em] [text-wrap:balance] sm:mt-4"
          style={{ fontSize: 'clamp(2.25rem, 5.8vw, 4.7rem)' }}
        >
          <span className="block text-[#fcf7ee] sm:inline">Welcome to </span>
          <span className="gold-text inline-block drop-shadow-[0_4px_24px_rgba(231,181,76,0.28)]">
            RAXI WIN
          </span>
        </h1>

        {/* Refined Golden Diamond Ornament */}
        <div
          aria-hidden="true"
          className="animate-fade-rise animate-delay-1 mt-4 flex items-center justify-center gap-3 sm:mt-5"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#e7b54c]/45 to-[#e7b54c]/85 sm:w-20" />
          <span className="h-2.5 w-2.5 rotate-45 border border-[#fde9aa]/90 bg-[#b82018]/70 shadow-[0_0_12px_rgba(231,181,76,0.55)]" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#e7b54c]/45 to-[#e7b54c]/85 sm:w-20" />
        </div>

        {/* Two Prominent Side-by-Side Buttons Elevated Immediately Above the Fold */}
        <div className="mt-6 grid w-full max-w-[560px] grid-cols-2 items-stretch gap-2.5 sm:mt-7 sm:gap-5">
          <a
            href={links.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-btn gold-shimmer animate-cta-register group inline-flex min-h-[54px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-3.5 text-[11px] font-bold tracking-[0.06em] text-[#140405] transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fde9aa] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0304] sm:min-h-[62px] sm:gap-2.5 sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.12em]"
          >
            <span>REGISTER NOW</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[18px] sm:w-[18px]" />
          </a>

          <a
            href={links.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-outline-btn animate-cta-login group inline-flex min-h-[54px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-3.5 text-[11px] font-semibold tracking-[0.06em] text-[#fcf7ee] backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:text-[#fff5d6] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b54c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0304] sm:min-h-[62px] sm:gap-2.5 sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.12em]"
          >
            <span>LOGIN NOW</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#f0c45d] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[18px] sm:w-[18px]" />
          </a>
        </div>

        {/* Description */}
        <p className="animate-fade-rise animate-delay-3 mt-6 max-w-[62ch] text-[14px] leading-[1.68] text-[#e8dcd0]/88 sm:mt-7 sm:text-[16px] sm:leading-[1.74]">
          A modern digital platform with a smooth, user-friendly experience.
          Designed for clear navigation, fast performance across mobile and
          desktop devices, and straightforward account access governed by
          transparent terms.
        </p>
      </main>

      {/* Minimal Same-Page Footer */}
      <footer className="relative z-20 mx-auto w-full max-w-[1320px] px-6 pb-7 pt-5 sm:px-10 sm:pb-9">
        <div className="mx-auto mb-5 h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-[#e7b54c]/30 to-transparent" />

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[11px] tracking-[0.1em] sm:gap-x-5 sm:text-xs">
          <span className="font-semibold text-[#f0c45d]">
            18+ Eligible Adults Only
          </span>
          <span
            aria-hidden="true"
            className="hidden h-1 w-1 rotate-45 bg-[#e7b54c]/65 sm:inline-block"
          />
          <span className="text-[#e7dbd1]">
            Subject to Local Laws &amp; Jurisdiction
          </span>
          <span
            aria-hidden="true"
            className="hidden h-1 w-1 rotate-45 bg-[#e7b54c]/65 sm:inline-block"
          />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="text-[#f0c45d] underline-offset-4 transition-colors hover:text-[#fde9aa] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e7b54c]"
          >
            Terms &amp; Disclosures Apply
          </button>
          <span
            aria-hidden="true"
            className="hidden h-1 w-1 rotate-45 bg-[#e7b54c]/65 sm:inline-block"
          />
          <span className="text-[#e7dbd1]">Responsible Use</span>
        </div>
      </footer>

      {/* Slide-Over Navigation & Editable Links Drawer */}
      <MenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={links}
        onSaveLinks={handleSaveLinks}
        onResetLinks={handleResetLinks}
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Menu, Users, X } from 'lucide-react';
import {
  NAV_ITEMS,
  PROFILE,
  VIEWER_PROFILES,
  type ViewerProfileId,
} from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  activeProfile: ViewerProfileId;
  onSwitchProfile: () => void;
}

export function Navbar({ activeSection, activeProfile, onSwitchProfile }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const profileObj = VIEWER_PROFILES.find((p) => p.id === activeProfile) ?? VIEWER_PROFILES[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07070b]/88 backdrop-blur-xl border-b border-white/[0.08] py-3'
          : 'bg-gradient-to-b from-[#07070b]/92 via-[#07070b]/55 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12 gap-4">
        {/* Original Brand Mark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2 shrink-0 group"
          aria-label="Go to Home"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-[#e50914] font-display text-xl leading-none text-white shadow-[0_0_20px_rgba(229,9,20,0.45)] transition group-hover:scale-105">
            L
          </span>
          <span className="font-display text-[22px] tracking-[0.14em] text-white leading-none">
            SERIES
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-5" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative py-1.5 text-[12px] font-medium tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#e50914]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 transition hover:border-white/30 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 transition hover:border-white/30 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onSwitchProfile}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] pl-1 pr-3 py-1 text-[11px] font-medium text-white/85 transition hover:border-white/30 hover:bg-white/10"
            title="Switch viewer profile"
          >
            <span
              className="h-6 w-6 rounded-full flex items-center justify-center font-mono text-[9px] font-semibold text-white overflow-hidden"
              style={{ backgroundColor: profileObj.accent }}
            >
              {profileObj.id === 'lokesh' ? (
                <img src={PROFILE.portraitSrc} alt="" className="h-full w-full object-cover object-top" />
              ) : (
                profileObj.badge
              )}
            </span>
            <span className="hidden md:inline">{profileObj.name}</span>
            <Users className="h-3 w-3 text-white/50 hidden md:inline" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.05] text-white/85"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden overflow-hidden border-b border-white/10 bg-[#0a0a12]/96 backdrop-blur-xl"
          >
            <nav className="mx-auto max-w-2xl px-6 py-5 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#e50914]/20 text-white border border-[#e50914]/45'
                        : 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="col-span-2 sm:col-span-3 flex items-center gap-3 pt-3 mt-2 border-t border-white/10">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs text-white/80"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs text-white/80"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

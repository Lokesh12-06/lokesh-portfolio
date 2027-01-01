import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  PROFILE,
  VIEWER_PROFILES,
  type ViewerProfileId,
} from '../data/portfolio';

const NeuralCoreScene = lazy(() =>
  import('./three/NeuralCoreScene').then((m) => ({ default: m.NeuralCoreScene }))
);

interface HeroSectionProps {
  activeProfile: ViewerProfileId;
  onReplayIntro: () => void;
}

export function HeroSection({ activeProfile, onReplayIntro }: HeroSectionProps) {
  const viewer = VIEWER_PROFILES.find((p) => p.id === activeProfile) ?? VIEWER_PROFILES[0];

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-[96vh] w-full flex flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Dramatic cinematic multi-stop lighting background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 62% at 76% 36%, rgba(160,16,32,0.34) 0%, rgba(79,42,136,0.22) 38%, rgba(7,7,11,0) 72%), radial-gradient(ellipse 46% 52% at 14% 72%, rgba(45,18,74,0.28) 0%, rgba(7,7,11,0) 70%), linear-gradient(180deg, #07070c 0%, #0a0a14 55%, #07070b 100%)',
        }}
      />

      {/* Interactive 3D AI Neural Core integrated subtly into right stage */}
      <div className="pointer-events-none absolute top-1/2 -right-24 sm:-right-12 lg:right-[2%] xl:right-[4%] -translate-y-[52%] w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] lg:w-[680px] lg:h-[680px] opacity-85 z-[1]">
        <Suspense
          fallback={
            <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(229,9,20,0.24),transparent_65%)]" />
          }
        >
          <NeuralCoreScene accentColor={viewer.accent} className="w-full h-full" />
        </Suspense>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start max-w-2xl"
        >
          {/* Active Viewer Ribbon */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/45 px-3 py-1 backdrop-blur-md">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: viewer.accent, boxShadow: `0 0 12px ${viewer.accent}` }}
            />
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/75">
              {viewer.nowWatching}
            </span>
          </div>

          {/* Series Kicker */}
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] bg-[#e50914] font-display text-sm leading-none text-white">
              L
            </span>
            <span className="font-mono text-xs tracking-[0.26em] uppercase text-white/80">
              SERIES · ORIGINAL PORTFOLIO
            </span>
          </div>

          {/* Monumental Display Wordmark */}
          <h1 className="display-title text-[clamp(4.6rem,13vw,9.4rem)] leading-[0.86] text-white tracking-[0.03em] drop-shadow-[0_14px_45px_rgba(0,0,0,0.85)]">
            {PROFILE.brandName}
          </h1>
          <p className="mt-1 font-mono text-xs sm:text-sm tracking-[0.34em] uppercase text-[#e50914] font-medium">
            THE SERIES · {PROFILE.headline}
          </p>

          {/* Metadata Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-mono text-white/75">
            {PROFILE.heroMeta.map((meta, idx) => (
              <span
                key={meta}
                className={
                  idx === 0
                    ? 'rounded border border-[#e50914]/50 bg-[#e50914]/15 px-2 py-0.5 text-[#ff8f95] font-semibold'
                    : 'rounded border border-white/10 bg-white/[0.04] px-2.5 py-0.5'
                }
              >
                {meta}
              </span>
            ))}
          </div>

          {/* Summary Copy */}
          <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-white/72 max-w-xl">
            {PROFILE.summary}
          </p>

          {/* CTA Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('#projects')}
              className="inline-flex items-center gap-2.5 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0a0a0f] shadow-[0_10px_30px_rgba(255,255,255,0.16)] transition hover:scale-[1.02] hover:bg-white/90 active:scale-[0.98]"
            >
              <Play className="h-4 w-4 fill-current" />
              Explore My Work
            </button>

            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.08] px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/[0.14]"
            >
              <Download className="h-4 w-4" />
              View Resume
            </a>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-black/40 px-3.5 py-3 text-xs font-mono uppercase tracking-[0.12em] text-white/70 transition hover:border-white/30 hover:text-white"
              title="Replay opening animation"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#e50914]" />
              Intro
            </button>
          </div>

          {/* Social Quick Links */}
          <div className="mt-6 flex items-center gap-4 text-xs text-white/60">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="h-3 w-px bg-white/15" />
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span className="h-3 w-px bg-white/15" />
            <span className="font-mono text-[11px] text-white/45">{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* Right Portrait Cutout Stage layered with 3D Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[420px] aspect-[4/4.55] flex items-end justify-center">
            {/* Soft crimson rim halo behind Lokesh */}
            <div
              className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-55"
              style={{
                background: `radial-gradient(circle, ${viewer.accent}70 0%, rgba(79,42,136,0.38) 52%, transparent 74%)`,
              }}
            />

            {/* Graded Real Portrait Cutout */}
            <div className="relative z-10 w-full h-full overflow-hidden hero-portrait-mask">
              <img
                src={PROFILE.portraitSrc}
                alt={`Portrait of ${PROFILE.fullName}`}
                className="w-full h-full object-cover object-top scale-[1.03] contrast-[1.08] brightness-[0.93] saturate-[0.88]"
              />
              {/* Atmospheric burgundy color-grade overlay */}
              <div
                className="pointer-events-none absolute inset-0 mix-blend-color opacity-25"
                style={{
                  background: `linear-gradient(160deg, ${viewer.accent} 0%, #3b0b18 65%, #120c24 100%)`,
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, #07070b 4%, rgba(7,7,11,0.35) 26%, transparent 56%)',
                }}
              />
            </div>

            {/* Subtle minimal floating credential pill — clean, not cluttered */}
            <div className="hidden sm:flex absolute bottom-8 -left-6 z-20 items-center gap-3 rounded-xl border border-white/12 bg-[#0c0d14]/82 px-3.5 py-2.5 backdrop-blur-md shadow-card">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: viewer.accent, boxShadow: `0 0 12px ${viewer.accent}` }}
              />
              <div className="leading-tight">
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/50">
                  CMRIT · HYDERABAD
                </p>
                <p className="text-xs font-semibold text-white">
                  Interactive 3D AI Core
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Fade & Scroll Indicator */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#07070b] via-[#07070b]/75 to-transparent" />
      <button
        type="button"
        onClick={() => scrollTo('#continue-exploring')}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-white/45 transition hover:text-white/90"
        aria-label="Scroll to Continue Exploring"
      >
        <span className="font-mono text-[9px] tracking-[0.28em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </button>
    </section>
  );
}

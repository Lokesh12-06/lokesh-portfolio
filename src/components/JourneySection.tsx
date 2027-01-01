import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { JOURNEY_SEASONS } from '../data/portfolio';

export function JourneySection() {
  const [activeSeasonId, setActiveSeasonId] = useState(JOURNEY_SEASONS[2].id);
  const activeSeason =
    JOURNEY_SEASONS.find((s) => s.id === activeSeasonId) ?? JOURNEY_SEASONS[0];

  return (
    <section id="journey" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="kicker-line">{JOURNEY_SEASONS.length} Seasons</span>
            <h2 className="display-title mt-3 text-[clamp(3rem,6.5vw,5rem)] text-white">
              MY JOURNEY
            </h2>
          </div>
          <p className="text-xs text-white/48 max-w-sm">
            Every chapter from secondary school to diploma, B.Tech, internship training, and local AI builds.
          </p>
        </div>

        {/* Season Selector Tabs */}
        <div
          className="no-scrollbar flex gap-2 overflow-x-auto pb-3 border-b border-white/10"
          role="tablist"
          aria-label="Journey seasons"
        >
          {JOURNEY_SEASONS.map((season) => {
            const isSelected = season.id === activeSeason.id;
            return (
              <button
                key={season.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSeasonId(season.id)}
                className={`relative shrink-0 rounded-t-lg px-5 py-3 text-left transition ${
                  isSelected
                    ? 'bg-white text-[#0a0a0f]'
                    : 'text-white/60 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span
                  className={`block font-mono text-[9px] tracking-[0.2em] uppercase ${
                    isSelected ? 'text-[#e50914] font-bold' : 'text-white/40'
                  }`}
                >
                  {season.number}
                </span>
                <span className="block font-heading font-semibold text-sm mt-0.5 whitespace-nowrap">
                  {season.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Season Header & Episodes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="mt-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
              <div>
                <p className="font-mono text-xs text-[#e50914] tracking-[0.18em] uppercase">
                  {activeSeason.number} · {activeSeason.span}
                </p>
                <h3 className="display-title mt-1 text-[2.2rem] sm:text-[3rem] leading-none text-white">
                  {activeSeason.title}
                </h3>
                <p className="mt-2 text-sm text-white/60 max-w-2xl">{activeSeason.tagline}</p>
              </div>
              <span className="font-mono text-[11px] text-white/40">
                {activeSeason.episodes.length}{' '}
                {activeSeason.episodes.length === 1 ? 'Episode' : 'Episodes'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeSeason.episodes.map((ep, idx) => (
                <motion.article
                  key={ep.code}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, duration: 0.35 }}
                  className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#141621] to-[#0b0c12] p-6 overflow-hidden min-h-[210px] flex flex-col justify-between transition hover:border-white/25"
                >
                  {/* Colored top accent line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[3px]"
                    style={{
                      background: `linear-gradient(90deg, ${ep.accent}, transparent)`,
                    }}
                  />

                  {/* Giant faded episode watermark */}
                  <span
                    className="pointer-events-none absolute -right-2 -top-2 display-title text-[6rem] leading-none text-white/[0.045] select-none transition group-hover:text-white/[0.08]"
                  >
                    {ep.code}
                  </span>

                  <div className="relative z-10">
                    <span
                      className="font-mono text-[10px] tracking-[0.22em] uppercase"
                      style={{ color: ep.accent }}
                    >
                      {activeSeason.number.replace('SEASON ', 'S')} · {ep.code} · {ep.period}
                    </span>
                    <h4 className="display-title mt-3 text-[1.95rem] leading-[0.98] text-white">
                      {ep.title}
                    </h4>
                    <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-white/66">
                      {ep.summary}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
                    {ep.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

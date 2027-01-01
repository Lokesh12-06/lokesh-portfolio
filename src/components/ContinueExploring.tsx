import { useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  EXPLORING_CARDS,
  VIEWER_PROFILES,
  type ViewerProfileId,
} from '../data/portfolio';

interface ContinueExploringProps {
  activeProfile: ViewerProfileId;
}

export function ContinueExploring({ activeProfile }: ContinueExploringProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const orderedCards = useMemo(() => {
    const viewer = VIEWER_PROFILES.find((p) => p.id === activeProfile);
    if (!viewer) return EXPLORING_CARDS;
    const rank = (id: string) => {
      const targetKey = id === 'story' ? 'full-story' : id;
      const idx = viewer.recommendedOrder.indexOf(targetKey);
      return idx === -1 ? 99 : idx;
    };
    return [...EXPLORING_CARDS].sort((a, b) => rank(a.id) - rank(b.id));
  }, [activeProfile]);

  const scrollRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: dir * Math.max(300, railRef.current.clientWidth * 0.72),
      behavior: 'smooth',
    });
  };

  const goTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="continue-exploring"
      className="relative py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading font-semibold text-xl sm:text-2xl text-white tracking-tight">
              Continue Exploring
            </h2>
            <p className="text-xs text-white/45 mt-1 font-mono tracking-wide">
              Ordered for your selected profile — click any chapter to jump in
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll exploring shelf left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll exploring shelf right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={railRef}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') scrollRail(1);
            if (e.key === 'ArrowLeft') scrollRail(-1);
          }}
          className="shelf-scroll no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto pb-5 pt-2 focus:outline-none"
        >
          {orderedCards.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => goTo(card.target)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.05, duration: 0.45 }}
              whileHover={{ y: -6, scale: 1.025 }}
              whileTap={{ scale: 0.985 }}
              className={`shelf-card group relative shrink-0 w-[250px] sm:w-[290px] aspect-[16/10] rounded-xl overflow-hidden text-left bg-gradient-to-br ${card.gradient} border border-white/10 p-5 flex flex-col justify-between transition-shadow duration-300`}
              style={{
                boxShadow: '0 16px 40px -20px rgba(0,0,0,0.9)',
              }}
            >
              {/* Soft spotlight wash */}
              <div
                className="pointer-events-none absolute -top-12 -right-8 w-44 h-44 rounded-full blur-2xl opacity-45 transition-opacity duration-300 group-hover:opacity-75"
                style={{ backgroundColor: card.glow }}
              />

              {/* Huge cinematic watermark */}
              <span
                className="pointer-events-none absolute right-3 top-2 display-title text-[6.2rem] leading-none text-white/[0.08] select-none transition-transform duration-500 group-hover:scale-110 group-hover:text-white/[0.13]"
              >
                {card.watermark}
              </span>

              {/* Top Row */}
              <div className="relative z-10 flex items-center justify-between">
                <span
                  className="font-mono text-[10px] tracking-[0.22em] uppercase font-medium"
                  style={{ color: card.accent }}
                >
                  {card.episode}
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white/75 opacity-80 transition group-hover:border-white/50 group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Bottom Title */}
              <div className="relative z-10">
                <h3 className="display-title text-[2.05rem] sm:text-[2.25rem] leading-[0.95] text-white tracking-[0.04em]">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs text-white/60 truncate">{card.subtitle}</p>
                <div
                  className="mt-3 h-[2px] w-10 rounded-full transition-all duration-300 group-hover:w-20"
                  style={{ backgroundColor: card.accent }}
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

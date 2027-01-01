import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/portfolio';

function LaurelMark() {
  return (
    <svg
      viewBox="0 0 80 34"
      className="h-8 w-20 text-[#d8a648]/85"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {/* Left laurel arc */}
      <path d="M22 30 C10 26 8 12 16 4" strokeLinecap="round" />
      <path d="M12 22 L6 19 M11 15 L5 12 M13 9 L9 4 M17 26 L12 28" strokeLinecap="round" />
      {/* Right laurel arc */}
      <path d="M58 30 C70 26 72 12 64 4" strokeLinecap="round" />
      <path d="M68 22 L74 19 M69 15 L75 12 M67 9 L71 4 M63 26 L68 28" strokeLinecap="round" />
      {/* Center diamond */}
      <path d="M40 8 L45 17 L40 26 L35 17 Z" fill="currentColor" fillOpacity="0.22" />
    </svg>
  );
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24 scroll-mt-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 50% 35%, rgba(216,166,72,0.11), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="kicker-line kicker-gold">Awards Season</span>
            <h2 className="display-title mt-3 text-[clamp(3rem,6.5vw,5rem)] text-white">
              HIGHLIGHTS &amp; ACHIEVEMENTS
            </h2>
          </div>
          <p className="text-xs text-white/50 max-w-sm">
            Academic milestones, structured internship training, and extracurricular involvement backed directly by my resume.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
              whileHover={{ y: -5 }}
              className="gold-card relative rounded-2xl p-6 flex flex-col justify-between min-h-[260px] text-center"
            >
              <div>
                <div className="flex justify-center mb-2">
                  <LaurelMark />
                </div>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#e7bf6e]">
                  {item.tag}
                </span>
                <h3 className="display-title mt-2.5 text-[1.85rem] leading-[0.98] text-white tracking-[0.03em]">
                  {item.title}
                </h3>
                {item.metric && (
                  <p className="mt-2 inline-block rounded-full border border-[#d8a648]/40 bg-[#d8a648]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#f2cb7c]">
                    {item.metric}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[#d8a648]/18">
                <p className="text-[11px] font-medium text-[#e7bf6e]/90">{item.organization}</p>
                <p className="font-mono text-[10px] text-white/45 mt-0.5">{item.date}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-white/62">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

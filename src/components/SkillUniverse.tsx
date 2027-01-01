import { lazy, Suspense, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';

const SkillOrbScene = lazy(() =>
  import('./three/SkillOrbScene').then((m) => ({ default: m.SkillOrbScene }))
);

function SkillTiltCard({
  code,
  name,
  context,
  tag,
  accent,
}: {
  code: string;
  name: string;
  context: string;
  tag?: string;
  accent: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, active: false })}
      style={{ perspective: 700 }}
      className="h-full"
    >
      <div
        className="relative h-full rounded-xl border p-4 sm:p-5 transition-all duration-200 ease-out overflow-hidden"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.active ? -3 : 0}px)`,
          background: tilt.active
            ? `radial-gradient(circle at 20% 0%, ${accent}22, transparent 65%), #141620`
            : 'linear-gradient(160deg, rgba(22,24,35,0.86), rgba(11,12,18,0.92))',
          borderColor: tilt.active ? `${accent}66` : 'rgba(255,255,255,0.08)',
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <span
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tracking-wider"
            style={{
              backgroundColor: `${accent}1e`,
              color: accent,
              border: `1px solid ${accent}48`,
            }}
          >
            {code}
          </span>
          {tag && (
            <span
              className="rounded px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider"
              style={{
                backgroundColor: `${accent}1c`,
                color: accent,
              }}
            >
              {tag}
            </span>
          )}
        </div>

        <h4 className="mt-4 font-heading font-semibold text-base text-white leading-tight">
          {name}
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-white/55">{context}</p>
      </div>
    </div>
  );
}

export function SkillUniverse() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const active =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="kicker-line">Genres</span>
            <h2 className="display-title mt-3 text-[clamp(3rem,6.5vw,5rem)] text-white">
              MY SKILL UNIVERSE
            </h2>
          </div>
          <p className="text-xs text-white/48 max-w-sm">
            Select a category to inspect tools and coursework backed by my resume and projects. No arbitrary percentages are shown.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Vertical Category Rail (matches reference video) */}
          <div className="lg:col-span-4 flex flex-col gap-1.5" role="tablist" aria-label="Skill categories">
            {SKILL_CATEGORIES.map((cat) => {
              const isSelected = cat.id === active.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(cat.id)}
                  className={`relative text-left rounded-xl px-5 py-4 transition-all duration-250 border overflow-hidden ${
                    isSelected
                      ? 'bg-gradient-to-r from-white/[0.14] via-white/[0.08] to-transparent border-white/15'
                      : 'bg-transparent border-transparent hover:bg-white/[0.04]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skill-active-rail"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full"
                      style={{ backgroundColor: cat.accent, boxShadow: `0 0 12px ${cat.accent}` }}
                    />
                  )}
                  <p
                    className={`display-title text-[1.65rem] leading-none tracking-[0.04em] transition-colors ${
                      isSelected ? 'text-white' : 'text-white/55'
                    }`}
                  >
                    {cat.label}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-wide text-white/45">
                    {cat.items.length} skills · {cat.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Dynamic Skills Grid + 3D Orb */}
          <div className="lg:col-span-8 cinema-panel rounded-2xl p-6 sm:p-8 min-h-[420px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <p
                  className="font-mono text-[10px] tracking-[0.22em] uppercase"
                  style={{ color: active.accent }}
                >
                  {active.label}
                </p>
                <h3 className="mt-1 font-heading font-semibold text-xl sm:text-2xl text-white">
                  {active.subtitle}
                </h3>
                <p className="mt-1 text-xs text-white/48">
                  Showing {active.items.length} documented {active.items.length === 1 ? 'skill' : 'skills'}
                </p>
              </div>
              <Suspense fallback={<div className="w-24 h-24 rounded-full bg-white/[0.03]" />}>
                <SkillOrbScene color={active.threeColor} />
              </Suspense>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
              >
                {active.items.map((item) => (
                  <SkillTiltCard
                    key={item.name}
                    code={item.code}
                    name={item.name}
                    context={item.context}
                    tag={item.tag}
                    accent={active.accent}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

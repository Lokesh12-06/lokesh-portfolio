import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code2, Sparkles } from 'lucide-react';
import { PROFILE, VIEWER_PROFILES, type ViewerProfileId } from '../data/portfolio';

interface ProfileSelectorProps {
  onSelect: (profileId: ViewerProfileId) => void;
}

function TiltProfileCard({
  children,
  onClick,
  accent,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  accent: string;
  label: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 12,
      hovered: true,
    });
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseEnter={() => setTilt((t) => ({ ...t, hovered: true }))}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, hovered: false })}
      aria-label={`Continue as ${label}`}
      whileTap={{ scale: 0.96 }}
      style={{
        perspective: 900,
      }}
      className="group flex flex-col items-center focus:outline-none text-center"
    >
      <div
        className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-xl overflow-hidden transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.hovered ? -8 : 0}px) scale(${tilt.hovered ? 1.04 : 1})`,
          boxShadow: tilt.hovered
            ? `0 24px 55px -16px ${accent}70, 0 0 0 2px ${accent}`
            : '0 14px 36px -18px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.1)',
        }}
      >
        {children}
      </div>
    </motion.button>
  );
}

export function ProfileSelector({ onSelect }: ProfileSelectorProps) {
  const [selected, setSelected] = useState<ViewerProfileId | null>(null);

  const handlePick = (id: ViewerProfileId) => {
    setSelected(id);
    setTimeout(() => onSelect(id), 360);
  };

  return (
    <div className="fixed inset-0 z-40 bg-[#08080c] flex flex-col items-center justify-center overflow-y-auto px-6 py-12">
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 42%, rgba(229,9,20,0.13) 0%, rgba(79,42,136,0.08) 45%, rgba(8,8,12,0) 75%)',
        }}
      />

      {/* Brand mark top-left */}
      <div className="absolute top-6 left-6 sm:top-8 sm:left-10 flex items-center gap-2">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#e50914] font-display text-lg leading-none text-white">
          L
        </span>
        <span className="font-display text-xl tracking-[0.14em] text-white/90">
          SERIES
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: selected ? 0 : 1, y: selected ? -16 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl w-full flex flex-col items-center"
      >
        <span className="font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#e50914] mb-3">
          {PROFILE.fullName}
        </span>
        <h1 className="font-heading font-semibold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white text-center mb-10 sm:mb-12">
          Who&apos;s watching?
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-9 md:gap-12 w-full max-w-2xl sm:max-w-none place-items-center">
          {VIEWER_PROFILES.map((profile, idx) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * idx + 0.1, duration: 0.5 }}
              className="flex flex-col items-center max-w-[220px]"
            >
              <TiltProfileCard
                onClick={() => handlePick(profile.id)}
                accent={profile.accent}
                label={profile.name}
              >
                {profile.id === 'lokesh' ? (
                  <div className={`relative w-full h-full bg-gradient-to-br ${profile.cardBg}`}>
                    <img
                      src={PROFILE.portraitSrc}
                      alt={PROFILE.fullName}
                      className="w-full h-full object-cover object-top scale-105 brightness-95 contrast-110 transition duration-300 group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(229,9,20,0.08) 0%, transparent 45%, rgba(7,7,11,0.72) 100%)',
                      }}
                    />
                    <span className="absolute top-2.5 right-2.5 rounded bg-[#e50914] px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white shadow-md">
                      {profile.badge}
                    </span>
                  </div>
                ) : profile.id === 'recruiter' ? (
                  <div
                    className={`relative w-full h-full bg-gradient-to-br ${profile.cardBg} flex flex-col items-center justify-center p-5`}
                  >
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 25%, rgba(56,189,248,0.5), transparent 60%)',
                      }}
                    />
                    <div className="relative flex flex-col items-center gap-2.5">
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-300/35 bg-sky-500/15 shadow-[0_0_30px_rgba(47,128,237,0.35)]">
                        <Briefcase className="h-8 w-8 text-sky-100" strokeWidth={1.7} />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.26em] text-sky-200/80 uppercase">
                        R · CV
                      </span>
                    </div>
                    <span className="absolute top-2.5 right-2.5 rounded bg-sky-500/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white">
                      {profile.badge}
                    </span>
                  </div>
                ) : (
                  <div
                    className={`relative w-full h-full bg-gradient-to-br ${profile.cardBg} flex flex-col items-center justify-center p-5`}
                  >
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        background:
                          'radial-gradient(circle at 70% 25%, rgba(52,211,153,0.48), transparent 60%)',
                      }}
                    />
                    <div className="relative flex flex-col items-center gap-2.5">
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-300/35 bg-emerald-500/15 shadow-[0_0_30px_rgba(16,185,129,0.32)]">
                        <Code2 className="h-8 w-8 text-emerald-100" strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.26em] text-emerald-200/80 uppercase">
                        &lt;/&gt;
                      </span>
                    </div>
                    <span className="absolute top-2.5 right-2.5 rounded bg-emerald-500/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-black">
                      {profile.badge}
                    </span>
                  </div>
                )}
              </TiltProfileCard>

              <button
                type="button"
                onClick={() => handlePick(profile.id)}
                className="mt-4 font-heading font-medium text-lg text-white/90 hover:text-white transition"
              >
                {profile.name}
              </button>
              <p className="mt-1 text-xs leading-relaxed text-white/50 text-center">
                {profile.tagline}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 sm:mt-14 max-w-md text-center text-xs leading-relaxed text-white/40 flex items-center justify-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-[#e50914] shrink-0" />
          <span>
            Every profile unlocks the same true story of {PROFILE.fullName} — it only changes
            what plays first.
          </span>
        </p>
      </motion.div>
    </div>
  );
}

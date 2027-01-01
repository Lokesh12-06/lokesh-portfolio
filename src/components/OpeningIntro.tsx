import { lazy, Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NeuralCoreScene = lazy(() =>
  import('./three/NeuralCoreScene').then((m) => ({ default: m.NeuralCoreScene }))
);

interface OpeningIntroProps {
  onComplete: () => void;
}

const LETTERS = PROFILE.brandName.split('');

export function OpeningIntro({ onComplete }: OpeningIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem('lokesh_intro_seen', '1');
    } catch {
      // Ignore storage failures
    }
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 1.04,
        duration: 0.55,
        ease: 'power2.inOut',
        onComplete,
      });
    } else {
      onComplete();
    }
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const timer = setTimeout(finish, 900);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setTimeout(finish, 600);
        },
      });

      tl.from('.intro-kicker', {
        opacity: 0,
        y: -14,
        duration: 0.65,
        ease: 'power3.out',
      })
        .from(
          '.intro-letter',
          {
            opacity: 0,
            y: 68,
            scale: 0.84,
            filter: 'blur(10px)',
            duration: 0.72,
            stagger: 0.085,
            ease: 'power4.out',
          },
          '-=0.3'
        )
        .fromTo(
          '.intro-bar',
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.75, ease: 'power3.inOut' },
          '-=0.25'
        )
        .from(
          '.intro-sub',
          { opacity: 0, y: 12, letterSpacing: '0.52em', duration: 0.7, ease: 'power2.out' },
          '-=0.45'
        )
        .from(
          '.intro-glow',
          { scale: 0.6, opacity: 0, duration: 1.1, ease: 'power2.out' },
          0
        )
        .to('.intro-progress', {
          scaleX: 1,
          duration: 1.65,
          ease: 'power1.inOut',
        }, '-=0.5');
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#050508] flex flex-col items-center justify-center overflow-hidden select-none"
      role="dialog"
      aria-label="Opening portfolio introduction"
    >
      {/* Atmospheric crimson / violet radial depth */}
      <div
        className="intro-glow absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 50% 50%, rgba(229,9,20,0.22) 0%, rgba(79,42,136,0.14) 42%, rgba(5,5,8,0) 76%)',
        }}
      />

      {/* Subtle interactive 3D neural core behind the title */}
      <div className="absolute inset-0 opacity-45 pointer-events-none flex items-center justify-center">
        <div className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px]">
          <Suspense fallback={null}>
            <NeuralCoreScene compact />
          </Suspense>
        </div>
      </div>

      {/* Subtle horizontal letterbox lines */}
      <div className="absolute top-0 inset-x-0 h-[10vh] bg-gradient-to-b from-black via-black/75 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-[12vh] bg-gradient-to-t from-black via-black/75 to-transparent pointer-events-none" />

      {/* Center Wordmark */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="intro-kicker flex items-center gap-2.5 mb-5 font-mono text-[11px] sm:text-xs tracking-[0.38em] uppercase text-white/75">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-[3px] bg-[#e50914] font-display text-sm leading-none tracking-normal text-white shadow-crimson">
            L
          </span>
          <span>ORIGINAL PORTFOLIO</span>
        </div>

        <h1 className="display-title flex items-center justify-center text-[clamp(4.6rem,18vw,13rem)] leading-none text-white drop-shadow-[0_12px_40px_rgba(229,9,20,0.28)]">
          {LETTERS.map((char, idx) => (
            <span
              key={idx}
              className="intro-letter inline-block mx-[0.02em] will-change-transform"
              style={{
                textShadow:
                  idx === 0 || idx === LETTERS.length - 1
                    ? '0 0 38px rgba(229,9,20,0.45)'
                    : '0 0 24px rgba(255,255,255,0.12)',
              }}
            >
              {char}
            </span>
          ))}
        </h1>

        <div className="intro-bar mt-4 h-[2px] w-44 sm:w-64 origin-center bg-gradient-to-r from-transparent via-[#e50914] to-transparent" />

        <p className="intro-sub mt-4 font-mono text-[10px] sm:text-xs tracking-[0.38em] uppercase text-[#e50914]">
          THE SERIES · AI &amp; ML
        </p>

        {/* Cinematic progress bar */}
        <div className="mt-10 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <div className="intro-progress h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#e50914] via-[#ff6b72] to-[#8b5cf6]" />
        </div>
      </div>

      {/* Skip Intro Button */}
      <motion.button
        type="button"
        onClick={finish}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md transition hover:border-white/50 hover:bg-white/10 hover:text-white"
      >
        Skip Intro
        <ArrowRight className="h-3.5 w-3.5" />
      </motion.button>
    </div>
  );
}

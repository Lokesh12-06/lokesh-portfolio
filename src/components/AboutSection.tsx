import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10">
          <span className="kicker-line">The Pilot</span>
          <h2 className="display-title mt-3 text-[clamp(3rem,6.5vw,5rem)] text-white">
            ABOUT ME
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="cinema-panel rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-card"
        >
          {/* Portrait Side */}
          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[420px] bg-gradient-to-br from-[#3a0d16] via-[#1a0a10] to-[#0a0a12] overflow-hidden">
            <img
              src={PROFILE.portraitSrc}
              alt={PROFILE.fullName}
              className="w-full h-full object-cover object-top contrast-[1.08] brightness-[0.9] saturate-[0.88]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(229,9,20,0.08) 0%, transparent 45%, rgba(7,7,11,0.92) 100%)',
              }}
            />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#e50914]">
                  Protagonist
                </p>
                <p className="display-title text-3xl text-white tracking-[0.04em]">
                  {PROFILE.fullName}
                </p>
              </div>
              <span className="font-mono text-[10px] rounded border border-white/20 bg-black/50 px-2 py-0.5 text-white/75 backdrop-blur-sm">
                AIML
              </span>
            </div>
          </div>

          {/* Editorial Pull-Quote Side */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <blockquote className="font-heading text-xl sm:text-2xl lg:text-[1.68rem] leading-[1.42] text-white/92 font-medium">
              &ldquo;{PROFILE.aboutQuote}&rdquo;
            </blockquote>
            <p className="mt-4 font-mono text-xs text-white/45">— {PROFILE.fullName}</p>

            <div className="mt-9 pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#e50914]">
                  Current Degree
                </p>
                <p className="mt-1 font-heading font-semibold text-sm text-white">
                  B.Tech CSE (AI &amp; ML)
                </p>
                <p className="text-xs text-white/50 mt-0.5">
                  CMR Institute of Technology · 2025–2028
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#e50914]">
                  Previous Credential
                </p>
                <p className="mt-1 font-heading font-semibold text-sm text-white">
                  Diploma in AI &amp; ML · 8.96/10
                </p>
                <p className="text-xs text-white/50 mt-0.5">
                  Samskruti College of Engg &amp; Tech · 2022–2025
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#e50914]">
                  Core Stack
                </p>
                <p className="mt-1 font-heading font-semibold text-sm text-white">
                  Java · Python · MySQL · AI Tools
                </p>
                <p className="text-xs text-white/50 mt-0.5">
                  Ollama, LangChain, React fundamentals &amp; Git
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#e50914]">
                  Based In
                </p>
                <p className="mt-1 font-heading font-semibold text-sm text-white">
                  {PROFILE.location}
                </p>
                <p className="text-xs text-white/50 mt-0.5">
                  Open to internships &amp; collaborative projects
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

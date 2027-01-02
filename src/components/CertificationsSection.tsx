import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { CERTIFICATIONS, PROFILE } from '../data/portfolio';

export function CertificationsSection() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: dir * Math.max(280, railRef.current.clientWidth * 0.68),
      behavior: 'smooth',
    });
  };

  return (
    <section id="certifications" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <span className="kicker-line">Credentials</span>
            <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-white mt-2">
              Certified · <span className="text-white/55">{CERTIFICATIONS.length} credentials</span>
            </h2>
            <p className="mt-1 text-xs text-white/45">
              Synchronized with my latest resume. No fabricated dates, IDs, or credential URLs are displayed.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs text-white/70 transition hover:border-white/30 hover:text-white mr-1"
            >
              <FileText className="h-3.5 w-3.5" />
              See on Resume
            </a>
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll certifications left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/40 hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll certifications right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/40 hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') scrollRail(1);
            if (e.key === 'ArrowLeft') scrollRail(-1);
          }}
          className="shelf-scroll no-scrollbar flex gap-4 overflow-x-auto pb-4 focus:outline-none"
        >
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: Math.min(idx, 5) * 0.04, duration: 0.42 }}
              whileHover={{ y: -4 }}
              className="shelf-card group relative shrink-0 w-[275px] sm:w-[305px] rounded-xl border border-white/10 bg-gradient-to-br from-[#14151e] to-[#0b0c12] p-5 flex flex-col justify-between min-h-[205px] overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
                style={{
                  background: `linear-gradient(90deg, ${cert.accent}, transparent)`,
                }}
              />
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="font-mono text-[9.5px] leading-snug tracking-[0.16em] uppercase font-semibold"
                    style={{ color: cert.accent }}
                  >
                    {cert.issuer}
                  </span>
                  <BadgeCheck className="h-4 w-4 shrink-0 text-white/35 group-hover:text-white/70 transition" />
                </div>
                <h3 className="mt-3 font-heading font-semibold text-[15px] leading-snug text-white">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.07]">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="text-white/55 truncate">{cert.category}</span>
                  <span
                    className={
                      cert.year === 'Date not specified'
                        ? 'text-white/40 shrink-0'
                        : 'text-amber-300 shrink-0'
                    }
                  >
                    {cert.year}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-white/42">{cert.note}</p>

                {(cert.credentialUrl || cert.certificateFile) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[10px] text-white/85 transition hover:border-white/40 hover:bg-white/10"
                      >
                        <ExternalLink className="h-3 w-3" />
                        View Credential
                      </a>
                    )}
                    {cert.certificateFile && (
                      <a
                        href={cert.certificateFile}
                        download
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[10px] text-white/85 transition hover:border-white/40 hover:bg-white/10"
                      >
                        <Download className="h-3 w-3" />
                        Download Certificate
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Award,
  Code2,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  INTERNSHIPS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

export function FullStorySection() {
  return (
    <section id="full-story" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10">
          <span className="kicker-line">The Screenplay</span>
          <h2 className="display-title mt-3 text-[clamp(3rem,7vw,5.2rem)] text-white">
            THE FULL STORY
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/55">
            Every verified academic milestone, internship, industrial training, project, and credential from my latest resume — laid out cleanly for fast scanning.
          </p>
        </div>

        <div id="resume" className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start scroll-mt-24">
          {/* Editorial Resume Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-9 cinema-panel rounded-2xl p-6 sm:p-9 lg:p-11 shadow-card"
          >
            {/* Header */}
            <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#e50914] mb-1.5">
                  Starring
                </p>
                <h3 className="display-title text-[2.6rem] sm:text-[3.4rem] leading-none text-white">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/60">
                  {PROFILE.headline} · {PROFILE.location}
                </p>
              </div>
              <div className="text-left sm:text-right font-mono text-[11px] text-white/55 space-y-1">
                <p>{PROFILE.email}</p>
                <p>{PROFILE.phone}</p>
              </div>
            </div>

            {/* Summary */}
            <p className="mt-6 text-sm leading-relaxed text-white/75 border-l-2 border-[#e50914] pl-4">
              {PROFILE.summary}
            </p>

            {/* Two Column Resume Grid */}
            <div className="mt-9 grid grid-cols-1 md:grid-cols-12 gap-9">
              {/* Left Main Column */}
              <div className="md:col-span-7 space-y-9">
                {/* Education */}
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#e50914] pb-2.5 border-b border-white/10 mb-5">
                    <GraduationCap className="h-4 w-4" />
                    Education
                  </h4>
                  <div className="space-y-5">
                    {EDUCATION.map((edu) => (
                      <div key={edu.degree} className="group">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <h5 className="font-heading font-semibold text-sm sm:text-[15px] text-white">
                            {edu.institution}
                          </h5>
                          <span className="font-mono text-[11px] text-white/45 shrink-0">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-xs sm:text-[13px] text-white/70 mt-0.5">{edu.degree}</p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] font-mono">
                          <span className="rounded bg-white/[0.06] border border-white/10 px-2 py-0.5 text-amber-300">
                            {edu.score}
                          </span>
                          <span className="text-white/40">{edu.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internships & Industrial Training */}
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#e50914] pb-2.5 border-b border-white/10 mb-5">
                    <Briefcase className="h-4 w-4" />
                    INTERNSHIPS &amp; INDUSTRIAL TRAINING
                  </h4>
                  <div className="space-y-4">
                    {INTERNSHIPS.map((intern) => (
                      <div
                        key={`${intern.role}-${intern.period}`}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5 transition hover:border-white/18"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <h5 className="font-heading font-semibold text-sm sm:text-[15px] text-white">
                            {intern.role}
                          </h5>
                          <span className="font-mono text-[11px] text-[#e50914] shrink-0">
                            {intern.period}
                          </span>
                        </div>
                        <p className="text-xs text-white/55 mt-0.5">{intern.organization}</p>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-white/72 mt-3">
                          {intern.summary}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {intern.topics.map((t) => (
                            <span
                              key={t}
                              className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-white/70"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#e50914] pb-2.5 border-b border-white/10 mb-5">
                    <FolderGit2 className="h-4 w-4" />
                    Projects
                  </h4>
                  <div className="space-y-4">
                    {PROJECTS.map((p) => (
                      <div key={p.id} className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h5 className="font-heading font-semibold text-sm text-white">
                              {p.title}
                            </h5>
                            <span
                              className="rounded px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider border"
                              style={{
                                color: p.statusColor,
                                borderColor: `${p.statusColor}45`,
                                backgroundColor: `${p.statusColor}14`,
                              }}
                            >
                              {p.status}
                            </span>
                          </div>
                          <p className="text-xs text-white/60 mt-1">{p.stack.join(' · ')}</p>
                        </div>
                        {p.repoUrl && (
                          <a
                            href={p.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 text-white/45 hover:text-white transition"
                            aria-label={`Open ${p.title} GitHub repository`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Scannable Column */}
              <div className="md:col-span-5 space-y-9">
                {/* Skills Overview */}
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#e50914] pb-2.5 border-b border-white/10 mb-5">
                    <Code2 className="h-4 w-4" />
                    Technical Skills
                  </h4>
                  <div className="space-y-3.5">
                    {SKILL_CATEGORIES.map((cat) => (
                      <div key={cat.id} className="text-xs leading-relaxed">
                        <span className="font-semibold text-white/90">{cat.label}: </span>
                        <span className="text-white/60">
                          {cat.items.map((i) => i.name).join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#e50914] pb-2.5 border-b border-white/10 mb-5">
                    <Award className="h-4 w-4" />
                    Highlights
                  </h4>
                  <ul className="space-y-3 text-xs leading-relaxed text-white/68">
                    {ACHIEVEMENTS.slice(0, 4).map((a) => (
                      <li key={a.id} className="flex gap-2">
                        <span className="text-[#d8a648] mt-0.5">▸</span>
                        <span>
                          <strong className="text-white/90">{a.title}:</strong> {a.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Certifications */}
                <div>
                  <h4 className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#e50914] pb-2.5 border-b border-white/10 mb-4">
                    Certifications ({CERTIFICATIONS.length})
                  </h4>
                  <ul className="space-y-2 text-xs text-white/65">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.id}>
                        <span className="text-white/90">{c.title}</span>
                        <span className="text-white/40">
                          {' '}
                          — {c.issuer}
                          {c.year !== 'Date not specified' ? ` (${c.year})` : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sticky Right Action Card */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 cinema-panel rounded-2xl p-6 shadow-card">
            <h4 className="font-heading font-semibold text-lg text-white leading-snug">
              Every episode, on one page.
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-white/55">
              Education, 3 internships &amp; industrial trainings, projects, skills, and 12 certifications — open in a new tab or save the latest PDF.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#09090f] transition hover:bg-white/90"
              >
                <ExternalLink className="h-4 w-4" />
                View Resume PDF
              </a>
              <a
                href={PROFILE.resumePdf}
                download="Lokesh-Nimmagadda-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/[0.12]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="display-title text-3xl text-white">8.96</p>
                <p className="font-mono text-[9px] tracking-[0.16em] uppercase text-white/45">
                  Diploma CGPA
                </p>
              </div>
              <div>
                <p className="display-title text-3xl text-white">9.7</p>
                <p className="font-mono text-[9px] tracking-[0.16em] uppercase text-white/45">
                  SSC Grade
                </p>
              </div>
              <div>
                <p className="display-title text-3xl text-white">{PROJECTS.length}</p>
                <p className="font-mono text-[9px] tracking-[0.16em] uppercase text-white/45">
                  Projects
                </p>
              </div>
              <div>
                <p className="display-title text-3xl text-white">{CERTIFICATIONS.length}</p>
                <p className="font-mono text-[9px] tracking-[0.16em] uppercase text-white/45">
                  Credentials
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

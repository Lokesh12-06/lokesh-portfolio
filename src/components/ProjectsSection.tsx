import { lazy, Suspense, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Play,
  Rotate3d,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

const ProjectWorkstation3D = lazy(() =>
  import('./three/ProjectWorkstation3D').then((m) => ({ default: m.ProjectWorkstation3D }))
);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectWireframeArt({
  kind,
  accent,
}: {
  kind: ProjectItem['palette']['wireframe'];
  accent: string;
}) {
  if (kind === 'neural') {
    return (
      <svg
        viewBox="0 0 220 200"
        className="w-48 h-44 opacity-25 transition-transform duration-500 group-hover:scale-110"
        fill="none"
        stroke={accent}
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <polygon points="110,18 184,60 184,140 110,182 36,140 36,60" />
        <polygon points="110,45 158,72 158,128 110,155 62,128 62,72" strokeDasharray="4 4" />
        <circle cx="110" cy="100" r="24" />
        <circle cx="110" cy="100" r="8" fill={accent} />
        <line x1="110" y1="18" x2="110" y2="76" />
        <line x1="184" y1="60" x2="132" y2="90" />
        <line x1="184" y1="140" x2="132" y2="110" />
        <line x1="110" y1="182" x2="110" y2="124" />
        <line x1="36" y1="140" x2="88" y2="110" />
        <line x1="36" y1="60" x2="88" y2="90" />
      </svg>
    );
  }
  if (kind === 'campus') {
    return (
      <svg
        viewBox="0 0 220 200"
        className="w-48 h-44 opacity-25 transition-transform duration-500 group-hover:scale-110"
        fill="none"
        stroke={accent}
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <rect x="28" y="38" width="164" height="124" rx="12" />
        <line x1="28" y1="70" x2="192" y2="70" />
        <rect x="48" y="88" width="52" height="54" rx="6" />
        <line x1="116" y1="94" x2="172" y2="94" />
        <line x1="116" y1="112" x2="162" y2="112" />
        <line x1="116" y1="130" x2="148" y2="130" />
      </svg>
    );
  }
  if (kind === 'library') {
    return (
      <svg
        viewBox="0 0 220 200"
        className="w-48 h-44 opacity-25 transition-transform duration-500 group-hover:scale-110"
        fill="none"
        stroke={accent}
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <rect x="44" y="32" width="32" height="136" rx="4" />
        <rect x="86" y="48" width="32" height="120" rx="4" />
        <rect x="128" y="28" width="32" height="140" rx="4" transform="rotate(8 144 98)" />
        <line x1="28" y1="168" x2="194" y2="168" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 220 200"
      className="w-48 h-44 opacity-25 transition-transform duration-500 group-hover:scale-110"
      fill="none"
      stroke={accent}
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <circle cx="110" cy="100" r="28" />
      <circle cx="110" cy="100" r="54" strokeDasharray="5 5" />
      <circle cx="110" cy="100" r="78" opacity="0.5" />
      <circle cx="110" cy="22" r="7" fill={accent} />
      <circle cx="188" cy="100" r="7" fill={accent} />
      <circle cx="32" cy="100" r="7" fill={accent} />
      <circle cx="110" cy="178" r="7" fill={accent} />
    </svg>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [featured, setFeatured] = useState<ProjectItem>(PROJECTS[0]);
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({
      left: dir * Math.max(320, railRef.current.clientWidth * 0.7),
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <span className="kicker-line">Originals</span>
            <h2 className="display-title mt-3 text-[clamp(3rem,6.5vw,5rem)] text-white">
              PROJECT UNIVERSE
            </h2>
            <p className="mt-1.5 text-sm text-white/55 max-w-xl">
              Real applications and ongoing experiments — click any card for full problem, architecture, stack, and honest status details.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll projects left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/40 hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll projects right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/40 hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive 3D Developer Workstation Stage synced to active project */}
        <div
          className="mb-8 rounded-2xl border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center transition-colors duration-500"
          style={{
            background: `radial-gradient(ellipse 60% 80% at 78% 50%, ${featured.palette.glow}, transparent 68%), linear-gradient(135deg, ${featured.palette.via} 0%, #0b0c13 55%, #07070b 100%)`,
          }}
        >
          <div className="lg:col-span-6 p-6 sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span
                className="font-mono text-[10px] tracking-[0.22em] uppercase font-semibold"
                style={{ color: featured.palette.accent }}
              >
                {featured.code} · SPOTLIGHT
              </span>
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider"
                style={{
                  color: featured.statusColor,
                  borderColor: `${featured.statusColor}55`,
                  backgroundColor: `${featured.statusColor}1a`,
                }}
              >
                {featured.status}
              </span>
            </div>

            <h3 className="display-title text-[clamp(2.4rem,4.8vw,3.9rem)] leading-[0.95] text-white">
              {featured.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/72 max-w-lg">
              {featured.overview}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {featured.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/12 bg-black/35 px-2.5 py-1 font-mono text-[10px] text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectProject(featured)}
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0a0a0f] transition hover:bg-white/90"
              >
                <Play className="h-4 w-4 fill-current" />
                Inspect Details
              </button>
              {featured.repoUrl && (
                <a
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/[0.07] px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/[0.12]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 relative h-[260px] sm:h-[320px] lg:h-[360px]">
            <Suspense
              fallback={
                <div className="h-full w-full flex items-center justify-center font-mono text-xs text-white/40">
                  Loading 3D Workstation...
                </div>
              }
            >
              <ProjectWorkstation3D
                accentColor={featured.palette.accent}
                projectLabel={featured.shortTitle}
              />
            </Suspense>
            <div className="pointer-events-none absolute bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/55 backdrop-blur-sm">
              <Rotate3d className="h-3 w-3" style={{ color: featured.palette.accent }} />
              Drag to orbit 3D
            </div>
          </div>
        </div>

        {/* Horizontal Netflix-style Originals Cards */}
        <div
          ref={railRef}
          className="shelf-scroll no-scrollbar flex gap-5 overflow-x-auto pb-4"
        >
          {PROJECTS.map((project, idx) => {
            const isSelected = project.id === featured.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                onMouseEnter={() => setFeatured(project)}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="shelf-card group relative shrink-0 w-[300px] sm:w-[375px] md:w-[410px] min-h-[270px] rounded-2xl overflow-hidden border p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-all duration-300"
                style={{
                  background: `linear-gradient(145deg, ${project.palette.from} 0%, ${project.palette.via} 52%, ${project.palette.to} 100%)`,
                  borderColor: isSelected
                    ? `${project.palette.accent}aa`
                    : 'rgba(255,255,255,0.1)',
                  boxShadow: isSelected
                    ? `0 24px 60px -24px ${project.palette.glow}`
                    : '0 20px 50px -24px rgba(0,0,0,0.9)',
                }}
              >
                {/* Right wireframe artwork */}
                <div className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2">
                  <ProjectWireframeArt
                    kind={project.palette.wireframe}
                    accent={project.palette.accent}
                  />
                </div>

                {/* Header */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/75">
                    {project.code}
                  </span>
                  <span
                    className="rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider bg-black/35"
                    style={{
                      color: project.statusColor,
                      borderColor: `${project.statusColor}55`,
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Main Content */}
                <div className="relative z-10 mt-6">
                  <p
                    className="font-mono text-[10px] tracking-[0.18em] uppercase mb-1.5"
                    style={{ color: project.palette.accent }}
                  >
                    {project.category}
                  </p>
                  <h3 className="display-title text-[2.15rem] sm:text-[2.45rem] leading-[0.94] text-white">
                    {project.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-white/72 line-clamp-2 max-w-[310px]">
                    {project.tagline}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-black/35 border border-white/12 px-2 py-0.5 font-mono text-[9px] text-white/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="relative z-10 mt-5 flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded bg-white px-3.5 py-2 text-xs font-semibold text-black transition group-hover:bg-white/90">
                    <Play className="h-3 w-3 fill-current" />
                    View Project
                  </span>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded border border-white/25 bg-black/40 px-3 py-2 text-xs font-medium text-white transition hover:border-white/50 hover:bg-black/60"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

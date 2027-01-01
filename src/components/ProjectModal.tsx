import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0d14] shadow-2xl"
          >
            {/* Cinematic Modal Banner */}
            <div
              className="relative p-6 sm:p-9 pb-7 border-b border-white/10"
              style={{
                background: `radial-gradient(ellipse 70% 90% at 85% 20%, ${project.palette.glow}, transparent 68%), linear-gradient(155deg, ${project.palette.from} 0%, ${project.palette.via} 55%, #0c0d14 100%)`,
              }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white/80 transition hover:border-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/75">
                  {project.code} · {project.category}
                </span>
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider bg-black/40"
                  style={{
                    color: project.statusColor,
                    borderColor: `${project.statusColor}66`,
                  }}
                >
                  {project.status}
                </span>
              </div>

              <h2 className="display-title text-[clamp(2.4rem,6vw,4rem)] leading-[0.94] text-white pr-8">
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 max-w-2xl">
                {project.overview}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-9 space-y-7">
              {/* Problem & Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#e50914] mb-2">
                    Problem
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/75">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-5">
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-emerald-400 mb-2">
                    Solution
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/75">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Architecture / Workflow Diagram */}
              <div>
                <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50 mb-3">
                  Architecture &amp; Workflow
                </h3>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 rounded-xl border border-white/[0.08] bg-[#08090f] p-4">
                  {project.architecture.map((node, idx) => (
                    <div key={node.label} className="flex items-center gap-2.5 flex-1">
                      <div
                        className="flex-1 rounded-lg border px-3 py-3 text-center"
                        style={{
                          borderColor: `${project.palette.accent}44`,
                          backgroundColor: `${project.palette.accent}12`,
                        }}
                      >
                        <p className="font-heading font-semibold text-xs text-white">
                          {node.label}
                        </p>
                        <p className="font-mono text-[9px] text-white/55 mt-0.5">{node.sub}</p>
                      </div>
                      {idx < project.architecture.length - 1 && (
                        <ArrowRight
                          className="hidden sm:block h-4 w-4 shrink-0 opacity-60"
                          style={{ color: project.palette.accent }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features & Contribution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50 mb-3">
                    Key Features
                  </h3>
                  <ul className="space-y-2.5">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/75">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 mt-0.5"
                          style={{ color: project.palette.accent }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50 mb-3">
                    My Contribution
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/75">
                    {project.contribution}
                  </p>

                  <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-[11px] leading-relaxed text-white/58">
                    <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
                    <span>{project.honestyNote}</span>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0a0a0f] transition hover:bg-white/90"
                  >
                    <Github className="h-4 w-4" />
                    Open GitHub Repository
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-white/45">
                    No public GitHub repository link listed for this project.
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-white/75 transition hover:border-white/40 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

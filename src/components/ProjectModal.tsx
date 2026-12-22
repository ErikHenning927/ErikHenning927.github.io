import { useEffect } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  Package,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { PortfolioContent, ProjectItem } from '../data/content';
import { ArchDiagram } from './ArchDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  labels: PortfolioContent['modal'];
  onClose: () => void;
}

export function ProjectModal({ project, labels, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0c1322] shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0c1322]/95 px-6 py-5 backdrop-blur-md">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                {project.category === 'enterprise' && <ShieldCheck className="h-3 w-3" />}
                {project.badge}
              </span>
            </div>
            <h3 id="modal-title" className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-slate-400">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label={labels.close}
            className="rounded-lg border border-slate-700/80 bg-slate-800/70 p-2 text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-7 p-6">
          {/* Primary visual */}
          {project.diagram && <ArchDiagram id={project.diagram} />}

          {!project.diagram && project.image && !project.gallery && (
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
              <img
                src={project.image}
                alt={project.title}
                className="h-auto w-full object-cover"
              />
            </div>
          )}

          {/* Gallery for multimodal / real screenshots */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {labels.galleryLabel}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((g) => (
                  <figure
                    key={g.src}
                    className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950"
                  >
                    <img src={g.src} alt={g.caption} className="h-auto w-full object-cover" />
                    <figcaption className="border-t border-slate-800/80 px-3 py-2 text-xs text-slate-400">
                      {g.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* Problem & Solution */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
              <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                {labels.problem}
              </h4>
              <p className="text-sm leading-relaxed text-slate-300">{project.problem}</p>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
              <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {labels.solution}
              </h4>
              <p className="text-sm leading-relaxed text-slate-300">{project.solution}</p>
            </div>
          </div>

          {/* Decisions */}
          <div>
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              {labels.decisions}
            </h4>
            <ul className="space-y-2.5">
              {project.decisions.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-800/60 bg-slate-900/40 px-3.5 py-2.5 text-sm leading-relaxed text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outcomes */}
          <div>
            <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
              {labels.outcomes}
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {project.outcomes.map((o) => (
                <div
                  key={o}
                  className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-sm text-slate-200"
                >
                  {o}
                </div>
              ))}
            </div>
          </div>

          {/* Stack */}
          <div>
            <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {labels.stack}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.visibilityNote && (
            <div className="flex items-start gap-2 rounded-lg border border-slate-700/60 bg-slate-900/70 px-3.5 py-2.5 text-xs text-slate-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
              <span>{project.visibilityNote}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
            <div className="flex flex-wrap gap-2.5">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/25 hover:text-white"
                >
                  {link.kind === 'github' && <Github className="h-4 w-4" />}
                  {link.kind === 'pypi' && <Package className="h-4 w-4" />}
                  {link.kind !== 'github' && link.kind !== 'pypi' && (
                    <ExternalLink className="h-4 w-4" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
            <button
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              {labels.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

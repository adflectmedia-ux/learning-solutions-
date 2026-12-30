import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { PortfolioProject } from '../data/content';
import { ResilientImage } from './ResilientImage';

interface PortfolioModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onConsult: () => void;
}

export function PortfolioModal({ project, onClose, onConsult }: PortfolioModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full overflow-hidden bg-slate-950 sm:h-64">
          <ResilientImage
            src={project.image}
            alt={project.title}
            fallbackLabel={project.category}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/70 text-white backdrop-blur-sm transition-colors hover:bg-slate-950"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <p className="text-xs font-medium text-cyan-300">
              {project.category} · {project.year}
            </p>
            <h2
              id="portfolio-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-balance"
            >
              {project.title}
            </h2>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
            <span className="text-sm font-medium text-slate-500">Measured Outcome</span>
            <span className="font-display text-lg font-semibold text-blue-700 tabular-nums">
              {project.impactMetric}
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-950">Challenge</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.challenge}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-950">Solution</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.solution}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-950">Key Deliverables</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              Close
            </button>
            <button
              type="button"
              onClick={onConsult}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
            >
              Discuss a Similar Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

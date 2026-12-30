import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Clock, Layers, X } from 'lucide-react';
import type { CourseModule } from '../data/content';

interface ModuleDrawerProps {
  module: CourseModule | null;
  onClose: () => void;
  onEnquire: (courseTitle: string) => void;
}

export function ModuleDrawer({ module, onClose, onEnquire }: ModuleDrawerProps) {
  useEffect(() => {
    if (!module) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [module, onClose]);

  if (!module) return null;
  const Icon = module.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="module-drawer-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-5 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono tabular-nums text-blue-700">{module.index}</span>
            <span aria-hidden="true">·</span>
            <span>{module.category}</span>
            <span aria-hidden="true">·</span>
            <span>{module.format}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close module details"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-7 px-6 py-7">
          <div>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2
              id="module-drawer-title"
              className="font-display text-2xl font-bold tracking-tight text-slate-950 text-balance"
            >
              {module.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              {module.overview}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-6 border-y border-slate-100 py-4 text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>{module.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-cyan-600" aria-hidden="true" />
                <span>{module.format}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-950">What you will build & master</h3>
            <ul className="mt-3.5 space-y-3">
              {module.skillsCovered.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-950">Tools & stack</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {module.tools.join('  ·  ')}
            </p>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-5">
            <h3 className="text-sm font-semibold text-blue-950">Capstone Deliverable</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {module.projectDeliverable}
            </p>
          </div>
        </div>

        <div className="sticky bottom-0 border-t border-slate-200 bg-white px-6 py-4">
          <button
            type="button"
            onClick={() => onEnquire(module.title)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 whitespace-nowrap"
          >
            Enquire About This Module
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

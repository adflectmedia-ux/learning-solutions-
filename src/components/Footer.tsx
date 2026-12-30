import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND, COURSE_MODULES, type CourseModule } from '../data/content';
import { AdflectLogo } from './AdflectLogo';

interface FooterProps {
  onSelectModule: (mod: CourseModule) => void;
  onOpenAdmin: () => void;
}

export function Footer({ onSelectModule, onOpenAdmin }: FooterProps) {
  const featuredModules = COURSE_MODULES.slice(0, 6);

  return (
    <footer className="bg-[#050914] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <AdflectLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              ADFLECT bridges practical education and live digital execution across Learning Solutions and Business Solutions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BRAND.whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-400 hover:bg-white/5 whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                WhatsApp Channel
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-slate-400 transition-colors hover:text-white">
                  About ADFLECT
                </a>
              </li>
              <li>
                <a href="#modules" className="text-slate-400 transition-colors hover:text-white">
                  Course Modules
                </a>
              </li>
              <li>
                <a href="#experience" className="text-slate-400 transition-colors hover:text-white">
                  Learning Experience
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-slate-400 transition-colors hover:text-white">
                  Business Portfolio
                </a>
              </li>
              <li>
                <a href="#community" className="text-slate-400 transition-colors hover:text-white">
                  Community
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 transition-colors hover:text-white">
                  Contact & Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Modules */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Featured Tracks</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {featuredModules.map((mod) => (
                <li key={mod.id}>
                  <button
                    type="button"
                    onClick={() => onSelectModule(mod)}
                    className="text-left text-slate-400 transition-colors hover:text-white"
                  >
                    {mod.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Direct Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white font-mono text-xs tabular-nums"
                >
                  <Phone className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.emailHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white break-all"
                >
                  <Mail className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  Direct WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ADFLECT Learning Solutions. All rights reserved.</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-left text-slate-400 transition-colors hover:text-white sm:text-right whitespace-nowrap"
          >
            Admin Portal
          </button>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  Search,
} from 'lucide-react';
import {
  BRAND,
  COURSE_MODULES,
  GENERATED_IMAGES,
  LEARNING_EXPERIENCE,
  PORTFOLIO_PROJECTS,
  WHY_CHOOSE_ITEMS,
  type CourseModule,
  type ModuleCategory,
  type PortfolioCategory,
  type PortfolioProject,
} from './data/content';
import { testConnection } from './lib/firebase';
import { AdminDashboard } from './components/AdminDashboard';
import { AnimatedCounter } from './components/AnimatedCounter';
import { EnquirySection } from './components/EnquirySection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { ModuleDrawer } from './components/ModuleDrawer';
import { Navbar } from './components/Navbar';
import { PortfolioModal } from './components/PortfolioModal';
import { ResilientImage } from './components/ResilientImage';

const MODULE_CATEGORIES: ModuleCategory[] = [
  'All',
  'AI & Tech',
  'Growth & Media',
  'Business & Career',
];

const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Work',
  'Web Development',
  'Digital Marketing',
  'AI Automation',
  'Branding',
  'Software Solutions',
];

export default function App() {
  const [view, setView] = useState<'home' | 'admin'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#admin' ? 'admin' : 'home'
  );
  const [moduleCategory, setModuleCategory] = useState<ModuleCategory>('All');
  const [moduleSearch, setModuleSearch] = useState('');
  const [activeModule, setActiveModule] = useState<CourseModule | null>(null);

  const [activeExpIndex, setActiveExpIndex] = useState(0);

  const [portfolioCategory, setPortfolioCategory] = useState<PortfolioCategory>('All Work');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const [selectedCourseForEnquiry, setSelectedCourseForEnquiry] = useState<string>(
    COURSE_MODULES[0].title
  );

  useEffect(() => {
    void testConnection();
  }, []);

  useEffect(() => {
    const syncHash = () => {
      setView(window.location.hash === '#admin' ? 'admin' : 'home');
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const openAdmin = () => {
    window.location.hash = '#admin';
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const backToHome = () => {
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname);
    }
    setView('home');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const scrollToContact = (courseTitle?: string) => {
    if (courseTitle) {
      setSelectedCourseForEnquiry(courseTitle);
    }
    setActiveModule(null);
    setActiveProject(null);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredModules = useMemo(() => {
    const q = moduleSearch.trim().toLowerCase();
    return COURSE_MODULES.filter((mod) => {
      if (moduleCategory !== 'All' && mod.category !== moduleCategory) return false;
      if (!q) return true;
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.shortDescription.toLowerCase().includes(q) ||
        mod.tools.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [moduleCategory, moduleSearch]);

  const filteredProjects = useMemo(() => {
    if (portfolioCategory === 'All Work') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioCategory);
  }, [portfolioCategory]);

  if (view === 'admin') {
    return (
      <ErrorBoundary>
        <AdminDashboard onBackHome={backToHome} />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div id="top" className="min-h-screen bg-white text-slate-900 overflow-x-clip">
        <Navbar onEnquireClick={() => scrollToContact()} />

        <main>
          {/* 1. HERO SECTION */}
          <section className="relative overflow-hidden bg-[#050914] pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 text-white">
            {/* Background photography with measured dark royal contrast scrim */}
            <div className="pointer-events-none absolute inset-0">
              <ResilientImage
                src={GENERATED_IMAGES.heroStudio}
                alt="ADFLECT modern technology and learning studio"
                className="h-full w-full object-cover object-center opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050914]/95 via-[#071128]/82 to-[#050914]/55" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-[#050914]/45" />
            </div>

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
              <div className="max-w-3xl">
                <p className="text-sm font-medium text-cyan-300 tracking-wide">
                  ADFLECT Learning Solutions · Practical Skills & Business Exposure
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.35rem,4.8vw,4.1rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
                  Learn Skills. Build Solutions. Create Your Future.
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200/95 sm:text-lg">
                  Master AI, software development, digital marketing, and business fundamentals through hands-on projects and real-world workflows directly alongside ADFLECT Business Solutions.
                </p>

                <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                  <a
                    href="#modules"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 whitespace-nowrap"
                  >
                    Explore Programs
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={BRAND.whatsappChannel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-cyan-300 hover:bg-white/15 whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    Join WhatsApp Community
                  </a>
                </div>
              </div>

              {/* Full-width credibility strip below hero statement */}
              <div className="mt-14 grid grid-cols-2 gap-y-8 gap-x-6 border-t border-white/15 pt-8 sm:grid-cols-4 sm:gap-8 lg:mt-18">
                <div>
                  <p className="font-display text-3xl font-bold text-white sm:text-4xl">
                    <AnimatedCounter target={100} suffix="+" />
                  </p>
                  <p className="mt-1 text-sm text-slate-300">Students Trained</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-cyan-300 sm:text-4xl">
                    <AnimatedCounter target={70} suffix="+" />
                  </p>
                  <p className="mt-1 text-sm text-slate-300">Projects Delivered</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white sm:text-4xl tabular-nums">
                    14
                  </p>
                  <p className="mt-1 text-sm text-slate-300">Industry Modules</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-white sm:text-4xl tabular-nums">
                    2
                  </p>
                  <p className="mt-1 text-sm text-slate-300">Integrated Verticals</p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. ABOUT ADFLECT (Two Verticals) */}
          <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
                <div className="flex flex-col justify-center lg:col-span-6">
                  <p className="text-sm font-medium text-blue-700">About ADFLECT</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
                    More than education. Built on live business execution.
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600 max-w-xl">
                    Traditional courses stop at slides and certificates. ADFLECT bridges the gap between classroom concepts and real market work through two tightly connected verticals operating under one roof.
                  </p>

                  <div className="mt-9 divide-y divide-slate-200 border-y border-slate-200">
                    <div className="py-6">
                      <h3 className="font-display text-xl font-semibold text-slate-950">
                        01. ADFLECT Learning Solutions
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Structured, skill-first education designed around hands-on implementation, AI-powered productivity, portfolio building, and career readiness across 14 modern tracks.
                      </p>
                    </div>
                    <div className="py-6">
                      <h3 className="font-display text-xl font-semibold text-slate-950">
                        02. ADFLECT Business Solutions
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        An active digital delivery wing specializing in digital marketing, software development, AI automation, branding, and growth solutions for real businesses.
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-slate-700">
                    Every learner benefits directly from this ecosystem—studying real briefs, observing professional client workflows, and shipping practical deliverables that build genuine market confidence.
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <div className="relative h-80 w-full overflow-hidden rounded-2xl bg-slate-950 sm:h-96 lg:h-full lg:min-h-[480px]">
                    <ResilientImage
                      src={GENERATED_IMAGES.learningCollab}
                      alt="Mentor reviewing system architecture with students at ADFLECT"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <p className="text-xs font-medium text-cyan-300">
                        Real-World Exposure
                      </p>
                      <p className="mt-1 font-display text-lg font-semibold leading-snug max-w-md">
                        Students learn inside active digital workflows instead of passive theory lectures.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. COURSE MODULES (All 14 Interactive Modules) */}
          <section
            id="modules"
            className="scroll-mt-20 border-y border-slate-200 bg-slate-50 py-20 sm:py-24"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-blue-700">Course Modules</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
                    14 practical modules built for today&apos;s digital economy
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    Explore every track to view skills covered, industry tools, and the capstone project you will build.
                  </p>
                </div>

                {/* Live Search */}
                <div className="relative w-full lg:w-72 shrink-0">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={moduleSearch}
                    onChange={(e) => setModuleSearch(e.target.value)}
                    placeholder="Search modules or tools..."
                    aria-label="Search course modules"
                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
              </div>

              {/* Interactive Filter Tabs */}
              <div className="mt-8 flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/75 p-1 w-fit">
                {MODULE_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setModuleCategory(category)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                      moduleCategory === category
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {category === 'All' ? 'All Modules (14)' : category}
                  </button>
                ))}
              </div>

              {/* Grid */}
              {filteredModules.length === 0 ? (
                <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
                  <p className="font-display text-lg font-semibold text-slate-900">
                    No modules match &ldquo;{moduleSearch}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setModuleSearch('');
                      setModuleCategory('All');
                    }}
                    className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 whitespace-nowrap"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredModules.map((mod) => {
                    const Icon = mod.icon;
                    return (
                      <article
                        key={mod.id}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-blue-300 hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                              {mod.index}
                            </span>
                          </div>

                          <p className="mt-4 text-xs text-slate-500">
                            {mod.category} · {mod.duration}
                          </p>
                          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-slate-950">
                            {mod.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                            {mod.shortDescription}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-slate-100 pt-4">
                          <button
                            type="button"
                            onClick={() => setActiveModule(mod)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900 whitespace-nowrap"
                          >
                            Explore Module
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* 4. LEARNING EXPERIENCE (Dark Obsidian Contrast Band) */}
          <section
            id="experience"
            className="scroll-mt-20 bg-[#070D1B] py-20 sm:py-24 text-white"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5 lg:sticky lg:top-24">
                  <p className="text-sm font-medium text-cyan-300">Learning Experience</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                    Designed to mirror how real digital teams work
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                    Instead of memorizing outdated slides, you train on practical assignments, modern AI workflows, and real business case studies drawn directly from ADFLECT Business Solutions.
                  </p>

                  <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1429]">
                    <ResilientImage
                      src={GENERATED_IMAGES.portfolioAi}
                      alt="AI workflow workstation representing ADFLECT practical training"
                      className="h-56 w-full object-cover"
                    />
                    <div className="p-5">
                      <p className="font-mono text-xs text-cyan-300 tabular-nums">
                        {LEARNING_EXPERIENCE[activeExpIndex].number} / 07
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {LEARNING_EXPERIENCE[activeExpIndex].title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {LEARNING_EXPERIENCE[activeExpIndex].detail}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {LEARNING_EXPERIENCE.map((item, idx) => {
                      const isActive = idx === activeExpIndex;
                      return (
                        <button
                          key={item.number}
                          type="button"
                          onClick={() => setActiveExpIndex(idx)}
                          className={`group flex w-full items-start gap-5 py-5 text-left transition-colors px-4 rounded-lg ${
                            isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                          }`}
                        >
                          <span
                            className={`font-mono text-sm font-medium tabular-nums pt-0.5 ${
                              isActive ? 'text-cyan-300' : 'text-slate-500'
                            }`}
                          >
                            {item.number}
                          </span>
                          <div className="flex-1">
                            <h3
                              className={`font-display text-lg font-semibold transition-colors ${
                                isActive ? 'text-white' : 'text-slate-200 group-hover:text-white'
                              }`}
                            >
                              {item.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-400">
                              {item.detail}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. WHY CHOOSE ADFLECT? */}
          <section className="bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-blue-700">Why Choose ADFLECT</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
                  Six principles that turn learners into builders
                </h2>
              </div>

              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {WHY_CHOOSE_ITEMS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300"
                  >
                    <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                      0{idx + 1}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-semibold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. ACHIEVEMENTS & BUSINESS PORTFOLIO */}
          <section
            id="portfolio"
            className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-20 sm:py-24"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              {/* Achievements Proof Header */}
              <div className="grid gap-8 border-b border-slate-200 pb-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-6">
                  <p className="text-sm font-medium text-blue-700">
                    Achievements & Business Portfolio
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl text-balance">
                    Real projects delivered across learning and client teams
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-6 lg:col-span-6 lg:justify-self-end lg:gap-12">
                  <div>
                    <p className="font-display text-4xl font-bold text-slate-950 sm:text-5xl">
                      <AnimatedCounter target={100} suffix="+" />
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-600">
                      Students Trained
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-4xl font-bold text-blue-700 sm:text-5xl">
                      <AnimatedCounter target={70} suffix="+" />
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-600">
                      Projects Delivered
                    </p>
                  </div>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="mt-10 flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/75 p-1 w-fit">
                {PORTFOLIO_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setPortfolioCategory(category)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                      portfolioCategory === category
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Showcase Cards */}
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-blue-300 hover:shadow-md"
                  >
                    {project.image ? (
                      <div className="h-52 w-full overflow-hidden bg-slate-900">
                        <ResilientImage
                          src={project.image}
                          alt={project.title}
                          fallbackLabel={project.category}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="flex h-52 w-full flex-col justify-between bg-gradient-to-br from-[#071128] via-[#102556] to-[#0E3F58] p-6 text-white">
                        <Layers className="h-7 w-7 text-cyan-300" aria-hidden="true" />
                        <div>
                          <p className="font-mono text-xs text-cyan-300">
                            {project.category}
                          </p>
                          <p className="mt-1 font-display text-xl font-semibold leading-snug">
                            {project.impactMetric}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs text-slate-500">
                          {project.category} · {project.year}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-slate-950">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-xs font-semibold text-blue-700 tabular-nums">
                          {project.impactMetric}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 transition-colors hover:text-blue-700 whitespace-nowrap"
                        >
                          Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 7. COMMUNITY (Dedicated WhatsApp Channel CTA) */}
          <section
            id="community"
            className="scroll-mt-20 bg-gradient-to-br from-[#060D21] via-[#0F2A6A] to-[#083344] py-20 sm:py-24 text-white"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-sm font-medium text-cyan-300">WhatsApp Community</p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                    Stay connected with builders, mentors, and new opportunities
                  </h2>
                  <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-blue-100/90">
                    Join the official ADFLECT WhatsApp Channel for curated AI workflows, cohort announcements, practical learning prompts, freelance briefs, and real project updates.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-200">
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      Weekly AI & Tech Drops
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      Live Session Alerts
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      Career & Freelance Leads
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 lg:text-right">
                  <a
                    href={BRAND.whatsappChannel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap"
                  >
                    <MessageCircle className="h-5 w-5 text-blue-600" aria-hidden="true" />
                    Join Our Learning Community
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <p className="mt-3 text-xs text-blue-100/75">
                    Opens the official ADFLECT WhatsApp Channel directly
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 8. CONTACT & ENQUIRY */}
          <EnquirySection
            selectedCourse={selectedCourseForEnquiry}
            onCourseChange={setSelectedCourseForEnquiry}
          />
        </main>

        {/* 9. FOOTER */}
        <Footer
          onSelectModule={(mod) => setActiveModule(mod)}
          onOpenAdmin={openAdmin}
        />

        {/* Interactive Modals & Drawers */}
        <ModuleDrawer
          module={activeModule}
          onClose={() => setActiveModule(null)}
          onEnquire={(title) => scrollToContact(title)}
        />
        <PortfolioModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onConsult={() => scrollToContact('ADFLECT Business Solutions Consultation')}
        />
      </div>
    </ErrorBoundary>
  );
}

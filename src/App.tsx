import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Briefcase,
  Check,
  Copy,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import { CONTENT, SOCIAL_LINKS, type Lang, type ProjectItem } from './data/content';
import { ArchDiagram } from './components/ArchDiagram';
import { ProjectModal } from './components/ProjectModal';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'pt';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'pt') return param;
  const saved = window.localStorage.getItem('portfolio_lang');
  if (saved === 'en' || saved === 'pt') return saved;
  return 'pt';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.meta.description);
    window.localStorage.setItem('portfolio_lang', lang);

    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url.toString());
  }, [lang, t.meta.title, t.meta.description]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const renderServiceIcon = (icon: 'bot' | 'layers' | 'workflow') => {
    if (icon === 'bot') return <Bot className="h-5 w-5 text-cyan-300" />;
    if (icon === 'layers') return <Layers className="h-5 w-5 text-emerald-300" />;
    return <Workflow className="h-5 w-5 text-amber-300" />;
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-300">
              EH
            </span>
            <span>Erik Henning</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#services" className="transition hover:text-white">
              {t.nav.services}
            </a>
            <a href="#projects" className="transition hover:text-white">
              {t.nav.projects}
            </a>
            <a href="#enterprise" className="transition hover:text-white">
              {t.nav.enterprise}
            </a>
            <a href="#experience" className="transition hover:text-white">
              {t.nav.experience}
            </a>
            <a href="#contact" className="transition hover:text-white">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Language Toggle */}
            <div
              className="inline-flex items-center rounded-lg border border-slate-700/80 bg-slate-900/90 p-0.5 font-mono text-xs"
              role="group"
              aria-label="Language switcher"
            >
              <button
                onClick={() => setLang('pt')}
                className={`rounded-md px-2.5 py-1 transition ${
                  lang === 'pt'
                    ? 'bg-cyan-500/20 font-semibold text-cyan-200'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                PT
              </button>
              <button
                onClick={() => setLang('en')}
                className={`rounded-md px-2.5 py-1 transition ${
                  lang === 'en'
                    ? 'bg-cyan-500/20 font-semibold text-cyan-200'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300 sm:inline-flex"
            >
              {t.nav.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-800/70">
          <div className="bg-grid-pattern hero-glow pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  {t.hero.status}
                </div>

                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan-300 sm:text-sm">
                  {t.hero.role}
                </p>

                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                  {t.hero.name}
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
                  {t.hero.headline}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                  {t.hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
                  >
                    {t.hero.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </div>

                {/* Quick social icons */}
                <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={SOCIAL_LINKS.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-emerald-300"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
                  >
                    <Mail className="h-4 w-4" />
                    {SOCIAL_LINKS.email}
                  </a>
                </div>
              </div>

              {/* Avatar visual card */}
              <div className="flex justify-center lg:col-span-4 lg:justify-end">
                <div className="relative w-full max-w-[280px] rounded-2xl border border-slate-800 bg-slate-900/70 p-3 shadow-2xl shadow-black/40 backdrop-blur-sm">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                    <img
                      src="/images/avatar.png"
                      alt="Erik Henning"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                      Curitiba, BR
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <Globe className="h-3.5 w-3.5" />
                      PT / EN
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {t.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-800/90 bg-slate-900/50 px-5 py-4 backdrop-blur-sm"
                >
                  <p className="font-mono text-xl font-bold text-white sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-b border-slate-800/70 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                {t.servicesSection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.servicesSection.title}
              </h2>
              <p className="mt-3 text-slate-400">{t.servicesSection.subtitle}</p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {t.servicesSection.items.map((service) => (
                <div
                  key={service.title}
                  className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/45 p-6 transition hover:border-slate-700 hover:bg-slate-900/75"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-950">
                    {renderServiceIcon(service.icon)}
                  </div>
                  <h3 className="text-lg font-bold text-white">{service.title}</h3>
                  <p className="mt-1 font-mono text-xs text-cyan-300/90">{service.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flagship Projects */}
        <section id="projects" className="border-b border-slate-800/70 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                  {t.projectsSection.eyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t.projectsSection.title}
                </h2>
                <p className="mt-3 text-slate-400">{t.projectsSection.subtitle}</p>
              </div>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                <Github className="h-4 w-4" />
                github.com/ErikHenning927
              </a>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2">
              {t.projectsSection.items.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/45 transition hover:border-cyan-500/45 hover:bg-slate-900/80 ${
                    idx === 0 ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Visual */}
                  <div
                    className={`relative overflow-hidden border-b border-slate-800 bg-[#0b1120] ${
                      idx === 0 ? 'lg:col-span-6 lg:border-b-0 lg:border-r' : ''
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden p-3">
                      {project.diagram ? (
                        <ArchDiagram id={project.diagram} compact />
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full rounded-lg object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                        />
                      )}
                    </div>
                    {project.iconOverlay && (
                      <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/90 p-1.5 shadow-lg">
                        <img
                          src={project.iconOverlay}
                          alt="Surucucu Monitor"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div
                    className={`flex flex-1 flex-col p-6 ${
                      idx === 0 ? 'lg:col-span-6 lg:justify-center' : ''
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-white transition group-hover:text-cyan-200">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-400">{project.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition group-hover:translate-x-0.5">
                        {t.projectsSection.viewCase}
                        <ArrowRight className="h-4 w-4" />
                      </span>
                      <div
                        className="flex flex-wrap items-center gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition hover:border-cyan-500/50 hover:text-white"
                          >
                            {link.kind === 'github' && <Github className="h-3 w-3" />}
                            {link.kind === 'pypi' && <Package className="h-3 w-3" />}
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Enterprise NDA-Safe Cases */}
        <section id="enterprise" className="border-b border-slate-800/70 bg-slate-950/40 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                  {t.enterpriseSection.eyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t.enterpriseSection.title}
                </h2>
                <p className="mt-3 text-slate-400">{t.enterpriseSection.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.enterpriseSection.ndaBadge}
              </span>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2">
              {t.enterpriseSection.items.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setActiveProject(item)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 transition hover:border-emerald-500/45 hover:bg-slate-900/80"
                >
                  <div className="border-b border-slate-800 bg-[#0b1120] p-3">
                    <div className="aspect-[16/9] w-full">
                      {item.diagram && <ArchDiagram id={item.diagram} compact />}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      <ShieldCheck className="h-3 w-3" />
                      {item.badge}
                    </span>
                    <h3 className="text-xl font-bold text-white transition group-hover:text-emerald-200">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-400">{item.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 border-t border-slate-800/80 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 transition group-hover:translate-x-0.5">
                        {t.projectsSection.viewCase}
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Stack */}
        <section id="experience" className="border-b border-slate-800/70 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                {t.experienceSection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.experienceSection.title}
              </h2>
              <p className="mt-3 text-slate-400">{t.experienceSection.subtitle}</p>
            </div>

            <div className="mt-12 grid gap-12 lg:grid-cols-12">
              {/* Career timeline */}
              <div className="space-y-6 lg:col-span-7">
                {t.experienceSection.items.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.period}`}
                    className="relative rounded-xl border border-slate-800 bg-slate-900/45 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">{exp.location}</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-white">{exp.role}</h3>
                    <p className="text-sm text-slate-400">{exp.company}</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Stack + Education + Key Certs */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-xl border border-slate-800 bg-slate-900/45 p-5">
                  <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    <Terminal className="h-4 w-4" />
                    {t.experienceSection.stackTitle}
                  </h3>
                  <div className="space-y-4">
                    {t.experienceSection.stackGroups.map((group) => (
                      <div key={group.title}>
                        <p className="mb-2 text-xs font-semibold text-slate-200">{group.title}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-1 font-mono text-[11px] text-slate-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/45 p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <GraduationCap className="h-4 w-4 text-cyan-400" />
                    {t.experienceSection.educationTitle}
                  </h3>
                  <p className="text-sm font-semibold text-white">
                    {t.experienceSection.education.degree}
                  </p>
                  <p className="text-sm text-slate-400">{t.experienceSection.education.school}</p>
                  <p className="mt-1 font-mono text-xs text-slate-500">
                    {t.experienceSection.education.period}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900/45 p-5">
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <Award className="h-4 w-4 text-emerald-400" />
                    {t.experienceSection.certTitle}
                  </h3>
                  <div className="space-y-2.5">
                    {t.experienceSection.certs.map((cert) => (
                      <a
                        key={cert.name}
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs transition hover:border-slate-600"
                      >
                        <div>
                          <p className="font-semibold text-slate-200">{cert.name}</p>
                          <p className="text-slate-500">{cert.issuer}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Contact / Footer */}
      <footer id="contact" className="relative overflow-hidden py-20">
        <div className="hero-glow pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            {t.contactSection.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.contactSection.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            {t.contactSection.subtitle}
          </p>
          <p className="mt-3 font-mono text-xs text-slate-400">
            {t.contactSection.location} · {t.contactSection.availability}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
            >
              <Mail className="h-4 w-4" />
              {t.contactSection.emailCta}
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-6 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              {t.contactSection.whatsappCta}
            </a>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? t.contactSection.copied : t.contactSection.copyEmail}
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-5 text-slate-400">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 transition hover:border-slate-600 hover:text-white"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 transition hover:border-slate-600 hover:text-white"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 transition hover:border-slate-600 hover:text-emerald-300"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              aria-label="Email"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 transition hover:border-slate-600 hover:text-cyan-300"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <p className="mt-12 font-mono text-xs text-slate-500">
            © {new Date().getFullYear()} {t.contactSection.footerNote}
          </p>
        </div>
      </footer>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeProject}
        labels={t.modal}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}

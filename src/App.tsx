import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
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
    if (icon === 'bot') return <Bot className="h-5 w-5 text-zinc-800" />;
    if (icon === 'layers') return <Layers className="h-5 w-5 text-zinc-800" />;
    return <Workflow className="h-5 w-5 text-zinc-800" />;
  };

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-zinc-950">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#fbfbfd]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-zinc-950 transition hover:opacity-75"
          >
            Erik Henning
          </a>

          <nav className="hidden items-center gap-7 text-sm text-zinc-600 md:flex">
            <a href="#services" className="transition hover:text-zinc-950">
              {t.nav.services}
            </a>
            <a href="#projects" className="transition hover:text-zinc-950">
              {t.nav.projects}
            </a>
            <a href="#enterprise" className="transition hover:text-zinc-950">
              {t.nav.enterprise}
            </a>
            <a href="#experience" className="transition hover:text-zinc-950">
              {t.nav.experience}
            </a>
            <a href="#contact" className="transition hover:text-zinc-950">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 font-mono text-[11px]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                onClick={() => setLang('pt')}
                className={`rounded-md px-2.5 py-1 transition ${
                  lang === 'pt'
                    ? 'bg-white font-semibold text-zinc-950 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                PT
              </button>
              <button
                onClick={() => setLang('en')}
                className={`rounded-md px-2.5 py-1 transition ${
                  lang === 'en'
                    ? 'bg-white font-semibold text-zinc-950 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 sm:inline-flex"
            >
              {t.nav.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="border-b border-zinc-200/80">
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-zinc-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" />
                  {t.hero.status}
                </div>

                <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                  {t.hero.role}
                </p>

                <h1 className="text-4xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                  {t.hero.name}
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-700 sm:text-[1.2rem]">
                  {t.hero.headline}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base">
                  {t.hero.subheadline}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
                  >
                    {t.hero.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition hover:border-zinc-400 hover:bg-zinc-50"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </div>

                {/* Understated links */}
                <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-zinc-600">
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-zinc-950"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-zinc-950"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href={SOCIAL_LINKS.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition hover:text-zinc-950"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="inline-flex items-center gap-1.5 transition hover:text-[#0066cc]"
                  >
                    <Mail className="h-4 w-4" />
                    {SOCIAL_LINKS.email}
                  </a>
                </div>
              </div>

              {/* Clean framed portrait */}
              <div className="flex justify-center lg:col-span-4 lg:justify-end">
                <div className="w-full max-w-[270px] rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-sm shadow-zinc-950/[0.03]">
                  <div className="aspect-[9/10] overflow-hidden rounded-xl bg-zinc-100">
                    <img
                      src="/images/avatar.png"
                      alt="Erik Henning"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-zinc-500">
                    <span className="inline-flex items-center gap-1 text-zinc-700">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                      Curitiba, BR
                    </span>
                    <span className="inline-flex items-center gap-1 text-zinc-600">
                      <Globe className="h-3.5 w-3.5 text-zinc-400" />
                      PT / EN
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Stats Bar (hairline dividers) */}
            <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-zinc-200 pt-8 lg:grid-cols-4">
              {t.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-b border-zinc-200/80 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                {t.servicesSection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                {t.servicesSection.title}
              </h2>
              <p className="mt-3 text-base text-zinc-600">{t.servicesSection.subtitle}</p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {t.servicesSection.items.map((service) => (
                <div
                  key={service.title}
                  className="flex flex-col rounded-2xl border border-zinc-200/90 bg-white p-7 transition hover:border-zinc-300"
                >
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100">
                    {renderServiceIcon(service.icon)}
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950">
                    {service.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#0066cc]">{service.tagline}</p>
                  {service.idealFor && (
                    <span className="mt-3 inline-flex w-fit rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-mono text-[10.5px] text-zinc-600">
                      {service.idealFor}
                    </span>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-4 text-xs text-zinc-700">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-900" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  {service.techLine && (
                    <p className="mt-5 font-mono text-[11px] leading-relaxed text-zinc-400">
                      {service.techLine}
                    </p>
                  )}
                  <a
                    href="#contact"
                    className="mt-auto inline-flex items-center gap-1.5 border-t border-zinc-100 pt-4 text-xs font-semibold text-zinc-900 transition hover:text-[#0066cc]"
                  >
                    {t.servicesSection.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flagship Projects */}
        <section id="projects" className="border-b border-zinc-200/80 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                  {t.projectsSection.eyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  {t.projectsSection.title}
                </h2>
                <p className="mt-3 text-base text-zinc-600">{t.projectsSection.subtitle}</p>
              </div>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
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
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:border-zinc-300 hover:shadow-md hover:shadow-zinc-950/[0.04] ${
                    idx === 0 ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Visual */}
                  <div
                    className={`relative overflow-hidden border-b border-zinc-200/80 bg-[#f8fafc] ${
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
                          className="h-full w-full rounded-lg border border-zinc-200/80 object-cover object-top transition duration-500 group-hover:scale-[1.015]"
                        />
                      )}
                    </div>
                    {project.iconOverlay && (
                      <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white p-1.5 shadow-sm">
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
                    className={`flex flex-1 flex-col p-6 sm:p-7 ${
                      idx === 0 ? 'lg:col-span-6 lg:justify-center' : ''
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-zinc-950 transition group-hover:text-[#0066cc]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-500">{project.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{project.summary}</p>
                    {project.impactHighlight && (
                      <div className="mt-4 flex items-start gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066cc]" />
                        <span>{project.impactHighlight}</span>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200/80 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] transition group-hover:translate-x-0.5">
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
                            className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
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
        <section id="enterprise" className="border-b border-zinc-200/80 bg-[#f4f4f6] py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                  {t.enterpriseSection.eyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  {t.enterpriseSection.title}
                </h2>
                <p className="mt-3 text-base text-zinc-600">{t.enterpriseSection.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3 py-1 font-mono text-xs text-zinc-700">
                <ShieldCheck className="h-3.5 w-3.5 text-zinc-600" />
                {t.enterpriseSection.ndaBadge}
              </span>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2">
              {t.enterpriseSection.items.map((item) => (
                <article
                  key={item.id}
                  onClick={() => setActiveProject(item)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:border-zinc-300 hover:shadow-md hover:shadow-zinc-950/[0.04]"
                >
                  <div className="border-b border-zinc-200/80 bg-[#f8fafc] p-3">
                    <div className="aspect-[16/9] w-full">
                      {item.diagram && <ArchDiagram id={item.diagram} compact />}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700">
                      <ShieldCheck className="h-3 w-3" />
                      {item.badge}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-950 transition group-hover:text-[#0066cc]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-500">{item.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.summary}</p>
                    {item.impactHighlight && (
                      <div className="mt-4 flex items-start gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066cc]" />
                        <span>{item.impactHighlight}</span>
                      </div>
                    )}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200/80 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 border-t border-zinc-100 pt-4">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066cc] transition group-hover:translate-x-0.5">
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
        <section id="experience" className="border-b border-zinc-200/80 py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                {t.experienceSection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                {t.experienceSection.title}
              </h2>
              <p className="mt-3 text-base text-zinc-600">{t.experienceSection.subtitle}</p>
            </div>

            <div className="mt-12 grid gap-12 lg:grid-cols-12">
              {/* Career timeline */}
              <div className="space-y-4 lg:col-span-7">
                {t.experienceSection.items.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.period}`}
                    className="rounded-xl border border-zinc-200 bg-white p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[#0066cc]">
                        {exp.period}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">{exp.location}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-zinc-950">{exp.role}</h3>
                    <p className="text-sm text-zinc-500">{exp.company}</p>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-600">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Stack + Education + Key Certs */}
              <div className="space-y-5 lg:col-span-5">
                <div className="rounded-xl border border-zinc-200 bg-white p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    <Terminal className="h-4 w-4 text-zinc-700" />
                    {t.experienceSection.stackTitle}
                  </h3>
                  <div className="space-y-4">
                    {t.experienceSection.stackGroups.map((group) => (
                      <div key={group.title}>
                        <p className="mb-2 text-xs font-semibold text-zinc-900">{group.title}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-700"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-white p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    <GraduationCap className="h-4 w-4 text-zinc-700" />
                    {t.experienceSection.educationTitle}
                  </h3>
                  <p className="text-sm font-semibold text-zinc-950">
                    {t.experienceSection.education.degree}
                  </p>
                  <p className="text-sm text-zinc-600">{t.experienceSection.education.school}</p>
                  <p className="mt-1 font-mono text-xs text-zinc-500">
                    {t.experienceSection.education.period}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-white p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    <Award className="h-4 w-4 text-zinc-700" />
                    {t.experienceSection.certTitle}
                  </h3>
                  <div className="space-y-2.5">
                    {t.experienceSection.certs.map((cert) => (
                      <a
                        key={cert.name}
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-xs transition hover:border-zinc-300 hover:bg-zinc-100"
                      >
                        <div>
                          <p className="font-semibold text-zinc-900">{cert.name}</p>
                          <p className="text-zinc-500">{cert.issuer}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" />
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
      <footer id="contact" className="bg-[#f4f4f6] py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
            {t.contactSection.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
            {t.contactSection.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-600">
            {t.contactSection.subtitle}
          </p>
          <p className="mt-3 font-mono text-xs text-zinc-500">
            {t.contactSection.location} · {t.contactSection.availability}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              <Mail className="h-4 w-4" />
              {t.contactSection.emailCta}
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-6 py-3 text-sm font-medium text-zinc-900 transition hover:border-zinc-400 hover:bg-zinc-50"
            >
              <MessageCircle className="h-4 w-4" />
              {t.contactSection.whatsappCta}
            </a>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}
              {copied ? t.contactSection.copied : t.contactSection.copyEmail}
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 text-zinc-600">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-zinc-200 bg-white p-2.5 transition hover:border-zinc-400 hover:text-zinc-950"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-zinc-200 bg-white p-2.5 transition hover:border-zinc-400 hover:text-zinc-950"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="rounded-lg border border-zinc-200 bg-white p-2.5 transition hover:border-zinc-400 hover:text-zinc-950"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              aria-label="Email"
              className="rounded-lg border border-zinc-200 bg-white p-2.5 transition hover:border-zinc-400 hover:text-zinc-950"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-12 font-mono text-xs text-zinc-400">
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

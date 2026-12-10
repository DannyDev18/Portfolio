/**
 * Portada con narrativa de scroll:
 * 1. Hero fijado: el nombre se abre y se desvanece, la foto viaja al centro y las tecnologías se dispersan.
 * 2. Manifiesto: el párrafo se ilumina palabra por palabra.
 * 3. En qué estoy ahora.
 * 4. Proyectos destacados en un riel horizontal fijado (en móvil, lista normal).
 * 5. Con qué trabajo.
 * 6. Enlaces para seguir explorando.
 * La coreografía vive en home.css; aquí solo se mide el scroll (useScrollProgress).
 */

import React, { CSSProperties, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUpRight, FiAward, FiBookOpen, FiBriefcase, FiChevronRight, FiDownload, FiMapPin } from 'react-icons/fi';
import { useSeo } from '../../hooks';
import { useReducedMotion, useScrollProgress } from '../../hooks/motion';
import { EXPERIENCE, HACKATHONS, PERSONAL_INFO, PROJECTS, SKILL_AREAS, TECH_AREA_LABELS } from '../../constants';
import ProjectCard from '../../components/Projects/ProjectCard';
import ProjectDialog from '../../components/Projects/ProjectDialog';
import { projectLink, useProjectDialog } from '../../components/Projects/useProjectDialog';
import { SplitChars } from '../../components/UI/PageHeader';
import { TechChip } from '../../components/UI/TechStack';
import { techIcon } from '../../components/UI/techIcons';
import profileImage from '../../assets/images/profile1.jpg';
import './home.css';

const featuredProjects = PROJECTS.filter((project) => project.featured);
const freelance = EXPERIENCE.find((item) => item.id === 'freelance');
const bestHackathon = HACKATHONS.find((item) => item.result !== 'Participante');
const thesis = PROJECTS.find((project) => project.id === 'bi-platform');
const [firstName, ...rest] = PERSONAL_INFO.name.split(' ');
const lastName = rest.join(' ');

/** Tecnologías alrededor de la foto (posición relativa a su centro) */
const ORBIT = [
  { name: 'Python', x: '-12.5rem', y: '-8rem' },
  { name: 'React', x: '11rem', y: '-11rem' },
  { name: 'FastAPI', x: '-13rem', y: '5.5rem' },
  { name: 'PostgreSQL', x: '12.5rem', y: '3rem' },
  { name: 'Docker', x: '8rem', y: '12rem' },
];

const MANIFESTO =
  'Construyo software que las empresas usan todos los días: integraciones de sistemas conectados al ERP, facturación electrónica para el SRI, asistentes con IA en WhatsApp y plataformas de datos que convierten la operación en decisiones.';

const style = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Escribe el texto letra a letra (como en la versión anterior del sitio) */
const useTyping = (text: string, speed = 55, delay = 900) => {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? text.length : 0);
  useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return;
    }
    let timer = window.setTimeout(function step() {
      setCount((n) => {
        if (n >= text.length) return n;
        timer = window.setTimeout(step, speed);
        return n + 1;
      });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, speed, delay, reduced]);
  return text.slice(0, count);
};

/* ------------------------------------------------------------------ */

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, 'pin');
  const typed = useTyping(PERSONAL_INFO.title);

  return (
    <section ref={ref} className="hero-pin relative" aria-labelledby="hero-title">
      <div className="hero-stage overflow-hidden">
        <div className="container-page relative grid min-h-[100svh] content-center items-center gap-10 pb-12 pt-28 lg:h-full lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16 lg:py-0">
          {/* Texto */}
          <div className="relative z-10 order-2 text-center lg:order-1 lg:text-left">
            <p className="hero-fade"><span className="inline-block animate-enter text-lg text-ink-soft" style={{ animationDelay: '100ms' }}>
              Hola, soy <span aria-hidden="true">👋</span>
            </span></p>

            <h1 id="hero-title" aria-label={PERSONAL_INFO.name} className="mt-3 font-extrabold leading-[0.95] tracking-[-0.04em] text-ink">
              <span className="hero-line-1 block text-[clamp(2.75rem,7vw,6.25rem)]">
                <SplitChars text={firstName} delay={150} step={40} />
              </span>
              <span className="hero-line-2 block text-[clamp(2.75rem,7vw,6.25rem)] lg:pl-[0.6em]">
                <SplitChars text={lastName} delay={350} step={40} />
              </span>
            </h1>

            <div className="hero-fade">
              <span
                className="mx-auto mt-5 block h-1 w-24 rounded-full bg-accent animate-enter lg:mx-0"
                style={{ animationDelay: '800ms' }}
                aria-hidden="true"
              />

              <p className="mt-6 min-h-[2.2rem] font-mono text-xl text-accent sm:text-2xl" aria-label={PERSONAL_INFO.title}>
                <span aria-hidden="true">{typed}</span>
                <span className="ml-0.5 inline-block w-[0.55ch] animate-blink bg-accent" aria-hidden="true">
                  &nbsp;
                </span>
              </p>

              <p
                className="mx-auto mt-4 max-w-xl animate-enter text-base text-ink-soft sm:text-lg lg:mx-0"
                style={{ animationDelay: '500ms' }}
              >
                {PERSONAL_INFO.bio}
              </p>

              <p
                className="mt-5 flex animate-enter flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-ink-muted lg:justify-start"
                style={{ animationDelay: '600ms' }}
              >
                <span className="inline-flex items-center gap-2 font-medium text-ink-soft">
                  <span className="h-2 w-2 rounded-full bg-[rgb(var(--status))] animate-soft-pulse" aria-hidden="true" />
                  Disponible para empleo y freelance
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiMapPin aria-hidden="true" /> {PERSONAL_INFO.location}
                </span>
              </p>

              <div
                className="mt-8 flex animate-enter flex-wrap items-center justify-center gap-3 lg:justify-start"
                style={{ animationDelay: '700ms' }}
              >
                <Link to="/projects" className="btn-primary group px-7 py-3 text-[15px]">
                  Ver mis proyectos
                  <FiChevronRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a href={PERSONAL_INFO.resume} download={PERSONAL_INFO.resumeFilename} className="btn-secondary px-7 py-3 text-[15px]">
                  <FiDownload aria-hidden="true" /> Descargar CV
                </a>
                <span className="flex gap-2">
                  {[
                    { href: PERSONAL_INFO.social.github, label: 'GitHub', Icon: FaGithub },
                    { href: PERSONAL_INFO.social.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
                  ].map(({ href, label, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-11 w-11 place-items-center rounded-xl border border-line text-ink-soft transition-[color,border-color,transform] duration-300 hover:-translate-y-1 hover:rotate-6 hover:border-accent/50 hover:text-accent"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ))}
                </span>
              </div>
            </div>
          </div>

          {/* Foto (por encima del nombre: el texto nunca la tapa) */}
          <div className="relative z-20 order-1 mx-auto lg:order-2">
            <div className="hero-figure relative">
              {/* El brillo se desvanece con el scroll (exterior) y aparece al cargar (interior) */}
              <div className="hero-glow absolute -inset-5" aria-hidden="true">
                <div className="h-full w-full animate-fade rounded-[2rem] bg-accent/25 blur-2xl" />
              </div>
              <img
                src={profileImage}
                alt={`Fotografía de ${PERSONAL_INFO.name}`}
                width={352}
                height={352}
                decoding="async"
                className="relative h-52 w-52 rounded-3xl border-4 border-ink/10 object-cover animate-photo-in sm:h-64 sm:w-64 lg:h-[22rem] lg:w-[22rem]"
              />
              <ul className="hero-orbit pointer-events-none absolute left-1/2 top-1/2 hidden lg:block" aria-hidden="true">
                {ORBIT.map(({ name, x, y }, i) => {
                  const Icon = techIcon(name);
                  return (
                    <li key={name} className="absolute" style={style({ '--x': x, '--y': y })}>
                      <span
                        className="chip-area animate-enter whitespace-nowrap bg-surface px-3 py-1.5 text-sm text-ink"
                        style={{ animationDelay: `${900 + i * 90}ms` }}
                      >
                        {Icon && <Icon className="h-3.5 w-3.5 text-accent" />}
                        {name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <p
            className="hero-scroll-hint pointer-events-none absolute inset-x-0 bottom-8 hidden flex-col items-center gap-2 text-sm text-ink-muted lg:flex"
            aria-hidden="true"
          >
            Desliza para explorar
            <span className="relative h-9 w-5 rounded-full border-2 border-current">
              <span className="absolute left-1/2 top-1.5 h-2 w-1 -translate-x-1/2 animate-bounce rounded-full bg-current" />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */

const Manifesto: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, 'pin');
  const words = MANIFESTO.split(' ');

  return (
    <section ref={ref} className="manifesto-pin relative" aria-label="Qué hago">
      <div className="manifesto-stage">
        <p className="container-page max-w-5xl py-20 text-[clamp(1.5rem,3vw,2.6rem)] font-semibold leading-[1.2] tracking-tight">
          {words.map((word, i) => (
            <React.Fragment key={i}>
              <span className="manifesto-word" style={style({ '--i': (i / words.length).toFixed(3) })}>
                {word}
              </span>{' '}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */

const NOW = [
  freelance && {
    icon: FiBriefcase,
    title: 'Freelance desde 2025',
    text: `${freelance.projectIds.length} sistemas para empresas: integraciones con ERP, facturación SRI, asistentes con IA y web.`,
    link: { to: '/about', label: 'Ver experiencia' },
  },
  thesis && {
    icon: FiBookOpen,
    title: 'Tesis en curso',
    text: 'Plataforma de BI con Machine Learning para empresas con varias sucursales.',
    link: { to: projectLink(thesis.id), label: 'Ver la plataforma' },
  },
  bestHackathon && {
    icon: FiAward,
    title: `${bestHackathon.result} en ${bestHackathon.event}`,
    text: `${bestHackathon.role} de CleanIQ, un cotizador con IA para empresas de limpieza.`,
    link: { to: '/hackathons', label: 'Ver hackatones' },
  },
].filter(Boolean) as { icon: typeof FiAward; title: string; text: string; link: { to: string; label: string } }[];

const Now: React.FC = () => (
  <section className="container-page py-16" aria-labelledby="now-title">
    <h2 id="now-title" className="section-title" data-reveal="">
      En qué estoy ahora
    </h2>
    <ul className="mt-8 grid gap-5 md:grid-cols-3">
      {NOW.map(({ icon: Icon, title, text, link }, i) => (
        <li
          key={title}
          data-reveal=""
          style={style({ '--delay': `${i * 110}ms` })}
          className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-glow"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-5 text-lg font-bold leading-snug">{title}</p>
          <p className="mt-2 flex-1 text-sm text-ink-soft">{text}</p>
          <Link to={link.to} className="link mt-4 inline-flex items-center gap-1 text-sm">
            {link.label}
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

/* ------------------------------------------------------------------ */

const ProjectsRail: React.FC<{ onOpen: ReturnType<typeof useProjectDialog>['open'] }> = ({ onOpen }) => {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  useScrollProgress(ref, 'pin');

  // En escritorio la sección mide lo necesario para recorrer el riel en horizontal
  useEffect(() => {
    const section = ref.current;
    const track = trackRef.current;
    if (!section || !track || typeof window.matchMedia !== 'function') return;
    const wide = window.matchMedia('(min-width: 1024px)');
    const measure = () => {
      const animate = wide.matches && document.documentElement.classList.contains('motion-ok');
      if (!animate) {
        section.style.height = '';
        section.style.removeProperty('--dist');
        return;
      }
      const dist = Math.max(0, track.scrollWidth - window.innerWidth + 48);
      section.style.setProperty('--dist', `${dist}px`);
      section.style.height = `${window.innerHeight + dist}px`;
    };
    measure();
    window.addEventListener('resize', measure);
    wide.addEventListener?.('change', measure);
    return () => {
      window.removeEventListener('resize', measure);
      wide.removeEventListener?.('change', measure);
    };
  }, []);

  return (
    <section ref={ref} className="relative" aria-labelledby="featured-title">
      <div className="rail-stage py-16">
        <div className="container-page flex flex-wrap items-end justify-between gap-4" data-reveal="">
          <div>
            <h2 id="featured-title" className="section-title">
              Proyectos seleccionados
            </h2>
            <p className="mt-2 max-w-lg text-ink-soft">Sistemas en producción para clientes y los proyectos académicos más completos.</p>
          </div>
          <Link to="/projects" className="btn-secondary">
            Ver los {PROJECTS.length} proyectos
          </Link>
        </div>

        <ul ref={trackRef} className="rail-track container-page mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <li key={project.id} data-reveal="" style={style({ '--delay': `${(index % 3) * 90}ms` })}>
              <ProjectCard project={project} onOpen={onOpen} eager={index < 3} />
            </li>
          ))}
        </ul>

        <div className="rail-bar container-page mt-8 hidden" aria-hidden="true">
          <div className="h-0.5 overflow-hidden rounded-full bg-line">
            <div className="rail-progress h-full origin-left rounded-full bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */

const Skills: React.FC = () => (
  <section className="container-page py-16" aria-labelledby="skills-title">
    <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="">
      <div>
        <h2 id="skills-title" className="section-title">
          Con qué trabajo
        </h2>
        <p className="mt-2 max-w-lg text-ink-soft">Lo que uso a diario, agrupado por el tipo de problema que resuelve.</p>
      </div>
      <Link to="/about" className="link text-sm">
        Experiencia y formación
      </Link>
    </div>

    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {SKILL_AREAS.map((group, i) => (
        <li
          key={group.area}
          data-reveal=""
          style={style({ '--delay': `${(i % 4) * 70}ms` })}
          className={`rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-glow ${
            i < 2 ? 'lg:col-span-2' : ''
          }`}
        >
          <p className="flex items-center gap-2 font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {TECH_AREA_LABELS[group.area]}
          </p>
          <p className="mt-2 text-sm text-ink-soft">{group.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {group.skills.map((skill) => (
              <li key={skill}>
                <TechChip name={skill} />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
);

/* ------------------------------------------------------------------ */

const EXPLORE = [
  { to: '/about', label: 'Sobre mí', hint: 'Experiencia, formación y habilidades' },
  { to: '/hackathons', label: 'Hackatones', hint: 'Productos hechos en pocos días' },
  { to: '/certifications', label: 'Certificaciones', hint: 'Cursos con certificado' },
  { to: '/contact', label: 'Contacto', hint: 'WhatsApp, LinkedIn y CV' },
];

const Explore: React.FC = () => (
  <nav className="container-page pt-8" aria-label="Seguir explorando">
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {EXPLORE.map((item, i) => (
        <li key={item.to} data-reveal="" style={style({ '--delay': `${i * 70}ms` })}>
          <Link
            to={item.to}
            className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-surface p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="text-xl font-bold tracking-tight transition-colors group-hover:text-accent">{item.label}</span>
              <FiArrowUpRight
                className="h-5 w-5 flex-none text-ink-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </span>
            <span className="text-sm text-ink-muted">{item.hint}</span>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

/* ------------------------------------------------------------------ */

const Home: React.FC = () => {
  useSeo('/');
  const { selected, open, close } = useProjectDialog();

  return (
    <div className="-mt-[4.25rem]">
      <Hero />
      <Manifesto />
      <Now />
      <ProjectsRail onOpen={open} />
      <Skills />
      <Explore />
      <ProjectDialog project={selected} onClose={close} />
    </div>
  );
};

export default Home;

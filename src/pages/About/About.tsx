/**
 * Página "Sobre mí": presentación, habilidades curadas por área, experiencia y formación
 */

import React, { CSSProperties } from 'react';
import { Link } from 'react-router';
import { FiArrowUpRight, FiAward, FiBookOpen, FiBriefcase, FiDownload, FiMapPin } from 'react-icons/fi';
import { useSeo } from '../../hooks';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, HACKATHONS, PERSONAL_INFO, PROJECTS, SKILL_AREAS, TECH_AREA_LABELS } from '../../constants';
import { dateSortKey, formatDate } from '../../utils';
import PageHeader from '../../components/UI/PageHeader';
import { areaColor } from '../../components/UI/TechStack';
import { techIcon } from '../../components/UI/techIcons';
import { projectLink } from '../../components/Projects/useProjectDialog';
import profileImage from '../../assets/images/profile1.jpg';

/** Cuántos proyectos y hackatones usan cada tecnología */
const usage = new Map<string, number>();
[...PROJECTS.map((p) => p.technologies), ...HACKATHONS.map((h) => h.project.technologies)].forEach((list) =>
  new Set(list).forEach((tech) => usage.set(tech, (usage.get(tech) ?? 0) + 1)),
);

const projectTitle = new Map(PROJECTS.map((project) => [project.id, project.title]));
const certifications = [...CERTIFICATIONS].sort((a, b) => dateSortKey(b.issuedDate) - dateSortKey(a.issuedDate));
const education = EDUCATION[0];

const EXPERIENCE_COLORS = ['var(--accent)', 'var(--area-backend)', 'var(--area-data)'];
const WAYS_OF_WORKING = ['Scrum', 'Git y GitHub', 'Pruebas automatizadas', 'Documentación técnica'];

const style = (vars: Record<string, string | number>) => vars as CSSProperties;

const SectionTitle: React.FC<{ id: string; title: string; description?: string }> = ({ id, title, description }) => (
  <div className="mb-10" data-reveal="">
    <h2 id={id} className="section-title">
      {title}
    </h2>
    {description && <p className="mt-2 max-w-2xl text-ink-soft">{description}</p>}
  </div>
);

const About: React.FC = () => {
  useSeo('/about');

  return (
    <div>
      <PageHeader title="Sobre mí" />

      {/* Presentación */}
      <section className="container-page grid gap-12 lg:grid-cols-[1fr_20rem]">
        <div className="max-w-2xl space-y-5 text-ink-soft" data-reveal="">
          <p className="text-xl font-semibold leading-snug text-ink sm:text-2xl">
            Soy {PERSONAL_INFO.name}, desarrollador de Ambato, Ecuador. Trabajo de punta a punta: base de datos, API,
            interfaz y despliegue, y cada vez más la parte de datos.
          </p>
          <p className="text-base sm:text-lg">
            Desde 2025 desarrollo proyectos freelance para empresas: sistemas que operan a diario, como integraciones de
            procesos conectados al ERP, generación de comprobantes electrónicos para el SRI y asistentes con IA en
            WhatsApp conectados al catálogo real.
          </p>
          <p className="text-base sm:text-lg">
            Estoy terminando Ingeniería en Tecnologías de la Información en la Universidad Técnica de Ambato. Mi tesis es
            una{' '}
            <Link to={projectLink('bi-platform')} className="link">
              plataforma de Business Intelligence con Machine Learning
            </Link>{' '}
            para empresas con varias sucursales.
          </p>
        </div>

        <aside className="self-start lg:sticky lg:top-24" data-reveal="right">
          <div className="group relative">
            <span className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border border-accent/40 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4" aria-hidden="true" />
            <img
              src={profileImage}
              alt={`Fotografía de ${PERSONAL_INFO.name}`}
              className="relative aspect-[4/5] w-full rounded-3xl object-cover"
              loading="lazy"
            />
          </div>
          <dl className="mt-8 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <FiMapPin className="flex-none text-accent" aria-hidden="true" />
              <dt className="sr-only">Ubicación</dt>
              <dd>{PERSONAL_INFO.location}</dd>
            </div>
            <div className="flex items-center gap-3">
              <FiBriefcase className="flex-none text-accent" aria-hidden="true" />
              <dt className="sr-only">Trabajo actual</dt>
              <dd>Desarrollador freelance</dd>
            </div>
            <div className="flex items-center gap-3">
              <FiBookOpen className="flex-none text-accent" aria-hidden="true" />
              <dt className="sr-only">Estudios</dt>
              <dd>{education.degree} (en titulación)</dd>
            </div>
          </dl>
          <a href={PERSONAL_INFO.resume} download={PERSONAL_INFO.resumeFilename} className="btn-primary mt-6 w-full">
            <FiDownload aria-hidden="true" /> Descargar CV
          </a>
        </aside>
      </section>

      {/* Habilidades */}
      <section className="container-page mt-28" aria-labelledby="skills-title">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4" data-reveal="">
          <div>
            <h2 id="skills-title" className="section-title">
              Habilidades
            </h2>
            <p className="mt-2 max-w-2xl text-ink-soft">
              Stack principal organizado por especialidad. Haz clic en cualquier tecnología para ver los proyectos donde la uso.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            {SKILL_AREAS.length} áreas · {SKILL_AREAS.reduce((acc, g) => acc + g.skills.length, 0)} tecnologías
          </span>
        </div>

        <ol className="divide-y divide-line border-y border-line">
          {SKILL_AREAS.map((group, i) => {
            const indexLabel = String(i + 1).padStart(2, '0');
            return (
              <li
                key={group.area}
                data-reveal=""
                style={style({ '--delay': `${(i % 4) * 50}ms` })}
                className="group grid gap-6 py-7 transition-colors md:grid-cols-[17rem_1fr] md:items-start lg:grid-cols-[20rem_1fr] lg:gap-10"
              >
                <div className="flex items-baseline gap-3.5">
                  <span
                    className="font-mono text-xs font-semibold tracking-wider text-accent"
                    aria-hidden="true"
                  >
                    {indexLabel}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-ink">
                      {TECH_AREA_LABELS[group.area]}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{group.summary}</p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => {
                    const Icon = techIcon(skill);
                    const uses = usage.get(skill) ?? 0;
                    return (
                      <li key={skill}>
                        <Link
                          to={`/projects?tech=${encodeURIComponent(skill)}`}
                          title={
                            uses
                              ? `Ver ${uses} ${uses === 1 ? 'proyecto' : 'proyectos'} con ${skill}`
                              : `Buscar proyectos con ${skill}`
                          }
                          className="group/skill inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-[border-color,background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-glow"
                        >
                          <span className="grid h-6 w-6 flex-none place-items-center rounded-md bg-accent-soft text-accent transition-transform duration-200 group-hover/skill:scale-105">
                            {Icon ? (
                              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: areaColor(group.area) }}
                              />
                            )}
                          </span>
                          <span>{skill}</span>
                          {uses > 0 && (
                            <span className="ml-0.5 rounded-md bg-raised px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink-muted transition-colors group-hover/skill:bg-accent-soft group-hover/skill:text-accent">
                              {uses}
                              <span className="sr-only"> {uses === 1 ? 'proyecto' : 'proyectos'}</span>
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-ink-soft" data-reveal="">
          <span className="mr-1 font-mono text-xs uppercase tracking-wider text-ink-muted">Forma de trabajo:</span>
          {WAYS_OF_WORKING.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Experiencia */}
      <section className="container-page mt-28" aria-labelledby="experience-title">
        <SectionTitle id="experience-title" title="Experiencia" />
        <ol className="space-y-5">
          {EXPERIENCE.map((item, i) => (
            <li
              key={item.id}
              data-reveal="left"
              style={style({ '--delay': `${i * 90}ms`, '--c': EXPERIENCE_COLORS[i % EXPERIENCE_COLORS.length] })}
              className="relative grid gap-4 overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-glow sm:p-8 md:grid-cols-[12rem_1fr]"
            >
              <span className="absolute inset-y-0 left-0 w-1.5" style={{ backgroundColor: 'rgb(var(--c))' }} aria-hidden="true" />
              <p className="text-base font-semibold text-accent">
                {item.period}
              </p>
              <div>
                <h3 className="text-lg font-bold">{item.role}</h3>
                <p className="text-sm text-ink-muted">{item.organization}</p>
                <p className="mt-3 max-w-2xl text-ink-soft">{item.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                  {item.projectIds
                    .filter((id) => projectTitle.has(id))
                    .map((id) => (
                      <li key={id}>
                        <Link
                          to={projectLink(id)}
                          className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-ink-soft transition-colors hover:border-accent hover:text-accent"
                        >
                          {projectTitle.get(id)} <FiArrowUpRight aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Formación */}
      <section className="container-page mt-28" aria-labelledby="education-title">
        <SectionTitle id="education-title" title="Formación" />
        <div className="grid items-start gap-5 lg:grid-cols-[1.3fr_1fr]">
          {EDUCATION.map((item) => (
            <article key={item.id} className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8" data-reveal="">
              <span className="absolute inset-y-0 left-0 w-1 bg-accent" aria-hidden="true" />
              <p className="text-sm font-medium text-accent">{item.period}</p>
              <h3 className="mt-2 text-xl font-bold">{item.degree}</h3>
              <p className="text-ink-soft">{item.institution}</p>
              <p className="mt-4 text-ink-soft">{item.status}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Materias principales">
                {item.subjects.map((subject) => (
                  <li key={subject} className="chip">
                    {subject}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <article className="rounded-2xl border border-line bg-surface p-6 sm:p-8" data-reveal="" style={style({ '--delay': '120ms' })}>
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <FiAward className="text-accent" aria-hidden="true" /> Certificaciones
            </h3>
            <ul className="mt-4 divide-y divide-line text-sm">
              {certifications.map((cert) => (
                <li key={cert.id} className="flex items-center gap-4 py-3 first:pt-0">
                  <img src={cert.image} alt="" className="h-10 w-16 flex-none rounded-md object-cover ring-1 ring-line" loading="lazy" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-ink">{cert.title}</span>
                    <span className="block text-ink-muted">{cert.issuer}</span>
                  </span>
                  <time dateTime={cert.issuedDate} className="whitespace-nowrap text-ink-muted">
                    {formatDate(cert.issuedDate)}
                  </time>
                </li>
              ))}
            </ul>
            <Link to="/certifications" className="link mt-4 inline-flex items-center gap-1 text-sm">
              Ver certificados <FiArrowUpRight aria-hidden="true" />
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
};

export default About;

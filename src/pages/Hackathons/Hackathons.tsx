/**
 * Página de hackatones: concursos en los que he participado y lo que construimos
 */

import React, { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import {
  FiAward,
  FiCalendar,
  FiCheck,
  FiChevronDown,
  FiExternalLink,
  FiMapPin,
  FiUser,
  FiUsers,
} from 'react-icons/fi';
import { useSeo } from '../../hooks';
import { HACKATHONS } from '../../constants';
import { Hackathon } from '../../types';
import { dateSortKey, formatDate } from '../../utils';
import PageHeader from '../../components/UI/PageHeader';
import { TechChip } from '../../components/UI/TechStack';

const MAX_VISIBLE_TECHS = 6;

const sortedHackathons = [...HACKATHONS].sort((a, b) => dateSortKey(b.date) - dateSortKey(a.date));

const isRanked = (hackathon: Hackathon) => hackathon.result !== 'Participante';

const bestResult = sortedHackathons.find(isRanked)?.result;

interface HackathonEntryProps {
  hackathon: Hackathon;
  index: number;
}

const HackathonEntry: React.FC<HackathonEntryProps> = ({ hackathon, index }) => {
  const { project } = hackathon;
  const ranked = isRanked(hackathon);
  const reversed = index % 2 === 1;
  const [showAllTech, setShowAllTech] = useState(false);

  const hiddenTechCount = Math.max(0, project.technologies.length - MAX_VISIBLE_TECHS);
  const visibleTechs = showAllTech ? project.technologies : project.technologies.slice(0, MAX_VISIBLE_TECHS);

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div
        data-reveal={reversed ? 'right' : 'left'}
        className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}
      >
        <div
          className={`group relative overflow-hidden rounded-3xl border bg-surface shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-raised ${
            ranked ? 'border-accent/50 shadow-glow' : 'border-line'
          }`}
        >
          <img
            src={project.image}
            alt=""
            width={1280}
            height={800}
            loading={index === 0 ? 'eager' : 'lazy'}
            className="aspect-[16/10] w-full rounded-3xl object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />

          <span
            className={
              ranked
                ? 'absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-sm font-bold text-accent-contrast'
                : 'absolute left-4 top-4 inline-flex items-center rounded-full border border-line/80 bg-surface/90 px-3 py-1 text-xs font-medium text-ink-soft shadow-card backdrop-blur-sm'
            }
          >
            {ranked && <FiAward className="h-4 w-4 flex-none" aria-hidden="true" />}
            {hackathon.result}
          </span>
        </div>
      </div>

      <div
        data-reveal=""
        className={`min-w-0 lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}
      >
        <p className="text-sm font-medium text-accent">{hackathon.event}</p>

        <h2 className="mt-2 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
          {project.title}
        </h2>

        <p className="mt-3 text-base text-ink-soft">{hackathon.summary}</p>

        <ul className="mt-5 space-y-2.5" aria-label="Puntos clave">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ink-soft">
              <span
                className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-accent-soft text-accent"
                aria-hidden="true"
              >
                <FiCheck className="h-3 w-3" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <ul
          className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-ink-muted"
          aria-label="Detalles del evento"
        >
          <li className="inline-flex items-center gap-1.5">
            <FiCalendar className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
            <time dateTime={hackathon.date}>{formatDate(hackathon.date)}</time>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <FiMapPin className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
            <span>{hackathon.location}</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <FiUser className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
            <span>{hackathon.role}</span>
          </li>
          {hackathon.teamSize && (
            <li className="inline-flex items-center gap-1.5">
              <FiUsers className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
              <span>{hackathon.teamSize} personas</span>
            </li>
          )}
        </ul>

        <ul className="mt-5 flex flex-wrap items-center gap-1.5" aria-label="Tecnologías">
          {visibleTechs.map((tech) => (
            <li key={tech}>
              <TechChip name={tech} />
            </li>
          ))}
          {hiddenTechCount > 0 && (
            <li>
              <button
                type="button"
                onClick={() => setShowAllTech((prev) => !prev)}
                aria-expanded={showAllTech}
                aria-label={
                  showAllTech
                    ? 'Mostrar menos tecnologías'
                    : `Mostrar ${hiddenTechCount} tecnologías más`
                }
                className="chip cursor-pointer transition-colors hover:border-ink/40 hover:text-ink"
              >
                {showAllTech ? 'Ver menos' : `+${hiddenTechCount}`}
              </button>
            </li>
          )}
        </ul>

        <details className="group mt-5">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
            <FiChevronDown
              className="h-4 w-4 flex-none transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
            Más sobre el proyecto
          </summary>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{project.description}</p>
        </details>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-6 flex flex-wrap gap-2.5">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <FiExternalLink aria-hidden="true" /> Abrir demo
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <FaGithub aria-hidden="true" /> Ver código
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

const Hackathons: React.FC = () => {
  useSeo('/hackathons');

  return (
    <div>
      <PageHeader
        title="Hackatones"
        description="Productos funcionales construidos en equipo y en pocos días."
        aside={
          <div className="flex flex-wrap items-stretch gap-3">
            <div className="rounded-2xl border border-line bg-surface px-4 py-3 shadow-card">
              <p className="font-display text-2xl font-bold leading-none tracking-tight text-ink sm:text-3xl">
                {HACKATHONS.length}
              </p>
              <p className="mt-1 text-xs text-ink-muted">hackatones</p>
            </div>
            {bestResult && (
              <div className="rounded-2xl border border-accent/40 bg-accent-soft px-4 py-3 text-accent">
                <p className="inline-flex items-center gap-1.5 font-display text-2xl font-bold leading-none tracking-tight sm:text-3xl">
                  <FiAward className="h-5 w-5 flex-none" aria-hidden="true" />
                  {bestResult}
                </p>
                <p className="mt-1 text-xs text-accent/80">mejor resultado</p>
              </div>
            )}
          </div>
        }
      />

      <section className="container-page space-y-16 lg:space-y-24" aria-label="Hackatones">
        {sortedHackathons.map((hackathon, index) => (
          <HackathonEntry key={hackathon.id} hackathon={hackathon} index={index} />
        ))}
      </section>
    </div>
  );
};

export default Hackathons;

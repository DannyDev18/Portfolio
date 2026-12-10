/**
 * Tarjeta de proyecto con acento de color por categoría. Toda la tarjeta abre
 * el panel de detalle; los enlaces de demo y código quedan por encima.
 */

import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight, FiExternalLink, FiLock } from 'react-icons/fi';
import { PROJECT_CATEGORY_LABELS, PROJECT_CONTEXT_LABELS } from '../../constants';
import { Project, ProjectCategory, TechArea } from '../../types';
import { formatDate } from '../../utils';
import { TechChip, areaColor, areaStyle } from '../UI/TechStack';

const MAX_TAGS = 3;

export const CATEGORY_AREA: Record<ProjectCategory, TechArea> = {
  web: 'frontend',
  backend: 'backend',
  ai: 'ml',
  desktop: 'desktop',
  game: 'game',
};

export const ContextBadge: React.FC<{ project: Project }> = ({ project }) =>
  project.context ? (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        project.context === 'freelance'
          ? 'bg-accent-soft text-accent'
          : 'bg-surface/90 text-ink-soft ring-1 ring-inset ring-line backdrop-blur-sm'
      }`}
    >
      {PROJECT_CONTEXT_LABELS[project.context]}
    </span>
  ) : null;

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  /** Carga inmediata de la imagen (para las primeras tarjetas visibles) */
  eager?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpen, eager = false }) => {
  const area = CATEGORY_AREA[project.category];
  const extraTags = project.tags.length - MAX_TAGS;

  return (
    <article
      style={areaStyle(area)}
      className="card group relative flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-raised"
    >
      <div className="p-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-raised">
          <img
            src={project.image}
            alt=""
            width={1280}
            height={800}
            loading={eager ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {project.context && (
            <div className="pointer-events-none absolute left-3 top-3">
              <ContextBadge project={project} />
            </div>
          )}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-1 w-[30%] transition-[width] duration-300 ease-out group-hover:w-full"
            style={{ backgroundColor: areaColor(area) }}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: areaColor(area) }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: areaColor(area) }} aria-hidden="true" />
            {PROJECT_CATEGORY_LABELS[project.category]}
          </span>
          <time dateTime={project.completedDate} className="text-ink-muted">
            {formatDate(project.completedDate)}
          </time>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="text-left transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent focus-visible:outline-none"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm text-ink-soft">{project.shortDescription}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tecnologías principales">
          {project.tags.slice(0, MAX_TAGS).map((tag) => (
            <li key={tag}>
              <TechChip name={tag} />
            </li>
          ))}
          {extraTags > 0 && <li className="chip text-ink-muted">+{extraTags}</li>}
        </ul>

        <div className="mt-auto pt-4">
          <div className="flex items-center gap-3 border-t border-line/70 pt-3.5 text-sm">
            <span className="inline-flex items-center gap-1 font-medium text-accent">
              Ver detalles
              <FiArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="ml-auto flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-ink"
                >
                  <FiExternalLink aria-hidden="true" /> Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-ink"
                >
                  <FaGithub aria-hidden="true" /> Código
                </a>
              )}
              {project.isPrivate && !project.githubUrl && (
                <span className="inline-flex items-center gap-1 text-ink-muted" title="Código privado del cliente">
                  <FiLock aria-hidden="true" /> Privado
                </span>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Anillo de foco visible para toda la tarjeta cuando el botón del título tiene foco */}
      <span
        className="pointer-events-none absolute inset-0 rounded-3xl ring-2 ring-accent opacity-0 group-has-[:focus-visible]:opacity-100"
        aria-hidden="true"
      />
    </article>
  );
};

export default ProjectCard;

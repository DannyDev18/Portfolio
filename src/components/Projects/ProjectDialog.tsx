/**
 * Panel con el detalle completo de un proyecto (usa <dialog> nativo:
 * atrapa el foco, se cierra con Escape y devuelve el foco al elemento anterior).
 */

import React, { useEffect, useRef } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiCheck, FiExternalLink, FiLock, FiX } from 'react-icons/fi';
import { PROJECT_CATEGORY_LABELS } from '../../constants';
import { Project } from '../../types';
import { formatDate } from '../../utils';
import TechStack, { areaColor } from '../UI/TechStack';
import { CATEGORY_AREA, ContextBadge } from './ProjectCard';

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectDialog: React.FC<ProjectDialogProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', ''); // jsdom no implementa showModal
    }
    dialog.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    // No se llama a dialog.close() aquí: dispararía onClose y borraría el proyecto de la URL.
    // Al cerrar, el componente devuelve null y el <dialog> sale del DOM.
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  const area = CATEGORY_AREA[project.category];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      aria-labelledby="project-dialog-title"
      style={{ borderTopColor: areaColor(area) }}
      className="m-auto max-h-[92vh] w-[min(52rem,calc(100vw-1.5rem))] overflow-y-auto rounded-3xl border border-t-4 border-line bg-surface p-0 text-ink shadow-dialog animate-dialog-in"
    >
      <div className="relative overflow-hidden bg-raised">
        <img src={project.image} alt="" width={1280} height={560} className="aspect-[16/7] w-full object-cover" />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface via-surface/60 to-transparent"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-card backdrop-blur-sm transition-colors hover:bg-surface"
        >
          <FiX className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-6 p-5 pt-2 sm:p-8 sm:pt-3">
        <header>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <ContextBadge project={project} />
            <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: areaColor(area) }}>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: areaColor(area) }} aria-hidden="true" />
              {PROJECT_CATEGORY_LABELS[project.category]}
            </span>
            <time dateTime={project.completedDate} className="text-ink-muted">
              {formatDate(project.completedDate)}
            </time>
          </div>
          <h2 id="project-dialog-title" className="mt-2.5 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {project.title}
          </h2>
          {project.role && (
            <p className="mt-2 text-sm text-ink-soft">
              <span className="font-medium text-ink">Mi rol:</span> {project.role}
            </p>
          )}
        </header>

        <p className="text-[15px] text-ink-soft">{project.description}</p>

        {project.features && project.features.length > 0 && (
          <section>
            <h3 className="font-display text-base font-bold">Qué incluye</h3>
            <ul className="mt-3 grid gap-x-8 gap-y-2 text-sm text-ink-soft md:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <FiCheck className="mt-1 h-4 w-4 flex-none" style={{ color: areaColor(area) }} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h3 className="font-display text-base font-bold">Tecnologías</h3>
          <TechStack technologies={project.technologies} className="mt-3" />
        </section>

        <footer className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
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
          {project.isPrivate && !project.githubUrl && (
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-raised/60 px-4 py-2 text-sm text-ink-muted">
              <FiLock aria-hidden="true" />
              {project.context === 'freelance'
                ? 'El código es privado porque pertenece al cliente.'
                : 'El repositorio es privado.'}
            </p>
          )}
        </footer>
      </div>
    </dialog>
  );
};

export default ProjectDialog;

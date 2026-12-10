/**
 * Página de proyectos: búsqueda, filtros por categoría, tipo y tecnología,
 * ordenamiento, vista en cuadrícula o lista y panel de detalle.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { FaGithub } from 'react-icons/fa';
import {
  FiArrowUpRight,
  FiExternalLink,
  FiGrid,
  FiList,
  FiLock,
  FiSearch,
  FiSliders,
  FiStar,
  FiX,
} from 'react-icons/fi';
import { useSeo } from '../../hooks';
import { PROJECT_CATEGORY_LABELS, PROJECT_CONTEXT_LABELS, PROJECTS } from '../../constants';
import { Project, ProjectCategory, ProjectContext } from '../../types';
import { dateSortKey, formatDate } from '../../utils';
import PageHeader from '../../components/UI/PageHeader';
import { TechChip, areaColor, areaOf, areaStyle } from '../../components/UI/TechStack';
import { techIcon } from '../../components/UI/techIcons';
import ProjectCard, { CATEGORY_AREA, ContextBadge } from '../../components/Projects/ProjectCard';
import ProjectDialog from '../../components/Projects/ProjectDialog';
import { useProjectDialog } from '../../components/Projects/useProjectDialog';

type CategoryFilter = ProjectCategory | 'all';
type ContextFilter = ProjectContext | 'all';
type SortMode = 'featured' | 'recent';
type ViewMode = 'grid' | 'list';

const byRecent = (a: Project, b: Project) => dateSortKey(b.completedDate) - dateSortKey(a.completedDate);
const byFeatured = (a: Project, b: Project) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || byRecent(a, b);

const freelanceCount = PROJECTS.filter((p) => p.context === 'freelance').length;

const categoryCounts = PROJECTS.reduce<Record<string, number>>((acc, project) => {
  acc[project.category] = (acc[project.category] ?? 0) + 1;
  return acc;
}, {});

const categories = (Object.keys(PROJECT_CATEGORY_LABELS) as ProjectCategory[]).filter((key) => categoryCounts[key]);

const contextOptions: { value: ContextFilter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  ...(Object.keys(PROJECT_CONTEXT_LABELS) as ProjectContext[]).map((key) => ({
    value: key,
    label: PROJECT_CONTEXT_LABELS[key],
  })),
];

const TOP_TECHNOLOGIES: string[] = (() => {
  const counts = new Map<string, number>();
  PROJECTS.forEach((project) => {
    new Set(project.technologies).forEach((tech) => {
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    });
  });
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10)
    .map(([name]) => name);
})();

const matchesSearch = (project: Project, term: string) =>
  !term ||
  [project.title, project.shortDescription, project.description, ...project.tags, ...project.technologies].some((text) =>
    text.toLowerCase().includes(term),
  );

/** Fila compacta para el modo lista */
const ProjectListRow: React.FC<{ project: Project; onOpen: (project: Project) => void }> = ({ project, onOpen }) => {
  const area = CATEGORY_AREA[project.category];
  return (
    <article
      style={areaStyle(area)}
      className="group relative flex flex-col gap-5 rounded-2xl border border-line bg-surface p-4 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-raised sm:flex-row sm:items-center sm:p-5"
    >
      <div className="relative aspect-[16/10] w-full flex-none overflow-hidden rounded-xl bg-raised sm:w-52 md:w-60">
        <img
          src={project.image}
          alt=""
          width={640}
          height={400}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {project.context && (
          <div className="pointer-events-none absolute left-2.5 top-2.5">
            <ContextBadge project={project} />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: areaColor(area) }}>
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: areaColor(area) }} aria-hidden="true" />
            {PROJECT_CATEGORY_LABELS[project.category]}
          </span>
          <span className="text-ink-muted" aria-hidden="true">·</span>
          <time dateTime={project.completedDate} className="text-ink-muted">
            {formatDate(project.completedDate)}
          </time>
          {project.featured && (
            <>
              <span className="text-ink-muted" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-accent">
                <FiStar className="h-3 w-3" aria-hidden="true" /> Destacado
              </span>
            </>
          )}
        </div>

        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug tracking-tight sm:text-xl">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="text-left transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent focus-visible:outline-none"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm text-ink-soft">{project.shortDescription}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías principales">
            {project.tags.slice(0, 4).map((tag) => (
              <li key={tag}>
                <TechChip name={tag} />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 text-sm">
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
              <span className="inline-flex items-center gap-1 text-xs text-ink-muted" title="Código privado del cliente">
                <FiLock aria-hidden="true" /> Privado
              </span>
            )}
            <span className="inline-flex items-center gap-1 font-medium text-accent">
              Detalles
              <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects: React.FC = () => {
  useSeo('/projects');
  const { selected, open, close } = useProjectDialog();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTech = searchParams.get('tech');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [context, setContext] = useState<ContextFilter>('all');
  const [tech, setTech] = useState<string | null>(initialTech);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortMode>('featured');
  const [view, setView] = useState<ViewMode>('grid');
  const [showTechBar, setShowTechBar] = useState<boolean>(Boolean(initialTech));
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sincroniza cambios del parámetro ?tech= si se navega desde "Sobre mí"
  useEffect(() => {
    const paramTech = searchParams.get('tech');
    if (paramTech) {
      setTech(paramTech);
      setShowTechBar(true);
    }
  }, [searchParams]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || selected) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const selectTech = (next: string | null) => {
    setTech(next);
    if (searchParams.has('tech')) {
      const updated = new URLSearchParams(searchParams);
      if (next) {
        updated.set('tech', next);
      } else {
        updated.delete('tech');
      }
      setSearchParams(updated, { replace: true });
    }
  };

  const techOptions = useMemo(() => {
    if (tech && !TOP_TECHNOLOGIES.includes(tech)) {
      return [tech, ...TOP_TECHNOLOGIES];
    }
    return TOP_TECHNOLOGIES;
  }, [tech]);

  const visibleProjects = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = PROJECTS.filter(
      (project) =>
        (category === 'all' || project.category === category) &&
        (context === 'all' || project.context === context) &&
        (!tech || project.technologies.some((t) => t.toLowerCase() === tech.toLowerCase())) &&
        matchesSearch(project, term),
    );
    return filtered.sort(sort === 'featured' ? byFeatured : byRecent);
  }, [category, context, tech, search, sort]);

  const hasFilters = category !== 'all' || context !== 'all' || tech !== null || search.trim() !== '';

  const resetFilters = () => {
    setCategory('all');
    setContext('all');
    selectTech(null);
    setSearch('');
  };

  return (
    <div>
      <PageHeader
        title="Proyectos"
        description="Sistemas en producción para empresas, proyectos académicos y desarrollos personales. Haz clic en cualquiera para ver la arquitectura y el stack."
        aside={
          <div className="flex items-center gap-6 md:justify-end">
            <div className="flex items-baseline gap-2 md:flex-col md:items-end md:gap-0">
              <span className="text-3xl font-extrabold leading-none tracking-tight text-accent sm:text-4xl">
                {PROJECTS.length}
              </span>
              <span className="text-xs font-medium text-ink-muted sm:text-sm">proyectos</span>
            </div>
            <span className="h-8 w-px bg-line" aria-hidden="true" />
            <div className="flex items-baseline gap-2 md:flex-col md:items-end md:gap-0">
              <span className="text-3xl font-extrabold leading-none tracking-tight text-ink sm:text-4xl">
                {freelanceCount}
              </span>
              <span className="text-xs font-medium text-ink-muted sm:text-sm">para empresas</span>
            </div>
          </div>
        }
      />

      {/* Controles (no fijos: nunca tapan las tarjetas al desplazarse) */}
      <section className="container-page" aria-label="Búsqueda y filtros">
        {/* Fila 1: Buscador principal + Orden + Vista */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <FiSearch
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por nombre, descripción o tecnología..."
              aria-label="Buscar proyectos"
              className="h-11 w-full rounded-xl border border-line bg-surface pl-11 pr-10 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  searchInputRef.current?.focus();
                }}
                aria-label="Borrar búsqueda"
                className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-ink-muted transition-colors hover:bg-raised hover:text-ink"
              >
                <FiX className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-line bg-paper px-1.5 py-0.5 font-mono text-[11px] font-medium leading-none text-ink-muted sm:inline-block"
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Tipo de proyecto */}
            <div
              role="group"
              aria-label="Tipo de proyecto"
              className="inline-flex items-center gap-0.5 rounded-xl border border-line bg-surface p-1"
            >
              {contextOptions.map((option) => {
                const active = context === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setContext(option.value)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                      active ? 'bg-accent-soft text-accent' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {/* Botón para mostrar/ocultar filtro por tecnología */}
            <button
              type="button"
              aria-expanded={showTechBar}
              onClick={() => setShowTechBar((v) => !v)}
              className={`inline-flex h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-medium transition-colors ${
                showTechBar || tech
                  ? 'border-accent/50 bg-accent-soft text-accent'
                  : 'border-line bg-surface text-ink-soft hover:border-ink/25 hover:text-ink'
              }`}
            >
              <FiSliders className="h-4 w-4" aria-hidden="true" />
              <span>Tecnología</span>
              {tech && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
            </button>

            {/* Cambio de vista (cuadrícula / lista) */}
            <div
              role="group"
              aria-label="Modo de visualización"
              className="hidden items-center gap-0.5 rounded-xl border border-line bg-surface p-1 sm:inline-flex"
            >
              <button
                type="button"
                aria-pressed={view === 'grid'}
                aria-label="Vista en cuadrícula"
                title="Cuadrícula"
                onClick={() => setView('grid')}
                className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${
                  view === 'grid' ? 'bg-accent-soft text-accent' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <FiGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-pressed={view === 'list'}
                aria-label="Vista en lista"
                title="Lista"
                onClick={() => setView('list')}
                className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${
                  view === 'list' ? 'bg-accent-soft text-accent' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <FiList className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Fila 2: Pestañas de categoría */}
        <div
          className="mt-4 flex items-center gap-1 overflow-x-auto border-b border-line pb-px"
          role="group"
          aria-label="Categoría"
        >
          <button
            type="button"
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
            className={`relative inline-flex flex-none items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-sm font-medium transition-colors ${
              category === 'all'
                ? 'text-accent after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            Todos
            <span className="font-mono text-xs text-ink-muted">{PROJECTS.length}</span>
          </button>

          {categories.map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(key)}
                className={`relative inline-flex flex-none items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-accent after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                {PROJECT_CATEGORY_LABELS[key]}
                <span className="font-mono text-xs text-ink-muted">{categoryCounts[key]}</span>
              </button>
            );
          })}
        </div>

        {/* Fila 3 opcional: Filtro rápido por tecnología */}
        {showTechBar && (
          <div
            className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface/60 p-3"
            role="group"
            aria-label="Filtrar por tecnología"
          >
            <span className="mr-1 font-mono text-xs uppercase tracking-wider text-ink-muted">Stack:</span>
            {techOptions.map((name) => {
              const active = tech?.toLowerCase() === name.toLowerCase();
              const area = areaOf(name);
              const Icon = techIcon(name);
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectTech(active ? null : name)}
                  className={`chip-area cursor-pointer whitespace-nowrap transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.97] ${
                    active ? '!border-accent/60 !bg-accent-soft !text-accent' : ''
                  }`}
                  style={areaStyle(area)}
                >
                  {Icon && <Icon className="h-3 w-3 flex-none" aria-hidden="true" />}
                  {name}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Barra de resultados + orden + filtros activos */}
      <section className="container-page mt-6" aria-label="Lista de proyectos">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-ink-muted" aria-live="polite">
              Mostrando <span className="font-semibold text-ink">{visibleProjects.length}</span> de {PROJECTS.length} proyectos
            </p>

            {tech && (
              <button
                type="button"
                onClick={() => selectTech(null)}
                className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent transition-opacity hover:opacity-80"
              >
                {tech} <FiX className="h-3 w-3" aria-hidden="true" />
              </button>
            )}

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium text-ink-soft transition-colors hover:bg-raised hover:text-ink"
              >
                <FiX className="h-3.5 w-3.5" aria-hidden="true" /> Limpiar filtros
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-ink-muted">Ordenar:</span>
            <div className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface p-0.5">
              <button
                type="button"
                aria-pressed={sort === 'featured'}
                onClick={() => setSort('featured')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  sort === 'featured' ? 'bg-accent-soft text-accent' : 'text-ink-soft hover:text-ink'
                }`}
              >
                Destacados
              </button>
              <button
                type="button"
                aria-pressed={sort === 'recent'}
                onClick={() => setSort('recent')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  sort === 'recent' ? 'bg-accent-soft text-accent' : 'text-ink-soft hover:text-ink'
                }`}
              >
                Más recientes
              </button>
            </div>
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          view === 'grid' ? (
            <div
              key={`grid|${category}|${context}|${tech ?? ''}|${search}|${sort}`}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleProjects.map((project, index) => (
                <div
                  key={project.id}
                  data-reveal=""
                  style={{ '--delay': `${(index % 3) * 70}ms` } as React.CSSProperties}
                >
                  <ProjectCard project={project} onOpen={open} eager={index < 3} />
                </div>
              ))}
            </div>
          ) : (
            <div
              key={`list|${category}|${context}|${tech ?? ''}|${search}|${sort}`}
              className="space-y-4"
            >
              {visibleProjects.map((project, index) => (
                <div
                  key={project.id}
                  data-reveal=""
                  style={{ '--delay': `${Math.min(index, 5) * 50}ms` } as React.CSSProperties}
                >
                  <ProjectListRow project={project} onOpen={open} />
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="card p-12 text-center">
            <p className="font-display text-lg font-bold">Ningún proyecto coincide con esos filtros.</p>
            <p className="mt-1.5 text-sm text-ink-soft">
              Prueba con otra categoría, tecnología o limpia los filtros activos.
            </p>
            <button type="button" onClick={resetFilters} className="btn-secondary mt-5">
              Limpiar filtros
            </button>
          </div>
        )}
      </section>

      <ProjectDialog project={selected} onClose={close} />
    </div>
  );
};

export default Projects;

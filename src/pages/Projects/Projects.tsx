/**
 * Página de proyectos: búsqueda, filtros por categoría y tecnología,
 * ordenamiento y vista en cuadrícula o lista.
 */

import React, { useMemo, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiGrid, FiList, FiLock, FiSearch, FiX } from 'react-icons/fi';
import { useSeo, useScrollAnimation } from '../../hooks';
import { PORTFOLIO_STATS, PROJECT_CATEGORY_LABELS, PROJECTS, TECHNOLOGIES } from '../../constants';
import { Project, ProjectCategory } from '../../types';
import { dateSortKey, formatDate } from '../../utils';
import PageHeader from '../../components/UI/PageHeader';
import CallToAction from '../../components/UI/CallToAction';

type ViewMode = 'grid' | 'list';
type SortOption = 'date' | 'title' | 'featured';
type CategoryFilter = 'all' | 'featured' | ProjectCategory;

interface ProjectFilters {
  category: CategoryFilter;
  technology: string;
  search: string;
  sortBy: SortOption;
}

const DEFAULT_FILTERS: ProjectFilters = {
  category: 'all',
  technology: 'all',
  search: '',
  sortBy: 'date',
};

const inputClass =
  'w-full px-4 py-3 border border-white/10 rounded-lg text-base bg-white/5 backdrop-blur-sm text-white transition-all duration-300 focus:outline-none focus:border-white/30 focus:shadow-input';

const techIconByName = new Map(TECHNOLOGIES.map((tech) => [tech.name.toLowerCase(), tech.icon]));

const Projects: React.FC = () => {
  useSeo('/projects');
  const [statsRef, statsVisible] = useScrollAnimation<HTMLElement>();
  const [filters, setFilters] = useState<ProjectFilters>(DEFAULT_FILTERS);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const availableTechnologies = useMemo(
    () => Array.from(new Set(PROJECTS.flatMap((project) => project.technologies))).sort((a, b) => a.localeCompare(b)),
    []
  );

  const filteredProjects = useMemo(() => {
    const searchTerm = filters.search.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      if (filters.category === 'featured' && !project.featured) return false;
      if (filters.category !== 'all' && filters.category !== 'featured' && project.category !== filters.category) return false;
      if (filters.technology !== 'all' && !project.technologies.includes(filters.technology)) return false;
      if (!searchTerm) return true;
      return (
        project.title.toLowerCase().includes(searchTerm) ||
        project.description.toLowerCase().includes(searchTerm) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(searchTerm))
      );
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'title':
          return a.title.localeCompare(b.title, 'es');
        case 'featured':
          return Number(b.featured) - Number(a.featured) || dateSortKey(b.completedDate) - dateSortKey(a.completedDate);
        default:
          return dateSortKey(b.completedDate) - dateSortKey(a.completedDate);
      }
    });
  }, [filters]);

  const updateFilter = <K extends keyof ProjectFilters>(key: K, value: ProjectFilters[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  const hasActiveFilters = filters.search !== '' || filters.category !== 'all' || filters.technology !== 'all';

  const categoryLabel = (category: CategoryFilter) =>
    category === 'featured' ? 'Destacados' : category === 'all' ? 'Todos' : PROJECT_CATEGORY_LABELS[category];

  const stats = [
    { icon: '📊', value: PORTFOLIO_STATS.projects, label: 'Proyectos' },
    { icon: '⭐', value: PROJECTS.filter((p) => p.featured).length, label: 'Destacados' },
    { icon: '🛠️', value: availableTechnologies.length, label: 'Tecnologías usadas' },
    { icon: '🎓', value: PORTFOLIO_STATS.certifications, label: 'Certificaciones' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-black bg-gradient-dark bg-fixed">
      <PageHeader
        title="Mis proyectos"
        subtitle="Una muestra de mi trabajo y de mi pasión por crear soluciones digitales"
        description="Cada proyecto representa un reto y una oportunidad de aprendizaje. Desde la idea hasta el despliegue, busco crear soluciones funcionales y bien construidas."
      />

      {/* Estadísticas */}
      <section
        ref={statsRef}
        className={`py-16 px-4 bg-gradient-secondary-gray relative overflow-hidden transition-all duration-700 ease-out ${statsVisible ? 'animate-fade-in' : 'opacity-0 translate-y-8'}`}
      >
        <div className="absolute inset-0 bg-gradient-radial-light pointer-events-none" aria-hidden="true" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gradient-card-dark backdrop-blur-xl p-6 rounded-xl shadow-2xl border border-border-light flex items-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-3xl hover:border-white/20"
            >
              <div className="text-3xl w-15 h-15 flex items-center justify-center bg-white/8 rounded-lg" aria-hidden="true">
                {stat.icon}
              </div>
              <div>
                <div className="text-3xl font-bold text-white leading-none">{stat.value}</div>
                <div className="text-sm text-text-secondary font-medium mt-1">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filtros */}
      <section className="py-16 px-4 bg-gradient-accent-gray border-b border-white/10 relative overflow-hidden" aria-label="Filtros de proyectos">
        <div className="absolute inset-0 bg-gradient-radial-accent pointer-events-none" aria-hidden="true" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
            <div className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor="project-search" className="text-sm font-medium text-text-secondary">
                Buscar
              </label>
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" aria-hidden="true" />
                <input
                  id="project-search"
                  type="search"
                  placeholder="Título, descripción o tecnología..."
                  value={filters.search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                  className={`${inputClass} pl-11 placeholder-text-muted`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="project-category" className="text-sm font-medium text-text-secondary">
                Categoría
              </label>
              <select
                id="project-category"
                value={filters.category}
                onChange={(e) => updateFilter('category', e.target.value as CategoryFilter)}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="all">Todos</option>
                <option value="featured">Destacados</option>
                {(Object.keys(PROJECT_CATEGORY_LABELS) as ProjectCategory[]).map((key) => (
                  <option key={key} value={key}>
                    {PROJECT_CATEGORY_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="project-tech" className="text-sm font-medium text-text-secondary">
                Tecnología
              </label>
              <select
                id="project-tech"
                value={filters.technology}
                onChange={(e) => updateFilter('technology', e.target.value)}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="all">Todas</option>
                {availableTechnologies.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="project-sort" className="text-sm font-medium text-text-secondary">
                Ordenar por
              </label>
              <select
                id="project-sort"
                value={filters.sortBy}
                onChange={(e) => updateFilter('sortBy', e.target.value as SortOption)}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="date">Más recientes</option>
                <option value="title">Título (A-Z)</option>
                <option value="featured">Destacados primero</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-text-secondary" id="view-mode-label">
                Vista
              </span>
              <div className="flex border border-white/10 rounded-lg overflow-hidden bg-white/5" role="group" aria-labelledby="view-mode-label">
                {([
                  { mode: 'grid', label: 'Cuadrícula', icon: <FiGrid /> },
                  { mode: 'list', label: 'Lista', icon: <FiList /> },
                ] as const).map(({ mode, label, icon }) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    aria-pressed={viewMode === mode}
                    title={label}
                    className={`flex-1 flex items-center justify-center py-3.5 px-4 text-lg transition-all duration-300 ${viewMode === mode ? 'bg-white/80 text-black' : 'text-text-secondary hover:bg-white/10 hover:text-white'}`}
                  >
                    {icon}
                    <span className="sr-only">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="text-text-secondary font-medium" aria-live="polite">
              Mostrando {filteredProjects.length} de {PROJECTS.length} proyectos
            </span>
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                {filters.search && (
                  <FilterChip label={`Búsqueda: "${filters.search}"`} onRemove={() => updateFilter('search', '')} />
                )}
                {filters.category !== 'all' && (
                  <FilterChip label={`Categoría: ${categoryLabel(filters.category)}`} onRemove={() => updateFilter('category', 'all')} />
                )}
                {filters.technology !== 'all' && (
                  <FilterChip label={`Tecnología: ${filters.technology}`} onRemove={() => updateFilter('technology', 'all')} />
                )}
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="text-xs font-medium text-text-secondary underline hover:text-white"
                >
                  Limpiar todo
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Listado */}
      <section className="py-16 px-4">
        <div className={`max-w-7xl mx-auto ${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8' : 'space-y-8'}`}>
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} viewMode={viewMode} index={index} />
            ))
          ) : (
            <div className={`text-center py-20 ${viewMode === 'grid' ? 'col-span-full' : ''}`}>
              <div className="text-6xl mb-6" aria-hidden="true">🔍</div>
              <h2 className="text-2xl font-bold text-white mb-4">No se encontraron proyectos</h2>
              <p className="text-text-secondary mb-8 max-w-md mx-auto leading-relaxed">
                Prueba ajustando los filtros o el término de búsqueda.
              </p>
              <button
                type="button"
                onClick={() => setFilters(DEFAULT_FILTERS)}
                className="px-6 py-3 bg-accent-cyan text-gray-900 font-semibold rounded-xl hover:bg-accent-cyan/90 hover:-translate-y-1 transition-all duration-300"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </section>

      <CallToAction
        title="¿Trabajamos juntos?"
        description="Me entusiasma asumir nuevos retos. Conversemos sobre cómo hacer realidad tus ideas."
        primary={{ label: 'Contáctame', to: '/contact' }}
        secondary={{ label: 'Conoce más sobre mí', to: '/about' }}
      />
    </div>
  );
};

const FilterChip: React.FC<{ label: string; onRemove: () => void }> = ({ label, onRemove }) => (
  <span className="inline-flex items-center gap-2 px-3 py-1 bg-accent-cyan/10 border border-accent-cyan/20 rounded-full text-xs font-medium text-accent-cyan">
    {label}
    <button type="button" onClick={onRemove} className="hover:text-white transition-colors" aria-label={`Quitar filtro ${label}`}>
      <FiX aria-hidden="true" />
    </button>
  </span>
);

interface ProjectCardProps {
  project: Project;
  viewMode: ViewMode;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, viewMode, index }) => {
  const [imageError, setImageError] = useState(false);
  const isList = viewMode === 'list';

  return (
    <article
      className={`bg-bg-card backdrop-blur-xl border border-border-light rounded-xl overflow-hidden transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-2 hover:shadow-2xl relative animate-scale-in group flex flex-col ${isList ? 'md:flex-row' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {project.featured && (
        <div className="absolute top-4 left-4 px-3 py-1 bg-accent-cyan text-gray-900 text-xs font-semibold rounded-full z-10">⭐ Destacado</div>
      )}

      <div className={`relative overflow-hidden flex-shrink-0 ${isList ? 'md:w-80' : 'w-full'}`}>
        {imageError ? (
          <div className="w-full h-48 md:h-full min-h-[12rem] bg-gray-800 flex flex-col items-center justify-center text-gray-400">
            <div className="text-3xl mb-2" aria-hidden="true">🖼️</div>
            <div className="text-sm">Imagen no disponible</div>
          </div>
        ) : (
          <img
            src={project.image}
            alt={`Captura del proyecto ${project.title}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className={`w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110 ${isList ? 'md:h-full' : ''}`}
          />
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold text-white group-hover:text-accent-cyan transition-colors duration-300 flex-1">{project.title}</h3>
          <time dateTime={project.completedDate} className="text-xs text-text-secondary bg-gray-800 px-2 py-1 rounded-full whitespace-nowrap">
            {formatDate(project.completedDate)}
          </time>
        </div>

        <span className="text-xs font-medium text-text-muted uppercase tracking-wide">{PROJECT_CATEGORY_LABELS[project.category]}</span>

        <p className="text-text-secondary leading-relaxed line-clamp-3">{project.description}</p>

        {project.features && project.features.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-white">Características clave:</h4>
            <ul className="space-y-1 text-sm">
              {project.features.slice(0, 3).map((feature) => (
                <li key={feature} className="text-text-secondary flex items-start gap-2">
                  <span className="text-accent-cyan mt-1 text-xs" aria-hidden="true">•</span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
              {project.features.length > 3 && (
                <li className="text-text-accent text-xs font-medium">+{project.features.length - 3} características más</li>
              )}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => {
            const icon = techIconByName.get(tech.toLowerCase());
            return (
              <span
                key={tech}
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 rounded-full"
              >
                {icon && <img src={icon} alt="" className="w-3 h-3 object-contain" />}
                {tech}
              </span>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3 mt-auto pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent-cyan text-gray-900 text-sm font-semibold rounded-lg hover:bg-accent-cyan/90 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FiExternalLink aria-hidden="true" /> Ver demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-accent-cyan text-accent-cyan text-sm font-semibold rounded-lg hover:bg-accent-cyan hover:text-gray-900 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaGithub aria-hidden="true" /> Ver código
            </a>
          )}
          {project.isPrivate && (
            <span className="inline-flex items-center gap-2 px-4 py-2 text-sm text-text-muted border border-border-light rounded-lg">
              <FiLock aria-hidden="true" /> Repositorio privado
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default Projects;

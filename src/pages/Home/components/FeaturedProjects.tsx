/**
 * Proyectos destacados (los marcados con featured: true)
 */

import React from 'react';
import { Link } from 'react-router';
import { FaGithub } from 'react-icons/fa';
import { FiChevronRight, FiExternalLink, FiLock } from 'react-icons/fi';
import { useScrollAnimation } from '../../../hooks';
import { PROJECTS } from '../../../constants';
import { Project } from '../../../types';
import { formatDate, getStaggerDelay } from '../../../utils';
import TechStack from '../../../components/UI/TechStack';

const FeaturedProjects: React.FC = () => {
  const [sectionRef, isVisible] = useScrollAnimation<HTMLElement>();
  const featuredProjects = PROJECTS.filter((project) => project.featured);

  return (
    <section
      ref={sectionRef}
      className={`py-20 lg:py-32 bg-black relative overflow-hidden ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
      id="featured-projects"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Proyectos destacados</h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Una selección de mis trabajos más recientes. Cada proyecto representa un reto distinto y muestra
            diferentes aspectos de mis habilidades técnicas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} isVisible={isVisible} />
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-cyan to-blue-500 text-white font-semibold rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-glow group"
          >
            Ver todos los proyectos
            <FiChevronRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, isVisible }) => (
  <article
    className={`group flex flex-col bg-bg-card backdrop-blur-xl border border-border-light rounded-2xl overflow-hidden transition-all duration-500 hover:border-accent-cyan/50 hover:-translate-y-2 hover:shadow-glow ${isVisible ? 'animate-scale-in' : 'opacity-0 scale-90'}`}
    style={{ animationDelay: `${getStaggerDelay(index, 0.2, 0.1)}s` }}
  >
    <div className="relative overflow-hidden aspect-video">
      <img
        src={project.image}
        alt={`Captura del proyecto ${project.title}`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
    </div>

    <div className="p-6 space-y-4 flex flex-col flex-1">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-bold text-white group-hover:text-accent-cyan transition-colors duration-300">{project.title}</h3>
        <time dateTime={project.completedDate} className="text-sm text-text-muted font-medium whitespace-nowrap">
          {formatDate(project.completedDate)}
        </time>
      </div>

      <p className="text-text-secondary leading-relaxed">{project.shortDescription}</p>

      {project.role && (
        <p className="text-sm text-text-secondary">
          <span className="font-semibold text-white">Mi rol:</span> {project.role}
        </p>
      )}

      <TechStack technologies={project.technologies} variant="areas" />

      <ul className="flex flex-wrap gap-2" aria-label="Tecnologías principales">
        {project.tags.slice(0, 5).map((tag) => (
          <li
            key={tag}
            className="px-2 py-1 text-xs font-medium text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 rounded-full"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3 pt-2 mt-auto">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-cyan text-black text-sm font-medium rounded-lg transition-all duration-300 hover:bg-accent-cyan/90 hover:-translate-y-0.5"
            aria-label={`Ver demo de ${project.title}`}
          >
            <FiExternalLink aria-hidden="true" /> Demo
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 text-white text-sm font-medium rounded-lg border border-white/20 transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5"
            aria-label={`Ver código de ${project.title}`}
          >
            <FaGithub aria-hidden="true" /> Código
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

export default FeaturedProjects;

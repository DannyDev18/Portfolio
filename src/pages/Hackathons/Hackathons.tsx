/**
 * Página de hackatones: eventos, resultado, rol y el proyecto desarrollado en cada uno
 */

import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FiAward, FiCalendar, FiExternalLink, FiLock, FiMapPin, FiUser, FiUsers } from 'react-icons/fi';
import { useScrollAnimation, useSeo } from '../../hooks';
import { HACKATHONS } from '../../constants';
import { Hackathon } from '../../types';
import { dateSortKey, formatDate } from '../../utils';
import PageHeader from '../../components/UI/PageHeader';
import CallToAction from '../../components/UI/CallToAction';
import TechStack from '../../components/UI/TechStack';

const sortedHackathons = [...HACKATHONS].sort((a, b) => dateSortKey(b.date) - dateSortKey(a.date));

/** Un resultado con número (p. ej. "5.º lugar") se resalta; "Participante" se muestra neutro */
const isRanked = (result: string) => /\d/.test(result);

const Hackathons: React.FC = () => {
  useSeo('/hackathons');
  const [listRef, listVisible] = useScrollAnimation<HTMLElement>();

  return (
    <div className="min-h-screen pt-16 bg-black bg-gradient-dark bg-fixed">
      <PageHeader
        title="Hackatones"
        subtitle="Competencias en las que he participado"
        description="Retos de pocas horas o días en los que construimos productos funcionales en equipo, bajo presión y con tecnologías actuales como la inteligencia artificial."
      />

      <section
        ref={listRef}
        className={`py-16 px-4 transition-all duration-700 ease-out ${listVisible ? 'animate-fade-in' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-6xl mx-auto space-y-12">
          {sortedHackathons.map((hackathon, index) => (
            <HackathonCard key={hackathon.id} hackathon={hackathon} index={index} />
          ))}
        </div>
      </section>

      <CallToAction
        title="¿Organizas un hackatón o buscas equipo?"
        description="Me encanta construir bajo presión y aprender de otros equipos. Escríbeme."
        primary={{ label: 'Contáctame', to: '/contact' }}
        secondary={{ label: 'Ver proyectos', to: '/projects' }}
      />
    </div>
  );
};

const HackathonCard: React.FC<{ hackathon: Hackathon; index: number }> = ({ hackathon, index }) => {
  const { project } = hackathon;
  const ranked = isRanked(hackathon.result);

  return (
    <article
      className="bg-bg-card backdrop-blur-xl border border-border-light rounded-2xl overflow-hidden transition-all duration-300 hover:border-accent-cyan/50 animate-scale-in grid grid-cols-1 lg:grid-cols-5"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="lg:col-span-2 relative">
        <img
          src={project.image}
          alt={`Portada del proyecto ${project.title}`}
          loading="lazy"
          className="w-full h-56 lg:h-full object-cover"
        />
        <span
          className={`absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
            ranked ? 'bg-accent-cyan text-gray-900' : 'bg-black/70 text-white border border-white/20'
          }`}
        >
          <FiAward aria-hidden="true" /> {hackathon.result}
        </span>
      </div>

      <div className="lg:col-span-3 p-6 lg:p-8 space-y-5">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-accent-cyan uppercase tracking-wide">{hackathon.event}</p>
          <h2 className="text-2xl font-bold text-white">{project.title}</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-secondary">
            <li className="inline-flex items-center gap-2">
              <FiCalendar aria-hidden="true" />
              <time dateTime={hackathon.date}>{formatDate(hackathon.date)}</time>
            </li>
            <li className="inline-flex items-center gap-2">
              <FiMapPin aria-hidden="true" /> {hackathon.location}
            </li>
            <li className="inline-flex items-center gap-2">
              <FiUser aria-hidden="true" /> {hackathon.role}
            </li>
            {hackathon.teamSize && (
              <li className="inline-flex items-center gap-2">
                <FiUsers aria-hidden="true" /> Equipo de {hackathon.teamSize}
              </li>
            )}
          </ul>
        </header>

        <p className="text-text-secondary leading-relaxed">{project.description}</p>

        <div>
          <h3 className="text-sm font-semibold text-white mb-2">Aspectos destacados</h3>
          <ul className="space-y-1 text-sm">
            {project.highlights.map((item) => (
              <li key={item} className="text-text-secondary flex items-start gap-2">
                <span className="text-accent-cyan mt-0.5" aria-hidden="true">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-2">Tecnologías</h3>
          <TechStack technologies={project.technologies} />
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent-cyan text-gray-900 text-sm font-semibold rounded-lg hover:bg-accent-cyan/90 transition-all duration-300"
            >
              <FiExternalLink aria-hidden="true" /> Ver demo
            </a>
          )}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-accent-cyan text-accent-cyan text-sm font-semibold rounded-lg hover:bg-accent-cyan hover:text-gray-900 transition-all duration-300"
            >
              <FaGithub aria-hidden="true" /> Ver código
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-4 py-2 text-sm text-text-muted border border-border-light rounded-lg">
              <FiLock aria-hidden="true" /> Repositorio privado
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default Hackathons;

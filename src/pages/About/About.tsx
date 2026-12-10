/**
 * Página "Sobre mí": presentación, habilidades, experiencia y formación
 */

import React from 'react';
import { Link } from 'react-router';
import { useSeo, useScrollAnimation } from '../../hooks';
import {
  CERTIFICATIONS,
  PERSONAL_INFO,
  PROFICIENCY_LABELS,
  TECHNOLOGIES,
  TECHNOLOGY_CATEGORY_LABELS,
} from '../../constants';
import { ProficiencyLevel, TechnologyCategory } from '../../types';
import StatsGrid from '../../components/UI/StatsGrid';
import CallToAction from '../../components/UI/CallToAction';
import profileImage from '../../assets/images/profile1.jpg';

const PROFICIENCY_STYLES: Record<ProficiencyLevel, { bar: string; width: string }> = {
  expert: { bar: 'bg-green-500', width: 'w-full' },
  advanced: { bar: 'bg-accent-cyan', width: 'w-4/5' },
  intermediate: { bar: 'bg-yellow-500', width: 'w-3/5' },
  beginner: { bar: 'bg-red-500', width: 'w-2/5' },
};

const EXPERIENCES = [
  {
    title: 'Desarrollador Full-Stack',
    company: 'Universidad Técnica de Ambato',
    period: 'Actualidad',
    description:
      'Desarrollo de una aplicación web para la gestión de cursos de la Universidad Técnica de Ambato: administración de información académica, inscripción de estudiantes y seguimiento de cursos. El proyecto optimiza procesos administrativos y mejora la organización y el acceso a los datos académicos.',
    technologies: ['React', 'TypeScript', 'Python', 'SQL Server'],
  },
];

const EDUCATION = [
  {
    degree: 'Ingeniería en Tecnologías de la Información',
    institution: 'Universidad Técnica de Ambato',
    period: '2019 - Actualidad',
    description:
      'Formación orientada al diseño, implementación y optimización de soluciones tecnológicas: desarrollo de sistemas, gestión de infraestructura y soporte a procesos digitales con enfoque en eficiencia e innovación.',
  },
];

const About: React.FC = () => {
  useSeo('/about');
  const [skillsRef, skillsVisible] = useScrollAnimation<HTMLElement>();
  const [experienceRef, experienceVisible] = useScrollAnimation<HTMLElement>();
  const [educationRef, educationVisible] = useScrollAnimation<HTMLElement>();

  const skillCategories = (Object.keys(TECHNOLOGY_CATEGORY_LABELS) as TechnologyCategory[]).map((category) => ({
    title: TECHNOLOGY_CATEGORY_LABELS[category],
    skills: TECHNOLOGIES.filter((tech) => tech.category === category),
  }));

  return (
    <div className="min-h-screen pt-16 bg-black">
      {/* Presentación */}
      <section className="py-20 lg:py-32 relative overflow-hidden animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white animate-slide-up">Sobre mí</h1>
                <p className="text-xl sm:text-2xl text-accent-cyan font-semibold">
                  Desarrollador Full-Stack creando experiencias digitales
                </p>
              </div>
              <div className="space-y-6 text-text-secondary leading-relaxed">
                <p>
                  ¡Hola! Soy <strong className="text-white">{PERSONAL_INFO.name}</strong>, desarrollador Full-Stack
                  apasionado por crear soluciones web innovadoras. Transformo ideas en aplicaciones robustas y fáciles
                  de usar, cuidando cada detalle.
                </p>
                <p>
                  Creo en el código limpio y mantenible, y en mantenerme al día con las tendencias de la industria. Mi
                  objetivo es construir aplicaciones que cumplan los requisitos técnicos y, además, ofrezcan una
                  excelente experiencia de usuario.
                </p>
              </div>
              <StatsGrid />
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative animate-float">
                <img
                  src={profileImage}
                  alt={`Foto de ${PERSONAL_INFO.name}`}
                  className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover rounded-3xl shadow-2xl border-4 border-white/10"
                />
                <div className="absolute -inset-4 bg-gradient-to-r from-accent-cyan/30 to-blue-500/30 rounded-3xl blur-xl animate-pulse-glow" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      <section
        ref={skillsRef}
        className={`py-20 lg:py-32 bg-gray-900/20 relative overflow-hidden ${skillsVisible ? 'animate-fade-in' : 'opacity-0'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Habilidades</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Tecnologías y herramientas que uso para dar vida a mis proyectos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {skillCategories.map((category) => (
              <div key={category.title} className="space-y-6">
                <h3 className="text-2xl font-bold text-white text-center md:text-left">{category.title}</h3>
                <ul className="space-y-4">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.id}
                      className="bg-bg-card backdrop-blur-xl border border-border-light rounded-xl p-4 transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-1"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <img src={skill.icon} alt="" className="w-8 h-8 object-contain" loading="lazy" />
                          <span className="text-white font-medium">{skill.name}</span>
                        </div>
                        <span className="text-text-accent text-sm font-semibold">{PROFICIENCY_LABELS[skill.proficiency]}</span>
                      </div>
                      <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden" aria-hidden="true">
                        <div
                          className={`h-full rounded-full ${PROFICIENCY_STYLES[skill.proficiency].bar} ${PROFICIENCY_STYLES[skill.proficiency].width}`}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experiencia */}
      <section ref={experienceRef} className={`py-20 lg:py-32 relative ${experienceVisible ? 'animate-fade-in' : 'opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Experiencia</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Mi recorrido en el desarrollo de software
            </p>
          </div>

          <ol className="relative max-w-3xl mx-auto border-l-2 border-accent-cyan/30 pl-8 space-y-12">
            {EXPERIENCES.map((experience) => (
              <li key={`${experience.company}-${experience.period}`} className="relative">
                <span className="absolute -left-[2.6rem] top-6 w-4 h-4 bg-accent-cyan rounded-full border-4 border-gray-900" aria-hidden="true" />
                <div className="bg-bg-card backdrop-blur-xl border border-border-light rounded-xl p-6 transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-1">
                  <h3 className="text-xl md:text-2xl font-bold text-white">{experience.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-text-secondary mt-2 mb-4">
                    <span className="text-accent-cyan font-medium">{experience.company}</span>
                    <span className="hidden sm:block" aria-hidden="true">•</span>
                    <span className="text-sm">{experience.period}</span>
                  </div>
                  <p className="text-text-secondary leading-relaxed mb-4">{experience.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs font-medium text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Formación */}
      <section
        ref={educationRef}
        className={`py-20 lg:py-32 bg-gray-900/20 relative ${educationVisible ? 'animate-fade-in' : 'opacity-0'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Formación</h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Formación académica y aprendizaje continuo
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            {EDUCATION.map((edu) => (
              <div
                key={`${edu.institution}-${edu.period}`}
                className="w-full max-w-2xl bg-bg-card backdrop-blur-xl border border-border-light rounded-xl p-6 transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-1"
              >
                <h3 className="text-xl md:text-2xl font-bold text-white">{edu.degree}</h3>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-text-secondary mt-2 mb-4">
                  <span className="text-accent-cyan font-medium">{edu.institution}</span>
                  <span className="hidden sm:block" aria-hidden="true">•</span>
                  <span className="text-sm">{edu.period}</span>
                </div>
                <p className="text-text-secondary leading-relaxed mb-6">{edu.description}</p>
                <h4 className="text-lg font-semibold text-white mb-3">Certificaciones</h4>
                <ul className="space-y-2">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id} className="flex items-start gap-3 text-text-secondary">
                      <span className="text-accent-cyan mt-0.5" aria-hidden="true">•</span>
                      <span className="leading-relaxed">
                        {cert.title} <span className="text-text-muted">· {cert.issuer}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to="/certifications" className="inline-block mt-4 text-sm font-medium text-accent-cyan hover:underline">
                  Ver certificados →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title="Trabajemos juntos"
        description="¿Listo para dar vida a tus ideas? Siempre me entusiasma trabajar en nuevos proyectos y colaborar con gente increíble."
        primary={{ label: 'Contáctame', to: '/contact' }}
        secondary={{ label: 'Ver mis proyectos', to: '/projects' }}
      />
    </div>
  );
};

export default About;

/**
 * Sección principal: presentación, foto, botones de acción y redes
 */

import React from 'react';
import { Link } from 'react-router';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiChevronRight, FiMail } from 'react-icons/fi';
import { useTypingAnimation } from '../../../hooks';
import { PERSONAL_INFO } from '../../../constants';
import profileImage from '../../../assets/images/profile1.jpg';

const socialClass =
  'flex items-center justify-center w-12 h-12 text-text-secondary border border-border-light rounded-xl transition-all duration-300 hover:text-white hover:border-accent-cyan/50 hover:-translate-y-1 hover:rotate-6 hover:shadow-xl bg-bg-glass backdrop-blur-lg';

const HeroSection: React.FC = () => {
  const typedTitle = useTypingAnimation(PERSONAL_INFO.title, 80, 1000);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[80vh]">
          {/* Texto */}
          <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="flex items-center justify-center lg:justify-start gap-3 animate-slide-in-left">
              <span className="text-lg text-text-secondary font-medium">Hola, soy</span>
              <span className="text-2xl animate-bounce-soft" aria-hidden="true">👋</span>
            </div>

            <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white relative">
                {PERSONAL_INFO.name}
                <span
                  className="absolute -bottom-2 left-0 right-0 lg:right-auto lg:w-full h-1 bg-gradient-to-r from-accent-cyan to-blue-400 rounded-full animate-scale-in"
                  style={{ animationDelay: '0.8s' }}
                  aria-hidden="true"
                />
              </h1>

              <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-text-secondary" aria-label={PERSONAL_INFO.title}>
                <span className="text-accent-cyan font-mono" aria-hidden="true">{typedTitle}</span>
                <span className="animate-blink text-accent-cyan" aria-hidden="true">|</span>
              </p>
            </div>

            <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {PERSONAL_INFO.bio}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-cyan to-blue-500 text-white font-semibold rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-glow group"
              >
                Ver mis proyectos
                <FiChevronRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-full transition-all duration-300 hover:bg-white/10 hover:border-accent-cyan/50 hover:-translate-y-1 group"
              >
                Contáctame
                <FiMail className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <a href={PERSONAL_INFO.social.github} target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="Perfil de GitHub">
                <FaGithub size={20} />
              </a>
              <a href={PERSONAL_INFO.social.linkedin} target="_blank" rel="noopener noreferrer" className={socialClass} aria-label="Perfil de LinkedIn">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Foto */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative animate-float">
              <img
                src={profileImage}
                alt={`Foto de ${PERSONAL_INFO.name}`}
                className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover rounded-3xl shadow-2xl border-4 border-white/10"
                loading="eager"
              />
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-cyan/30 to-blue-500/30 rounded-3xl blur-xl animate-pulse-glow" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <button
        type="button"
        onClick={() => document.getElementById('featured-projects')?.scrollIntoView({ behavior: 'smooth' })}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-text-secondary transition-colors duration-300 hover:text-white"
        aria-label="Ir a los proyectos destacados"
      >
        <span className="text-sm font-medium">Desliza para explorar</span>
        <span className="w-6 h-10 border-2 border-current rounded-full relative overflow-hidden">
          <span className="w-1 h-3 bg-current rounded-full absolute top-2 left-1/2 -translate-x-1/2 animate-bounce" />
        </span>
      </button>

      {/* Fondo */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </section>
  );
};

export default HeroSection;

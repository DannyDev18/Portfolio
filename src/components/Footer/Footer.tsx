/**
 * Pie de página: marca, redes sociales, enlaces rápidos y volver arriba
 */

import React from 'react';
import { Link } from 'react-router';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FiArrowUp, FiMail } from 'react-icons/fi';
import { NAVIGATION_ITEMS, PERSONAL_INFO, WHATSAPP_CONFIG } from '../../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', url: PERSONAL_INFO.social.github, icon: <FaGithub size={20} />, external: true },
    { name: 'LinkedIn', url: PERSONAL_INFO.social.linkedin, icon: <FaLinkedin size={20} />, external: true },
    { name: 'WhatsApp', url: WHATSAPP_CONFIG.url(), icon: <FaWhatsapp size={20} />, external: true },
    ...(PERSONAL_INFO.email
      ? [{ name: 'Email', url: `mailto:${PERSONAL_INFO.email}`, icon: <FiMail size={20} />, external: false }]
      : []),
  ];

  return (
    <footer className="bg-black bg-glass-gradient border-t border-border-light relative overflow-hidden mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-20 py-16 pb-8">
          <div className="text-center md:text-left">
            <div className="mb-8">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                <span className="font-mono text-2xl font-bold bg-gradient-to-r from-accent-cyan to-blue-400 bg-clip-text text-transparent">
                  {'{DM}'}
                </span>
                <span className="text-xl font-semibold text-white">{PERSONAL_INFO.name}</span>
              </div>
              <p className="text-text-secondary leading-relaxed max-w-md mx-auto md:mx-0">
                Desarrollador Full-Stack enfocado en crear soluciones web modernas con buenas prácticas y
                tecnologías actuales.
              </p>
            </div>

            <h2 className="text-lg font-semibold text-white mb-4">Conecta conmigo</h2>
            <div className="flex justify-center md:justify-start gap-3 flex-wrap">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center gap-2 px-4 py-3 text-text-secondary border border-border-light rounded-lg transition-all duration-300 font-medium hover:text-accent-cyan hover:border-accent-cyan/50 hover:-translate-y-0.5"
                  aria-label={social.name}
                >
                  {social.icon}
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-lg font-semibold text-white mb-4">Enlaces rápidos</h2>
            <nav aria-label="Navegación del pie de página">
              <ul className="flex flex-col gap-2 items-center md:items-start">
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className="inline-block px-3 py-2 text-text-secondary rounded-lg transition-all duration-300 hover:text-white hover:bg-bg-secondary hover:translate-x-1"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="border-t border-border-light py-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left sm:justify-between">
            <p className="text-text-muted text-sm">
              © {currentYear} {PERSONAL_INFO.name}. Todos los derechos reservados.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 px-4 py-2 border border-border-light text-text-secondary rounded-lg transition-all duration-300 text-sm hover:text-white hover:border-accent-cyan/50 hover:-translate-y-0.5"
            >
              <FiArrowUp aria-hidden="true" />
              Volver arriba
            </button>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-radial from-cyan-500/3 via-blue-500/2 to-transparent animate-rotate-slow" />
      </div>
    </footer>
  );
};

export default Footer;

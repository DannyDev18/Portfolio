/**
 * Barra de navegación principal
 *
 * - Se oculta al hacer scroll hacia abajo y reaparece al subir.
 * - Menú móvil tipo drawer con overlay, cierre con Escape y foco inicial.
 *   El overlay y el drawer se renderizan fuera del <header>: el header usa
 *   transform/backdrop-filter, que convierte a sus hijos `fixed` en relativos a él.
 */

import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiChevronRight } from 'react-icons/fi';
import { useScrollDirection } from '../../hooks';
import { NAVIGATION_ITEMS, PERSONAL_INFO } from '../../constants';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const scrollDirection = useScrollDirection();
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cerrar el menú al cambiar de ruta
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    firstMobileLinkRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const isHidden = scrollDirection === 'down' && isScrolled && !isMobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-xl transition-all duration-300
          ${isScrolled ? 'bg-black/95 shadow-2xl' : 'bg-black/80'}
          ${isHidden ? '-translate-y-full' : 'translate-y-0'}
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-3 no-underline transition-transform duration-300 hover:-translate-y-0.5 p-2 rounded-lg"
              aria-label="Ir al inicio"
            >
              <span className="font-mono text-xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                {'{DM}'}
              </span>
              <span className="text-lg font-semibold text-white">{PERSONAL_INFO.name}</span>
            </Link>

            {/* Navegación escritorio */}
            <nav className="hidden xl:block" aria-label="Navegación principal">
              <ul className="flex items-center gap-1">
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      aria-current={isActive(item.path) ? 'page' : undefined}
                      className={`relative flex items-center px-4 py-3 text-base font-medium rounded-lg transition-all duration-300 group
                        ${isActive(item.path) ? 'text-white bg-white/10' : 'text-white/70 hover:text-white hover:bg-white/5'}
                      `}
                    >
                      {item.label}
                      <span
                        className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-white to-white/60 rounded-full transition-all duration-300
                          ${isActive(item.path) ? 'w-4/5' : 'w-0 group-hover:w-4/5'}
                        `}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href={PERSONAL_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-white/10 to-white/5 text-white font-semibold text-sm rounded-full border border-white/20 transition-all duration-300 hover:bg-white/20 hover:-translate-y-1 hover:shadow-2xl group"
            >
              Conectemos
              <FiChevronRight className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            {/* Botón menú móvil */}
            <button
              type="button"
              className={`xl:hidden relative flex flex-col items-center justify-center w-11 h-11 border border-white/10 rounded-xl transition-all duration-300 hover:bg-white/10 hover:border-white/20 active:scale-95 z-[80]
                ${isMobileMenuOpen ? 'bg-white/15' : 'bg-white/5'}
              `}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 rounded-full ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : 'mb-1.5'}`} />
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 rounded-full ${isMobileMenuOpen ? 'opacity-0' : 'mb-1.5'}`} />
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 rounded-full ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay móvil */}
      {isMobileMenuOpen && (
        <div
          className="xl:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Drawer móvil */}
      <div
        id="mobile-menu"
        className={`xl:hidden fixed top-0 right-0 w-80 max-w-[85vw] h-full bg-gradient-to-b from-black/95 to-gray-900/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl transition-transform duration-300 ease-out z-[70] overflow-y-auto ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full invisible'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
      >
        <nav className="flex flex-col justify-between min-h-full p-6 pt-20" aria-label="Navegación móvil">
          <ul className="space-y-2 mb-12">
            {NAVIGATION_ITEMS.map((item, index) => (
              <li key={item.id}>
                <Link
                  ref={index === 0 ? firstMobileLinkRef : undefined}
                  to={item.path}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                  className={`flex items-center justify-between px-6 py-4 text-lg font-medium rounded-xl transition-all duration-300
                    ${isActive(item.path)
                      ? 'text-white bg-white/15 border border-white/20'
                      : 'text-white/80 hover:text-white hover:bg-white/10 hover:translate-x-2'}
                  `}
                >
                  {item.label}
                  {isActive(item.path) && <span className="w-1.5 h-1.5 bg-white rounded-full" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-t border-white/10 pt-6">
            <a
              href={PERSONAL_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-6 py-4 mb-6 bg-gradient-to-r from-white/10 to-white/5 text-white font-semibold rounded-xl border border-white/20 transition-all duration-300 hover:bg-white/20"
            >
              Conectemos
            </a>
            <div className="flex justify-center gap-4">
              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 text-white/80 border border-white/10 rounded-xl transition-all duration-300 hover:text-white hover:border-white/30 hover:-translate-y-1"
                aria-label="Perfil de GitHub"
              >
                <FaGithub size={20} />
              </a>
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 text-white/80 border border-white/10 rounded-xl transition-all duration-300 hover:text-white hover:border-white/30 hover:-translate-y-1"
                aria-label="Perfil de LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;

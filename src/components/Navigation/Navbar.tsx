/**
 * Barra de navegación flotante. Transparente arriba del todo; al hacer scroll se
 * convierte en una píldora con fondo. Incluye el cambio de tema claro/oscuro.
 * En pantallas pequeñas los enlaces se abren en un panel (Escape, navegar o pulsar fuera lo cierra).
 */

import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { NAVIGATION_ITEMS, PERSONAL_INFO } from '../../constants';
import { useTheme } from '../../hooks/useTheme';

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1.5 text-sm transition-colors ${
    isActive ? 'bg-accent-soft font-medium text-accent' : 'text-ink-soft hover:bg-raised hover:text-ink'
  }`;

export const ThemeToggle: React.FC = () => {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-raised hover:text-ink"
      aria-label={dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      title={dark ? 'Tema claro' : 'Tema oscuro'}
    >
      {dark ? <FiSun className="h-[18px] w-[18px]" aria-hidden="true" /> : <FiMoon className="h-[18px] w-[18px]" aria-hidden="true" />}
    </button>
  );
};

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    panelRef.current?.querySelector('a')?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="sticky top-0 z-40 px-3 pt-3">
      <div
        className={`mx-auto flex h-14 max-w-page items-center justify-between gap-4 rounded-full px-3 transition-[background-color,box-shadow,border-color] duration-300 sm:px-4 ${
          solid ? 'border border-line bg-surface/85 shadow-raised backdrop-blur-md' : 'border border-transparent'
        }`}
      >
        <NavLink to="/" className="flex items-center gap-2.5 font-semibold text-ink" aria-label="Daniel Moyolema, inicio">
          <span
            className="grid h-8 w-8 place-items-center rounded-lg border border-accent/40 font-mono text-[12px] font-medium text-accent"
            aria-hidden="true"
          >
            DM
          </span>
          <span className="hidden text-[15px] font-bold sm:inline">{PERSONAL_INFO.name}</span>
        </NavLink>

        <nav className="hidden lg:block" aria-label="Navegación principal">
          <ul className="flex items-center gap-1">
            {NAVIGATION_ITEMS.map((item) => (
              <li key={item.id}>
                <NavLink to={item.path} end={item.path === '/'} className={desktopLinkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href={PERSONAL_INFO.resume}
            download={PERSONAL_INFO.resumeFilename}
            className="btn-primary ml-1 hidden px-4 py-2 sm:inline-flex"
          >
            <FiDownload aria-hidden="true" /> CV
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-raised hover:text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <FiX className="h-5 w-5" aria-hidden="true" /> : <FiMenu className="h-5 w-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </div>

      {open && (
        <>
          <div className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            id="mobile-menu"
            ref={panelRef}
            className="absolute inset-x-3 top-[4.75rem] z-40 rounded-3xl border border-line bg-surface p-2 shadow-dialog animate-dialog-in lg:hidden"
          >
            <nav aria-label="Navegación móvil">
              <ul>
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={item.id}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `block rounded-2xl px-4 py-3 font-display text-lg font-semibold ${
                          isActive ? 'bg-accent-soft text-accent' : 'text-ink hover:bg-raised'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
                <li className="p-2 sm:hidden">
                  <a href={PERSONAL_INFO.resume} download={PERSONAL_INFO.resumeFilename} className="btn-primary w-full">
                    <FiDownload aria-hidden="true" /> Descargar CV
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;

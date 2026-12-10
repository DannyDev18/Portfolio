/**
 * Encabezado de página: título grande con entrada letra a letra, descripción y acciones opcionales.
 * El título conserva su texto accesible completo (las letras animadas son aria-hidden).
 */

import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: React.ReactNode;
  /** Contenido a la derecha del título en pantallas anchas (p. ej. un contador) */
  aside?: React.ReactNode;
  children?: React.ReactNode;
}

/** Texto partido en letras que entran en cascada. Úsalo dentro de un elemento con aria-label. */
export const SplitChars: React.FC<{ text: string; delay?: number; step?: number }> = ({ text, delay = 0, step = 28 }) => (
  <span aria-hidden="true">
    {text.split(' ').map((word, w, words) => {
      const offset = words.slice(0, w).join(' ').length + (w > 0 ? 1 : 0);
      return (
        <React.Fragment key={`${word}-${w}`}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, i) => (
              <span
                key={i}
                className="inline-block animate-char-in"
                style={{ animationDelay: `${delay + (offset + i) * step}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
          {w < words.length - 1 && ' '}
        </React.Fragment>
      );
    })}
  </span>
);

const PageHeader: React.FC<PageHeaderProps> = ({ title, description, aside, children }) => (
  <header className="container-page pb-10 pt-12 sm:pt-16">
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <h1 aria-label={title} className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          <SplitChars text={title} />
        </h1>
        <span className="mt-4 block h-1 w-16 rounded-full bg-accent animate-enter" style={{ animationDelay: '200ms' }} aria-hidden="true" />
        {description && (
          <p className="mt-5 max-w-2xl text-base text-ink-soft animate-enter sm:text-lg" style={{ animationDelay: '250ms' }}>
            {description}
          </p>
        )}
      </div>
      {aside && (
        <div className="animate-enter" style={{ animationDelay: '350ms' }}>
          {aside}
        </div>
      )}
    </div>
    {children && (
      <div className="mt-8 animate-enter" style={{ animationDelay: '400ms' }}>
        {children}
      </div>
    )}
  </header>
);

export default PageHeader;

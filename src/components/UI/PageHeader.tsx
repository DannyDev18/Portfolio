import React from 'react';
import { useScrollAnimation } from '../../hooks';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  description?: string;
}

/** Encabezado común de las páginas internas */
const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, description }) => {
  const [ref, isVisible] = useScrollAnimation<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`mx-4 my-8 px-6 py-16 sm:px-12 md:py-24 bg-gradient-card-dark backdrop-blur-xl border border-border-light rounded-xl text-center shadow-2xl transition-all duration-700 ease-out ${isVisible ? 'animate-fade-in' : 'opacity-0 translate-y-8'}`}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-slide-up">{title}</h1>
        <p className="text-xl text-text-accent font-medium animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {subtitle}
        </p>
        {description && (
          <p className="text-lg text-text-secondary leading-relaxed max-w-3xl mx-auto animate-scale-in" style={{ animationDelay: '0.4s' }}>
            {description}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHeader;

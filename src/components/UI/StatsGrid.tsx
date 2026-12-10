import React from 'react';
import { PORTFOLIO_STATS } from '../../constants';

/** Estadísticas reales calculadas a partir de los datos del portafolio */
const StatsGrid: React.FC<{ className?: string }> = ({ className = '' }) => {
  const stats = [
    { value: PORTFOLIO_STATS.projects, label: 'Proyectos', color: 'text-accent-cyan' },
    { value: PORTFOLIO_STATS.technologies, label: 'Tecnologías', color: 'text-blue-400' },
    { value: PORTFOLIO_STATS.certifications, label: 'Certificaciones', color: 'text-purple-400' },
  ];

  return (
    <dl className={`grid grid-cols-3 gap-6 sm:gap-8 ${className}`}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse items-center text-center">
          <dt className="text-sm sm:text-base text-text-secondary mt-1">{stat.label}</dt>
          <dd className={`text-2xl sm:text-3xl lg:text-4xl font-bold ${stat.color}`}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default StatsGrid;

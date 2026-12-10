/**
 * Habilidades técnicas filtrables por categoría
 */

import React, { useState } from 'react';
import { useScrollAnimation } from '../../../hooks';
import { PROFICIENCY_LABELS, TECHNOLOGIES, TECHNOLOGY_CATEGORY_LABELS } from '../../../constants';
import { Technology, TechnologyCategory } from '../../../types';
import { getStaggerDelay } from '../../../utils';

const SkillsSection: React.FC = () => {
  const [sectionRef, isVisible] = useScrollAnimation<HTMLElement>();
  const [activeCategory, setActiveCategory] = useState<TechnologyCategory | 'all'>('all');

  const categories = TECHNOLOGY_CATEGORY_LABELS;

  const filteredTechnologies = activeCategory === 'all' 
    ? TECHNOLOGIES 
    : TECHNOLOGIES.filter(tech => tech.category === activeCategory);

  return (
    <section 
      ref={sectionRef}
      className={`py-20 lg:py-32 bg-black relative overflow-hidden ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
      id="skills"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white animate-slide-up">
            Habilidades y tecnologías
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{animationDelay: '0.2s'}}>
            Las herramientas que uso para convertir ideas en productos: desde interfaces web
            hasta APIs, bases de datos y despliegue.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 animate-slide-up" style={{animationDelay: '0.4s'}}>
          <button
            type="button"
            aria-pressed={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 border ${activeCategory === 'all' ? 'bg-accent-cyan text-black border-accent-cyan' : 'text-text-secondary border-border-light hover:text-white hover:border-accent-cyan/50 hover:bg-accent-cyan/10'}`}
          >
            Todas
            <span className="ml-1 text-sm opacity-70">({TECHNOLOGIES.length})</span>
          </button>
          
          {Object.entries(categories).map(([key, label]) => {
            const count = TECHNOLOGIES.filter(tech => tech.category === key).length;
            return (
              <button
                type="button"
                key={key}
                aria-pressed={activeCategory === key}
                onClick={() => setActiveCategory(key as TechnologyCategory)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 border ${activeCategory === key ? 'bg-accent-cyan text-black border-accent-cyan' : 'text-text-secondary border-border-light hover:text-white hover:border-accent-cyan/50 hover:bg-accent-cyan/10'}`}
              >
                {label}
                <span className="ml-1 text-sm opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filteredTechnologies.map((tech, index) => (
            <SkillCard
              key={tech.id}
              technology={tech}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-cyan/5 rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>
    </section>
  );
};

const PROFICIENCY_COLORS: Record<Technology['proficiency'], string> = {
  expert: 'text-accent-cyan',
  advanced: 'text-blue-400',
  intermediate: 'text-purple-400',
  beginner: 'text-text-secondary',
};

interface SkillCardProps {
  technology: Technology;
  index: number;
  isVisible: boolean;
}

const SkillCard: React.FC<SkillCardProps> = ({ technology, index, isVisible }) => (
  <div
    className={`group bg-bg-card backdrop-blur-xl border border-border-light rounded-2xl p-6 transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-2 hover:shadow-glow ${isVisible ? 'animate-scale-in' : 'opacity-0 scale-90'}`}
    style={{ animationDelay: `${getStaggerDelay(index, 0.1, 0.05)}s` }}
  >
    <div className="flex flex-col items-center space-y-4">
      <div className="w-12 h-12 flex items-center justify-center bg-bg-glass rounded-xl group-hover:scale-110 transition-transform duration-300">
        <img src={technology.icon} alt="" className="w-8 h-8 object-contain" loading="lazy" />
      </div>
      <div className="text-center space-y-1">
        <h3 className="font-semibold text-white text-sm">{technology.name}</h3>
        <span className={`text-xs font-medium ${PROFICIENCY_COLORS[technology.proficiency]}`}>
          {PROFICIENCY_LABELS[technology.proficiency]}
        </span>
      </div>
    </div>
  </div>
);

export default SkillsSection;

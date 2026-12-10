/**
 * Tecnologías de un proyecto agrupadas por área (Frontend, Backend, Datos y BI...).
 * - variant "full": una fila por área con sus tecnologías.
 * - variant "areas": solo los nombres de las áreas (para tarjetas compactas).
 */

import React from 'react';
import { TECH_AREA_BY_NAME, TECH_AREA_LABELS, TECHNOLOGIES } from '../../constants';
import { TechArea } from '../../types';

type AreaKey = TechArea | 'other';

interface TechGroup {
  area: AreaKey;
  label: string;
  items: string[];
}

const AREA_ORDER = Object.keys(TECH_AREA_LABELS) as TechArea[];

const techIconByName = new Map(TECHNOLOGIES.map((tech) => [tech.name.toLowerCase(), tech.icon]));

export const groupTechnologies = (technologies: string[]): TechGroup[] => {
  const groups = new Map<AreaKey, string[]>();
  technologies.forEach((tech) => {
    const area: AreaKey = TECH_AREA_BY_NAME.get(tech.toLowerCase()) ?? 'other';
    groups.set(area, [...(groups.get(area) ?? []), tech]);
  });

  const ordered: AreaKey[] = [...AREA_ORDER, 'other'];
  return ordered
    .filter((area) => groups.has(area))
    .map((area) => ({
      area,
      label: area === 'other' ? 'Otras' : TECH_AREA_LABELS[area],
      items: groups.get(area) ?? [],
    }));
};

interface TechStackProps {
  technologies: string[];
  variant?: 'full' | 'areas';
  className?: string;
}

const TechStack: React.FC<TechStackProps> = ({ technologies, variant = 'full', className = '' }) => {
  const groups = groupTechnologies(technologies);

  if (variant === 'areas') {
    return (
      <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Áreas del proyecto">
        {groups.map((group) => (
          <li
            key={group.area}
            className="px-3 py-1 bg-bg-glass border border-border-light text-xs font-medium text-text-accent rounded-full"
          >
            {group.label}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <dl className={`space-y-3 ${className}`}>
      {groups.map((group) => (
        <div key={group.area} className="space-y-1.5">
          <dt className="text-xs font-semibold uppercase tracking-wide text-text-muted">{group.label}</dt>
          <dd className="flex flex-wrap gap-2">
            {group.items.map((tech) => {
              const icon = techIconByName.get(tech.toLowerCase());
              return (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 rounded-full"
                >
                  {icon && <img src={icon} alt="" className="w-3 h-3 object-contain" />}
                  {tech}
                </span>
              );
            })}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default TechStack;

/**
 * Tecnologías agrupadas por área (Frontend, Backend, Datos y BI...), cada área con su color.
 * - variant "rows": una fila por área, con la etiqueta a la izquierda y las tecnologías a la derecha.
 * - variant "areas": solo los nombres de las áreas, para tarjetas compactas.
 */

import React, { CSSProperties } from 'react';
import { TECH_AREA_BY_NAME, TECH_AREA_LABELS } from '../../constants';
import { TechArea } from '../../types';
import { techIcon } from './techIcons';

type AreaKey = TechArea | 'other';

export interface TechGroup {
  area: AreaKey;
  label: string;
  items: string[];
}

const AREA_ORDER = Object.keys(TECH_AREA_LABELS) as TechArea[];

/** Área de una tecnología, o "other" si no está catalogada */
export const areaOf = (tech: string): AreaKey => TECH_AREA_BY_NAME.get(tech.toLowerCase()) ?? 'other';

/** Estilo con la variable --c del color del área, para .chip-area y similares */
// El sitio usa un único acento: las áreas se distinguen por nombre, no por color.
// Se conservan estas funciones (y el parámetro `area`) para no tocar cada componente.
export const areaStyle = (_area: AreaKey): CSSProperties => ({ '--c': 'var(--accent)' }) as CSSProperties;

/** Color de acento (para puntos, bordes o fondos) */
export const areaColor = (_area: AreaKey, alpha = 1) => `rgb(var(--accent) / ${alpha})`;

export const groupTechnologies = (technologies: string[]): TechGroup[] => {
  const groups = new Map<AreaKey, string[]>();
  technologies.forEach((tech) => {
    const area = areaOf(tech);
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

/** Chip de una tecnología con su logotipo y el color de su área */
export const TechChip: React.FC<{ name: string; className?: string }> = ({ name, className = '' }) => {
  const Icon = techIcon(name);
  return (
    <span className={`chip-area ${className}`} style={areaStyle(areaOf(name))}>
      {Icon && <Icon className="h-3 w-3 flex-none" aria-hidden="true" />}
      {name}
    </span>
  );
};

interface TechStackProps {
  technologies: string[];
  variant?: 'rows' | 'areas';
  className?: string;
}

const TechStack: React.FC<TechStackProps> = ({ technologies, variant = 'rows', className = '' }) => {
  const groups = groupTechnologies(technologies);

  if (variant === 'areas') {
    return (
      <ul className={`flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-ink-muted ${className}`} aria-label="Áreas">
        {groups.map((group) => (
          <li key={group.area} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: areaColor(group.area) }} aria-hidden="true" />
            {group.label}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <dl className={`grid gap-x-4 gap-y-2.5 text-sm sm:grid-cols-[9.5rem_1fr] ${className}`}>
      {groups.map((group) => (
        <div key={group.area} className="contents">
          <dt className="flex items-center gap-2 pt-0.5 text-[13px] text-ink-muted">
            <span className="h-2 w-2 flex-none rounded-full" style={{ backgroundColor: areaColor(group.area) }} aria-hidden="true" />
            {group.label}
          </dt>
          <dd className="flex flex-wrap gap-1.5">
            {group.items.map((tech) => (
              <TechChip key={tech} name={tech} />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default TechStack;

/**
 * Todas las tecnologías usadas en proyectos y hackatones, agrupadas por área
 * y ordenadas por cuántos proyectos las usan (de más a menos).
 */
export const getSkillGroups = (projectTechnologies: string[][]) => {
  const usage = new Map<string, number>();
  projectTechnologies.forEach((list) =>
    new Set(list).forEach((tech) => usage.set(tech, (usage.get(tech) ?? 0) + 1)),
  );
  return groupTechnologies(Array.from(usage.keys())).map((group) => ({
    ...group,
    items: [...group.items].sort((a, b) => (usage.get(b) ?? 0) - (usage.get(a) ?? 0) || a.localeCompare(b)),
    usage,
  }));
};

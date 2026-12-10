/**
 * Tipos compartidos del portafolio
 */

export type ProjectCategory = 'web' | 'backend' | 'ai' | 'desktop' | 'game';

export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  category: ProjectCategory;
  tags: string[];
  technologies: string[];
  features?: string[];
  /** Qué hice yo, si fue un proyecto en equipo */
  role?: string;
  /** URL de la demo desplegada */
  liveUrl?: string;
  /** URL del repositorio (omitir si es privado) */
  githubUrl?: string;
  isPrivate?: boolean;
  featured: boolean;
  /** Formato YYYY-MM */
  completedDate: string;
}

export type TechnologyCategory = 'frontend' | 'backend' | 'database' | 'devtools';

export type ProficiencyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface Technology {
  id: string;
  name: string;
  icon: string;
  category: TechnologyCategory;
  proficiency: ProficiencyLevel;
  color?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  /** Formato YYYY-MM-DD */
  issuedDate: string;
  credentialId?: string;
  hours?: number;
  skills: string[];
  icon: string;
  pdfUrl: string;
  pdfFilename: string;
}

export interface Hackathon {
  id: string;
  event: string;
  location: string;
  /** Formato YYYY-MM */
  date: string;
  /** Puesto obtenido o "Participante" */
  result: string;
  role: string;
  teamSize?: number;
  project: {
    title: string;
    description: string;
    image: string;
    technologies: string[];
    highlights: string[];
    liveUrl?: string;
    githubUrl?: string;
  };
}

/** Área a la que pertenece una tecnología, para agruparlas en las tarjetas */
export type TechArea =
  | 'frontend'
  | 'backend'
  | 'data'
  | 'ml'
  | 'database'
  | 'mobile'
  | 'desktop'
  | 'devops'
  | 'integrations'
  | 'game';

export interface NavItem {
  id: string;
  label: string;
  path: string;
}

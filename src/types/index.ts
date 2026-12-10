/**
 * Tipos compartidos del portafolio
 */

export type ProjectCategory = 'web' | 'backend' | 'ai' | 'desktop' | 'game';

/** Para quién se hizo el proyecto */
export type ProjectContext = 'freelance' | 'academic' | 'personal';

export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  category: ProjectCategory;
  context?: ProjectContext;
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

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  /** Formato YYYY-MM-DD */
  issuedDate: string;
  credentialId?: string;
  hours?: number;
  skills: string[];
  /** Miniatura de la primera página del certificado */
  image: string;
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
  /** Resumen en una frase de lo que se construyó */
  summary: string;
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

/** Grupo de habilidades curado a mano para "Sobre mí" y la portada */
export interface SkillArea {
  area: TechArea;
  /** Qué hago con este grupo, en una frase */
  summary: string;
  /** Nombres tal como aparecen en TECH_AREA_ENTRIES */
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  /** Proyectos de PROJECTS relacionados con esta experiencia */
  projectIds: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  subjects: string[];
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
}

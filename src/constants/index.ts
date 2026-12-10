/**
 * Datos estáticos y configuración del portafolio
 */

import { Certification, NavItem, Project, Technology } from '../types';
import { ENV } from '../config/env';

// Iconos de tecnologías
import htmlIcon from '../assets/images/html.png';
import cssIcon from '../assets/images/css.png';
import javascriptIcon from '../assets/images/javascript.png';
import typescriptIcon from '../assets/images/typescript.png';
import reactIcon from '../assets/images/react.png';
import aspnetIcon from '../assets/images/aspnet.png';
import mongodbIcon from '../assets/images/mongo.png';
import postgresqlIcon from '../assets/images/postgresql.png';
import gitIcon from '../assets/images/git.png';
import sqlServerIcon from '../assets/images/sql_server.png';
import pythonIcon from '../assets/images/python.png';
import dockerIcon from '../assets/images/docker.png';
import fastApiIcon from '../assets/images/fastapiIcon.png';

// Imágenes de proyectos
import monkeytypeImage from '../assets/images/monketype.webp';
import backendImage from '../assets/images/Backend.webp';
import frontendImage from '../assets/images/frontend.webp';
import godotGameImage from '../assets/images/juegocelula.webp';
import hospitalImage from '../assets/images/ProjectoFarmacia.webp';
import portfolioImage from '../assets/images/portafolio.webp';
import grillBackendImage from '../assets/images/backend_grill.webp';
import grillFrontendImage from '../assets/images/grill_frontend.webp';

// Documentos
import resumePDF from '../assets/documents/CV_Daniel Moyolema.pdf';
import cloudComputingPDF from '../assets/documents/Cloud Computing.pdf';
import pythonCertificatePDF from '../assets/documents/python Certificate.pdf';
import scrumCertificatePDF from '../assets/documents/Scrum Certificate.pdf';

// Información personal
export const PERSONAL_INFO = {
  name: 'Daniel Moyolema',
  title: 'Desarrollador Full-Stack',
  location: 'Ecuador',
  phone: `+${ENV.whatsappNumber}`,
  email: ENV.contactEmail,
  siteUrl: ENV.siteUrl,
  bio: 'Desarrollador Full-Stack apasionado por las tecnologías web modernas. Construyo aplicaciones escalables y centradas en el usuario con React, TypeScript, ASP.NET Core, FastAPI y bases de datos SQL y NoSQL. Siempre aprendiendo y buscando resolver problemas complejos.',
  resume: resumePDF as string,
  resumeFilename: 'CV_Daniel_Moyolema.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/dannydevlp/',
    github: 'https://github.com/DannyDev18',
  },
} as const;

// WhatsApp
const DEFAULT_WHATSAPP_MESSAGE = `Hola Daniel, he revisado tu portafolio y me interesa tu trabajo como desarrollador de software. Me gustaría explorar una colaboración profesional.

Tipo de proyecto:
[ ] Desarrollo de aplicación/software
[ ] Consultoría técnica o arquitectura
[ ] Colaboración en equipo de desarrollo
[ ] Otro: ____________

Detalles técnicos:
• Stack tecnológico preferido: ____________
• Alcance estimado: ____________
• Tiempo tentativo: ____________

¿Tendrías disponibilidad para una breve reunión y conversar sobre los requerimientos?`;

export const WHATSAPP_CONFIG = {
  number: ENV.whatsappNumber,
  message: DEFAULT_WHATSAPP_MESSAGE,
  url: (customMessage?: string) =>
    `https://wa.me/${ENV.whatsappNumber}?text=${encodeURIComponent(customMessage ?? DEFAULT_WHATSAPP_MESSAGE)}`,
} as const;

// Navegación
export const NAVIGATION_ITEMS: NavItem[] = [
  { id: 'home', label: 'Inicio', path: '/' },
  { id: 'about', label: 'Sobre mí', path: '/about' },
  { id: 'projects', label: 'Proyectos', path: '/projects' },
  { id: 'certifications', label: 'Certificaciones', path: '/certifications' },
  { id: 'contact', label: 'Contacto', path: '/contact' },
];

// Tecnologías
export const TECHNOLOGY_CATEGORY_LABELS = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Bases de datos',
  devtools: 'Herramientas',
} as const;

export const PROFICIENCY_LABELS = {
  beginner: 'Básico',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
  expert: 'Experto',
} as const;

export const TECHNOLOGIES: Technology[] = [
  { id: 'html', name: 'HTML5', icon: htmlIcon, category: 'frontend', proficiency: 'advanced', color: '#E34F26' },
  { id: 'css', name: 'CSS3', icon: cssIcon, category: 'frontend', proficiency: 'advanced', color: '#1572B6' },
  { id: 'javascript', name: 'JavaScript', icon: javascriptIcon, category: 'frontend', proficiency: 'advanced', color: '#F7DF1E' },
  { id: 'typescript', name: 'TypeScript', icon: typescriptIcon, category: 'frontend', proficiency: 'intermediate', color: '#3178C6' },
  { id: 'react', name: 'React', icon: reactIcon, category: 'frontend', proficiency: 'advanced', color: '#61DAFB' },
  { id: 'aspnet', name: 'ASP.NET Core', icon: aspnetIcon, category: 'backend', proficiency: 'intermediate', color: '#512BD4' },
  { id: 'python', name: 'Python', icon: pythonIcon, category: 'backend', proficiency: 'intermediate', color: '#3776AB' },
  { id: 'fastapi', name: 'FastAPI', icon: fastApiIcon, category: 'backend', proficiency: 'intermediate', color: '#009688' },
  { id: 'mongodb', name: 'MongoDB', icon: mongodbIcon, category: 'database', proficiency: 'intermediate', color: '#47A248' },
  { id: 'postgresql', name: 'PostgreSQL', icon: postgresqlIcon, category: 'database', proficiency: 'intermediate', color: '#336791' },
  { id: 'sqlserver', name: 'SQL Server', icon: sqlServerIcon, category: 'database', proficiency: 'intermediate', color: '#CC2927' },
  { id: 'git', name: 'Git', icon: gitIcon, category: 'devtools', proficiency: 'advanced', color: '#F05032' },
  { id: 'docker', name: 'Docker', icon: dockerIcon, category: 'devtools', proficiency: 'intermediate', color: '#2496ED' },
];

// Proyectos
export const PROJECT_CATEGORY_LABELS = {
  web: 'Aplicaciones web',
  backend: 'Backend / APIs',
  game: 'Videojuegos',
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'grill-backend',
    title: 'Grill API: backend para restaurante',
    description:
      'API REST para la gestión de pedidos de un restaurante, construida con FastAPI y PostgreSQL siguiendo Clean Architecture (presentación, dominio e infraestructura). Incluye CRUD de productos con filtros, pedidos con múltiples ítems y cálculo automático del total, flujo de estados, borrado lógico e integración con WhatsApp para notificaciones.',
    shortDescription: 'API REST con FastAPI, PostgreSQL y WhatsApp para gestionar pedidos de restaurante.',
    image: grillBackendImage,
    category: 'backend',
    tags: ['FastAPI', 'Python', 'PostgreSQL', 'REST API', 'Docker'],
    technologies: ['FastAPI', 'Python', 'PostgreSQL', 'SQLAlchemy', 'Pydantic', 'JWT', 'Docker', 'GitHub Actions'],
    features: [
      'Arquitectura limpia por capas (Clean Architecture)',
      'CRUD de productos con filtros por categoría y disponibilidad',
      'Pedidos con múltiples ítems y cálculo automático del total',
      'Estados del pedido: pendiente → procesando → enviado → entregado / cancelado',
      'Borrado lógico (soft delete) en productos y pedidos',
      'Generación de mensaje y enlace de WhatsApp por pedido',
      'Validación con DTOs de Pydantic',
      'Documentación automática con Swagger UI y ReDoc',
      'Health check y logging estructurado',
      'Configuración con pydantic-settings y despliegue con Docker',
    ],
    githubUrl: 'https://github.com/DannyDev18/backend-grill',
    featured: true,
    completedDate: '2025-12',
  },
  {
    id: 'grill-frontend',
    title: 'Grill UI: pedidos para restaurante',
    description:
      'Interfaz moderna y responsiva para pedidos de restaurante, desarrollada con React, TypeScript y Tailwind CSS. Incluye catálogo con filtros por categoría, carrito en tiempo real, checkout y reservas con validación, y consume la API de Grill para crear pedidos y generar el enlace de WhatsApp automáticamente.',
    shortDescription: 'UI de pedidos con React, Tailwind CSS y carrito en tiempo real.',
    image: grillFrontendImage,
    category: 'web',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'React Hook Form', 'Zod', 'Axios', 'Vite'],
    features: [
      'Catálogo de productos con imágenes, precios y botón de agregar al carrito',
      'Carrito en tiempo real (cantidades, total y eliminación)',
      'Filtros por categoría: entradas, principales y postres',
      'Checkout y reservas validados con React Hook Form + Zod',
      'Integración con la API: listado de productos y creación de pedidos',
      'Enlace de WhatsApp generado automáticamente al crear el pedido',
      'Estados de carga y error al consumir la API',
      'Componentes reutilizables y diseño responsivo',
    ],
    githubUrl: 'https://github.com/DannyDev18/Frontend-grill',
    featured: true,
    completedDate: '2025-12',
  },
  {
    id: 'billing-backend',
    title: 'Sistema de facturación: backend',
    description:
      'Backend del proyecto final de Desarrollo Web, implementado con C# y ASP.NET Core. Incluye módulos de facturación, pagos, productos e imágenes, además de autenticación y gestión de roles con Identity, migraciones de Entity Framework y servicios de validación, logging y manejo transaccional.',
    shortDescription: 'Backend en ASP.NET Core con facturación, pagos y gestión de usuarios.',
    image: backendImage,
    category: 'backend',
    tags: ['C#', 'ASP.NET Core', 'Entity Framework', 'API'],
    technologies: ['C#', 'ASP.NET Core', 'Entity Framework', 'SQL Server', 'Cloudinary'],
    features: [
      'Facturación automatizada con endpoints y DTOs',
      'Sistema de pagos con entidades Payment y PaymentMethod',
      'Gestión de imágenes con Cloudinary',
      'Validaciones, logging y manejo transaccional',
      'Gestión de roles integrada con Identity',
    ],
    githubUrl: 'https://github.com/DannyDev18/ProjectFinal',
    featured: true,
    completedDate: '2025-12',
  },
  {
    id: 'billing-frontend',
    title: 'Sistema de facturación: frontend',
    description:
      'Frontend del proyecto final de Desarrollo Web, enfocado en la experiencia de usuario y en componentes tipados con TypeScript. Consume la API del backend de facturación y mantiene una interfaz consistente y responsiva.',
    shortDescription: 'Frontend en TypeScript con componentes tipados para el sistema de facturación.',
    image: frontendImage,
    category: 'web',
    tags: ['TypeScript', 'CSS', 'Frontend'],
    technologies: ['TypeScript', 'CSS3', 'HTML5'],
    features: [
      'Componentes tipados para una UI consistente',
      'Estilos organizados y diseño responsivo',
      'Consumo de la API REST del backend',
      'Estructura pensada para mantenimiento y escalabilidad',
    ],
    githubUrl: 'https://github.com/DannyDev18/FrontEndProyectoFinal',
    featured: false,
    completedDate: '2025-06',
  },
  {
    id: 'hospital-management',
    title: 'Sistema de gestión hospitalaria',
    description:
      'Sistema distribuido de gestión hospitalaria construido con ASP.NET Core MVC, diseñado para conectar varios centros médicos mediante microservicios. Incluye documentación de controladores, DTOs y configuración de Swagger.',
    shortDescription: 'Gestión hospitalaria distribuida con microservicios en ASP.NET Core.',
    image: hospitalImage,
    category: 'backend',
    tags: ['C#', 'ASP.NET Core', 'Microservicios', 'Docker', 'Swagger'],
    technologies: ['C#', 'ASP.NET Core', 'SQL Server', 'Docker', 'JavaScript'],
    features: [
      'Controladores y DTOs documentados para operaciones CRUD',
      'Configuración de Swagger/OpenAPI',
      'Arquitectura de microservicios entre centros médicos',
    ],
    githubUrl: 'https://github.com/DannyDev18/Gestion-Farmacia',
    featured: false,
    completedDate: '2025-04',
  },
  {
    id: 'godot-game',
    title: 'Videojuego en Godot',
    description:
      'Colaboración en un videojuego desarrollado en Godot con GDScript, con escenas, scripts y recursos organizados. Repositorio privado.',
    shortDescription: 'Videojuego desarrollado en Godot con GDScript.',
    image: godotGameImage,
    category: 'game',
    tags: ['Godot', 'GDScript', 'Videojuego'],
    technologies: ['Godot', 'GDScript'],
    features: [
      'Lógica de juego implementada en GDScript',
      'Escenas y recursos organizados para Godot',
      'Mecánicas básicas: jugador, enemigos y colisiones',
    ],
    isPrivate: true,
    featured: false,
    completedDate: '2025-12',
  },
  {
    id: 'portfolio',
    title: 'Portafolio personal',
    description:
      'Este sitio: portafolio personal para presentar proyectos, habilidades y certificaciones. Construido con React, TypeScript y Tailwind CSS, con carga diferida de páginas, animaciones accesibles y configuración por variables de entorno.',
    shortDescription: 'Portafolio con proyectos, habilidades, certificaciones y contacto.',
    image: portfolioImage,
    category: 'web',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    features: [
      'Proyectos con filtros, búsqueda y ordenamiento',
      'Certificaciones descargables',
      'Diseño responsivo enfocado en rendimiento y accesibilidad',
    ],
    liveUrl: ENV.siteUrl,
    githubUrl: 'https://github.com/DannyDev18/Portfolio',
    featured: false,
    completedDate: '2026-12',
  },
  {
    id: 'typing-test',
    title: 'Test de mecanografía (clon de MonkeyType)',
    description:
      'Aplicación de test de velocidad de escritura inspirada en MonkeyType, construida con JavaScript puro para practicar los fundamentos del desarrollo web sin frameworks. Calcula las PPM en tiempo real, mide la precisión y ofrece una interfaz limpia y sin distracciones.',
    shortDescription: 'Test de velocidad de escritura con métricas en tiempo real.',
    image: monkeytypeImage,
    category: 'web',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Cálculo de palabras por minuto en tiempo real',
      'Seguimiento de precisión',
      'Duración del test configurable',
      'Interfaz limpia y responsiva',
    ],
    liveUrl: 'https://zippy-torrone-8b1b14.netlify.app/',
    githubUrl: 'https://github.com/DannyDev18/Mecanografia',
    featured: false,
    completedDate: '2023-12',
  },
];

// Certificaciones (datos tomados de los PDF en src/assets/documents)
export const CERTIFICATIONS: Certification[] = [
  {
    id: 'python-unemi',
    title: 'Python (Dominio Medio – Avanzado)',
    issuer: 'Universidad Estatal de Milagro (UNEMI)',
    issuedDate: '2025-12-21',
    hours: 40,
    skills: ['Python', 'POO', 'Decoradores y generadores', 'Consumo de APIs'],
    icon: '🐍',
    pdfUrl: pythonCertificatePDF,
    pdfFilename: 'Certificado_Python_UNEMI.pdf',
  },
  {
    id: 'scrum-certjoin',
    title: 'Scrum Foundations Certified Expert',
    issuer: 'CertJOIN',
    issuedDate: '2025-09-17',
    credentialId: 'IgeY6yaX1u',
    skills: ['Scrum', 'Metodologías ágiles', 'Trabajo en equipo'],
    icon: '✅',
    pdfUrl: scrumCertificatePDF,
    pdfFilename: 'Certificado_Scrum_Foundations.pdf',
  },
  {
    id: 'cloud-computing-google',
    title: 'Cloud Computing',
    issuer: 'Google Actívate',
    issuedDate: '2025-05-21',
    credentialId: '388189723',
    skills: ['Cloud Computing', 'Infraestructura', 'Servicios en la nube'],
    icon: '☁️',
    pdfUrl: cloudComputingPDF,
    pdfFilename: 'Certificado_Cloud_Computing.pdf',
  },
];

// Estadísticas reales derivadas de los datos
export const PORTFOLIO_STATS = {
  projects: PROJECTS.length,
  technologies: TECHNOLOGIES.length,
  certifications: CERTIFICATIONS.length,
} as const;

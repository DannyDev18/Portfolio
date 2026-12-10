/**
 * Datos estáticos y configuración del portafolio
 */

import { Certification, Education, Experience, Hackathon, NavItem, Project, ProjectContext, SkillArea, TechArea } from '../types';
import { ENV } from '../config/env';

// Imágenes de proyectos
import monkeytypeImage from '../assets/images/monketype.webp';
import backendImage from '../assets/images/Backend.webp';
import frontendImage from '../assets/images/frontend.webp';
import godotGameImage from '../assets/images/juegocelula.webp';
import hospitalImage from '../assets/images/hospital-management.webp';
import portfolioImage from '../assets/images/portafolio.webp';
import grillBackendImage from '../assets/images/backend_grill.webp';
import grillFrontendImage from '../assets/images/grill_frontend.webp';
import cuadreImage from '../assets/images/cuadre.webp';
import biPlatformImage from '../assets/images/bi-platform.webp';
import chatbotImage from '../assets/images/whatsapp-chatbot.webp';
import xmlGeneratorImage from '../assets/images/sri-xml-generator.webp';
import virtualFittingImage from '../assets/images/virtual-fitting.webp';
import cttApiImage from '../assets/images/ctt-api.webp';
import gadsImage from '../assets/images/gads-backend.webp';
import pharmacyImage from '../assets/images/pharmacy-billing.webp';
import cleaniqImage from '../assets/images/hackathon-cleaniq.webp';
import cttHackathonImage from '../assets/images/hackathon-ctt.webp';
import odooTraccarImage from '../assets/images/odoo-traccar.webp';

// Vista previa de certificados (primera página de cada PDF)
import certPythonImage from '../assets/images/certs/cert-python.webp';
import certScrumImage from '../assets/images/certs/cert-scrum.webp';
import certCloudImage from '../assets/images/certs/cert-cloud.webp';

// Documentos
import resumePDF from '../assets/documents/CV_Daniel Moyolema.pdf';
import cloudComputingPDF from '../assets/documents/Cloud Computing.pdf';
import pythonCertificatePDF from '../assets/documents/python Certificate.pdf';
import scrumCertificatePDF from '../assets/documents/Scrum Certificate.pdf';

// Información personal
export const PERSONAL_INFO = {
  name: 'Daniel Moyolema',
  title: 'Desarrollador full-stack y de datos',
  location: 'Ambato, Ecuador',
  phone: `+${ENV.whatsappNumber}`,
  email: ENV.contactEmail,
  siteUrl: ENV.siteUrl,
  bio: 'Desarrollo aplicaciones web, APIs y procesos de datos. Desde 2025 trabajo como freelancer para empresas de Ecuador: integraciones de sistemas conectados al ERP, facturación electrónica para el SRI y asistentes con IA en WhatsApp.',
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

/** Mensajes listos para WhatsApp según el motivo del contacto (página de contacto) */
export const WHATSAPP_TEMPLATES = {
  job: 'Hola Daniel, vi tu portafolio. Tenemos una vacante de desarrollador y me gustaría conversar contigo.\n\nPuesto: \nModalidad (remoto / híbrido / presencial): \nStack del equipo: ',
  project: 'Hola Daniel, vi tu portafolio y tengo un proyecto en el que me podrías ayudar.\n\nQué necesito resolver: \nPlazo aproximado: ',
} as const;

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
  { id: 'hackathons', label: 'Hackatones', path: '/hackathons' },
  { id: 'contact', label: 'Contacto', path: '/contact' },
];

// Proyectos
// Áreas para agrupar las tecnologías en las tarjetas (en el orden en que se muestran)
export const TECH_AREA_LABELS: Record<TechArea, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  data: 'Datos y BI',
  ml: 'IA y Machine Learning',
  database: 'Bases de datos',
  mobile: 'Móvil',
  desktop: 'Escritorio',
  devops: 'DevOps',
  integrations: 'Integraciones',
  game: 'Videojuegos',
};

const TECH_AREA_ENTRIES: Record<TechArea, string[]> = {
  frontend: [
    'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS',
    'TanStack Query', 'React Hook Form', 'Zod', 'Axios', 'Leaflet',
  ],
  backend: [
    'Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'SQLModel', 'Alembic', 'NestJS', 'Prisma', 'JWT',
    'C#', 'ASP.NET Core', 'Entity Framework', 'LINQ', '.NET Aspire', 'Odoo', 'OR-Tools',
    'ReportLab', 'lxml', 'cryptography', 'pyodbc',
  ],
  data: ['ETL', 'Data Warehouse', 'pandas', 'NumPy', 'Recharts', 'Streamlit'],
  ml: ['scikit-learn', 'LightGBM', 'CatBoost', 'XGBoost', 'LLM', 'Ollama', 'OpenAI API', 'pgvector'],
  database: ['PostgreSQL', 'SQL Server', 'MongoDB', 'Redis', 'Supabase'],
  mobile: ['Flutter'],
  desktop: ['Windows Forms'],
  devops: ['Docker', 'GitHub Actions', 'Git'],
  integrations: ['WhatsApp Cloud API', 'whatsapp-web.js', 'Telegram API', 'Google OAuth', 'Cloudinary', 'Traccar'],
  game: ['Godot', 'GDScript'],
};

/** Área de cada tecnología (las que no figuran se muestran como "Otras") */
export const TECH_AREA_BY_NAME: ReadonlyMap<string, TechArea> = new Map(
  (Object.entries(TECH_AREA_ENTRIES) as [TechArea, string[]][]).flatMap(([area, names]) =>
    names.map((name) => [name.toLowerCase(), area] as [string, TechArea]),
  ),
);

/*
 * Habilidades que se muestran en "Sobre mí" y en la portada: una selección a mano de lo
 * que más uso y domino. Las librerías menores siguen apareciendo en cada proyecto.
 */
export const SKILL_AREAS: SkillArea[] = [
  {
    area: 'backend',
    summary: 'APIs REST con autenticación, roles, pruebas y documentación.',
    skills: ['Python', 'FastAPI', 'NestJS', 'C#', 'ASP.NET Core', 'Odoo'],
  },
  {
    area: 'frontend',
    summary: 'Interfaces de trabajo diario: tablas, formularios y paneles.',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  },
  {
    area: 'data',
    summary: 'ETL desde ERPs hacia data warehouses dimensionales y paneles de BI.',
    skills: ['ETL', 'Data Warehouse', 'pandas', 'Streamlit'],
  },
  {
    area: 'ml',
    summary: 'Predicción de demanda y abandono, y asistentes con LLM y búsqueda semántica.',
    skills: ['scikit-learn', 'LightGBM', 'CatBoost', 'LLM', 'pgvector'],
  },
  {
    area: 'database',
    summary: 'Modelado relacional, consultas analíticas y acceso seguro de solo lectura.',
    skills: ['PostgreSQL', 'SQL Server', 'MongoDB', 'Supabase'],
  },
  {
    area: 'integrations',
    summary: 'Conexión con lo que la empresa ya usa: ERP, SRI y mensajería.',
    skills: ['WhatsApp Cloud API', 'Traccar', 'Telegram API'],
  },
  {
    area: 'devops',
    summary: 'Despliegue reproducible y entrega continua.',
    skills: ['Docker', 'GitHub Actions', 'Git'],
  },
  {
    area: 'mobile',
    summary: 'Apps móviles que acompañan al sistema web.',
    skills: ['Flutter'],
  },
];

export const PROJECT_CATEGORY_LABELS = {
  web: 'Aplicaciones web',
  backend: 'Backend / APIs',
  ai: 'IA y datos',
  desktop: 'Escritorio',
  game: 'Videojuegos',
} as const;

/*
 * Los proyectos hechos para empresas reales se describen de forma anónima
 * (sin nombre del cliente ni datos internos) y con repositorio privado.
 */
export const PROJECTS: Project[] = [
  {
    id: 'cuadre-bank-reconciliation',
    title: 'Cuadre: conciliación bancaria',
    description:
      'Plataforma multiempresa que concilia estados de cuenta bancarios de Ecuador contra el ERP de la empresa. Un agente de Windows se conecta al ERP por ODBC con un catálogo cerrado de operaciones de solo lectura y siempre inicia la conexión hacia el servidor, por lo que el ERP no queda expuesto. Todo corre en infraestructura propia, sin servicios externos, e incluye una app móvil.',
    shortDescription: 'Conciliación bancaria multiempresa conectada al ERP, con web, app móvil y agente ODBC.',
    image: cuadreImage,
    context: 'freelance',
    category: 'web',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Flutter', 'Docker'],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Recharts', 'FastAPI', 'Python', 'PostgreSQL', 'Flutter', 'Docker'],
    features: [
      'Lectura de estados de cuenta de varios bancos ecuatorianos con parsers dedicados',
      'Motor de conciliación independiente del framework web',
      'Agente Windows (pyodbc + PyInstaller) que se ejecuta como servicio y solo lee el ERP',
      'Autenticación propia con Argon2id, sesiones rotativas y doble factor (TOTP)',
      'Interfaz mobile-first con React y app móvil en Flutter',
      'Despliegue con Docker, respaldos y procedimiento de reversión documentados',
    ],
    isPrivate: true,
    featured: true,
    completedDate: '2026-11',
  },
  {
    id: 'odoo-traccar-logistics',
    title: 'Odoo + Traccar: logística con GPS, ETL y Machine Learning',
    description:
      'Sistema de gestión de entregas que integra Odoo 16 (ventas, facturación y despacho) con Traccar para el seguimiento GPS de los vehículos, optimización de rutas y un portal móvil para conductores. Un ETL lleva los datos operativos a un Data Warehouse dimensional en PostgreSQL, sobre el que trabajan un panel de BI y los modelos de Machine Learning de predicción de demanda y de destinos de viaje. Proyecto académico en equipo.',
    shortDescription: 'Entregas con Odoo y GPS Traccar, con ETL a un Data Warehouse, BI y modelos de Machine Learning.',
    image: odooTraccarImage,
    context: 'academic',
    category: 'ai',
    role: 'Análisis de datos (ETL y Machine Learning) y parte del backend',
    tags: ['ETL', 'Machine Learning', 'Odoo', 'FastAPI', 'PostgreSQL'],
    technologies: [
      'Python', 'FastAPI', 'Odoo', 'Traccar', 'OR-Tools', 'OpenAI API',
      'ETL', 'Data Warehouse', 'Streamlit', 'pandas',
      'scikit-learn', 'LightGBM', 'NumPy',
      'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'Recharts',
      'PostgreSQL', 'Docker',
    ],
    features: [
      'ETL incremental Odoo + Traccar → staging → Data Warehouse con modelo dimensional, marcas de agua y registro de rechazos',
      'Pronóstico de demanda por producto y zona con LightGBM (Tweedie) sobre celdas H3, comparado contra 24 modelos y baselines',
      'Clasificador del destino probable de cada viaje con validación temporal y métricas (accuracy, F1, matriz de confusión)',
      'Panel de BI con Streamlit y consultas OLAP sobre el Data Warehouse',
      'Servicio de optimización de rutas con OR-Tools y asistente de IA para el administrador',
      'Módulos de Odoo para entregas, despacho, tablero e integración con Traccar',
    ],
    githubUrl: 'https://github.com/itzsebas121/odoo-traccar-logistica',
    featured: true,
    completedDate: '2026-11',
  },
  {
    id: 'bi-platform',
    title: 'Plataforma de Business Intelligence con Machine Learning',
    description:
      'Proyecto de tesis: plataforma de analítica de punta a punta para empresas con varias sucursales. Extrae datos del ERP en modo solo lectura, los carga en un data warehouse dimensional en PostgreSQL y entrena modelos de Machine Learning para predecir demanda, anticipar el abandono de clientes y segmentarlos. Los resultados se sirven con motores de decisión explicables y dashboards por rol.',
    shortDescription: 'ETL, data warehouse, 3 modelos de ML y dashboards por rol para empresas multisucursal.',
    image: biPlatformImage,
    context: 'academic',
    role: 'Proyecto de tesis: diseño y desarrollo completo',
    category: 'ai',
    tags: ['ETL', 'Machine Learning', 'FastAPI', 'PostgreSQL', 'React'],
    technologies: ['Python', 'ETL', 'Data Warehouse', 'LightGBM', 'CatBoost', 'scikit-learn', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Docker'],
    features: [
      'ETL desde el ERP de producción en modo solo lectura',
      'Data warehouse dimensional en PostgreSQL 16',
      'Predicción de demanda de bodega con LightGBM (Tweedie)',
      'Riesgo de abandono de clientes con CatBoost y segmentación RFM con K-Means',
      'Motores de decisión explicables: reabastecimiento, metas comerciales y cartera',
      'API con JWT, control de acceso por rol y filtrado de filas por almacén y vendedor',
      'Dashboards para gerencia, ventas, bodega y administración',
    ],
    isPrivate: true,
    featured: true,
    completedDate: '2026-11',
  },
  {
    id: 'whatsapp-parts-chatbot',
    title: 'Chatbot de WhatsApp con IA para repuestos automotrices',
    description:
      'Asistente de WhatsApp para una tienda de repuestos que responde consultas de disponibilidad, precio y compatibilidad desde varios números de la empresa. Entiende lenguaje informal ("algo para frenar un Aveo 2012"), busca en el catálogo real con búsqueda semántica y nunca inventa datos: todo precio o stock se verifica por código contra la base de datos antes de enviarse.',
    shortDescription: 'Bot de WhatsApp con búsqueda semántica y respuestas verificadas contra el catálogo real.',
    image: chatbotImage,
    context: 'freelance',
    category: 'ai',
    tags: ['IA', 'WhatsApp API', 'FastAPI', 'pgvector'],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'WhatsApp Cloud API', 'Ollama', 'LLM', 'Docker'],
    features: [
      'Integración con la WhatsApp Cloud API oficial de Meta para varios números',
      'Búsqueda semántica coloquial ↔ técnica con embeddings en pgvector',
      'Verificación por código de cada dato comercial antes de responder',
      'LLM intercambiable (Anthropic, OpenAI-compatible u Ollama local) con topes de costo',
      'Cotizaciones editables y reserva de productos con revalidación',
      'Sincronización con el ERP y despliegue con contenedores',
    ],
    isPrivate: true,
    featured: true,
    completedDate: '2026-11',
  },
  {
    id: 'sri-xml-generator',
    title: 'Generador de comprobantes electrónicos SRI',
    description:
      'Aplicación que genera, firma y envía comprobantes electrónicos al SRI de Ecuador a partir del ERP de la empresa. La conexión a la base de producción es estrictamente de solo lectura, con una protección que rechaza cualquier sentencia que no sea una consulta. Incluye panel web de administración, licencias por equipo y notificaciones automáticas.',
    shortDescription: 'Facturación electrónica SRI desde el ERP: generación de XML, firma y envío.',
    image: xmlGeneratorImage,
    context: 'freelance',
    category: 'backend',
    tags: ['Python', 'SRI', 'XML', 'ODBC', 'React'],
    technologies: ['Python', 'pyodbc', 'lxml', 'cryptography', 'ReportLab', 'React', 'Vite', 'Telegram API'],
    features: [
      'Generación de XML de comprobantes según los esquemas del SRI',
      'Firma electrónica con certificado .p12 y envío automático',
      'Acceso de solo lectura al ERP protegido a nivel de código',
      'Soporte multiempresa y perfiles por conexión ODBC',
      'Panel web de administración y sistema de licencias',
      'Reportes y alertas diarias por Telegram',
    ],
    isPrivate: true,
    featured: true,
    completedDate: '2026-10',
  },
  {
    id: 'ai-virtual-fitting',
    title: 'Probador virtual de ropa con IA',
    description:
      'MVP full-stack de un probador virtual: el usuario sube su foto y prueba prendas generadas con IA. Incluye un motor de recomendaciones ("Combina con"), carrito, panel de administración y un diseño de privacidad basado en la Ley Orgánica de Protección de Datos Personales de Ecuador.',
    shortDescription: 'Prueba de ropa con IA, recomendaciones y privacidad conforme a la LOPDP.',
    image: virtualFittingImage,
    context: 'freelance',
    category: 'ai',
    tags: ['Next.js', 'FastAPI', 'IA generativa', 'pgvector'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL', 'pgvector', 'Docker'],
    features: [
      'Prueba virtual de prendas con proveedores de IA intercambiables',
      'Recomendaciones por armonía de color y similitud vectorial',
      'Fotos cifradas en reposo (Fernet) y políticas de retención de datos',
      'Seguridad con Argon2, JWT en cookies httpOnly y protección CSRF',
      'Arquitectura en capas con patrón Repository e inyección de dependencias',
      'Tema claro/oscuro y panel de administración',
    ],
    liveUrl: 'https://vestidor.dannydevec.me/',
    isPrivate: true,
    featured: true,
    completedDate: '2026-12',
  },
  {
    id: 'ctt-courses-api',
    title: 'API de cursos e inscripciones (CTT)',
    description:
      'API REST para la gestión de usuarios, cursos e inscripciones, con autenticación JWT, migraciones con Alembic, pruebas automatizadas y despliegue con Docker.',
    shortDescription: 'API REST de cursos e inscripciones con FastAPI, SQLModel y PostgreSQL.',
    image: cttApiImage,
    context: 'academic',
    category: 'backend',
    tags: ['FastAPI', 'PostgreSQL', 'JWT', 'Docker'],
    technologies: ['FastAPI', 'Python', 'SQLModel', 'PostgreSQL', 'Alembic', 'JWT', 'Docker'],
    features: [
      'Registro, inicio de sesión y perfil con JWT',
      'Gestión completa de cursos e inscripciones',
      'Migraciones de base de datos con Alembic',
      'Pruebas automatizadas con pytest y cobertura',
    ],
    githubUrl: 'https://github.com/DannyDev18/Back-CTT',
    featured: false,
    completedDate: '2026-08',
  },
  {
    id: 'gads-backend',
    title: 'Backend de gobernanza y transparencia (GAD)',
    description:
      'API para la gestión de gobernanza, transparencia y seguimiento de proyectos de un gobierno autónomo descentralizado. Incluye autenticación, limitación de peticiones, carga de archivos, migraciones y documentación técnica completa.',
    shortDescription: 'API de transparencia y seguimiento de proyectos con FastAPI y SQLAlchemy.',
    image: gadsImage,
    category: 'backend',
    tags: ['FastAPI', 'SQLAlchemy', 'Alembic', 'Docker'],
    technologies: ['FastAPI', 'Python', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'JWT', 'Docker'],
    features: [
      'Endpoints REST documentados para proyectos y transparencia',
      'Autenticación JWT y limitación de peticiones (rate limiting)',
      'Carga de archivos y migraciones con Alembic',
      'Pruebas con pytest y despliegue con Docker',
    ],
    isPrivate: true,
    featured: false,
    completedDate: '2026-06',
  },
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
    featured: false,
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
    featured: false,
    completedDate: '2025-12',
  },
  {
    id: 'billing-backend',
    title: 'Sistema de facturación: backend',
    description:
      'Backend del proyecto final de Desarrollo Web, implementado con C# y ASP.NET Core. Incluye módulos de facturación, pagos, productos e imágenes, además de autenticación y gestión de roles con Identity, migraciones de Entity Framework y servicios de validación, logging y manejo transaccional.',
    shortDescription: 'Backend en ASP.NET Core con facturación, pagos y gestión de usuarios.',
    image: backendImage,
    context: 'academic',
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
    featured: false,
    completedDate: '2025-12',
  },
  {
    id: 'billing-frontend',
    title: 'Sistema de facturación: frontend',
    description:
      'Frontend del proyecto final de Desarrollo Web, enfocado en la experiencia de usuario y en componentes tipados con TypeScript. Consume la API del backend de facturación y mantiene una interfaz consistente y responsiva.',
    shortDescription: 'Frontend en TypeScript con componentes tipados para el sistema de facturación.',
    image: frontendImage,
    context: 'academic',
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
    title: 'Sistema de gestión hospitalaria distribuido',
    description:
      'Sistema de gestión hospitalaria construido con ASP.NET Core MVC que conecta varios centros médicos mediante microservicios. La administración es centralizada y cada hospital conserva sus datos localmente, aplicando técnicas de bases de datos distribuidas. Orquestado con .NET Aspire y Docker.',
    shortDescription: 'Gestión hospitalaria distribuida con microservicios en ASP.NET Core.',
    image: hospitalImage,
    category: 'backend',
    tags: ['C#', 'ASP.NET Core', 'Microservicios', 'Docker'],
    technologies: ['C#', 'ASP.NET Core', '.NET Aspire', 'Entity Framework', 'SQL Server', 'Docker', 'JavaScript'],
    features: [
      'Arquitectura de microservicios entre centros médicos',
      'Administración centralizada con almacenamiento local por hospital',
      'Controladores y DTOs documentados con Swagger/OpenAPI',
      'Orquestación con .NET Aspire y Docker Compose',
    ],
    isPrivate: true,
    featured: false,
    completedDate: '2025-04',
  },
  {
    id: 'pharmacy-billing',
    title: 'Módulo de facturación para farmacia',
    description:
      'Aplicación de escritorio para gestionar clientes, productos y facturas de una farmacia, con cálculo automático de totales. Desarrollada en C# con Windows Forms y SQL Server siguiendo una arquitectura en n capas (presentación, negocio, datos y entidades).',
    shortDescription: 'Facturación de escritorio en C# con arquitectura en n capas.',
    image: pharmacyImage,
    category: 'desktop',
    tags: ['C#', 'Windows Forms', 'SQL Server'],
    technologies: ['C#', 'Windows Forms', 'LINQ', 'SQL Server'],
    features: [
      'Gestión de clientes y productos',
      'Facturación con cálculo automático del total',
      'Arquitectura en n capas',
    ],
    githubUrl: 'https://github.com/DannyDev18/Gestion-Farmacia',
    featured: false,
    completedDate: '2025-05',
  },

  {
    id: 'godot-game',
    title: 'Videojuego en Godot',
    description:
      'Colaboración en un videojuego desarrollado en Godot con GDScript, con escenas, scripts y recursos organizados. Repositorio privado.',
    shortDescription: 'Videojuego desarrollado en Godot con GDScript.',
    image: godotGameImage,
    context: 'personal',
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
    context: 'personal',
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
    context: 'personal',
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

// Tipo de proyecto (se muestra como etiqueta en cada tarjeta)
export const PROJECT_CONTEXT_LABELS: Record<ProjectContext, string> = {
  freelance: 'Freelance',
  academic: 'Académico',
  personal: 'Personal',
};

// Experiencia (de la más reciente a la más antigua)
export const EXPERIENCE: Experience[] = [
  {
    id: 'freelance',
    role: 'Desarrollador freelance',
    organization: 'Clientes en Ecuador',
    period: '2025 – actualidad',
    summary:
      'Desarrollo software a medida para empresas: integración con el ERP, facturación electrónica y asistentes con IA. Me encargo del análisis, el desarrollo, el despliegue y el soporte.',
    projectIds: ['cuadre-bank-reconciliation', 'sri-xml-generator', 'whatsapp-parts-chatbot', 'ai-virtual-fitting'],
  },
  {
    id: 'uta-ctt',
    role: 'Desarrollador full-stack',
    organization: 'Universidad Técnica de Ambato, Centro de Transferencia de Tecnología (CTT)',
    period: 'mar 2026 – ago 2026',
    summary:
      'Desarrollo full-stack del sistema del CTT para gestionar sus cursos: información académica, inscripción de estudiantes y seguimiento. Me encargué del backend: API, autenticación, migraciones y pruebas.',
    projectIds: ['ctt-courses-api'],
  },
  {
    id: 'university-teams',
    role: 'Proyectos universitarios en equipo',
    organization: 'Universidad Técnica de Ambato',
    period: '2024 – 2025',
    summary:
      'Sistemas completos desarrollados con metodología Scrum: facturación electrónica con gestión de usuarios, roles e inventario, y un sistema de pedidos para restaurante con integración a WhatsApp.',
    projectIds: ['billing-backend', 'billing-frontend', 'grill-backend', 'grill-frontend'],
  },
];

// Formación
export const EDUCATION: Education[] = [
  {
    id: 'uta-ti',
    degree: 'Ingeniería en Tecnologías de la Información',
    institution: 'Universidad Técnica de Ambato',
    period: '2020 – actualidad',
    status: 'En titulación. Tesis: plataforma de Business Intelligence con Machine Learning.',
    subjects: ['Desarrollo de software', 'Bases de datos', 'Arquitectura de sistemas', 'Ingeniería web', 'Programación avanzada'],
  },
];

// Hackatones y concursos
export const HACKATHONS: Hackathon[] = [
  {
    id: 'expoclean-2026',
    event: 'ExpoClean Hackathon 2026',
    location: 'Quito, Ecuador',
    date: '2026-10',
    result: '5.º lugar',
    summary: 'Cotizador con IA: el cliente describe los espacios por chat o voz y recibe la cotización calculada.',
    role: 'Backend e implementación de IA',
    teamSize: 5,
    project: {
      title: 'CleanIQ: cotizador inteligente para servicios de limpieza',
      description:
        'Plataforma que calcula cotizaciones y costos unitarios para empresas de limpieza según el tipo de espacio. El cliente conversa con un asistente de IA por texto o voz (también por WhatsApp), describe los lugares a limpiar y recibe una cotización estructurada con insumos, personal y precios calculados por el sistema.',
      image: cleaniqImage,
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'Prisma', 'PostgreSQL', 'pgvector', 'Supabase', 'OpenAI API', 'Docker'],
      highlights: [
        'Cotización conversacional por texto y voz',
        'RAG sobre pgvector como base de conocimiento',
        'API en NestJS con cálculos monetarios exactos',
      ],
    },
  },
  {
    id: 'ctt-fisei-uta-2026',
    event: 'Hackathon CTT-FISEI UTA',
    location: 'Universidad Técnica de Ambato, Ecuador',
    date: '2026-10',
    result: 'Participante',
    summary: 'Agente de IA que responde dudas sobre los cursos de la FISEI e inscribe a los interesados, también por WhatsApp.',
    role: 'Integrante del equipo de desarrollo',
    project: {
      title: 'Agente de IA para el catálogo de cursos CTT-FISEI',
      description:
        'Landing con los cursos de capacitación reales de la FISEI y un agente de IA, sin inicio de sesión, que resuelve dudas sobre cursos y tarifas y registra solicitudes de inscripción. El mismo agente atiende por WhatsApp, y el administrador gestiona cursos e inscripciones desde un panel protegido.',
      image: cttHackathonImage,
      technologies: ['Next.js', 'React', 'Tailwind CSS', 'FastAPI', 'Python', 'Supabase', 'Google OAuth', 'whatsapp-web.js'],
      highlights: [
        'Chat con IA sobre el catálogo real',
        'El mismo agente atiende por WhatsApp',
        'Panel de administración con Google OAuth',
      ],
    },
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
    image: certPythonImage,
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
    image: certScrumImage,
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
    image: certCloudImage,
    pdfUrl: cloudComputingPDF,
    pdfFilename: 'Certificado_Cloud_Computing.pdf',
  },
];

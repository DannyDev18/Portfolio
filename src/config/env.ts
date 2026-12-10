/**
 * Configuración leída desde variables de entorno (archivo .env o panel de Netlify).
 * CRA solo expone variables con prefijo REACT_APP_ y las sustituye en tiempo de build.
 */

const DEFAULT_SITE_URL = 'https://portfolio.dannydevec.me';
const DEFAULT_WHATSAPP_NUMBER = '593988162040';

const read = (value: string | undefined, fallback = ''): string => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
};

export const ENV = {
  siteUrl: read(process.env.REACT_APP_SITE_URL, DEFAULT_SITE_URL).replace(/\/+$/, ''),
  /** Si está vacío, las secciones de correo no se muestran. */
  contactEmail: read(process.env.REACT_APP_CONTACT_EMAIL),
  whatsappNumber: read(process.env.REACT_APP_WHATSAPP_NUMBER, DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, ''),
} as const;

/**
 * Hooks reutilizables
 */

import { useEffect } from 'react';
import { ENV } from '../config/env';
import seo from '../config/seo.json';

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const setCanonical = (href: string | null) => {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
};

/**
 * Sincroniza título, descripción, canonical y Open Graph con la ruta actual.
 * Los textos vienen de src/config/seo.json (la misma fuente que usa el build),
 * así el canonical en el navegador siempre coincide con el del HTML inicial.
 * Sin `routePath` se trata como página 404: noindex y sin canonical.
 */
export const useSeo = (routePath?: string) => {
  useEffect(() => {
    const route = seo.routes.find((r) => r.path === routePath);
    const meta = route ?? seo.notFound;
    const url = route ? `${ENV.siteUrl}${route.path === '/' ? '/' : route.path}` : null;

    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
    setMeta('name', 'robots', route ? 'index, follow, max-image-preview:large' : 'noindex, follow');
    if (url) setMeta('property', 'og:url', url);
    setCanonical(url);
  }, [routePath]);
};

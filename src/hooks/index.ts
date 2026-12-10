/**
 * Hooks reutilizables
 */

import { useEffect, useRef, useState } from 'react';
import { throttle } from '../utils';
import { ENV } from '../config/env';
import seo from '../config/seo.json';

/**
 * Marca un elemento como visible la primera vez que entra en el viewport.
 * Si el navegador no soporta IntersectionObserver (p. ej. en tests), se muestra directamente.
 */
export const useScrollAnimation = <T extends HTMLElement = HTMLElement>(threshold = 0.1) => {
  const elementRef = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [elementRef, isVisible] as const;
};

/** Efecto de máquina de escribir */
export const useTypingAnimation = (text: string, speed = 100, startDelay = 0) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;
    setDisplayedText('');

    const typeNext = () => {
      index += 1;
      setDisplayedText(text.slice(0, index));
      if (index < text.length) timer = setTimeout(typeNext, speed);
    };

    timer = setTimeout(typeNext, startDelay);
    return () => clearTimeout(timer);
  }, [text, speed, startDelay]);

  return displayedText;
};

/** Dirección del scroll: 'up' | 'down' | null */
export const useScrollDirection = (minDelta = 10) => {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = throttle(() => {
      const scrollY = window.scrollY;
      if (Math.abs(scrollY - lastScrollY.current) < minDelta) return;
      setScrollDirection(scrollY > lastScrollY.current ? 'down' : 'up');
      lastScrollY.current = scrollY;
    }, 100);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [minDelta]);

  return scrollDirection;
};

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

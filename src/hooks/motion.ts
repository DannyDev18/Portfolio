/**
 * Movimiento ligado al scroll, sin dependencias.
 *
 * - RevealObserver: observa cualquier elemento con [data-reveal] (también los que
 *   aparecen después, al navegar o filtrar) y le pone data-inview="true" al entrar
 *   en pantalla. La transición vive en globals.css y solo se aplica con html.motion-ok.
 * - useScrollProgress: escribe el progreso de scroll (0 → 1) de un elemento en la
 *   variable CSS --p, sin re-renderizar React. El CSS decide qué se mueve.
 */

import { RefObject, useEffect, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const useReducedMotion = () => {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(query.matches);
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
};

/** Monta una vez en el layout. */
export const useRevealObserver = () => {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || typeof MutationObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.inview = 'true';
          io.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    const watch = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>('[data-reveal]:not([data-inview])').forEach((el) => io.observe(el));

    watch(document);
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) =>
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches('[data-reveal]:not([data-inview])')) io.observe(node);
          watch(node);
        }),
      );
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
};

type ProgressMode =
  /** Sección alta con un hijo sticky: 0 cuando su borde superior toca el viewport, 1 cuando el inferior lo deja. */
  | 'pin'
  /** Elemento normal: 0 cuando asoma por abajo, 1 cuando sale por arriba. */
  | 'through';

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/*
 * Un solo listener de scroll para todas las secciones. En cada frame primero se leen
 * todas las posiciones y después se escriben todas las variables: así el navegador
 * no recalcula el layout entre lectura y escritura. Solo se escribe si el valor cambió.
 */
interface Tracked {
  el: HTMLElement;
  mode: ProgressMode;
  last: number;
}

const tracked = new Set<Tracked>();
let frame = 0;

const tick = () => {
  frame = 0;
  const vh = window.innerHeight;
  const values: [Tracked, number][] = [];
  tracked.forEach((item) => {
    const rect = item.el.getBoundingClientRect();
    const p =
      item.mode === 'pin'
        ? clamp01(-rect.top / Math.max(1, rect.height - vh))
        : clamp01((vh - rect.top) / (rect.height + vh));
    values.push([item, Math.round(p * 1000) / 1000]);
  });
  values.forEach(([item, p]) => {
    if (p === item.last) return;
    item.last = p;
    item.el.style.setProperty('--p', String(p));
  });
};

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(tick);
};

const listen = () => {
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
};

const unlisten = () => {
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  cancelAnimationFrame(frame);
  frame = 0;
};

export const useScrollProgress = (ref: RefObject<HTMLElement | null>, mode: ProgressMode = 'pin') => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') {
      el.style.setProperty('--p', mode === 'pin' ? '0' : '0.5');
      return;
    }

    const item: Tracked = { el, mode, last: -1 };
    if (tracked.size === 0) listen();
    tracked.add(item);
    schedule();
    return () => {
      tracked.delete(item);
      if (tracked.size === 0) unlisten();
    };
  }, [ref, mode]);
};

/**
 * Tema claro / oscuro. El script de public/index.html aplica la clase "dark" antes
 * del primer pintado (sin parpadeo); este hook solo la lee y la cambia.
 */

import { useCallback, useState } from 'react';

export type Theme = 'light' | 'dark';
const STORAGE_KEY = 'theme';

const currentTheme = (): Theme =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(currentTheme);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-switching');
    root.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* modo privado: el tema no se guarda */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#09090B' : '#FAFAFA');
    window.setTimeout(() => root.classList.remove('theme-switching'), 350);
    setTheme(next);
  }, []);

  return { theme, toggle };
};
